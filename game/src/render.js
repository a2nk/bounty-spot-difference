import { SCENES, drawScene } from './scenes.js';

export const WIDTH = 1152;
export const HEIGHT = 720;
export const PANELS = [
  { x: 54, y: 166, w: 510, h: 382 },
  { x: 588, y: 166, w: 510, h: 382 },
];

const GOLD = '#d8b779';
const CREAM = '#fff0d2';
const MUTED = '#a6a8b4';
const DARK = '#111522';
const FONT = 'Georgia, "Times New Roman", serif';
const SANS = 'Arial, sans-serif';

function rounded(ctx, x, y, w, h, r, color, stroke, weight = 1) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = weight;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function text(ctx, value, x, y, size, color, align = 'left', font = FONT, weight = 'normal') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function gradient(ctx, x, y, w, h, a, b) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  return g;
}

function fitCanvas(canvas, ctx, view) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
  const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  view.scale = Math.min(width / WIDTH, height / HEIGHT);
  view.x = (width - WIDTH * view.scale) / 2;
  view.y = (height - HEIGHT * view.scale) / 2;
  ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
}

function paintBackground(ctx, time) {
  const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  bg.addColorStop(0, '#151927');
  bg.addColorStop(.58, '#1a1b29');
  bg.addColorStop(1, '#10131d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.strokeStyle = 'rgba(222,185,121,.075)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i += 1) {
    const y = 112 + i * 58;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke();
  }
  for (let i = 0; i < 30; i += 1) {
    const x = (i * 97 + 31) % WIDTH;
    const y = (i * 71 + time * .6) % HEIGHT;
    ctx.fillStyle = `rgba(246,208,151,${.12 + (i % 3) * .04})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
}

function drawPanel(ctx, rect, sceneIndex, twin, state, time, side) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.62)';
  ctx.shadowBlur = 20;
  rounded(ctx, rect.x - 6, rect.y - 6, rect.w + 12, rect.h + 12, 12, '#231f25', '#a9824f', 2);
  ctx.shadowBlur = 0;
  rounded(ctx, rect.x - 3, rect.y - 3, rect.w + 6, rect.h + 6, 9, '#161b25', '#e1c38a', 1);
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
  ctx.save();
  ctx.translate(rect.x, rect.y);
  ctx.scale(rect.w / 800, rect.h / 600);
  drawScene(ctx, sceneIndex, twin, time);
  ctx.restore();
  ctx.restore();

  ctx.fillStyle = '#d7bd8e';
  ctx.font = `600 11px ${SANS}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(side === 0 ? 'I  ·  THE ORIGINAL' : 'II  ·  THE TWIN', rect.x + 2, rect.y - 20);
  ctx.textAlign = 'right';
  ctx.fillText(side === state.activePanel ? 'ACTIVE' : 'COMPARE', rect.x + rect.w - 2, rect.y - 20);
  if (side === state.activePanel && state.phase === 'play') {
    ctx.strokeStyle = 'rgba(255,224,164,.75)';
    ctx.lineWidth = 1;
    ctx.strokeRect(rect.x - 4.5, rect.y - 4.5, rect.w + 9, rect.h + 9);
  }
}

function findCenter(rect, difference) {
  return { x: rect.x + difference.x / 800 * rect.w, y: rect.y + difference.y / 600 * rect.h };
}

function drawMarkers(ctx, state, time) {
  const scene = SCENES[state.sceneIndex];
  for (const index of state.found) {
    const d = scene.differences[index];
    for (const rect of PANELS) {
      const c = findCenter(rect, d);
      const pop = Math.min(1, (time - (state.markerTimes[index] ?? 0)) * 3);
      const radius = (14 + Math.max(0, 1 - pop) * 13 + Math.sin(time * 3 + index) * 1.2);
      ctx.save();
      ctx.globalAlpha = .23;
      ctx.beginPath(); ctx.arc(c.x, c.y, radius + 8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe29a'; ctx.fill();
      ctx.globalAlpha = .96;
      ctx.beginPath(); ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
      ctx.lineWidth = 2.7; ctx.strokeStyle = '#fff2c4'; ctx.stroke();
      ctx.beginPath(); ctx.arc(c.x, c.y, Math.max(3, radius - 4), 0, Math.PI * 2);
      ctx.lineWidth = 1; ctx.strokeStyle = '#e6ad5c'; ctx.stroke();
      ctx.restore();
    }
  }
  if (state.hintIndex >= 0 && !state.found.has(state.hintIndex)) {
    const d = scene.differences[state.hintIndex];
    const c = findCenter(PANELS[state.activePanel], d);
    const pulse = .62 + (Math.sin(time * 4.1) + 1) * .1;
    ctx.save();
    ctx.globalAlpha = pulse;
    const glow = ctx.createRadialGradient(c.x, c.y, 3, c.x, c.y, 58);
    glow.addColorStop(0, 'rgba(255,229,153,.92)');
    glow.addColorStop(1, 'rgba(255,207,114,0)');
    ctx.fillStyle = glow; ctx.fillRect(c.x - 58, c.y - 58, 116, 116);
    ctx.beginPath(); ctx.arc(c.x, c.y, 13 + Math.sin(time * 4) * 2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,221,145,.24)'; ctx.fill();
    ctx.setLineDash([4, 6]); ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 2;
    ctx.shadowColor = '#ffe3a2'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(c.x, c.y, 24 + Math.sin(time * 4) * 3, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();
  }
}

function drawHUD(ctx, state, time) {
  const scene = SCENES[state.sceneIndex];
  text(ctx, 'TWINLIGHT', 34, 30, 18, '#e8c991', 'left', SANS, '700');
  text(ctx, 'ATELIER', 34, 54, 25, CREAM, 'left', FONT, 'normal');
  text(ctx, `GALLERY  ${String(state.sceneIndex + 1).padStart(2, '0')} / 06`, 244, 30, 10, '#b7a982', 'left', SANS, '700');
  text(ctx, scene.name, 244, 57, 22, CREAM, 'left', FONT);
  text(ctx, scene.subtitle, 245, 82, 12, MUTED, 'left', FONT);

  rounded(ctx, 474, 17, 214, 70, 13, gradient(ctx, 474, 17, 214, 70, '#28262b', '#1d202c'), '#786849', 1);
  text(ctx, 'DIFFERENCES REMAINING', 581, 34, 10, '#d7bd8e', 'center', SANS, '700');
  const remain = SCENES[state.sceneIndex].differences.length - state.found.size;
  text(ctx, String(remain), 544, 64, 29, '#ffdc9d', 'center', SANS, '700');
  text(ctx, 'TO FIND', 603, 64, 11, '#bcb1a0', 'left', SANS, '700');
  for (let i = 0; i < SCENES[state.sceneIndex].differences.length; i += 1) {
    const x = 533 + i * 14;
    ctx.beginPath(); ctx.arc(x, 101, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = state.found.has(i) ? '#f5cb80' : '#383943';
    ctx.fill();
    ctx.strokeStyle = state.found.has(i) ? '#ffeac0' : '#77727a';
    ctx.lineWidth = 1; ctx.stroke();
  }

  const timeLabel = `${String(Math.floor(state.elapsed / 60)).padStart(2, '0')}:${String(Math.floor(state.elapsed % 60)).padStart(2, '0')}`;
  text(ctx, 'TIME', 746, 28, 10, '#b6a887', 'left', SANS, '700');
  text(ctx, timeLabel, 746, 54, 23, CREAM, 'left', SANS, '700');
  text(ctx, 'SCORE', 852, 28, 10, '#b6a887', 'left', SANS, '700');
  text(ctx, String(state.score), 852, 54, 23, CREAM, 'left', SANS, '700');
  text(ctx, `×${Math.max(1, state.combo)}`, 852, 81, 11, '#f2cd84', 'left', SANS, '700');
  text(ctx, 'STREAK', 881, 81, 9, '#aaa39b', 'left', SANS, '700');
  text(ctx, 'MISSES', 964, 28, 10, '#b6a887', 'left', SANS, '700');
  text(ctx, String(state.mistakes), 964, 54, 21, '#f1a08f', 'left', SANS, '700');
  text(ctx, 'HINTS', 1040, 28, 10, '#b6a887', 'left', SANS, '700');
  text(ctx, String(state.hints), 1040, 54, 21, '#bce1d2', 'left', SANS, '700');
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath(); ctx.arc(1051 + i * 13, 80, 4, 0, Math.PI * 2);
    ctx.fillStyle = i < state.hints ? '#abd7c3' : '#42434a'; ctx.fill();
  }
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath(); ctx.arc(50 + i * 13, 101, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = i <= state.maxUnlocked ? '#e5c27e' : '#44434a'; ctx.fill();
  }
  text(ctx, 'GALLERIES', 137, 101, 9, '#a29c91', 'left', SANS, '700');
  if (state.toast && time < state.toast.until) {
    const age = state.toast.until - time;
    const alpha = Math.min(1, Math.min((2.8 - age) * 3, age * 2));
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    rounded(ctx, 382, 113, 388, 34, 16, 'rgba(25,27,36,.94)', '#d9bc82', 1);
    text(ctx, state.toast.message, 576, 130, 13, '#ffedca', 'center', FONT);
    ctx.restore();
  }
}

const TOOLBAR = [
  { id: 'hint', label: 'HINT', key: 'H', x: 75, w: 125 },
  { id: 'lens', label: 'MAGNIFIER', key: 'L', x: 210, w: 150 },
  { id: 'pause', label: 'PAUSE', key: 'P', x: 370, w: 128 },
  { id: 'sound', label: 'SOUND', key: 'M', x: 508, w: 128 },
  { id: 'restart', label: 'RESTART', key: 'R', x: 646, w: 140 },
  { id: 'scenes', label: 'SCENES', key: '1–6', x: 796, w: 132 },
  { id: 'help', label: 'HELP', key: '?', x: 938, w: 132 },
];

function drawToolbar(ctx, state) {
  for (const button of TOOLBAR) {
    const active = button.id === 'lens' && state.lens;
    const disabled = button.id === 'hint' && state.hints <= 0;
    rounded(ctx, button.x, 590, button.w, 43, 9,
      active ? '#3d493f' : disabled ? '#22232b' : gradient(ctx, button.x, 590, button.w, 43, '#292a32', '#20232c'),
      active ? '#9eb38b' : disabled ? '#414047' : '#686052', 1);
    text(ctx, button.label, button.x + button.w / 2, 606, 11, disabled ? '#76757b' : CREAM, 'center', SANS, '700');
    text(ctx, button.key, button.x + button.w / 2, 621, 9, active ? '#d6e5bb' : '#a9a39a', 'center', SANS);
  }
  text(ctx, 'ARROWS / WASD move reticle    TAB or Q / E switch painting    ENTER / SPACE find    Hold-drag to compare', 576, 659, 10, '#aaa69e', 'center', SANS);
  text(ctx, 'AANX CODE', 576, 695, 10, '#8e8067', 'center', SANS, '700');
}

function drawReticle(ctx, state, pointer) {
  let p = pointer;
  if (!p || p.x < PANELS[0].x || p.x > PANELS[1].x + PANELS[1].w || p.y < PANELS[0].y || p.y > PANELS[0].y + PANELS[0].h) {
    p = state.reticle;
    const rect = PANELS[state.activePanel];
    p = { x: rect.x + p.x / 800 * rect.w, y: rect.y + p.y / 600 * rect.h };
  }
  if (state.phase !== 'play') return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,246,218,.95)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(p.x - 16, p.y); ctx.lineTo(p.x - 6, p.y); ctx.moveTo(p.x + 6, p.y); ctx.lineTo(p.x + 16, p.y);
  ctx.moveTo(p.x, p.y - 16); ctx.lineTo(p.x, p.y - 6); ctx.moveTo(p.x, p.y + 6); ctx.lineTo(p.x, p.y + 16); ctx.stroke();
  ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#ffe8af'; ctx.fill();
  ctx.restore();
}

function drawLens(ctx, state, pointer, time) {
  if (!state.lens && !state.dragging) return;
  let mouse = pointer;
  if (!mouse || mouse.x < PANELS[0].x || mouse.x > PANELS[1].x + PANELS[1].w || mouse.y < 120 || mouse.y > 580) {
    const active = PANELS[state.activePanel];
    mouse = { x: active.x + state.reticle.x / 800 * active.w, y: active.y + state.reticle.y / 600 * active.h };
  }
  const sourcePanel = mouse.x < WIDTH / 2 ? 1 : 0;
  const source = PANELS[sourcePanel];
  const targetX = Math.max(100, Math.min(WIDTH - 100, mouse.x + (mouse.x < WIDTH / 2 ? 112 : -112)));
  const targetY = Math.max(186, Math.min(530, mouse.y));
  const localX = Math.max(0, Math.min(800, (mouse.x - PANELS[1 - sourcePanel].x) / PANELS[1 - sourcePanel].w * 800));
  const localY = Math.max(0, Math.min(600, (mouse.y - source.y) / source.h * 600));
  const radius = 73;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.arc(targetX, targetY, radius + 4, 0, Math.PI * 2); ctx.fillStyle = '#18202a'; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.arc(targetX, targetY, radius, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#17202a'; ctx.fillRect(targetX - radius, targetY - radius, radius * 2, radius * 2);
  const zoom = 2.15;
  ctx.translate(targetX, targetY);
  ctx.scale(zoom * source.w / 800, zoom * source.h / 600);
  ctx.translate(-localX, -localY);
  drawScene(ctx, state.sceneIndex, state.activePanel === 0, time);
  ctx.restore();
  ctx.beginPath(); ctx.arc(targetX, targetY, radius + 2, 0, Math.PI * 2);
  ctx.lineWidth = 6; ctx.strokeStyle = '#d7bb82'; ctx.stroke();
  ctx.beginPath(); ctx.arc(targetX, targetY, radius - 5, 0, Math.PI * 2);
  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,246,221,.8)'; ctx.stroke();
  text(ctx, 'TWIN DETAIL', targetX, targetY + radius + 15, 9, '#f1d8a3', 'center', SANS, '700');
}

function drawModal(ctx, state, time) {
  ctx.fillStyle = 'rgba(8,10,17,.69)';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const x = 184, y = 128, w = 784, h = 468;
  rounded(ctx, x, y, w, h, 22, gradient(ctx, x, y, w, h, '#28232b', '#171b27'), '#c2a16b', 2);
  rounded(ctx, x + 7, y + 7, w - 14, h - 14, 17, 'rgba(0,0,0,0)', 'rgba(247,220,168,.23)', 1);
  if (state.phase === 'title' || state.phase === 'select') {
    text(ctx, state.phase === 'title' ? 'A PAIR OF PAINTINGS. A HANDFUL OF SECRETS.' : 'CHOOSE AN UNLOCKED GALLERY', WIDTH / 2, 164, 11, '#d6bb84', 'center', SANS, '700');
    text(ctx, 'Twinlight Atelier', WIDTH / 2, 201, 34, CREAM, 'center');
    text(ctx, 'Choose a gallery, then restore its twin to harmony.', WIDTH / 2, 233, 14, '#c0b9ad', 'center');
    const selected = state.sceneIndex;
    const cardW = 222, gap = 14, startX = 232;
    for (let i = 0; i < 6; i += 1) {
      const col = i % 3, row = Math.floor(i / 3);
      const cx = startX + col * (cardW + gap), cy = 266 + row * 60;
      const unlocked = i <= state.maxUnlocked;
      rounded(ctx, cx, cy, cardW, 49, 9,
        i === selected ? '#494039' : unlocked ? '#252a34' : '#20212a',
        i === selected ? '#f0ce8b' : '#59514a', i === selected ? 2 : 1);
      text(ctx, `${String(i + 1).padStart(2, '0')}  ${unlocked ? SCENES[i].name : 'Gallery sealed'}`, cx + 12, cy + 18, 12, unlocked ? CREAM : '#8b8990', 'left', FONT);
      text(ctx, unlocked ? 'OPEN' : 'LOCKED', cx + 12, cy + 36, 8, unlocked ? '#adba9c' : '#77717a', 'left', SANS, '700');
    }
    rounded(ctx, 425, 401, 302, 53, 14, gradient(ctx, 425, 401, 302, 53, '#e8c98f', '#bd8b54'), '#fae5b7', 1);
    text(ctx, 'ENTER THE ATELIER', 576, 428, 13, '#28242a', 'center', SANS, '700');
    text(ctx, `BEST SCORE  ${state.bestScore}`, WIDTH / 2, 482, 11, '#cab991', 'center', SANS, '700');
    text(ctx, state.phase === 'select' ? 'Choose a gallery and enter it   ·   Esc returns to play' : 'Click a painting to begin   ·   ? for the field guide', WIDTH / 2, 533, 12, '#aca79e', 'center');
  } else if (state.phase === 'help') {
    text(ctx, 'FIELD GUIDE', WIDTH / 2, 184, 12, '#d6bb84', 'center', SANS, '700');
    text(ctx, 'Compare the twins. Find each quiet change.', WIDTH / 2, 220, 28, CREAM, 'center');
    const rows = [
      ['ARROWS / WASD', 'Move the reticle around your active painting'],
      ['TAB  ·  Q / E', 'Switch between the original and its twin'],
      ['ENTER  ·  SPACE', 'Mark a detail you believe has changed'],
      ['H  ·  L', 'Pulse a hint  ·  toggle the magnifier'],
      ['P  ·  ESC  ·  M', 'Pause  ·  close this guide  ·  mute sound'],
      ['R  ·  1–6', 'Restart this gallery  ·  jump to an unlocked one'],
    ];
    rows.forEach(([key, description], i) => {
      const yy = 271 + i * 35;
      rounded(ctx, 236, yy - 14, 174, 28, 7, '#353039', '#6e604a');
      text(ctx, key, 323, yy, 11, '#efd39a', 'center', SANS, '700');
      text(ctx, description, 433, yy, 13, '#d1c9bc', 'left', FONT);
    });
    text(ctx, 'A held drag also opens the lens. A wrong guess is only a gentle nudge.', WIDTH / 2, 514, 12, '#a9a39b', 'center');
    text(ctx, 'Press ? or ESC to return', WIDTH / 2, 556, 13, '#f0d496', 'center');
  } else if (state.phase === 'pause') {
    text(ctx, 'THE GALLERY IS STILL', WIDTH / 2, 236, 12, '#d6bb84', 'center', SANS, '700');
    text(ctx, 'Paused', WIDTH / 2, 286, 38, CREAM, 'center');
    text(ctx, 'Your paintings will wait right here.', WIDTH / 2, 333, 15, '#c0b9ad', 'center');
    rounded(ctx, 437, 382, 278, 54, 13, '#d7b87e', '#f7e3b5', 1);
    text(ctx, 'RETURN TO PAINTINGS', WIDTH / 2, 409, 12, '#27242a', 'center', SANS, '700');
    text(ctx, 'P or Esc to resume  ·  ? for controls', WIDTH / 2, 480, 12, '#b8afa0', 'center');
  } else if (state.phase === 'complete' || state.phase === 'gallery') {
    const isGallery = state.phase === 'gallery';
    text(ctx, isGallery ? 'ALL SIX GALLERIES RESTORED' : 'THE TWINS ARE IN HARMONY', WIDTH / 2, 201, 12, '#ddc18d', 'center', SANS, '700');
    text(ctx, isGallery ? 'A perfect collection' : SCENES[state.sceneIndex].name, WIDTH / 2, 243, 32, CREAM, 'center');
    const stars = state.stars || 3;
    text(ctx, '✦'.repeat(stars) + '☆'.repeat(3 - stars), WIDTH / 2, 294, 29, '#f3d48f', 'center');
    text(ctx, `SCORE  ${isGallery ? state.totalScore : state.score}     ·     BEST  ${isGallery ? state.bestScore : state.sceneBests[state.sceneIndex]}`, WIDTH / 2, 339, 15, '#d8c8a9', 'center', SANS, '700');
    text(ctx, `${state.found.size} differences found  ·  ${state.mistakes} missed details  ·  ${Math.floor(state.elapsed)} seconds`, WIDTH / 2, 377, 13, '#bdb5a8', 'center');
    const action = isGallery ? 'PLAY THE COLLECTION AGAIN' : 'NEXT GALLERY';
    rounded(ctx, 403, 420, 346, 55, 14, gradient(ctx, 403, 420, 346, 55, '#e5c78e', '#bd8951'), '#f7e3b5', 1);
    text(ctx, action, WIDTH / 2, 448, 13, '#29242a', 'center', SANS, '700');
    text(ctx, 'Enter to continue  ·  Esc to visit galleries', WIDTH / 2, 516, 12, '#b8afa0', 'center');
  }
  if (state.phase === 'complete' && time < state.completeUntil) {
    ctx.save();
    ctx.globalAlpha = .9;
    for (let i = 0; i < 22; i += 1) {
      const x = (i * 137 + 19) % WIDTH;
      const y = (i * 89 + Math.sin(time * 3 + i) * 12) % HEIGHT;
      ctx.fillStyle = i % 2 ? '#f1d28e' : '#dc9184';
      ctx.fillRect(x, y, 3, 3);
    }
    ctx.restore();
  }
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const view = { scale: 1, x: 0, y: 0 };

  function toPoint(event) {
    const bounds = canvas.getBoundingClientRect();
    const ratio = canvas.width / bounds.width;
    return {
      x: (event.clientX - bounds.left) * ratio / view.scale - view.x / view.scale,
      y: (event.clientY - bounds.top) * ratio / view.scale - view.y / view.scale,
    };
  }

  function panelAt(point) {
    for (let i = 0; i < PANELS.length; i += 1) {
      const p = PANELS[i];
      if (point.x >= p.x && point.x <= p.x + p.w && point.y >= p.y && point.y <= p.y + p.h) return i;
    }
    return -1;
  }

  function buttonAt(point, phase) {
    if (phase === 'play') {
      for (const button of TOOLBAR) if (point.x >= button.x && point.x <= button.x + button.w && point.y >= 590 && point.y <= 634) return button.id;
    }
    if (phase === 'title' || phase === 'select') {
      const startX = 232, cardW = 222, gap = 14;
      for (let i = 0; i < 6; i += 1) {
        const x = startX + i % 3 * (cardW + gap), y = 266 + Math.floor(i / 3) * 60;
        if (point.x >= x && point.x <= x + cardW && point.y >= y && point.y <= y + 49) return `scene:${i}`;
      }
      if (point.x >= 425 && point.x <= 727 && point.y >= 401 && point.y <= 454) return 'start';
    }
    if (phase === 'pause' && point.y >= 382 && point.y <= 436 && point.x >= 437 && point.x <= 715) return 'resume';
    if (phase === 'help') return 'close';
    if (phase === 'complete' || phase === 'gallery') {
      if (point.y >= 420 && point.y <= 475 && point.x >= 403 && point.x <= 749) return 'next';
      if (point.y > 490) return 'scenes';
    }
    return null;
  }

  function draw(state, pointer) {
    fitCanvas(canvas, ctx, view);
    const time = state.shot ? state.shotTime : state.elapsed + state.animationTime;
    paintBackground(ctx, time);
    const shake = state.wrongUntil > time ? Math.sin((state.wrongUntil - time) * 44) * 3 : 0;
    ctx.save();
    ctx.translate(shake, 0);
    drawPanel(ctx, PANELS[0], state.sceneIndex, false, state, time, 0);
    drawPanel(ctx, PANELS[1], state.sceneIndex, true, state, time, 1);
    ctx.restore();
    drawMarkers(ctx, state, time);
    drawHUD(ctx, state, time);
    drawToolbar(ctx, state);
    drawReticle(ctx, state, pointer);
    drawLens(ctx, state, pointer, time);
    if (state.wrongUntil > time) {
      const shake = Math.sin((state.wrongUntil - time) * 44) * 5;
      ctx.save();
      ctx.translate(shake, 0);
      rounded(ctx, 468, 548, 216, 25, 12, 'rgba(112,53,55,.93)', '#d58a77', 1);
      text(ctx, 'Not quite — keep looking', 576, 561, 11, '#ffe2cb', 'center');
      ctx.restore();
    }
    if (state.phase !== 'play') drawModal(ctx, state, time);
  }

  return { draw, toPoint, panelAt, buttonAt };
}
