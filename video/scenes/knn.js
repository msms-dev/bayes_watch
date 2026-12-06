// k nearest neighbours: Monty helps a wine subscription recommend a wine. Pastel Lab style.
// Script: video/scripts/knn.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, circlePts, tick, montyAt, quad, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    rules: at('rules'), monty: at("monty's"), newC: at('new', 6.5), next: at('next?'),
    b2: beat(2), taste: at('taste'), dry: at('dry'), bold: at('bold'), dot: at('dot'), red: at('red,'), white: at('white,'), rose: at('rosé.', 25.8),
    b3: beat(3), lands: at('lands'), circle: at('circle'), five: at('5'), closest: at('closest'), nearest: at('nearest', 33.8),
    b4: beat(4), vote: at('vote.', 36.8), three: at('three'), one1: at('one', 39.2), one2: at('one', 40.4), wins: at('wins'), bold2: at('bold', 45), red2: at('red.', 45.3),
    b5: beat(5), k1: at('k', 47.2), k2: at('k', 48.4), few: at('few', 50.5), odd: at('odd'), many: at('many', 53.9), popular: at('popular'), everyone: at('everyone'),
    b6: beat(6), training: at('training'), remembers: at('remembers'), asks: at('asks'), simple: at('simple'), slows: at('slows'), millions: at('millions'),
  };
  const COL = { red: [C.salmon, C.salmonDeep], white: [C.peach, C.peachDeep], rose: [C.lavender, C.lavDeep] };
  const NEW = [0.6, 0.56];
  let seed = 31; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pts = [];
  const add = (cls, cx, cy, sx, sy, n) => { let made = 0; while (made < n) { const x = clamp(cx + (rnd() - 0.5) * 2 * sx, 0.04, 0.96), y = clamp(cy + (rnd() - 0.5) * 2 * sy, 0.04, 0.96); if (Math.hypot(x - NEW[0], y - NEW[1]) < 0.25) continue; pts.push({ cls, x, y, d: rnd() }); made++; } };
  add('red', 0.6, 0.8, 0.3, 0.16, 18); add('white', 0.75, 0.25, 0.2, 0.2, 16); add('rose', 0.25, 0.3, 0.2, 0.25, 24);
  add('rose', 0.3, 0.75, 0.15, 0.15, 3);
  // The five nearest: one odd white very close, three reds, one rosé.
  const nb = [['white', 0.06, -0.035], ['red', -0.1, 0.11], ['red', 0.12, 0.12], ['red', 0.0, 0.19], ['rose', -0.16, -0.1]];
  nb.forEach(([cls, dx, dy], i) => pts.push({ cls, x: NEW[0] + dx, y: NEW[1] + dy, d: rnd(), nb: i }));
  const dist = (p) => Math.hypot(p.x - NEW[0], p.y - NEW[1]);
  const sorted = [...pts].sort((a, b) => dist(a) - dist(b));
  const R5 = dist(sorted[4]) + 0.02, R1 = dist(sorted[0]) + 0.015;
  const voters = sorted.slice(0, 5);
  const order = [...voters].sort((a, b) => ({ red: 0, white: 1, rose: 2 }[a.cls] - { red: 0, white: 1, rose: 2 }[b.cls]));
  const extra = Array.from({ length: 420 }, () => ({ x: 0.03 + rnd() * 0.94, y: 0.03 + rnd() * 0.94, d: rnd() }));

  const flying = [];
  const FULL = { x: 70, y: 420, w: 940, h: 760 }, TOP = { x: 70, y: 420, w: 940, h: 500 };
  const boxLerp = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'k nearest', CX, 430, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'neighbours', CX, 530, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0.15, 0.5) });
    const ring = [[C.salmonDeep, 0], [C.peachDeep, 1], [C.lavDeep, 2], [C.salmonDeep, 3], [C.salmonDeep, 4], [C.lavDeep, 5], [C.peachDeep, 6]];
    ring.forEach(([col, i]) => {
      const q = i / 7 * 6.283, r = i < 3 ? 140 : 260, x = CX + Math.cos(q) * r, y = 850 + Math.sin(q) * r * 0.8;
      E.dot(ctx, x, y, 22 * pop(t, 0.3 + i * 0.06, 0.4), col, a);
      if (i < 3) strokeOn(ctx, [[CX, 850], [x, y]], prog(t, T.rules - 0.4 + i * 0.15, 0.5), C.muted, 4, a);
    });
    E.dot(ctx, CX, 850, 26 * pop(t, 0.8, 0.5), '#9E998F', a);
  }

  function boxAt(t) {
    if (t < T.b4) return FULL;
    return boxLerp(FULL, TOP, ease(prog(t, T.b4 - 0.1, 0.8)));
  }
  function map(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), b = boxAt(t);
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The wine club', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.next - 0.2, T.wins, T.simple] });
    if (k < 0.9) return;
    // The new customer, before the map.
    const na = a * fadeOut(t, T.b2 - 0.2, 0.4);
    if (na > 0) {
      const kc = pop(t, T.newC - 0.1, 0.6);
      if (kc > 0.01) {
        ctx.save(); ctx.translate(CX, 780); ctx.scale(kc, kc);
        card(ctx, -260, -160, 520, 320, { alpha: na });
        text(ctx, 'new customer', 0, -110, { font: F.semi(36), color: C.ink, alpha: na });
        [['Rioja', 5], ['Sauvignon', 2], ['Provence rosé', 3]].forEach(([w, s], i) => { text(ctx, w, -200, -40 + i * 60, { font: F.sans(30), color: C.inkSoft, align: 'left', alpha: na * prog(t, T.newC + 0.6 + i * 0.3, 0.3) }); for (let j = 0; j < 5; j++) E.dot(ctx, 90 + j * 30, -40 + i * 60, 10, j < s ? C.peachDeep : C.tile, na * prog(t, T.newC + 0.6 + i * 0.3, 0.3)); });
        ctx.restore();
      }
      tile(ctx, 'what next?', CX, 1030, { fill: C.lavender, color: C.ink, size: 36, alpha: na, scale: pop(t, T.next - 0.3, 0.5) });
    }
    if (t < T.b2 - 0.2) return;
    const P = { l: b.x + 110, r: b.x + b.w - 50, t: b.y + 120, b: b.y + b.h - 70 };
    const X = (v) => P.l + v * (P.r - P.l), Y = (v) => P.b - v * (P.b - P.t), S = (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t], [P.l, P.b], [P.r, P.b]], prog(t, T.taste - 0.3, 0.8), C.muted, 3, a);
    text(ctx, 'likes dry →', (P.l + P.r) / 2, P.b + 40, { font: F.semi(28), color: C.muted, alpha: a * prog(t, T.dry - 0.2, 0.4) });
    ctx.save(); ctx.translate(P.l - 40, (P.t + P.b) / 2); ctx.rotate(-Math.PI / 2); text(ctx, 'likes bold →', 0, 0, { font: F.semi(28), color: C.muted, alpha: a * prog(t, T.bold - 0.2, 0.4) }); ctx.restore();
    // Many more customers (beat 6).
    const em = prog(t, T.remembers - 0.4, 1.6);
    if (em > 0) extra.forEach((e) => { if (e.d < em) E.dot(ctx, X(e.x), Y(e.y), 4, C.muted, a * 0.35); });
    // Customers.
    const colT = { red: T.red, white: T.white, rose: T.rose };
    pts.forEach((p) => {
      const kk = ease(prog(t, T.dot - 0.4 + p.d * 1.2, 0.7));
      if (kk <= 0) return;
      const [x, y] = quad([X(p.x) + (p.x - 0.5) * 300, P.b + 120], [X(p.x), Y(p.y) - 120], [X(p.x), Y(p.y)], kk);
      const coloured = t > colT[p.cls] - 0.2 + (p.d * 0.3);
      let [fill, deep] = coloured ? COL[p.cls] : ['#D6D1C7', '#B3AEA4'];
      // Voters fly to the ballot in beat 4.
      const vi = order.indexOf(p);
      if (vi >= 0 && t > T.three - 0.3) {
        const tv = [T.three, T.three + 0.25, T.three + 0.5, T.one1, T.one2][vi];
        const fk = ease(prog(t, tv - 0.2, 0.7)) * (1 - ease(prog(t, T.b5 - 0.4, 0.6)));
        if (fk > 0.001) {
          const slot = [170 + vi * 120, 1060];
          const [fx, fy] = quad([x, y], [lerp(x, slot[0], 0.5), Math.min(y, slot[1]) - 120], slot, fk);
          E.dot(ctx, x, y, 12, fill, a * 0.35 * fk);
          flying.push([fx, fy, lerp(12, 30, fk), fill, deep, a]);
          return;
        }
      }
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.28); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = deep; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    });
    // Legend.
    [['red', T.red, 0], ['white', T.white, 1], ['rosé', T.rose, 2]].forEach(([s, t0, i]) => tile(ctx, s, P.r - 250 + i * 110, b.y + 55, { fill: Object.values(COL)[i][0], color: C.ink, size: 26, alpha: a, scale: pop(t, t0 - 0.1, 0.4) }));
    // The new customer.
    if (t > T.lands - 0.5) {
      const kd = back(prog(t, T.lands - 0.4, 0.6, clamp)), nx = X(NEW[0]), ny = Y(NEW[1]) - (1 - clamp(kd)) * 200;
      // Circle radius over time.
      let r = 0;
      r = lerp(r, R5, ease(prog(t, T.circle - 0.1, 1.2)));
      r = lerp(r, R1, ease(prog(t, T.few - 0.2, 0.7)));
      r = lerp(r, 1.15, ease(prog(t, T.many - 0.2, 0.9)));
      r = lerp(r, R5, ease(prog(t, T.everyone + 0.3, 0.8)));
      if (r > 0.005) { ctx.save(); ctx.globalAlpha = a * 0.9; ctx.beginPath(); ctx.rect(P.l, P.t - 10, P.r - P.l, P.b - P.t + 10); ctx.clip(); ctx.beginPath(); ctx.arc(nx, ny, r * S, 0, 6.28); ctx.fillStyle = 'rgba(138,198,192,0.12)'; ctx.fill(); ctx.setLineDash([12, 8]); ctx.strokeStyle = C.tealDeep; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
      const la = a * Math.min(prog(t, T.closest - 0.2, 0.4), fadeOut(t, T.three - 0.4, 0.3));
      voters.forEach((p, i) => strokeOn(ctx, [[nx, ny], [X(p.x), Y(p.y)]], prog(t, T.closest - 0.2 + i * 0.12, 0.4), C.tealDeep, 3, la));
      // Its colour: grey, then red, then white (k = 1), rosé (k = all), red again.
      let col = ['#9E998F', '#7F7A71'];
      if (t > T.red2 - 1.2) col = COL.red;
      if (t > T.odd - 0.2 && t < T.many) col = COL.white;
      if (t > T.popular - 0.3 && t < T.everyone + 0.5) col = COL.rose;
      const pulse = 1 + 0.25 * win(t, T.red2 - 1.2, T.red2, 0.3);
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(nx, ny, 17 * clamp(kd) * pulse, 0, 6.28); ctx.fillStyle = col[0]; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      tile(ctx, 'new', nx + 60, ny - 30, { fill: C.surface, color: C.ink, size: 24, alpha: a * fadeOut(t, T.circle, 0.3), scale: pop(t, T.lands, 0.4) });
      tile(ctx, '5 nearest neighbours', nx - 30, Y(NEW[1] + R5) - 40, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: a * fadeOut(t, T.b4 - 0.2, 0.3), scale: pop(t, T.nearest - 0.1, 0.5) });
    }
  }

  // ---------- lower panel: the vote, k, no training ----------
  function lower(ctx, t) {
    const a = Math.min(prog(t, T.b4 + 0.2, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const va = a * fadeOut(t, T.b5 - 0.2, 0.4);
    if (va > 0) {
      card(ctx, 70, 950, 940, 220, { alpha: va });
      text(ctx, 'the vote', 110, 990, { font: F.semi(28), color: C.muted, align: 'left', alpha: va });
      const kw = prog(t, T.wins - 0.2, 0.4);
      if (kw > 0) { ctx.save(); ctx.globalAlpha = va * kw; ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 5; roundRect(ctx, 125, 1015, 330, 90, 45); ctx.stroke(); ctx.restore(); text(ctx, 'red wins', 860, 1062, { font: F.semi(40), color: C.salmonDeep, alpha: va * kw }); }
      tile(ctx, 'a bold red', 860, 1130, { fill: C.salmon, color: C.ink, size: 28, alpha: va, scale: pop(t, T.bold2 - 0.1, 0.5) });
    }
    const ka = a * Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (ka > 0) {
      card(ctx, 70, 950, 940, 220, { alpha: ka });
      text(ctx, 'k = how many neighbours vote', CX, 995, { font: F.semi(32), color: C.lavDeep, alpha: ka * prog(t, T.k2 - 0.2, 0.4) });
      ctx.save(); ctx.globalAlpha = ka; ctx.fillStyle = C.tile; roundRect(ctx, 160, 1070, 760, 14, 7); ctx.fill(); ctx.restore();
      [['1', 160], ['5', 330], ['all', 920]].forEach(([s, x]) => text(ctx, s, x, 1120, { font: F.mono(26), color: C.muted, alpha: ka }));
      let kx = 330; kx = lerp(kx, 160, ease(prog(t, T.few - 0.2, 0.7))); kx = lerp(kx, 920, ease(prog(t, T.many - 0.2, 0.9))); kx = lerp(kx, 330, ease(prog(t, T.everyone + 0.3, 0.8)));
      E.dot(ctx, kx, 1077, 20, C.lavDeep, ka);
      tile(ctx, 'one odd customer swings it', 480, 1145, { fill: C.peach, color: C.ink, size: 24, alpha: ka * fadeOut(t, T.many - 0.3, 0.3), scale: pop(t, T.odd, 0.4) });
      tile(ctx, 'just the most popular', 700, 1145, { fill: C.lavender, color: C.ink, size: 24, alpha: ka * fadeOut(t, T.everyone + 0.3, 0.3), scale: pop(t, T.popular - 0.1, 0.4) });
      tile(ctx, 'sweet spot', 330, 1145, { fill: C.tealTint, color: C.tealDeep, size: 24, alpha: ka, scale: pop(t, T.everyone + 0.9, 0.4) });
    }
    const na = a * prog(t, T.b6, 0.4);
    if (na > 0) {
      card(ctx, 70, 950, 940, 220, { alpha: na });
      tile(ctx, 'no training', 250, 1020, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: na, scale: pop(t, T.training - 0.1, 0.5) });
      tile(ctx, 'remembers everyone', 640, 1020, { fill: C.blue, color: C.ink, size: 32, alpha: na, scale: pop(t, T.remembers, 0.5) });
      tile(ctx, 'simple ✓', 250, 1110, { fill: C.greenFill, color: C.greenDeep, size: 32, alpha: na, scale: pop(t, T.simple - 0.1, 0.5) });
      tile(ctx, 'slow with millions', 640, 1110, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: na, scale: pop(t, T.slows - 0.1, 0.5) });
      const kc = pop(t, T.slows, 0.5);
      if (kc > 0.01) { ctx.save(); ctx.globalAlpha = na; ctx.translate(900, 1110); ctx.scale(kc, kc); ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 6.28); ctx.stroke(); ctx.rotate((t - T.slows) * 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -22); ctx.stroke(); ctx.restore(); }
    }
  }

  window.SCENE = {
    title: 'k nearest neighbours',
    takeaway: "To predict something new, ask the most similar examples you've already seen.",
    section(t) {
      if (t < T.b2) return 'k nearest neighbours';
      if (t < T.b3) return 'A taste map';
      if (t < T.b4) return 'The neighbours';
      if (t < T.b5) return 'The vote';
      if (t < T.b6) return 'Choosing k';
      return 'No training';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { red: C.salmonDeep, white: C.peachDeep, ros: C.lavDeep, neighbours: C.tealDeep, nearest: C.tealDeep, k: C.lavDeep, vote: C.tealDeep, circle: C.tealDeep, dry: C.muted, bold: C.salmonDeep },
    draw(ctx, t) { flying.length = 0; hook(ctx, t); map(ctx, t); lower(ctx, t); flying.forEach(([x, y, r, f, d, a]) => { ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = d; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }); },
  };
})();
