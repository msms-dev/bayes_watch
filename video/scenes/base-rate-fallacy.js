// The base rate: Monty helps a plant shop and her fraud checker, in the Pastel Lab infographic style.
// Script: video/scripts/base-rate-fallacy.md
(() => {
  const { C, F, Z, lerp, ease, easeOut, back, quad, prog, at, beat, text, card, tile, roundRect, clamp } = E;
  const CX = Z.cx, win = E.window;

  const T = {
    alarm: at('alarm'), p99: at('99'), accurate: at('accurate'), how: at('how'), right: at('right'), say: at('say'), p99b: at('99', 5.7), closer: at('closer'), nine: at('9', 8.2), nadia: at("monty's"),
    b2: beat(2), k1000: at('1000', 14.0), fraud: at('fraud', 16.3), scam: at('scam'), checker: at('checker'), catches: at('catches'),
    b3: beat(3), other: at('other'), honest: at('honest'), wrong: at('wrong'), about: at('about', 31.9), ten: at('10', 32.1), flagged: at('flagged', 34.4),
    b4: beat(4), gather: at('gather'), eleven: at('11', 38.4), really: at('really'), one: at('1', 42.6), nine2: at('9', 43.7),
    b5: beat(5), fail: at('fail'), outnumber: at('outnumber'), scams: at('scams'), base: at('base'), matters: at('matters'), alarm2: at('alarm', 59.5),
    b6: beat(6), cancel: at('cancel'), checks: at('checks'), medical: at('medical'), spam: at('spam'), churn: at('churn'), ask: at('ask'), begin: at('begin', 73.3),
  };
  const fadeOut = (t, t0, d = 0.5) => 1 - prog(t, t0, d);
  const pop = (t, t0, d = 0.6) => back(prog(t, t0, d, clamp));

  const strokeOn = (ctx, pts, k, color, width = 4, alpha = 1, dash = null) => {
    if (k <= 0 || alpha <= 0) return;
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = segs.reduce((a, b) => a + b, 0) * Math.min(k, 1);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 0; i < segs.length && left > 0; i++) { const f = Math.min(1, left / segs[i]); ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); left -= segs[i]; }
    ctx.stroke(); ctx.restore();
  };
  const circlePts = (x, y, r, n = 48) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(-Math.PI / 2 + (i / n) * 6.283), y + r * Math.sin(-Math.PI / 2 + (i / n) * 6.283)]);
  const tickMark = (ctx, x, y, k, s = 1, a = 1) => strokeOn(ctx, [[x - 22 * s, y], [x - 6 * s, y + 18 * s], [x + 26 * s, y - 20 * s]], k, C.greenDeep, 8 * s, a);
  function leaf(ctx, x, y, s = 1, a = 1) {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(-0.6); ctx.scale(s, s);
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 11, 0, 0, 6.283); ctx.fillStyle = C.greenFill; ctx.fill(); ctx.strokeStyle = C.greenDeep; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke(); ctx.restore();
  }
  /** A white card with a thick outline, for the alarm and the final question. */
  function bigCard(ctx, label, x, y, { alpha = 1, scale = 1, size = 40, typed = 1, outline = C.teal } = {}) {
    if (alpha <= 0 || scale <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = F.semi(size); const tw = ctx.measureText(label).width, w = tw + 80, h = size + 60;
    ctx.shadowColor = 'rgba(60,50,30,0.12)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6;
    roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = C.surface; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = outline; ctx.stroke();
    ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label.slice(0, Math.round(label.length * clamp(typed))), -tw / 2, 2);
    ctx.restore();
  }

  // ---------- the 1,000 orders ----------
  const COLS = 40, ROWS = 25, GX = 112, GY = 505, CW = 21.4, RH = 25.6;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const SCAM = 12 * COLS + 27;
  const flags = [];
  while (flags.length < 10) { const i = Math.floor(rnd() * 1000); const near = Math.abs((i % COLS) - (SCAM % COLS)) < 4 && Math.abs(Math.floor(i / COLS) - Math.floor(SCAM / COLS)) < 4; if (i !== SCAM && !near && !flags.includes(i) && Math.floor(i / COLS) > 1) flags.push(i); }
  flags.sort((a, b) => a - b);
  const pos = (i) => [GX + (i % COLS) * CW + CW / 2, GY + Math.floor(i / COLS) * RH + RH / 2];
  // The flagged row (beat 4): the scam first, then the 10 false alarms.
  const rowOrder = [SCAM, ...flags];
  const rowPos = (j) => [CX - 5 * 80 + j * 80, 690];

  // ---------- beat 1: the alarm ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.nadia - 0.4, 0.5);
    if (a <= 0) return;
    const k = pop(t, 0.1, 0.7);
    if (k > 0.01) {
      ctx.save(); ctx.translate(CX, 590); ctx.scale(k * 1.25, k * 1.25); ctx.translate(-CX, -560);
      card(ctx, 190, 400, 700, 320, { alpha: a, r: 32 });
      // A small bell.
      ctx.save(); ctx.globalAlpha = a; ctx.translate(CX, 480); ctx.rotate(Math.sin(t * 18) * 0.25 * fadeOut(t, 1.4, 0.4) * prog(t, 0.3, 0.2));
      ctx.fillStyle = C.peach; ctx.beginPath(); ctx.moveTo(-34, 22); ctx.quadraticCurveTo(-30, -36, 0, -38); ctx.quadraticCurveTo(30, -36, 34, 22); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 30, 9, 0, 6.28); ctx.fillStyle = C.peachDeep; ctx.fill(); ctx.restore();
      // The stamp.
      const ks = back(prog(t, T.alarm, 0.45, clamp));
      if (ks > 0.01) { ctx.save(); ctx.globalAlpha = a; ctx.translate(CX, 590); ctx.rotate(-0.06); ctx.scale(lerp(1.6, 1, clamp(ks)), lerp(1.6, 1, clamp(ks)));
        ctx.lineWidth = 6; ctx.strokeStyle = C.salmonDeep; roundRect(ctx, -150, -42, 300, 84, 14); ctx.stroke();
        text(ctx, 'FLAGGED', 0, 2, { font: F.monoBold(52), color: C.salmonDeep, spacing: '6px' }); ctx.restore(); }
      const s = '99% accurate', n = Math.round(s.length * prog(t, T.p99, T.accurate - T.p99 + 0.4, clamp));
      text(ctx, s.slice(0, n), CX, 680, { font: F.mono(34), color: C.muted, alpha: a });
      ctx.restore();
    }
    // The question.
    const kq = pop(t, T.how, 0.5) * fadeOut(t, T.say - 0.2, 0.3);
    if (kq > 0.01) { ctx.save(); ctx.translate(CX, 1000); ctx.scale(kq, kq); text(ctx, 'right?', 0, 0, { font: F.semi(110), color: C.ink, alpha: a }); ctx.restore(); }
    // 99%? then 9%.
    const k99 = pop(t, T.p99b - 0.1, 0.5), k9 = pop(t, T.nine - 0.1, 0.6);
    if (k99 > 0.01) {
      ctx.save(); ctx.translate(lerp(CX, 330, ease(prog(t, T.closer - 0.3, 0.6))), 1000); ctx.scale(k99, k99);
      text(ctx, '99%', 0, 0, { font: F.semi(140), color: C.ink, alpha: a * lerp(1, 0.45, prog(t, T.closer, 0.4)) });
      strokeOn(ctx, [[-150, 20], [150, -20]], prog(t, T.closer, 0.4), C.salmonDeep, 12, a);
      ctx.restore();
    }
    if (k9 > 0.01) { ctx.save(); ctx.translate(760, 1000); ctx.scale(k9, k9); text(ctx, '9%', 0, 0, { font: F.semi(160), color: C.tealDeep, alpha: a, glow: 30 * win(t, T.nine, T.nine + 1.5, 0.3) }); ctx.restore(); }
  }

  // ---------- beats 1–3: Nadia's orders ----------
  function orders(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.gather + 0.1, 0.6));
    if (t < T.nadia - 0.3 || a <= 0) return;
    const k = pop(t, T.nadia - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The plant shop', 175, 467, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    // Header counter: orders, then false alarms.
    const nOrders = Math.round(1000 * easeOut(prog(t, T.k1000 - 0.1, 1.4, clamp)));
    const swap = prog(t, T.about - 0.3, 0.4);
    if (t > T.k1000 - 0.2) text(ctx, `${nOrders.toLocaleString('en-GB')} orders`, 970, 469, { font: F.mono(30), color: C.muted, align: 'right', alpha: a * prog(t, T.k1000 - 0.2, 0.3) * (1 - swap) });
    ctx.restore();
    E.montyAt(ctx, t, 120, 465, 90, T.nadia, { alpha: a, hops: [T.nadia + 0.8, T.catches] });
    if (k < 0.95 && t < T.k1000) return;
    // The scan line (beat 3).
    const scanK = prog(t, T.wrong - 0.6, T.flagged - T.wrong + 0.4, (x) => clamp(x));
    const scanY = lerp(GY - 10, GY + ROWS * RH + 10, scanK);
    const flagged = flags.filter((i) => pos(i)[1] < scanY && scanK > 0).length;
    if (swap > 0) text(ctx, `${flagged} false alarm${flagged === 1 ? '' : 's'}`, 970, 469, { font: F.monoBold(30), color: C.peachDeep, align: 'right', alpha: a * swap });
    const greenWave = prog(t, T.honest - 0.6, 1.0, clamp) * (COLS + 8);
    const dimForFly = prog(t, T.gather - 0.3, 0.4);
    ctx.save();
    for (let i = 0; i < 1000; i++) {
      const c = i % COLS, r = Math.floor(i / COLS), [x, y] = pos(i);
      const kk = clamp((t - (T.k1000 - 0.1 + (c + r) * 0.018)) / 0.25);
      if (kk <= 0) continue;
      const isScam = i === SCAM, isFlag = flags.includes(i);
      if ((isScam || isFlag) && dimForFly > 0) continue; // drawn by the flying layer
      let fill = C.tile;
      if (!isScam && c + r * 0.3 < greenWave) fill = C.greenFill;
      if (isScam && t > T.scam - 0.2) fill = C.salmon;
      const isFlagged = isFlag && pos(i)[1] < scanY && scanK > 0;
      if (isFlagged) fill = C.peach;
      ctx.globalAlpha = a * kk * (1 - 0.85 * dimForFly);
      const s = 16 * Math.min(1.2, back(kk));
      roundRect(ctx, x - s / 2, y - s / 2, s, s, 4); ctx.fillStyle = fill; ctx.fill();
    }
    ctx.restore();
    // Scan line.
    if (scanK > 0 && scanK < 1) { ctx.save(); ctx.globalAlpha = a * 0.8; ctx.strokeStyle = C.tealDeep; ctx.lineWidth = 4; ctx.shadowColor = C.teal; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(90, scanY); ctx.lineTo(990, scanY); ctx.stroke(); ctx.restore(); }
    // The scam: grows and pulses, then a ring.
    if (t > T.scam - 0.2 && dimForFly <= 0) {
      const [x, y] = pos(SCAM), g = back(prog(t, T.scam - 0.2, 0.6, clamp)), pulse = 1 + 0.15 * Math.sin((t - T.scam) * 6) * fadeOut(t, T.scam + 1.6, 0.4);
      const s = lerp(16, 34, clamp(g)) * pulse * lerp(1, 0.75, prog(t, T.b3, 0.5));
      ctx.save(); ctx.globalAlpha = a; roundRect(ctx, x - s / 2, y - s / 2, s, s, 7); ctx.fillStyle = C.salmon; ctx.fill(); ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      tile(ctx, 'scam', x - 10, y - 70, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: a * fadeOut(t, T.b3, 0.4), scale: pop(t, T.scam, 0.5) });
      strokeOn(ctx, circlePts(x, y, 38), prog(t, T.catches, 0.7), C.tealDeep, 5, a);
      tile(ctx, 'caught ✓', x - 10, y + 72, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a * fadeOut(t, T.b3, 0.4), scale: pop(t, T.catches + 0.4, 0.5) });
    }
    // Flags glow as the scan finds them.
    flags.forEach((i) => {
      const [x, y] = pos(i);
      if (!(y < scanY && scanK > 0) || dimForFly > 0) return;
      const since = (scanY - y) / 300, glow = clamp(1 - since);
      ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = C.peachDeep; ctx.shadowBlur = 8 + 20 * glow;
      roundRect(ctx, x - 9, y - 9, 18, 18, 4); ctx.fillStyle = C.peach; ctx.fill(); ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    });
    const kh = pop(t, T.honest - 0.2, 0.5) * fadeOut(t, T.wrong - 0.4, 0.4);
    if (kh > 0.01) tile(ctx, '999 honest', CX, 1110, { fill: C.greenFill, color: C.greenDeep, size: 34, scale: kh, alpha: a });
  }

  // ---------- beat 4: every flagged order ----------
  function flaggedRow(ctx, t) {
    const a = Math.min(prog(t, T.gather - 0.4, 0.3), fadeOut(t, T.b5 - 0.2, 0.5));
    if (a <= 0) return;
    const kc = prog(t, T.gather + 0.2, 0.5);
    card(ctx, 70, 560, 940, 240, { alpha: a * kc });
    text(ctx, 'every flagged order', CX, 610, { font: F.semi(36), color: C.ink, alpha: a * kc });
    rowOrder.forEach((i, j) => {
      const k = ease(prog(t, T.gather - 0.2 + j * 0.09, 0.8));
      const [x0, y0] = pos(i), [x1, y1] = rowPos(j);
      const [x, y] = quad([x0, y0], [lerp(x0, x1, 0.5), Math.min(y0, y1) - 160], [x1, y1], k);
      const s = lerp(18, 58, k), scam = j === 0;
      ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.12)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
      roundRect(ctx, x - s / 2, y - s / 2, s, s, s * 0.22); ctx.fillStyle = scam ? C.salmon : C.peach; ctx.fill(); ctx.restore();
    });
    // Bracket and count.
    const kb = prog(t, T.eleven - 0.3, 0.6);
    strokeOn(ctx, [[rowPos(0)[0] - 30, 735], [rowPos(0)[0] - 30, 755], [rowPos(10)[0] + 30, 755], [rowPos(10)[0] + 30, 735]], kb, C.muted, 4, a);
    const kn = pop(t, T.eleven - 0.1, 0.5);
    if (kn > 0.01) { ctx.save(); ctx.translate(CX, 765); ctx.scale(kn, kn); ctx.fillStyle = C.surface; roundRect(ctx, -44, -4, 88, 52, 14); ctx.fill(); text(ctx, '11', 0, 22, { font: F.monoBold(40), color: C.ink, alpha: a }); ctx.restore(); }
    // The one real scam.
    const [sx, sy] = rowPos(0), kr = prog(t, T.really - 0.2, 0.6);
    strokeOn(ctx, circlePts(sx, sy, 48), kr, C.salmonDeep, 6, a);
    tile(ctx, 'really fraud', sx + 60, 860, { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: a * fadeOut(t, T.one - 0.4, 0.4), scale: pop(t, T.really, 0.5) });
    // The fraction.
    const kf = prog(t, T.one - 0.2, 0.5);
    if (kf > 0) {
      text(ctx, '1', 360, 900, { font: F.semi(110), color: C.salmonDeep, alpha: a * kf });
      strokeOn(ctx, [[270, 970], [450, 970]], prog(t, T.one, 0.4), C.ink, 7, a);
      text(ctx, '11', 360, 1050, { font: F.semi(110), color: C.peachDeep, alpha: a * prog(t, T.one + 0.3, 0.4) });
      const k9 = pop(t, T.nine2 - 0.1, 0.6);
      if (k9 > 0.01) { ctx.save(); ctx.translate(740, 975); ctx.scale(k9, k9); text(ctx, '≈ 9%', 0, 0, { font: F.semi(130), color: C.tealDeep, alpha: a, glow: 30 * win(t, T.nine2, T.nine2 + 1.4, 0.3) }); ctx.restore(); }
    }
  }

  // ---------- beat 5: the base rate ----------
  function balance(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.5), fadeOut(t, T.b6 - 0.2, 0.5));
    if (a <= 0) return;
    // "The checker didn't fail."
    const kc = pop(t, T.fail - 0.3, 0.5) * fadeOut(t, T.outnumber - 0.6, 0.4);
    if (kc > 0.01) { tile(ctx, 'checker working ✓', CX, 470, { fill: C.tealTint, color: C.tealDeep, size: 36, scale: kc, alpha: a }); }
    const kt = prog(t, T.base - 0.2, 0.5);
    if (kt > 0) {
      text(ctx, 'Base rate', CX, 470, { font: F.semi(90), color: C.lavDeep, alpha: a * kt });
      text(ctx, 'how common it is to begin with: 1 in 1,000', CX, 545, { font: F.sans(32), color: C.muted, alpha: a * prog(t, T.base + 0.4, 0.5) });
    }
    // The seesaw.
    const kb = pop(t, T.b5 + 0.2, 0.7);
    if (kb <= 0.01) return;
    const fx = CX, fy = 860, ang = 0.2 * back(prog(t, T.outnumber - 0.2, 1.1, clamp));
    ctx.save(); ctx.globalAlpha = a; ctx.translate(fx, fy); ctx.scale(kb, kb);
    ctx.fillStyle = C.border; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, 110); ctx.lineTo(60, 110); ctx.closePath(); ctx.fill();
    ctx.rotate(ang);
    ctx.fillStyle = C.inkSoft ?? C.soft; roundRect(ctx, -400, -12, 800, 24, 12); ctx.fillStyle = C.soft; ctx.fill();
    // Left: one scam.
    roundRect(ctx, -360, -76, 60, 60, 12); ctx.fillStyle = C.salmon; ctx.fill(); ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 3; ctx.stroke();
    // Right: a heap of honest orders, piling on.
    const heapK = prog(t, T.outnumber - 0.4, 1.2, clamp);
    let n = 0;
    for (let row = 0; row < 7; row++) for (let i = 0; i < 9 - row; i++) {
      n++; if (n / 42 > heapK) continue;
      const x = 130 + i * 30 + row * 15, y = -28 - row * 28;
      roundRect(ctx, x, y, 26, 26, 6); ctx.fillStyle = C.greenFill; ctx.fill(); ctx.strokeStyle = C.greenDeep; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.restore();
    const kl = prog(t, T.scams - 0.2, 0.5) * a;
    text(ctx, '1 scam', fx - 330, fy - Math.sin(ang) * 330 + 90, { font: F.semi(34), color: C.salmonDeep, alpha: kl });
    text(ctx, '999 honest', fx + 270, fy + Math.sin(ang) * 270 + 120, { font: F.semi(34), color: C.greenDeep, alpha: kl });
    // It matters as much as the alarm.
    const km = prog(t, T.matters - 0.2, 0.5);
    if (km > 0) {
      tile(ctx, 'base rate', 300, 1110, { fill: C.lavender, color: C.ink, size: 34, alpha: a, scale: pop(t, T.matters - 0.2, 0.5) });
      text(ctx, 'as much as', CX, 1112, { font: F.mono(30), color: C.muted, alpha: a * km });
      tile(ctx, 'the alarm', 780, 1110, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: a, scale: pop(t, T.alarm2 - 0.2, 0.5) });
    }
  }

  // ---------- beat 6: everywhere ----------
  function everywhere(ctx, t) {
    const a = fadeOut(t, E.duration + 0.3, 0.5);
    if (t < T.b6 - 0.1 || a <= 0) return;
    const k = pop(t, T.b6, 0.6);
    if (k > 0.01) {
      ctx.save(); ctx.translate(CX, 530); ctx.scale(k, k); ctx.translate(-CX, -530);
      card(ctx, 70, 420, 940, 220, { alpha: a });
      leaf(ctx, 125, 465, 1, a);
      text(ctx, 'The plant shop', 165, 467, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
      tile(ctx, 'flagged', 230, 570, { fill: C.peach, color: C.ink, size: 32, alpha: a });
      tile(ctx, 'cancel', 470, 570, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: a, scale: pop(t, T.cancel - 0.2, 0.5) });
      strokeOn(ctx, [[400, 572], [540, 568]], prog(t, T.cancel + 0.5, 0.4), C.salmonDeep, 6, a);
      tile(ctx, 'check first', 760, 570, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: a, scale: pop(t, T.checks - 0.1, 0.5) });
      tickMark(ctx, 900, 570, prog(t, T.checks + 0.3, 0.5), 0.9, a);
      ctx.restore();
    }
    [['medical tests', T.medical, 60], ['spam filters', T.spam, 390], ['churn warnings', T.churn, 720]].forEach(([label, t0, x], ci) => {
      const kc = pop(t, t0 - 0.2, 0.6);
      if (kc <= 0.01) return;
      ctx.save(); ctx.translate(x + 150, 840); ctx.scale(kc, kc); ctx.translate(-x - 150, -840);
      card(ctx, x, 680, 300, 330, { alpha: a });
      tile(ctx, label, x + 150, 730, { fill: C.blue, color: C.ink, size: 28, alpha: a });
      for (let i = 0; i < 80; i++) {
        const c = i % 10, r = Math.floor(i / 10), tx = x + 33 + c * 26, ty = 790 + r * 26;
        const real = i === 34 + ci * 7, flag = [3, 17, 22, 45, 51, 66, 73].includes((i + ci * 9) % 80);
        ctx.save(); ctx.globalAlpha = a; roundRect(ctx, tx - 9, ty - 9, 18, 18, 4); ctx.fillStyle = real ? C.salmon : flag ? C.peach : C.tile; ctx.fill(); ctx.restore();
      }
      ctx.restore();
    });
    bigCard(ctx, 'How rare was it to begin with?', CX, 1100, { alpha: a, size: 40, scale: pop(t, T.ask - 0.3, 0.6), typed: prog(t, T.ask, T.begin - T.ask + 0.5, clamp), outline: C.lavender });
  }

  window.SCENE = {
    title: 'The base rate',
    takeaway: 'Before trusting an alarm, ask how rare the thing was to begin with.',
    section(t) {
      if (t < T.b2) return 'The base rate';
      if (t < T.b3) return '1,000 orders';
      if (t < T.b4) return 'False alarms';
      if (t < T.b5) return 'Count the flags';
      if (t < T.b6) return 'Base rate';
      return 'Everywhere';
    },
    sectionAlpha(t) {
      return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1);
    },
    keywords: { fraud: C.salmonDeep, scam: C.salmonDeep, scams: C.salmonDeep, honest: C.greenDeep, flagged: C.peachDeep, base: C.lavDeep, rate: C.lavDeep, rare: C.lavDeep, '9': C.tealDeep, alarms: C.peachDeep },
    draw(ctx, t) {
      hook(ctx, t);
      orders(ctx, t);
      flaggedRow(ctx, t);
      balance(ctx, t);
      everywhere(ctx, t);
    },
  };
})();
