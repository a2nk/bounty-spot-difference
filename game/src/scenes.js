export const SCENES = [
  {
    name: 'Lantern Harbor',
    subtitle: 'Where the tide keeps old secrets',
    differences: [
      { x: 666, y: 198, radius: 34, label: 'The lighthouse lamp went dark' },
      { x: 280, y: 350, radius: 31, label: 'A scarlet sail turned to teal' },
      { x: 539, y: 424, radius: 24, label: 'A little buoy appeared' },
      { x: 144, y: 300, radius: 25, label: 'A harbor window disappeared' },
      { x: 445, y: 134, radius: 25, label: 'One gull flew away' },
      { x: 367, y: 441, radius: 35, label: 'The skiff drifted to the right' },
      { x: 666, y: 496, radius: 30, label: 'A reflection changed to rose gold' },
      { x: 193, y: 249, radius: 22, label: 'A hanging lantern was lit' },
    ],
  },
  {
    name: 'The Clockwork Garden',
    subtitle: 'A garden that ticks after midnight',
    differences: [
      { x: 627, y: 155, radius: 32, label: 'The clock hands changed places' },
      { x: 167, y: 300, radius: 24, label: 'A berry grew on the topiary' },
      { x: 350, y: 205, radius: 25, label: 'A butterfly changed from blue to gold' },
      { x: 541, y: 420, radius: 23, label: 'A gear slipped off the fountain' },
      { x: 417, y: 302, radius: 29, label: 'The fountain reached higher' },
      { x: 268, y: 452, radius: 29, label: 'The bench gained a brass stripe' },
      { x: 728, y: 362, radius: 22, label: 'A tulip changed from coral to violet' },
      { x: 704, y: 186, radius: 23, label: 'A small songbird appeared' },
    ],
  },
  {
    name: 'Ember Night Market',
    subtitle: 'The last market before the dawn',
    differences: [
      { x: 176, y: 251, radius: 28, label: 'The awning stripes changed to gold' },
      { x: 290, y: 395, radius: 23, label: 'A spice jar went missing' },
      { x: 429, y: 161, radius: 24, label: 'One string light went dark' },
      { x: 663, y: 215, radius: 26, label: 'A banner turned from blue to red' },
      { x: 543, y: 339, radius: 25, label: 'A curl of steam appeared' },
      { x: 704, y: 434, radius: 32, label: 'The market cat changed places' },
      { x: 419, y: 448, radius: 26, label: 'One orange vanished from the tray' },
      { x: 110, y: 360, radius: 22, label: 'A lantern began to glow' },
    ],
  },
  {
    name: 'Observatory Library',
    subtitle: 'A quiet room for impossible distances',
    differences: [
      { x: 620, y: 137, radius: 33, label: 'The crescent moon became full' },
      { x: 423, y: 310, radius: 31, label: 'The telescope turned toward the stars' },
      { x: 135, y: 341, radius: 24, label: 'A book changed from red to jade' },
      { x: 678, y: 405, radius: 28, label: 'The globe shifted to another hemisphere' },
      { x: 326, y: 220, radius: 23, label: 'A candle was snuffed out' },
      { x: 751, y: 360, radius: 25, label: 'The library ladder moved' },
      { x: 538, y: 180, radius: 24, label: 'A star appeared on the chart' },
      { x: 246, y: 265, radius: 23, label: 'An owl opened one bright eye' },
    ],
  },
  {
    name: 'Sunken Coral Temple',
    subtitle: 'A palace kept safe by the sea',
    differences: [
      { x: 165, y: 336, radius: 25, label: 'A fish changed from amber to pink' },
      { x: 280, y: 468, radius: 25, label: 'A new coral branch appeared' },
      { x: 574, y: 398, radius: 31, label: 'The turtle gained a shell mark' },
      { x: 682, y: 230, radius: 25, label: 'One bubble floated away' },
      { x: 400, y: 219, radius: 23, label: 'A temple gem went missing' },
      { x: 535, y: 130, radius: 30, label: 'A shaft of sunlight changed direction' },
      { x: 741, y: 325, radius: 24, label: 'A little seahorse joined the reef' },
      { x: 126, y: 547, radius: 28, label: 'A sea grass blade appeared' },
    ],
  },
  {
    name: 'Aurora Snow Village',
    subtitle: 'Warm windows beneath a dancing sky',
    differences: [
      { x: 391, y: 105, radius: 36, label: 'The aurora shifted from green to violet' },
      { x: 599, y: 213, radius: 29, label: 'Smoke rose from the chimney' },
      { x: 147, y: 356, radius: 24, label: 'A cabin window was lit' },
      { x: 679, y: 445, radius: 25, label: 'The snowman gained a red scarf' },
      { x: 489, y: 492, radius: 30, label: 'The sled moved beside the pine' },
      { x: 708, y: 429, radius: 23, label: 'A pine picked up a gold ornament' },
      { x: 523, y: 184, radius: 25, label: 'A star joined the northern sky' },
      { x: 312, y: 519, radius: 25, label: 'A trail of footprints appeared' },
    ],
  },
];

const TAU = Math.PI * 2;

function rounded(ctx, x, y, w, h, r, color, stroke, lineWidth = 2) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function circle(ctx, x, y, r, color, stroke, width = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = color;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function line(ctx, color, width, ...points) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function poly(ctx, points, fill, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function glow(ctx, x, y, radius, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.globalAlpha = 1;
}

function star(ctx, x, y, r, color, points = 4) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const a = -Math.PI / 2 + i * Math.PI / points;
    const d = i % 2 ? r * 0.28 : r;
    const px = x + Math.cos(a) * d;
    const py = y + Math.sin(a) * d;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function clouds(ctx, color, y) {
  ctx.fillStyle = color;
  for (const [x, w, h] of [[85, 180, 34], [344, 230, 28], [650, 200, 36]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, 0, Math.PI, 0);
    ctx.lineTo(x + w / 2, y + 15);
    ctx.lineTo(x - w / 2, y + 15);
    ctx.closePath();
    ctx.fill();
  }
}

function drawHarbor(ctx, twin, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#17233d');
  sky.addColorStop(.52, '#bd6472');
  sky.addColorStop(.73, '#f2ad78');
  sky.addColorStop(1, '#285268');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 800, 600);
  glow(ctx, 421, 318, 180, '#ffb36b', .8);
  circle(ctx, 422, 279, 57, '#ffd79c');
  circle(ctx, 398, 266, 61, '#d77b7a');
  for (let i = 0; i < 32; i += 1) {
    const x = (i * 83 + 23) % 800;
    const y = 55 + (i * 47) % 205;
    star(ctx, x, y, i % 5 === 0 ? 3 : 1.5, 'rgba(255,230,196,.8)');
  }
  poly(ctx, [0, 313, 96, 238, 170, 303, 264, 231, 354, 304, 442, 246, 538, 304, 629, 225, 800, 310, 800, 365, 0, 365], '#344358');
  poly(ctx, [0, 352, 800, 342, 800, 600, 0, 600], '#153b51');
  for (let i = 0; i < 30; i += 1) {
    const x = (i * 97 + 12) % 800;
    const y = 378 + (i * 39) % 203;
    const w = 12 + i % 29;
    line(ctx, i % 4 === 0 ? 'rgba(255,182,118,.55)' : 'rgba(113,188,194,.28)', 1 + i % 3, x, y, x + w, y + Math.sin(i + t * .2) * 2);
  }
  // Lighthouse and its stepped stone quay.
  rounded(ctx, 611, 266, 106, 105, 8, '#27394c', '#d2a16e');
  poly(ctx, [641, 170, 690, 170, 706, 279, 625, 279], '#e8d2b1', '#765a4d', 4);
  rounded(ctx, 635, 151, 62, 28, 8, '#493d4b', '#e7bd80', 3);
  poly(ctx, [625, 152, 667, 112, 707, 152], '#6a4e52', '#e8bd7d', 3);
  rounded(ctx, 649, 184, 32, 31, 4, '#243c4f', '#dcac76', 3);
  for (const x of [639, 687]) rounded(ctx, x, 226, 11, 25, 4, '#8a6558');
  if (!(twin && twin[0])) {
    glow(ctx, 666, 198, 83, '#ffe8a0', .75);
    circle(ctx, 666, 198, 10, '#fff0bd');
    line(ctx, 'rgba(255,231,173,.4)', 1, 669, 197, 799, 147);
  } else circle(ctx, 666, 198, 6, '#758394');
  // Harborfront houses.
  for (const [x, w, h, roof] of [[38, 116, 121, '#674953'], [127, 99, 145, '#544758'], [730, 115, 128, '#74534c']]) {
    rounded(ctx, x, 310 - h / 3, w, h, 5, '#394554', '#d5a26b', 3);
    poly(ctx, [x - 8, 320 - h / 3, x + w / 2, 277 - h / 3, x + w + 9, 320 - h / 3], roof, '#d6a878', 3);
    for (let row = 0; row < 2; row += 1) for (let col = 0; col < 2; col += 1) {
      const wx = x + 17 + col * (w - 43);
      const wy = 337 - h / 3 + row * 37;
      if (x === 127 && twin && twin[3] && row === 0 && col === 0) continue;
      rounded(ctx, wx, wy, 19, 22, 3, (row + col) % 2 ? '#f5bc77' : '#9a7180', '#e5c394', 2);
      line(ctx, '#6d5960', 2, wx + 9, wy + 2, wx + 9, wy + 20);
    }
  }
  // Hanging lanterns, cables and gulls.
  line(ctx, '#263849', 4, 0, 286, 208, 235, 395, 273, 588, 236, 800, 269);
  for (const [x, y] of [[193, 244], [331, 253], [500, 247]]) {
    line(ctx, '#e7bd84', 2, x, y - 15, x, y - 2);
    if (!(twin && twin[7] && x === 193)) {
      glow(ctx, x, y + 6, 25, '#ffc978', .4);
      rounded(ctx, x - 9, y - 3, 18, 19, 5, '#f3bd72', '#704e49', 2);
    }
  }
  for (const [i, x] of [401, 444, 471, 506].entries()) {
    if (twin && twin[4] && i === 1) continue;
    line(ctx, '#e7d6bc', 2, x - 10, 123 + i * 4, x, 130 + i * 4, x + 11, 121 + i * 4);
    line(ctx, '#e7d6bc', 2, x, 130 + i * 4, x - 2, 141 + i * 4);
  }
  // Small moored vessels.
  const sail = twin && twin[1] ? '#3dabb0' : '#c95854';
  poly(ctx, [215, 384, 370, 384, 344, 411, 240, 411], '#293344', '#dbb47c', 3);
  line(ctx, '#f0d7a4', 3, 287, 315, 287, 385);
  poly(ctx, [291, 321, 291, 375, 339, 367], sail, '#f2d3a0', 2);
  poly(ctx, [280, 330, 280, 372, 249, 367], '#f4d0a0', '#c79972', 2);
  const bx = twin && twin[5] ? 384 : 350;
  poly(ctx, [bx - 56, 437, bx + 64, 437, bx + 48, 458, bx - 40, 458], '#352f3b', '#c89c6d', 3);
  line(ctx, '#dac096', 2, bx, 414, bx, 438);
  poly(ctx, [bx + 2, 417, bx + 2, 434, bx + 33, 431], '#f3cd9c', '#d4a875', 2);
  // Reflection columns and quiet foreground details.
  for (const [i, x] of [423, 666, 286, 708].entries()) {
    const color = i === 1 && twin && twin[6] ? 'rgba(235,132,147,.68)' : 'rgba(255,181,115,.46)';
    for (let j = 0; j < 5; j += 1) {
      const yy = 384 + j * 28;
      line(ctx, color, 2 + (j % 2), x + Math.sin(j * 7 + t) * 12 - (j * 3), yy, x + 18 + Math.cos(j * 4) * 12, yy + 2);
    }
  }
  if (twin && twin[2]) {
    circle(ctx, 539, 424, 13, '#d99562', '#fff0c1', 3);
    line(ctx, '#523f4c', 2, 539, 411, 539, 438);
  } else circle(ctx, 539, 424, 11, '#b8c2b9');
  for (let i = 0; i < 5; i += 1) line(ctx, '#9cc3c2', 2, i * 160 + 15, 560 + (i % 2) * 17, i * 160 + 40, 560 + (i % 2) * 17);
  // A weathered foreground jetty adds a second layer to the quiet waterline.
  poly(ctx, [0, 489, 197, 489, 214, 516, 0, 518], '#5d4b49', '#d2a46e', 3);
  for (let i = 0; i < 7; i += 1) {
    line(ctx, i % 2 ? '#ad805b' : '#8d684f', 2, 8, 494 + i * 3, 188, 494 + i * 3);
    if (i < 5) line(ctx, 'rgba(238,193,128,.5)', 1, 21 + i * 34, 497, 29 + i * 34, 497);
  }
  for (const x of [18, 186]) {
    rounded(ctx, x, 476, 14, 75, 4, '#584443', '#bd9668', 2);
    rounded(ctx, x - 5, 472, 24, 9, 4, '#987254', '#ddba7e', 1);
  }
  rounded(ctx, 92, 459, 35, 44, 5, '#a47652', '#e4bf80', 2);
  line(ctx, '#684b43', 2, 97, 470, 122, 470);
  line(ctx, '#684b43', 2, 97, 483, 122, 483);
  ctx.beginPath();
  ctx.arc(156, 479, 17, Math.PI * .15, Math.PI * 1.82);
  ctx.strokeStyle = '#d7b87d'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath();
  ctx.arc(156, 479, 9, Math.PI * .15, Math.PI * 1.82);
  ctx.strokeStyle = '#a27a55'; ctx.lineWidth = 3; ctx.stroke();
  // A lantern trail runs out to a moored dinghy.
  for (let i = 0; i < 4; i += 1) {
    const x = 420 + i * 22, y = 538 + (i % 2) * 12;
    circle(ctx, x, y, 2.4, i % 2 ? '#ffd18a' : '#e5cda3');
  }
  line(ctx, 'rgba(230,194,139,.65)', 1, 421, 538, 506, 564);
}

function drawGarden(ctx, twin, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#182f43'); sky.addColorStop(.55, '#537865'); sky.addColorStop(1, '#dba56f');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 800, 600);
  for (let i = 0; i < 34; i += 1) star(ctx, (i * 71 + 12) % 800, 40 + (i * 53) % 210, 1 + i % 3, 'rgba(255,233,174,.7)');
  poly(ctx, [0, 313, 90, 245, 180, 300, 284, 218, 371, 304, 470, 226, 562, 301, 669, 215, 800, 296, 800, 600, 0, 600], '#375b53');
  const ground = ctx.createLinearGradient(0, 365, 0, 600);
  ground.addColorStop(0, '#4d7556'); ground.addColorStop(1, '#172f39');
  ctx.fillStyle = ground; ctx.fillRect(0, 351, 800, 249);
  for (let i = 0; i < 14; i += 1) {
    const x = (i * 61 + 8) % 800;
    const y = 395 + i % 4 * 39;
    star(ctx, x, y, 4, i % 2 ? '#dfbd73' : '#e98e81');
  }
  // Clock tower.
  rounded(ctx, 585, 112, 84, 210, 11, '#9e9672', '#413d48', 5);
  poly(ctx, [574, 120, 627, 69, 681, 120], '#493d49', '#d2b476', 4);
  rounded(ctx, 596, 126, 62, 59, 29, '#273745', '#e7c77f', 5);
  circle(ctx, 627, 155, 22, '#e9d8a6');
  for (let i = 0; i < 12; i += 1) {
    const a = i * TAU / 12;
    circle(ctx, 627 + Math.sin(a) * 18, 155 - Math.cos(a) * 18, 1.8, '#514958');
  }
  line(ctx, '#584d50', 3, 627, 155, 627, 139);
  line(ctx, '#584d50', 3, 627, 155, twin && twin[0] ? 641 : 638, 159);
  for (const x of [600, 641]) rounded(ctx, x, 214, 14, 29, 7, '#d7b76f');
  // Hedges, clipped topiary and orange trees.
  for (const x of [80, 207, 463, 697]) {
    rounded(ctx, x, 365, 65, 123, 25, '#244c43', '#90a66e', 3);
    for (let j = 0; j < 9; j += 1) circle(ctx, x + 8 + (j % 3) * 22, 384 + Math.floor(j / 3) * 28, 13, j % 3 ? '#32604b' : '#47704e');
    for (let j = 0; j < 4; j += 1) star(ctx, x + 14 + (j * 19) % 50, 394 + (j * 31) % 73, 4, '#d9af66');
  }
  // Large sculpted topiary.
  line(ctx, '#8a684d', 12, 167, 432, 167, 324);
  circle(ctx, 167, 299, 64, '#244b43', '#81956a', 4);
  circle(ctx, 137, 315, 36, '#315a49');
  circle(ctx, 191, 274, 38, '#36664d');
  if (twin && twin[1]) circle(ctx, 167, 300, 9, '#e66f68');
  for (let i = 0; i < 12; i += 1) star(ctx, 126 + (i * 29) % 82, 260 + (i * 37) % 76, 3, i % 2 ? '#e2bb70' : '#96b77c');
  // Fountain bowl, water and gearwork.
  rounded(ctx, 340, 417, 151, 24, 12, '#a29c7d', '#434751', 4);
  poly(ctx, [352, 436, 479, 436, 459, 471, 371, 471], '#596f68', '#c0ad7a', 3);
  rounded(ctx, 405, 361, 25, 61, 8, '#a79c7a', '#4b4d4a', 3);
  circle(ctx, 417, 357, 44, '#9aa58d', '#d7be82', 4);
  for (let i = 0; i < 9; i += 1) {
    const a = i * TAU / 9;
    circle(ctx, 417 + Math.cos(a) * 33, 357 + Math.sin(a) * 33, 3, '#4d625b');
  }
  circle(ctx, 417, 357, 15, '#445b54', '#d7b976', 3);
  if (twin && twin[3]) {
    for (let a = 0; a < 8; a += 1) {
      const ang = a * TAU / 8;
      circle(ctx, 541 + Math.cos(ang) * 14, 420 + Math.sin(ang) * 14, 4, '#bd9a56');
    }
    circle(ctx, 541, 420, 6, '#5d5548');
  }
  line(ctx, 'rgba(201,227,196,.85)', 4, 417, 345, 417, twin && twin[4] ? 288 : 319);
  for (const [i, x] of [[280, 280], [540, 550]].entries()) {
    rounded(ctx, x - 47, 469, 94, 15, 5, '#8e684d', '#e0bd7d', 3);
    for (let j = 0; j < 3; j += 1) {
      const col = i === 0 && twin && twin[5] && j === 1 ? '#d9b670' : '#493f43';
      rounded(ctx, x - 42 + j * 28, 473, 24, 7, 2, col);
    }
    line(ctx, '#795e4b', 4, x - 35, 484, x - 43, 520);
    line(ctx, '#795e4b', 4, x + 35, 484, x + 43, 520);
  }
  // Flowers and butterflies.
  for (let i = 0; i < 16; i += 1) {
    const x = 35 + (i * 53) % 740, y = 502 + i % 3 * 20;
    line(ctx, '#88a06a', 2, x, y, x, y - 18);
    circle(ctx, x, y - 20, 5, i % 2 ? '#ed9b79' : '#ead07e');
  }
  for (const [i, x] of [[350, 350], [728, 727]].entries()) {
    const y = i ? 186 : 205;
    const wing = twin && twin[2] && i === 0 ? '#e7b666' : '#53c4cb';
    circle(ctx, x - 8, y, 8, wing); circle(ctx, x + 8, y, 8, wing);
    line(ctx, '#263e42', 2, x, y - 4, x, y + 7);
    line(ctx, '#263e42', 1, x, y - 4, x - 6, y - 10);
    line(ctx, '#263e42', 1, x, y - 4, x + 6, y - 10);
  }
  if (twin && twin[6]) {
    poly(ctx, [728, 362, 715, 383, 728, 378, 740, 384], '#8772b6', '#e6c47b', 2);
    line(ctx, '#688953', 3, 728, 380, 728, 402);
  } else {
    poly(ctx, [728, 362, 715, 383, 728, 378, 740, 384], '#ed8874', '#e6c47b', 2);
    line(ctx, '#688953', 3, 728, 380, 728, 402);
  }
  if (twin && twin[7]) {
    circle(ctx, 704, 186, 10, '#d8b15f');
    poly(ctx, [697, 188, 704, 181, 712, 188, 704, 193], '#d8b15f');
  }
}

function drawMarket(ctx, twin, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#20213b'); sky.addColorStop(.52, '#69425a'); sky.addColorStop(1, '#e3815d');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 800, 600);
  glow(ctx, 438, 313, 225, '#ffad65', .46);
  circle(ctx, 579, 107, 34, '#f1d7a2');
  poly(ctx, [0, 334, 99, 278, 177, 323, 274, 264, 367, 330, 484, 270, 590, 322, 701, 250, 800, 307, 800, 600, 0, 600], '#392d43');
  for (let i = 0; i < 20; i += 1) {
    const x = (i * 107 + 31) % 800, y = 48 + (i * 71) % 192;
    star(ctx, x, y, i % 3 + 1, 'rgba(255,227,174,.8)');
  }
  // Market canopy and striped awnings.
  for (const [x, width, top, base, cols] of [
    [61, 242, 242, 367, ['#b6554e', '#e8b66d']],
    [326, 202, 221, 370, ['#315d70', '#e1ad66']],
    [552, 195, 247, 369, ['#87415a', '#e8b66d']],
  ]) {
    rounded(ctx, x, top, width, base - top, 6, '#563c48', '#dbb47c', 3);
    poly(ctx, [x - 8, top + 8, x + width / 2, top - 41, x + width + 8, top + 8], '#553746', '#e6be7c', 4);
    poly(ctx, [x - 4, top + 9, x + width + 4, top + 9, x + width + 2, top + 49, x - 2, top + 49], '#a24f51');
    const band = x === 61 && twin && twin[0] ? '#d9b56c' : cols[0];
    for (let i = 0; i < 8; i += 1) {
      const sw = width / 8;
      if (i % 2 === 0) poly(ctx, [x + i * sw, top + 9, x + (i + 1) * sw, top + 9, x + (i + 1) * sw, top + 49, x + i * sw, top + 49], band);
      if (i % 2 === 0) circle(ctx, x + i * sw + sw / 2, top + 52, 4, '#e8c586');
    }
    for (let i = 0; i < 4; i += 1) {
      rounded(ctx, x + 15 + i * (width - 51) / 4, top + 77, 29, 63, 5, i % 2 ? '#c17857' : '#e2b474', '#654450', 3);
      line(ctx, '#85564f', 2, x + 20 + i * (width - 51) / 4, top + 96, x + 39 + i * (width - 51) / 4, top + 96);
    }
  }
  // Light strand and hanging lamps.
  line(ctx, '#332a3c', 4, 0, 157, 139, 173, 292, 126, 460, 162, 628, 118, 800, 145);
  for (let i = 0; i < 12; i += 1) {
    const x = 33 + i * 66, y = 164 + Math.sin(i * .6) * 18;
    line(ctx, '#ddb982', 2, x, y - 9, x, y);
    if (!(twin && twin[2] && i === 6)) {
      glow(ctx, x, y + 6, 20, '#ffd287', .44);
      circle(ctx, x, y + 5, 6, i % 3 ? '#f6c875' : '#ed8c68');
    } else circle(ctx, x, y + 5, 4, '#7b6470');
  }
  // Stalls, jars, trays and striped produce.
  for (let i = 0; i < 10; i += 1) {
    const x = 78 + i * 68;
    circle(ctx, x, 413 + i % 2 * 11, 12, ['#d66e53', '#e7bc69', '#789b70'][i % 3], '#533d46', 2);
    circle(ctx, x + 18, 418 + i % 2 * 9, 10, ['#e7bc69', '#799b77', '#d96e5c'][i % 3], '#533d46', 2);
  }
  const jarXs = [121, 177, 232, 282, 388, 441, 502, 584, 641, 703];
  jarXs.forEach((x, i) => {
    if (twin && twin[1] && x === 282) return;
    rounded(ctx, x, 374 + i % 3 * 13, 25, 44, 5, ['#9ec3ad', '#e4b66e', '#ba6a68'][i % 3], '#eed4a0', 2);
    rounded(ctx, x + 5, 367 + i % 3 * 13, 15, 9, 3, '#79504b');
    line(ctx, 'rgba(255,255,255,.55)', 2, x + 6, 387 + i % 3 * 13, x + 6, 406 + i % 3 * 13);
  });
  // Hanging fabric banners.
  line(ctx, '#413244', 4, 568, 184, 780, 181);
  poly(ctx, [660, 188, 695, 188, 695, 243, 677, 232, 660, 243], twin && twin[3] ? '#b54e4e' : '#376c88', '#e5bd7c', 2);
  poly(ctx, [714, 188, 746, 188, 746, 235, 730, 227, 714, 236], '#a84e53', '#e5bd7c', 2);
  // Steam and silhouettes.
  for (const [i, x] of [[541, 541], [602, 600], [348, 349]].entries()) {
    if (i === 0 && twin && twin[4]) {
      line(ctx, 'rgba(255,221,179,.8)', 4, x, 339, x + 5, 326, x - 3, 315, x + 8, 300);
      line(ctx, 'rgba(255,221,179,.55)', 2, x + 12, 338, x + 20, 327, x + 12, 314);
    } else {
      line(ctx, 'rgba(255,221,179,.55)', 3, x, 341, x + 5, 331, x - 3, 323);
    }
  }
  // Cat curled on a crate; its twin is across the aisle.
  const catX = twin && twin[5] ? 677 : 730;
  circle(ctx, catX, 445, 24, '#39303b', '#dfb77d', 2);
  circle(ctx, catX + 6, 424, 16, '#42303b', '#dfb77d', 2);
  poly(ctx, [catX - 6, 414, catX - 10, 397, catX + 1, 407], '#42303b', '#dfb77d', 2);
  poly(ctx, [catX + 9, 409, catX + 20, 396, catX + 19, 416], '#42303b', '#dfb77d', 2);
  circle(ctx, catX + 1, 423, 2, '#f1cf8b'); circle(ctx, catX + 11, 423, 2, '#f1cf8b');
  line(ctx, '#d99465', 5, catX + 20, 449, catX + 32, 441, catX + 28, 430);
  const orangeCount = twin && twin[6] ? 2 : 3;
  for (let i = 0; i < orangeCount; i += 1) circle(ctx, 397 + i * 23, 445, 11, '#e98d52', '#805044', 2);
  for (const x of [110, 746]) {
    const on = (x === 110 && twin && twin[7]) || x === 746;
    if (on) {
      glow(ctx, x, 360, 28, '#ffc86b', .55);
      rounded(ctx, x - 9, 345, 18, 29, 6, '#f6c36f', '#68494a', 2);
    }
  }
  // Foreground cobbles catch the market glow.
  for (let i = 0; i < 18; i += 1) line(ctx, 'rgba(238,178,113,.25)', 2, (i * 53) % 800, 500 + i % 4 * 22, (i * 53) % 800 + 28, 500 + i % 4 * 22);
  if (t > 0) glow(ctx, 400, 572, 95, '#e37a5a', .14);
}

function drawLibrary(ctx, twin, t) {
  const bg = ctx.createLinearGradient(0, 0, 0, 600);
  bg.addColorStop(0, '#1a2039'); bg.addColorStop(.45, '#473b52'); bg.addColorStop(1, '#ad755f');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 800, 600);
  glow(ctx, 620, 150, 185, '#8c8ed1', .25);
  for (let i = 0; i < 34; i += 1) star(ctx, (i * 73 + 10) % 800, 27 + (i * 43) % 190, i % 6 === 0 ? 3 : 1.4, 'rgba(247,225,182,.8)');
  // Moon window and its brass frame.
  rounded(ctx, 558, 47, 134, 185, 64, '#28334b', '#d2a768', 7);
  const moon = twin && twin[0] ? '#ffebbd' : '#f7e6bd';
  circle(ctx, 625, 135, twin && twin[0] ? 42 : 38, moon);
  if (!(twin && twin[0])) circle(ctx, 611, 125, 37, '#38415d');
  for (let i = 0; i < 7; i += 1) star(ctx, 579 + i * 16, 76 + (i * 31) % 104, 2, '#fff1c8');
  // Tall shelves and books.
  for (const x of [42, 127, 688]) {
    rounded(ctx, x, 104, 83, 382, 7, '#563e40', '#d2a56d', 4);
    for (let row = 0; row < 5; row += 1) {
      line(ctx, '#d5ad72', 4, x + 5, 171 + row * 64, x + 78, 171 + row * 64);
      for (let i = 0; i < 5; i += 1) {
        const bx = x + 9 + i * 13, h = 36 + (i * 13 + row * 7) % 19;
        const colors = ['#9a5554', '#4d6971', '#c3945d', '#64816d', '#786080'];
        const color = x === 127 && row === 3 && i === 0 && twin && twin[2] ? '#599678' : colors[(i + row) % colors.length];
        rounded(ctx, bx, 168 + row * 64 - h, 10, h, 2, color, '#342f3d', 1);
        line(ctx, 'rgba(242,211,154,.6)', 1, bx + 5, 170 + row * 64 - h, bx + 5, 168 + row * 64 - 4);
      }
    }
  }
  // Telescope and armillary rings.
  const telescopeAngle = twin && twin[1] ? -.48 : -.19;
  ctx.save();
  ctx.translate(423, 321);
  ctx.rotate(telescopeAngle);
  rounded(ctx, -112, -21, 197, 42, 16, '#577a82', '#e1bc77', 5);
  rounded(ctx, 60, -31, 43, 62, 9, '#293746', '#d9b56f', 4);
  rounded(ctx, -126, -29, 27, 58, 8, '#34444b', '#d9b56f', 3);
  ctx.restore();
  line(ctx, '#a27a4d', 9, 417, 344, 395, 421);
  line(ctx, '#a27a4d', 9, 417, 344, 456, 421);
  line(ctx, '#ad8250', 5, 395, 421, 456, 421);
  for (const [cx, cy, rx, ry] of [[421, 305, 71, 31], [421, 305, 51, 53], [421, 305, 42, 70]]) {
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, -.4, 0, TAU); ctx.strokeStyle = '#d5ad6b'; ctx.lineWidth = 3; ctx.stroke();
  }
  circle(ctx, 421, 305, 10, '#e4c078');
  // Desk, charts and inkwell.
  poly(ctx, [252, 424, 554, 424, 525, 460, 276, 460], '#563f43', '#d6aa70', 4);
  line(ctx, '#674b42', 12, 294, 458, 278, 546);
  line(ctx, '#674b42', 12, 510, 458, 526, 546);
  poly(ctx, [317, 405, 393, 405, 379, 416, 307, 416], '#d2b87b', '#6a5151', 2);
  for (let i = 0; i < 8; i += 1) star(ctx, 325 + i * 8, 409 + (i % 2) * 3, 2, '#4d5364');
  // Chart star: optional pinpoint.
  if (twin && twin[6]) star(ctx, 538, 180, 7, '#ffe7a4', 5);
  else star(ctx, 538, 180, 4, '#ffe7a4', 4);
  // Candles, owl, globe and ladder.
  rounded(ctx, 311, 205, 18, 45, 5, '#d4ad70', '#624b48', 2);
  if (!(twin && twin[4])) {
    glow(ctx, 320, 198, 34, '#ffd17c', .45);
    poly(ctx, [316, 205, 320, 188, 324, 205], '#ffdd91');
  }
  // Owl perched on a shelf.
  circle(ctx, 246, 265, 22, '#8b6552', '#e2bd82', 3);
  circle(ctx, 238, 262, 8, '#e8d39b'); circle(ctx, 254, 262, 8, '#e8d39b');
  circle(ctx, 238, 262, twin && twin[7] ? 7 : 5, twin && twin[7] ? '#f6d67f' : '#272d3b');
  circle(ctx, 254, 262, 5, '#272d3b');
  poly(ctx, [242, 273, 250, 273, 246, 280], '#e4aa66');
  circle(ctx, 678, 405, 39, '#527d78', '#d3b77b', 4);
  line(ctx, '#e8d18c', 2, 678, 369, 678, 441);
  line(ctx, '#e8d18c', 2, 642, 405, 714, 405);
  poly(ctx, twin && twin[3] ? [678, 370, 678, 405, 647, 389] : [678, 370, 678, 405, 708, 390], '#98bca0');
  const ladderX = twin && twin[5] ? 729 : 751;
  line(ctx, '#c2a474', 3, ladderX, 335, ladderX, 460);
  for (let y = 344; y < 460; y += 14) line(ctx, '#c2a474', 3, ladderX - 11, y, ladderX + 11, y);
  // Books and a feathered quill across the foreground.
  rounded(ctx, 357, 466, 115, 18, 4, '#9a5553', '#e2bd82', 2);
  rounded(ctx, 380, 449, 119, 18, 4, '#4c7773', '#e2bd82', 2);
  line(ctx, '#d9c292', 3, 454, 418, 491, 383);
  poly(ctx, [491, 383, 473, 384, 480, 373], '#efdda9', '#927c63', 1);
  for (let i = 0; i < 4; i += 1) star(ctx, 82 + i * 23, 527 + (i % 2) * 12, 4, '#deb970');
  if (t > 0) glow(ctx, 416, 525, 105, '#f3c779', .15);
}

function drawSea(ctx, twin, t) {
  const water = ctx.createLinearGradient(0, 0, 0, 600);
  water.addColorStop(0, '#1d5470'); water.addColorStop(.44, '#207a86'); water.addColorStop(1, '#102f4c');
  ctx.fillStyle = water; ctx.fillRect(0, 0, 800, 600);
  // Sunbeams taper through the water.
  for (let i = 0; i < 7; i += 1) {
    const x = 458 + i * 27;
    poly(ctx, [x, 0, x + 13, 0, x + 80 + i * 12, 402, x - 9, 402], `rgba(158,236,215,${.055 + i % 3 * .018})`);
  }
  glow(ctx, 527, 106, 130, '#d5fff0', .28);
  for (let i = 0; i < 33; i += 1) {
    const x = (i * 77 + 22) % 800, y = 35 + (i * 61) % 540;
    circle(ctx, x, y, 1 + i % 3, 'rgba(205,247,233,.5)');
  }
  // Temple ruin silhouette and carved portal.
  poly(ctx, [95, 360, 102, 190, 170, 190, 178, 360, 220, 360, 227, 157, 292, 157, 302, 360, 500, 360, 507, 157, 572, 157, 581, 360, 625, 360, 635, 190, 700, 190, 708, 360, 750, 360, 758, 285, 785, 285, 785, 600, 65, 600, 65, 348], '#a38d6a', '#d8c194', 5);
  poly(ctx, [290, 360, 302, 241, 397, 192, 497, 241, 508, 360], '#16485d', '#dec492', 7);
  poly(ctx, [334, 359, 343, 268, 399, 230, 456, 268, 466, 359], '#123e58', '#7cb7a5', 3);
  for (const x of [141, 262, 536, 659]) {
    for (let y = 209; y < 345; y += 31) {
      rounded(ctx, x, y, 20, 16, 7, '#5a7770', '#d2c193', 2);
      line(ctx, '#deceaa', 1, x + 4, y + 8, x + 16, y + 8);
    }
  }
  for (let i = 0; i < 8; i += 1) {
    const x = 100 + i * 84;
    line(ctx, '#d1bd8f', 2, x, 371, x + 7, 371);
  }
  star(ctx, 400, 219, twin && twin[4] ? 2 : 9, '#f4d37e');
  // Coral fans, sea grass and anemones.
  for (const [i, x] of [[74, 74], [280, 280], [528, 528], [739, 739], [182, 183]].entries()) {
    const base = 563 - (i % 2) * 32;
    const coralColor = ['#ef8b79', '#dc8a74', '#dd7790', '#dfac70', '#83bea6'][i];
    for (let branch = 0; branch < 5; branch += 1) {
      const bx = x + (branch - 2) * 8;
      line(ctx, coralColor, 5, x, base, bx + (branch - 2) * 4, base - 42 - branch % 2 * 21);
      circle(ctx, bx + (branch - 2) * 4, base - 44 - branch % 2 * 21, 4, coralColor);
    }
    if (twin && twin[1]) {
      line(ctx, '#ef9a82', 5, 280, 531, 280, 444);
      line(ctx, '#ef9a82', 5, 280, 487, 296, 465);
      circle(ctx, 280, 442, 5, '#ffc1a0');
    }
    circle(ctx, x - 15, base - 10, 6, '#f4bd78');
    circle(ctx, x + 15, base - 8, 5, '#f4bd78');
  }
  for (let i = 0; i < 7; i += 1) {
    const x = 28 + i * 111;
    line(ctx, '#78b78f', 4, x, 587, x - 13, 531, x - 4, 552, x + 2, 506);
    line(ctx, '#68a67f', 4, x + 13, 586, x + 20, 549, x + 8, 566);
  }
  // Shoals of fish in precise, quiet formations.
  for (let shoal = 0; shoal < 3; shoal += 1) {
    for (let i = 0; i < (shoal === 0 && twin && twin[0] ? 3 : 4); i += 1) {
      const x = 143 + shoal * 238 + i * 28;
      const y = 330 + shoal * 28 + (i % 2) * 17;
      const color = shoal === 0 && i === 1 && twin && twin[0] ? '#e985aa' : ['#e8bb72', '#ee8d72', '#85d0bd'][shoal];
      poly(ctx, [x - 13, y, x, y - 8, x + 13, y, x, y + 8], color, 'rgba(240,232,193,.8)', 1);
      poly(ctx, [x - 13, y, x - 21, y - 7, x - 21, y + 7], color);
      circle(ctx, x + 7, y - 1, 1.5, '#173f55');
    }
  }
  // Turtle with flippers and a patterned shell.
  const tx = 574, ty = 405;
  line(ctx, '#79a982', 12, tx - 19, ty + 14, tx - 42, ty + 31);
  line(ctx, '#79a982', 12, tx + 18, ty + 14, tx + 40, ty + 30);
  circle(ctx, tx, ty, 34, '#557b68', '#d0bf87', 3);
  circle(ctx, tx + 36, ty - 6, 15, '#82aa7b', '#d0bf87', 2);
  circle(ctx, tx + 41, ty - 9, 2, '#173f53');
  if (twin && twin[2]) {
    poly(ctx, [tx - 9, ty - 12, tx + 7, ty - 12, tx + 16, ty, tx + 7, ty + 14, tx - 9, ty + 14, tx - 17, ty], '#d0ac68', '#335a56', 2);
  }
  for (const [x, y] of [[682, 230], [730, 156], [348, 124], [104, 254], [628, 489]]) {
    if (twin && twin[3] && x === 682) continue;
    circle(ctx, x, y, 7, 'rgba(190,237,233,.18)', 'rgba(219,250,242,.74)', 2);
    circle(ctx, x - 2, y - 3, 2, 'rgba(255,255,255,.8)');
  }
  // Rays, seahorse ornament and wavering reef edge.
  if (twin && twin[5]) {
    poly(ctx, [535, 0, 557, 0, 598, 324, 555, 330], 'rgba(199,255,226,.13)');
  }
  if (twin && twin[6]) {
    circle(ctx, 741, 325, 16, '#e5b46e');
    circle(ctx, 746, 320, 3, '#193f53');
    line(ctx, '#d8946c', 4, 734, 337, 730, 346, 741, 349);
  }
  ctx.beginPath();
  ctx.moveTo(0, 577);
  for (let x = 0; x <= 800; x += 16) ctx.lineTo(x, 577 + Math.sin(x * .03 + t * .15) * 5);
  ctx.lineTo(800, 600); ctx.lineTo(0, 600); ctx.closePath();
  ctx.fillStyle = 'rgba(9,43,59,.55)'; ctx.fill();
  if (twin && twin[7]) {
    line(ctx, '#a5d19c', 7, 110, 568, 128, 531, 119, 547, 134, 506);
  }
}

function drawSnow(ctx, twin, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#172543'); sky.addColorStop(.5, '#334965'); sky.addColorStop(1, '#b6b7b2');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 800, 600);
  // Broad ribbons of aurora stay perfectly synchronized across the two paintings.
  ctx.beginPath();
  ctx.moveTo(-20, 175);
  ctx.bezierCurveTo(180, 52 + Math.sin(t * .16) * 8, 350, 219, 535, 99 + Math.sin(t * .12) * 7);
  ctx.bezierCurveTo(656, 35, 725, 148, 829, 92);
  ctx.lineTo(829, 137);
  ctx.bezierCurveTo(676, 210, 620, 102, 514, 152);
  ctx.bezierCurveTo(326, 286, 155, 111, -20, 220);
  ctx.closePath();
  ctx.fillStyle = twin && twin[0] ? 'rgba(179,139,220,.68)' : 'rgba(103,210,175,.62)';
  ctx.shadowColor = twin && twin[0] ? '#a981cc' : '#73e0b1';
  ctx.shadowBlur = 29;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.moveTo(-20, 204);
  ctx.bezierCurveTo(190, 90, 356, 250, 518, 133);
  ctx.bezierCurveTo(661, 51, 723, 184, 829, 115);
  ctx.strokeStyle = 'rgba(217,243,216,.45)'; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 42; i += 1) {
    const x = (i * 71 + 18) % 800, y = 32 + (i * 47) % 285;
    star(ctx, x, y, i % 8 === 0 ? 3.5 : 1.6, 'rgba(255,244,215,.9)');
  }
  // Snow-covered ridge and spruce forests.
  poly(ctx, [0, 317, 86, 260, 168, 300, 281, 222, 377, 292, 487, 207, 605, 292, 700, 235, 800, 278, 800, 600, 0, 600], '#293b53');
  for (let i = 0; i < 21; i += 1) {
    const x = i * 42 - 12, base = 480 + i % 3 * 22, h = 88 + (i * 23) % 73;
    poly(ctx, [x, base - h, x - 32, base - 25, x - 13, base - 31, x - 42, base + 3, x, base - 9, x + 40, base + 3, x + 14, base - 31, x + 31, base - 25], i % 2 ? '#223a4d' : '#1c3447');
    line(ctx, 'rgba(220,237,237,.6)', 2, x - 13, base - 30, x, base - h + 18, x + 12, base - 29);
  }
  // Snowbanks and winding lane.
  poly(ctx, [0, 472, 135, 439, 252, 472, 389, 435, 535, 474, 685, 441, 800, 468, 800, 600, 0, 600], '#d9e3df');
  poly(ctx, [349, 600, 405, 509, 495, 481, 572, 503, 534, 600], '#b1c8cc');
  for (let i = 0; i < 47; i += 1) {
    const x = (i * 83 + 12) % 800, y = 486 + (i * 37) % 106;
    star(ctx, x, y, 1.5 + (i % 3), 'rgba(255,255,255,.86)');
  }
  // Cabins with carved trim, warm windows, and smoking chimney.
  for (const [x, y, scale] of [[119, 321, 1], [553, 294, 1.18], [342, 356, .74]]) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    rounded(ctx, -60, 2, 120, 94, 8, '#674c4a', '#e0c895', 4);
    poly(ctx, [-74, 14, 0, -50, 74, 14], '#3d3b4b', '#e1c797', 4);
    poly(ctx, [-68, 6, 0, -56, 68, 6], '#e3ece4');
    rounded(ctx, -17, 47, 34, 49, 5, '#403744', '#c8a572', 3);
    for (const wx of [-48, 28]) {
      const lit = (x === 119 && twin && twin[2] && wx === 28) || x !== 119;
      rounded(ctx, wx, 35, 22, 25, 3, lit ? '#ffd48e' : '#334354', '#dcc396', 3);
      line(ctx, '#6e514c', 2, wx + 11, 37, wx + 11, 58);
    }
    for (let j = 0; j < 5; j += 1) line(ctx, '#c99f6d', 2, -54, 18 + j * 16, 54, 18 + j * 16);
    rounded(ctx, 31, -45, 17, 42, 3, '#56454b', '#d4b77e', 2);
    if (x === 553 && twin && twin[1]) {
      ctx.strokeStyle = 'rgba(226,237,238,.64)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(38, -48); ctx.bezierCurveTo(24, -64, 54, -74, 39, -88); ctx.stroke();
    }
    ctx.restore();
  }
  // Snowman in a knitted cap.
  circle(ctx, 681, 478, 32, '#f6f7ee', '#9caeb2', 3);
  circle(ctx, 681, 431, 23, '#f6f7ee', '#9caeb2', 3);
  circle(ctx, 674, 428, 2.5, '#30394a'); circle(ctx, 687, 428, 2.5, '#30394a');
  poly(ctx, [680, 437, 702, 442, 682, 445], '#df8b62');
  for (let i = 0; i < 3; i += 1) circle(ctx, 681, 469 + i * 13, 2.5, '#5f6d78');
  if (twin && twin[3]) {
    line(ctx, '#b94f55', 9, 661, 456, 687, 463, 704, 454);
    poly(ctx, [687, 461, 704, 454, 705, 474, 691, 470], '#b94f55');
  }
  line(ctx, '#815c4c', 4, 653, 470, 634, 452);
  line(ctx, '#815c4c', 4, 709, 470, 727, 452);
  // Sled, pineside ornaments and a winter way.
  const sledX = twin && twin[4] ? 503 : 475;
  line(ctx, '#9b5b4b', 6, sledX - 37, 504, sledX + 26, 504, sledX + 44, 497);
  line(ctx, '#e3bb79', 3, sledX - 44, 515, sledX + 39, 515);
  line(ctx, '#8b5147', 4, sledX - 25, 478, sledX - 25, 503);
  line(ctx, '#8b5147', 4, sledX + 18, 482, sledX + 18, 503);
  if (twin && twin[5]) {
    circle(ctx, 708, 429, 8, '#f2c56e', '#fff1c9', 2);
    star(ctx, 708, 429, 11, '#f2c56e');
  }
  if (twin && twin[6]) star(ctx, 523, 184, 6, '#fff0c6');
  if (twin && twin[7]) {
    for (let i = 0; i < 6; i += 1) {
      const x = 300 + i * 13, y = 530 + (i % 2) * 4;
      poly(ctx, [x - 4, y, x, y - 7, x + 4, y, x + 2, y + 5], '#87999e');
    }
  }
  if (t > 0) {
    for (let i = 0; i < 24; i += 1) {
      const x = (i * 107 + 9) % 800, y = (i * 83 + t * 9) % 585;
      circle(ctx, x, y, 1.3, 'rgba(255,255,255,.52)');
    }
  }
}

const PAINTERS = [drawHarbor, drawGarden, drawMarket, drawLibrary, drawSea, drawSnow];

export function drawScene(ctx, sceneIndex, twin, time = 0) {
  ctx.save();
  const variant = twin ? Array(8).fill(true) : null;
  PAINTERS[sceneIndex](ctx, variant, time);
  ctx.restore();
}
