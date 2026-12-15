/* Fills a project detail page (title, description, images) from works-data.js.
   The page sets window.WORK_DETAIL = { category, prefix, label, backUrl, backText } first. */
(() => {
  const cfg = window.WORK_DETAIL || {};
  const params = new URLSearchParams(location.search);
  const category = params.get('category') || cfg.category;
  const list = (window.OTHER_WORKS && window.OTHER_WORKS[category]) || [];
  const total = Math.max(1, list.length);
  const raw = params.get('project') || '01';
  const n = /^\d{1,2}$/.test(raw) ? Math.min(total, Math.max(1, Number(raw))) : 1;
  const pad = v => String(v).padStart(2, '0');
  const work = list[n - 1];
  const prefix = cfg.prefix || '';
  const label = category === 'graphic' ? 'Graphic' : category === 'object' ? '3D' : category === 'product' ? 'Product' : (cfg.label || 'Archive');
  const title = work ? work.title : `Project ${pad(n)}`;
  const $ = id => document.getElementById(id);

  document.title = `${title} — SEOHYEON WI™`;
  $('projectTitle').textContent = title;
  const desc = document.querySelector('.head .desc');
  if (desc) desc.textContent = (work && work.desc) || '';
  if (desc && work && window.SiteLang && window.SiteLang.lang === 'ko') wallLabel(desc, work);
  const type = work && work.type ? work.type.split(label + ' · ').join('') : '';   // "3D · Resin" under 3D → "Resin"
  $('projectMeta').textContent = `${pad(n)} / ${pad(total)} — ${[label, type, work && work.year].filter(Boolean).join(', ')}`;
  const next = n % total + 1;
  const keepCat = params.get('category') ? `&category=${category}` : '';
  $('nextLink').href = `project-detail.html?project=${pad(next)}${keepCat}`;

  // back link and the active item in the top bar
  const back = $('backLink');
  if (back && cfg.backUrl) { back.href = cfg.backUrl; back.textContent = cfg.backText; }
  if (back && category === 'product') { back.href = 'index.html?cat=product'; back.textContent = '← Back to Product'; }
  if (category === 'graphic' || category === 'product') {
    const name = category === 'graphic' ? 'Graphic' : 'Product';
    document.querySelectorAll('.site-cats a').forEach(a => {
      const on = a.textContent.trim() === name;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* 한국어: the description is set like a museum wall label —
       작품명 (Korean title)
       연도 / 분류 · 재료 / 재료·크기 (short facts, one per line)
       ─
       the first sentence as a lead, then the rest in short paragraphs */
  function wallLabel(el, w) {
    const K = window.KO_TEXT || {};
    const cat = (K.categories || {})[label] || label;
    let text = (w.desc || '').trim();
    const titleKo = w.titleKo || '';
    // "어항 문진 — …": the Korean name already heads the label, so drop it from the text
    const m = text.match(/^([^—.]{1,30}) — /);
    if (m && titleKo && titleKo.startsWith(m[1].split(' ')[0])) text = text.slice(m[0].length);
    const sentences = text.split(/(?<=다\.|”\.|\.”)\s+/).map(s => s.trim()).filter(Boolean);
    // a closing phrase that isn't a sentence ("레진 출력, 핸드 피니시.", "불투명 아크릴과 철, 71 × 53 × 74 cm.") is a fact, not prose
    const facts = [w.year, [cat, w.typeKo && w.typeKo.split(' · ').filter(t => t !== cat).join(' · ')].filter(Boolean).join(' · ')];
    if (sentences.length > 1) {
      const last = sentences[sentences.length - 1];
      if (!/다\.$/.test(last) && last.length <= 48) facts.push(last.replace(/\.$/, '')), sentences.pop();
    }
    // the last sentence may hold "…했다. 불투명 아크릴과 철, 71 × 53 × 74 cm." in one piece — split off the size line
    const tail = sentences.length && sentences[sentences.length - 1].match(/^(.*다\.)\s+([^.]*\d+\s*cm\.?)$/);
    if (tail) { sentences[sentences.length - 1] = tail[1]; facts.push(tail[2].replace(/\.$/, '')); }
    const paras = [];
    for (let i = 1; i < sentences.length; i += 2) paras.push(sentences.slice(i, i + 2).join('\n'));   // each sentence on its own line (phones)
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    el.className = 'desc wall-label';
    el.innerHTML =
      (titleKo ? `<span class="wl-title">${esc(titleKo)}</span>` : '') +
      `<span class="wl-facts">${facts.filter(Boolean).map(f => `<span>${esc(f)}</span>`).join('')}</span>` +
      `<span class="wl-rule" aria-hidden="true"></span>` +
      (sentences[0] ? `<span class="wl-lead">${esc(sentences[0])}</span>` : '') +
      paras.map(p => `<span class="wl-p">${esc(p)}</span>`).join('');
    if (!document.getElementById('wallLabelCss')) {
      const css = document.createElement('style');
      css.id = 'wallLabelCss';
      css.textContent = `
        .wall-label{display:block;max-width:440px;margin-top:22px;word-break:keep-all;overflow-wrap:break-word;text-wrap:pretty}
        .wall-label>span{display:block}
        .wl-title{font-size:17px;line-height:1.4;letter-spacing:-.01em;color:#050505}
        .wl-facts{margin-top:6px;font-size:13px;line-height:1.65;color:#8c8c8c}
        .wl-facts span{display:block}
        .wl-rule{width:24px;height:1px;background:#050505;margin:20px 0 18px}
        .wl-lead{font-size:15px;line-height:1.8;color:#050505}
        .wl-p{margin-top:12px;font-size:14px;line-height:1.85;color:#333}
        @media (max-width:700px){ .wall-label{margin-top:16px} .wl-title{font-size:16px} .wl-lead{font-size:14px} .wl-p{font-size:13px} }`;
      document.head.appendChild(css);
    }
  }

  // images: the first one is the cover, the rest go below it
  const images = work ? work.images.filter(Boolean).map(src => prefix + src) : [];
  // the 3D / Product page: the pictures side by side, swiped left and right like the Fashion detail page
  // (a work with no photos shows the picture of its 3D model)
  if (document.body.classList.contains('swipe')) return swipe(images.length ? images : work && work.render ? [prefix + work.render] : []);
  if (!images.length) return;
  const hero = document.querySelector('.hero');
  hero.innerHTML = `<img src="${images[0]}" alt="${title}">`;
  hero.classList.add('has-image');
  const gallery = document.querySelector('.gallery');
  /* rows of two (three in the last row when the count is odd): the pictures in a row share one height and split the
     width by their own shape, so photos of different sizes line up edge to edge with no empty space and nothing cropped */
  const rest = images.slice(1);
  const rows = [];
  for (let i = 0; i < rest.length;) {
    const n = rest.length - i === 3 ? 3 : Math.min(2, rest.length - i);
    rows.push(rest.slice(i, i + n).map((src, j) => ({ src, k: i + j }))); i += n;
  }
  gallery.innerHTML = rows.map(r => `<div class="shot-row${r.length === 1 ? ' is-single' : ''}">` + r.map(({ src, k }) =>
    `<div class="shot has-image" style="--ar:.8"><img src="${src}" alt="${title}, image ${k + 2}"></div>`).join('') + '</div>').join('');
  gallery.querySelectorAll('.shot img').forEach(img => {
    const fit = () => { if (img.naturalWidth) img.parentNode.style.setProperty('--ar', (img.naturalWidth / img.naturalHeight).toFixed(4)); };
    if (img.complete) fit(); else img.addEventListener('load', fit);
  });
  gallery.classList.add('rows');
  gallery.classList.toggle('is-empty', images.length < 2);

  function swipe(srcs) {
    const stage = $('stage'), track = $('track'), titleBox = $('titleBox'), dotsBox = $('dots');
    const prevBtn = $('prevBtn'), nextBtn = $('nextBtn'), descMore = $('descMore'), crumb = $('crumb');
    const KO = window.SiteLang && window.SiteLang.lang === 'ko';
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // "3D / Title": the first word goes back to the list, like the back link
    if (crumb && back) { crumb.href = back.href; crumb.textContent = label; }
    const chrome = () => document.querySelectorAll('.chrome').forEach((el, i) => setTimeout(() => el.classList.remove('is-hidden'), i * 90));
    // phones: long text is cut to 4 lines → "More +"
    const descEl = document.querySelector('.head .desc');
    const syncMore = () => { descMore.hidden = !descEl || descEl.scrollHeight <= descEl.clientHeight + 2; };
    descMore.addEventListener('click', () => {
      const open = titleBox.classList.toggle('is-open');
      descMore.textContent = open ? (KO ? '접기 −' : 'Less −') : (KO ? '더보기 +' : 'More +');
    });
    if (KO) descMore.textContent = '더보기 +';
    if (!srcs.length) { stage.classList.add('is-empty'); prevBtn.remove(); nextBtn.remove(); chrome(); syncMore(); return; }

    let slides = [], index = 0, pos = 0, target = 0, reveal = 0, gap = 24, dragging = false;
    function layout() {
      const phone = innerWidth <= 700;
      const was = titleBox.classList.contains('is-open'); titleBox.classList.remove('is-open');
      const top = titleBox.getBoundingClientRect().bottom + (phone ? 22 : 34);   // below the text
      if (was) titleBox.classList.add('is-open');
      const bottom = innerHeight - (phone ? 52 : 70);                              // above the back / next line
      const room = Math.max(phone ? 200 : 260, bottom - top);
      const h = Math.min(room, innerHeight * (phone ? .62 : .74)), maxW = innerWidth * (phone ? .84 : .62);
      gap = Math.max(14, Math.round(h * .06));
      let x = 0;
      slides.forEach((s, i) => {
        let w = h * s.aspect, sh = h;
        if (w > maxW) { w = maxW; sh = w / s.aspect; }
        s.w = w;
        if (i > 0) x += slides[i - 1].w / 2 + gap + w / 2;
        s.x = x;
        Object.assign(s.el.style, { width: `${w}px`, height: `${sh}px`, left: `${x - w / 2}px`, top: `${-sh / 2}px` });
      });
      track.style.top = `${Math.min(top + room / 2, bottom - h / 2)}px`;
      const arrowsY = `${Math.min(top + room / 2, bottom - h / 2)}px`;
      prevBtn.style.top = nextBtn.style.top = arrowsY;
      target = -slides[index].x;
      syncMore();
    }
    const minT = () => -slides[slides.length - 1].x, clampT = v => Math.min(0, Math.max(minT(), v));
    const nearest = off => slides.reduce((b, s, i) => Math.abs(s.x + off) < Math.abs(slides[b].x + off) ? i : b, 0);
    function sync() {
      prevBtn.hidden = index <= 0; nextBtn.hidden = index >= slides.length - 1;
      [...dotsBox.children].forEach((d, k) => d.classList.toggle('on', k === index));
    }
    function goTo(i) { index = Math.max(0, Math.min(slides.length - 1, i)); target = -slides[index].x; sync(); }
    function frame() {
      pos += (target - pos) * (dragging ? .35 : .1);
      track.style.transform = `translate3d(${pos}px,0,0)`;
      const span = slides[index].w / 2 + gap + 120;
      slides.forEach((s, i) => {
        const d = Math.min(1, Math.abs(s.x + pos) / span), side = Math.sign(i - index);
        s.el.style.opacity = ((1 - d * .65) * (i === index ? 1 : reveal)).toFixed(3);   // the pictures beside are lighter
        s.el.style.transform = `translate3d(${(1 - reveal) * 80 * side}px,0,0)`;
        s.el.classList.toggle('is-side', i !== index);
      });
      requestAnimationFrame(frame);
    }
    [prevBtn, nextBtn, dotsBox].forEach(b => ['pointerdown', 'mousedown', 'touchstart'].forEach(t => b.addEventListener(t, e => e.stopPropagation())));
    prevBtn.addEventListener('click', () => goTo(index - 1));
    nextBtn.addEventListener('click', () => goTo(index + 1));

    // drag: the track follows the finger / mouse, and settles on the picture nearest where it was flung
    let startX = 0, startT = 0, lastX = 0, lastTime = 0, vel = 0, moved = 0, downSlide = -1;
    stage.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; startX = lastX = e.clientX; lastTime = performance.now(); startT = target; vel = 0; moved = 0;
      const el = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains('slide'));
      downSlide = el ? slides.findIndex(s => s.el === el) : -1;
      stage.setPointerCapture(e.pointerId); stage.classList.add('is-grabbing');
    });
    stage.addEventListener('pointermove', e => {
      if (!dragging) return;
      const now = performance.now(), dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      let t = startT + dx;
      if (t > 0) t *= .35;                       // rubber band past the first / last picture
      if (t < minT()) t = minT() + (t - minT()) * .35;
      target = t; vel = (e.clientX - lastX) / Math.max(8, now - lastTime); lastX = e.clientX; lastTime = now;
    });
    const end = () => {
      if (!dragging) return;
      dragging = false; stage.classList.remove('is-grabbing');
      if (moved < 6) return downSlide >= 0 && downSlide !== index ? goTo(downSlide) : goTo(index);   // a click on a side picture brings it in
      goTo(nearest(clampT(target + vel * 220)));
    };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    let wheelTimer = 0;
    addEventListener('wheel', e => {
      if (titleBox.classList.contains('is-open') && titleBox.contains(e.target)) return;   // reading the opened text
      e.preventDefault();
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      target = clampT(target - d);
      clearTimeout(wheelTimer); wheelTimer = setTimeout(() => goTo(nearest(target)), 140);
    }, { passive: false });
    addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
    });
    addEventListener('resize', () => { layout(); pos = target; });

    Promise.all(srcs.map(src => new Promise(res => {
      const im = new Image();
      im.onload = () => res({ src, aspect: im.naturalWidth / im.naturalHeight || .8 });
      im.onerror = () => res({ src, aspect: .8 });
      im.src = src;
    }))).then(loaded => {
      slides = loaded.map((d, i) => {
        const el = document.createElement('figure'); el.className = 'slide';
        el.innerHTML = `<img src="${d.src}" alt="${title}, image ${i + 1}">`;
        track.appendChild(el);
        return { el, aspect: d.aspect, w: 0, x: 0 };
      });
      if (slides.length > 1) slides.forEach((_, k) => {
        const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Picture ${k + 1}`);
        b.addEventListener('click', () => goTo(k)); dotsBox.appendChild(b);
      });
      if (slides.length < 2) { prevBtn.remove(); nextBtn.remove(); }
      layout(); pos = target; sync();
      requestAnimationFrame(frame);
      chrome();
      const t0 = performance.now();
      (function tick(now) { const p = reduceMotion ? 1 : Math.min(1, (now - t0) / 750); reveal = 1 - Math.pow(1 - p, 3); if (p < 1) requestAnimationFrame(tick); })(t0);
    });
  }
})();
