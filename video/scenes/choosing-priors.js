// Choosing priors: Monty helps a theatre box office weigh a sold-out first night against past shows. Pastel Lab style.
// Script: video/scripts/choosing-priors.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    hit: at('hit'), monty: at("monty's", 4), decide: at('decide'),
    b2: beat(2), nine: at('9', 8.3), ten: at('10', 9), one: at('one', 11),
    b3: beat(3), past: at('past', 13), sixty: at('60', 14.3), prior3: at('prior', 17.3),
    b4: beat(4), light: at('light', 21.5), two: at('2', 22.6), pulls: at('pulls'), seventy: at('70', 25.8),
    b5: beat(5), heavy: at('heavy', 28.6), twenty: at('20', 29.9), barely: at('barely'), s61: at('61'),
    b6: beat(6), choose: at('choose', 35), scarce: at('scarce'), month: at('month', 41), agree: at('agree', 42.5),
  };
  const L = 200, R = 880, GY = 1060;
  const X = (p) => lerp(L, R, p / 100);

  function ticket(ctx, t, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(CX, 780); ctx.rotate(-0.08);
    ctx.fillStyle = C.peach; roundRect(ctx, -300, -150, 600, 300, 22); ctx.fill();
    ctx.fillStyle = C.surface; ctx.beginPath(); ctx.arc(-300, 0, 40, 0, 6.283); ctx.arc(300, 0, 40, 0, 6.283); ctx.fill();
    ctx.restore();
    text(ctx, 'ADMIT ONE', CX, 740, { font: F.monoBold(48), color: C.peachDeep, alpha });
    tile(ctx, 'SOLD OUT', CX, 830, { fill: C.salmonTint, color: C.salmonDeep, size: 54, alpha, scale: pop(t, 0.9, 0.5) });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    ticket(ctx, t, a * pop(t, 0.1, 0.5));
    text(ctx, 'a hit?', CX, 1060, { font: F.semi(64), color: C.ink, alpha: a * prog(t, T.hit - 0.4, 0.4) });
  }

  // The 0–100% gauge with pins for the prior, the data and the guess.
  function gauge(ctx, t, alpha, guess, gT) {
    strokeOn(ctx, [[L, GY], [R, GY]], 1, C.ink, 4, alpha);
    for (const p of [0, 50, 100]) text(ctx, `${p}%`, X(p), GY + 36, { font: F.mono(24), color: C.muted, alpha });
    const pin = (p, label, col, y, a) => { strokeOn(ctx, [[X(p), GY], [X(p), y + 26]], 1, col, 4, a); tile(ctx, label, X(p), y, { fill: C.surface, color: col, size: 30, alpha: a }); };
    pin(60, 'prior 60%', C.lavDeep, 900, alpha);
    pin(90, '1st night 90%', C.tealDeep, 820, alpha);
    if (guess != null) {
      const ga = alpha * prog(t, gT - 0.4, 0.4);
      const gx = lerp(60, guess, ease(prog(t, gT - 0.8, 1.0)));
      ctx.save(); ctx.globalAlpha = ga; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(X(gx), GY + 6); ctx.lineTo(X(gx) - 18, GY + 40); ctx.lineTo(X(gx) + 18, GY + 40); ctx.fill(); ctx.restore();
      text(ctx, `guess ≈ ${Math.round(gx)}%`, X(gx), GY + 80, { font: F.monoBold(36), color: C.ink, alpha: ga });
    }
  }

  // Night blocks: the prior's weight against one real night.
  function blocks(ctx, t, n, t0, alpha) {
    const size = n > 5 ? 34 : 60, gap = n > 5 ? 8 : 14, cols = n > 5 ? 10 : n;
    for (let i = 0; i < n; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      ctx.save(); ctx.globalAlpha = alpha * pop(t, t0 + i * 0.04, 0.4); ctx.fillStyle = C.lavender; roundRect(ctx, 150 + c * (size + gap), 570 + r * (size + gap), size, size, 8); ctx.fill(); ctx.restore();
    }
    text(ctx, `prior = ${n} nights`, 150, 690 + (n > 5 ? 0 : -30), { font: F.semi(30), color: C.lavDeep, align: 'left', alpha: alpha * prog(t, t0, 0.4) });
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = C.teal; roundRect(ctx, 820, 570, 60, 60, 8); ctx.fill(); ctx.restore();
    text(ctx, '1 night', 850, 660, { font: F.semi(30), color: C.tealDeep, alpha });
  }

  function office(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The box office', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.decide, T.seventy, T.s61, T.agree] });
    if (k < 0.9) return;
    // Beat 2: one night of seats.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      for (let i = 0; i < 10; i++) {
        const x = 200 + i * 75, filled = i < 9;
        ctx.save(); ctx.globalAlpha = b2 * pop(t, T.b2 + 0.2 + i * 0.06, 0.4); ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 3;
        roundRect(ctx, x - 30, 680, 60, 70, 12); ctx.fill(); ctx.stroke(); ctx.restore();
        if (filled) dot(ctx, x, 700, 18, C.tealDeep, b2 * pop(t, T.nine - 0.3 + i * 0.06, 0.4));
      }
      text(ctx, '9 in 10 seats sold', CX, 850, { font: F.semi(44), color: C.tealDeep, alpha: b2 * prog(t, T.ten, 0.4) });
      tile(ctx, 'just one night', CX, 980, { fill: C.peach, color: C.ink, size: 38, alpha: b2, scale: pop(t, T.one - 0.2, 0.5) });
    }
    // Beat 3: past shows.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      const fills = [55, 64, 58, 68, 52, 62, 61];
      const base = 1040, h = 4.2;
      fills.forEach((f, i) => {
        const x = 230 + i * 100, k2 = ease(prog(t, T.past + i * 0.12, 0.6));
        ctx.save(); ctx.globalAlpha = b3; ctx.fillStyle = C.blue; roundRect(ctx, x - 32, base - f * h * k2, 64, f * h * k2, 8); ctx.fill(); ctx.restore();
      });
      ctx.save(); ctx.setLineDash([12, 10]); strokeOn(ctx, [[180, base - 60 * h], [900, base - 60 * h]], prog(t, T.sixty - 0.3, 0.6), C.lavDeep, 4, b3); ctx.restore();
      text(ctx, '60%', 920, base - 60 * h, { font: F.monoBold(32), color: C.lavDeep, align: 'left', alpha: b3 * prog(t, T.sixty, 0.4) });
      text(ctx, 'past shows', CX, 560, { font: F.semi(34), color: C.muted, alpha: b3 * prog(t, T.past, 0.4) });
      tile(ctx, 'prior ≈ 60%', CX, 1110, { fill: C.lavender, color: C.ink, size: 40, alpha: b3, scale: pop(t, T.prior3 - 0.2, 0.5) });
    }
    // Beats 4–5: weak then strong prior.
    const g = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (g > 0) {
      const weak = t < T.b5;
      const ba = g * (weak ? fadeOut(t, T.b5 - 0.3, 0.3) : prog(t, T.b5, 0.3));
      blocks(ctx, t, weak ? 2 : 20, weak ? T.two - 0.3 : T.twenty - 0.6, ba);
      text(ctx, weak ? 'light weight' : 'heavy weight', CX, 760, { font: F.semi(40), color: C.ink, alpha: ba * prog(t, weak ? T.light - 0.3 : T.heavy - 0.3, 0.4) });
      gauge(ctx, t, g, weak ? 70 : 61, weak ? T.seventy - 0.5 : T.s61 - 0.6);
    }
    // Beat 6: both guesses agree as nights pile up.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const PL = 200, PR = 880, PB = 1080, PT = 700, yv = (p) => lerp(PB, PT, (p - 50) / 50);
      strokeOn(ctx, [[PL, PT], [PL, PB], [PR, PB]], prog(t, T.b6 + 0.2, 0.5), C.ink, 4, b6);
      for (const p of [60, 80, 100]) text(ctx, `${p}%`, PL - 16, yv(p), { font: F.mono(22), color: C.muted, align: 'right', alpha: b6 });
      text(ctx, 'nights →', PR, PB + 34, { font: F.semi(26), color: C.muted, align: 'right', alpha: b6 });
      const est = (w, n) => (w * 60 + 90 + 80 * (n - 1)) / (w + n);
      const line = (w) => Array.from({ length: 60 }, (_, i) => [lerp(PL, PR, i / 59), yv(est(w, i + 1))]);
      const k6 = prog(t, T.month - 0.5, 1.6, (x) => Math.min(1, Math.max(0, x)));
      strokeOn(ctx, line(2), Math.max(0.02, k6), C.tealDeep, 5, b6);
      strokeOn(ctx, line(20), Math.max(0.02, k6), C.lavDeep, 5, b6);
      text(ctx, 'light prior', PR, yv(86), { font: F.semi(26), color: C.tealDeep, align: 'right', alpha: b6 });
      text(ctx, 'heavy prior', PR, yv(68), { font: F.semi(26), color: C.lavDeep, align: 'right', alpha: b6 });
      text(ctx, 'match what you really know', CX, 580, { font: F.semi(38), color: C.ink, alpha: b6 * prog(t, T.choose, 0.4) });
      tile(ctx, 'matters most when data is scarce', CX, 650, { fill: C.peach, color: C.ink, size: 32, alpha: b6, scale: pop(t, T.scarce - 0.6, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Choosing priors',
    takeaway: 'A prior is what you know before the data. It matters most when data is scarce.',
    section(t) {
      if (t < T.b2) return 'Choosing priors';
      if (t < T.b3) return 'One night';
      if (t < T.b4) return 'Past shows';
      if (t < T.b5) return 'A weak prior';
      if (t < T.b6) return 'A strong prior';
      return 'Choosing';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { prior: C.lavDeep, light: C.tealDeep, heavy: C.lavDeep, '60': C.lavDeep, '70': C.ink, '61': C.ink, scarce: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); office(ctx, t); },
  };
})();
