/* Guestbook storage (Supabase). Fill in the two values from
   Supabase → Project Settings → API:  Project URL  and  the "anon" "public" key.
   The key is meant to be public; the table's rules (guestbook.sql) only let visitors read messages
   and add new ones. Only a message's writer can delete it (guestbook-delete.sql): their browser keeps its secret key. */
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
    const get = cols => fetch(`${cfg().url}/rest/v1/guestbook?select=${cols}&order=created_at.desc&limit=${limit}`, { headers: headers() });
    let r = await get('id,nickname,message,created_at,avatar');
    if (!r.ok) r = await get('id,nickname,message,created_at');   // table without characters yet (guestbook-avatar.sql not run)
    if (!r.ok) throw new Error('guestbook list ' + r.status);
    return r.json();
  }
  // the writer's own messages: id → secret key, kept only in this browser
  const MINE = 'gbMine';
  const mine = () => { try { return JSON.parse(localStorage.getItem(MINE) || '{}'); } catch (e) { return {}; } };
  const keepMine = m => { try { localStorage.setItem(MINE, JSON.stringify(m)); } catch (e) {} };
  const isMine = id => !!mine()[id];
  async function sha256hex(t) {
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function add(nickname, message, avatar, avatarShort) {
    if (!ready()) throw new Error('not connected');
    const key = crypto.randomUUID() + crypto.randomUUID();
    const post = body => fetch(`${cfg().url}/rest/v1/guestbook?select=id`, {
      method: 'POST', headers: { ...headers(), Prefer: 'return=representation' }, body: JSON.stringify(body),
    });
    const delete_hash = await sha256hex(key);
    let r = await post({ nickname, message, delete_hash, avatar });
    if (r.status === 400 && avatarShort && avatarShort !== avatar) r = await post({ nickname, message, delete_hash, avatar: avatarShort });   // table allowing only the older, shorter code
    if (r.status === 400) r = await post({ nickname, message, delete_hash });   // table without characters yet
    if (r.status === 400) r = await post({ nickname, message });   // table without delete support yet: post without a key
    if (!r.ok) throw new Error('guestbook add ' + r.status);
    const rows = await r.json().catch(() => []);
    if (rows[0] && rows[0].id != null) { const m = mine(); m[rows[0].id] = key; keepMine(m); }
  }
  async function remove(id) {
    const key = mine()[id]; if (!key) throw new Error('not yours');
    const r = await fetch(`${cfg().url}/rest/v1/rpc/guestbook_delete`, {
      method: 'POST', headers: headers(), body: JSON.stringify({ p_id: id, p_key: key }),
    });
    if (!r.ok) throw new Error('guestbook delete ' + r.status);
    const ok = await r.json();
    if (ok) { const m = mine(); delete m[id]; keepMine(m); }
    return ok;
  }
  return { ready, list, add, remove, isMine };
})();
