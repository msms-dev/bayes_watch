// Simpson's paradox: Monty helps a dog grooming salon compare two groomers. Pastel Lab style.
// Script: video/scripts/simpsons-paradox.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, bigCard, montyAt, arrow, quad } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    better: at('better'), worse: at('worse'), monty: at("monty's"), groomers: at('groomers'), stars: at('stars'),
    b2: beat(2), first: at('first', 12), n86: at('86'), second: at('second', 16), n64: at('64'), easy: at('easy'), isit: at('it', 20),
    b3: beat(3), split: at('split'), small: at('small', 23), wins1: at('wins', 24.5), p100: at('100', 25), p90: at('90', 26), big: at('big', 27.5), wins2: at('wins', 29), p60: at('60', 30), p50: at('50', 31), better2: at('better', 32), worse2: at('worse', 33),
    b4: beat(4), harder: at('harder'), second3: at('second', 38.8), n90: at('90', 41), first3: at('first', 43), easySmall: at('small', 44.8), mix: at('mix'), skill: at('skill'), numbers: at('numbers'),
    b5: beat(5), simpsons: at("simpson's"), pattern: at('pattern'), flip: at('flip'), combine: at('combine'), sizes: at('sizes'), harder2: at('harder', 58),
    b6: beat(6), surgeons: at('surgeons'), campaigns: at('campaigns'), schools: at('schools'), overall3: at('overall', 68), hiding: at('hiding'),
  };

  // ---------- the dogs ----------
  // Groomer A: 90 small (81 five-star), 10 big (5). Groomer B: 10 small (10), 90 big (54).
  let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const make = (nSmall, sStar, nBig, bStar) => {
    const dogs = [...Array.from({ length: nSmall }, (_, i) => ({ big: false, star: i < sStar })), ...Array.from({ length: nBig }, (_, i) => ({ big: true, star: i < bStar }))];
    const mixed = dogs.map((d) => ({ ...d, r: rnd() })).sort((a, b) => a.r - b.r);
    mixed.forEach((d, i) => (d.mixIdx = i));
    // Sorted order: small first, five-star first within each.
    [...mixed].sort((a, b) => (a.big - b.big) || (b.star - a.star)).forEach((d, i) => (d.sortIdx = i));
    return mixed;
  };
  const A = make(90, 81, 10, 5), B = make(10, 10, 90, 54);
  const CELL = 33, GY = 590;
  const cellPos = (x0, i) => [x0 + (i % 10) * CELL + CELL / 2, GY + Math.floor(i / 10) * CELL + CELL / 2];

  // ---------- beat 1 ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, "Simpson's paradox", CX, 450, { font: F.semi(92), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    [['groomer A', 290, C.blue], ['groomer B', 790, C.lavender]].forEach(([s, x, fill], i) => {
      const k = pop(t, 0.2 + i * 0.2, 0.6);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x, 800); ctx.scale(k, k); ctx.translate(-x, -800);
      card(ctx, x - 210, 600, 420, 420, { alpha: a });
      tile(ctx, s, x, 660, { fill, color: C.ink, size: 36, alpha: a });
      ctx.restore();
    });
    // B: better on small, better on big, worse overall.
    [['small dogs', 760, T.better], ['big dogs', 850, T.better + 0.4]].forEach(([s, y, t0]) => {
      text(ctx, s, 640, y, { font: F.semi(34), color: C.ink, align: 'left', alpha: a * prog(t, t0 - 0.1, 0.3) });
      tick(ctx, 930, y, prog(t, t0, 0.4), 1, a);
      text(ctx, s, 140, y, { font: F.semi(34), color: C.muted, align: 'left', alpha: a * prog(t, t0 - 0.1, 0.3) });
    });
    text(ctx, 'overall', 640, 950, { font: F.semi(34), color: C.ink, align: 'left', alpha: a * prog(t, T.worse - 0.1, 0.3) });
    cross(ctx, 930, 950, prog(t, T.worse, 0.5), 1, a);
    tick(ctx, 430, 950, prog(t, T.worse + 0.3, 0.5), 1, a);
    text(ctx, 'overall', 140, 950, { font: F.semi(34), color: C.ink, align: 'left', alpha: a * prog(t, T.worse - 0.1, 0.3) });
  }

  // ---------- beats 1–4: the salon ----------
  function salon(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b5 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The dog grooming salon', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.monty + 0.8] });
    if (k < 0.9) return;
    const hk = prog(t, T.groomers - 0.3, 0.5);
    tile(ctx, 'groomer A', 290, 545, { fill: C.blue, color: C.ink, size: 30, alpha: a * hk });
    tile(ctx, 'groomer B', 780, 545, { fill: C.lavender, color: C.ink, size: 30, alpha: a * hk });
    // Legend.
    const lk = prog(t, T.stars - 0.2, 0.4) * fadeOut(t, T.b2 + 0.5, 0.4);
    if (lk > 0) { tile(ctx, '', 420, 1030, { fill: C.peach, w: 30, h: 30, alpha: a * lk }); text(ctx, '= five stars', 450, 1032, { font: F.semi(32), color: C.peachDeep, align: 'left', alpha: a * lk }); text(ctx, 'small tile = small dog · big tile = big dog', CX, 1100, { font: F.mono(24), color: C.muted, alpha: a * lk }); }
    // Tiles.
    const sortK = ease(prog(t, T.split - 0.1, 1.1));
    const draw = (dogs, x0, starT, glowBig) => dogs.forEach((d) => {
      const appear = pop(t, T.groomers + (d.mixIdx % 10 + Math.floor(d.mixIdx / 10)) * 0.03, 0.4);
      if (appear <= 0.01) return;
      const p0 = cellPos(x0, d.mixIdx), p1 = cellPos(x0, d.sortIdx), [x, y] = [lerp(p0[0], p1[0], sortK), lerp(p0[1], p1[1], sortK)];
      const starOn = d.star && t > starT + (d.mixIdx / 100) * 0.8;
      const s = (d.big ? 28 : 19) * Math.min(appear, 1.1);
      const hi = d.big ? glowBig : 0;
      ctx.save(); ctx.globalAlpha = a;
      if (hi > 0) { ctx.shadowColor = C.salmonDeep; ctx.shadowBlur = 12 * hi; }
      roundRect(ctx, x - s / 2, y - s / 2, s, s, 5); ctx.fillStyle = starOn ? C.peach : C.tile; ctx.fill();
      if (hi > 0) { ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 2 * hi; ctx.stroke(); }
      ctx.restore();
    });
    const bigGlow = win(t, T.harder - 0.2, T.mix - 0.3, 0.3);
    draw(A, 125, T.n86 - 0.6, bigGlow * (t < T.second3 ? 1 : 0.5));
    draw(B, 615, T.n64 - 0.6, bigGlow);
    // Divider between small and big once sorted.
    if (sortK > 0.5) {
      const div = (x0, nSmall) => { const r = Math.floor(nSmall / 10), c = nSmall % 10; const y1 = GY + r * CELL, y2 = y1 + CELL; strokeOn(ctx, [[x0, y2], [x0 + c * CELL, y2], [x0 + c * CELL, y1], [x0 + 10 * CELL, y1]], prog(t, T.split + 0.9, 0.6), C.muted, 3, a, [8, 6]); };
      div(125, 90); div(615, 10);
      text(ctx, 'small', 105, GY + 40, { font: F.mono(22), color: C.muted, align: 'right', alpha: a * prog(t, T.small - 0.2, 0.4) * 0 });
    }
    // Beat 2: overall scores.
    const s2 = a * Math.min(prog(t, T.n86 - 0.4, 0.4), fadeOut(t, T.split + 0.6, 0.4));
    if (s2 > 0) {
      [[125, 86, T.n86, C.blueDeep], [615, 64, T.n64, C.lavDeep]].forEach(([x0, v, t0, deep]) => {
        const f = prog(t, t0 - 0.2, 0.9);
        ctx.save(); ctx.globalAlpha = s2; ctx.fillStyle = C.tile; roundRect(ctx, x0, 960, 330, 30, 15); ctx.fill(); ctx.fillStyle = C.peach; roundRect(ctx, x0, 960, Math.max(30, 330 * (v / 100) * f), 30, 15); ctx.fill(); ctx.restore();
        text(ctx, `${Math.round(v * f)} of 100`, x0 + 165, 1035, { font: F.monoBold(40), color: deep, alpha: s2 * prog(t, t0 - 0.2, 0.3) });
      });
      tick(ctx, 290, 1110, prog(t, T.easy, 0.5), 1.1, s2, C.blueDeep);
      const kq = pop(t, T.isit - 0.4, 0.5);
      if (kq > 0.01) tile(ctx, 'or is it?', 780, 1110, { fill: C.salmonTint, color: C.salmonDeep, size: 32, scale: kq, alpha: s2 });
    }
    // Beat 3: the table by size.
    const s3 = a * Math.min(prog(t, T.small - 0.4, 0.4), fadeOut(t, T.b4 - 0.2, 0.4));
    if (s3 > 0) {
      const rows = [['small dogs', 90, 100, T.small, T.p100, T.p90, 965], ['big dogs', 50, 60, T.big, T.p60, T.p50, 1075]];
      rows.forEach(([label, va, vb, t0, tb, ta, y]) => {
        const k = prog(t, t0 - 0.3, 0.4);
        text(ctx, label, CX, y - 32, { font: F.semi(28), color: C.ink, alpha: s3 * k });
        const bar = (x0, v, tt, fill, deep, win_) => {
          const f = prog(t, tt - 0.2, 0.8);
          ctx.save(); ctx.globalAlpha = s3 * k; ctx.fillStyle = C.tile; roundRect(ctx, x0, y - 6, 260, 26, 13); ctx.fill(); ctx.fillStyle = win_ && t > tt + 0.6 ? C.teal : fill; roundRect(ctx, x0, y - 6, Math.max(26, 260 * (v / 100) * f), 26, 13); ctx.fill(); ctx.restore();
          text(ctx, `${Math.round(v * f)}%`, x0 + 270, y + 8, { font: F.monoBold(30), color: win_ && t > tt + 0.6 ? C.tealDeep : deep, align: 'left', alpha: s3 * prog(t, tt - 0.2, 0.3) });
        };
        bar(125, va, ta, C.blue, C.blueDeep, false);
        bar(615, vb, tb, C.lavender, C.lavDeep, true);
      });
    }
    // Beat 4: why.
    const s4 = a * Math.min(prog(t, T.b4, 0.4), fadeOut(t, T.b5 - 0.4, 0.4));
    if (s4 > 0) {
      tile(ctx, 'big dogs: harder', CX, 1090, { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: s4, scale: pop(t, T.harder - 0.1, 0.5) * fadeOut(t, T.mix - 0.4, 0.3) });
      tile(ctx, '90 big dogs', 780, 990, { fill: C.lavender, color: C.ink, size: 30, alpha: s4 * fadeOut(t, T.mix - 0.4, 0.3), scale: pop(t, T.n90 - 0.1, 0.5) });
      tile(ctx, '90 small dogs', 290, 990, { fill: C.blue, color: C.ink, size: 30, alpha: s4 * fadeOut(t, T.mix - 0.4, 0.3), scale: pop(t, T.easySmall - 0.1, 0.5) });
      const km = prog(t, T.mix - 0.3, 0.4);
      if (km > 0) {
        tile(ctx, 'the mix', 380, 1050, { fill: C.lavender, color: C.ink, size: 40, alpha: s4, scale: pop(t, T.mix - 0.2, 0.5) });
        tick(ctx, 520, 1050, prog(t, T.mix + 0.2, 0.4), 1.1, s4);
        tile(ctx, 'the skill', 720, 1050, { fill: C.surface, color: C.muted, size: 40, alpha: s4, scale: pop(t, T.skill - 0.1, 0.5) });
        cross(ctx, 870, 1050, prog(t, T.skill + 0.3, 0.4), 1, s4);
      }
    }
  }

  // ---------- beat 5: name it ----------
  function nameIt(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, "Simpson's paradox", CX, 450, { font: F.semi(84), color: C.lavDeep, alpha: a * prog(t, T.simpsons - 0.1, 0.5) });
    const merge = ease(prog(t, T.flip - 0.2, 0.9));
    const boxes = [[90, 'small dogs'], [560, 'big dogs']];
    boxes.forEach(([x0, label], i) => {
      const k = pop(t, T.b5 + 0.2 + i * 0.15, 0.6);
      if (k <= 0.01) return;
      const x = lerp(x0, i ? 540 : 110, merge), w = lerp(430, 430, merge);
      ctx.save(); ctx.globalAlpha = a * (1 - 0.65 * merge);
      card(ctx, x, 560, w, 330, { alpha: 1 });
      text(ctx, label, x + w / 2, 610, { font: F.semi(32), color: C.muted, alpha: 1 });
      arrow(ctx, x + 100, 830, x + w - 100, 700, C.tealDeep, { k: prog(t, T.pattern - 0.2, 0.6), width: 10, head: 30 });
      text(ctx, 'B better', x + w / 2, 860, { font: F.semi(28), color: C.tealDeep, alpha: prog(t, T.pattern, 0.4) });
      ctx.restore();
    });
    const km = prog(t, T.combine - 0.2, 0.5);
    if (km > 0) {
      card(ctx, 110, 560, 860, 330, { alpha: a * km, stroke: C.salmon });
      text(ctx, 'combined', CX, 610, { font: F.semi(32), color: C.salmonDeep, alpha: a * km });
      arrow(ctx, 260, 700, 820, 840, C.salmonDeep, { k: prog(t, T.combine, 0.7), width: 14, head: 40, alpha: a });
      text(ctx, 'B worse', CX, 860, { font: F.semi(32), color: C.salmonDeep, alpha: a * prog(t, T.combine + 0.6, 0.4) });
    }
    tile(ctx, 'different sizes', 330, 1000, { fill: C.peach, color: C.ink, size: 34, alpha: a, scale: pop(t, T.sizes - 0.2, 0.5) });
    tile(ctx, 'one much harder', 750, 1000, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: a, scale: pop(t, T.harder2 - 0.2, 0.5) });
  }

  // ---------- beat 6: everywhere ----------
  function everywhere(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    [['surgeons', T.surgeons, 60], ['campaigns', T.campaigns, 390], ['schools', T.schools, 720]].forEach(([label, t0, x]) => {
      const k = pop(t, t0 - 0.3, 0.6);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x + 150, 680); ctx.scale(k, k); ctx.translate(-x - 150, -680);
      card(ctx, x, 470, 300, 400, { alpha: a });
      tile(ctx, label, x + 150, 530, { fill: C.blue, color: C.ink, size: 32, alpha: a });
      arrow(ctx, x + 60, 760, x + 140, 680, C.tealDeep, { k: 1, width: 7, head: 20, alpha: a });
      arrow(ctx, x + 170, 760, x + 250, 680, C.tealDeep, { k: 1, width: 7, head: 20, alpha: a });
      arrow(ctx, x + 70, 790, x + 240, 840, C.salmonDeep, { k: prog(t, t0 + 0.3, 0.5), width: 9, head: 24, alpha: a });
      ctx.restore();
    });
    bigCard(ctx, "What's hiding inside it?", 470, 1080, { alpha: a, size: 44, outline: C.lavender, scale: pop(t, T.overall3 - 0.4, 0.6), typed: prog(t, T.overall3, T.hiding - T.overall3 + 0.8, clamp) });
    montyAt(ctx, t, 920, 1075, 120, T.overall3 - 0.3, { alpha: a, hops: [T.hiding] });
  }

  window.SCENE = {
    title: "Simpson's paradox",
    takeaway: 'Before trusting an overall number, split it up and look at the mix.',
    section(t) {
      if (t < T.b2) return "Simpson's paradox";
      if (t < T.b3) return 'Overall';
      if (t < T.b4) return 'Split by size';
      if (t < T.b5) return 'The mix';
      if (t < T.b6) return "Simpson's paradox";
      return 'Everywhere';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { "simpson's": C.lavDeep, paradox: C.lavDeep, mix: C.lavDeep, harder: C.salmonDeep, overall: C.salmonDeep, small: C.blueDeep, big: C.lavDeep, wins: C.tealDeep, flip: C.salmonDeep, stars: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); salon(ctx, t); nameIt(ctx, t); everywhere(ctx, t); },
  };
})();
