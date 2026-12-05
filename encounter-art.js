import { STUDENTS, TUNING, WOMEN, clamp } from "./rules.js";
import { box, curve, oval, path, poly } from "./drawing.js";

const INK = "#38271d";
const SKIN = "#edb88b";
const IVORY = "#fff2d6";

function reactionAge(age) {
  return age < 0 ? 1 : clamp(age * 1000 / TUNING.reactionMs, 0, 1);
}

export function drawWoman(ctx, id, x, y, scale, age = -1) {
  const { color, hair } = WOMEN[id];
  const t = reactionAge(age);
  const sitting = clamp((t - .11) / .24, 0, 1) * (1 - clamp((t - .72) / .28, 0, 1));
  const surprised = t < .93;
  const squat = sitting * 19;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  oval(ctx, 0, -1, 21, 4, "#69473355");
  poly(ctx, [[-13, -31 + squat], [-8, -14], [-11 - sitting * 10, -3]], null, "#4f4140", 8);
  poly(ctx, [[9, -31 + squat], [10 + sitting * 11, -13], [12 + sitting * 13, -3]], null, "#4f4140", 8);
  oval(ctx, -12 - sitting * 11, -3, 7, 3.8, "#4b3837", INK, 1.3);
  oval(ctx, 13 + sitting * 14, -3, 7, 3.8, "#4b3837", INK, 1.3);
  ctx.translate(-sitting * 6, squat);
  path(ctx, color, INK, 2, p => {
    p.moveTo(-15, -56); p.quadraticCurveTo(0, -62, 14, -56);
    p.lineTo(20, -34); p.quadraticCurveTo(0, -27, -18, -34); p.closePath();
  });
  if (id === "leopard") {
    for (const [px, py] of [[-11,-51],[1,-49],[10,-54],[-8,-41],[4,-39],[12,-43],[-13,-36],[14,-35]]) {
      oval(ctx, px, py, 3.4, 2.2, "#714338");
      oval(ctx, px + .8, py - .3, 1.5, .8, "#d6984e");
    }
  }
  for (const [cx, cy, r] of [[-14,-74,8],[-15,-83,8],[-8,-91,8],[2,-93,9],[12,-88,8],[17,-81,8],[16,-73,7]]) {
    oval(ctx, cx, cy, r, r, hair, INK, 1.4);
  }
  oval(ctx, 0, -74, 15, 14, SKIN, INK, 1.7);
  for (const [cx, cy] of [[-10,-85],[-2,-86],[6,-86],[12,-83]]) oval(ctx, cx, cy, 5.1, 4.4, hair);
  oval(ctx, -12, -70, 2.4, 3.1, "#c96e53");
  oval(ctx, 12, -70, 2.4, 3.1, "#c96e53");
  for (const ex of [-6, 6]) oval(ctx, ex, -75, surprised ? 2 : 1.7, surprised ? 3.1 : 1.5, INK);
  if (surprised) oval(ctx, 0, -66, 3.1, 4, "#983e32", INK, 1);
  else curve(ctx, INK, 1.2, p => { p.moveTo(-3, -68); p.quadraticCurveTo(0, -64, 5, -68); });
  const bagX = 19 + sitting * 7;
  const bagY = -36 - sitting * 7;
  poly(ctx, [[-14, -52], [-20 - sitting * 7, -41 - sitting * 11]], null, color, 7);
  poly(ctx, [[12, -52], [bagX, bagY - 8]], null, color, 7);
  oval(ctx, bagX, bagY - 8, 4, 4.6, SKIN, INK, 1.2);
  const pop = Math.sin(Math.PI * clamp((t - .16) / .62, 0, 1));
  ctx.save();
  ctx.translate(bagX - 4 - 11 * pop, bagY - 5 - 30 * pop);
  ctx.rotate(-.32 - pop * 1.2);
  poly(ctx, [[-3, 7], [0, -9], [4, -9], [3, 7]], IVORY, INK, 1);
  poly(ctx, [[0, -8], [-4, -22], [1, -18], [3, -24], [4, -11], [8, -21], [5, -8]], "#69864d", INK, 1.2);
  ctx.restore();
  path(ctx, "#f2d39c", INK, 1.5, p => {
    p.moveTo(bagX - 10, bagY); p.lineTo(bagX + 10, bagY);
    p.lineTo(bagX + 7, bagY + 17); p.lineTo(bagX - 7, bagY + 17); p.closePath();
  });
  curve(ctx, "#815838", 1.25, p => { p.moveTo(bagX - 5, bagY + 2); p.quadraticCurveTo(bagX, bagY - 14, bagX + 5, bagY + 2); });
  ctx.restore();
}

export function drawStudent(ctx, id, x, y, scale, age = -1, reducedMotion = false) {
  const student = STUDENTS[id];
  const t = reactionAge(age);
  const wind = Math.sin(Math.PI * t) * (reducedMotion ? .7 : .88 + .12 * Math.cos(t * 24));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  oval(ctx, 0, -1, 13, 3.4, "#76544650");
  for (const px of [-6, 6]) {
    poly(ctx, [[px, -30], [px + .7, -9]], null, SKIN, 4.5);
    poly(ctx, [[px + .7, -15], [px + .7, -4]], null, IVORY, 4.4);
    oval(ctx, px + 1, -3, 4.6, 2.8, "#382d34", INK, 1.05);
  }
  path(ctx, "#3d4665", INK, 1.8, p => {
    p.moveTo(-10, -50); p.lineTo(11, -50); p.lineTo(16 + 5 * wind, -28 - wind * 2);
    p.quadraticCurveTo(0, -25, -15, -28); p.closePath();
  });
  for (const px of [-8, -1, 6]) poly(ctx, [[px, -47], [px * 1.28 + wind * 2, -29]], null, "#70758d", 1);
  path(ctx, student.hair, INK, 1.7, p => {
    p.moveTo(-13, -82); p.quadraticCurveTo(3, -100, 15, -84);
    p.quadraticCurveTo(14 + 24 * wind, -73, 13 + 25 * wind, -62 - 13 * wind);
    p.quadraticCurveTo(0, -63, -13, -62); p.quadraticCurveTo(-17, -75, -13, -82); p.closePath();
  });
  oval(ctx, 1, -76, 12.5, 12.5, SKIN, INK, 1.6);
  path(ctx, student.hair, INK, 1.3, p => {
    p.moveTo(-12, -78); p.quadraticCurveTo(-6, -92, 6, -88);
    p.quadraticCurveTo(14, -86, 15, -79); p.quadraticCurveTo(5, -77, 2, -84);
    p.quadraticCurveTo(-3, -78, -12, -78); p.closePath();
  });
  const eye = t < .9 ? 2.7 : 1.5;
  oval(ctx, -4, -77, 1.4, eye, INK);
  oval(ctx, 6, -77, 1.4, eye, INK);
  oval(ctx, 1, -70.5, t < .9 ? 2.2 : 1.2, t < .9 ? 2.3 : .9, "#834031");
  const arm = 13 + 10 * wind;
  poly(ctx, [[-10, -59], [-arm, -47 - 14 * wind]], null, "#faf0da", 7);
  poly(ctx, [[10, -59], [arm, -48 - 16 * wind]], null, "#faf0da", 7);
  oval(ctx, -arm, -47 - 14 * wind, 3.4, 3.6, SKIN, INK, 1);
  oval(ctx, arm, -48 - 16 * wind, 3.4, 3.6, SKIN, INK, 1);
  poly(ctx, [[-12, -62], [12, -62], [13, -48], [-12, -48]], "#fff3d7", INK, 1.6);
  poly(ctx, [[-11, -63], [0, -53], [12, -63], [7, -63], [0, -59], [-6, -63]], "#404969", INK, 1.1);
  poly(ctx, [[0, -55], [11 + 15 * wind, -52 - 8 * wind], [7 + 15 * wind, -47 - 8 * wind], [0, -52], [-4, -47], [-7, -49]], student.ribbon, INK, 1.1);
  if (wind > .1) {
    curve(ctx, "#fff7e1", 2.4, p => {
      p.moveTo(-37, -72); p.quadraticCurveTo(-27, -76, -16, -73);
      p.moveTo(20, -55); p.quadraticCurveTo(34, -59, 43, -64);
      p.moveTo(19, -44); p.quadraticCurveTo(31, -45, 37, -51);
    });
  }
  ctx.restore();
}

export function drawUfo(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  oval(ctx, 0, 9, 40, 9, "#699689", INK, 2.2);
  path(ctx, "#80b8bd", INK, 2.1, p => {
    p.moveTo(-22, 0); p.quadraticCurveTo(-19, -26, 1, -26);
    p.quadraticCurveTo(21, -25, 22, 1); p.closePath();
  });
  oval(ctx, -7, -15, 8, 3.6, "#eaf6c4");
  oval(ctx, 0, 4, 47, 10, "#9ac4a2", INK, 2.1);
  for (const px of [-31, -15, 0, 15, 31]) oval(ctx, px, 6, 3.4, 2.1, "#ffeb8a", "#56654d", .8);
  ctx.restore();
}

export function drawUfoBeam(ctx, x, y, ground, strength, scale) {
  if (strength <= 0) return;
  ctx.save();
  ctx.globalAlpha *= strength;
  const xSpread = 40 * scale;
  poly(ctx, [[x - 13 * scale, y + 10 * scale], [x + 13 * scale, y + 10 * scale], [x + xSpread, ground], [x - xSpread, ground]], "#f8f79990");
  poly(ctx, [[x - 4, y + 10 * scale], [x + 5, y + 10 * scale], [x + xSpread * .6, ground], [x - xSpread * .6, ground]], "#faffcb83");
  oval(ctx, x, ground, xSpread, 6 * scale, "#eae76b88");
  ctx.restore();
}

export function drawGray(ctx, x, y, scale, step = 0, reach = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  oval(ctx, 0, 0, 10, 2.8, "#65483845");
  for (const [index, px] of [-4, 4].entries()) {
    poly(ctx, [[px, -13], [px + Math.sin(step + index * Math.PI) * 4, -2]], null, "#607a68", 3.5);
  }
  oval(ctx, 0, -17, 6.5, 8.5, "#a2bc92", INK, 1.2);
  poly(ctx, [[4, -21], [10 + reach * 7, -16 - reach * 4]], null, "#607a68", 3.5);
  path(ctx, "#bbc7a2", INK, 1.4, p => {
    p.moveTo(-11, -31); p.bezierCurveTo(-16, -52, 16, -51, 12, -31);
    p.quadraticCurveTo(7, -24, 0, -24); p.quadraticCurveTo(-6, -24, -11, -31); p.closePath();
  });
  oval(ctx, -5.6, -35.5, 4.6, 3.1, "#443d43");
  oval(ctx, 5.6, -35.5, 4.6, 3.1, "#443d43");
  oval(ctx, -7, -36.7, 1.2, .9, "#f8f2d8");
  oval(ctx, 4, -36.7, 1.2, .9, "#f8f2d8");
  poly(ctx, [[-2, -29], [2, -29]], null, INK, 1);
  ctx.restore();
}

export function drawBiker(ctx, x, y, scale, wheelTurn = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  oval(ctx, -1, 1, 46, 5, "#52463945");
  for (const px of [-28, 31]) {
    oval(ctx, px, -13, 13, 13, "#353135", INK, 2);
    oval(ctx, px, -13, 8.6, 8.6, "#c6bfae", "#51474b", 1.3);
    poly(ctx, [[px - 7 * Math.cos(wheelTurn), -13 - 7 * Math.sin(wheelTurn)], [px + 7 * Math.cos(wheelTurn), -13 + 7 * Math.sin(wheelTurn)]], null, "#6b625a", 1.2);
    oval(ctx, px, -13, 2.7, 2.7, "#5d534e");
  }
  poly(ctx, [[-27, -13], [-14, -28], [14, -27], [31, -13], [-2, -13], [-16, -26]], null, "#654c46", 5);
  path(ctx, "#a84339", INK, 1.8, p => {
    p.moveTo(-11, -27); p.quadraticCurveTo(4, -42, 17, -30); p.lineTo(19, -24);
    p.lineTo(-10, -23); p.closePath();
  });
  poly(ctx, [[-31, -30], [-8, -30]], null, INK, 4);
  poly(ctx, [[31, -14], [19, -39], [13, -40]], null, "#736e65", 3.5);
  oval(ctx, 23, -34, 6, 4.8, "#f3d585", INK, 1.4);
  poly(ctx, [[-14, -36], [3, -29], [-5, -18]], null, "#546078", 8);
  poly(ctx, [[-6, -17], [1, -17]], null, INK, 4.5);
  path(ctx, "#3d393d", INK, 2, p => {
    p.moveTo(-15, -33); p.quadraticCurveTo(-10, -53, -6, -57);
    p.lineTo(7, -53); p.lineTo(4, -39); p.lineTo(-8, -29); p.closePath();
  });
  poly(ctx, [[-6, -53], [5, -43], [16, -40]], null, "#403a3d", 6.5);
  oval(ctx, 17, -40, 3.5, 3.5, SKIN, INK, 1);
  oval(ctx, 3, -63, 11, 11.9, SKIN, INK, 1.6);
  path(ctx, "#343039", INK, 1.6, p => {
    p.moveTo(-8, -62); p.bezierCurveTo(-11, -83, 13, -81, 15, -66);
    p.lineTo(4, -69); p.lineTo(-3, -61); p.closePath();
  });
  box(ctx, 2, -66, 11, 4.9, "#3d3640", INK, 1);
  poly(ctx, [[5, -64], [9, -65]], null, "#a9bab9", 1);
  ctx.restore();
}
