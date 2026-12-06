// Data leakage: Monty helps a car repair garage predict no-shows. Pastel Lab style.
// Script: video/scripts/data-leakage.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, back, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    brilliant: at('brilliant,'), fail: at('fail'), monty: at("monty's"), predict: at('predict'), booking: at('booking.'),
    b2: beat(2), trains: at('trains'), p99: at('99%'), perfect: at('perfect.'), suspiciously: at('suspiciously'),
    b3: beat(3), column: at('column'), cancellation: at('cancellation'), problem: at('problem.'), fee2: at('fee', 25), after: at('after'), up: at('up.', 27),
    b4: beat(4), peeking: at('peeking'), leaks: at('leaks'), future: at('future,'), never: at('never'), leakage: at('leakage.'),
    b5: beat(5), newB: at('new', 40), yet: at('yet.'), nothing: at('nothing'), collapses: at('collapses'), p60: at('60%.'),
    b6: beat(6), fix: at('fix'), moment: at('moment'), bookingT: at('booking', 53.5), past: at('past'), reminder: at('reminder'), retrains: at('retrains'), p78: at('78%.'), real: at('real.', 61),
  };
  function dial(ctx, x, y, R, v, a, label = true) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineWidth = R * 0.16; ctx.strokeStyle = C.tile; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 2 * Math.PI); ctx.stroke();
    const ang = Math.PI + v * Math.PI, col = v > 0.9 ? C.salmon : v > 0.7 ? C.teal : C.peach, deep = v > 0.9 ? C.salmonDeep : v > 0.7 ? C.tealDeep : C.peachDeep;
    ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, ang); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = R * 0.05; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * R * 0.78, y + Math.sin(ang) * R * 0.78); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, R * 0.07, 0, 6.28); ctx.fill(); ctx.restore();
    if (label) text(ctx, `${Math.round(v * 100)}%`, x, y + R * 0.38, { font: F.monoBold(R * 0.36), color: deep, alpha: a });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Data leakage', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    let v = 0.3; v = lerp(v, 0.99, back(prog(t, T.brilliant - 0.3, 0.7, clamp))); v = lerp(v, 0.6, back(prog(t, T.fail, 0.8, clamp)));
    dial(ctx, CX, 950, 260, v, a * pop(t, 0.2, 0.5));
    tile(ctx, 'in testing', 300, 650, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: a, scale: pop(t, T.brilliant - 0.1, 0.5) });
    tile(ctx, 'real life', 780, 650, { fill: C.peach, color: C.ink, size: 34, alpha: a, scale: pop(t, T.fail + 0.2, 0.5) });
  }

  const COLS = ['booking time', 'past no-shows', 'reminder sent', 'fee charged'];
  const rows = [['9:00', '0', 'yes', '—', 0], ['11:30', '2', 'no', '£40', 1], ['14:00', '0', 'yes', '—', 0], ['8:30', '1', 'no', '£40', 1], ['16:00', '0', 'yes', '—', 0]];
  function table(ctx, t, y0, a, { t0, empty = false, keep = null, strike = 0, hi = [] } = {}) {
    const xs = [210, 410, 610, 840];
    COLS.forEach((c, j) => {
      const fade = keep && !keep.includes(j) ? 0.3 : 1;
      tile(ctx, c, xs[j], y0, { fill: hi.includes(j) ? C.teal : j === 3 ? C.salmonTint : C.blue, color: j === 3 ? C.salmonDeep : C.ink, size: 24, alpha: a * fade * prog(t, t0, 0.3) });
      rows.forEach((r, i) => {
        const v = empty && j === 3 ? '?' : r[j];
        text(ctx, v, xs[j], y0 + 50 + i * 40, { font: F.mono(26), color: j === 3 && r[4] && !empty ? C.salmonDeep : C.inkSoft, alpha: a * fade * prog(t, t0 + 0.2 + i * 0.08, 0.3) });
      });
    });
    if (strike > 0) strokeOn(ctx, [[760, y0 - 30], [920, y0 + 240]], strike, C.salmonDeep, 6, a);
  }

  function garage(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The car repair garage', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.suspiciously, T.leakage, T.p78] });
    if (k < 0.9) return;
    // Intro: bookings, some no-shows.
    const ia = a * fadeOut(t, T.b2 - 0.3, 0.4);
    if (ia > 0) for (let i = 0; i < 12; i++) {
      const x = 230 + (i % 4) * 210, y = 640 + Math.floor(i / 4) * 150, ns = [2, 5, 11].includes(i);
      tile(ctx, `booking ${i + 1}`, x, y, { fill: ns && t > T.predict + 1 ? C.salmonTint : C.surface, color: ns && t > T.predict + 1 ? C.salmonDeep : C.ink, size: 26, alpha: ia, scale: pop(t, T.predict - 0.4 + i * 0.05, 0.4) });
      if (ns) cross(ctx, x + 95, y - 25, prog(t, T.predict + 1.1, 0.4), 0.6, ia);
    }
    // Beat 2: table, train, 99%.
    const b2 = a * Math.min(prog(t, T.b2, 0.4), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      text(ctx, "last year's bookings", 110, 540, { font: F.semi(28), color: C.muted, align: 'left', alpha: b2 });
      table(ctx, t, 600, b2, { t0: T.b2 });
      let v = 0.5; v = lerp(v, 0.99, back(prog(t, T.p99 - 0.4, 0.9, clamp)));
      dial(ctx, CX, 1080, 160, v, b2 * prog(t, T.trains, 0.4));
      const kw = pop(t, T.suspiciously - 0.1, 0.5);
      if (kw > 0.01) { ctx.save(); ctx.translate(850, 960); ctx.rotate(Math.sin((t - T.suspiciously) * 9) * 0.08); tile(ctx, 'suspicious?', 0, 0, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: b2, scale: kw }); ctx.restore(); }
    }
    // Beat 3: importance bars + timeline.
    const b3 = a * Math.min(prog(t, T.b3, 0.4), fadeOut(t, T.b5 - 0.2, 0.4));
    const tlY = lerp(1000, 860, ease(prog(t, T.b4 - 0.2, 0.8)));
    if (b3 > 0) {
      const ba = b3 * fadeOut(t, T.b4 - 0.3, 0.4);
      text(ctx, 'what the model relies on', 110, 540, { font: F.semi(28), color: C.muted, align: 'left', alpha: ba });
      [[0.08, 0], [0.12, 1], [0.06, 2], [0.95, 3]].forEach(([v, j], i) => {
        const y = 600 + i * 56, f = ease(prog(t, T.column - 0.2 + i * 0.1, 1.0)) * (j === 3 ? ease(prog(t, T.cancellation - 0.3, 1.0)) : 1);
        text(ctx, COLS[j], 400, y, { font: F.semi(26), color: j === 3 ? C.salmonDeep : C.inkSoft, align: 'right', alpha: ba });
        ctx.save(); ctx.globalAlpha = ba; ctx.fillStyle = j === 3 ? C.salmon : C.blue; roundRect(ctx, 420, y - 14, Math.max(10, 540 * v * f), 28, 14); ctx.fill(); ctx.restore();
      });
      // Timeline.
      const ev = [[200, 'booking', T.fee2 - 1.2], [420, 'appointment', T.fee2 - 0.8], [640, 'no-show', T.after], [860, 'fee charged', T.up]];
      strokeOn(ctx, [[160, tlY], [920, tlY]], prog(t, T.fee2 - 1.4, 0.8), C.muted, 4, b3);
      ev.forEach(([x, s, t0], i) => {
        const k2 = pop(t, t0 - 0.1, 0.4);
        E.dot(ctx, x, tlY, 14 * k2, i === 3 ? C.salmonDeep : i === 2 ? C.peachDeep : C.blueDeep, b3);
        text(ctx, s, x, tlY + 48, { font: F.semi(28), color: i === 3 ? C.salmonDeep : C.ink, alpha: b3 * prog(t, t0, 0.3) });
      });
      tile(ctx, 'the problem', CX, tlY + 130, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: b3 * fadeOut(t, T.b4 - 0.2, 0.3), scale: pop(t, T.problem - 0.2, 0.5) });
    }
    // Beat 4: the leak.
    const b4 = a * Math.min(prog(t, T.b4, 0.4), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      tile(ctx, 'peeking at the answer', CX, 580, { fill: C.lavender, color: C.ink, size: 34, alpha: b4, scale: pop(t, T.peeking - 0.1, 0.5) });
      // "Now" marker at booking.
      strokeOn(ctx, [[200, tlY - 90], [200, tlY + 20]], prog(t, T.leaks - 0.6, 0.4), C.tealDeep, 5, b4);
      tile(ctx, 'now', 200, tlY - 115, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: b4, scale: pop(t, T.leaks - 0.5, 0.4) });
      const kf = prog(t, T.future - 0.3, 0.5);
      if (kf > 0) { ctx.save(); ctx.globalAlpha = b4 * kf * 0.25; ctx.fillStyle = C.salmonTint; roundRect(ctx, 260, tlY - 70, 720, 170, 20); ctx.fill(); ctx.restore(); text(ctx, 'the future', 620, tlY - 90, { font: F.semi(28), color: C.salmonDeep, alpha: b4 * kf }); }
      // Leak arrow from fee back to now.
      const kl = prog(t, T.leaks - 0.1, 0.9);
      if (kl > 0) { ctx.save(); ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 40; strokeOn(ctx, [[860, tlY - 20], [700, tlY - 60], [400, tlY - 60], [230, tlY - 20]], kl, C.salmonDeep, 5, b4); ctx.restore(); }
      tile(ctx, 'data leakage', CX, 1080, { fill: C.salmon, color: C.ink, size: 44, alpha: b4, scale: pop(t, T.leakage - 0.5, 0.5) });
    }
    // Beat 5: real life.
    const b5 = a * Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      text(ctx, 'new bookings', 110, 540, { font: F.semi(28), color: C.muted, align: 'left', alpha: b5 });
      table(ctx, t, 600, b5, { t0: T.b5, empty: t > T.yet - 1.2 });
      let v = 0.99; v = lerp(v, 0.6, back(prog(t, T.collapses - 0.2, 1.0, clamp)));
      dial(ctx, CX, 1080, 160, v, b5);
      tile(ctx, 'nothing to go on', 850, 960, { fill: C.peach, color: C.ink, size: 28, alpha: b5, scale: pop(t, T.nothing - 0.1, 0.5) });
    }
    // Beat 6: the fix.
    const b6 = a * prog(t, T.b6, 0.4);
    if (b6 > 0) {
      text(ctx, 'only what you\'d know at booking time', 110, 540, { font: F.semi(28), color: C.tealDeep, align: 'left', alpha: b6 * prog(t, T.moment - 0.4, 0.4) });
      const keep = [];
      if (t > T.bookingT - 0.2) keep.push(0); if (t > T.past - 0.2) keep.push(1); if (t > T.reminder - 0.2) keep.push(2);
      table(ctx, t, 600, b6, { t0: T.b6, keep: [0, 1, 2], hi: keep, strike: prog(t, T.fix + 0.4, 0.5) });
      let v = 0.6; v = lerp(v, 0.78, back(prog(t, T.p78 - 0.4, 0.9, clamp)));
      dial(ctx, CX, 1080, 160, v, b6 * prog(t, T.retrains - 0.3, 0.4));
      tile(ctx, 'lower, but real', 850, 960, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: b6, scale: pop(t, T.real - 0.6, 0.5) });
      tick(ctx, 250, 1030, prog(t, T.real - 0.3, 0.5), 1.4, b6);
    }
  }

  window.SCENE = {
    title: 'Data leakage',
    takeaway: "Only train on what you'd actually know at the moment you predict.",
    section(t) {
      if (t < T.b2) return 'Data leakage';
      if (t < T.b3) return 'Too good';
      if (t < T.b4) return 'The clue';
      if (t < T.b5) return 'The leak';
      if (t < T.b6) return 'Real life';
      return 'The fix';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { leakage: C.salmonDeep, leaks: C.salmonDeep, future: C.salmonDeep, fee: C.salmonDeep, cancellation: C.salmonDeep, charged: C.salmonDeep, perfect: C.salmonDeep, suspiciously: C.salmonDeep, peeking: C.lavDeep, real: C.tealDeep, moment: C.tealDeep, '99': C.salmonDeep, '60': C.peachDeep, '78': C.tealDeep },
    draw(ctx, t) { hook(ctx, t); garage(ctx, t); },
  };
})();
