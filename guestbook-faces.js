/* Guestbook characters: chunky pixel avatars (36 × 43 pixels) — a big round head with glossy hair, big eyes
   and blush on a small stubby body, every part outlined in a deep shade, like a dress-up game sprite.
   A visitor builds one from parts (hairstyle and colour, skin, glasses / sunglasses / headphones / beard,
   top, bottoms, shoes and their colours); it is saved with the message as a 10-character code
   (one base-36 digit per part, guestbook-avatar.sql). New options only ever go at the end of a list,
   so codes already saved keep drawing the same choices. */
window.GB_FACES = (() => {
  const W = 36, H = 43;
  const CLOTH = [
    ['블랙', '#1c1c1f'], ['화이트', '#f2f2ee'], ['그레이', '#9da0a6'], ['연청', '#a9c3dc'], ['진청', '#5f86b5'], ['네이비', '#24304f'],
    ['레드', '#c8332c'], ['핑크', '#f3a6bf'], ['그린', '#8fc957'], ['카키', '#8a8456'], ['베이지', '#d9cdb4'], ['브라운', '#6b4a32'],
  ];
  const PARTS = [
    { key: 'hair', label: '헤어', options: [['긴 머리', 'long'], ['단발', 'bob'], ['짧은 머리', 'short'], ['양갈래 번', 'buns'], ['곱슬', 'curly'], ['포니테일', 'pony'], ['캡모자', 'cap'], ['고양이 비니', 'cat'], ['삐죽 머리', 'spiky']] },
    { key: 'hc', label: '머리색', color: true, options: [['블랙', '#2a2a2e'], ['다크브라운', '#4a3328'], ['브라운', '#7a4a2a'], ['밤색', '#9a6438'], ['금발', '#f3d36b'], ['핑크', '#f2a7c6'], ['실버', '#cfd0d6'], ['레드', '#b8452e']] },
    { key: 'skin', label: '피부', color: true, options: [['밝은', '#fde3d3'], ['중간', '#f3c9a6'], ['태닝', '#dca274'], ['딥', '#a46a46']] },
    { key: 'acc', label: '포인트', options: [['없음', ''], ['안경', 'glasses'], ['수염', 'beard'], ['선글라스', 'shades'], ['헤드폰', 'phones']] },
    { key: 'top', label: '상의', options: [['티셔츠', 'tee'], ['로고 티', 'logo'], ['긴팔', 'long'], ['후드', 'hoodie'], ['크롭', 'crop'], ['나시', 'tank']] },
    { key: 'tc', label: '상의 색', color: true, options: CLOTH },
    { key: 'bottom', label: '하의', options: [['와이드 팬츠', 'wide'], ['빈티지 청바지', 'rips'], ['카고', 'cargo'], ['미니스커트', 'skirt']] },
    { key: 'bc', label: '하의 색', color: true, options: CLOTH },
    { key: 'shoes', label: '신발', options: [['스니커즈', 'sneaker'], ['샌들', 'sandal'], ['부츠', 'boot']] },
    { key: 'sc', label: '신발 색', color: true, options: [['블랙', '#1a1a1a'], ['화이트', '#f4f4f4'], ['브라운', '#5a3a26']] },
  ];
  // the maker's tabs: which parts each shows (style tiles, then colour swatches) and the part of the body its tiles show
  const TABS = [
    { label: '헤어', parts: ['hair', 'hc'], view: [2, -1, 32, 29] },
    { label: '얼굴', parts: ['acc', 'skin'], view: [2, 3, 32, 26] },
    { label: '상의', parts: ['top', 'tc'], view: [5, 22, 26, 15] },
    { label: '하의', parts: ['bottom', 'bc'], view: [5, 29, 26, 14] },
    { label: '신발', parts: ['shoes', 'sc'], view: [7, 33, 22, 10] },
  ];
  const DEFAULT = [8, 0, 0, 4, 3, 6, 0, 0, 0, 1];   // spiky black hair, headphones, red hoodie, black pants, white sneakers
  const decode = code => {
    const s = String(code || '');
    if (s.length !== PARTS.length) return null;
    const a = [...s].map(ch => parseInt(ch, 36));
    return a.every((v, i) => v >= 0 && v < PARTS[i].options.length) ? a : null;
  };
  const encode = a => a.map(v => v.toString(36)).join('');
  const val = (a, k) => { const i = PARTS.findIndex(p => p.key === k); return PARTS[i].options[a[i]][1]; };

  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (c, t, k) => '#' + hex(c).map((v, i) => Math.round(v + (t[i] - v) * k).toString(16).padStart(2, '0')).join('');
  const dark = (c, k) => mix(c, [26, 16, 22], k), light = (c, k) => mix(c, [255, 255, 255], k);
  const lum = c => hex(c).reduce((s, v, i) => s + v * [.3, .59, .11][i], 0) / 255;

  function build(a) {
    const hair = val(a, 'hair'), HC = val(a, 'hc'), S = val(a, 'skin'), acc = val(a, 'acc');
    const topV = val(a, 'top'), T = val(a, 'tc'), botV = val(a, 'bottom'), B = val(a, 'bc'), shoes = val(a, 'shoes'), SC = val(a, 'sc');
    const g = Array.from({ length: H }, () => Array(W).fill(null));
    let z = 0;
    const put = (x, y, c, part) => { if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = { c, part, z }; };
    const each = (test, c, part, clip) => { z++; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (test(x + .5, y + .5) && (!clip || clip(x, y))) put(x, y, typeof c === 'function' ? c(x, y) : c, part); };
    const ell = (cx, cy, rx, ry, c, part, clip) => each((x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, c, part, clip);
    const rect = (x0, y0, x1, y1, c, part) => { z++; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y, c, part); };
    const poly = (pts, c, part) => each((x, y) => {
      let inside = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }, c, part);
    const inHead = (x, y) => ((x + .5 - 18) / 10.5) ** 2 + ((y + .5 - 17) / 9.5) ** 2 <= 1;

    // ---- hair behind the head
    if (hair === 'long') { ell(18, 17, 12.4, 11.5, HC, 'hairB'); poly([[6, 16], [30, 16], [31, 33], [26, 34], [10, 34], [5, 33]], HC, 'hairB'); }
    if (hair === 'bob') ell(18, 17.5, 12.6, 11.2, HC, 'hairB');
    if (hair === 'pony') { ell(30.5, 22, 3.2, 7.5, HC, 'hairB'); ell(29, 13, 2, 2, dark(HC, .35), 'hairB'); }
    if (hair === 'buns') { ell(8, 7.5, 4.2, 4.2, HC, 'bun'); ell(28, 7.5, 4.2, 4.2, HC, 'bun'); }
    if (hair === 'curly') ell(18, 17, 13, 11.5, HC, 'hairB');
    if (hair === 'cat') poly([[6, 14], [30, 14], [31, 30], [5, 30]], HC, 'hairB');

    // ---- body: legs, arms, then clothes
    const pants = botV !== 'skirt';
    rect(13, 34, 17, 38, pants ? B : S, pants ? 'pants' : 'leg'); rect(19, 34, 23, 38, pants ? B : S, pants ? 'pants' : 'leg');
    const sleeve = topV === 'long' || topV === 'hoodie';
    ell(10.6, 30.3, 2.1, 3.6, sleeve ? T : S, sleeve ? 'top' : 'arm'); ell(25.4, 30.3, 2.1, 3.6, sleeve ? T : S, sleeve ? 'top' : 'arm');
    if (topV === 'tee' || topV === 'logo' || topV === 'crop') { ell(10.8, 28.2, 2.4, 2.1, T, 'top'); ell(25.2, 28.2, 2.4, 2.1, T, 'top'); }
    ell(10.4, 33.8, 1.9, 1.8, S, 'hand'); ell(25.6, 33.8, 1.9, 1.8, S, 'hand');
    // top
    if (topV === 'tank') { poly([[13, 26], [23, 26], [24.5, 34.5], [11.5, 34.5]], T, 'top'); }
    else if (topV === 'crop') { poly([[12, 26], [24, 26], [24.6, 31.5], [11.4, 31.5]], T, 'top'); rect(12, 31, 23, 33, S, 'belly'); }
    else poly([[12, 26], [24, 26], [25, 34.5], [11, 34.5]], T, 'top');
    if (topV === 'tank') { rect(11, 26, 12, 27, S, 'arm'); rect(24, 26, 25, 27, S, 'arm'); }
    if (topV === 'hoodie') {
      z++;
      for (let y = 28; y <= 33; y++) put(18, y, dark(T, .45), 'top');                     // zip
      [[15, 27], [15, 28], [21, 27], [21, 28]].forEach(([x, y]) => put(x, y, light(T, .7), 'top'));   // strings
      ell(18, 26.3, 6.4, 1.9, light(T, .55), 'hood');                                    // hood around the neck
      rect(13, 32, 16, 33, dark(T, .18), 'top'); rect(20, 32, 23, 33, dark(T, .18), 'top');   // pockets
    }
    if (topV === 'logo') {
      z++;
      [[17, 28], [19, 28], [16, 29], [17, 29], [18, 29], [19, 29], [20, 29], [17, 30], [18, 30], [19, 30], [18, 31]].forEach(([x, y]) => put(x, y, '#e0464f', 'top'));
      [[14, 32], [15, 33], [16, 32], [17, 33], [18, 32], [19, 33], [20, 32], [21, 33], [22, 32]].forEach(([x, y]) => put(x, y, light(T, .75), 'top'));
    }
    // bottoms
    if (pants) {
      rect(12, 33, 24, 35, B, 'pants'); rect(12, 36, 17, 38, B, 'pants'); rect(19, 36, 24, 38, B, 'pants');
      z++; put(18, 35, dark(B, .35), 'pants');
      if (botV === 'rips') { rect(13, 36, 15, 36, light(B, .7), 'pants'); put(14, 37, mix(S, [0, 0, 0], .1), 'pants'); rect(21, 37, 23, 37, light(B, .7), 'pants'); }
      if (botV === 'cargo') { rect(12, 35, 13, 36, dark(B, .25), 'pants'); rect(23, 35, 24, 36, dark(B, .25), 'pants'); }
    } else {
      poly([[12, 32.5], [24, 32.5], [26.5, 37], [9.5, 37]], B, 'skirt');
      z++; put(14, 36, dark(B, .22), 'skirt'); put(18, 36, dark(B, .22), 'skirt'); put(22, 36, dark(B, .22), 'skirt');
    }
    // shoes
    if (shoes === 'boot') { rect(13, 36, 17, 40, SC, 'shoeL'); rect(19, 36, 23, 40, SC, 'shoeR'); ell(14.5, 40, 3.2, 1.5, SC, 'shoeL'); ell(21.5, 40, 3.2, 1.5, SC, 'shoeR'); }
    else if (shoes === 'sandal') {
      rect(13, 38, 17, 39, S, 'leg'); rect(19, 38, 23, 39, S, 'leg');
      ell(14.6, 40.2, 3.4, 1.2, SC, 'shoeL'); ell(21.4, 40.2, 3.4, 1.2, SC, 'shoeR');
      z++; rect(13, 38, 17, 38, SC, 'shoeL'); rect(19, 38, 23, 38, SC, 'shoeR');
    } else {
      ell(14.4, 39.6, 3.6, 1.9, SC, 'shoeL', (x, y) => y <= 40); ell(21.6, 39.6, 3.6, 1.9, SC, 'shoeR', (x, y) => y <= 40);
      z++; rect(11, 40, 17, 40, dark(SC, .3), 'shoeL'); rect(19, 40, 25, 40, dark(SC, .3), 'shoeR');   // soles
      put(13, 39, '#3b6fd8', 'shoeL'); put(20, 39, '#3b6fd8', 'shoeR'); put(14, 39, '#e0464f', 'shoeL'); put(21, 39, '#e0464f', 'shoeR');
    }

    // ---- head and face
    ell(18, 17, 10.5, 9.5, S, 'skin');
    ell(7.6, 18.5, 1.3, 1.8, S, 'ear'); ell(28.4, 18.5, 1.3, 1.8, S, 'ear');
    const EYE = '#2c1c24';
    z++;
    rect(12, 17, 14, 20, EYE, 'face'); rect(22, 17, 24, 20, EYE, 'face');
    rect(11, 16, 14, 16, EYE, 'face'); rect(22, 16, 25, 16, EYE, 'face');          // lashes
    put(12, 17, '#ffffff', 'face'); put(22, 17, '#ffffff', 'face'); put(14, 19, '#ffffff', 'face'); put(24, 19, '#ffffff', 'face');
    put(13, 20, mix(EYE, [120, 80, 70], .5), 'face'); put(23, 20, mix(EYE, [120, 80, 70], .5), 'face');
    rect(17, 23, 18, 23, '#b85a5a', 'face');                                          // mouth
    ell(10.8, 22, 2, 1, mix(S, [255, 120, 140], .4), 'face'); ell(25.2, 22, 2, 1, mix(S, [255, 120, 140], .4), 'face');   // blush

    if (acc === 'beard') { poly([[8.5, 21], [27.5, 21], [26, 25], [18, 28], [10, 25]], HC, 'beard'); z++; rect(17, 23, 18, 23, '#8c3f3f', 'face'); }

    // ---- hair in front: the fringe, and strands down the sides
    const gloss = (cx, cy, r0, r1, top) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g[y][x]; if (!c || !c.part.startsWith('hair')) continue;
      const d = Math.hypot(x + .5 - cx, y + .5 - cy);
      if (d >= r0 && d <= r1 && y < top) c.c = light(c.c, lum(c.c) > .6 ? .55 : .38);
    } };
    const fringe = (edge, sideTo, rx = 11.6, ry = 10.6) => each((x, y) => {
      if (((x - 18) / rx) ** 2 + ((y - 16) / ry) ** 2 > 1) return false;
      return y < edge(x) || (!inHead(Math.floor(x), Math.floor(y)) && y < sideTo);
    }, HC, 'hair');
    if (hair === 'short') fringe(x => 12 + Math.max(0, 19 - x) * .3 + (x > 26 ? 3 : 0), 19);
    if (hair === 'bob') fringe(x => 13 + (Math.floor(x) % 3 === 0 ? 1 : 0), 26);
    if (hair === 'long') {
      fringe(x => (x > 16.5 && x < 19.5) ? 9 : 12.5 + Math.abs(x - 18) * .12 + (Math.floor(x) % 3 === 1 ? 1 : 0), 34);
      poly([[6, 16], [9.5, 16], [10, 33], [6, 33]], HC, 'hair'); poly([[26.5, 16], [30, 16], [30, 33], [26, 33]], HC, 'hair');
    }
    if (hair === 'buns') fringe(x => 11.5 + (Math.floor(x) % 4 === 0 ? 2 : 0), 19);
    if (hair === 'pony') fringe(x => 11.5 + Math.max(0, x - 18) * .25, 20);
    if (hair === 'curly') {
      fringe(() => 11.5, 24, 12.2, 11);
      [[8, 9], [12, 6], [17, 5], [22, 5.5], [27, 8], [30, 12], [6, 13], [31, 17], [5, 18], [31, 22], [5, 23]].forEach(([cx, cy]) => ell(cx, cy, 3, 3, HC, 'hair'));
      [[10, 12], [15, 11.5], [20, 11.5], [25, 12]].forEach(([cx, cy]) => ell(cx, cy, 2.5, 2, HC, 'hair'));
    }
    if (hair === 'spiky') {
      fringe(x => 13 + [0, 2, 4, 1, 3][Math.floor(x) % 5] * .8 + (x < 12 ? 2 : 0), 18);
      [[[8, 11], [1, 7], [10, 7]], [[9, 8], [4, 2], [13, 6]], [[13, 6], [12, 0], [17, 5]], [[17, 5], [19, -.5], [21, 5]],
       [[21, 5], [26, 1], [25, 7]], [[25, 7], [31, 5], [28, 10]], [[28, 10], [33, 11], [29, 14]], [[7, 14], [2, 13], [7, 11]]]
        .forEach(pts => poly(pts, HC, 'hair'));
    }
    if (hair === 'cap') {
      const CAP = T === CLOTH[0][1] ? '#f2f2ee' : '#1c1c1f';   // a black cap, or a white one over a black top
      fringe(() => 15, 20);
      ell(18, 12.5, 11, 8.5, CAP, 'hat', (x, y) => y <= 12);
      ell(18, 13.4, 12.6, 2.1, dark(CAP, .08), 'brim');
      z++; rect(17, 6, 19, 6, '#e0464f', 'hat');
    }
    if (hair === 'cat') {
      const BEANIE = '#2b2b30';
      fringe(() => 15, 30);
      poly([[8, 10], [8.5, 1.5], [15, 7]], BEANIE, 'hat'); poly([[28, 10], [27.5, 1.5], [21, 7]], BEANIE, 'hat');
      ell(18, 13, 11.4, 9, BEANIE, 'hat', (x, y) => y <= 12);
      z++; put(9, 4, '#f2a7c6', 'hat'); put(9, 5, '#f2a7c6', 'hat'); put(26, 4, '#f2a7c6', 'hat'); put(26, 5, '#f2a7c6', 'hat');
      rect(7, 12, 29, 14, light(BEANIE, .2), 'brim');
    }
    if (!['cap', 'cat'].includes(hair)) gloss(15, 15, 7.2, 8.6, 11);   // a glossy band across the crown

    // ---- accessories over everything
    if (acc === 'glasses') {
      const F = '#2a2226';
      each((x, y) => { const d1 = Math.hypot(x - 13.5, y - 18.6), d2 = Math.hypot(x - 23.5, y - 18.6); return (d1 >= 2.6 && d1 <= 3.5) || (d2 >= 2.6 && d2 <= 3.5); }, F, 'face');
      rect(17, 18, 19, 18, F, 'face');
    }
    if (acc === 'shades') {
      const tint = (x, y) => mix('#5a3c2c', [214, 176, 132], Math.max(0, Math.min(1, (y - 15) / 6)));
      poly([[10, 15.5], [16.5, 15.5], [16.5, 20.5], [11, 20.5]], tint, 'shade');
      poly([[19.5, 15.5], [26, 15.5], [25, 20.5], [19.5, 20.5]], tint, 'shade');
      z++; rect(9, 15, 27, 15, '#1a1a1e', 'face'); rect(16, 16, 20, 16, '#1a1a1e', 'face');
      put(11, 17, '#f4e2cc', 'face'); put(20, 17, '#f4e2cc', 'face');
    }
    if (acc === 'phones') {
      each((x, y) => { const d = Math.hypot(x - 18, (y - 17) * 1.05); return d >= 11.2 && d <= 12.6 && y < 15; }, '#eceff1', 'band');
      ell(7.4, 18.5, 2.8, 4, T, 'cup'); ell(28.6, 18.5, 2.8, 4, T, 'cup');
      ell(7.9, 18.5, 1.5, 2.4, light(T, .35), 'cupIn'); ell(28.1, 18.5, 1.5, 2.4, light(T, .35), 'cupIn');
    }

    // ---- shading: lit from the top left — a lighter rim on that side of each part, a deeper one on the other
    const out = g.map(r => r.map(c => c && { ...c }));
    const same = (x, y, part) => { const c = g[y] && g[y][x]; return c && c.part === part; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g[y][x]; if (!c || c.part === 'face' || c.part === 'shade' || c.part === 'cupIn') continue;
      if (!same(x + 1, y, c.part) || !same(x, y + 1, c.part)) out[y][x].c = dark(c.c, .2);
      else if (!same(x - 1, y, c.part) || !same(x, y - 1, c.part)) out[y][x].c = light(c.c, .16);
      // a dark line where this part lies over another one
      const over = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const n = g[y + dy] && g[y + dy][x + dx]; return n && n.part !== c.part && n.part !== 'face' && n.part !== 'cupIn' && n.z < c.z; });
      if (over) out[y][x].c = dark(c.c, .62);
    }
    // outline: every empty pixel next to the figure, in a deep shade of what it touches
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (g[y][x]) continue;
      const n = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([dx, dy]) => g[y + dy] && g[y + dy][x + dx]).find(Boolean);
      if (n) out[y][x] = { c: dark(n.c, .82), part: 'line' };
    }
    return out;
  }

  // one path per colour, made of 1×1 squares
  const cache = new Map();
  const paths = a => {
    const code = encode(a);
    if (!cache.has(code)) {
      const byColor = new Map();
      build(a).forEach((r, y) => r.forEach((c, x) => { if (c) byColor.set(c.c, (byColor.get(c.c) || '') + `M${x} ${y}h1v1h-1z`); }));
      cache.set(code, [...byColor].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join(''));
    }
    return cache.get(code);
  };
  // svg(code or parts array, height in px, optional [x, y, w, h] window onto the figure):
  // a code that doesn't parse draws nothing
  const svg = (look, h = 92, view = [0, 0, W, H]) => {
    const a = Array.isArray(look) ? look : decode(look); if (!a) return '';
    return `<svg class="face" viewBox="${view.join(' ')}" width="${(h * view[2] / view[3]).toFixed(1)}" height="${h}" shape-rendering="crispEdges" aria-hidden="true">${paths(a)}</svg>`;
  };
  const random = () => PARTS.map(p => Math.floor(Math.random() * p.options.length));
  return { parts: PARTS, tabs: TABS, DEFAULT, decode, encode, random, svg };
})();
