// Bayes' theorem: Monty helps a dental practice read a shadow on an X-ray. Pastel Lab style.
// Script: video/scripts/bayes-theorem.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    cavity0: at('cavity?'), monty: at("monty's", 4), out: at('out.', 6),
    b2: beat(2), p90: at('90'), healthy: at('healthy', 12), p10: at('10', 13.2),
    b3: beat(3), p5: at('5', 16.2), cavity3: at('cavity.', 18.5),
    b4: beat(4), picture: at('picture'), n50: at('50', 22.5), n45: at('45', 24), n950: at('950'), n95: at('95', 28.5),
    b5: beat(5), n140: at('140'), only45: at('45', 33.8), p32: at('32'), bayes5: at("bayes'", 37.8), flips: at('flips'), given2: at('given', 42.8),
    b6: beat(6), second: at('second'), spam: at('spam'), medical: at('medical'), machine: at('machine'),
  };

  function tooth(ctx, x, y, s, shadow, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.surface; ctx.strokeStyle = C.ink; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(-70, 40, -40, 80); ctx.lineTo(-20, 20); ctx.lineTo(20, 20); ctx.lineTo(40, 80); ctx.quadraticCurveTo(70, 40, 60, -60); ctx.quadraticCurveTo(0, -95, -60, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (shadow) { ctx.fillStyle = 'rgba(40,40,40,0.55)'; ctx.beginPath(); ctx.ellipse(12, -30, 18, 14, 0, 0, 6.283); ctx.fill(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a * prog(t, 0, 0.4); ctx.fillStyle = C.ink; roundRect(ctx, 340, 580, 400, 380, 24); ctx.fill(); ctx.restore();
    tooth(ctx, CX, 780, 1.6, t > 0.8, a * pop(t, 0.2, 0.5));
    text(ctx, 'cavity?', CX, 1060, { font: F.semi(60), color: C.salmonDeep, alpha: a * prog(t, T.cavity0 - 0.5, 0.4) });
  }

  function node(ctx, x, y, label, sub, fill, deep, alpha, glow, w = 200) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; roundRect(ctx, x - w / 2, y - 48, w, 96, 16); ctx.fill();
    if (glow) { ctx.strokeStyle = deep; ctx.lineWidth = 6; roundRect(ctx, x - w / 2, y - 48, w, 96, 16); ctx.stroke(); }
    ctx.restore();
    text(ctx, label, x, y - 12, { font: F.monoBold(40), color: deep, alpha });
    text(ctx, sub, x, y + 26, { font: F.semi(22), color: C.ink, alpha });
  }

  function practice(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The dental practice', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.p32, T.machine] });
    if (k < 0.9) return;
    // Beats 2–3: how the test behaves, and how common cavities are.
    const b23 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b23 > 0) {
      tooth(ctx, 260, 680, 0.8, true, b23 * pop(t, T.b2 + 0.3, 0.5));
      text(ctx, 'cavity → shadow 90%', 360, 680, { font: F.monoBold(40), color: C.salmonDeep, align: 'left', alpha: b23 * prog(t, T.p90 - 0.3, 0.4) });
      tooth(ctx, 260, 860, 0.8, true, b23 * pop(t, T.healthy - 0.3, 0.5));
      text(ctx, 'healthy → shadow 10%', 360, 860, { font: F.monoBold(40), color: C.tealDeep, align: 'left', alpha: b23 * prog(t, T.p10 - 0.3, 0.4) });
      if (t > T.b3) {
        const w = 680, f = ease(prog(t, T.p5 - 0.3, 0.6));
        ctx.save(); ctx.globalAlpha = b23; ctx.fillStyle = C.teal; roundRect(ctx, 200, 1000, w, 70, 12); ctx.fill(); ctx.fillStyle = C.salmonDeep; roundRect(ctx, 200, 1000, w * 0.05 * f + 1, 70, 12); ctx.fill(); ctx.restore();
        text(ctx, 'only 5% of teeth have a cavity', CX, 1120, { font: F.semi(32), color: C.ink, alpha: b23 * prog(t, T.p5, 0.4) });
      }
    }
    // Beats 4–5: 1,000 teeth as a tree.
    const tr = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (tr > 0) {
      const glow = t > T.n140 - 0.3;
      node(ctx, CX, 590, '1,000', 'teeth', C.bg, C.ink, tr * pop(t, T.picture, 0.5), false);
      strokeOn(ctx, [[CX - 60, 640], [330, 710]], prog(t, T.n50 - 0.3, 0.4), C.salmonDeep, 4, tr);
      strokeOn(ctx, [[CX + 60, 640], [750, 710]], prog(t, T.n950 - 0.3, 0.4), C.tealDeep, 4, tr);
      node(ctx, 330, 760, '50', 'cavity', C.salmonTint, C.salmonDeep, tr * pop(t, T.n50 - 0.2, 0.5), false);
      node(ctx, 750, 760, '950', 'healthy', C.teal, C.tealDeep, tr * pop(t, T.n950 - 0.2, 0.5), false);
      strokeOn(ctx, [[300, 810], [230, 880]], prog(t, T.n45 - 0.3, 0.4), C.salmonDeep, 4, tr);
      strokeOn(ctx, [[720, 810], [650, 880]], prog(t, T.n95 - 0.3, 0.4), C.tealDeep, 4, tr);
      node(ctx, 230, 930, '45', 'shadow', C.peach, C.peachDeep, tr * pop(t, T.n45 - 0.2, 0.5), glow, 170);
      node(ctx, 650, 930, '95', 'shadow', C.peach, C.peachDeep, tr * pop(t, T.n95 - 0.2, 0.5), glow, 170);
      node(ctx, 430, 930, '5', 'no shadow', C.bg, C.muted, tr * pop(t, T.n45 + 0.3, 0.5) * (glow ? 0.35 : 1), false, 170);
      node(ctx, 855, 930, '855', 'no shadow', C.bg, C.muted, tr * pop(t, T.n95 + 0.3, 0.5) * (glow ? 0.35 : 1), false, 170);
      if (t > T.b5) {
        const sw = fadeOut(t, T.bayes5 - 0.2, 0.3);
        text(ctx, '45 of 140 shadows ≈ 32%', CX, 1090, { font: F.monoBold(44), color: C.salmonDeep, alpha: tr * prog(t, T.only45 - 0.3, 0.4) * sw });
        text(ctx, 'P(shadow | cavity) = 0.9', CX, 1060, { font: F.mono(36), color: C.muted, alpha: tr * prog(t, T.flips - 0.2, 0.4) });
        text(ctx, 'flips to  P(cavity | shadow) ≈ 0.32', CX, 1115, { font: F.monoBold(36), color: C.salmonDeep, alpha: tr * prog(t, T.given2 - 0.6, 0.4) });
      }
    }
    // Beat 6: what it means.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'a shadow → a second look', CX, 620, { fill: C.peach, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.second - 0.2, 0.5) });
      text(ctx, 'evidence → updated belief', CX, 750, { font: F.semi(40), color: C.lavDeep, alpha: b6 * prog(t, T.spam - 3, 0.4) });
      [['spam filters', C.blue, T.spam], ['medical tests', C.teal, T.medical], ['machine learning', C.lavender, T.machine]].forEach(([s, fill, t0], i) => tile(ctx, s, CX, 870 + i * 100, { fill, color: C.ink, size: 36, alpha: b6, scale: pop(t, t0 - 0.2, 0.5) }));
    }
  }

  window.SCENE = {
    title: "Bayes' theorem",
    takeaway: 'Bayes’ theorem flips "evidence given cause" into "cause given evidence".',
    section(t) {
      if (t < T.b2) return "Bayes' theorem";
      if (t < T.b3) return 'The test';
      if (t < T.b4) return 'How common';
      if (t < T.b5) return '1,000 teeth';
      if (t < T.b6) return 'Flip it';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { cavity: C.salmonDeep, cavities: C.salmonDeep, shadow: C.peachDeep, shadows: C.peachDeep, healthy: C.tealDeep, "bayes'": C.lavDeep, theorem: C.lavDeep, flips: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); practice(ctx, t); },
  };
})();
