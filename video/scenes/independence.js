// Independence: Monty helps a car garage see when it's safe to multiply chances. Pastel Lab style.
// Script: video/scripts/independence.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, arrow, equation, cross } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    likely: at('likely?'), monty: at("monty's", 2), check0: at('check.', 3.5),
    b2: beat(2), brakes: at('brakes.', 7), battery: at('battery.', 9), unrelated: at('unrelated,'), p10: at('10', 13), times: at('times', 13.5), p2: at('2', 15.2),
    b3: beat(3), indep: at('independence.'), knowing: at('knowing'), nothing: at('nothing'),
    b4: beat(4), records: at('records.'), among: at('among'), p40: at('40', 26.2), not10: at('not', 28.2),
    b5: beat(5), old: at('old'), age: at('age'), wrong: at('wrong'),
    b6: beat(6), multiply6: at('multiply.', 38.5), models: at('models'), assumption: at('assumption.'),
  };

  function car(ctx, x, y, s, alpha, lights) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.blue; roundRect(ctx, -160, -40, 320, 90, 30); ctx.fill(); roundRect(ctx, -90, -100, 180, 80, 26); ctx.fill();
    ctx.fillStyle = C.ink; for (const dx of [-95, 95]) { ctx.beginPath(); ctx.arc(dx, 55, 34, 0, 6.283); ctx.fill(); }
    ctx.restore();
    lights.forEach(([dx, on], i) => dot(ctx, x + dx, y - 160, 22, on ? C.salmonDeep : C.tile, alpha));
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    car(ctx, CX, 820, 1.2, a * pop(t, 0.1, 0.6), [[-60, t > 0.6], [60, t > 1.1]]);
    text(ctx, 'one fault → another?', CX, 520, { font: F.semi(60), color: C.ink, alpha: a * prog(t, 0.2, 0.4) });
  }

  function garage(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The car garage', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.check0, T.p2, T.wrong] });
    if (k < 0.9) return;
    // Beat 2: multiply?
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      tile(ctx, 'worn brakes 10%', 310, 640, { fill: C.peach, color: C.ink, size: 40, alpha: b2, scale: pop(t, T.brakes - 0.4, 0.5) });
      tile(ctx, 'flat battery 20%', 770, 640, { fill: C.blue, color: C.ink, size: 40, alpha: b2, scale: pop(t, T.battery - 0.4, 0.5) });
      text(ctx, 'if unrelated…', CX, 780, { font: F.semi(36), color: C.muted, alpha: b2 * prog(t, T.unrelated - 0.2, 0.4) });
      if (t > T.p10 - 0.3) { ctx.save(); ctx.globalAlpha = b2; equation(ctx, [{ s: '10%', color: C.peachDeep, t: T.p10 }, { s: '×', color: C.muted, t: T.times }, { s: '20%', color: C.blueDeep, t: T.times + 0.4 }, { s: '=', color: C.muted, t: T.p2 - 0.2 }, { s: '2%', color: C.ink, t: T.p2 }], t, 930, { size: 80 }); ctx.restore(); }
      text(ctx, 'both faults', CX, 1040, { font: F.semi(32), color: C.ink, alpha: b2 * prog(t, T.p2, 0.4) });
    }
    // Beat 3: independent.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      tile(ctx, 'battery', 300, 720, { fill: C.blue, color: C.ink, size: 44, alpha: b3, scale: pop(t, T.b3 + 0.1, 0.5) });
      tile(ctx, 'brakes', 780, 720, { fill: C.peach, color: C.ink, size: 44, alpha: b3, scale: pop(t, T.b3 + 0.3, 0.5) });
      ctx.save(); ctx.setLineDash([14, 12]); strokeOn(ctx, [[420, 720], [660, 720]], prog(t, T.indep - 0.2, 0.5), C.muted, 5, b3); ctx.restore();
      cross(ctx, CX, 720, prog(t, T.knowing, 0.4), 1, b3);
      text(ctx, 'independent', CX, 590, { font: F.semi(56), color: C.tealDeep, alpha: b3 * pop(t, T.indep - 0.3, 0.5) });
      text(ctx, 'knowing one tells you nothing', CX, 900, { font: F.semi(36), color: C.ink, alpha: b3 * prog(t, T.knowing, 0.4) });
      text(ctx, 'about the other', CX, 950, { font: F.semi(36), color: C.ink, alpha: b3 * prog(t, T.nothing, 0.4) });
    }
    // Beat 4: the records.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, '100 cars with a flat battery', CX, 580, { font: F.semi(34), color: C.blueDeep, alpha: b4 * prog(t, T.among - 0.2, 0.4) });
      for (let i = 0; i < 100; i++) {
        const x = 290 + (i % 10) * 56, y = 650 + Math.floor(i / 10) * 40;
        const bad = (i * 37) % 100 < 40 && t > T.p40 - 0.3;
        dot(ctx, x, y, 14, bad ? C.salmonDeep : C.blue, b4 * pop(t, T.among + i * 0.008, 0.3));
      }
      text(ctx, '40 also have worn brakes', CX, 1080, { font: F.monoBold(40), color: C.salmonDeep, alpha: b4 * prog(t, T.p40, 0.4) });
      text(ctx, 'not the 10 you’d expect', CX, 1130, { font: F.semi(30), color: C.muted, alpha: b4 * prog(t, T.not10 - 0.2, 0.4) });
    }
    // Beat 5: the hidden link.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, 'old, unserviced car', CX, 620, { fill: C.lavender, color: C.ink, size: 40, alpha: b5, scale: pop(t, T.old - 0.3, 0.5) });
      arrow(ctx, 470, 670, 320, 820, C.lavDeep, { k: prog(t, T.old + 0.3, 0.5), width: 5, head: 18, alpha: b5 });
      arrow(ctx, 610, 670, 760, 820, C.lavDeep, { k: prog(t, T.old + 0.5, 0.5), width: 5, head: 18, alpha: b5 });
      tile(ctx, 'worn brakes', 300, 870, { fill: C.peach, color: C.ink, size: 38, alpha: b5, scale: pop(t, T.old + 0.6, 0.5) });
      tile(ctx, 'flat battery', 780, 870, { fill: C.blue, color: C.ink, size: 38, alpha: b5, scale: pop(t, T.old + 0.8, 0.5) });
      text(ctx, 'a shared cause links them', CX, 1010, { font: F.semi(36), color: C.lavDeep, alpha: b5 * prog(t, T.age, 0.4) });
      text(ctx, '10% × 20% was wrong', CX, 1080, { font: F.monoBold(36), color: C.salmonDeep, alpha: b5 * prog(t, T.wrong - 0.4, 0.4) });
    }
    // Beat 6: check first.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'multiply only if independent', CX, 660, { fill: C.teal, color: C.ink, size: 44, alpha: b6, scale: pop(t, T.multiply6 - 0.4, 0.5) });
      text(ctx, 'check the data first', CX, 780, { font: F.semi(38), color: C.ink, alpha: b6 * prog(t, T.multiply6, 0.4) });
      text(ctx, 'many models assume it', CX, 920, { font: F.semi(36), color: C.muted, alpha: b6 * prog(t, T.models - 0.2, 0.4) });
      tile(ctx, 'e.g. naive Bayes', CX, 1000, { fill: C.lavender, color: C.ink, size: 32, alpha: b6, scale: pop(t, T.assumption - 0.6, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Independence',
    takeaway: 'Only multiply chances when knowing one tells you nothing about the other.',
    section(t) {
      if (t < T.b2) return 'Independence';
      if (t < T.b3) return 'Multiply?';
      if (t < T.b4) return 'Independent';
      if (t < T.b5) return 'Check the records';
      if (t < T.b6) return 'The hidden link';
      return 'Check first';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { independence: C.tealDeep, independent: C.tealDeep, unrelated: C.tealDeep, times: C.ink, age: C.lavDeep, wrong: C.salmonDeep, '40': C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); garage(ctx, t); },
  };
})();
