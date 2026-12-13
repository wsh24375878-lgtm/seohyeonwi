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
    ['옐로', '#f2d35b'], ['라벤더', '#b9a7e0'], ['민트', '#a8dcc8'], ['스카이', '#9cc9ee'], ['오렌지', '#ee8a3c'], ['와인', '#6e1f2f'],
  ];
  const PARTS = [
    { key: 'hair', label: '헤어', options: [['긴 머리', 'long'], ['단발', 'bob'], ['짧은 머리', 'short'], ['양갈래 번', 'buns'], ['곱슬', 'curly'], ['포니테일', 'pony'], ['캡모자', 'cap'], ['고양이 비니', 'cat'], ['삐죽 머리', 'spiky'],
      ['웨이브', 'wavy'], ['트윈테일', 'twin'], ['똥머리', 'topbun'], ['울프컷', 'wolf'], ['히메컷', 'hime'], ['버킷햇', 'bucket'], ['비니', 'beanie'], ['버즈컷', 'buzz'],
      ['히피펌', 'hippie'], ['반묶음', 'halfup'], ['리본 헤어', 'ribbon'], ['투블럭', 'twoblock']] },
    { key: 'hc', label: '머리색', color: true, options: [['블랙', '#2a2a2e'], ['다크브라운', '#4a3328'], ['브라운', '#7a4a2a'], ['밤색', '#9a6438'], ['금발', '#f3d36b'], ['핑크', '#f2a7c6'], ['실버', '#cfd0d6'], ['레드', '#b8452e'],
      ['애쉬브라운', '#8a7a6c'], ['라벤더', '#b9a2e0'], ['민트', '#9fd8c4'], ['하늘', '#8ec3ee'], ['오렌지', '#e8853a'], ['플래티넘', '#f1ead8'], ['블루블랙', '#22304e'], ['와인', '#7a2436']] },
    { key: 'skin', label: '피부', color: true, options: [['밝은', '#fde3d3'], ['중간', '#f3c9a6'], ['태닝', '#dca274'], ['딥', '#a46a46'], ['아주 밝은', '#fff0e6'], ['올리브', '#c9a47a'], ['다크', '#6e4430']] },
    { key: 'acc', label: '포인트', options: [['없음', ''], ['안경', 'glasses'], ['수염', 'beard'], ['선글라스', 'shades'], ['헤드폰', 'phones'],
      ['주근깨', 'freckles'], ['마스크', 'mask'], ['귀걸이', 'earrings'], ['하트 볼', 'hearts'], ['반창고', 'bandaid'], ['별 스티커', 'star'], ['콧수염', 'mustache'], ['웃는 눈', 'smile'],
      ['하트 선글라스', 'heartshades'], ['반짝이', 'glitter'], ['코 피어싱', 'nosering'], ['헤어핀', 'pins'], ['숄더백', 'shoulderbag'], ['크로스백', 'crossbag']] },
    { key: 'top', label: '상의', options: [['티셔츠', 'tee'], ['로고 티', 'logo'], ['긴팔', 'long'], ['후드', 'hoodie'], ['크롭', 'crop'], ['나시', 'tank'],
      ['셔츠', 'shirt'], ['스트라이프', 'stripe'], ['가디건', 'cardigan'], ['패딩', 'puffer'], ['터틀넥', 'turtle'], ['니트', 'knit'], ['저지', 'jersey'],
      ['바시티 자켓', 'varsity'], ['레더 자켓', 'leather'], ['바람막이', 'windbreaker'], ['리본 블라우스', 'blouse']] },
    { key: 'tc', label: '상의 색', color: true, options: CLOTH },
    { key: 'bottom', label: '하의', options: [['와이드 팬츠', 'wide'], ['빈티지 청바지', 'rips'], ['카고', 'cargo'], ['미니스커트', 'skirt'],
      ['반바지', 'shorts'], ['플리츠', 'pleats'], ['롱스커트', 'longskirt'], ['조거', 'jogger'], ['체크 바지', 'check'], ['멜빵', 'overall'],
      ['파라슈트 팬츠', 'parachute'], ['레이어드 스커트', 'layered'], ['버뮤다', 'bermuda']] },
    { key: 'bc', label: '하의 색', color: true, options: CLOTH },
    { key: 'shoes', label: '신발', options: [['스니커즈', 'sneaker'], ['샌들', 'sandal'], ['부츠', 'boot'],
      ['로퍼', 'loafer'], ['하이탑', 'hightop'], ['메리제인', 'maryjane'], ['슬리퍼', 'slides'], ['어그', 'ugg'], ['러닝화', 'runner'],
      ['청키 스니커즈', 'chunky'], ['발레 플랫', 'flat'], ['검솔 스니커즈', 'gum'], ['클로그', 'clog']] },
    { key: 'sc', label: '신발 색', color: true, options: [['블랙', '#1a1a1a'], ['화이트', '#f4f4f4'], ['브라운', '#5a3a26'], ['레드', '#c8332c'], ['핑크', '#f3a6bf'], ['네이비', '#24304f'], ['베이지', '#d9cdb4']] },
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
    const put = (x, y, c, part) => { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = { c, part, z }; };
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
    if (hair === 'wavy') { ell(18, 17, 12.6, 11.5, HC, 'hairB'); poly([[6, 16], [30, 16], [30, 32], [6, 32]], HC, 'hairB');
      [18, 22.5, 27, 31].forEach((y, k) => { ell(6 + (k % 2), y, 2.6, 2.6, HC, 'hairB'); ell(30 - (k % 2), y, 2.6, 2.6, HC, 'hairB'); }); }
    if (hair === 'twin') { ell(5, 23, 3, 7.5, HC, 'hairB'); ell(31, 23, 3, 7.5, HC, 'hairB'); }
    if (hair === 'topbun') ell(18, 4.2, 4.6, 3.8, HC, 'bun');
    if (hair === 'wolf') ell(18, 17.5, 12.4, 11, HC, 'hairB');
    if (hair === 'hippie') { ell(18, 17, 13, 11.5, HC, 'hairB'); poly([[5.5, 16], [30.5, 16], [30.5, 32], [5.5, 32]], HC, 'hairB');
      for (let y = 15; y <= 32; y += 2.5) { const o = (y / 2.5) % 2 ? 0 : .8; ell(5.2 - o, y, 1.9, 1.6, HC, 'hairB'); ell(30.8 + o, y, 1.9, 1.6, HC, 'hairB'); } }
    if (hair === 'halfup' || hair === 'ribbon') { ell(18, 17, 12.4, 11.5, HC, 'hairB'); poly([[6, 16], [30, 16], [30.5, 33], [5.5, 33]], HC, 'hairB'); }
    if (hair === 'halfup') ell(18, 5.2, 3.2, 2.6, HC, 'bun');
    if (hair === 'hime') { ell(18, 17, 12.4, 11.5, HC, 'hairB'); poly([[6, 16], [30, 16], [30, 34], [6, 34]], HC, 'hairB'); }

    // ---- body: legs, arms, then clothes
    const skirtish = ['skirt', 'pleats', 'longskirt'].includes(botV), pants = !skirtish, bare = skirtish || botV === 'shorts';
    rect(13, 34, 17, 38, bare ? S : B, bare ? 'leg' : 'pants'); rect(19, 34, 23, 38, bare ? S : B, bare ? 'leg' : 'pants');
    const sleeve = ['long', 'hoodie', 'shirt', 'cardigan', 'puffer', 'turtle', 'knit', 'varsity', 'leather', 'windbreaker'].includes(topV);
    const ARM = topV === 'puffer' ? 2.5 : 2.1;
    ell(10.6, 30.3, ARM, 3.6, sleeve ? T : S, sleeve ? 'top' : 'arm'); ell(25.4, 30.3, ARM, 3.6, sleeve ? T : S, sleeve ? 'top' : 'arm');
    if (['tee', 'logo', 'crop', 'stripe', 'jersey'].includes(topV)) { ell(10.8, 28.2, 2.4, 2.1, T, 'top'); ell(25.2, 28.2, 2.4, 2.1, T, 'top'); }
    if (topV === 'blouse') { ell(10.6, 28.4, 3, 2.6, T, 'top'); ell(25.4, 28.4, 3, 2.6, T, 'top'); }   // puff sleeves
    if (topV === 'varsity') { const IV = lum(T) > .7 ? '#1c1c1f' : '#f2ede0'; ell(10.6, 30.3, 2.2, 3.6, IV, 'sleeve'); ell(25.4, 30.3, 2.2, 3.6, IV, 'sleeve'); }
    ell(10.4, 33.8, 1.9, 1.8, S, 'hand'); ell(25.6, 33.8, 1.9, 1.8, S, 'hand');
    // top
    if (topV === 'tank') { poly([[13, 26], [23, 26], [24.5, 34.5], [11.5, 34.5]], T, 'top'); }
    else if (topV === 'crop') { poly([[12, 26], [24, 26], [24.6, 31.5], [11.4, 31.5]], T, 'top'); rect(12, 31, 23, 33, S, 'belly'); }
    else if (topV === 'cardigan') {
      poly([[12, 26], [24, 26], [25, 34.5], [11, 34.5]], '#f2f2ee', 'inner');                 // a white tee under it
      poly([[12, 26], [16, 26], [17, 34.5], [11, 34.5]], T, 'top'); poly([[20, 26], [24, 26], [25, 34.5], [19, 34.5]], T, 'top');
      z++; [28, 30.5, 33].forEach(y => put(16, Math.round(y), dark(T, .45), 'top'));
    }
    else if (topV === 'stripe') {
      const ST = lum(T) > .6 ? '#24304f' : '#f2f2ee';
      poly([[12, 26], [24, 26], [25, 34.5], [11, 34.5]], (x, y) => y % 2 ? T : ST, 'top');
    }
    else if (topV === 'puffer') {
      poly([[11, 26], [25, 26], [26, 34.5], [10, 34.5]], T, 'top');
      z++; [28, 31].forEach(y => rect(11, y, 25, y, dark(T, .2), 'top')); rect(18, 27, 18, 34, dark(T, .35), 'top');
      ell(18, 26, 6.5, 2, light(T, .12), 'collar');
    }
    else poly([[12, 26], [24, 26], [25, 34.5], [11, 34.5]], T, 'top');
    if (sleeve && topV !== 'hoodie') { z++; [[9, 32], [10, 32], [11, 32], [12, 32], [24, 32], [25, 32], [26, 32], [27, 32]].forEach(([x, y]) => { const c = g[y][x]; if (c && c.part === 'top') put(x, y, dark(T, .12), 'top'); }); }   // cuffs
    if (topV === 'shirt') {
      poly([[13.5, 25.6], [18, 25.6], [16, 28.6]], light(T, .72), 'collar'); poly([[18, 25.6], [22.5, 25.6], [20, 28.6]], light(T, .72), 'collar');
      z++; [29, 31, 33].forEach(y => put(18, y, dark(T, .4), 'top'));
    }
    if (topV === 'varsity') {
      const IV = lum(T) > .7 ? '#1c1c1f' : '#f2ede0';
      z++; rect(11, 34, 25, 34, IV, 'top'); rect(14, 26, 22, 26, IV, 'top');   // ribbed hem and collar
      [28, 30, 32].forEach(y => put(17, y, IV, 'top'));
      rect(20, 28, 22, 30, IV, 'top'); put(21, 29, T, 'top');                 // a letter patch
    }
    if (topV === 'leather') {
      poly([[13, 26], [18, 26], [16, 31]], dark(T, .35), 'lapel'); poly([[18, 26], [23, 26], [20, 31]], dark(T, .35), 'lapel');
      z++; rect(17, 26, 19, 28, '#f2f2ee', 'inner'); [[12, 28], [13, 29], [24, 29], [10, 29], [26, 30]].forEach(([x, y]) => put(x, y, light(T, .45), 'top'));   // shine
      for (let y = 29; y <= 34; y++) put(18, y, '#c9ccd2', 'top');           // zip
    }
    if (topV === 'windbreaker') {
      const CB = lum(T) > .6 ? '#24304f' : '#f2f2ee';
      z++; for (let y = 31; y <= 34; y++) for (let x = 10; x <= 26; x++) { const c = g[y][x]; if (c && c.part === 'top') c.c = CB; }   // colour-blocked
      ell(18, 26, 5.5, 1.8, dark(T, .15), 'collar'); for (let y = 27; y <= 34; y++) put(18, y, dark(T, .4), 'top');
    }
    if (topV === 'blouse') {
      const BW = lum(T) > .6 ? '#1c1c1f' : '#f4f4f2';
      poly([[18, 27], [14, 25.5], [14.5, 29]], BW, 'bow'); poly([[18, 27], [22, 25.5], [21.5, 29]], BW, 'bow');
      poly([[17.5, 27.5], [16, 31.5], [17.5, 31]], BW, 'bow'); poly([[18.5, 27.5], [20, 31.5], [18.5, 31]], BW, 'bow');
    }
    if (topV === 'turtle') { rect(14, 25, 22, 27, T, 'collar'); z++; [15, 17, 19, 21].forEach(x => put(x, 26, dark(T, .15), 'collar')); }
    if (topV === 'knit') { z++; for (let x = 12; x <= 24; x++) { put(x, 29 + (x % 2), light(T, .55), 'top'); put(x, 30 - (x % 2), dark(T, .18), 'top'); } rect(11, 34, 25, 34, dark(T, .15), 'top'); }
    if (topV === 'jersey') {
      const TR = lum(T) > .6 ? '#c8332c' : '#f2f2ee';
      z++; put(15, 26, TR, 'top'); put(16, 27, TR, 'top'); put(17, 28, TR, 'top'); put(19, 28, TR, 'top'); put(20, 27, TR, 'top'); put(21, 26, TR, 'top');
      [[16, 30], [17, 30], [18, 30], [19, 30], [19, 31], [18, 32], [18, 33]].forEach(([x, y]) => put(x, y, TR, 'top'));   // a 7
    }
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
    } else if (botV === 'skirt') {
      poly([[12, 32.5], [24, 32.5], [26.5, 37], [9.5, 37]], B, 'skirt');
      z++; put(14, 36, dark(B, .22), 'skirt'); put(18, 36, dark(B, .22), 'skirt'); put(22, 36, dark(B, .22), 'skirt');
    }
    if (botV === 'shorts') {
      z++;   // the legs show below short hems
      for (let y = 36; y <= 38; y++) for (let x = 12; x <= 24; x++) { const c = g[y][x]; if (c && c.part === 'pants') g[y][x] = null; }
      rect(13, 36, 17, 38, S, 'leg'); rect(19, 36, 23, 38, S, 'leg'); rect(12, 36, 17, 36, B, 'pants'); rect(19, 36, 24, 36, B, 'pants');
    }
    if (botV === 'pleats') { poly([[12, 32.5], [24, 32.5], [26, 37.4], [10, 37.4]], (x, y) => (x % 2 ? B : dark(B, .14)), 'skirt'); }
    if (botV === 'longskirt') { poly([[12, 32.5], [24, 32.5], [25.6, 39.4], [10.4, 39.4]], B, 'skirt'); z++; put(15, 37, dark(B, .2), 'skirt'); put(21, 37, dark(B, .2), 'skirt'); }
    if (botV === 'jogger') { z++; rect(12, 38, 17, 38, dark(B, .25), 'pants'); rect(19, 38, 24, 38, dark(B, .25), 'pants'); for (let y = 34; y <= 37; y++) { put(12, y, '#f2f2ee', 'pants'); put(24, y, '#f2f2ee', 'pants'); } }
    if (botV === 'check') { z++; for (let y = 33; y <= 38; y++) for (let x = 12; x <= 24; x++) { const c = g[y][x]; if (c && c.part === 'pants' && (x % 3 === 0 || y % 3 === 0)) c.c = x % 3 === 0 && y % 3 === 0 ? dark(B, .35) : dark(B, .18); } }
    if (botV === 'parachute') {
      rect(11, 36, 17, 38, B, 'pants'); rect(19, 36, 25, 38, B, 'pants');
      z++; [[13, 34], [14, 35], [15, 36], [21, 34], [22, 35], [23, 36]].forEach(([x, y]) => put(x, y, light(B, .22), 'pants'));   // crinkles
      put(12, 38, '#f2f2ee', 'pants'); put(24, 38, '#f2f2ee', 'pants');   // toggles
    }
    if (botV === 'layered') { const LS = lum(B) > .5 ? '#1c1c1f' : '#f2f2ee'; poly([[12, 32.5], [24, 32.5], [25.6, 36.2], [10.4, 36.2]], LS, 'skirt'); }
    if (botV === 'bermuda') {
      z++; for (let y = 38; y <= 38; y++) for (let x = 12; x <= 24; x++) { const c = g[y][x]; if (c && c.part === 'pants') g[y][x] = null; }
      rect(13, 38, 17, 38, S, 'leg'); rect(19, 38, 23, 38, S, 'leg'); rect(12, 37, 17, 37, dark(B, .12), 'pants'); rect(19, 37, 24, 37, dark(B, .12), 'pants');
    }
    if (botV === 'overall') {
      rect(14, 29, 22, 34, B, 'bib');
      z++; rect(13, 26, 14, 28, B, 'bib'); rect(22, 26, 23, 28, B, 'bib'); put(14, 29, '#e2c26a', 'bib'); put(22, 29, '#e2c26a', 'bib');   // straps and buttons
      rect(16, 31, 20, 32, dark(B, .15), 'bib');   // the bib pocket
    }
    // shoes
    if (shoes === 'boot') { rect(13, 36, 17, 40, SC, 'shoeL'); rect(19, 36, 23, 40, SC, 'shoeR'); ell(14.5, 40, 3.2, 1.5, SC, 'shoeL'); ell(21.5, 40, 3.2, 1.5, SC, 'shoeR'); }
    else if (shoes === 'sandal') {
      rect(13, 38, 17, 39, S, 'leg'); rect(19, 38, 23, 39, S, 'leg');
      ell(14.6, 40.2, 3.4, 1.2, SC, 'shoeL'); ell(21.4, 40.2, 3.4, 1.2, SC, 'shoeR');
      z++; rect(13, 38, 17, 38, SC, 'shoeL'); rect(19, 38, 23, 38, SC, 'shoeR');
    } else if (shoes === 'chunky') {
      ell(14.2, 39, 3.9, 2.2, SC, 'shoeL', (x, y) => y <= 39); ell(21.8, 39, 3.9, 2.2, SC, 'shoeR', (x, y) => y <= 39);
      rect(10, 40, 17, 41, '#e9e9e4', 'soleL'); rect(19, 41, 26, 41, '#e9e9e4', 'soleR'); rect(19, 40, 26, 40, '#e9e9e4', 'soleR');
      z++; rect(10, 41, 17, 41, '#c9c9c2', 'soleL'); rect(19, 41, 26, 41, '#c9c9c2', 'soleR'); put(12, 38, '#9cc9ee', 'shoeL'); put(24, 38, '#9cc9ee', 'shoeR');
    } else if (shoes === 'flat') {
      ell(14.4, 39.9, 3.5, 1.5, SC, 'shoeL', (x, y) => y <= 40); ell(21.6, 39.9, 3.5, 1.5, SC, 'shoeR', (x, y) => y <= 40);
      z++; put(12, 39, light(SC, .5), 'shoeL'); put(13, 39, light(SC, .5), 'shoeL'); put(23, 39, light(SC, .5), 'shoeR'); put(24, 39, light(SC, .5), 'shoeR');   // little bows
    } else if (shoes === 'gum') {
      ell(14.4, 39.4, 3.6, 1.7, SC, 'shoeL', (x, y) => y <= 39); ell(21.6, 39.4, 3.6, 1.7, SC, 'shoeR', (x, y) => y <= 39);
      rect(11, 40, 17, 40, '#b5835a', 'soleL'); rect(19, 40, 25, 40, '#b5835a', 'soleR');
      z++; put(11, 39, dark(SC, .25), 'shoeL'); put(12, 39, dark(SC, .25), 'shoeL'); put(24, 39, dark(SC, .25), 'shoeR'); put(25, 39, dark(SC, .25), 'shoeR');   // suede toes
    } else if (shoes === 'clog') {
      ell(14.3, 39.3, 4, 2.2, SC, 'shoeL', (x, y) => y <= 40); ell(21.7, 39.3, 4, 2.2, SC, 'shoeR', (x, y) => y <= 40);
      z++; [[12, 38], [14, 38], [13, 39], [22, 38], [24, 38], [23, 39]].forEach(([x, y]) => put(x, y, dark(SC, .3), x < 18 ? 'shoeL' : 'shoeR'));   // holes
      put(15, 39, '#f2c94c', 'shoeL'); put(21, 39, '#f07a92', 'shoeR');   // charms
    } else if (shoes === 'ugg') {
      rect(12, 36, 17, 40, SC, 'shoeL'); rect(19, 36, 24, 40, SC, 'shoeR'); ell(14.6, 40, 3.4, 1.4, SC, 'shoeL'); ell(21.4, 40, 3.4, 1.4, SC, 'shoeR');
      z++; rect(12, 36, 17, 36, light(SC, .55), 'shoeL'); rect(19, 36, 24, 36, light(SC, .55), 'shoeR');   // fleece cuff
    } else if (shoes === 'hightop') {
      rect(13, 36, 17, 39, SC, 'shoeL'); rect(19, 36, 23, 39, SC, 'shoeR');
      ell(14.4, 39.6, 3.6, 1.9, SC, 'shoeL', (x, y) => y <= 40); ell(21.6, 39.6, 3.6, 1.9, SC, 'shoeR', (x, y) => y <= 40);
      z++; rect(11, 40, 17, 40, '#f2f2ee', 'shoeL'); rect(19, 40, 25, 40, '#f2f2ee', 'shoeR');
      [37, 38].forEach(y => { put(15, y, lum(SC) > .6 ? '#1c1c1f' : '#f2f2ee', 'shoeL'); put(21, y, lum(SC) > .6 ? '#1c1c1f' : '#f2f2ee', 'shoeR'); });   // laces
    } else if (shoes === 'maryjane') {
      if (bare) { rect(13, 36, 17, 38, '#f2f2ee', 'sock'); rect(19, 36, 23, 38, '#f2f2ee', 'sock'); }   // white socks
      ell(14.4, 39.8, 3.5, 1.6, SC, 'shoeL', (x, y) => y <= 40); ell(21.6, 39.8, 3.5, 1.6, SC, 'shoeR', (x, y) => y <= 40);
      z++; rect(13, 38, 17, 38, SC, 'shoeL'); rect(19, 38, 23, 38, SC, 'shoeR'); put(16, 38, '#e2c26a', 'shoeL'); put(22, 38, '#e2c26a', 'shoeR');
    } else if (shoes === 'slides') {
      rect(13, 38, 17, 39, S, 'leg'); rect(19, 38, 23, 39, S, 'leg');
      ell(14.6, 40.3, 3.5, 1, dark(SC, .3), 'shoeL'); ell(21.4, 40.3, 3.5, 1, dark(SC, .3), 'shoeR');
      z++; rect(12, 38, 17, 39, SC, 'shoeL'); rect(19, 38, 24, 39, SC, 'shoeR');
    } else {
      ell(14.4, 39.6, 3.6, 1.9, SC, 'shoeL', (x, y) => y <= 40); ell(21.6, 39.6, 3.6, 1.9, SC, 'shoeR', (x, y) => y <= 40);
      z++; rect(11, 40, 17, 40, dark(SC, .3), 'shoeL'); rect(19, 40, 25, 40, dark(SC, .3), 'shoeR');   // soles
      if (shoes === 'loafer') { rect(13, 38, 16, 38, dark(SC, .3), 'shoeL'); rect(20, 38, 23, 38, dark(SC, .3), 'shoeR'); }
      else if (shoes === 'runner') { rect(11, 40, 17, 40, '#f2f2ee', 'shoeL'); rect(19, 40, 25, 40, '#f2f2ee', 'shoeR'); [[13, 39], [14, 38], [15, 39], [20, 39], [21, 38], [22, 39]].forEach(([x, y]) => put(x, y, '#8fc957', x < 18 ? 'shoeL' : 'shoeR')); }
      else { put(13, 39, '#3b6fd8', 'shoeL'); put(20, 39, '#3b6fd8', 'shoeR'); put(14, 39, '#e0464f', 'shoeL'); put(21, 39, '#e0464f', 'shoeR'); }
    }

    // ---- head and face
    ell(18, 17, 10.5, 9.5, S, 'skin');
    ell(7.6, 18.5, 1.3, 1.8, S, 'ear'); ell(28.4, 18.5, 1.3, 1.8, S, 'ear');
    const EYE = '#2c1c24';
    z++;
    if (acc === 'smile') {   // ^ ^
      [[11, 19], [12, 18], [13, 17], [14, 18], [15, 19], [21, 19], [22, 18], [23, 17], [24, 18], [25, 19]].forEach(([x, y]) => put(x, y, EYE, 'face'));
    } else {
      rect(12, 17, 14, 20, EYE, 'face'); rect(22, 17, 24, 20, EYE, 'face');
      rect(11, 16, 14, 16, EYE, 'face'); rect(22, 16, 25, 16, EYE, 'face');          // lashes
      put(12, 17, '#ffffff', 'face'); put(22, 17, '#ffffff', 'face'); put(14, 19, '#ffffff', 'face'); put(24, 19, '#ffffff', 'face');
      put(13, 20, mix(EYE, [120, 80, 70], .5), 'face'); put(23, 20, mix(EYE, [120, 80, 70], .5), 'face');
    }
    rect(17, 23, 18, 23, '#b85a5a', 'face');                                          // mouth
    ell(10.8, 22, 2, 1, mix(S, [255, 120, 140], .4), 'face'); ell(25.2, 22, 2, 1, mix(S, [255, 120, 140], .4), 'face');   // blush

    if (acc === 'freckles') { const FR = dark(S, .35); [[10, 21], [12, 22], [11, 23], [9, 22], [24, 21], [26, 22], [25, 23], [27, 22]].forEach(([x, y]) => put(x, y, FR, 'face')); }
    if (acc === 'hearts') { [[9, 21], [11, 21], [9, 22], [10, 22], [11, 22], [10, 23], [24, 21], [26, 21], [24, 22], [25, 22], [26, 22], [25, 23]].forEach(([x, y]) => put(x, y, '#f07a92', 'face')); }
    if (acc === 'star') { [[11, 21], [10, 22], [11, 22], [12, 22], [11, 23], [10, 24], [12, 24]].forEach(([x, y]) => put(x, y, '#f2c94c', 'face')); }
    if (acc === 'bandaid') { rect(23, 21, 26, 22, '#f2d2a9', 'face'); put(24, 21, '#d9a877', 'face'); put(25, 22, '#d9a877', 'face'); }
    if (acc === 'mustache') { z++; [[14, 22], [15, 22], [16, 22], [17, 22], [18, 22], [19, 22], [20, 22], [21, 22], [13, 23], [22, 23], [16, 21], [19, 21]].forEach(([x, y]) => put(x, y, HC, 'face')); }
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
    if (hair === 'wavy') {
      fringe(x => 12 + (x < 18 ? (18 - x) * .28 : 0), 32);
      [17, 21.5, 26, 30.5].forEach((y, k) => { ell(7.5 - (k % 2), y, 2, 2.4, HC, 'hair'); ell(28.5 + (k % 2), y, 2, 2.4, HC, 'hair'); });
    }
    if (hair === 'twin') { fringe(x => 13 + (Math.floor(x) % 3 === 0 ? 1 : 0), 18); ell(6, 14.5, 1.7, 1.7, '#f07a92', 'tie'); ell(30, 14.5, 1.7, 1.7, '#f07a92', 'tie'); }
    if (hair === 'topbun') fringe(x => 11 + Math.max(0, 18 - x) * .2, 18);
    if (hair === 'wolf') {
      fringe(x => 13.5 + [0, 3, 1, 4, 2][Math.floor(x) % 5] * .7, 23);
      [[[6, 17], [9, 17], [7, 26]], [[27, 17], [30, 17], [29, 26]]].forEach(pts => poly(pts, HC, 'hair'));
    }
    if (hair === 'hime') {
      fringe(() => 13, 34);
      rect(7, 13, 9, 24, HC, 'hair'); rect(27, 13, 29, 24, HC, 'hair');   // side locks cut straight at the cheek
    }
    if (hair === 'buzz') fringe(() => 10.5, 14, 11, 9.8);
    if (hair === 'hippie') {
      fringe(x => 12 + (x < 18 ? (18 - x) * .2 : 0), 31);
      for (let x = 8.5; x <= 27.5; x += 2.6) ell(x, 11.8 + (Math.round(x) % 2), 1.5, 1.4, HC, 'hair');   // little curls along the fringe
      for (let y = 15; y <= 31; y += 2.6) { ell(7.4, y, 1.6, 1.4, HC, 'hair'); ell(28.6, y, 1.6, 1.4, HC, 'hair'); }
    }
    if (hair === 'halfup') { fringe(x => 12.5 + Math.abs(x - 18) * .1, 33); ell(18, 7.4, 2, 1, '#f07a92', 'tie'); }
    if (hair === 'ribbon') {
      fringe(x => 13 + (Math.floor(x) % 3 === 0 ? 1 : 0), 33);
      const RB = lum(HC) < .3 ? '#f4f4f2' : '#1c1c1f';   // a black velvet bow (a white one on dark hair)
      poly([[18, 6.5], [10.5, 2], [11.5, 10]], RB, 'bow'); poly([[18, 6.5], [25.5, 2], [24.5, 10]], RB, 'bow'); ell(18, 6.5, 1.8, 1.7, RB, 'bow');
    }
    if (hair === 'twoblock') {
      fringe(x => 11 + Math.max(0, 19 - x) * .25, 12, 11.2, 10.2);
      z++; const SH = mix(S, [60, 50, 50], .4);   // shaved sides
      for (let y = 12; y <= 17; y++) { put(8, y, SH, 'hair'); put(9, y, SH, 'hair'); put(27, y, SH, 'hair'); put(28, y, SH, 'hair'); }
    }
    if (hair === 'bucket') {
      fringe(() => 16, 21);
      ell(18, 11.5, 10, 7, T, 'hat', (x, y) => y <= 12);
      poly([[6, 11.5], [30, 11.5], [32.5, 15.4], [3.5, 15.4]], dark(T, .08), 'brim');
      z++; rect(8, 11, 28, 11, dark(T, .28), 'hat');   // the band
    }
    if (hair === 'beanie') {
      fringe(() => 15, 22);
      ell(18, 13, 11.4, 9, T, 'hat', (x, y) => y <= 12); ell(18, 3.4, 2.6, 2.4, light(T, .3), 'pom');
      rect(7, 12, 29, 14, light(T, .15), 'brim'); z++; for (let x = 8; x <= 28; x += 2) put(x, 13, dark(T, .12), 'brim');
    }
    if (!['cap', 'cat', 'bucket', 'beanie', 'buzz', 'twoblock'].includes(hair)) gloss(15, 15, 7.2, 8.6, 11);   // a glossy band across the crown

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
    if (acc === 'mask') {
      ell(18, 22.6, 7.2, 4.2, '#f4f4f2', 'mask', (x, y) => y >= 20 && inHead(x, y));
      z++; rect(13, 22, 23, 22, '#dcdcda', 'mask'); rect(14, 24, 22, 24, '#dcdcda', 'mask');
      rect(8, 20, 10, 20, '#e4e4e2', 'mask'); rect(26, 20, 28, 20, '#e4e4e2', 'mask');   // ear loops
    }
    if (acc === 'earrings') { each((x, y) => { const d1 = Math.hypot(x - 7.6, y - 22.6), d2 = Math.hypot(x - 28.4, y - 22.6); return (d1 >= .9 && d1 <= 1.9) || (d2 >= .9 && d2 <= 1.9); }, '#e2c26a', 'ring'); }
    if (acc === 'heartshades') {
      const HP = [[1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [1, 3], [2, 3], [3, 3], [4, 3], [2, 4], [3, 4]];
      [10, 20].forEach(x0 => HP.forEach(([dx, dy]) => put(x0 + dx, 16 + dy, dy < 2 ? '#e0465f' : '#c22f4a', 'shade')));
      z++; rect(16, 17, 19, 17, '#1a1a1e', 'face'); put(11, 17, '#ffd6de', 'face'); put(21, 17, '#ffd6de', 'face');
    }
    if (acc === 'glitter') { [[12, 22, '#bfe3ff'], [14, 21, '#f7b6d2'], [13, 23, '#fff6c2'], [22, 21, '#f7b6d2'], [24, 22, '#bfe3ff'], [23, 23, '#fff6c2']].forEach(([x, y, c]) => put(x, y, c, 'face')); }
    if (acc === 'nosering') { put(19, 22, '#e2c26a', 'face'); put(19, 21, '#c9a64a', 'face'); }
    if (acc === 'pins') { z++; rect(8, 11, 11, 11, '#f2c94c', 'pin'); z++; rect(9, 13, 12, 13, '#f07a92', 'pin2'); }
    if (acc === 'shoulderbag') {
      const BG = lum(T) > .5 ? '#1c1c1f' : '#e8dcc4';
      z++; [[22, 26], [23, 27], [24, 28], [25, 29]].forEach(([x, y]) => put(x, y, dark(BG, .2), 'strap'));
      rect(25, 30, 29, 34, BG, 'bag'); z++; rect(25, 30, 29, 31, dark(BG, .15), 'bag'); put(27, 31, '#e2c26a', 'bag');
    }
    if (acc === 'crossbag') {
      const BG = lum(T) > .5 ? '#1c1c1f' : '#e8dcc4';
      z++; for (let i = 0; i <= 9; i++) put(13 + i, 26 + Math.round(i * .6), dark(BG, .1), 'strap');
      rect(22, 31, 26, 34, BG, 'bag'); z++; put(24, 32, '#e2c26a', 'bag');
      ell(21, 35.2, 1.3, 1.3, '#f7b6d2', 'charm'); put(21, 34, '#e2c26a', 'charm');   // a keyring charm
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
