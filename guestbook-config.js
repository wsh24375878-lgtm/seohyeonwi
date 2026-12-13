/* Guestbook storage (Supabase). Fill in the two values from
   Supabase → Project Settings → API:  Project URL  and  the "anon" "public" key.
   The anon key is meant to be public; the table's row-level-security rules (guestbook.sql)
   only let visitors read messages and add new ones — not change or delete them. */
window.GUESTBOOK = {
  url: 'https://qfbbmarzbpawixdjznuc.supabase.co',
  key: 'sb_publishable_MA6vq7xN0GFLaOhSEe2gkw_JLrRH-5c',   // publishable (public) key — safe in a web page
};

/* tiny client: list the latest messages, add one */
window.Guestbook = (() => {
  const cfg = () => window.GUESTBOOK || {};
  const ready = () => !!(cfg().url && cfg().key);
  // a new publishable key (sb_publishable_…) goes in apikey only; an old anon JWT (eyJ…) also as a Bearer token
  const headers = () => Object.assign({ apikey: cfg().key, 'Content-Type': 'application/json' },
    /^eyJ/.test(cfg().key) ? { Authorization: `Bearer ${cfg().key}` } : {});
  async function list(limit = 60) {
    if (!ready()) return [];
    const r = await fetch(`${cfg().url}/rest/v1/guestbook?select=nickname,message,created_at&order=created_at.desc&limit=${limit}`, { headers: headers() });
    if (!r.ok) throw new Error('guestbook list ' + r.status);
    return r.json();
  }
  async function add(nickname, message) {
    if (!ready()) throw new Error('not connected');
    const r = await fetch(`${cfg().url}/rest/v1/guestbook`, {
      method: 'POST', headers: { ...headers(), Prefer: 'return=minimal' },
      body: JSON.stringify({ nickname, message }),
    });
    if (!r.ok) throw new Error('guestbook add ' + r.status);
  }
  return { ready, list, add };
})();
