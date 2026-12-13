/* Guestbook characters: small full-body pixel people (20 × 46 pixels). A visitor builds one from parts —
   hairstyle and colour, skin, glasses or beard, top, bottoms, shoes and their colours — and it is drawn
   outlined in a darker shade of what it borders and lightly shaded, like a dress-up game sprite.
   The character is saved with the message as a 10-character code (guestbook-avatar.sql). */
window.GB_FACES = (() => {
  const W = 20, H = 46;
  // the parts a visitor combines; a character is saved as one short code: one base-36 digit per part, in this order
  const CLOTH = [
    ['블랙', '#151515'], ['화이트', '#f2f2ee'], ['그레이', '#9da0a6'], ['연청', '#a9c3dc'], ['진청', '#5f86b5'], ['네이비', '#24304f'],
    ['레드', '#b2332c'], ['핑크', '#f3a6bf'], ['그린', '#4f7a4a'], ['카키', '#8a8456'], ['베이지', '#d9cdb4'], ['브라운', '#6b4a32'],
  ];
  const PARTS = [
    { key: 'hair', label: '헤어', options: [['긴 머리', 'long'], ['단발', 'bob'], ['짧은 머리', 'short'], ['양갈래 번', 'buns'], ['곱슬', 'curly'], ['포니테일', 'pony'], ['캡모자', 'cap'], ['고양이 비니', 'cat']] },
    { key: 'hc', label: '머리색', color: true, options: [['블랙', '#1d1a1a'], ['다크브라운', '#3a2a22'], ['브라운', '#6b4026'], ['밤색', '#8a5a32'], ['금발', '#f3d36b'], ['핑크', '#f2a7c6'], ['실버', '#c9c9cf'], ['레드', '#b0432e']] },
    { key: 'skin', label: '피부', color: true, options: [['밝은', '#f6d2b4'], ['중간', '#ebbd97'], ['태닝', '#d89a6a'], ['딥', '#9a6040']] },
    { key: 'acc', label: '포인트', options: [['없음', ''], ['안경', 'glasses'], ['수염', 'beard']] },
    { key: 'top', label: '상의', options: [['티셔츠', 'tee'], ['로고 티', 'logo'], ['긴팔', 'long'], ['후드', 'hoodie'], ['크롭', 'crop'], ['나시', 'tank']] },
    { key: 'tc', label: '상의 색', color: true, options: CLOTH },
    { key: 'bottom', label: '하의', options: [['와이드 팬츠', 'wide'], ['빈티지 청바지', 'rips'], ['카고', 'cargo'], ['미니스커트', 'skirt']] },
    { key: 'bc', label: '하의 색', color: true, options: CLOTH },
    { key: 'shoes', label: '신발', options: [['스니커즈', 'sneaker'], ['샌들', 'sandal'], ['부츠', 'boot']] },
    { key: 'sc', label: '신발 색', color: true, options: [['블랙', '#1a1a1a'], ['화이트', '#f4f4f4'], ['브라운', '#5a3a26']] },
  ];
  const DEFAULT = [0, 4, 1, 0, 1, 0, 1, 3, 1, 0];   // long blonde hair, black logo tee, ripped light jeans, black sandals
  const decode = code => {
    const s = String(code || '');
    if (s.length !== PARTS.length) return null;
    const a = [...s].map(ch => parseInt(ch, 36));
    return a.every((v, i) => v >= 0 && v < PARTS[i].options.length) ? a : null;
  };
  const encode = a => a.map(v => v.toString(36)).join('');
  const spec = a => {
    const v = k => { const i = PARTS.findIndex(p => p.key === k); return PARTS[i].options[a[i]][1]; };
    const top = v('top'), bottom = v('bottom'), acc = v('acc');
    return { hair: v('hair'), hc: v('hc'), skin: v('skin'), glasses: acc === 'glasses', beard: acc === 'beard',
      top: top === 'logo' ? 'tee' : top, logo: top === 'logo', tc: v('tc'),
      bottom: bottom === 'rips' ? 'wide' : bottom, rips: bottom === 'rips', bc: v('bc'),
      shoes: v('shoes'), sc: v('sc'), hat: v('hair') === 'cat' ? '#2b2b2b' : '#151515' };
  };

  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (c, t, k) => '#' + hex(c).map((v, i) => Math.round(v + (t[i] - v) * k).toString(16).padStart(2, '0')).join('');
  const dark = (c, k) => mix(c, [20, 12, 10], k), light = (c, k) => mix(c, [255, 255, 255], k);

  function build(p) {
    const g = Array.from({ length: H }, () => Array(W).fill(null));
    const put = (x, y, c, part) => { y += 1; if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = { c, part }; };
    const rect = (x0, y0, x1, y1, c, part) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, c, part); };
    const S = p.skin, HC = p.hc, T = p.tc, B = p.bc;

    // hair behind the head
    if (p.hair === 'long') rect(5, 3, 14, 13, HC, 'hair');
    if (p.hair === 'bob') rect(5, 3, 14, 12, HC, 'hair');
    if (p.hair === 'curly') { rect(4, 3, 15, 12, HC, 'hair'); }
    if (p.hair === 'pony') { rect(14, 4, 15, 5, dark(HC, .3), 'hair'); rect(15, 6, 16, 15, HC, 'hair'); put(15, 16, HC, 'hair'); }
    if (p.hair === 'cat') rect(5, 4, 14, 16, HC, 'hair');

    // body: arms and legs first (clothes go over them)
    rect(3, 15, 4, 27, S, 'skin'); rect(15, 15, 16, 27, S, 'skin');
    rect(6, 25, 8, 39, S, 'skin'); rect(11, 25, 13, 39, S, 'skin');
    rect(8, 14, 11, 14, S, 'skin');   // neck
    // head
    rect(7, 3, 12, 3, S, 'skin'); rect(6, 4, 13, 11, S, 'skin'); rect(7, 12, 12, 12, S, 'skin'); rect(8, 13, 11, 13, S, 'skin');
    put(5, 8, S, 'skin'); put(14, 8, S, 'skin');   // ears

    // top
    const torso = (y1) => { rect(5, 15, 14, y1, T, 'top'); };
    if (p.top === 'tee') { torso(24); rect(3, 15, 4, 18, T, 'top'); rect(15, 15, 16, 18, T, 'top'); }
    if (p.top === 'long') { torso(24); rect(3, 15, 4, 25, T, 'top'); rect(15, 15, 16, 25, T, 'top'); }
    if (p.top === 'hoodie') {
      torso(25); rect(3, 15, 4, 25, T, 'top'); rect(15, 15, 16, 25, T, 'top');
      rect(7, 14, 12, 14, dark(T, .25), 'top');            // hood around the neck
      put(8, 16, light(T, .5), 'top'); put(11, 16, light(T, .5), 'top'); put(8, 17, light(T, .5), 'top'); put(11, 17, light(T, .5), 'top');   // strings
      rect(7, 21, 12, 22, dark(T, .15), 'top');            // pocket
    }
    if (p.top === 'crop') { rect(5, 15, 14, 21, T, 'top'); rect(3, 15, 4, 17, T, 'top'); rect(15, 15, 16, 17, T, 'top'); rect(6, 22, 13, 23, S, 'skin'); }
    if (p.top === 'tank') { rect(6, 16, 13, 24, T, 'top'); put(7, 15, T, 'top'); put(12, 15, T, 'top'); rect(5, 15, 5, 15, S, 'skin'); rect(14, 15, 14, 15, S, 'skin'); }
    if (p.logo) {   // a small heart and a scribbled word on the chest
      put(9, 17, '#c8323a', 'top'); put(10, 17, '#2a4fa0', 'top'); put(9, 18, '#c8323a', 'top'); put(10, 18, '#c8323a', 'top');
      [[7, 20], [8, 20], [9, 21], [10, 20], [11, 21], [12, 20], [7, 22], [9, 22], [10, 22], [12, 22]].forEach(([x, y]) => put(x, y, '#d8d8d8', 'top'));
    }

    // bottoms
    const legs = (c, part, top = 25) => {
      rect(5, top, 14, 32, c, part);
      rect(4, 33, 8, 39, c, part); rect(11, 33, 15, 39, c, part);
    };
    if (p.bottom === 'wide') {
      legs(B, 'bottom', p.top === 'crop' ? 24 : 25);
      put(9, 27, dark(B, .25), 'bottom'); put(9, 28, dark(B, .25), 'bottom'); rect(9, 29, 10, 32, dark(B, .2), 'bottom');   // fly and seam
      if (p.rips) { put(5, 34, light(B, .65), 'bottom'); put(6, 34, light(B, .65), 'bottom'); put(13, 35, light(B, .65), 'bottom'); put(14, 35, light(B, .6), 'bottom'); put(6, 35, '#c98a5a', 'bottom'); }
    }
    if (p.bottom === 'cargo') {
      legs(B, 'bottom', p.top === 'crop' ? 24 : 25);
      rect(4, 31, 5, 33, dark(B, .25), 'bottom'); rect(14, 31, 15, 33, dark(B, .25), 'bottom');   // side pockets
      rect(9, 29, 10, 32, dark(B, .2), 'bottom');
    }
    if (p.bottom === 'skirt') { rect(5, 25, 14, 28, B, 'bottom'); rect(4, 29, 15, 30, B, 'bottom'); rect(5, 29, 5, 29, dark(B, .2), 'bottom'); put(9, 29, dark(B, .2), 'bottom'); put(13, 29, dark(B, .2), 'bottom'); }

    // shoes
    const SC = p.sc;
    if (p.shoes === 'sneaker') { rect(4, 40, 8, 41, SC, 'shoe'); rect(11, 40, 15, 41, SC, 'shoe'); rect(4, 41, 8, 41, dark(SC, .35), 'shoe'); rect(11, 41, 15, 41, dark(SC, .35), 'shoe'); }
    if (p.shoes === 'sandal') { rect(5, 40, 8, 40, S, 'skin'); rect(11, 40, 14, 40, S, 'skin'); rect(4, 41, 8, 41, SC, 'shoe'); rect(11, 41, 15, 41, SC, 'shoe'); put(6, 40, SC, 'shoe'); put(13, 40, SC, 'shoe'); }
    if (p.shoes === 'boot') { rect(5, 34, 8, 41, SC, 'shoe'); rect(11, 34, 14, 41, SC, 'shoe'); put(4, 41, SC, 'shoe'); put(15, 41, SC, 'shoe'); }

    // hair in front: fringe and strands that fall over the shoulders
    if (p.hair === 'long') {
      rect(7, 2, 12, 2, HC, 'hair'); rect(6, 3, 13, 5, HC, 'hair'); put(6, 6, HC, 'hair'); put(13, 6, HC, 'hair'); put(7, 6, HC, 'hair');
      rect(5, 6, 5, 21, HC, 'hair'); rect(6, 13, 6, 20, HC, 'hair'); rect(14, 6, 14, 21, HC, 'hair'); rect(13, 13, 13, 20, HC, 'hair');
      put(9, 2, dark(HC, .45), 'hair'); put(9, 3, dark(HC, .3), 'hair');   // darker roots at the parting
    }
    if (p.hair === 'bob') { rect(7, 2, 12, 2, HC, 'hair'); rect(6, 3, 13, 6, HC, 'hair'); rect(5, 5, 5, 12, HC, 'hair'); rect(14, 5, 14, 12, HC, 'hair'); put(6, 12, HC, 'hair'); put(13, 12, HC, 'hair'); }
    if (p.hair === 'short' || p.hair === 'pony') {
      rect(7, 2, 12, 2, HC, 'hair'); rect(6, 3, 13, 4, HC, 'hair'); put(6, 5, HC, 'hair'); put(7, 5, HC, 'hair'); rect(10, 5, 13, 5, HC, 'hair');
      put(6, 6, HC, 'hair'); put(13, 6, HC, 'hair'); put(6, 7, HC, 'hair'); put(13, 7, HC, 'hair');
    }
    if (p.hair === 'buns') {
      rect(3, 1, 5, 3, HC, 'hair'); rect(14, 1, 16, 3, HC, 'hair');
      rect(7, 2, 12, 2, HC, 'hair'); rect(6, 3, 13, 4, HC, 'hair'); rect(6, 5, 8, 5, HC, 'hair'); rect(11, 5, 13, 5, HC, 'hair');
      rect(6, 6, 6, 10, HC, 'hair'); rect(13, 6, 13, 10, HC, 'hair');
    }
    if (p.hair === 'curly') {
      [6, 7, 9, 10, 12, 13].forEach(x => put(x, 1, HC, 'hair'));
      rect(5, 2, 14, 5, HC, 'hair'); put(6, 6, HC, 'hair'); put(13, 6, HC, 'hair'); rect(4, 6, 5, 12, HC, 'hair'); rect(14, 6, 15, 12, HC, 'hair');
      [[7, 3], [10, 2], [12, 4], [6, 5], [14, 8], [4, 10]].forEach(([x, y]) => put(x, y, light(HC, .25), 'hair'));   // curls catch the light
    }
    if (p.hair === 'cap') {
      rect(6, 1, 13, 4, p.hat, 'hat'); put(9, 0, p.hat, 'hat'); put(10, 0, p.hat, 'hat');
      rect(4, 5, 13, 5, dark(p.hat, .1), 'hat'); rect(4, 5, 6, 5, light(p.hat, .2), 'hat');   // brim, turned a little forward
      rect(6, 6, 6, 8, HC, 'hair'); rect(13, 6, 13, 8, HC, 'hair');
      put(11, 2, '#f2f2f2', 'hat'); put(12, 2, '#f2f2f2', 'hat');   // a small logo
    }
    if (p.hair === 'cat') {
      rect(5, 2, 14, 5, p.hat, 'hat'); rect(5, 5, 14, 5, light(p.hat, .2), 'hat');   // beanie with a folded cuff
      put(5, 0, p.hat, 'hat'); put(5, 1, p.hat, 'hat'); put(6, 1, p.hat, 'hat'); put(14, 0, p.hat, 'hat'); put(14, 1, p.hat, 'hat'); put(13, 1, p.hat, 'hat');   // ears
      rect(6, 6, 13, 6, HC, 'hair'); rect(5, 6, 5, 18, HC, 'hair'); rect(14, 6, 14, 18, HC, 'hair');
    }

    // face
    const lum = hex(HC).reduce((a, v, i) => a + v * [.3, .59, .11][i], 0) / 255;
    const EYE = '#2b1c16', BROW = dark(HC, lum > .5 ? .5 : .1);
    rect(7, 7, 8, 7, BROW, 'face'); rect(11, 7, 12, 7, BROW, 'face');
    rect(7, 8, 8, 9, EYE, 'face'); rect(11, 8, 12, 9, EYE, 'face');
    put(7, 8, '#ffffff', 'face'); put(11, 8, '#ffffff', 'face');   // a glint
    put(10, 10, dark(S, .18), 'face');   // nose
    rect(9, 11, 10, 11, '#c96d66', 'face');   // mouth
    put(6, 10, mix(S, [236, 120, 120], .35), 'face'); put(13, 10, mix(S, [236, 120, 120], .35), 'face');   // blush
    if (p.glasses) {   // a thin frame: a bar over the eyes, the sides and the bridge — no bottom rim, so it doesn't read as a mask
      const F = '#3a3433';
      rect(6, 7, 13, 7, F, 'face'); put(6, 8, F, 'face'); put(13, 8, F, 'face'); put(9, 8, F, 'face'); put(10, 8, F, 'face');
      put(6, 9, F, 'face'); put(13, 9, F, 'face');
    }
    if (p.beard) {
      rect(7, 11, 8, 12, HC, 'hair'); rect(11, 11, 12, 11, HC, 'hair'); rect(7, 12, 12, 12, HC, 'hair'); rect(8, 13, 11, 13, HC, 'hair');
      rect(9, 11, 10, 11, '#b8645e', 'face'); rect(8, 10, 11, 10, HC, 'hair');   // moustache over the mouth
    }

    // shading: light comes from the left — the left edge of each part a little lighter, the right edge darker
    const out = g.map(r => r.map(c => c && { ...c }));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g[y][x]; if (!c || c.part === 'face') continue;
      const R = g[y][x + 1], L = g[y][x - 1], D = g[y + 1] && g[y + 1][x];
      if (!R || R.part !== c.part) out[y][x].c = dark(c.c, .16);
      else if (!L || L.part !== c.part) out[y][x].c = light(c.c, .14);
      if (D && D.part !== c.part && D.part !== 'face' && c.part !== 'skin') out[y][x].c = dark(out[y][x].c, .14);   // a seam where one part meets another
    }
    // outline: every empty pixel next to the figure takes a deep shade of what it touches
    const line = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (g[y][x]) continue;
      const n = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([dx, dy]) => g[y + dy] && g[y + dy][x + dx]).find(Boolean);
      if (n) line.push([x, y, dark(n.c, .62)]);
    }
    line.forEach(([x, y, c]) => { out[y][x] = { c, part: 'line' }; });
    return out;
  }

  // one path per colour, made of 1×1 squares
  const cache = new Map();
  const paths = a => {
    const code = encode(a);
    if (!cache.has(code)) {
      const byColor = new Map();
      build(spec(a)).forEach((r, y) => r.forEach((c, x) => { if (c) byColor.set(c.c, (byColor.get(c.c) || '') + `M${x} ${y}h1v1h-1z`); }));
      cache.set(code, [...byColor].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join(''));
    }
    return cache.get(code);
  };
  // svg(code or parts array, height in px): a code that doesn't parse draws nothing
  const svg = (look, h = 92) => {
    const a = Array.isArray(look) ? look : decode(look); if (!a) return '';
    return `<svg class="face" viewBox="0 0 ${W} ${H}" width="${(h * W / H).toFixed(1)}" height="${h}" shape-rendering="crispEdges" aria-hidden="true">${paths(a)}</svg>`;
  };
  const random = () => PARTS.map(p => Math.floor(Math.random() * p.options.length));
  return { parts: PARTS, DEFAULT, decode, encode, random, svg };
})();
