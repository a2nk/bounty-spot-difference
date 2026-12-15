import { createAudio } from './audio.js';
import { PANELS, createRenderer } from './render.js';
import { SCENES } from './scenes.js';

const canvas = document.getElementById('atelier');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);
const audio = createAudio();
const storeKey = 'twinlight-atelier.v1';
const sceneForShot = [0, 2, 4, 5];

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
    return {
      maxUnlocked: Math.max(0, Math.min(5, Number.isInteger(saved.maxUnlocked) ? saved.maxUnlocked : 0)),
      bestScore: Math.max(0, Number.isFinite(saved.bestScore) ? saved.bestScore : 0),
      sceneBests: Array.from({ length: 6 }, (_, index) =>
        Math.max(0, Number.isFinite(saved.sceneBests?.[index]) ? saved.sceneBests[index] : 0)),
    };
  } catch {
    return { maxUnlocked: 0, bestScore: 0, sceneBests: Array(6).fill(0) };
  }
}

const progress = readProgress();
const params = new URLSearchParams(location.search);
const shotNumber = Number(params.get('shot'));
const isShot = Number.isInteger(shotNumber) && shotNumber >= 1 && shotNumber <= 4;

const state = {
  phase: 'title',
  sceneIndex: 0,
  maxUnlocked: progress.maxUnlocked,
  bestScore: progress.bestScore,
  sceneBests: progress.sceneBests,
  bestSceneScore: 0,
  score: 0,
  totalScore: 0,
  elapsed: 0,
  combo: 0,
  mistakes: 0,
  hints: 3,
  found: new Set(),
  markerTimes: {},
  activePanel: 0,
  reticle: { x: 400, y: 300 },
  lens: false,
  dragging: false,
  pointer: null,
  toast: null,
  hintIndex: -1,
  animationTime: 0,
  wrongUntil: 0,
  stars: 0,
  shot: isShot,
  shotTime: 4.25,
  selectFromPlay: false,
  helpFrom: 'title',
  muted: false,
  pointerDown: null,
};

function saveProgress() {
  try {
    localStorage.setItem(storeKey, JSON.stringify({
      maxUnlocked: state.maxUnlocked,
      bestScore: state.bestScore,
      sceneBests: state.sceneBests,
    }));
  } catch {
    // The game remains playable when browser storage is disabled.
  }
}

function announce(message) {
  status.textContent = message;
}

function resetScene(index, phase = 'play') {
  state.sceneIndex = index;
  state.bestSceneScore = state.sceneBests[index] || 0;
  state.phase = phase;
  state.score = 0;
  state.elapsed = 0;
  state.combo = 0;
  state.mistakes = 0;
  state.hints = 3;
  state.found = new Set();
  state.markerTimes = {};
  state.activePanel = 0;
  state.reticle = { x: 400, y: 300 };
  state.lens = false;
  state.dragging = false;
  state.toast = null;
  state.hintIndex = -1;
  state.wrongUntil = 0;
  announce(`Gallery ${index + 1}, ${SCENES[index].name}. Eight differences remain.`);
}

function beginScene(index = state.sceneIndex) {
  audio.unlock();
  canvas.focus();
  resetScene(index);
}

function finishScene() {
  const timeBonus = Math.max(100, 550 - Math.floor(state.elapsed * 2));
  state.score += timeBonus;
  state.stars = state.mistakes === 0 && state.hints === 3 && state.elapsed < 145 ? 3
    : state.mistakes <= 2 && state.elapsed < 260 ? 2 : 1;
  state.phase = 'complete';
  state.completeUntil = state.elapsed + 4;
  state.totalScore += state.score;
  if (state.sceneIndex < 5) state.maxUnlocked = Math.max(state.maxUnlocked, state.sceneIndex + 1);
  state.sceneBests[state.sceneIndex] = Math.max(state.sceneBests[state.sceneIndex] || 0, state.score);
  state.bestScore = Math.max(state.bestScore, state.totalScore);
  saveProgress();
  audio.complete();
  announce(`${SCENES[state.sceneIndex].name} restored. ${state.score} points and ${state.stars} stars.`);
}

function markAt(point, panel = state.activePanel) {
  if (state.phase !== 'play') return;
  const rect = PANELS[panel];
  if (point.x < rect.x || point.x > rect.x + rect.w || point.y < rect.y || point.y > rect.y + rect.h) return;
  state.activePanel = panel;
  state.reticle.x = (point.x - rect.x) / rect.w * 800;
  state.reticle.y = (point.y - rect.y) / rect.h * 600;
  const differences = SCENES[state.sceneIndex].differences;
  let match = -1;
  for (let i = 0; i < differences.length; i += 1) {
    if (state.found.has(i)) continue;
    const d = differences[i];
    if (Math.hypot(state.reticle.x - d.x, state.reticle.y - d.y) <= d.radius) {
      match = i;
      break;
    }
  }
  if (match >= 0) {
    state.found.add(match);
    state.markerTimes[match] = state.elapsed + state.animationTime;
    state.combo += 1;
    const points = 100 + Math.min(150, (state.combo - 1) * 25);
    state.score += points;
    const message = SCENES[state.sceneIndex].differences[match].label;
    state.toast = { message, until: state.elapsed + state.animationTime + 2.8 };
    const remaining = differences.length - state.found.size;
    audio.find();
    announce(`${message}. ${remaining} ${remaining === 1 ? 'difference' : 'differences'} remain.`);
    if (remaining === 0) finishScene();
  } else {
    state.mistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.elapsed += 3;
    state.wrongUntil = state.elapsed + state.animationTime + .72;
    audio.wrong();
    announce(`Not a difference. ${differences.length - state.found.size} remain.`);
  }
}

function giveHint() {
  if (state.phase !== 'play') return;
  if (state.hints <= 0) {
    announce('No hints remain in this gallery.');
    return;
  }
  const open = SCENES[state.sceneIndex].differences.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hints -= 1;
  state.hintIndex = open[(state.sceneIndex + state.found.size + state.mistakes) % open.length];
  announce(`A soft glow is guiding you toward ${SCENES[state.sceneIndex].differences[state.hintIndex].label.toLowerCase()}.`);
}

function runButton(action) {
  if (!action) return;
  audio.unlock();
  if (action.startsWith('scene:')) {
    const index = Number(action.slice(6));
    if (index <= state.maxUnlocked) state.sceneIndex = index;
    return;
  }
  if (action === 'start') {
    state.totalScore = 0;
    beginScene(state.sceneIndex);
  } else if (action === 'hint') {
    giveHint();
  } else if (action === 'lens') {
    state.lens = !state.lens;
    announce(state.lens ? 'Magnifier on. Move the pointer to inspect the opposite painting.' : 'Magnifier off.');
  } else if (action === 'pause') {
    state.phase = 'pause';
    announce('Gallery paused.');
  } else if (action === 'resume') {
    state.phase = 'play';
    announce('Gallery resumed.');
  } else if (action === 'sound') {
    state.muted = audio.toggle();
    announce(state.muted ? 'Sound muted.' : 'Sound on.');
  } else if (action === 'restart') {
    beginScene(state.sceneIndex);
  } else if (action === 'scenes') {
    state.selectFromPlay = true;
    state.phase = 'select';
  } else if (action === 'help') {
    state.helpFrom = state.phase;
    state.phase = 'help';
  } else if (action === 'close') {
    state.phase = state.helpFrom === 'play' ? 'play' : state.helpFrom === 'pause' ? 'pause' : 'title';
  } else if (action === 'next') {
    if (state.phase === 'gallery') {
      state.totalScore = 0;
      beginScene(0);
    } else if (state.sceneIndex === 5) {
      state.phase = 'gallery';
      state.bestScore = Math.max(state.bestScore, state.totalScore);
      saveProgress();
      announce(`The collection is complete. Total score ${state.totalScore}.`);
    } else {
      beginScene(state.sceneIndex + 1);
    }
  }
}

function changePanel(direction) {
  state.activePanel = direction === 0 ? 1 - state.activePanel : direction < 0 ? 0 : 1;
  announce(state.activePanel === 0 ? 'Original painting active.' : 'Twin painting active.');
}

function keyDown(event) {
  const arrows = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'];
  if (arrows.includes(event.code)) event.preventDefault();
  if (event.repeat && !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) return;

  if (state.phase === 'title') {
    if (event.code === 'Enter' || event.code === 'Space') beginScene(state.sceneIndex);
    else if (/^Digit[1-6]$/.test(event.code)) {
      const index = Number(event.code.slice(-1)) - 1;
      if (index <= state.maxUnlocked) state.sceneIndex = index;
    } else if (event.code === 'Slash' || event.key === '?') {
      state.helpFrom = 'title'; state.phase = 'help';
    }
    return;
  }
  if (state.phase === 'select') {
    if (/^Digit[1-6]$/.test(event.code)) {
      const index = Number(event.code.slice(-1)) - 1;
      if (index <= state.maxUnlocked) state.sceneIndex = index;
    } else if (event.code === 'Enter' || event.code === 'Space') beginScene(state.sceneIndex);
    else if (event.code === 'Escape') state.phase = state.selectFromPlay ? 'pause' : 'title';
    return;
  }
  if (state.phase === 'help') {
    if (event.code === 'Escape' || event.code === 'Slash' || event.key === '?') runButton('close');
    return;
  }
  if (state.phase === 'pause') {
    if (event.code === 'Escape' || event.code === 'KeyP' || event.code === 'Enter' || event.code === 'Space') runButton('resume');
    else if (event.code === 'Slash' || event.key === '?') { state.helpFrom = 'pause'; state.phase = 'help'; }
    else if (event.code === 'KeyM') runButton('sound');
    return;
  }
  if (state.phase === 'complete' || state.phase === 'gallery') {
    if (event.code === 'Enter' || event.code === 'Space') runButton('next');
    else if (event.code === 'Escape') { state.phase = 'select'; state.selectFromPlay = false; }
    return;
  }
  if (state.phase !== 'play') return;

  if (event.code === 'ArrowLeft' || event.code === 'KeyA') state.reticle.x = Math.max(0, state.reticle.x - 24);
  else if (event.code === 'ArrowRight' || event.code === 'KeyD') state.reticle.x = Math.min(800, state.reticle.x + 24);
  else if (event.code === 'ArrowUp' || event.code === 'KeyW') state.reticle.y = Math.max(0, state.reticle.y - 24);
  else if (event.code === 'ArrowDown' || event.code === 'KeyS') state.reticle.y = Math.min(600, state.reticle.y + 24);
  else if (event.code === 'Tab') changePanel(0);
  else if (event.code === 'KeyE') changePanel(1);
  else if (event.code === 'KeyQ') changePanel(-1);
  else if (event.code === 'Enter' || event.code === 'Space') {
    const rect = PANELS[state.activePanel];
    markAt({ x: rect.x + state.reticle.x / 800 * rect.w, y: rect.y + state.reticle.y / 600 * rect.h });
  } else if (event.code === 'KeyH') giveHint();
  else if (event.code === 'KeyL') runButton('lens');
  else if (event.code === 'KeyP' || event.code === 'Escape') runButton('pause');
  else if (event.code === 'KeyM') runButton('sound');
  else if (event.code === 'KeyR') runButton('restart');
  else if (event.code === 'Slash' || event.key === '?') runButton('help');
  else if (/^Digit[1-6]$/.test(event.code)) {
    const index = Number(event.code.slice(-1)) - 1;
    if (index <= state.maxUnlocked) {
      state.totalScore = 0;
      beginScene(index);
    }
  }
}

window.addEventListener('keydown', (event) => {
  if (document.activeElement !== canvas && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'Tab'].includes(event.code)) return;
  keyDown(event);
});

canvas.addEventListener('pointermove', (event) => {
  const point = renderer.toPoint(event);
  state.pointer = point;
  const panel = renderer.panelAt(point);
  if (panel >= 0 && state.phase === 'play') {
    state.activePanel = panel;
    state.reticle.x = (point.x - PANELS[panel].x) / PANELS[panel].w * 800;
    state.reticle.y = (point.y - PANELS[panel].y) / PANELS[panel].h * 600;
  }
  if (state.pointerDown && !state.pointerDown.dragged &&
      Math.hypot(point.x - state.pointerDown.x, point.y - state.pointerDown.y) > 9) {
    state.pointerDown.dragged = true;
    state.dragging = true;
  }
});

canvas.addEventListener('pointerdown', (event) => {
  canvas.focus();
  const point = renderer.toPoint(event);
  state.pointer = point;
  const button = renderer.buttonAt(point, state.phase);
  if (button) {
    if (state.phase === 'title' && button.startsWith('scene:')) {
      runButton(button);
      return;
    }
    if (state.phase === 'select' && button.startsWith('scene:')) {
      runButton(button);
      return;
    }
    runButton(button);
    return;
  }
  if (state.phase === 'play' && renderer.panelAt(point) >= 0) {
    const panel = renderer.panelAt(point);
    state.activePanel = panel;
    state.pointerDown = { x: point.x, y: point.y, point, panel, dragged: false };
    canvas.setPointerCapture(event.pointerId);
  }
});

canvas.addEventListener('pointerup', (event) => {
  if (!state.pointerDown) return;
  const down = state.pointerDown;
  const point = renderer.toPoint(event);
  state.pointerDown = null;
  state.dragging = false;
  if (!down.dragged && state.phase === 'play') markAt(point, renderer.panelAt(point) < 0 ? down.panel : renderer.panelAt(point));
});

canvas.addEventListener('pointercancel', () => {
  state.pointerDown = null;
  state.dragging = false;
});

window.addEventListener('blur', () => {
  state.pointerDown = null;
  state.dragging = false;
});
window.addEventListener('resize', () => renderer.draw(state, state.pointer));
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.phase === 'play') state.phase = 'pause';
});

if (isShot) {
  state.sceneIndex = sceneForShot[shotNumber - 1];
  state.maxUnlocked = Math.max(state.maxUnlocked, state.sceneIndex);
  state.phase = 'play';
  state.elapsed = [82, 146, 211, 259][shotNumber - 1];
  state.score = [1240, 1685, 2190, 2740][shotNumber - 1];
  state.mistakes = [1, 2, 1, 2][shotNumber - 1];
  state.combo = [2, 1, 3, 2][shotNumber - 1];
  state.found = new Set([0, 1, 2]);
  state.markerTimes = { 0: 0, 1: 0, 2: 0 };
  state.hints = shotNumber === 4 ? 1 : 2;
  state.activePanel = shotNumber === 4 ? 1 : 0;
  state.hintIndex = shotNumber === 4 ? 6 : -1;
  state.lens = shotNumber === 4;
  state.reticle = { x: shotNumber === 4 ? 679 : 391, y: shotNumber === 4 ? 445 : 105 };
  state.shotTime = 4.25;
  announce(`${SCENES[state.sceneIndex].name}. ${SCENES[state.sceneIndex].differences.length - 3} differences remain. Three marked.`);
} else {
  announce('Twinlight Atelier. Select a gallery and enter the atelier.');
}

let previous = performance.now();
function frame(now) {
  const delta = Math.min(.05, Math.max(0, (now - previous) / 1000));
  previous = now;
  if (!state.shot) {
    state.animationTime += delta;
    if (state.phase === 'play') state.elapsed += delta;
  }
  renderer.draw(state, state.pointer);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
