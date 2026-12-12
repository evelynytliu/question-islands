/* 問號群島 · 雲端存檔（Supabase + Google 登入）
   做法跟 kiddolens 一樣：大人用 Google 登入，全家孩子的進度存在 wenhao_saves 同一筆（data.kids），每玩完一關在 wenhao_plays 記一筆（kid 欄位記是哪個孩子）。
   沒設定 js/config.js、或開在別的網頁框框裡（例如 Claude 的試玩預覽），就只存在這個瀏覽器。 */
window.CLOUD = (() => {
  const cfg = window.WENHAO_CLOUD || {};
  const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const configured = !!(cfg.url && cfg.key);
  const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.97.0/+esm';
  const PENDING = 'wenhao-pending-plays';
  const RETURN = 'wenhao-return';

  let sb = null, loading = null, user = null;
  const subs = [];
  const C = {
    configured, framed,
    get canLogin() { return configured && !framed; },
    get user() { return user; },
    state: configured ? 'loading' : 'off',   // off | loading | out | syncing | ok | error | notable
    lastSync: null,
    error: '',
    onChange(f) { subs.push(f); },
  };
  const emit = ev => subs.forEach(f => { try { f(ev, C); } catch (e) { console.error(e); } });
  const set = (state, error = '') => { C.state = state; C.error = error; emit('state'); };

  function client() {
    if (!loading) loading = import(SDK).then(m => {
      sb = m.createClient(cfg.url, cfg.key, {
        // 自己的 storageKey：同一個 github.io 網域上的 kiddolens 登入，不會跟這裡混在一起
        auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true, storageKey: 'wenhao-auth' }
      });
      return sb;
    });
    return loading;
  }

  // Google 登入回來時網址會帶 ?code=…；交換完登入狀態就把它清掉，回到原本的畫面
  function cleanUrl() {
    const u = new URL(location.href);
    const err = u.searchParams.get('error_description') || u.searchParams.get('error');
    if (!u.searchParams.has('code') && !err) return '';
    ['code', 'error', 'error_code', 'error_description', 'state'].forEach(k => u.searchParams.delete(k));
    let back = '';
    try { back = sessionStorage.getItem(RETURN) || ''; sessionStorage.removeItem(RETURN); } catch (e) { /* */ }
    history.replaceState(null, '', u.pathname + u.search + (back || u.hash));
    return err || '';
  }

  C.start = async () => {
    if (!configured) return;
    if (framed) { set('out'); return; }
    try {
      await client();
      sb.auth.onAuthStateChange((ev, session) => {
        const was = user && user.id;
        user = session ? session.user : null;
        // 不要在這個回呼裡直接呼叫 Supabase（官方建議），用 setTimeout 讓出去
        setTimeout(() => {
          if (user && (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION') && was !== user.id) emit('signin');
          else if (!user && ev !== 'TOKEN_REFRESHED') { set('out'); emit('signout'); }
        }, 0);
      });
      const { data } = await sb.auth.getSession();
      const err = cleanUrl();
      if (err) set('error', '登入沒有完成：' + err);
      else if (!data.session) set('out');
    } catch (e) {
      console.error(e); cleanUrl(); set('error', '連不上雲端，先存在這個瀏覽器。');
    }
  };

  C.signIn = async () => {
    if (!C.canLogin) return;
    try { sessionStorage.setItem(RETURN, location.hash); } catch (e) { /* */ }
    await client();
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } }
    });
    if (error) set('error', '登入沒有完成：' + error.message);
  };

  C.signOut = async () => { if (sb) await sb.auth.signOut(); user = null; set('out'); emit('signout'); };

  C.name = () => {
    const u = C.user; if (!u) return '';
    const m = u.user_metadata || {};
    return m.full_name || m.name || (u.email || '').replace(/@.*/, '');
  };
  C.avatar = () => { const u = C.user; return (u && u.user_metadata && (u.user_metadata.avatar_url || u.user_metadata.picture)) || ''; };

  const missing = e => e && (e.code === '42P01' || e.code === 'PGRST205' || /does not exist|schema cache/i.test(e.message || ''));
  const fail = e => { console.error(e); set(missing(e) ? 'notable' : 'error', missing(e) ? '雲端資料表還沒建好。' : '雲端存檔失敗，先存在這個瀏覽器，下次再試。'); throw e; };

  C.pull = async () => {
    if (!user) return null;
    const { data, error } = await sb.from('wenhao_saves').select('data, updated_at').eq('user_id', user.id).maybeSingle();
    if (error) fail(error);
    return data;
  };

  C.push = async state => {
    if (!user) return;
    set('syncing');
    const { error } = await sb.from('wenhao_saves').upsert({ user_id: user.id, data: state, updated_at: new Date().toISOString() });
    if (error) fail(error);
    C.lastSync = new Date(); set('ok');
  };

  // wenhao_plays 的 kid 欄位（哪個孩子玩的）：資料表還沒加這欄時，先不送 kid，紀錄照樣存
  let kidCol = true;
  const noKid = e => e && /kid/.test(e.message || '') && (e.code === 'PGRST204' || e.code === '42703' || /column/i.test(e.message || ''));
  const strip = rows => rows.map(r => { const o = Object.assign({}, r); delete o.kid; return o; });
  async function insertPlays(rows) {
    let { error } = await sb.from('wenhao_plays').insert(kidCol ? rows : strip(rows));
    if (error && kidCol && noKid(error)) { kidCol = false; ({ error } = await sb.from('wenhao_plays').insert(strip(rows))); }
    return error;
  }

  const queue = () => { try { return JSON.parse(localStorage.getItem(PENDING) || '[]'); } catch (e) { return []; } };
  const setQueue = q => { try { localStorage.setItem(PENDING, JSON.stringify(q.slice(-200))); } catch (e) { /* */ } };

  // 玩完一關記一筆；沒登入或斷線時先排隊，登入後補送
  C.logPlay = async rec => {
    const row = Object.assign({ played_at: new Date().toISOString() }, rec);
    if (!configured) return;
    if (!user) { setQueue(queue().concat(row)); return; }
    const error = await insertPlays([row]);
    if (error) { setQueue(queue().concat(row)); console.error(error); }
  };

  C.flush = async () => {
    const q = queue(); if (!user || !q.length) return;
    const error = await insertPlays(q);
    if (!error) setQueue([]); else console.error(error);
  };

  C.plays = async (limit = 60) => {
    if (!user) return [];
    const cols = 'island, level_id, level_name, age, lines, stickers, played_at';
    let { data, error } = await sb.from('wenhao_plays').select((kidCol ? 'kid, ' : '') + cols).order('played_at', { ascending: false }).limit(limit);
    if (error && kidCol && noKid(error)) { kidCol = false; ({ data, error } = await sb.from('wenhao_plays').select(cols).order('played_at', { ascending: false }).limit(limit)); }
    if (error) fail(error);
    return data || [];
  };

  C._emit = emit;   // 測試用：模擬登入事件
  return C;
})();
