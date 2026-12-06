import { CATS, ITEMS, MEN, PEOPLE, TUNING, encounterMotion, flightCamera, clamp } from "./rules.js";
import { path, poly, oval, box, curve, lettering } from "./drawing.js";
import { drawBiker, drawGray, drawStudent, drawUfo, drawUfoBeam, drawWoman } from "./encounter-art.js";

const INK = "#38271d";
const SKY = "#f9dfa0";

const tableImages = Object.fromEntries(["ready", "side"].map(view => {
  const image = new Image();
  image.src = new URL(`./assets/chabudai-${view}.png`, import.meta.url).href;
  return [view, image];
}));

function bowl(ctx, upper, lower, interior, color, tall = false) {
  const bottom = tall ? 20 : 16;
  const top = tall ? -17 : -7;
  path(ctx, lower, INK, 2, p => {
    p.moveTo(-25, top); p.quadraticCurveTo(-23, bottom - 3, -12, bottom);
    p.quadraticCurveTo(0, bottom + 7, 12, bottom); p.quadraticCurveTo(23, bottom - 3, 25, top); p.closePath();
  });
  oval(ctx, 0, top, 25, tall ? 8 : 10, upper, INK, 2);
  oval(ctx, 0, top, 20, tall ? 5 : 7, interior);
  if (color) {
    curve(ctx, color, 2, p => { p.moveTo(-18, 4); p.quadraticCurveTo(0, 16, 18, 4); });
  }
}

const sprites = {
  table(ctx) {
    poly(ctx, [[-43, 9], [-32, 12], [-39, 37], [-50, 36]], "#884526", INK, 2.5);
    poly(ctx, [[40, 9], [49, 7], [47, 35], [36, 38]], "#884526", INK, 2.5);
    poly(ctx, [[-8, 13], [3, 16], [1, 42], [-10, 42]], "#a65932", INK, 2.5);
    path(ctx, "#a2562f", INK, 2.6, p => {
      p.moveTo(-62, 0); p.quadraticCurveTo(-70, 29, 0, 28);
      p.quadraticCurveTo(69, 27, 62, 0); p.closePath();
    });
    oval(ctx, 0, 0, 63, 22, "#c9834a", INK, 2.7);
    oval(ctx, 0, 0, 57, 17.5, "#d99356");
    curve(ctx, "#a65e376a", 1.15, p => {
      p.moveTo(-49, 3); p.bezierCurveTo(-20, 12, 17, 11, 52, 2);
      p.moveTo(-38, -8); p.bezierCurveTo(-5, -15, 21, -11, 39, -6);
      p.moveTo(-33, 8); p.bezierCurveTo(-16, 14, 1, 14, 20, 11);
    });
    oval(ctx, 25, -7, 6, 2, null, "#aa673b", 1);
  },
  sticks(ctx) {
    poly(ctx, [[-30, -6], [26, -13], [29, -9], [-29, -2]], "#f1c968", INK, 1.6);
    poly(ctx, [[-28, 3], [28, 4], [29, 9], [-29, 7]], "#f4cb71", INK, 1.6);
    poly(ctx, [[13, -11], [26, -13], [29, -9], [14, -7]], "#a44331", INK, 1);
    poly(ctx, [[15, 4], [28, 4], [29, 9], [15, 8]], "#a44331", INK, 1);
  },
  rice(ctx) {
    bowl(ctx, "#e9eee0", "#8aadbe", "#cdddcf", "#f7ecd2");
    path(ctx, "#fff3d7", "#593e2d", 1.3, p => {
      p.moveTo(-19, -8); p.quadraticCurveTo(-18, -16, -10, -15);
      p.quadraticCurveTo(-8, -22, 0, -19); p.quadraticCurveTo(8, -24, 13, -16);
      p.quadraticCurveTo(21, -15, 19, -8); p.quadraticCurveTo(0, 0, -19, -8); p.closePath();
    });
    poly(ctx, [[-8, -11], [-5, -12]], null, "#bf9f75", 1);
    poly(ctx, [[6, -13], [10, -11]], null, "#bf9f75", 1);
  },
  soup(ctx) {
    bowl(ctx, "#bd6a44", "#a34435", "#d18a46", "#edb17b");
    box(ctx, -9, -9, 5, 3, "#eee0ad");
    box(ctx, 3, -7, 5, 3, "#e9d19d");
    poly(ctx, [[0, -11], [4, -13], [8, -12]], null, "#607341", 2);
  },
  plate(ctx) {
    oval(ctx, 0, 4, 29, 11, "#8b996b", INK, 2);
    oval(ctx, 0, 0, 29, 11, "#e0e5ac", INK, 2);
    oval(ctx, 0, 0, 20, 6, "#f1e9c0", "#7c9062", 1.3);
    curve(ctx, "#72885d", 1.4, p => { p.moveTo(-7, -1); p.quadraticCurveTo(0, 6, 7, -2); });
  },
  cup(ctx) {
    ctx.scale(.79, 1);
    bowl(ctx, "#d3d794", "#76905e", "#ad8144", "#ebdf9f", true);
    oval(ctx, -5, -18, 8, 1.4, "#c99c5c");
  },
  phone(ctx) {
    path(ctx, "#41413b", INK, 2.4, p => {
      p.moveTo(-28, 13); p.lineTo(-23, -8); p.lineTo(22, -8); p.lineTo(29, 13);
      p.quadraticCurveTo(4, 23, -28, 17); p.closePath();
    });
    oval(ctx, 1, 3, 11, 8, "#cbc5a1", INK, 1.5);
    oval(ctx, 1, 3, 5, 4, "#60594c", INK, 1);
    for (let i = 0; i < 7; i += 1) {
      const angle = i * Math.PI * 2 / 7;
      oval(ctx, 1 + Math.cos(angle) * 8, 3 + Math.sin(angle) * 5.2, 1.2, 1.1, INK);
    }
    path(ctx, "#313430", INK, 2, p => {
      p.moveTo(-26, -7); p.quadraticCurveTo(-25, -19, -16, -20); p.quadraticCurveTo(0, -15, 16, -20);
      p.quadraticCurveTo(25, -20, 26, -8); p.quadraticCurveTo(18, -2, 14, -11);
      p.quadraticCurveTo(0, -10, -14, -11); p.quadraticCurveTo(-23, -2, -26, -7); p.closePath();
    });
    curve(ctx, INK, 2, p => { p.moveTo(27, 14); p.bezierCurveTo(39, 22, 38, 29, 24, 27); });
  },
  cat(ctx) {
    oval(ctx, -1, 7, 16, 18, "#fff1c9", INK);
    oval(ctx, 15, -8, 6, 15, "#fff1c9", INK);
    poly(ctx, [[-16, -13], [-16, -29], [-3, -21], [5, -21], [15, -29], [16, -11]], "#fff0c8", INK);
    poly(ctx, [[-13, -23], [-8, -18], [-13, -17]], "#d47b70");
    poly(ctx, [[12, -24], [13, -17], [8, -19]], "#d47b70");
    oval(ctx, 0, -12, 17, 11, "#fff0c8", INK);
    oval(ctx, -8, -15, 6, 4, "#d39251");
    oval(ctx, -6, -12, 1.4, 2, INK);
    oval(ctx, 6, -12, 1.4, 2, INK);
    oval(ctx, 0, -9, 2, 1.25, "#b65b47");
    poly(ctx, [[-11, -2], [11, -2]], null, "#ad4836", 3);
    oval(ctx, 0, 1, 3.5, 3.8, "#edb74e", INK, 1);
    oval(ctx, 0, 14, 7, 8, "#eec458", "#9a642a", 1.2);
    poly(ctx, [[0, 9], [0, 19]], null, "#9a642a", 1.3);
  },
  daruma(ctx) {
    oval(ctx, 0, 0, 23, 24, "#b74231", INK, 2.4);
    oval(ctx, 0, -4, 16, 13, "#ffe4a7", INK, 1.6);
    oval(ctx, -6.5, -6, 3.9, 4.5, "#fff2d3", INK, 1.2);
    oval(ctx, 6.5, -6, 3.9, 4.5, "#fff2d3", INK, 1.2);
    oval(ctx, -6.5, -6, 1.9, 2.7, INK);
    poly(ctx, [[-12, -12], [-8, -15], [-4, -12]], null, INK, 2);
    poly(ctx, [[4, -12], [8, -15], [12, -12]], null, INK, 2);
    poly(ctx, [[-5, 4], [0, 1], [5, 4]], null, INK, 1.6);
    poly(ctx, [[-12, 13], [-8, 16], [-4, 13]], null, "#ffcc6d", 2);
    poly(ctx, [[4, 13], [8, 16], [12, 13]], null, "#ffcc6d", 2);
  },
};

function sprite(ctx, id, x, y, size, angle = 0, view = "side") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  const image = id === "table" ? tableImages[view] : null;
  if (image?.complete && image.naturalWidth) {
    const width = 126;
    const height = width * image.naturalHeight / image.naturalWidth;
    ctx.drawImage(image, -width / 2, -height * (view === "ready" ? .32 : .5), width, height);
  } else {
    sprites[id](ctx);
  }
  ctx.restore();
}

export function itemIcon(canvas, id) {
  const side = canvas.width;
  const ctx = canvas.getContext("2d");
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const scale = side / (id === "table" ? 148 : 70);
  sprite(ctx, id, side / 2, side / 2 - (id === "table" ? 8 : 0) * scale, scale);
}

function cloud(ctx, x, y, scale, color = "#fff1c5") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  path(ctx, color, null, 0, p => {
    p.moveTo(-69, 11); p.quadraticCurveTo(-60, -1, -34, 0);
    p.quadraticCurveTo(-21, -22, 1, -13); p.quadraticCurveTo(27, -25, 47, -2);
    p.quadraticCurveTo(63, -1, 76, 11); p.closePath();
  });
  ctx.restore();
}

function shoji(ctx, width, floor) {
  const x = 34;
  const top = floor * .37;
  const fullHeight = floor * .54;
  const span = width - x * 2;
  box(ctx, x - 6, top - 6, span + 12, fullHeight + 12, "#774c33", INK, 2.5);
  box(ctx, x, top, span, fullHeight, "#ffe8aa");
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, top, span, fullHeight);
  ctx.clip();
  oval(ctx, width * .65, top + fullHeight * .27, 25, 25, "#f2b876");
  cloud(ctx, width * .28, top + fullHeight * .22, .52, "#fff2c7");
  poly(ctx, [[x, top + fullHeight * .72], [94, top + fullHeight * .38], [157, top + fullHeight * .60], [231, top + fullHeight * .35], [332, top + fullHeight * .70], [width, top + fullHeight * .55], [width, floor], [x, floor]], "#ac9f76");
  poly(ctx, [[x, top + fullHeight * .83], [100, top + fullHeight * .60], [172, top + fullHeight * .83], [262, top + fullHeight * .67], [328, top + fullHeight * .52], [width, top + fullHeight * .75], [width, floor], [x, floor]], "#7c8966");
  for (let index = 0; index < 7; index += 1) {
    const div = x + span * (index / 6);
    box(ctx, div - 1.5, top, index % 3 === 0 ? 6 : 3, fullHeight, "#986840");
  }
  for (let index = 1; index < 4; index += 1) {
    box(ctx, x, top + fullHeight * index / 4, span, index === 3 ? 4 : 2, "#986840");
  }
  ctx.restore();
  ctx.strokeStyle = "#593b26";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, top, span, fullHeight);
  box(ctx, x - 3, top + fullHeight + 2, span + 6, 8, "#aa7646", INK);
}

const ZABUTON = {
  rust: { light: "#c59072", cloth: "#a66d54", shade: "#8a5846", lower: "#75483a", seam: "#edbd987a" },
  green: { light: "#a3ae81", cloth: "#829267", shade: "#657752", lower: "#515e44", seam: "#ded4a27a" },
};

function floorShadow(ctx, x, y, width, height, strength) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, height / width);
  const shade = ctx.createRadialGradient(0, 0, width * .34, 0, 0, width);
  shade.addColorStop(0, "#4c422a");
  shade.addColorStop(.65, "#514730bc");
  shade.addColorStop(1, "#574e3400");
  ctx.globalAlpha *= strength;
  oval(ctx, 0, 0, width, width, shade);
  ctx.restore();
}

function cushion(ctx, x, y, size, depth, angle, tone) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size * depth);

  floorShadow(ctx, 4, 14, 62, 21, .35);
  floorShadow(ctx, 3, 16, 53, 13, .21);

  const gusset = ctx.createLinearGradient(0, -6, 3, 27);
  gusset.addColorStop(0, tone.shade);
  gusset.addColorStop(1, tone.lower);
  path(ctx, gusset, "#543e30", 1.45, p => {
    p.moveTo(-54, -3); p.bezierCurveTo(-54, -15, 39, -23, 49, -13);
    p.quadraticCurveTo(58, -4, 59, 9); p.quadraticCurveTo(59, 17, 49, 21);
    p.bezierCurveTo(26, 30, -21, 29, -46, 24);
    p.quadraticCurveTo(-55, 22, -57, 13); p.quadraticCurveTo(-57, 4, -54, -3); p.closePath();
  });

  const cloth = ctx.createRadialGradient(-19, -15, 3, -4, -6, 64);
  cloth.addColorStop(0, tone.light);
  cloth.addColorStop(.61, tone.cloth);
  cloth.addColorStop(1, tone.shade);
  path(ctx, cloth, "#543e30", 1.55, p => {
    p.moveTo(-53, -9); p.quadraticCurveTo(-50, -20, -34, -23);
    p.bezierCurveTo(-12, -29, 20, -28, 37, -23);
    p.quadraticCurveTo(46, -21, 50, -12); p.quadraticCurveTo(57, -2, 57, 7);
    p.quadraticCurveTo(56, 13, 46, 16);
    p.bezierCurveTo(24, 21, -22, 22, -44, 18);
    p.quadraticCurveTo(-55, 16, -56, 8); p.quadraticCurveTo(-56, 1, -53, -9); p.closePath();
  });
  curve(ctx, tone.seam, 1.12, p => {
    p.moveTo(-49, -4); p.quadraticCurveTo(-53, 9, -44, 13);
    p.bezierCurveTo(-25, 19, 32, 18, 47, 12); p.quadraticCurveTo(54, 10, 52, 3);
  });
  curve(ctx, "#fbe9be50", 1.2, p => {
    p.moveTo(-38, -19); p.quadraticCurveTo(-19, -25, 6, -24);
  });

  ctx.save();
  ctx.translate(-3, -3);
  ctx.scale(1, .46);
  const dimple = ctx.createRadialGradient(0, 0, .5, 0, 0, 22);
  dimple.addColorStop(0, tone.lower + "9e");
  dimple.addColorStop(.44, tone.shade + "72");
  dimple.addColorStop(1, tone.shade + "00");
  oval(ctx, 0, 0, 22, 22, dimple);
  ctx.restore();
  curve(ctx, tone.seam, .85, p => {
    p.moveTo(-14, -1); p.quadraticCurveTo(-4, 4, 7, .5);
  });
  curve(ctx, tone.lower + "b7", .95, p => {
    p.moveTo(-11, -6); p.quadraticCurveTo(-4, -1, 3, -4);
    p.moveTo(7, -5); p.quadraticCurveTo(13, -7, 17, -10);
  });
  ctx.restore();
}

function drawTatami(ctx, width, h, floor, center) {
  const back = floor + 8;
  const depth = h - back;
  const mats = ctx.createLinearGradient(0, back, 0, h);
  mats.addColorStop(0, "#9ca368");
  mats.addColorStop(.62, "#a9ad71");
  mats.addColorStop(1, "#b1b37a");
  box(ctx, 0, back, width, depth, mats);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, back, width, depth);
  ctx.clip();
  ctx.translate(width * .62, back + depth * .32);
  ctx.scale(1, depth / width * .8);
  const sunlight = ctx.createRadialGradient(0, 0, 6, 0, 0, width * .48);
  sunlight.addColorStop(0, "#ffdfa23c");
  sunlight.addColorStop(.62, "#ffdda219");
  sunlight.addColorStop(1, "#ffdda200");
  oval(ctx, 0, 0, width * .48, width * .48, sunlight);
  ctx.restore();

  for (let y = back + 4; y < h; y += 2.55 + 2.25 * (y - back) / depth) {
    poly(ctx, [[0, y], [width, y]], null, "#555d3c29", .84);
    poly(ctx, [[0, y + 1.15], [width, y + 1.15]], null, "#efe0a130", .75);
  }
  for (const offset of [-147, 147]) {
    const farX = center + offset * .49;
    const nearX = center + offset * 1.5;
    poly(ctx, [[farX - 1.8, back], [farX + 1.8, back], [nearX + 3.6, h], [nearX - 3.6, h]], "#596144");
    poly(ctx, [[farX + 1, back], [nearX + 2.35, h]], null, "#bec186", .95);
  }
  poly(ctx, [[0, h * .88], [width, h * .88]], null, "#5c6745", 5);
  poly(ctx, [[0, h * .88 + 2], [width, h * .88 + 2]], null, "#8d9965", 1.5);
}

function roomTable(height) {
  return { x: 210, y: height * .66, scale: Math.min(1, height / 540) };
}

export function onTable(x, y, width, height) {
  const zoom = width / 420;
  const table = roomTable(height / zoom);
  const dx = (x / zoom - table.x) / table.scale;
  const dy = (y / zoom - table.y) / table.scale;
  return (dx / 166) ** 2 + (dy / 67) ** 2 < 1 ||
    (Math.abs(dx) > 65 && Math.abs(dx) < 149 && dy >= 36 && dy < 131);
}

export function drawRoom(ctx, width, height, load, time, reducedMotion, charge = 0) {
  const zoom = width / 420;
  const h = height / zoom;
  const floor = h * .535;
  const { x: center, y: tableY, scale: proportions } = roomTable(h);
  ctx.save();
  ctx.scale(zoom, zoom);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  box(ctx, 0, 0, 420, h, "#ecd8a5");
  for (let y = 2; y < floor; y += 6) {
    for (let x = 2 + (y % 3); x < 420; x += 7) {
      if ((x * 17 + y * 29) % 19 < 8) box(ctx, x, y, 1, 1, "#8b633329");
    }
  }
  shoji(ctx, 420, floor);
  box(ctx, 0, 0, 11, floor, "#a17248", INK, 2);
  box(ctx, 409, 0, 11, floor, "#a17248", INK, 2);
  box(ctx, 0, floor - 6, 420, 17, "#96704a", INK, 2);
  drawTatami(ctx, 420, h, floor, center);
  cushion(ctx, 324, h * .598, .74 * proportions, .81, .105, ZABUTON.rust);
  const frontRoom = clamp((h / proportions - 720) / 150, 0, 1);
  const frontSize = (.87 + .13 * frontRoom) * proportions;
  const frontDepth = .59 + .35 * frontRoom;
  const frontY = Math.min(h * .896, Math.max(h * .843, tableY + (151 + 13 * frontRoom) * proportions));
  cushion(ctx, 91 + 8 * frontRoom, frontY, 1.03 * frontSize, frontDepth, -.10 - .025 * frontRoom, ZABUTON.rust);
  cushion(ctx, 342 - 6 * frontRoom, frontY + (2.4 + 3 * frontRoom) * proportions, .96 * frontSize, frontDepth + .02, .10 + .03 * frontRoom, ZABUTON.green);
  floorShadow(ctx, center + 4, tableY + 48 * proportions, 175 * proportions, 53 * proportions, .27);
  for (const offset of [-122, 120]) {
    floorShadow(ctx, center + offset * proportions, tableY + 127 * proportions, 31 * proportions, 11 * proportions, .3);
  }
  if (charge > 0) {
    const shimmer = reducedMotion ? 1 : .88 + Math.sin(time / 110) * .12;
    ctx.save();
    ctx.globalAlpha = shimmer * (.29 + .55 * charge);
    oval(ctx, center, tableY + 11 * proportions, (169 + 7 * charge) * proportions, 68 * proportions, null, "#ffe493", (3 + 3 * charge) * proportions);
    ctx.restore();
  }
  sprite(ctx, "table", center, tableY, 2.65 * proportions, 0, "ready");
  for (const [index, id] of load.entries()) {
    const spacing = (load.length === 4 ? 63 : 81) * proportions;
    const x = center + (index - (load.length - 1) / 2) * spacing;
    const y = tableY - (index % 2 ? 8 : 0) * proportions;
    const size = (load.length === 4 ? 1.06 : 1.25) * proportions;
    oval(ctx, x + 2, y + size * 10, 23 * size, 7 * size, "#6e3b2670");
    sprite(ctx, id, x, y - 7 * proportions, size, id === "sticks" ? -.58 : 0);
    if (id === "soup" || id === "cup") {
      const phase = reducedMotion ? 0 : Math.sin(time / 530);
      for (const offset of [-10, 3]) {
        curve(ctx, "#fff5d4d8", 2.3, p => {
          p.moveTo(x + offset, y - 29);
          p.bezierCurveTo(x + offset - 10 + phase * 5, y - 38, x + offset + 12 + phase * 7, y - 47, x + offset + phase * 5, y - 55);
        });
      }
    }
  }
  ctx.restore();
}

function prop(ctx, type, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (type === "paper") {
    poly(ctx, [[-17, -13], [0, -12], [18, -15], [16, 10], [0, 13], [-15, 10]], "#f9edcf", INK, 1.65);
    poly(ctx, [[0, -11], [0, 11]], null, "#726654", 1.1);
    for (const offset of [-8, -4, 0, 4]) {
      poly(ctx, [[-12, offset], [-4, offset + .7]], null, "#716457", 1);
      poly(ctx, [[4, offset + 1], [12, offset - 1]], null, "#716457", 1);
    }
  } else if (type === "tea") {
    sprite(ctx, "cup", 0, 0, .49);
  } else if (type === "shogi") {
    poly(ctx, [[-17, -10], [15, -12], [18, 10], [-17, 11]], "#e8b875", INK, 1.7);
    for (const x of [-9, 0, 9]) poly(ctx, [[x, -10], [x + 1, 10]], null, "#a67142", 1);
    poly(ctx, [[-16, -3], [16, -4]], null, "#a67142", 1);
    poly(ctx, [[-16, 4], [16, 3]], null, "#a67142", 1);
    poly(ctx, [[-4, 5], [-3, -2], [1, -5], [5, -2], [6, 5]], "#ffdb91", INK, 1);
  } else if (type === "bonsai") {
    poly(ctx, [[-14, 3], [14, 3], [10, 12], [-10, 12]], "#bb7250", INK, 1.6);
    poly(ctx, [[0, 3], [3, -5], [-3, -12], [1, -18]], null, INK, 3);
    oval(ctx, -8, -12, 9, 4.5, "#6c864e", INK, 1.3);
    oval(ctx, 7, -8, 9, 4, "#779650", INK, 1.3);
    oval(ctx, 3, -19, 8, 4.5, "#8ba757", INK, 1.3);
  } else if (type === "radio") {
    box(ctx, -15, -9, 30, 20, "#b9c4a8", INK, 1.7);
    oval(ctx, -7, 2, 5, 5, "#65665c", INK, 1);
    box(ctx, 1, -4, 10, 5, "#f5d48b", INK, 1);
    poly(ctx, [[8, -10], [13, -22]], null, INK, 1.5);
  } else if (type === "lucky") {
    poly(ctx, [[-12, 12], [12, 12]], null, INK, 3);
    poly(ctx, [[0, 12], [0, -6]], null, INK, 3);
    oval(ctx, 0, -5, 14, 12, "#d95037", INK, 1.7);
    oval(ctx, 0, -5, 8, 7, "#fbd271", INK, 1.5);
    poly(ctx, [[1, -5], [12, -12], [15, -10]], null, "#6f4d2e", 1.4);
  } else {
    oval(ctx, 0, -4, 12, 13, "#f3ba80", INK, 1.8);
    curve(ctx, "#b85f45", 1.3, p => {
      p.moveTo(0, 9); p.lineTo(-6, -12);
      p.moveTo(0, 9); p.lineTo(0, -15);
      p.moveTo(0, 9); p.lineTo(7, -12);
    });
    poly(ctx, [[0, 7], [0, 17]], null, INK, 2.2);
  }
  ctx.restore();
}

function drawMan(ctx, type, x, y, scale, age) {
  const man = MEN[type];
  const reactionDuration = TUNING.reactionMs / 1000;
  const reacting = age >= 0 && age < reactionDuration;
  const jumpHeight = type === "radio" ? 21 : type === "bonsai" ? 5 : 13;
  const hop = reacting ? Math.sin(Math.min(1, age / .60) * Math.PI) * jumpHeight : 0;
  ctx.save();
  ctx.translate(x, y - hop);
  ctx.scale(scale, scale);
  oval(ctx, 0, -1, 21, 4, "#67443455");
  poly(ctx, [[-14, -29], [-1, -31], [-3, -4], [-14, -4]], "#525244", INK);
  poly(ctx, [[0, -30], [13, -29], [15, -4], [3, -4]], "#525244", INK);
  oval(ctx, -10, -3, 8, 3, "#444332", INK, 1.4);
  oval(ctx, 11, -3, 8, 3, "#444332", INK, 1.4);
  path(ctx, man.color, INK, 2, p => {
    p.moveTo(-14, -57); p.quadraticCurveTo(0, -62, 14, -56); p.lineTo(20, -32);
    p.quadraticCurveTo(0, -23, -18, -32); p.closePath();
  });
  oval(ctx, -15, -66, 4, 5, "#efb87e", INK, 1.3);
  oval(ctx, 15, -66, 4, 5, "#efb87e", INK, 1.3);
  oval(ctx, 0, -70, 16, 16, "#f6c28d", INK, 2);
  curve(ctx, "#463427", 1.55, p => {
    p.moveTo(-15, -75); p.quadraticCurveTo(-7, -84, 9, -82);
    p.moveTo(-15, -71); p.quadraticCurveTo(-6, -81, 12, -79);
    p.moveTo(-14, -68); p.quadraticCurveTo(-3, -77, 13, -77);
  });
  if (type === "shogi") {
    box(ctx, -12, -73, 10, 6, "#fff2c8", INK, 1.15);
    box(ctx, 2, -73, 10, 6, "#fff2c8", INK, 1.15);
    poly(ctx, [[-2, -70], [2, -70]], null, INK, 1.2);
  } else if (type === "radio") {
    path(ctx, "#efdbb4", INK, 1.3, p => {
      p.moveTo(-15, -75); p.quadraticCurveTo(0, -68, 15, -75);
      p.lineTo(14, -80); p.quadraticCurveTo(0, -73, -14, -80); p.closePath();
    });
    box(ctx, -6, -55, 12, 11, "#f0e5c2", INK, 1.1);
  } else if (type === "lucky") {
    path(ctx, "#ba4131", INK, 1.45, p => {
      p.moveTo(-17, -77); p.quadraticCurveTo(-15, -94, 14, -90);
      p.quadraticCurveTo(18, -85, 18, -77); p.closePath();
    });
    poly(ctx, [[-7, -81], [7, -81]], null, "#ffdc7d", 2.5);
  }
  if (reacting) {
    oval(ctx, -6, -70, 2.3, 3, INK);
    oval(ctx, 6, -70, 2.3, 3, INK);
    oval(ctx, 0, -61, 3, 4, "#9a4838", INK, 1);
    poly(ctx, [[-12, -48], [-25, -59]], null, INK, 3);
    poly(ctx, [[12, -48], [25, -61]], null, INK, 3);
    oval(ctx, -25, -60, 4.5, 4.5, "#efb87e", INK, 1.3);
    oval(ctx, 25, -61, 4.5, 4.5, "#efb87e", INK, 1.3);
    const toss = Math.sin(age / reactionDuration * Math.PI);
    const delicate = type === "bonsai";
    prop(ctx, man.prop, delicate ? 10 : 12 + age * 25, -52 - toss * (delicate ? 33 : 78), age * (delicate ? .9 : 8));
    if (type === "shogi") lettering(ctx, "飛車", -13 - age * 27, -89 - toss * 20, 12, "#785126");
    if (type === "radio") lettering(ctx, "♪", -23, -87 - toss * 24, 21, "#ab4838");
    if (type === "bonsai") {
      oval(ctx, -14 - age * 19, -70 - toss * 15, 3.5, 1.6, "#779650");
      oval(ctx, 20 + age * 16, -75 - toss * 21, 3.5, 1.6, "#779650");
    }
    if (man.rare) {
      oval(ctx, -20 - 15 * age, -75 - toss * 50, 5, 5, "#f6cf66", INK, 1);
      for (let i = 0; i < 4; i += 1) {
        box(ctx, (i - 1.5) * (15 + 12 * age), -84 - toss * (18 + (i % 2) * 17), 4, 4, i % 2 ? "#d95344" : "#ffea95");
      }
    }
  } else {
    poly(ctx, [[-9, -70], [-3, -70]], null, INK, 1.5);
    poly(ctx, [[3, -70], [9, -70]], null, INK, 1.5);
    oval(ctx, 0, -66, 2, 2, "#e6a372", INK, 1);
    prop(ctx, man.prop, 1, -46, age >= reactionDuration && type === "paper" ? Math.PI - .15 : -.10);
    oval(ctx, -14, -46, 4, 4, "#efb87e", INK, 1.3);
    oval(ctx, 15, -47, 4, 4, "#efb87e", INK, 1.3);
  }
  ctx.restore();
}

function drawPerson(ctx, id, x, y, scale, age, reducedMotion) {
  const kind = PEOPLE[id].group;
  if (kind === "women") drawWoman(ctx, id, x, y, scale, age);
  else if (kind === "students") drawStudent(ctx, id, x, y - 3 * scale, scale, age, reducedMotion);
  else drawMan(ctx, id, x, y, scale, age);
}

function neighborhood(ctx, width, height, floor, offset) {
  const gradient = ctx.createLinearGradient(0, 0, 0, floor);
  gradient.addColorStop(0, "#f0ba79");
  gradient.addColorStop(1, "#ffeeb4");
  box(ctx, 0, 0, width, height, gradient);
  oval(ctx, width * .77, height * .30, 48, 48, "#fff0bb");
  cloud(ctx, width * .18 - offset * .024, height * .29, .66);
  cloud(ctx, width * .60 - offset * .035, height * .38, .60);
  cloud(ctx, width * 1.21 - offset * .030, height * .25, .9);
  const hills = floor - height * .13;
  const tile = ((offset * .12) % 210 + 210) % 210;
  for (let x = -tile - 210; x < width + 210; x += 210) {
    poly(ctx, [[x, floor], [x + 65, hills - 30], [x + 122, hills + 20], [x + 165, hills - 9], [x + 231, floor]], "#b5ad78");
    poly(ctx, [[x + 35, floor], [x + 93, hills + 6], [x + 163, hills + 15], [x + 220, floor]], "#a4a16e");
  }
  box(ctx, 0, floor - 21, width, 23, "#9a9b69");
  const houses = ((offset * .42) % 152 + 152) % 152;
  for (let x = -houses - 152; x < width + 100; x += 152) {
    const base = floor - 12;
    box(ctx, x + 13, base - 40, 73, 40, "#e7bd89", "#6d5340", 1.6);
    poly(ctx, [[x + 4, base - 37], [x + 23, base - 66], [x + 73, base - 66], [x + 97, base - 37]], "#9c684e", "#694431", 2);
    poly(ctx, [[x + 15, base - 45], [x + 89, base - 45]], null, "#e0a570", 1);
    box(ctx, x + 52, base - 33, 19, 18, "#be9866", "#6b4a34", 1.3);
    box(ctx, x + 30, base - 26, 13, 26, "#a67955", "#6b4a34", 1.3);
    poly(ctx, [[x + 61, base - 33], [x + 61, base - 15]], null, "#6b4a34", 1);
    oval(ctx, x + 112, base - 11, 21, 12, "#7e8858", "#605f43", 1);
    oval(ctx, x + 131, base - 6, 18, 10, "#91966a", "#605f43", 1);
  }
  box(ctx, 0, floor, width, height - floor, "#ce9c68");
  box(ctx, 0, floor, width, 3, "#795834");
  box(ctx, 0, floor + 11, width, 3, "#e8b781");
  const speckle = ((offset * .82) % 68 + 68) % 68;
  for (let x = -speckle - 68; x < width + 68; x += 68) {
    poly(ctx, [[x + 14, floor + 27], [x + 22, floor + 26], [x + 29, floor + 28]], null, "#a8794f", 1.5);
    poly(ctx, [[x + 35, floor + 67], [x + 49, floor + 65]], null, "#a8794f", 1.5);
    oval(ctx, x + 23, floor + 89, 2, 1, "#c08757");
  }
}

function burst(ctx, x, y, rx, ry, fill, ratio = .69) {
  const points = Array.from({ length: 24 }, (_, i) => {
    const angle = Math.PI * 2 * i / 24;
    const scale = i % 2 ? ratio : 1;
    return [x + Math.cos(angle) * rx * scale, y + Math.sin(angle) * ry * scale];
  });
  poly(ctx, points, fill, INK, 2);
}

function landing(ctx, event, x, y, age, scale) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - age / .44);
  for (let i = 0; i < 5; i += 1) {
    const shift = (i - 2) * (9 + age * 49) * scale;
    oval(ctx, x + shift, y - (i % 3 + 1) * age * 33 * scale, (3 + i % 3) * scale, (2 + i % 2) * scale, "#fff0c6", "#9f704a", 1);
  }
  if (event.hard) {
    const word = { table: "ドンッ", phone: "ゴトッ", daruma: "ぼよん", soup: "ちゃぷっ" }[event.id] ?? "ころん";
    lettering(ctx, word, x, y - (23 + age * 35) * scale, 14 * scale, "#853b2a");
  }
  ctx.restore();
}


function drawCat(ctx, id, x, y, size, step = 0, reach = 0) {
  const { fur, patch } = CATS[id];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  oval(ctx, 1, 0, 24, 3.2, "#76523b38");
  const tail = Math.sin(step) * 7;
  const drawTail = p => { p.moveTo(-17, -16); p.bezierCurveTo(-37, -12 - tail, -37, -32 - tail, -30, -34 - tail); };
  curve(ctx, INK, 8, drawTail);
  curve(ctx, patch, 5, drawTail);
  oval(ctx, -4, -15, 21, 10.5, fur, INK, 1.7);
  if (id === "calico") {
    oval(ctx, -12, -16, 7, 7.2, patch);
    oval(ctx, 3, -19, 5.1, 5.4, "#56423b");
  }
  for (const [index, leg] of [-13, 10].entries()) {
    const shift = Math.sin(step + index * Math.PI) * 5;
    const endX = leg + shift + (index ? reach * 16 : 0);
    const endY = index ? -2 - reach * 5 : -2;
    const foot = [[leg, -10], [endX, endY], [endX + 2, endY]];
    poly(ctx, foot, null, INK, 6.5);
    poly(ctx, foot, null, fur, 3.6);
  }
  poly(ctx, [[6, -23], [7, -39], [17, -31], [23, -30], [29, -37], [34, -23]], fur, INK, 1.7);
  if (id === "calico") poly(ctx, [[8, -36], [16, -29], [9, -25]], "#594437");
  poly(ctx, [[26, -31], [29, -34], [31, -28]], "#db9b91");
  oval(ctx, 20, -22, 14, 10, fur, INK, 1.75);
  if (id === "calico") {
    oval(ctx, 17, -25, 7, 6.1, patch);
    oval(ctx, 24, -28, 3.9, 2, "#60443b");
  }
  const eye = id === "black" ? "#ffda7a" : "#423025";
  oval(ctx, 18, -24, 1.55, 2.25, eye);
  oval(ctx, 29, -24, 1.4, 2.1, eye);
  oval(ctx, 26, -20, 2.4, 1.4, "#d28d82");
  poly(ctx, [[30, -19], [38, -20]], null, id === "black" ? "#e6cbb1" : INK, .9);
  poly(ctx, [[30, -17], [38, -16]], null, id === "black" ? "#e6cbb1" : INK, .9);
  ctx.restore();
}

export function creatureIcon(canvas, group, id) {
  const ctx = canvas.getContext("2d");
  const scale = canvas.width / 54;
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  oval(ctx, 27, 27, 24, 24, PEOPLE[id]?.rare ? "#ffda79" : "#f5e6b9");
  if (group === "cats") drawCat(ctx, id, 24, 39, .66);
  else if (group === "bikes") drawBiker(ctx, 27, 43, .48);
  else if (group === "ufos") {
    if (id !== "gray") drawUfoBeam(ctx, 27, 19, 43, .9, .42);
    drawUfo(ctx, 27, 19, .44);
    if (id === "gray") drawGray(ctx, 27, 47, .48);
    if (id === "collect") drawMan(ctx, "paper", 27, 45, .26, -1);
  } else drawPerson(ctx, id, 27, 49, .47, -1, true);
}

function catEntrance(ctx, toX, floor, cat, motion, scale, lane, reducedMotion) {
  const { progress, distance, pushing } = motion;
  const y = floor + 3 + lane * scale;
  const target = toX(cat.x + distance);
  const approach = clamp(progress / TUNING.catPushStart, 0, 1);
  const depart = clamp((progress - TUNING.catPushEnd) / (1 - TUNING.catPushEnd), 0, 1);
  const step = reducedMotion ? 0 : progress * 31;
  const exitPixels = depart * 110 * scale;
  ctx.save();
  ctx.globalAlpha = 1 - depart ** 3;
  drawCat(ctx, cat.id, target - (162 - approach * 117) * scale + exitPixels, y, scale, step, pushing ? .78 : 0);
  ctx.restore();
  if (progress >= TUNING.catPushStart + .12) {
    lettering(ctx, `+${cat.extra}m`, target, y - 44, 17, "#903724");
  }
}

function ufoStaging(toX, ground, event, motion, scale) {
  const { progress, distance, lift = 0 } = motion;
  const fadeIn = clamp(progress / .18, 0, 1);
  const depart = clamp((progress - .82) / .18, 0, 1);
  const target = toX(event.x + distance);
  return {
    x: target + (1 - fadeIn) * 88 * scale + depart * 32 * scale + lift * 14 * scale,
    y: ground - (159 + (1 - fadeIn) * 88 + depart * 98) * scale,
    opacity: fadeIn * (1 - depart),
    beam: clamp((progress - .17) / .12, 0, 1) * (1 - depart),
  };
}

function showEncounter(ctx, toX, ground, encounter, motion, scale, lane, ufo, reducedMotion) {
  if (encounter.group === "cats") {
    catEntrance(ctx, toX, ground + 4, encounter, motion, scale, lane, reducedMotion);
    return;
  }

  const { progress, moving, distance } = motion;
  const target = toX(encounter.x + distance);
  if (ufo) {
    ctx.save();
    ctx.globalAlpha = ufo.opacity;
    drawUfo(ctx, ufo.x, ufo.y, scale);
    ctx.restore();
  }
  if (encounter.id === "gray") {
    const groundAt = clamp((progress - .07) / .26, 0, 1);
    const takeoff = clamp((progress - .78) / .18, 0, 1);
    const walk = reducedMotion ? 0 : progress * 35;
    const x = target - (57 - groundAt * 32) * scale + takeoff * 9 * scale;
    const y = ground - (1 - groundAt + takeoff) * 120 * scale;
    ctx.save();
    ctx.globalAlpha = clamp(progress / .09, 0, 1) * (1 - takeoff);
    drawGray(ctx, x, y, scale, walk, moving ? .92 : 0);
    ctx.restore();
  }
  if (encounter.group === "bikes") {
    const approach = clamp(progress / encounter.motionStart, 0, 1);
    const exit = clamp((progress - encounter.motionStart) / (1 - encounter.motionStart), 0, 1);
    const x = toX(encounter.x) + (-170 + approach * 127 + exit * 270) * scale;
    ctx.save();
    ctx.globalAlpha = 1 - exit ** 5;
    drawBiker(ctx, x, ground, scale, reducedMotion ? 0 : progress * 39);
    ctx.restore();
    if (progress >= encounter.motionStart && progress < .52) {
      lettering(ctx, "コツン！", toX(encounter.x) + 13, ground - 56 * scale, 16, "#8c4432");
    }
  }
  if (encounter.extra && progress >= encounter.motionEnd - .13) {
    lettering(ctx, `+${encounter.extra}m`, target, ground - 46 * scale - motion.height * 17, 18, "#903724");
  }
  if (encounter.id === "collect" && progress > .53) {
    const x = toX(encounter.x);
    burst(ctx, x, ground - 96 * scale, 43, 19, "#fcdf80", .79);
    lettering(ctx, `+${encounter.bonus}点`, x, ground - 95 * scale, 15, "#853c27", null);
  }
}

export function drawFlight(ctx, width, height, run, elapsed, reducedMotion) {
  const unit = width / 420;
  const h = height / unit;
  const progress = clamp(elapsed / run.duration, 0, 1);
  const frame = progress * (run.frames.length - 1);
  const timelineFrame = elapsed / run.duration * (run.frames.length - 1);
  const before = run.frames[Math.floor(frame)];
  const after = run.frames[Math.ceil(frame)];
  const blend = frame % 1;
  const positions = before.map((pose, index) => {
    const end = after[index];
    return {
      x: pose.x + (end.x - pose.x) * blend, y: pose.y + (end.y - pose.y) * blend,
      angle: pose.angle + (end.angle - pose.angle) * blend, resting: pose.resting,
    };
  });
  const encounter = run.encounter;
  const motion = encounterMotion(encounter, elapsed);
  if (motion && encounter.index !== undefined) {
    const moving = positions[encounter.index];
    moving.x += motion.distance;
    moving.y += motion.height;
    moving.angle += motion.spin;
    moving.resting = !motion.moving;
  }
  const virtualCamera = flightCamera(positions.map(pose => pose.x), progress);
  let { left, pxPerMeter } = virtualCamera;
  if (motion) {
    const focus = clamp(motion.progress / .29, 0, 1);
    const movingTarget = encounter.x + motion.distance * (encounter.group === "bikes" ? .91 : .71);
    const normalCenter = left + 204 / pxPerMeter;
    if (encounter.group === "bikes") pxPerMeter = Math.min(pxPerMeter, pxPerMeter + (10 - pxPerMeter) * focus);
    left = normalCenter + (movingTarget - normalCenter) * focus - (204 + focus * 9) / pxPerMeter;
  }
  const toX = distance => (distance - left) * pxPerMeter;
  const floor = h * .77;
  const spriteScale = .83 + .17 * (pxPerMeter / 16);
  const lane = run.bodies[encounter?.index]?.lane ?? 0;
  const encounterGround = floor - 4 + lane * spriteScale;
  const ufo = motion && encounter.group === "ufos" ? ufoStaging(toX, encounterGround, encounter, motion, spriteScale) : null;
  const heightScale = clamp(h * .052, 22, 36);

  ctx.save();
  ctx.scale(unit, unit);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  neighborhood(ctx, 420, h, floor, left * pxPerMeter);
  if (ufo) drawUfoBeam(ctx, ufo.x, ufo.y, encounterGround, ufo.beam, spriteScale);
  const markerStep = pxPerMeter > 8 ? 10 : 20;
  for (let distance = Math.max(0, Math.ceil(left / markerStep) * markerStep); toX(distance) < 440; distance += markerStep) {
    const x = toX(distance);
    poly(ctx, [[x, floor + 4], [x, floor + 13]], null, "#785432", 1.5);
    lettering(ctx, `${distance}m`, x, floor + 22, 10, "#54402c", null);
  }
  for (const person of run.people) {
    const x = toX(person.x);
    if (x < -70 || x > 490) continue;
    const hitAge = person.hit ? (timelineFrame - person.hit.tick) * run.duration / (run.frames.length - 1) / 1000 : -1;
    const beingCollected = motion && encounter.person === person.id;
    if (beingCollected) {
      ctx.save();
      ctx.globalAlpha = 1 - clamp((motion.progress - .84) / .16, 0, 1);
      drawPerson(ctx, person.id, x + motion.lift * 23 * spriteScale, floor - 4 - motion.lift * 153 * spriteScale, spriteScale, -1, reducedMotion);
      ctx.restore();
    } else {
      const fartherBack = PEOPLE[person.id].group === "students" ? 27 * spriteScale : 0;
      drawPerson(ctx, person.id, x, floor - 4 - fartherBack, spriteScale, hitAge, reducedMotion);
      if (PEOPLE[person.id].rare && hitAge < 0) {
        lettering(ctx, "レア", x, floor - 115 * spriteScale, 12, "#7d482d");
      }
    }
  }
  for (const [index, pose] of positions.entries()) {
    const body = run.bodies[index];
    const item = ITEMS[body.id];
    const x = toX(pose.x);
    const ground = floor - 4 + body.lane * spriteScale;
    const size = (body.id === "table" ? .82 : .77) * spriteScale;
    const heightOffset = body.id === "table" ? 24 : 13;
    const y = ground - heightOffset * spriteScale - pose.y * heightScale;
    if (x < -95 || x > 515) continue;
    oval(ctx, x, ground + 1, (body.id === "table" ? 38 : 16) * spriteScale / (1 + pose.y * .14), 3.2, "#6d4c393e");
    if (!reducedMotion && pose.y > .5) {
      for (let trail = 1; trail <= 3; trail += 1) {
        const start = x - trail * 11 - (body.id === "table" ? 31 : 15);
        poly(ctx, [[start - 19, y - 7 + trail * 7], [start - 4, y - 11 + trail * 7]], null, `${item.color}65`, 1.7);
      }
    }
    sprite(ctx, body.id, x, y, size, pose.angle);
    if (progress < .42 && body.id === "soup" && pose.y > .9 && !reducedMotion) {
      oval(ctx, x - 29, y - 15 + progress * 30, 4, 2.5, "#c98543");
      oval(ctx, x - 45, y + progress * 23, 2.6, 2, "#c98543");
      box(ctx, x - 34, y + 9, 3, 3, "#71824d");
    }
  }

  for (const event of run.events) {
    const age = (timelineFrame - event.tick) * run.duration / (run.frames.length - 1) / 1000;
    if (age < 0 || age > .9) continue;
    const x = toX(event.x);
    if (x < -75 || x > 495) continue;
    if (event.type === "land" && age < .44) {
      landing(ctx, event, x, floor - 4 + event.lane * spriteScale, age, spriteScale);
    } else if (event.type === "hit") {
      const person = PEOPLE[event.id];
      const breeze = person.group === "students";
      const y = floor - (breeze ? 129 : 103) * spriteScale - 32 * age;
      burst(ctx, x, y, 39, 18, breeze ? "#fdf1b7" : "#fcdb78", .80);
      lettering(ctx, `+${person.bonus}点`, x, y + 1, 15, "#932f23", null);
    }
  }

  if (motion) {
    showEncounter(ctx, toX, encounterGround, encounter, motion, spriteScale, lane, ufo, reducedMotion);
  }

  if (elapsed < 410) {
    const age = elapsed / 410;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (1 - age) * 2.5);
    ctx.translate(132 + age * 28, h * .39 - age * 20);
    ctx.rotate(-.17);
    burst(ctx, 0, 0, 105, 50, "#ffe292");
    lettering(ctx, "どぱぁ！", 0, 2, 39, "#a43825", "#fff0c5");
    ctx.restore();
  }
  ctx.restore();
  return positions;
}

export function drawResultArt(canvas, type, encounter) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  burst(ctx, 113, 83, 81, 60, "#ffda7b");
  if (encounter?.group === "cats") {
    drawCat(ctx, encounter.id, 107, 108, 1.46, .7, .5);
    sprite(ctx, encounter.item, 161, 94, .71, .33);
  } else if (encounter?.group === "ufos") {
    if (encounter.id !== "gray") drawUfoBeam(ctx, 114, 61, 123, .9, .9);
    drawUfo(ctx, 114, 61, 1.1);
    if (encounter.id === "gray") drawGray(ctx, 111, 128, 1.03);
    if (encounter.id === "collect") drawMan(ctx, encounter.person, 117, 133, .71, -1);
    if (encounter.item) sprite(ctx, encounter.item, 151, 112, .67, .24);
  } else if (encounter?.group === "bikes") {
    drawBiker(ctx, 106, 126, 1.17, .67);
    sprite(ctx, encounter.item, 160, 72, .63, .6);
  } else if (type) {
    drawPerson(ctx, type, 113, 132, 1.12, .24, true);
  } else {
    sprite(ctx, "table", 116, 81, .82, -.43);
    sprite(ctx, "sticks", 74, 43, .73, -.55);
    sprite(ctx, "rice", 151, 46, .67, .39);
  }
}
