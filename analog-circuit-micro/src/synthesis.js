/* Steady-state small-signal model of the worked circuit. All internal units are SI. */
window.SynthesisBench = (() => {
  const rg = 100000, rsig = 1000, rd = 2500, rs = 100, gm = 0.004;
  const divider = rg / (rsig + rg);
  const stage = -gm * rd / (1 + gm * rs);
  const low = 1 / (2 * Math.PI * (rg + rsig) * 1e-7);
  const high = 1 / (2 * Math.PI * rd * 1e-9);
  const highpass = f => 1 / Math.hypot(1, low / f);
  const lowpass = f => 1 / Math.hypot(1, f / high);
  const magnitude = f => -stage * divider * highpass(f) * lowpass(f);
  const frequencyLabel = f => f >= 1000000 ? (f / 1e6).toFixed(2) + ' MHz' :
    f >= 1000 ? (f / 1000).toFixed(2) + ' kHz' : f.toFixed(2) + ' Hz';
  const x = f => 47 + Math.log10(f) * 82;
  const y = db => 26 + (20 - db) * 3.55;
  function drawCurve(svg) {
    let axis = '', line = '';
    for (let n = 0; n <= 6; n++) {
      const tick = ['1 Hz','10','100','1 kHz','10 k','100 k','1 MHz'][n];
      const tx = x(10 ** n);
      axis += '<path class="grid" d="M' + tx + ' 26v112"/><text x="' + tx + '" y="159" text-anchor="middle">' + tick + '</text>';
    }
    for (const db of [-10, 0, 10, 20]) {
      axis += '<path class="grid" d="M47 ' + y(db) + 'h492"/><text x="39" y="' + (y(db)+4) + '" text-anchor="end">' + db + '</text>';
    }
    for (let n = 0; n <= 180; n++) {
      const f = 10 ** (n / 30);
      line += (n ? ' L' : 'M') + x(f).toFixed(2) + ' ' + y(20 * Math.log10(magnitude(f))).toFixed(2);
    }
    const ref = y(20 * Math.log10(-stage * divider / Math.SQRT2));
    svg.innerHTML = axis + '<text x="22" y="16">dB</text><path class="reference" d="M47 ' + ref + 'h492"/><path class="trace" d="' + line + '"/><circle r="5" class="cursor"/>';
  }
  function mount(root) {
    root.querySelectorAll('.syn-gallery').forEach(gallery => {
      gallery.querySelectorAll('[data-pair]').forEach(button => {
        button.onclick = () => {
          gallery.querySelectorAll('[data-pair]').forEach(b => b.setAttribute('aria-pressed', b === button));
          gallery.querySelectorAll('[data-topology]').forEach(panel => {
            panel.hidden = button.dataset.pair !== 'all' && panel.dataset.topology !== button.dataset.pair;
          });
        };
      });
    });
    root.querySelectorAll('.syn-bench').forEach(box => {
      const freq = box.querySelector('[data-param="logHz"]'), amp = box.querySelector('[data-param="mV"]');
      const load = box.querySelector('select'), svg = box.querySelector('svg');
      const set = (key, text) => {box.querySelector('[data-reading="' + key + '"]').textContent = text;};
      drawCurve(svg);
      function update() {
        const f = 10 ** Number(freq.value), a = Number(amp.value) / 1000, r = Number(load.value);
        const gate = a * divider * highpass(f), out = a * magnitude(f);
        const current = out / r, power = out * current / 2, gain = 20 * Math.log10(magnitude(f));
        set('frequency',frequencyLabel(f)); set('amplitude',amp.value + ' mV');
        freq.setAttribute('aria-valuetext', frequencyLabel(f));
        set('gate',(gate * 1000).toFixed(1) + ' mV'); set('load',out.toFixed(3) + ' V');
        set('current',(current * 1000).toFixed(1) + ' mA');
        set('power',(power * 1000).toFixed(power < 0.001 ? 3 : 1) + ' mW');
        set('diagnosis','当前增益 ' + gain.toFixed(2) + ' dB。' +
          (f < 3 * low ? '输入耦合电容影响明显，栅极电压随频率降低而减小。' :
          f > high / 3 ? '漏极负载电容分流，栅极电压接近中频值，输出随频率升高而下降。' :
          '输入与输出均处于通带内，负载电流由互补输出级提供。'));
        const cursor = svg.querySelector('.cursor');
        cursor.setAttribute('cx',x(f)); cursor.setAttribute('cy',y(gain));
      }
      box.addEventListener('input', update);
      load.addEventListener('change', update);
      box.querySelectorAll('[data-at]').forEach(b => {
        b.onclick = () => {
          if (b.dataset.at === 'reset') { amp.value = 100; load.value = 8; }
          const f = b.dataset.at === 'low' ? low : b.dataset.at === 'high' ? high : 1000;
          freq.value = Math.log10(f);
          update();
        };
      });
      update();
    });
  }
  return { mount };
})();

