"use strict";

(() => {
  const drum = document.getElementById("drum-field");
  const ball = document.getElementById("ball-field");
  const canvas = drum || ball;
  if (!canvas) return;
  const get = id => document.getElementById(id);
  const ctx = canvas.getContext("2d");
  const raster = document.createElement("canvas");
  const size = 224;
  raster.width = raster.height = size;
  const rasterCtx = raster.getContext("2d");
  const pixels = rasterCtx.createImageData(size, size);
  const field = new Float32Array(size * size);
  const zeros = [
    [2.4048255577, 5.5200781103, 8.6537279129],
    [3.8317059702, 7.0155866698, 10.1734681351],
    [5.1356223018, 8.4172441404, 11.6198411721],
    [6.3801618959, 9.7610231300, 13.0152007217]
  ];

  function bessel(n, z) {
    let term = 1;
    for (let i = 1; i <= n; i++) term *= z / (2 * i);
    let sum = term;
    for (let i = 1; i <= 45; i++) {
      term *= -z * z / (4 * i * (i + n));
      sum += term;
      if (Math.abs(term) < 1e-15) break;
    }
    return sum;
  }

  const palette = Array.from({length: 511}, (_, i) => {
    const value = (i - 255) / 255;
    const end = value < 0 ? [36, 95, 145] : [193, 84, 31];
    return [249, 246, 232].map((c, j) => Math.round(c + Math.abs(value) * (end[j] - c)));
  });
  let peak = 1;
  function updateField() {
    let radial;
    let n;
    if (drum) {
      n = Number(get("drum-n").value);
      const j = zeros[n][Number(get("drum-k").value) - 1];
      radial = Array.from({length: 1025}, (_, i) => bessel(n, j * i / 1024));
      peak = Math.max(...radial.map(Math.abs));
    }
    for (let row = 0; row < size; row++) {
      const y = 1 - (row + .5) * 2 / size;
      for (let col = 0; col < size; col++) {
        const x = (col + .5) * 2 / size - 1;
        const radius = Math.hypot(x, y);
        const offset = row * size + col;
        if (radius > 1) field[offset] = NaN;
        else if (drum) {
          const index = Math.min(1023, Math.floor(radius * 1024));
          const fraction = radius * 1024 - index;
          const value = radial[index] + fraction * (radial[index + 1] - radial[index]);
          field[offset] = value * Math.cos(n * Math.atan2(y, x)) / peak;
        } else {
          const departure = 6 * y + 3 * y * y - radius * radius;
          field[offset] = departure / (departure < 0 ? 4 : 8);
        }
      }
    }
  }

  function paintRaster(amplitude) {
    for (let i = 0; i < field.length; i++) {
      const offset = 4 * i;
      if (Number.isNaN(field[i])) {
        pixels.data[offset + 3] = 0;
        continue;
      }
      const level = Math.max(-255, Math.min(255, Math.round(255 * amplitude * field[i])));
      const rgb = palette[level + 255];
      pixels.data[offset] = rgb[0];
      pixels.data[offset + 1] = rgb[1];
      pixels.data[offset + 2] = rgb[2];
      pixels.data[offset + 3] = 255;
    }
    rasterCtx.putImageData(pixels, 0, 0);
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(rect.width * scale) || canvas.height !== Math.round(rect.height * scale)) {
      canvas.width = Math.round(rect.width * scale);
      canvas.height = Math.round(rect.height * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    const cx = rect.width / 2, cy = rect.height / 2;
    const radius = Math.min(cx - 22, cy - 23);
    const phase = drum ? get("drum-phase").valueAsNumber : 0;
    paintRaster(Math.cos(2 * Math.PI * phase));
    ctx.drawImage(raster, cx - radius, cy - radius, 2 * radius, 2 * radius);
    ctx.strokeStyle = "#334c4c";
    ctx.lineWidth = 1.5;
    function circle(x, y, r) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke();
    }
    ctx.setLineDash([]);
    circle(cx, cy, radius);
    if (drum) {
      const n = Number(get("drum-n").value), k = Number(get("drum-k").value);
      const j = zeros[n][k - 1];
      ctx.setLineDash([3, 4]);
      for (let i = 0; i < k - 1; i++) circle(cx, cy, radius * zeros[n][i] / j);
      for (let i = 0; i < n; i++) {
        const angle = (i + .5) * Math.PI / n;
        const x = radius * Math.cos(angle), y = radius * Math.sin(angle);
        ctx.beginPath(); ctx.moveTo(cx - x, cy + y); ctx.lineTo(cx + x, cy - y); ctx.stroke();
      }
      get("drum-phase-label").value = phase.toFixed(3).replace(/0$/, "");
      get("drum-reading").value = n + " 条节径，" + (k - 1) + " 条内部节圆。角频率 ω ≈ " + j.toFixed(3) + " c/R。";
    } else {
      const rho = get("ball-radius").valueAsNumber, theta = get("ball-angle").valueAsNumber;
      const a = theta * Math.PI / 180, z = rho * Math.cos(a);
      const x = cx + radius * rho * Math.sin(a), y = cy - radius * z;
      ctx.fillStyle = "#263d39"; ctx.font = "13px system-ui"; ctx.textAlign = "center";
      ctx.fillText("北极", cx, cy - radius - 5); ctx.fillText("南极", cx, cy + radius + 16);
      ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
      ctx.setLineDash([]);ctx.fillStyle = "#fff";ctx.beginPath();ctx.arc(x,y,4.5,0,2*Math.PI);ctx.fill();ctx.stroke();
      const first = 6 * z, second = 3 * z * z - rho * rho;
      get("ball-radius-label").value = rho.toFixed(2);
      get("ball-angle-label").value = theta + "°";
      get("ball-reading").value = "常数项 11，一阶项 " + first.toFixed(2) + "，二阶项 " +
        second.toFixed(2) + "。取样温度 " + (11 + first + second).toFixed(2) + " ℃。颜色范围 7–19 ℃。";
    }
  }

  if (drum) {
    const slider = get("drum-phase");
    const button = get("drum-play");
    let frame = 0;
    function stop() {
      cancelAnimationFrame(frame); frame = 0;
      button.textContent = "播放"; button.setAttribute("aria-pressed", "false");
    }
    button.addEventListener("click", () => {
      if (frame) { stop(); return; }
      const start = performance.now(), initial = slider.valueAsNumber;
      button.textContent = "暂停"; button.setAttribute("aria-pressed", "true");
      function step(now) {
        slider.value = (initial + (now - start) / 4800) % 1;
        draw(); frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    });
    slider.addEventListener("input", () => { stop(); draw(); });
    for (const id of ["drum-n", "drum-k"]) get(id).addEventListener("change", () => { updateField(); draw(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    window.addEventListener("pagehide", stop);
  } else {
    for (const id of ["ball-radius", "ball-angle"]) get(id).addEventListener("input", draw);
  }
  updateField(); draw();
  new ResizeObserver(draw).observe(canvas);
})();
