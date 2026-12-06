// Decision trees: Monty helps a coffee subscription, in the Pastel Lab infographic style.
// Script: video/scripts/decision-trees.md
(() => {
  const { C, F, Z, lerp, ease, easeOut, back, quad, prog, at, beat, text, card, tile, roundRect, clamp } = E;
  const CX = Z.cx, win = E.window;

  const T = {
    idea: at('idea'), loans: at('loans'), fraud: at('fraud'), cancel: at('cancel'), build: at('build'), monty: at("monty's"), here: at('here'), green: at('green'), red: at('red'),
    b2: beat(2), question: at('question', 20.4), have: at('have'), months: at('months'), yes: at('yeses'), no: at('nos'), n30: at('30'), only: at('only'), tidier: at('tidier'),
    b3: beat(3), measure: at('measure', 39.2), pick: at('pick'), match: at('match'), coin: at('coin'),
    b4: beat(4), gini: at('gini'), zero: at('zero'), half: at('half'), scores: at('scores'), lowest: at('lowest'),
    b5: beat(5), did: at('did', 68.8), when: at('when', 71.7), follows: at('follows'), treeEnd: at('tree', 75.4),
    b6: beat(6), memorise: at('memorise'), grow: at('grow', 80.5), vote: at('vote', 83.1), random: at('random', 84.8), reliable: at('reliable'),
  };
  const fadeOut = (t, t0, d = 0.5) => 1 - prog(t, t0, d);
  const pop = (t, t0, d = 0.6) => back(prog(t, t0, d, clamp));

  // ---------- helpers ----------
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
  /** A smooth branch from a to b, dropping down then across. */
  const branch = (a, b, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n, e = k * k * (3 - 2 * k); return [lerp(a[0], b[0], e), lerp(a[1], b[1], k)]; });
  const tick = (ctx, x, y, k, s = 1) => strokeOn(ctx, [[x - 24 * s, y], [x - 6 * s, y + 20 * s], [x + 28 * s, y - 22 * s]], k, C.greenDeep, 9 * s);
  const cross = (ctx, x, y, k) => { strokeOn(ctx, [[x - 20, y - 20], [x + 20, y + 20]], Math.min(1, k * 2), C.salmonDeep, 9); strokeOn(ctx, [[x + 20, y - 20], [x - 20, y + 20]], Math.max(0, k * 2 - 1), C.salmonDeep, 9); };
  /** A white question card with a thick teal outline, like the reference's formula card. */
  function bigCard(ctx, label, x, y, { alpha = 1, scale = 1, size = 40, typed = 1, sub = '', outline = C.teal, glow = 0 } = {}) {
    if (alpha <= 0 || scale <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = F.semi(size); const tw = ctx.measureText(label).width, w = tw + 80, h = sub ? size + 92 : size + 56;
    ctx.shadowColor = glow ? outline : 'rgba(60,50,30,0.12)'; ctx.shadowBlur = glow ? glow : 24; ctx.shadowOffsetY = glow ? 0 : 6;
    roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = C.surface; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = outline; ctx.stroke();
    ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label.slice(0, Math.round(label.length * clamp(typed))), -tw / 2, sub ? -16 : 2);
    if (sub) { ctx.font = F.mono(24); ctx.fillStyle = C.tealDeep; ctx.textAlign = 'center'; ctx.letterSpacing = '2px'; ctx.fillText(sub, 0, h / 2 - 32); }
    ctx.restore();
  }
  const qBubble = (ctx, x, y, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.salmonTint; ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 20, 0, 6.28); ctx.fill(); ctx.stroke(); ctx.restore(); text(ctx, '?', x, y + 1, { font: F.semi(26), color: C.salmonDeep, alpha: a }); };

  // ---------- customers ----------
  let seed = 3;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const people = Array.from({ length: 100 }, (_, i) => ({ newbie: i < 40, left: i < 30 || (i >= 40 && i < 45) }));
  const order = people.map((_, i) => i).sort(() => rnd() - 0.5);
  // Grid in Monty's card: 10 × 10.
  people.forEach((p, i) => { const k = order.indexOf(i); p.grid = [135 + (k % 10) * 90, 560 + Math.floor(k / 10) * 56]; p.d = rnd(); });
  // Sorted into the two group cards (red first, so each card reads as tidy blocks).
  const place = (members, x0, cols) => [...members].sort((a, b) => b.left - a.left).forEach((p, j) => (p.group = [x0 + (j % cols) * 54, 640 + Math.floor(j / cols) * 50]));
  place(people.filter((p) => p.newbie), 112, 8);
  place(people.filter((p) => !p.newbie), 592, 8);

  // ---------- beat 1 ----------
  function intro(ctx, t) {
    const a = fadeOut(t, T.build - 0.2, 0.6);
    if (a <= 0) return;
    text(ctx, 'HOW IT ACTUALLY WORKS', CX, 400, { font: F.mono(28), color: C.muted, alpha: a * prog(t, 0, 0.5), spacing: '3px' });
    text(ctx, 'Decision trees', CX, 480, { font: F.semi(108), color: C.ink, alpha: a * prog(t, 0.1, 0.6) });
    bigCard(ctx, 'one question at a time', CX, 670, { alpha: a, scale: pop(t, 0.6, 0.7), size: 48, sub: 'DECISION TREE' });
    const uses = [['Loans', '£', C.peach, C.peachDeep, 230, T.loans], ['Fraud', '!', C.salmon, C.salmonDeep, 540, T.fraud], ['Churn', '↘', C.lavender, C.lavDeep, 850, T.cancel]];
    uses.forEach(([label, icon, fill, deep, x, t0]) => {
      strokeOn(ctx, branch([CX, 750], [x, 880]), prog(t, t0 - 0.6, 0.6), C.teal, 12, a);
      const s = pop(t, t0 - 0.1, 0.6);
      if (s <= 0.01) return;
      ctx.save(); ctx.translate(x, 980); ctx.scale(s, s); ctx.translate(-x, -980);
      card(ctx, x - 140, 880, 280, 220, { alpha: a });
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, 955, 42, 0, 6.28); ctx.fill(); ctx.restore();
      text(ctx, icon, x, 957, { font: F.semi(48), color: deep, alpha: a });
      text(ctx, label, x, 1050, { font: F.semi(44), color: C.ink, alpha: a });
      ctx.restore();
    });
  }

  // ---------- the customers (beats 1–2) ----------
  function customers(ctx, t) {
    const a = fadeOut(t, T.b3 - 0.3, 0.5);
    if (t < T.monty - 0.4 || a <= 0) return;
    // Monty's card.
    const kc = pop(t, T.monty - 0.3, 0.7), cardA = fadeOut(t, T.yes - 0.6, 0.5) * a;
    if (kc > 0.01 && cardA > 0) {
      ctx.save(); ctx.translate(CX, 800); ctx.scale(kc, kc); ctx.translate(-CX, -800);
      card(ctx, 70, 420, 940, 760, { alpha: cardA });
      const head = cardA * fadeOut(t, T.question - 0.5, 0.4);
      text(ctx, 'The coffee club', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: head });
      text(ctx, '100 customers', 970, 477, { font: F.mono(28), color: C.muted, align: 'right', alpha: head });
      ctx.restore();
    }
    E.montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: cardA * fadeOut(t, T.question - 0.5, 0.4), hops: [T.monty + 0.8] });
    // Group cards.
    const ky = pop(t, T.yes - 0.4, 0.6), kn = pop(t, T.no - 0.4, 0.6);
    [[50, 'yes · new', ky, C.salmonDeep], [550, 'no · long-standing', kn, C.greenDeep]].forEach(([x, label, k, col]) => {
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x + 240, 800); ctx.scale(k, k); ctx.translate(-x - 240, -800);
      card(ctx, x, 560, 480, 460, { alpha: a });
      text(ctx, label, x + 30, 600, { font: F.semi(34), color: col, align: 'left', alpha: a });
      ctx.restore();
    });
    // Tiles.
    const waveG = prog(t, T.green - 0.2, 1.0, clamp) * 1300 - 100, waveR = prog(t, T.red - 0.2, 1.0, clamp) * 1300 - 100;
    people.forEach((p) => {
      const appear = pop(t, T.here - 0.3 + p.d * 0.9, 0.5);
      if (appear <= 0.01) return;
      const go = p.newbie ? T.yes : T.no, k = ease(prog(t, go - 0.1 + p.d * 0.7, 0.9));
      const [x, y] = k > 0 ? quad(p.grid, [lerp(p.grid[0], p.group[0], 0.5), 420], p.group, k) : p.grid;
      const shown = p.left ? p.grid[0] < waveR : p.grid[0] < waveG;
      const fill = shown ? (p.left ? C.salmon : C.greenFill) : C.tile;
      const w = lerp(74, 44, k), h = lerp(42, 36, k);
      tile(ctx, '', x, y, { fill, alpha: a, scale: Math.min(appear, 1.15), w, h });
    });
    // Counters and meters.
    [[60, 30, 40, T.n30, 'of 40 left'], [540, 5, 60, T.only, 'of 60 left']].forEach(([x, n, of, t0, label]) => {
      const k = prog(t, t0 - 0.2, 0.5) * a;
      if (k <= 0) return;
      card(ctx, x, 1040, 480, 120, { alpha: k });
      const f = prog(t, t0, 1.0, clamp);
      text(ctx, `${Math.round(n * f)} ${label}`, x + 30, 1078, { font: F.mono(32), color: C.salmonDeep, align: 'left', alpha: k });
      ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = C.tile; roundRect(ctx, x + 30, 1112, 420, 18, 9); ctx.fill();
      ctx.fillStyle = C.salmon; roundRect(ctx, x + 30, 1112, Math.max(18, 420 * (n / of) * easeOut(f)), 18, 9); ctx.fill(); ctx.restore();
    });
    const kt = pop(t, T.tidier - 0.2, 0.6) * a;
    if (kt > 0.01) tile(ctx, 'much tidier ✓', CX, 470, { fill: C.greenFill, color: C.greenDeep, size: 36, scale: kt, alpha: Math.min(1, kt) });
    // The question.
    const kq = Math.min(prog(t, T.question - 0.3, 0.4), fadeOut(t, T.tidier - 0.4, 0.4)) * a;
    if (kq > 0) bigCard(ctx, 'subscribed < 3 months?', CX, 440, { alpha: kq, size: 42, typed: prog(t, T.have, T.months - T.have + 0.3, clamp) });
  }

  // ---------- beat 3–4: tidy versus mixed ----------
  const tidyG = Array(12).fill(false), mixedG = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1].map(Boolean);
  function groups(ctx, t) {
    const a = Math.min(prog(t, T.b3 - 0.2, 0.5), fadeOut(t, T.scores - 0.3, 0.5));
    if (a <= 0) return;
    const shrink = ease(prog(t, T.b4 + 0.1, 0.8));
    [[tidyG, 60, 'tidy group', C.greenDeep], [mixedG, 540, 'mixed group', C.salmonDeep]].forEach(([g, x, label, col], gi) => {
      const k = pop(t, T.b3 - 0.1 + gi * 0.15, 0.6);
      if (k <= 0.01) return;
      const top = lerp(600, 560, shrink), hgt = lerp(400, 330, shrink);
      ctx.save(); ctx.translate(x + 240, top + 200); ctx.scale(k, k); ctx.translate(-x - 240, -top - 200);
      card(ctx, x, top, 480, hgt, { alpha: a });
      text(ctx, label, x + 30, top + 42, { font: F.semi(34), color: col, align: 'left', alpha: a });
      const pick = ease(prog(t, T.pick + gi * 0.25, 0.8)) * (1 - prog(t, T.b4, 0.6));
      g.forEach((left, i) => {
        const home = [x + 90 + (i % 4) * 100, top + 120 + Math.floor(i / 4) * 64];
        let pos = home;
        if (i < 2) pos = quad(home, [home[0], top - 80], [x + 170 + i * 140, top - 70], pick);
        let fill = left ? C.salmon : C.greenFill;
        let sx = 1;
        if (gi === 1 && i === 1 && t > T.coin - 0.1 && t < T.coin + 1.0) { const f = Math.cos((t - T.coin) * 14); sx = Math.max(0.1, Math.abs(f)); fill = f > 0 ? C.greenFill : C.salmon; }
        ctx.save(); ctx.translate(...pos); ctx.scale(sx, 1); ctx.translate(-pos[0], -pos[1]);
        tile(ctx, '', ...pos, { fill, w: 76, h: 46, alpha: a });
        ctx.restore();
      });
      if (pick > 0.05) {
        const y = top - 70, x1 = x + 170, x2 = x + 310;
        strokeOn(ctx, [[x1 + 40, y], [x2 - 40, y]], pick, C.muted, 3, a, [8, 8]);
        const resolved = gi === 0 ? prog(t, T.match - 0.2, 0.4) : prog(t, T.coin + 1.0, 0.4);
        qBubble(ctx, (x1 + x2) / 2, y - 48, pick * (1 - resolved) * a);
        if (gi === 0) tick(ctx, (x1 + x2) / 2, y - 48, prog(t, T.match - 0.2, 0.5) * (1 - prog(t, T.b4, 0.5)));
        else cross(ctx, (x1 + x2) / 2, y - 48, prog(t, T.coin + 1.0, 0.5) * (1 - prog(t, T.b4, 0.5)));
      }
      // Dial.
      const kd = pop(t, T.gini + 0.4 + gi * 0.2, 0.7);
      if (kd > 0.01) {
        const cx = x + 240, cy = 1060, R = 92;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(kd, kd); ctx.translate(-cx, -cy);
        card(ctx, x, 920, 480, 240, { alpha: a });
        ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = C.tile;
        ctx.beginPath(); ctx.arc(cx - 70, cy + 40, R, Math.PI, 2 * Math.PI); ctx.stroke();
        const v = gi === 0 ? 0 : 0.5 * back(prog(t, T.half - 0.2, 1.0, clamp)), ang = Math.PI + Math.PI * Math.max(0, v / 0.5);
        ctx.strokeStyle = C.lavender; ctx.beginPath(); ctx.arc(cx - 70, cy + 40, R, Math.PI, Math.max(Math.PI + 0.001, ang)); ctx.stroke();
        ctx.strokeStyle = C.lavDeep; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - 70, cy + 40); ctx.lineTo(cx - 70 + Math.cos(ang) * R * 0.78, cy + 40 + Math.sin(ang) * R * 0.78); ctx.stroke();
        ctx.fillStyle = C.lavDeep; ctx.beginPath(); ctx.arc(cx - 70, cy + 40, 9, 0, 6.28); ctx.fill();
        ctx.restore();
        const shown = prog(t, gi === 0 ? T.zero - 0.2 : T.half - 0.2, 0.4) * a;
        text(ctx, gi === 0 ? '0' : Math.min(v, 0.5).toFixed(1), x + 380, 1050, { font: F.monoBold(64), color: C.lavDeep, alpha: shown });
        text(ctx, gi === 0 ? 'perfectly tidy' : 'fifty-fifty', x + 380, 1110, { font: F.sans(28), color: C.muted, alpha: shown });
      }
    });
    // Title.
    const kg = prog(t, T.gini - 0.1, 0.6) * a;
    if (kg > 0) {
      text(ctx, 'Gini impurity', CX, 410, { font: F.semi(72), color: C.lavDeep, alpha: kg });
      text(ctx, "the chance two random picks don't match", CX, 470, { font: F.sans(32), color: C.muted, alpha: kg * prog(t, T.gini + 0.6, 0.5) });
    }
  }

  // ---------- beat 4: the search ----------
  const candidates = [['dark roast?', 0.46], ['in a city?', 0.43], ['gift box?', 0.47], ['< 3 months?', 0.24]];
  function search(ctx, t) {
    const a = Math.min(prog(t, T.scores - 0.1, 0.5), fadeOut(t, T.b5 - 0.2, 0.5));
    if (a <= 0) return;
    text(ctx, 'score for every question', CX, 420, { font: F.semi(46), color: C.ink, alpha: a });
    card(ctx, 60, 480, 960, 690, { alpha: a });
    const win_ = prog(t, T.lowest - 0.1, 0.5);
    candidates.forEach(([label, s], i) => {
      const x = 180 + i * 240, k = back(prog(t, T.scores + 0.2 + i * 0.25, 1.0, clamp)), hgt = 430 * (s / 0.5) * Math.max(0, k);
      const isWin = i === 3, fill = isWin ? lerp(0, 1, win_) > 0.5 ? C.teal : C.peach : C.peach;
      ctx.save(); ctx.globalAlpha = a * (isWin ? 1 : 1 - 0.5 * win_);
      ctx.fillStyle = C.tile; roundRect(ctx, x - 50, 560, 100, 440, 16); ctx.fill();
      ctx.fillStyle = fill; roundRect(ctx, x - 50, 1000 - hgt, 100, hgt, 16); ctx.fill(); ctx.restore();
      text(ctx, (s * clamp(k)).toFixed(2), x, 1000 - hgt - 30, { font: F.monoBold(34), color: isWin && win_ > 0.5 ? C.tealDeep : C.peachDeep, alpha: a * clamp(k * 2) * (isWin ? 1 : 1 - 0.5 * win_) });
      tile(ctx, label, x, 1080, { fill: isWin && win_ > 0.5 ? C.teal : C.blue, size: 28, alpha: a * (isWin ? 1 : 1 - 0.5 * win_) });
    });
    const kw = pop(t, T.lowest + 0.2, 0.6);
    if (kw > 0.01) tile(ctx, 'lowest score ✓', 900, 520, { fill: C.tealTint, color: C.tealDeep, size: 30, scale: kw, alpha: a });
  }

  // ---------- beat 5: the tree ----------
  const N = { root: [CX, 470], q2: [300, 720], stay1: [810, 720], stay2: [160, 970], cancel: [450, 970] };
  function tree(ctx, t, alpha = 1, s = 1) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.5), 1) * alpha;
    if (a <= 0) return;
    ctx.save(); ctx.translate(CX, 720); ctx.scale(s, s); ctx.translate(-CX, -720);
    const k1 = prog(t, T.b5 + 0.3, 0.8), k2 = prog(t, T.did - 0.2, 0.8);
    strokeOn(ctx, branch([CX - 60, 520], [N.q2[0], N.q2[1] - 50]), k1, C.teal, 10, a);
    strokeOn(ctx, branch([CX + 60, 520], [N.stay1[0], N.stay1[1] - 40]), k1, C.teal, 10, a);
    strokeOn(ctx, branch([N.q2[0] - 40, 770], [N.stay2[0], N.stay2[1] - 36]), k2, C.teal, 10, a);
    strokeOn(ctx, branch([N.q2[0] + 40, 770], [N.cancel[0], N.cancel[1] - 36]), k2, C.teal, 10, a);
    const trail = prog(t, T.when + 0.4, T.treeEnd - T.when - 0.2, clamp);
    if (trail > 0) strokeOn(ctx, [[CX, 360], ...branch([CX, 470], [N.q2[0], N.q2[1]]).slice(1), ...branch(N.q2, N.cancel).slice(1)], trail, C.lavDeep, 4, a, [10, 10]);
    bigCard(ctx, 'subscribed < 3 months?', ...N.root, { alpha: a, size: 38 });
    text(ctx, 'yes', 360, 585, { font: F.mono(28), color: C.muted, alpha: a * k1 }); text(ctx, 'no', 725, 585, { font: F.mono(28), color: C.muted, alpha: a * k1 });
    tile(ctx, 'stay', ...N.stay1, { fill: C.greenFill, color: C.greenDeep, size: 36, alpha: a, scale: pop(t, T.b5 + 0.9) });
    bigCard(ctx, 'skipped a delivery?', ...N.q2, { alpha: a, size: 32, outline: C.peach, scale: pop(t, T.did - 0.3), typed: prog(t, T.did - 0.1, 1.0, clamp) });
    text(ctx, 'no', 185, 850, { font: F.mono(26), color: C.muted, alpha: a * k2 }); text(ctx, 'yes', 420, 850, { font: F.mono(26), color: C.muted, alpha: a * k2 });
    tile(ctx, 'stay', ...N.stay2, { fill: C.greenFill, color: C.greenDeep, size: 36, alpha: a, scale: pop(t, T.did + 0.6) });
    const lit = win(t, T.treeEnd - 0.2, T.treeEnd + 1.4, 0.2);
    tile(ctx, 'cancel', ...N.cancel, { fill: C.salmon, color: C.ink, size: 36, alpha: a, scale: pop(t, T.did + 0.8) * (1 + 0.12 * lit), ring: lit > 0.2 ? C.salmonDeep : null });
    // The new customer travelling down.
    if (t > T.when - 0.2 && t < T.b6 + 0.3) {
      const k = prog(t, T.when + 0.4, T.treeEnd - T.when - 0.2, clamp);
      const path = [[CX, 360], ...branch([CX, 470], N.q2).slice(1), ...branch(N.q2, N.cancel).slice(1)];
      const idx = Math.min(path.length - 1, Math.floor(k * (path.length - 1)));
      tile(ctx, 'new', ...path[idx], { fill: C.lavender, color: C.ink, size: 30, alpha: a * fadeOut(t, T.b6, 0.3), scale: pop(t, T.when - 0.2, 0.5) });
    }
    ctx.restore();
  }

  // ---------- beat 6: random forest ----------
  function forest(ctx, t) {
    const a = fadeOut(t, E.duration + 0.3, 0.5);
    if (t < T.b6 - 0.1 || a <= 0) return;
    // The tree shrinks into a card, then stacks.
    const n = Math.round(lerp(1, 14, ease(prog(t, T.grow - 0.2, 1.6))));
    const shrink = ease(prog(t, T.b6, 0.9));
    if (t < T.grow) { tree(ctx, t, 1 - prog(t, T.grow - 0.4, 0.4), lerp(1, 0.55, shrink)); const kq = win(t, T.memorise - 0.2, T.grow - 0.3, 0.3);
      if (kq > 0) {
        // Little scribbles sprouting from the leaves: the tree memorising noise.
        [[331, 878], [490, 878], [688, 742]].forEach(([lx, ly], li) => {
          for (let j = 0; j < 5; j++) {
            const pts = [[lx, ly]]; for (let q = 1; q <= 6; q++) pts.push([lx + (j - 2) * q * 7 + Math.sin(q * 2.3 + j + li) * 9, ly + q * 14]);
            strokeOn(ctx, pts, prog(t, T.memorise - 0.2 + j * 0.08, 0.6), C.salmonDeep, 3, kq);
          }
        });
        tile(ctx, 'quirks', 840, 980, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: kq, scale: pop(t, T.memorise, 0.5) });
      } }
    if (t > T.grow - 0.4) {
      const cx = CX, base = 860;
      for (let i = 0; i < n; i++) {
        const y = base - i * 22, k = pop(t, T.grow - 0.2 + i * 0.11, 0.5);
        if (k <= 0.01) continue;
        ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, y); ctx.scale(k, k);
        ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(230, 0); ctx.lineTo(0, 70); ctx.lineTo(-230, 0); ctx.closePath();
        ctx.fillStyle = i % 2 ? '#9ACEC8' : C.teal; ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(-50 + (i % 3) * 8, 10); ctx.moveTo(0, -30); ctx.lineTo(55 - (i % 4) * 6, 12); ctx.stroke();
        ctx.restore();
      }
      const kc = prog(t, T.grow, 1.6, clamp);
      tile(ctx, `× ${Math.round(100 * kc)} trees`, 840, 600, { fill: C.peach, color: C.ink, size: 32, alpha: a * prog(t, T.grow, 0.4), scale: pop(t, T.grow, 0.5) });
      // Votes into the tally.
      const kv = prog(t, T.vote - 0.3, 0.5) * a;
      if (kv > 0) {
        card(ctx, 90, 1000, 900, 170, { alpha: kv });
        const f = prog(t, T.vote, 1.6, clamp);
        [['cancel', 83, C.salmon, C.salmonDeep, 1050], ['stay', 17, C.greenFill, C.greenDeep, 1115]].forEach(([label, v, fill, deep, y]) => {
          text(ctx, label, 130, y, { font: F.semi(32), color: deep, align: 'left', alpha: kv });
          ctx.save(); ctx.globalAlpha = kv; ctx.fillStyle = C.tile; roundRect(ctx, 260, y - 13, 600, 26, 13); ctx.fill();
          ctx.fillStyle = fill; roundRect(ctx, 260, y - 13, Math.max(26, 600 * (v / 100) * easeOut(f)), 26, 13); ctx.fill(); ctx.restore();
          text(ctx, String(Math.round(v * f)), 950, y, { font: F.monoBold(34), color: deep, align: 'right', alpha: kv });
        });
        for (let i = 0; i < 10; i++) { const k = ease(prog(t, T.vote - 0.2 + i * 0.12, 0.7)); if (k > 0 && k < 1) tile(ctx, '', ...quad([cx + (i - 5) * 30, 820], [cx, 900], [400 + (i % 5) * 80, i < 8 ? 1050 : 1115], k), { fill: i < 8 ? C.salmon : C.greenFill, w: 30, h: 22, alpha: a }); }
      }
      const kr = pop(t, T.random - 0.1, 0.6);
      if (kr > 0.01) { ctx.save(); ctx.translate(CX, 420); ctx.scale(kr, kr); text(ctx, 'Random forest', 0, 0, { font: F.semi(80), color: C.lavDeep, alpha: a }); ctx.restore(); }
    }
  }

  window.SCENE = {
    title: 'Decision trees',
    takeaway: 'Ask the question that tidies things up most. Then ask again.',
    section(t) {
      if (t < T.b2) return 'Decision trees';
      if (t < T.b3) return 'The first question';
      if (t < T.gini - 0.3) return 'How tidy?';
      if (t < T.b5) return 'Gini impurity';
      if (t < T.b6) return 'The tree';
      return 'Random forest';
    },
    sectionAlpha(t) {
      const cuts = [T.b2, T.b3, T.gini - 0.3, T.b5, T.b6];
      return cuts.reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1);
    },
    keywords: { green: C.greenDeep, red: C.salmonDeep, stayed: C.greenDeep, cancel: C.salmonDeep, mess: C.salmonDeep, tidy: C.greenDeep, tidier: C.greenDeep, gini: C.lavDeep, impurity: C.lavDeep, zero: C.lavDeep, half: C.lavDeep, lowest: C.tealDeep, vote: C.tealDeep, forest: C.lavDeep, coffee: C.peachDeep, match: C.greenDeep },
    draw(ctx, t) {
      intro(ctx, t);
      customers(ctx, t);
      groups(ctx, t);
      search(ctx, t);
      if (t < T.b6) tree(ctx, t);
      forest(ctx, t);
    },
  };
})();
