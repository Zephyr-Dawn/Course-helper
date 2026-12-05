'use strict';

const assert = require('assert');
const M = require('../src/models.js');

function near(actual, expected, relTol = 1e-4, msg = '') {
  const scale = Math.max(Math.abs(expected), 1e-18);
  const diff = Math.abs(actual - expected);
  assert.ok(diff <= relTol * scale, `${msg} expected ${expected}, got ${actual} (diff=${diff})`);
}

// 1. Dipole far-field relation E_axis_far == 2 * E_perp_far
{
  const res = M.calcDipoleField({ q: 2e-9, l: 0.01, r: 0.5 });
  near(res.E_axis_far, 2 * res.E_perp_far, 1e-9, 'Dipole axial far field = 2 * perp far field');
  assert.ok(res.relErrAxis < 0.001, 'At r = 50 l, far-field approximation error < 0.1%');
}

// 2. Charged ring axial field peaks at x = R / sqrt(2) and vanishes at x = 0
{
  const R = 0.06;
  const at0 = M.calcRingDiskSphere({ mode: 'ring', Q: 1e-8, R, x: 0 });
  assert.strictEqual(at0.E, 0);
  const atPeak = M.calcRingDiskSphere({ mode: 'ring', Q: 1e-8, R, x: R / Math.sqrt(2) });
  const left = M.calcRingDiskSphere({ mode: 'ring', Q: 1e-8, R, x: R / Math.sqrt(2) - 0.005 });
  const right = M.calcRingDiskSphere({ mode: 'ring', Q: 1e-8, R, x: R / Math.sqrt(2) + 0.005 });
  assert.ok(atPeak.E > left.E && atPeak.E > right.E, 'Ring axial field maximum at R/sqrt(2)');
}

// 3. Conductor plates (例10.4): charge conservation & grounding
{
  const iso = M.calcConductorPlates({ QA: 3e-8, QB: 1e-8, S: 0.01, d: 0.005, condition: 'isolated' });
  near((iso.sigma1 + iso.sigma2) * 0.01, 3e-8, 1e-9, 'Plate A total charge');
  near((iso.sigma3 + iso.sigma4) * 0.01, 1e-8, 1e-9, 'Plate B total charge');
  const gnd = M.calcConductorPlates({ QA: 3e-8, QB: 1e-8, S: 0.01, d: 0.005, condition: 'groundB' });
  assert.strictEqual(gnd.sigma1, 0);
  assert.strictEqual(gnd.sigma4, 0);
  near(gnd.sigma2 + gnd.sigma3, 0, 1e-12, 'Facing surfaces equal and opposite when B grounded');
}

// 4. Dielectric half-filled capacitor (例10.9): parallel vs series
{
  const par = M.calcDielectricCap({ geom: 'parallel', source: 'constQ', er: 3, frac: 0.5, S: 0.02, d: 0.002, U0: 100 });
  near(par.E1, par.E2, 1e-9, 'Parallel dielectric enforces E1 = E2');
  near(par.D1 / par.D2, 3, 1e-9, 'Parallel dielectric D1 / D2 = er');
  const ser = M.calcDielectricCap({ geom: 'series', source: 'constQ', er: 3, frac: 0.5, S: 0.02, d: 0.002, U0: 100 });
  near(ser.D1, ser.D2, 1e-9, 'Series dielectric enforces D1 = D2');
  near(ser.E2 / ser.E1, 3, 1e-9, 'Series dielectric E2 / E1 = er');
}

// 5. Unbalanced Wheatstone bridge (例11.3 on PDF p261-262: U=13V, R1=1, R2=1, R3=1, R4=2, R5=1 -> Itotal=11A, Req=13/11 Ohm)
{
  const br = M.calcBridgeCircuit({ U: 13, R1: 1, R2: 1, R3: 1, R4: 2, R5: 1 });
  near(br.Itotal, 11, 1e-9, '例11.3 total current = 11 A');
  near(br.Req, 13 / 11, 1e-9, '例11.3 equivalent resistance = 13/11 Ohm');
  near(br.I1, 6, 1e-9, '例11.3 I1 = 6 A');
  near(br.I2, 5, 1e-9, '例11.3 I2 = 5 A');
  near(br.I5, -1, 1e-9, '例11.3 bridge branch current I5 = -1 A');
}

// 6. RC transient at t = tau
{
  const rc = M.calcRCTransient({ E: 10, R: 1000, C: 1e-6, t: 0.001, mode: 'charge' });
  near(rc.uC, 10 * (1 - Math.exp(-1)), 1e-9, 'RC charge at t=tau');
}

// 7. Biot-Savart & 8. Ampere + 9. Magnetic Media (例13.1: n=1000, I=2, ur=250) + 11. Vortex/Motional + 12. Mutual Inductance (例14.12)
{
  const med = M.calcMagneticMedia({ n: 1000, I: 2, ur: 250 });
  near(med.H, 2000, 1e-9);
  near(med.M, 4.98e5, 1e-6, '例13.1 M = 4.98e5 A/m');
  near(med.B, 0.6283185, 1e-5, '例13.1 B = 0.628 T');

  const mv = M.calcMotionalVortex({ R: 0.1, dBdt: 0.5, B: 0.4, v: 1.5, r: 0.1 });
  near(mv.Ei_max, 0.5 * 0.1 * 0.5, 1e-9, 'Max vortex E at r=R');

  const rl = M.calcRLMutual({ R1: 0.05, R2: 0.03, N1: 400, N2: 300, l: 0.5 });
  near(rl.M, (rl.R2 / rl.R1) * Math.sqrt(rl.L1 * rl.L2), 1e-9, '例14.12 M = (R2/R1)*sqrt(L1*L2)');
  assert.ok(rl.M < rl.M_wrong, 'True M uses inner radius R2, smaller than wrong formula');
}

// 13-20. Optics Models (Ch16-Ch19)
{
  // 13. Ch16 例16.2: double-slit covered with n1=1.4, n2=1.7, lambda=480nm, 5th bright -> central -> e = 8 um
  const ds = M.calcDoubleSlitFilm({ mode: 'double-slit', lambda_nm: 480, d_mm: 0.5, D_m: 2, n1: 1.4, n2: 1.7, e_um: 8, x_mm: 0 });
  near(ds.shiftOrders, 5.0, 1e-9, '例16.2 central fringe shifts by 5 orders');
  const tf = M.calcDoubleSlitFilm({ mode: 'thin-film', lambda_nm: 500, n1: 1.0, n2: 1.38, n3: 1.5, e_nm: 500 / (4 * 1.38), i_deg: 0 });
  assert.strictEqual(tf.hasHalfWave, false, 'MgF2 (1 < 1.38 < 1.5) has no net half-wave difference');
  near(tf.I_rel, 0, 1e-9, 'Quarter-wave MgF2 cancels reflection at design wavelength');

  // 14. Ch16 例16.5 (Newton rings) & 例16.7 (air wedge)
  const w = M.calcWedgeNewton({ mode: 'wedge', lambda_nm: 589.3, n: 1.0, L_mm: 28.88, D_um: 57.5 });
  near(w.l * 1e3, 4.295 / 29, 1e-2, '例16.7 fringe spacing ~ 4.295/29 mm');
  const nrLiq = M.calcWedgeNewton({ mode: 'newton', lambda_nm: 500, R_m: 0.8, n: 4 / 3, e0_um: 0, k: 40 });
  near(nrLiq.r_k * 1e3, 2 * Math.sqrt(3), 1e-9, '例16.5 liquid n=4/3 -> 2*sqrt(3) mm');
  const nrDrop = M.calcWedgeNewton({ mode: 'newton', lambda_nm: 500, R_m: 0.8, n: 1.0, e0_um: 5, k: 40 });
  near(nrDrop.r_k * 1e3, 2 * Math.sqrt(2), 1e-9, '例16.5 lower plate 5um -> 2*sqrt(2) mm');

  // 15. Ch17 例17.2: single slit a=0.15 mm, f=400 mm, lambda=500 nm -> dx3 = 8.0 mm
  const ss = M.calcSingleSlit({ a_mm: 0.15, lambda_nm: 500, f_mm: 400, phi_deg: 0, theta_deg: 0 });
  near(ss.dx3 * 1e3, 8.0, 1e-9, '例17.2 distance between 3rd dark fringes = 8.0 mm');

  // 16. Ch17 例17.4: grating d=2.1 um, a=0.7 um, lambda=500 nm
  const gr0 = M.calcGrating({ d_um: 2.1, a_um: 0.7, N: 10, lambda_nm: 500, i_deg: 0, theta_deg: 0 });
  assert.deepStrictEqual(gr0.visibleOrders, [-4, -2, -1, 0, 1, 2, 4], '例17.4 normal incidence visible orders');
  const gr30 = M.calcGrating({ d_um: 2.1, a_um: 0.7, N: 10, lambda_nm: 500, i_deg: 30, theta_deg: 0 });
  assert.deepStrictEqual(gr30.visibleOrders, [-2, -1, 0, 1, 2, 4, 5], '例17.4 30 deg oblique incidence visible orders');

  // 17. Ch18 例18.3 (Brewster) & 例18.5 (3 polarizers)
  const mb = M.calcMalusBrewster({ mode: 'brewster', n1: 1.0, n2: Math.sqrt(3), i_deg: 60 });
  near(mb.iB_deg, 60, 1e-6, '例18.3 Brewster angle for n=sqrt(3) is 60 deg');
  near(mb.Rp, 0, 1e-6, 'Rp vanishes at Brewster angle');
  const m3 = M.calcMalusBrewster({ mode: 'malus', I_nat: 1.0, I_lin: 0.0, alpha_deg: 0, theta13_deg: 45, theta32_deg: 45 });
  near(m3.I2, 0.125, 1e-9, '例18.5 I0/8');

  // 18. Ch18 例18.4 (quartz quarter-wave) & 例18.8 (crossed polarizers + lambda/4)
  const wp = M.calcWaveplatePol({ lambda_nm: 589.3, no: 1.5443, ne: 1.5534, d_um: 16.18956, alpha_deg: 45 });
  near(wp.dQuarter * 1e6, 16.18956, 1e-4, '例18.4 d_1/4 = 16.19 um');
  near(wp.I_perp, 0.5, 1e-4, '例18.8 crossed polarizers + quarter wave plate max I/I1 = 0.5');

  // 19 & 20. Ch19 例19.1 (glass sphere n=1.5, d=20cm, s1=40cm -> s1'=60cm, s2'=80/7 cm) & thin lens
  const sph = M.calcTIRAndSphere({ mode: 'sphere-refract', n_out: 1.0, n_sphere: 1.5, R: 0.10, s1: 0.40 });
  near(sph.s1p, 0.60, 1e-9, '例19.1 s1_prime = 60 cm');
  near(sph.s2, -0.40, 1e-9, '例19.1 s2 = -40 cm');
  near(sph.s2p, 0.80 / 7, 1e-9, '例19.1 s2_prime = 80/7 cm (~11.43 cm)');
  const tir = M.calcTIRAndSphere({ mode: 'tir', n1: 1.33, n2: 1.0, theta_deg: 50 });
  near(tir.thetaC_deg, (Math.asin(1 / 1.33) * 180) / Math.PI, 1e-6, 'Water-air critical angle ~48.75 deg');
  const lens = M.calcMirrorLens({ mode: 'lens', n_lens: 1.5, n0: 1.0, R1: 0.20, R2: -0.20, s: 0.40 });
  near(lens.f, 0.20, 1e-9, 'Equiconvex n=1.5 R=20cm lens f = 20 cm');
  near(lens.sp, 0.40, 1e-9, 's = 2f -> s_prime = 2f');

  // 21 & 22. EM Duality & Optics Unity capstone models
  const emM = M.calcEMDuality({ mode: 'media', sigma0_uC: 10, eps_r: 4, nI0: 1000, mu_r: 4 });
  near(emM.sigma_p / emM.D, 0.75, 1e-9, 'Dielectric bound charge ratio 1 - 1/eps_r = 0.75');
  near(emM.j_m / emM.H, 3.0, 1e-9, 'Magnetic surface current M/H = mu_r - 1 = 3.0');
  const emT = M.calcEMDuality({ mode: 'transient', R: 100, C_uF: 100, L_mH: 1000, t_ms: 10 });
  near(emT.tau_C, 0.01, 1e-9, 'RC time constant = 10 ms');
  near(emT.tau_L, 0.01, 1e-9, 'RL time constant = 10 ms');
  near(emT.rcFrac, 1 - Math.exp(-1), 1e-9, 'RC fraction at t = tau');

  const opW = M.calcOpticsUnity({ mode: 'wave', N: 4, d_over_a: 3.0, lambda_over_a: 0.20 });
  near(opW.missingPeriod, 3, 1e-9, 'Optics unity missing order period = 3');
  near(opW.theta1_deg, (Math.asin(0.20) * 180) / Math.PI, 1e-9, 'Single-slit first minimum angle');
  const opPol0 = M.calcOpticsUnity({ mode: 'pol-mod', N: 2, d_over_a: 3.0, lambda_over_a: 0.20, pol_phase_deg: 0 });
  near(opPol0.f_pol, 0, 1e-9, 'Crossed polarizers at zero phase vanish');
  const opGeo = M.calcOpticsUnity({ mode: 'wave', N: 1, d_over_a: 3.0, lambda_over_a: 0.05 });
  assert(opGeo.theta1_deg < 3.0, 'Geometric optics limit lambda/a=0.05 compresses central diffraction lobe < 3 deg');
}

console.log('ALL 22 PHYSICS MODELS PASSED UNIT TESTS.');
