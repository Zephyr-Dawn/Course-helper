"use strict";

function renderSquareWave() {
  const count = byId("square-count").valueAsNumber;
  const pi = Math.PI;
  function series(x) {
    let value = 0;
    for (let j = 0; j < count; j++) {
      const n = 2 * j + 1;
      value += Math.sin(n * x) / n;
    }
    return 4 * value / pi;
  }
  drawChart(byId("square-chart"), {
    xRange: [-pi, pi], yRange: [-1.5, 1.5], yLabel: "S",
    xTicks: [[-pi, "−π"], [0, "0"], [pi, "π"]],
    yTicks: [[-1, "−1"], [1, "1"]],
    paths: [
      { points: [[-pi, -1], [0, -1]], color: colors.warm, dashed: true },
      { points: [[0, 1], [pi, 1]], color: colors.warm, dashed: true }
    ],
    curves: [{ value: series, color: colors.green }],
    dots: [{ x: 0, y: 0, color: colors.green }]
  });
  byId("square-count-label").value = String(count);
  byId("square-values").textContent = "最高阶为 " + (2 * count - 1) +
    "。跳点处部分和为 0，第一个正峰在 x = π/" + (2 * count) +
    "，峰值约为 " + series(pi / (2 * count)).toFixed(3) + "。";
}

function renderSpectrum() {
  const length = byId("spectrum-slider").valueAsNumber;
  const step = Math.PI / length;
  const limit = Math.floor(8 / step);
  const spectrum = x => x === 0 ? 2 : 2 * Math.sin(x) / x;
  const dots = [];
  const paths = [];
  for (let n = -limit; n <= limit; n++) {
    const x = n * step;
    const y = spectrum(x);
    dots.push({ x, y, color: colors.warm });
    paths.push({ points: [[x, 0], [x, y]], color: colors.warm, thickness: 1 });
  }
  drawChart(byId("spectrum-chart"), {
    xRange: [-8, 8], yRange: [-0.7, 2.35], xLabel: "λ", yLabel: "F",
    xTicks: [[-2 * Math.PI, "−2π"], [-Math.PI, "−π"], [0, "0"], [Math.PI, "π"], [2 * Math.PI, "2π"]],
    yTicks: [[1, "1"], [2, "2"]],
    curves: [{ value: spectrum, color: colors.green }], dots, paths
  });
  byId("spectrum-length").value = String(length);
  byId("spectrum-values").textContent = "周期 " + (2 * length) + "，频率间距 π/" + length +
    " ≈ " + step.toFixed(3) + "，零频系数 C₀ = 1/" + length + "。";
}

setupStudyLab(renderSquareWave, ["square-chart"], ["square-count"]);
setupStudyLab(renderSpectrum, ["spectrum-chart"], ["spectrum-slider"]);
