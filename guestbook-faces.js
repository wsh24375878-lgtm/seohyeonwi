/* Guestbook characters: small line-drawn faces in the site's black strokes.
   A visitor picks the one that looks most like them; its number is saved with the message.
   Each face: back (drawn behind the head), front (drawn over it), and an optional face override. */
window.GB_FACES = (() => {
  const EYES = '<path class="eye" d="M16.5 22.5h.01M23.5 22.5h.01"/>';
  const SMILE = '<path d="M17.5 26.6q2.5 1.9 5 0"/>';
  const HEAD = '<circle cx="20" cy="22" r="10.5" fill="#fff"/>';
  const faces = [
    { name: '짧은 머리', front: '<path d="M9.6 21c-.6-7 4-11.5 10.4-11.5 6.6 0 11 4.5 10.4 11.5-4-.6-7.6-3-9.4-6.4-2 3.6-6.4 6-11.4 6.4z" fill="#fff"/>' },
    { name: '긴 생머리', back: '<path d="M9 34.5c-1.8-3.4-2.6-8.4-2.6-13.5a13.6 13.6 0 0 1 27.2 0c0 5.1-.8 10.1-2.6 13.5" fill="#fff"/>',
      front: '<path d="M9.6 20.5c4.6-.4 8.4-3 10.4-7 2 4 5.8 6.6 10.4 7" />' },
    { name: '단발 앞머리', back: '<path d="M8.4 29V21a11.6 11.6 0 0 1 23.2 0v8z" fill="#fff"/>',
      front: '<path d="M9.8 19.4c.8-5.8 5-9 10.2-9s9.4 3.2 10.2 9z" fill="#fff"/>' },
    { name: '양갈래 번', back: '<circle cx="11" cy="12.5" r="4" fill="#fff"/><circle cx="29" cy="12.5" r="4" fill="#fff"/>',
      front: '<path d="M9.7 20.4C10.4 14.6 14.6 11.5 20 11.5s9.6 3.1 10.3 8.9M20 11.5v5" />' },
    { name: '곱슬머리', front: '<path d="M9.4 22.4c-2.6-2.6-1-6.6 1.6-7-.4-3.4 2.8-5.8 5.8-4.6 1.4-2.6 5-2.6 6.4 0 3-1.2 6.2 1.2 5.8 4.6 2.6.4 4.2 4.4 1.6 7-2.4-1.4-3.6-3-4.2-4.8-1.6 1.4-4 2-6.4 2s-4.8-.6-6.4-2c-.6 1.8-1.8 3.4-4.2 4.8z" fill="#fff"/>' },
    { name: '안경', front: '<path d="M9.9 17.6c1.2-5 5-7.6 10.1-7.6s8.9 2.6 10.1 7.6c-3.6-.2-7.6-1.4-10.1-3.6-2.5 2.2-6.5 3.4-10.1 3.6z" fill="#fff"/><circle cx="16.3" cy="23" r="2.9"/><circle cx="23.7" cy="23" r="2.9"/><path d="M19.2 22.8h1.6"/>', mouth: '<path d="M18 28.8q2 1.5 4 0"/>' },
    { name: '모자', front: '<path d="M9.5 19.6a10.5 10.5 0 0 1 21 0z" fill="#fff"/><path d="M30.5 19.6h5.5"/><path d="M20 9.2v-1.4"/>' },
    { name: '포니테일', back: '<path d="M28.5 13.5c5.2.4 7.4 5 6 10.6-1-3-2.8-4.6-5-5.2" fill="#fff"/>',
      front: '<path d="M9.6 20.6c.4-6.8 4.6-11 10.4-11s10 4.2 10.4 11c-5.6-.6-12-2.4-16-6-1.2 2.4-2.6 4.6-4.8 6z" fill="#fff"/>' },
    { name: '수염', front: '<path d="M10 18.4c.8-5.6 5-8.6 10-8.6s9.2 3 10 8.6"/><path d="M10.6 25.4c1.2 4.8 4.8 7.6 9.4 7.6s8.2-2.8 9.4-7.6c-2.4 1.6-5.6 2.4-9.4 2.4s-7-.8-9.4-2.4z" fill="#fff"/><path d="M16.6 26.6q3.4-1.8 6.8 0"/>',
      mouth: '' },
    { name: '고양이', back: '<path d="M11.2 17 12 7.6l7 5.4M28.8 17 28 7.6l-7 5.4" fill="#fff"/>',
      front: '<path d="M18.4 25h3.2l-1.6 1.6z" fill="#050505" stroke-width="1"/>', mouth: '<path d="M17 27.6q1.5 1.2 3-.6 1.5 1.8 3 .6"/>' },
  ];
  const svg = (i, size = 40) => {
    const f = faces[i] || faces[0];
    return `<svg class="face" viewBox="0 0 40 40" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`
      + (f.back || '') + HEAD + (f.front || '') + EYES + (f.mouth != null ? f.mouth : SMILE) + '</svg>';
  };
  return { count: faces.length, name: i => (faces[i] || faces[0]).name, svg };
})();
