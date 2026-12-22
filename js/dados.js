// Armazenamento: cópia local imediata + banco privado da pessoa (sincroniza entre aparelhos).
{
  const KINDS = ['topic', 'ct', 'q', 'cq', 'case', 'rep', 'sim', 'lib', 'career', 'contest', 'path', 'comp', 'proj', 'goal', 'ev', 'ses', 'law', 'cfg'];
  const LS = 'fmh:v1', T0 = 'fmh:uid';
  const data = Object.fromEntries(KINDS.map(k => [k, {}]));
  let out = {}, busy = {}, col = null, uid = null, status = 'local', timer = 0, subs = [];
  const ls = f => { try { return f(); } catch { return null; } };

  const saved = ls(() => JSON.parse(localStorage.getItem(LS)));
  if (saved) { for (const k of KINDS) Object.assign(data[k], saved.data?.[k]); out = saved.out || {}; }

  let ok = true;
  const persist = () => { ok = ls(() => (localStorage.setItem(LS, JSON.stringify({ data, out })), true)) === true; };
  const later = () => { clearTimeout(timer); timer = setTimeout(persist, 250); };
  addEventListener('pagehide', persist);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { persist(); if (col) flushAll(); } });

  const setStatus = s => { if (s !== status) { status = s; subs.forEach(f => f('status')); } };

  async function flush(key) {
    if (!col || busy[key] || !(key in out)) return;
    busy[key] = 1;
    const op = out[key], [kind, id] = split(key);
    try {
      const ref = col(kind).doc(id);
      await (op === null ? ref.delete() : ref.set(op));
      if (out[key] === op) delete out[key];
      busy[key] = 0; later();
      if (key in out) flush(key); else if (!Object.keys(out).length) setStatus('sync');
    } catch (e) {
      busy[key] = 0;
      if (e?.code === 'unavailable' || e?.code === 'resource_exhausted') { setStatus('wait'); setTimeout(() => flush(key), 8000 + Math.random() * 6000); }
      else setStatus('error');
    }
  }
  const split = key => { const i = key.indexOf('/'); return [key.slice(0, i), key.slice(i + 1)]; };
  const flushAll = () => Object.keys(out).forEach((k, i) => setTimeout(() => flush(k), i * 60));

  function write(kind, id, val) {
    if (val === null) delete data[kind][id]; else data[kind][id] = val;
    if (window.claude?.use) out[kind + '/' + id] = val; later(); // fora do Claude não há fila de envio
    if (col) { setStatus('wait'); clearTimeout(write[kind + id]); write[kind + id] = setTimeout(() => flush(kind + '/' + id), 400); }
  }

  window.DB = {
    KINDS, data,
    get status() { return status; }, get localOk() { return ok; },
    get: (k, id) => data[k][id],
    all: k => Object.entries(data[k]).map(([id, v]) => ({ id, ...v })),
    put(k, id, v) { const c = JSON.parse(JSON.stringify(v)); delete c.id; c._t = Date.now(); write(k, id, c); return id; },
    patch(k, id, v) { return this.put(k, id, { ...data[k][id], ...v }); },
    add(k, v) { return this.put(k, Date.now().toString(36) + Math.random().toString(36).slice(2, 6), v); },
    del: (k, id) => write(k, id, null),
    on: f => subs.push(f),
    persist,
  };

  async function connect() {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    uid = await user?.id?.();
    if (!db || !uid) { setStatus('local'); return; }
    // Outra conta no mesmo aparelho: não mistura os dados.
    const prev = ls(() => localStorage.getItem(T0));
    if (prev && prev !== uid) { KINDS.forEach(k => { data[k] = {}; }); out = {}; }
    ls(() => localStorage.setItem(T0, uid));
    const c = k => db.collection('data/users/' + uid + '/lists/' + k);
    setStatus('wait');
    const pend = new Set(KINDS);
    const slow = setTimeout(() => pend.size && setStatus('error'), 12000);
    for (const kind of KINDS) {
      c(kind).onSnapshot(snap => {
        if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
        const next = {};
        snap.docs.forEach(d => { next[d.id] = JSON.parse(JSON.stringify(d.data())); });
        for (const key of Object.keys(out)) {
          const [k, id] = split(key);
          if (k !== kind) continue;
          if (out[key] && next[id]?._t > out[key]._t) { delete out[key]; continue; }
          if (out[key] === null) delete next[id]; else next[id] = out[key];
        }
        const changed = JSON.stringify(sort(next)) !== JSON.stringify(sort(data[kind]));
        data[kind] = next;
        if (pend.delete(kind) && !pend.size) { clearTimeout(slow); col = c; setStatus(Object.keys(out).length ? 'wait' : 'sync'); flushAll(); }
        if (changed) { later(); subs.forEach(f => f('data')); }
      }, () => { clearTimeout(slow); col = null; setStatus('error'); });
    }
  }
  const sort = o => Object.keys(o).sort().map(k => [k, Object.keys(o[k]).sort().map(p => [p, o[k][p]])]);
  connect().catch(() => setStatus('local'));
}
