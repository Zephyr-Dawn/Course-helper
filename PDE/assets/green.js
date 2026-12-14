"use strict";

function drawImagePair() {
  const canvas = byId("image-plot");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  const fraction = byId("source-ratio").valueAsNumber / 100;
  const degrees = byId("boundary-angle").valueAsNumber;
  const angle = degrees * Math.PI / 180;
  const weight = byId("image-mode").value === "unit" ? 1 : 1 / fraction;
  const radius = 2;
  const d = radius * fraction;
  const imageDistance = radius / fraction;
  const scale = Math.min((width - 56) / (imageDistance + radius), (height - 66) / (2 * radius));
  const ox = (width - (imageDistance - radius) * scale) / 2;
  const oy = height / 2;
  const point = (x, y) => [ox + x * scale, oy - y * scale];
  const source = point(d, 0);
  const mirror = point(imageDistance, 0);
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  const boundary = point(x, y);
  const first = Math.hypot(d - x, y);
  const second = Math.hypot(imageDistance - x, y);
  const residual = (1 / first - weight / second) / (4 * Math.PI);
  function segment(from, to, color, dashed = false) {
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(...to);
    ctx.strokeStyle = color;
    ctx.setLineDash(dashed ? [5, 4] : []);
    ctx.stroke();
  }
  ctx.lineWidth = 1.6;
  ctx.fillStyle = "#e3f1ef";
  ctx.strokeStyle = "#287571";
  ctx.beginPath();
  ctx.arc(ox, oy, radius * scale, 0, 2 * Math.PI);
  ctx.fill();
  ctx.stroke();
  segment([12, oy], [width - 12, oy], "#a3b9bd");
  ctx.lineWidth = 2;
  segment(source, boundary, "#105570");
  segment(mirror, boundary, "#a94826", true);
  function mark([px, py], color, label, dx, dy) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "600 14px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(label, px + dx, py + dy);
  }
  mark([ox, oy], "#516675", "O", -9, 20);
  mark(source, "#105570", "M₀", -4, 23);
  mark(mirror, "#a94826", "M₁", 6, 23);
  mark(boundary, "#122d48", "Q", 0, -11);
  byId("source-out").value = fraction.toFixed(2);
  byId("angle-out").value = degrees + "°";
  const values = [
    "OM₁ = " + imageDistance.toFixed(2),
    "QM₁ / QM₀ = " + (second / first).toFixed(3),
    "G(Q, M₀) = " + (Math.abs(residual) < 1e-12 ? "0" : residual.toFixed(5))
  ];
  byId("image-readout").replaceChildren(...values.map(value => {
    const metric = document.createElement("span");
    metric.textContent = value;
    return metric;
  }));
}

setupStudyLab(drawImagePair, ["image-plot"], ["source-ratio", "boundary-angle", "image-mode"]);
