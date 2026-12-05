const JP_FONT = '"Hiragino Kaku Gothic ProN","Noto Sans CJK JP",Meiryo,sans-serif';

export function path(ctx, fill, stroke, width, trace) {
  ctx.beginPath();
  trace(ctx);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}

export function poly(ctx, points, fill, stroke = null, width = 2) {
  path(ctx, fill, stroke, width, p => {
    p.moveTo(...points[0]);
    for (const point of points.slice(1)) p.lineTo(...point);
    if (fill) p.closePath();
  });
}

export function oval(ctx, x, y, rx, ry, fill, stroke = null, width = 2) {
  path(ctx, fill, stroke, width, p => p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2));
}

export function box(ctx, x, y, width, height, fill, stroke = null, line = 2) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, width, height);
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = line; ctx.strokeRect(x, y, width, height); }
}

export function curve(ctx, color, width, trace) {
  path(ctx, null, color, width, trace);
}

export function lettering(ctx, message, x, y, size, fill, outline = "#fff4cf") {
  ctx.font = `900 ${size}px ${JP_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (outline) {
    ctx.lineWidth = Math.max(2, size * .12);
    ctx.strokeStyle = outline;
    ctx.strokeText(message, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(message, x, y);
}

