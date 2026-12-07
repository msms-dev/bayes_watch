// Sequential updating: Monty helps a window cleaner update the chance of rain as forecasts arrive. Pastel Lab style.
// Script: video/scripts/sequential-updating.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, tick } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    friday0: at('friday?'), monty: at("monty's", 2), forecasts: at('forecasts'),
    b2: beat(2), p30: at('30'), starting: at('starting'),
    b3: beat(3), showers: at('showers.'), p50: at('50'),
    b4: beat(4), dry1: at('dry.', 20.8), p35: at('35'), nudges: at('nudges'),
    b5: beat(5), dry2: at('dry', 30), p20: at('20', 31.9), books: at('books'),
    b6: beat(6), dayby: at('day', 35.6), once: at('once'), same: at('same'), streams: at('streams'),
  };
  const days = [['Mon', '—', 0.3, () => T.p30], ['Tue', 'showers', 0.5, () => T.p50], ['Wed', 'dry', 0.35, () => T.p35], ['Thu', 'dry', 0.2, () => T.p20]];
  const pAt = (t) => {
    let p = 0.3;
    for (let i = 1; i < days.length; i++) { const t0 = days[i][3](); const f = ease(prog(t, t0 - 0.6, 0.9)); p = lerp(p, days[i][2], f); }
    return p;
  };

  function gauge(ctx, p, alpha) {
    const cx = CX, cy = 1010, r = 190;
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round';
    ctx.lineWidth = 34; ctx.strokeStyle = C.tile; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = C.blue; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI + p * Math.PI); ctx.stroke();
    const an = Math.PI + p * Math.PI;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * (r - 40), cy + Math.sin(an) * (r - 40)); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 6.283); ctx.fill(); ctx.restore();
    text(ctx, `${Math.round(p * 100)}%`, cx + r + 70, cy - 40, { font: F.monoBold(56), color: C.blueDeep, alpha });
    text(ctx, 'chance of rain on Friday', cx, cy + 50, { font: F.semi(28), color: C.muted, alpha });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].forEach((d, i) => {
      const x = 220 + i * 160, kk = pop(t, 0.1 + i * 0.1, 0.4);
      ctx.save(); ctx.globalAlpha = a * kk; ctx.fillStyle = C.surface; ctx.strokeStyle = i === 4 ? C.salmonDeep : C.border; ctx.lineWidth = i === 4 ? 6 : 3; roundRect(ctx, x - 65, 660, 130, 150, 16); ctx.fill(); ctx.stroke(); ctx.restore();
      text(ctx, d, x, 735, { font: F.semi(34), color: i === 4 ? C.salmonDeep : C.ink, alpha: a * kk });
    });
    text(ctx, 'book Friday?', CX, 940, { font: F.semi(60), color: C.ink, alpha: a * prog(t, T.friday0 - 0.6, 0.4) });
  }

  function cleaner(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The window cleaner', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.forecasts, T.p50, T.books] });
    if (k < 0.9) return;
    const g = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (g > 0) {
      days.forEach(([d, f, p, t0f], i) => {
        const t0 = t0f(), x = 225 + i * 210, kk = pop(t, t0 - 1.2, 0.5);
        ctx.save(); ctx.globalAlpha = g * kk; ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 3; roundRect(ctx, x - 90, 560, 180, 160, 16); ctx.fill(); ctx.stroke(); ctx.restore();
        text(ctx, d, x, 595, { font: F.semi(30), color: C.ink, alpha: g * kk });
        text(ctx, f, x, 640, { font: F.semi(26), color: f === 'dry' ? C.peachDeep : f === 'showers' ? C.blueDeep : C.muted, alpha: g * kk });
        text(ctx, `${Math.round(p * 100)}%`, x, 690, { font: F.monoBold(34), color: C.blueDeep, alpha: g * prog(t, t0 - 0.2, 0.4) });
      });
      gauge(ctx, pAt(t), g);
      if (t > T.books - 0.3) tile(ctx, 'book Friday ✓', CX, 1115, { fill: C.teal, color: C.ink, size: 32, alpha: g, scale: pop(t, T.books - 0.3, 0.5) });
    }
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'day by day', 200, 640, { font: F.semi(34), color: C.ink, align: 'left', alpha: b6 * prog(t, T.dayby - 0.3, 0.4) });
      text(ctx, '30% → 50% → 35% → 20%', 200, 700, { font: F.monoBold(38), color: C.blueDeep, align: 'left', alpha: b6 * prog(t, T.dayby, 0.4) });
      text(ctx, 'all at once', 200, 830, { font: F.semi(34), color: C.ink, align: 'left', alpha: b6 * prog(t, T.once - 0.3, 0.4) });
      text(ctx, '30% ──────────→ 20%', 200, 890, { font: F.monoBold(38), color: C.blueDeep, align: 'left', alpha: b6 * prog(t, T.once, 0.4) });
      tile(ctx, 'same place', CX, 1030, { fill: C.teal, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.same - 0.2, 0.5) });
      text(ctx, 'models learn as data streams in', CX, 1110, { font: F.semi(30), color: C.muted, alpha: b6 * prog(t, T.streams - 0.8, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Sequential updating',
    takeaway: 'Update a little with each new clue. Yesterday’s answer is today’s starting point.',
    section(t) {
      if (t < T.b2) return 'Sequential updating';
      if (t < T.b3) return 'Monday';
      if (t < T.b4) return 'Tuesday';
      if (t < T.b5) return 'Wednesday';
      if (t < T.b6) return 'Thursday';
      return 'Same answer';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { showers: C.blueDeep, dry: C.peachDeep, nudges: C.lavDeep, belief: C.lavDeep, same: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); cleaner(ctx, t); },
  };
})();
