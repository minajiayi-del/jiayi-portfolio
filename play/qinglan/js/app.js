/* =================== 工具函数 =================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = v => '¥' + Number(v).toLocaleString('zh-CN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const usd = v => '$' + Number(v).toFixed(2);
const big = v => v >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(1) + 'K' : String(Math.round(v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function toast(msg) { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }
function copy(text) { const ok = () => toast(Icon('check', 15) + ' 已复制'); (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(ok, () => { const a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); ok(); }); }
function modal(html, onMount) { const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.innerHTML = `<div class="modal">${html}</div>`; bg.onclick = e => { if (e.target === bg) bg.remove(); }; document.body.append(bg); onMount && onMount(bg.firstChild, () => bg.remove()); return bg; }
const groupOf = name => GROUPS.find(g => g.name === name);

// 术语说明（全站悬停提示）
const GLOSSARY = {
  'API Key': 'API 密钥：工具调用服务时使用的身份凭证，相当于专供软件使用的密码，请勿泄露。',
  'Base URL': '接口地址：工具发送请求的目标地址，即本平台的 API 入口。',
  '模型名称': '指定调用的大模型，例如 gpt-6.2-astra。需与模型列表完全一致。',
  'Token': '模型处理文本的计量单位，约 0.5–1 个汉字。1 刀额度约等于 100 万 token。',
  '并发': '同一时间可同时处理的请求数量。默认 5，多工具并行时可升级。',
  '刀': '美元额度单位的通俗称呼，30 刀即 30 美元额度。',
  '兑换码': '购买后自动发放的凭证，在平台兑换后转为账户额度。',
  '分组': '决定密钥可调用的模型范围与计费倍率，例如“Claude”分组仅包含 Claude 系列模型。',
  '/v1': '接口版本路径。OpenAI 兼容工具通常需要在接口地址末尾添加 /v1。',
};
const T = (k, label) => `<span class="term" data-tip="${esc(GLOSSARY[k])}">${label || k}</span>`;

/* =================== 会话与用户状态 =================== */
const DEF_USER = { email: '', balance: 0, redeemed: [], keys: [], tool: '', keyId: '', model: 'gpt-6.2-astra', copied: false, tested: false };
const Session = {
  get() { return JSON.parse(localStorage.getItem('ql_session') || 'null'); },
  set(s) { localStorage.setItem('ql_session', JSON.stringify(s)); },
  clear() { localStorage.removeItem('ql_session'); },
};
const U = {
  s: JSON.parse(localStorage.getItem('ql_user') || 'null') || structuredClone(DEF_USER),
  save() { localStorage.setItem('ql_user', JSON.stringify(this.s)); },
  reset() { const e = this.s.email; this.s = structuredClone(DEF_USER); this.s.email = e; this.save(); },
  get steps() {
    const s = this.s;
    return [
      { k: 'reg', icon: 'user', t: '注册登录', d: '创建平台账号', done: !!s.email, go: '#/u/start' },
      { k: 'redeem', icon: 'ticket', t: '兑换额度', d: '输入购买获得的兑换码', done: s.redeemed.length > 0, go: '#/u/redeem' },
      { k: 'key', icon: 'key', t: '创建密钥', d: '生成 API Key', done: s.keys.length > 0, go: '#/u/keys' },
      { k: 'tool', icon: 'plug', t: '配置工具', d: '复制对应工具的配置', done: s.copied, go: '#/u/connect' },
      { k: 'use', icon: 'play', t: '开始使用', d: '完成连通性测试', done: s.tested, go: '#/u/connect' },
    ];
  },
};
const TRIAL_CODES = { 'QL-WELCOME-30': 30 };

/* =================== 导航 =================== */
const NAV = {
  user: [
    ['快速开始'],
    ['#/u/start', 'start', '新手中心', 'nav-start'], ['#/u/connect', 'plug', '接入助手', 'nav-connect'], ['#/u/models', 'compass', '模型选择向导', 'nav-models'],
    ['账户'],
    ['#/u/redeem', 'ticket', '兑换码'], ['#/u/keys', 'key', 'API 密钥'], ['#/u/usage', 'chart', '用量统计'],
    ['支持'],
    ['#/u/help', 'stethoscope', '帮助与错误诊断', 'nav-help'], ['#/u/notice', 'megaphone', '公告'],
  ],
  admin: [
    ['总览'],
    ['#/a/dash', 'dashboard', '仪表盘'], ['#/a/ops', 'pulse', '运维监控'], ['#/a/growth', 'target', '运营看板'], ['#/a/issues', 'flow', '问题归类与改进'],
    ['管理'],
    ['#/a/users', 'users', '用户管理'], ['#/a/groups', 'layers', '分组管理'], ['#/a/models', 'cpu', '模型目录'], ['#/a/channels', 'route', '渠道管理'], ['#/a/products', 'bag', '套餐与订单'], ['#/a/redeem', 'ticket', '兑换码'], ['#/a/usage', 'receipt', '使用记录'],
    ['运营'],
    ['#/a/notice', 'megaphone', '公告'], ['#/a/scripts', 'chat', '标准回复'], ['#/a/settings', 'settings', '系统设置'],
  ],
};

const App = {
  role: localStorage.getItem('ql_role') || 'admin',
  setRole(r) { this.role = r; localStorage.setItem('ql_role', r); location.hash = r === 'user' ? '#/u/start' : '#/a/dash'; guideFab(); },
  render() {
    const sess = Session.get();
    const PUB = { '#/': renderLanding, '#/register': renderRegister, '#/login': renderLogin };
    const raw = location.hash || '#/';
    if (!sess) { document.body.classList.add('pub-mode'); if (!PUB[raw]) { location.hash = '#/login'; return; } PUB[raw](); guideFab(); return; }
    document.body.classList.remove('pub-mode'); $$('.mail-notice').forEach(n => n.remove());
    $('#login-root').innerHTML = '';
    if (PUB[raw]) { location.hash = this.role === 'user' || sess.role !== '管理员' ? '#/u/start' : '#/a/dash'; return; }
    const h = raw;
    const isUser = h.startsWith('#/u/');
    if (sess.role !== '管理员' && !isUser) { location.hash = '#/u/start'; return; }
    if ((isUser ? 'user' : 'admin') !== this.role) { this.role = isUser ? 'user' : 'admin'; localStorage.setItem('ql_role', this.role); }
    const page = PAGES[h] || PAGES[this.role === 'user' ? '#/u/start' : '#/a/dash'];
    $('#nav').innerHTML = NAV[this.role].map(n => n.length === 1 ? `<div class="sec">${n[0]}</div>` : `<a href="${n[0]}" class="${n[0] === h ? 'on' : ''}" ${n[3] ? `data-tour="${n[3]}"` : ''}>${Icon(n[1], 18)}${n[2]}</a>`).join('');
    $('.role-switch').style.display = sess.role === '管理员' ? '' : 'none';
    $$('.role-switch button').forEach(b => b.classList.toggle('on', b.dataset.role === this.role));
    $('#top-title').textContent = page.title; $('#top-sub').textContent = page.sub || '';
    const initials = sess.email.slice(0, 2).toUpperCase();
    $('#top-extra').innerHTML = `${this.role === 'user' ? `<span class="pill">${Icon('wallet', 15)} 余额 <b class="acc">${usd(U.s.balance)}</b></span>` : `<span class="pill">${Icon('wallet', 15)} 今日成交 <b class="acc">${money(todayRev)}</b></span>`}
      <button class="btn guide-top" id="g-top">${Icon('compass', 16)}${this.role === 'user' ? '新手引导' : '运营上手指南'}</button><span class="pill">${Icon('bell', 15)}</span>
      <div class="user-menu" tabindex="0"><div class="row" style="gap:8px;cursor:pointer"><span class="avatar">${initials}</span><div style="line-height:1.25"><div style="font-size:13px">${esc(sess.email)}</div><div class="muted" style="font-size:11px">${sess.role}</div></div></div>
        <div class="dd"><a id="m-tour">${Icon('play', 15)} ${this.role === 'user' ? '用户新手引导' : '运营上手指南'}</a><a id="m-reset">${Icon('refresh', 15)} 重置接入进度</a><a id="m-theme">${Icon('sun', 15)} 切换深色 / 浅色</a><a id="m-out">${Icon('logout', 15)} 退出登录</a></div></div>`;
    $('#m-tour').onclick = () => Guide.start(this.role === 'admin' ? 'admin' : 'user', 0); $('#g-top').onclick = () => Guide.start(this.role === 'admin' ? 'admin' : 'user', 0);
    $('#m-reset').onclick = () => { if (confirm('将清空兑换记录、密钥与接入进度，确认重置？')) { U.reset(); this.setRole('user'); } };
    $('#m-theme').onclick = () => { document.body.classList.toggle('light'); localStorage.setItem('ql_light', document.body.classList.contains('light') ? '1' : ''); };
    $('#m-out').onclick = () => { Session.clear(); Guide.exit(); if (location.hash === '#/login') this.render(); else location.hash = '#/login'; };
    $('#content').innerHTML = page.html();
    page.mount && page.mount(); bindKbWall(); guideFab();
    $$('[data-range]').forEach(b => b.onclick = () => { RANGE = b.dataset.range; localStorage.setItem('ql_range', RANGE); App.render(); });
    $('#content').scrollTop = 0;
  },
};

/* =================== 用户端页面 =================== */
const PAGES = {};
const sectionTitle = (icon, text, tone = 'teal') => `<h3>${IconTile(icon, tone, 16).replace('itile', 'itile sm')}${text}</h3>`;

PAGES['#/u/start'] = {
  title: '新手中心', sub: '五步完成接入，首次使用约需 5 分钟',
  html() {
    const st = U.steps, n = st.filter(s => s.done).length, cur = st.findIndex(s => !s.done);
    return `
    <div class="banner mb"><div class="row between"><div><h2 style="margin:0 0 6px">${n === 5 ? '接入已完成' : `距离完成接入还有 ${5 - n} 步`}</h2>
      <div class="muted">${SITE.name}为 Claude Code、Codex、Antigravity、VSCode 插件等开发工具提供统一的大模型接口。按以下步骤完成配置后即可在工具中调用模型。</div></div>
      <div style="width:240px"><div class="row between muted" style="font-size:12px;margin-bottom:6px"><span>接入进度</span><span>${n}/5</span></div><div class="progress"><i style="width:${n * 20}%"></i></div>${!Guide.isActive() ? `<button class="btn sm pri mt" id="g-open" style="width:100%">${Icon('compass', 14)} ${n < 5 ? '开启新手引导' : '再看一遍新手引导'}</button>` : ''}</div></div></div>
    <div class="steps mb" data-tour="steps">${st.map((s, i) => `<div class="step ${s.done ? 'done' : i === cur ? 'cur' : ''}" data-go="${s.go}"><div class="row between"><div class="n">${s.done ? Icon('check', 15) : i + 1}</div><span class="muted">${Icon(s.icon, 18)}</span></div><b>${s.t}</b><small>${s.d}</small>
      <div style="margin-top:10px">${s.done ? '<span class="tag g">已完成</span>' : i === cur ? `<span class="tag b">前往 ${Icon('arrow', 12)}</span>` : '<span class="tag">待完成</span>'}</div></div>`).join('')}</div>
    <div class="grid g2">
      <div class="card" data-tour="trio">${sectionTitle('key', '接入所需的三项信息')}
        <div class="grid g3" style="text-align:center">
          ${[['key', 'teal', 'API Key', '在“API 密钥”页创建'], ['route', 'blue', 'Base URL', SITE.baseUrl], ['cpu', 'indigo', '模型名称', 'gpt-6.2-astra 等']].map(([ic, tone, b, c]) => `<div style="background:var(--panel2);border-radius:12px;padding:14px">${IconTile(ic, tone)}<div style="margin:8px 0 4px"><b>${T(b)}</b></div><div class="muted mono" style="font-size:11px;word-break:break-all">${c}</div></div>`).join('')}
        </div><p class="muted" style="margin:12px 0 0;font-size:13px">各类工具的配置本质上均为填写以上三项。<a href="#/u/connect">接入助手</a>可根据工具自动生成完整配置。</p></div>
      <div class="card">${sectionTitle('flow', '服务架构', 'blue')}
        <div class="row" style="justify-content:space-around;text-align:center;margin:14px 0 8px">
          ${[['monitor', 'teal', '开发工具', 'Claude Code / Codex / IDE'], ['logo', 'blue', SITE.name + '网关', '鉴权 · 计费 · 调度'], ['brain', 'indigo', '上游模型', 'GPT / Claude / Gemini / Grok']].map(([ic, tone, a, b], i) => `<div>${IconTile(ic, tone, 22)}<div style="margin-top:6px"><b>${a}</b></div><div class="muted" style="font-size:12px">${b}</div></div>${i < 2 ? `<div class="acc">${Icon('arrow', 22)}</div>` : ''}`).join('')}
        </div><p class="muted" style="font-size:13px;line-height:1.7;margin:8px 0 0">用户无需分别处理各家模型的网络环境、支付方式与接口差异，通过<b>一个接口地址、一个密钥</b>即可调用全部已开通模型。</p></div>
    </div>
    <div class="card mt">${sectionTitle('help', '常见问题', 'cyan')}${FAQ.slice(0, 4).map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}<a href="#/u/help">查看全部 ${Icon('arrow', 13)}</a></div>`;
  },
  mount() { $$('.step').forEach(el => el.onclick = () => location.hash = el.dataset.go); const g = $('#g-open'); if (g) g.onclick = () => Guide.start('user', 0); },
};

PAGES['#/u/redeem'] = {
  title: '兑换码', sub: '输入购买后获得的兑换码，额度将即时到账',
  html() {
    return `<div class="grid g21"><div class="card" data-tour="redeem">${sectionTitle('ticket', '兑换额度')}
      <div class="row"><input id="code" placeholder="请输入兑换码，格式如 QL-XXXXXX-0000" style="flex:1;font-family:Consolas"><button class="btn pri big" id="do-redeem">${Icon('check', 16)}兑换</button></div>
      <div id="redeem-msg" style="margin-top:10px;min-height:22px"></div>
      <div class="muted" style="font-size:12px;line-height:1.9">${Icon('gift', 14)} 新用户体验码：<a href="javascript:;" class="fill" data-c="QL-WELCOME-30">QL-WELCOME-30</a>（30 刀，每个账号限用一次）<br>${Icon('info', 14)} 系统会自动去除首尾空格与换行，且不区分大小写。</div></div>
      <div class="card">${sectionTitle('bag', '规格说明', 'blue')}${PRODUCTS.slice(0, 4).map(p => `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><div><b>${p.name}</b><div class="muted" style="font-size:12px">${p.desc}</div></div><span class="acc">${money(p.price)}</span></div>`).join('')}
      <p class="muted" style="font-size:12px">1 ${T('刀')} ≈ 100 万 ${T('Token')}。首次使用建议选择体验规格。</p></div></div>
      <div class="card mt">${sectionTitle('list', '兑换记录', 'cyan')}${U.s.redeemed.length ? `<table><tr><th>兑换码</th><th>额度</th><th>时间</th></tr>${U.s.redeemed.map(r => `<tr><td class="mono">${r.code}</td><td class="good">+${usd(r.value)}</td><td>${r.time}</td></tr>`).join('')}</table>` : '<div class="empty">暂无兑换记录</div>'}</div>`;
  },
  mount() {
    $$('.fill').forEach(a => a.onclick = () => $('#code').value = '  ' + a.dataset.c + '\n');
    $('#do-redeem').onclick = () => {
      const msg = $('#redeem-msg'), raw = $('#code').value, code = raw.replace(/\s+/g, '').toUpperCase();
      if (!code) { msg.innerHTML = `<span class="warn">${Icon('alert', 15)} 请输入兑换码</span>`; return; }
      if (U.s.redeemed.some(r => r.code === code)) { msg.innerHTML = `<span class="bad">${Icon('xCircle', 15)} 该兑换码已使用，每个兑换码仅可使用一次。</span>`; return; }
      const v = TRIAL_CODES[code];
      if (!v) { msg.innerHTML = `<span class="bad">${Icon('xCircle', 15)} 兑换码不存在。请确认兑换码完整（以 QL- 开头）；如仍无法兑换，请提供订单号联系客服。</span>`; return; }
      U.s.balance += v; U.s.redeemed.push({ code, value: v, time: new Date().toLocaleString('zh-CN') }); U.save();
      App.render(); $('#redeem-msg').innerHTML = `<span class="good check-ok">${Icon('checkCircle', 15)} 兑换成功，额度 +${usd(v)}${raw !== code ? '（已自动规范输入格式）' : ''}。下一步：<a href="#/u/keys">创建 API 密钥</a></span>`;
    };
  },
};

function keyMask(k) { return k.slice(0, 7) + '…' + k.slice(-4); }
PAGES['#/u/keys'] = {
  title: 'API 密钥', sub: '管理用于工具调用的身份凭证',
  html() {
    const used = U.s.tested ? 1 : 0;
    return `<div class="row between mb"><div class="muted">${Icon('gauge', 16)} 当前${T('并发')}：<b class="acc">${used}</b> / ${SITE.defaultConcurrency} <a href="javascript:;" id="up-conc" style="margin-left:8px">升级并发</a></div>
      <button class="btn pri big" id="new-key" data-tour="newkey">${Icon('plus', 16)}创建密钥</button></div>
      <div class="card">${U.s.keys.length ? `<div class="tbl"><table><tr><th>名称</th><th>${T('API Key')}</th><th>${T('分组')}</th><th>可用模型</th><th>状态</th><th>操作</th></tr>
        ${U.s.keys.map(k => `<tr><td>${esc(k.name)}</td><td class="mono">${keyMask(k.key)} <button class="btn sm icon-only" data-copy="${k.key}" title="复制">${Icon('copy', 14)}</button></td><td><span class="tag b">${k.group}</span></td><td class="muted mono" style="font-size:12px">${groupOf(k.group).models.length} 个模型</td><td><span class="tag g">活跃</span></td>
        <td><button class="btn sm pri" data-use="${k.id}">${Icon('plug', 14)}配置工具</button> <button class="btn sm" data-chg="${k.id}">${Icon('layers', 14)}切换分组</button> <button class="btn sm icon-only" data-del="${k.id}" title="删除">${Icon('trash', 14)}</button></td></tr>`).join('')}</table></div>`
        : `<div class="empty">${IconTile('key', 'teal', 24)}<div style="margin-top:10px">暂无密钥</div><div style="font-size:12px;margin-top:4px">${U.s.balance > 0 ? '点击右上角“创建密钥”生成第一个 API Key' : '建议先 <a href="#/u/redeem">兑换额度</a>，再创建密钥'}</div></div>`}</div>
      <div class="card mt">${sectionTitle('shield', '安全建议', 'amber')}<div class="muted" style="line-height:1.9">· API Key 等同于账户密码，请勿在群聊或截图中公开；如已泄露，请立即删除并重新创建。<br>· 建议每个工具使用独立密钥，便于定位问题与单独停用。<br>· 不同${T('分组')}可调用的模型不同：Claude Code 请选择“Claude”分组，Antigravity 请选择“Gemini · 反重力”分组。</div></div>`;
  },
  mount() {
    const groupPicker = sel => GROUPS.map((g, i) => `<label style="display:flex;gap:10px;align-items:center;padding:10px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px;cursor:pointer"><input type="radio" name="kg" value="${g.name}" ${(sel ? g.name === sel : i === 0) ? 'checked' : ''}>${IconTile('layers', g.tone, 16).replace('itile', 'itile sm')}<div style="flex:1"><b>${g.name}</b> <span class="tag">${g.rate}</span> <span class="muted" style="font-size:12px">${g.desc}</span><div class="muted mono" style="font-size:11px">${g.models.join(' · ')}</div></div></label>`).join('');
    $('#new-key').onclick = () => modal(`<h3 style="margin-top:0">创建 API 密钥</h3>
      <label class="muted">密钥名称（建议按使用的工具命名）</label><input id="kn" value="${['Claude Code', 'Codex CLI', 'VSCode'][U.s.keys.length % 3]}" style="width:100%;margin:6px 0 14px">
      <label class="muted">选择分组（决定可调用的模型）</label><div style="margin:6px 0 16px;max-height:330px;overflow:auto">${groupPicker()}</div>
      <div class="row" style="justify-content:flex-end"><button class="btn" id="kc">取消</button><button class="btn pri" id="ko">生成密钥</button></div>`, (m, close) => {
      $('#kc', m).onclick = close;
      $('#ko', m).onclick = () => {
        const key = 'sk-ql-' + Array.from(crypto.getRandomValues(new Uint8Array(18)), b => b.toString(16).padStart(2, '0')).join('');
        const k = { id: Date.now().toString(36), name: $('#kn', m).value || '未命名', group: $('input[name=kg]:checked', m).value, key };
        U.s.keys.push(k); U.s.keyId = k.id; U.save(); close(); App.render();
        modal(`<h3 style="margin-top:0">${Icon('checkCircle', 20)} 密钥已生成</h3><p class="muted">请妥善保存。之后可随时在列表中复制。</p><pre class="code">${key}</pre><div class="row mt" style="justify-content:flex-end"><button class="btn" id="cp">${Icon('copy', 14)}复制</button><button class="btn pri" id="go">下一步：配置工具 ${Icon('arrow', 14)}</button></div>`, (m2, c2) => { $('#cp', m2).onclick = () => copy(key); $('#go', m2).onclick = () => { c2(); location.hash = '#/u/connect'; }; });
      };
    });
    $$('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
    $$('[data-use]').forEach(b => b.onclick = () => { U.s.keyId = b.dataset.use; U.save(); location.hash = '#/u/connect'; });
    $$('[data-chg]').forEach(b => b.onclick = () => { const k = U.s.keys.find(x => x.id === b.dataset.chg); modal(`<h3 style="margin-top:0">切换分组 · ${esc(k.name)}</h3>${groupPicker(k.group)}<div class="row mt" style="justify-content:flex-end"><button class="btn pri" id="ok">保存</button></div>`, (m, close) => { $('#ok', m).onclick = () => { k.group = $('input[name=kg]:checked', m).value; U.save(); close(); App.render(); toast('分组已更新'); }; }); });
    $$('[data-del]').forEach(b => b.onclick = () => { if (confirm('删除后，使用该密钥的工具将无法调用，确认删除？')) { U.s.keys = U.s.keys.filter(k => k.id !== b.dataset.del); U.save(); App.render(); } });
    $('#up-conc').onclick = () => modal(`<h3 style="margin-top:0">并发升级</h3><p class="muted" style="line-height:1.8">当 IDE、命令行 Agent 与其他插件同时发起请求时，可能超出默认并发上限并返回 <span class="mono">429 Too Many Requests</span>。</p>${PRODUCTS.slice(4).map(p => `<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)"><b>${p.name}</b><span class="acc">${money(p.price)}</span></div>`).join('')}<p class="muted" style="font-size:12px">请在官方商品页下单，兑换后自动生效。</p>`);
  },
};

function genConfig(tool, key, model) {
  const base = SITE.baseUrl, v1 = base + '/v1';
  switch (tool.id) {
    case 'cc': return { files: [['Windows（PowerShell）', `$env:ANTHROPIC_BASE_URL="${base}"\n$env:ANTHROPIC_AUTH_TOKEN="${key}"\n$env:ANTHROPIC_MODEL="${model}"\nclaude`], ['macOS / Linux', `export ANTHROPIC_BASE_URL="${base}"\nexport ANTHROPIC_AUTH_TOKEN="${key}"\nexport ANTHROPIC_MODEL="${model}"\nclaude`]], note: 'Claude Code 的接口地址<b>无需</b>添加 /v1。如需长期生效，请将变量写入系统环境变量。' };
    case 'codex': return { files: [['~/.codex/config.toml', `model = "${model}"\nmodel_provider = "qinglan"\n\n[model_providers.qinglan]\nname = "青岚"\nbase_url = "${v1}"\nenv_key = "QINGLAN_API_KEY"\nwire_api = "responses"`], ['设置密钥（PowerShell）', `setx QINGLAN_API_KEY "${key}"`]], note: 'Codex 使用 OpenAI 兼容接口，地址<b>需要</b>添加 /v1。设置密钥后请重新打开终端。' };
    case 'gemini': return { files: [['Windows（PowerShell）', `$env:GOOGLE_GEMINI_BASE_URL="${base}"\n$env:GEMINI_API_KEY="${key}"\n$env:GEMINI_MODEL="${model}"\ngemini`], ['macOS / Linux', `export GOOGLE_GEMINI_BASE_URL="${base}"\nexport GEMINI_API_KEY="${key}"\nexport GEMINI_MODEL="${model}"\ngemini`]], note: 'Gemini CLI 的接口地址<b>无需</b>添加 /v1，请确认密钥属于“Gemini · 反重力”分组。' };
    case 'antigravity': return { fields: [['入口', '设置 → Models → Add Custom Provider'], ['Provider 类型', 'OpenAI Compatible'], ['Base URL', v1], ['API Key', key], ['Model', model]], note: '在 Antigravity 中添加 OpenAI 兼容提供商，接口地址<b>需要</b>添加 /v1。' };
    case 'vscode': return { fields: [['API Provider', 'OpenAI Compatible'], ['Base URL', v1], ['API Key', key], ['Model ID', model]], note: '在 Cline / Continue 设置中选择 OpenAI Compatible，依次填写以下四项。' };
    case 'cherry': return { fields: [['提供商类型', 'OpenAI'], ['API 地址', base], ['API 密钥', key], ['模型', model + '（在“管理”中添加）']], note: 'Cherry Studio 会自动补全 /v1，此处<b>无需</b>添加。' };
    case 'openclaw': return { fields: [['Provider', 'openai-compatible'], ['baseUrl', v1], ['apiKey', key], ['model', model]], note: '在 OpenClaw 的模型配置中新增 OpenAI 兼容提供商。' };
    case 'python': return { files: [['安装依赖', 'pip install openai'], ['示例代码 demo.py', `from openai import OpenAI\n\nclient = OpenAI(\n    base_url="${v1}",\n    api_key="${key}",\n)\nresp = client.chat.completions.create(\n    model="${model}",\n    messages=[{"role": "user", "content": "请用一句话介绍你自己"}],\n)\nprint(resp.choices[0].message.content)`]], note: '安装依赖后执行 python demo.py 即可验证。' };
  }
}
PAGES['#/u/connect'] = {
  title: '接入助手', sub: '选择工具、密钥与模型，自动生成配置',
  html() {
    const tool = TOOLS.find(t => t.id === U.s.tool);
    const key = U.s.keys.find(k => k.id === U.s.keyId) || U.s.keys[0];
    const cfg = tool && genConfig(tool, key ? key.key : 'sk-请替换为您的密钥', U.s.model);
    const grp = key ? groupOf(key.group) : null;
    const models = grp ? MODELS.filter(m => grp.models.includes(m.id)) : MODELS;
    return `<div class="card mb">${sectionTitle('monitor', '第一步：选择使用的工具')}<div class="tools" data-tour="tools" style="grid-template-columns:repeat(4,1fr)">${TOOLS.map(t => `<div class="tool ${t.id === U.s.tool ? 'on' : ''}" data-t="${t.id}">${IconTile(t.icon, t.tone, 20)}<b>${t.name}</b><small>${t.kind} · ${t.needV1 ? '地址含 /v1' : '地址不含 /v1'}</small></div>`).join('')}</div></div>
    <div class="grid g2 mb" data-g="pick"><div class="card">${sectionTitle('key', '第二步：选择密钥', 'blue')}${U.s.keys.length ? `<select id="sel-key" style="width:100%">${U.s.keys.map(k => `<option value="${k.id}" ${key && k.id === key.id ? 'selected' : ''}>${esc(k.name)} · ${keyMask(k.key)} · ${k.group}</option>`).join('')}</select>` : `<div class="muted">尚未创建密钥，<a href="#/u/keys">前往创建</a>（配置中暂以占位符显示）</div>`}
      ${tool && tool.family && key && grp.family !== tool.family ? `<div class="warn" style="font-size:12px;margin-top:8px">${Icon('alert', 14)} ${tool.name} 建议搭配“${GROUPS.find(g => g.family === tool.family).name}”分组的密钥使用。</div>` : ''}</div>
      <div class="card">${sectionTitle('cpu', '第三步：选择模型', 'indigo')}<select id="sel-model" style="width:100%">${models.map(m => `<option ${m.id === U.s.model ? 'selected' : ''} value="${m.id}">${m.id} · ${m.cat}</option>`).join('')}</select><div class="muted" style="font-size:12px;margin-top:6px">${grp ? `仅显示分组“${grp.name}”内的模型 · ` : ''}<a href="#/u/models">使用模型选择向导</a></div></div></div>
    <div class="card" data-g="cfg">${sectionTitle('copy', '第四步：复制配置', 'cyan')}
      ${!tool ? '<div class="empty">请先在上方选择工具</div>' : `<div class="banner" style="padding:10px 14px;margin-bottom:12px;font-size:13px">${Icon('info', 15)} ${cfg.note}</div>
      ${cfg.files ? cfg.files.map(([n, c], i) => `<div class="row between" style="margin:10px 0 6px"><b style="font-size:13px">${n}</b><button class="btn sm pri" data-cfg="${i}">${Icon('copy', 13)}复制</button></div><pre class="code">${esc(c)}</pre>`).join('') :
        `<table>${cfg.fields.map(([a, b], i) => `<tr><td class="muted" style="width:170px">${a}</td><td class="mono" style="white-space:normal;word-break:break-all">${esc(b)}</td><td style="width:90px"><button class="btn sm" data-fld="${i}">${Icon('copy', 13)}复制</button></td></tr>`).join('')}</table>`}`}
    </div>
    <div class="card mt" data-tour="test"><div class="row between"><h3 style="margin:0">${IconTile('play', 'green', 16).replace('itile', 'itile sm')}第五步：连通性测试</h3><button class="btn pri big" id="test-btn" ${tool ? '' : 'disabled'}>${Icon('play', 16)}开始测试</button></div>
      <div id="test-out" class="mt">${U.s.tested ? `<span class="good">${Icon('checkCircle', 15)} 最近一次测试已通过，可正常使用。</span>` : '<span class="muted">完成配置后执行测试，系统将依次检查 5 项。</span>'}</div></div>`;
  },
  mount() {
    $$('.tool').forEach(t => t.onclick = () => {
      U.s.tool = t.dataset.t; const tool = TOOLS.find(x => x.id === U.s.tool);
      if (tool.family) { const fm = MODELS.find(m => m.family === tool.family && /sonnet|astra|codex$|pro$/.test(m.id)) || MODELS.find(m => m.family === tool.family); const k = U.s.keys.find(x => groupOf(x.group).family === tool.family); if (k) U.s.keyId = k.id; if (fm && (!k || groupOf(k.group).models.includes(fm.id))) U.s.model = fm.id; }
      U.save(); App.render();
    });
    const sk = $('#sel-key'); if (sk) sk.onchange = () => { U.s.keyId = sk.value; const g = groupOf(U.s.keys.find(k => k.id === sk.value).group); if (!g.models.includes(U.s.model)) U.s.model = g.models[0]; U.save(); App.render(); };
    $('#sel-model').onchange = e => { U.s.model = e.target.value; U.save(); App.render(); };
    const tool = TOOLS.find(t => t.id === U.s.tool); if (!tool) return;
    const key = U.s.keys.find(k => k.id === U.s.keyId) || U.s.keys[0];
    const cfg = genConfig(tool, key ? key.key : 'sk-请替换为您的密钥', U.s.model);
    const done = () => { if (!U.s.copied && key) { U.s.copied = true; U.save(); } };
    $$('[data-cfg]').forEach(b => b.onclick = () => { copy(cfg.files[b.dataset.cfg][1]); done(); });
    $$('[data-fld]').forEach(b => b.onclick = () => { copy(cfg.fields[b.dataset.fld][1]); done(); });
    $('#test-btn').onclick = async () => {
      const out = $('#test-out'); const k = key; const g = k && groupOf(k.group);
      const modelOk = !!k && g.models.includes(U.s.model);
      const checks = [
        ['接口地址', true, `${SITE.baseUrl} 响应正常（38 ms）`],
        ['密钥鉴权', !!k, k ? '鉴权通过' : '未检测到密钥，请前往“API 密钥”创建'],
        ['账户额度', U.s.balance > 0, U.s.balance > 0 ? `可用 ${usd(U.s.balance)}` : '余额为 0，请前往“兑换码”兑换额度'],
        ['模型权限', modelOk, !k ? '需先创建密钥' : modelOk ? `${U.s.model} 属于分组“${g.name}”` : `${U.s.model} 不在分组“${g.name}”中，请更换模型或切换分组`],
        ['首次调用', null, ''],
      ];
      out.innerHTML = ''; let allOk = true;
      for (const [name, ok, txt] of checks) {
        const row = document.createElement('div'); row.style.cssText = 'padding:6px 0'; row.innerHTML = `<span class="muted">${Icon('clock', 15)} 正在检查：${name}…</span>`; out.append(row);
        await new Promise(r => setTimeout(r, 420));
        if (name === '首次调用') {
          if (allOk) { const ms = 600 + Math.floor(Math.random() * 900); row.innerHTML = `<span class="good check-ok">${Icon('checkCircle', 15)} ${name}</span> <span class="muted">模型返回：“你好，我已准备就绪。” · 耗时 ${ms} ms · 消耗 $0.0004</span>`; U.s.tested = true; U.s.balance = +(U.s.balance - 0.0004).toFixed(4); U.save(); }
          else row.innerHTML = `<span class="muted">${Icon('ban', 15)} ${name}：请先处理上述问题</span>`;
        } else { allOk = allOk && ok; row.innerHTML = ok ? `<span class="good check-ok">${Icon('checkCircle', 15)} ${name}</span> <span class="muted">${txt}</span>` : `<span class="bad check-ok">${Icon('xCircle', 15)} ${name}</span> <span>${txt}</span>`; }
      }
      if (allOk) out.insertAdjacentHTML('beforeend', `<div class="banner mt">${Icon('checkCircle', 16)} <b>全部检查通过。</b> 请重启工具后开始使用。</div>`);
    };
  },
};

PAGES['#/u/models'] = {
  title: '模型选择向导', sub: '根据使用场景推荐合适的模型',
  q: { use: '', prefer: '', where: '' },
  html() {
    const q = this.q;
    const Q = [['use', '主要使用场景', ['编程开发', '内容写作', '长文档 / 大型仓库分析', '日常问答']], ['prefer', '优先考虑', ['效果', '速度', '成本']], ['where', '使用的工具', ['Claude Code', 'Codex CLI', 'Antigravity / Gemini CLI', 'IDE 插件 / 其他']]];
    let rec = '';
    if (q.use && q.prefer) {
      const score = m => {
        let s = m.q * (q.prefer === '效果' ? 3 : 1) + m.s * (q.prefer === '速度' ? 3 : 1) + (6 - m.c) * (q.prefer === '成本' ? 3 : 1);
        if (q.use === '编程开发' && /编程|Codex|Claude/.test(m.cat + m.family)) s += 5;
        if (q.use.startsWith('长文档') && m.ctx === '1M') s += 5;
        if (q.use === '日常问答' && /轻量|高速/.test(m.cat)) s += 4;
        if (q.use === '内容写作' && /旗舰|均衡/.test(m.cat)) s += 3;
        if (q.where === 'Claude Code' && m.family === 'Claude') s += 8;
        if (q.where === 'Codex CLI' && m.family === 'Codex') s += 8;
        if (q.where.startsWith('Antigravity') && m.family === 'Gemini') s += 8;
        return s;
      };
      const top = [...MODELS].sort((a, b) => score(b) - score(a)).slice(0, 2);
      const why = m => [m.cat, `上下文 ${m.ctx}`, q.prefer === '成本' && m.c <= 2 ? '单价较低' : '', q.prefer === '速度' && m.s >= 4 ? '响应较快' : '', q.prefer === '效果' && m.q >= 4 ? '效果较强' : ''].filter(Boolean).join(' · ');
      rec = `<div class="card mt">${sectionTitle('star', '推荐结果', 'amber')}<div class="grid g2">${top.map((m, i) => { const g = GROUPS.find(x => x.family === m.family); return `<div style="background:var(--panel2);border-radius:12px;padding:16px;border:1px solid ${i ? 'var(--line)' : 'var(--teal)'}"><div class="row between"><b class="mono" style="font-size:16px">${m.id}</b><span class="tag ${i ? '' : 'g'}">${i ? '备选' : '首选'}</span></div><p class="muted" style="margin:8px 0">${m.plain}</p><div class="muted" style="font-size:12px">${why(m)} · 所属分组：${g.name}</div><div class="row mt"><button class="btn sm" data-cp="${m.id}">${Icon('copy', 13)}复制名称</button><button class="btn sm pri" data-usem="${m.id}">${Icon('plug', 13)}用于配置</button></div></div>`; }).join('')}</div></div>`;
    }
    return `<div class="card">${Q.map(([k, t, opts], i) => `<div style="margin-bottom:16px"><b>${i + 1}. ${t}</b><div class="choice" style="margin-top:8px">${opts.map(o => `<button data-q="${k}" data-v="${o}" class="${q[k] === o ? 'on' : ''}">${o}</button>`).join('')}</div></div>`).join('')}</div>${rec}
    <div class="card mt">${sectionTitle('list', '模型目录', 'blue')}<div class="tbl"><table><tr><th>模型名称</th><th>分组</th><th>定位</th><th>说明</th><th>上下文</th><th>效果</th><th>速度</th><th>价格</th><th></th></tr>
    ${MODELS.map(m => `<tr><td class="mono">${m.id}</td><td><span class="tag">${GROUPS.find(g => g.family === m.family).name}</span></td><td>${m.cat}</td><td class="muted">${m.plain}</td><td>${m.ctx}</td>${[m.q, m.s, m.c].map(v => `<td><span class="bar5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= v ? 'f' : ''}"></i>`).join('')}</span></td>`).join('')}<td><button class="btn sm icon-only" data-cp="${m.id}">${Icon('copy', 13)}</button></td></tr>`).join('')}</table></div>
    <p class="muted" style="font-size:12px">命名规律：astra / opus / pro 为旗舰档 · sol / sonnet 为均衡档 · terra / haiku / flash / mini 为轻量档 · codex 面向编程 · thinking 面向深度推理 · fast 面向低延迟。</p></div>`;
  },
  mount() {
    $$('[data-q]').forEach(b => b.onclick = () => { this.q[b.dataset.q] = b.dataset.v; App.render(); });
    $$('[data-cp]').forEach(b => b.onclick = () => copy(b.dataset.cp));
    $$('[data-usem]').forEach(b => b.onclick = () => { U.s.model = b.dataset.usem; const fam = MODELS.find(m => m.id === U.s.model).family; const k = U.s.keys.find(x => groupOf(x.group).family === fam); if (k) U.s.keyId = k.id; U.save(); location.hash = '#/u/connect'; });
  },
};

PAGES['#/u/usage'] = {
  title: '用量统计', sub: '额度、消耗与可用量换算',
  html() {
    const b = U.s.balance, chats = Math.floor(b * 1e6 / 2000), tasks = Math.floor(b * 1e6 / 60000);
    const week = U.s.tested ? [0, 0, 0, 0, 0, 0, 0.0004] : [0, 0, 0, 0, 0, 0, 0];
    return `<div class="grid g4 mb">
      ${[['wallet', 'teal', usd(b), '可用额度'], ['chat', 'blue', chats.toLocaleString(), '约可支持常规对话（次）'], ['code', 'indigo', tasks.toLocaleString(), '约可完成中等编程任务（次）'], ['gauge', 'amber', `${U.s.tested ? 1 : 0} / ${SITE.defaultConcurrency}`, '当前' + T('并发')]].map(([ic, tone, v, l]) => `<div class="card stat">${IconTile(ic, tone)}<div><div class="v">${v}</div><div class="l">${l}</div></div></div>`).join('')}</div>
      <div class="grid g21"><div class="card">${sectionTitle('chart', '近 7 日消耗（美元）')}${Charts.combo([6, 5, 4, 3, 2, 1, 0].map(k => { const d = new Date(Date.now() - k * 864e5); return k ? (d.getMonth() + 1) + '/' + d.getDate() : '今日'; }), [{ name: '消耗', data: week, color: '#14b8a6', type: 'bar', fmt: v => '$' + v }], { h: 220, every: 1, fmtL: v => '$' + v.toFixed(4) })}</div>
      <div class="card">${sectionTitle('info', '换算参考', 'blue')}<div class="kv"><span>1 刀</span><span>≈ 100 万 Token</span><span>常规对话</span><span>≈ 2,000 Token / 次</span><span>中等编程任务</span><span>≈ 6 万 Token / 次</span><span>长文档分析</span><span>10 万字 ≈ 15 万 Token</span></div>
      <p class="muted" style="font-size:12px;margin-top:12px">${b < 5 && b > 0 ? `<span class="warn">${Icon('alert', 14)} 可用额度低于 5 刀，建议及时<a href="#/u/redeem">兑换</a>以免任务中断。</span>` : '额度不足时工具将返回 402 / quota 相关错误。'}</p></div></div>`;
  },
};

PAGES['#/u/help'] = {
  title: '帮助与错误诊断', sub: '常见问题 · 错误诊断 · 术语说明 · 工单支持',
  html() {
    return `<div class="grid g2"><div class="card" data-tour="errfix">${sectionTitle('stethoscope', '错误诊断', 'rose')}<p class="muted" style="font-size:13px;margin-top:0">请粘贴工具返回的完整错误信息：</p>
      <textarea id="err" rows="4" style="width:100%" placeholder="例如：Error: 429 Too Many Requests"></textarea>
      <div class="row mt"><button class="btn pri" id="err-btn">${Icon('search', 15)}开始诊断</button><span class="muted" style="font-size:12px">示例：${['401 Unauthorized', '429 Too Many Requests', '404 model not found', '502 Bad Gateway'].map(e => `<a href="javascript:;" class="ex">${e}</a>`).join(' · ')}</span></div><div id="err-out" class="mt"></div></div>
      <div class="card">${sectionTitle('book', '术语说明', 'blue')}${Object.entries(GLOSSARY).map(([k, v]) => `<div style="padding:7px 0;border-bottom:1px solid var(--line)"><b class="mono">${k}</b><div class="muted" style="font-size:13px">${v}</div></div>`).join('')}</div></div>
      <div class="card mt"><div class="row between"><h3 style="margin:0">${IconTile('help', 'cyan', 16).replace('itile', 'itile sm')}常见问题</h3><div class="row"><span class="muted">${Icon('search', 15)}</span><input id="faq-q" placeholder="搜索：并发、/v1、退款" style="width:280px"></div></div><div class="choice mt" id="faq-cat">${['全部', '入门', '配置', '计费', '故障'].map((c, i) => `<button class="${i ? '' : 'on'}" data-c="${c}">${c}</button>`).join('')}</div><div id="faq-list" class="mt"></div></div>
      <div class="card mt">${sectionTitle('book', '图解问答 · 点开查看', 'teal')}${kbWall(KB_USER)}</div>
      <div class="card mt">${sectionTitle('mail', '提交工单', 'teal')}<div class="muted" style="line-height:1.9">如问题仍未解决，请通过客服渠道提交以下信息：<b>订单号、使用的工具、错误截图</b>。工作时间内平均首次响应约 6 分钟。</div></div>`;
  },
  mount() {
    const tr = () => {
      const v = $('#err').value.trim(); if (!v) return;
      const hit = ERRORS.find(e => e.re.test(v));
      $('#err-out').innerHTML = hit ? `<div class="banner check-ok"><div class="row"><span class="tag r mono">${hit.code}</span><b>${hit.title}</b></div><p style="margin:8px 0" class="muted"><b>原因：</b>${hit.why}</p><b style="font-size:13px">处理步骤：</b><ol style="margin:4px 0 0;padding-left:20px;line-height:1.8">${hit.fix.map(f => `<li>${f}</li>`).join('')}</ol></div>` : `<div class="banner">${Icon('info', 15)} 未匹配到已知错误类型，请提交工单，技术支持将人工排查。</div>`;
    };
    $('#err-btn').onclick = tr; $$('.ex').forEach(a => a.onclick = () => { $('#err').value = a.textContent; tr(); });
    let cat = '全部';
    const draw = () => { const q = $('#faq-q').value.trim(); const list = FAQ.filter(f => (cat === '全部' || f.cat === cat) && (!q || (f.q + f.a).includes(q))); $('#faq-list').innerHTML = list.length ? list.map(f => `<details><summary><span class="tag">${f.cat}</span> ${f.q}</summary><p>${f.a}</p></details>`).join('') : '<div class="empty">未找到相关问题，请尝试其他关键词</div>'; };
    $('#faq-q').oninput = draw; $$('#faq-cat button').forEach(b => b.onclick = () => { cat = b.dataset.c; $$('#faq-cat button').forEach(x => x.classList.toggle('on', x === b)); draw(); }); draw();
  },
};

const noticeTone = l => /维护/.test(l) ? 'y' : /上新/.test(l) ? 'v' : /功能/.test(l) ? 'b' : 'g';
PAGES['#/u/notice'] = { title: '公告', sub: '版本更新与服务通知', html: () => NOTICES.map(n => `<div class="card mb"><div class="row"><span class="tag ${noticeTone(n.level)}">${n.level}</span><b>${n.title}</b><span class="muted" style="margin-left:auto">${n.date}</span></div><p class="muted" style="margin:10px 0 0">${n.body}</p></div>`).join('') };

/* =================== 管理端页面 =================== */
const statCard = (ic, tone, l, v, sub) => `<div class="card stat">${IconTile(ic, tone)}<div><div class="l">${l}</div><div class="v">${v}</div><div class="muted" style="font-size:12px">${sub}</div></div></div>`;

/* ---------- 时间范围 ---------- */
const RANGES = [['1', '今日'], ['7', '近 7 天'], ['30', '近 30 天'], ['90', '近 90 天'], ['cold', '上线首两月'], ['all', '全部']];
let RANGE = localStorage.getItem('ql_range') || '30';
const UPDATED = `数据更新于 ${fmtDate(TODAY)} ${String(NOW_HOUR).padStart(2, '0')}:00`;
function rangeSpan(r = RANGE) { if (r === 'all') return [0, DAYS - 1]; if (r === 'cold') return [0, COLD_DAYS - 1]; return [Math.max(0, DAYS - +r), DAYS - 1]; }
function rangeData(r = RANGE) {
  const [a, b] = rangeSpan(r), n = b - a + 1;
  const days = DAILY.slice(a, b + 1), orders = ORDERS.filter(o => o.day >= a && o.day <= b);
  const pa = a - n, prev = pa >= 0 && r !== 'cold' ? ORDERS.filter(o => o.day >= pa && o.day < a) : null;
  const rev = orders.reduce((s, o) => s + o.price, 0);
  return { a, b, n, days, orders, rev, prevRev: prev ? prev.reduce((s, o) => s + o.price, 0) : null, prevCnt: prev ? prev.length : null, payers: new Set(orders.map(o => o.uid)).size, newUsers: days.reduce((s, d) => s + d.newUsers, 0), tokens: days.reduce((s, d) => s + d.tokens, 0), req: days.reduce((s, d) => s + d.req, 0), peak: days.reduce((x, d) => d.revenue > x.revenue ? d : x, days[0]) };
}
// 区间过长时按周聚合，保证图表可读
function bucket(days) {
  if (days.length <= 120) return days.map(d => ({ ...d }));
  const out = [];
  for (let i = 0; i < days.length; i += 7) {
    const w = days.slice(i, i + 7);
    out.push({ label: w[0].label, revenue: +w.reduce((s, d) => s + d.revenue, 0).toFixed(1), orders: w.reduce((s, d) => s + d.orders, 0), req: w.reduce((s, d) => s + d.req, 0), tokens: w.reduce((s, d) => s + d.tokens, 0), newUsers: w.reduce((s, d) => s + d.newUsers, 0), errRate: +(w.reduce((s, d) => s + d.errRate, 0) / w.length).toFixed(2) });
  }
  return out;
}
const every = arr => Math.max(1, Math.ceil(arr.length / 12));
const delta = (cur, prev) => prev == null ? '' : prev === 0 ? '' : (cur >= prev ? `<span class="good">较上期 +${((cur / prev - 1) * 100).toFixed(0)}%</span>` : `<span class="bad">较上期 ${((cur / prev - 1) * 100).toFixed(0)}%</span>`);
const rangeBar = (extra = '') => { const [a, b] = rangeSpan(); return `<div class="row between mb"><div class="choice range">${RANGES.map(([k, l]) => `<button data-range="${k}" class="${k === RANGE ? 'on' : ''}">${l}</button>`).join('')}</div><div class="row">${extra}<span class="period">${Icon('clock', 13)} ${fmtDate(DAILY[a].date)} ~ ${fmtDate(DAILY[b].date)} · ${UPDATED}</span></div></div>`; };
const todayRev = ORDERS.filter(o => o.day === DAYS - 1).reduce((s, o) => s + o.price, 0);
const allRev = ORDERS.reduce((s, o) => s + o.price, 0);

PAGES['#/a/dash'] = {
  title: '仪表盘', sub: '经营概览与使用统计',
  html() {
    const R = rangeData(), B = bucket(R.days), wk = R.days.length > 120 ? '（按周）' : '';
    const prodRev = PRODUCTS.map(p => ({ n: p.name, v: R.orders.filter(o => o.pid === p.id).reduce((s, o) => s + o.price, 0) }));
    const topProd = [...prodRev].sort((x, y) => y.v - x.v)[0];
    const share = MODEL_USAGE.map(m => ({ ...m, tokens: R.tokens * m.share, req: Math.round(R.req * m.share), cost: R.tokens * m.share / 1e6 }));
    const keysAll = USERS.reduce((s, u) => s + u.keys, 0), ok = USERS.filter(u => u.firstCallOk).length;
    return rangeBar() + `
    <div class="grid g4 mb" data-tour="kpi">
      ${statCard('coins', 'green', '成交额', money(R.rev), `${R.orders.length} 笔订单 ${delta(R.rev, R.prevRev)}`)}
      ${statCard('peak', 'amber', '单日峰值', money(R.peak.revenue), `${fmtDate(R.peak.date)}${R.peak.label === '3/14' ? ' · v2.0 发布日' : ''}`)}
      ${statCard('users', 'blue', '订单数 / 付费用户', `${R.orders.length} / ${R.payers}`, `复购订单 ${R.orders.length - R.payers} 笔`)}
      ${statCard('user', 'indigo', '新注册用户', R.newUsers, `累计注册 ${USERS.length} 人`)}
      ${statCard('hash', 'teal', 'Token 用量', big(R.tokens), `${R.req.toLocaleString()} 次请求`)}
      ${statCard('key', 'cyan', 'API 密钥', keysAll, `${ok} 位用户已完成首次调用`)}
      ${statCard('receipt', 'blue', '客单价', R.orders.length ? money(R.rev / R.orders.length) : '-', `成交最高：${topProd.v ? topProd.n : '-'}`)}
      ${statCard('clock', 'rose', '平均首次响应', '4.8 分钟', '社群答疑与售后 · 近 30 天')}
    </div>
    <div class="card mb"><div class="row between">${sectionTitle('chart', '成交额与订单数' + wk)}${Charts.legend([['成交额（元）', '#14b8a6'], ['订单数', '#3b82f6']])}</div>
      ${Charts.combo(B.map(d => d.label), [{ name: '成交额', data: B.map(d => d.revenue), color: '#14b8a6', type: 'bar', fmt: money }, { name: '订单', data: B.map(d => d.orders), color: '#3b82f6', axis: 'r' }], { fmtL: v => '¥' + Math.round(v), fmtR: v => v.toFixed(0), every: every(B) })}</div>
    <div class="grid g2"><div class="card">${sectionTitle('cpu', '模型分布（按 Token）', 'indigo')}<div class="row" style="gap:24px;align-items:center">${Charts.donut(share.map(m => ({ n: m.model, v: m.tokens })), { center: big(R.tokens) })}
      <div style="flex:1"><table><tr><th>模型</th><th>请求</th><th>Token</th><th>消耗</th></tr>${share.map((m, i) => `<tr><td><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${PALETTE[i % PALETTE.length]};margin-right:6px"></i>${m.model}</td><td>${m.req.toLocaleString()}</td><td>${big(m.tokens)}</td><td class="good">${usd(m.cost)}</td></tr>`).join('')}</table></div></div></div>
      <div class="card">${sectionTitle('bag', '商品成交构成', 'blue')}${Charts.hbars(prodRev, { fmt: money })}</div></div>
    <div class="card mt"><div class="row between">${sectionTitle('pulse', 'Token 使用趋势' + wk, 'cyan')}${Charts.legend([['Token', '#3b82f6'], ['请求数', '#14b8a6']])}</div>${Charts.combo(B.map(d => d.label), [{ name: 'Token', data: B.map(d => d.tokens), color: '#3b82f6', area: true, fmt: big }, { name: '请求', data: B.map(d => d.req), color: '#14b8a6', axis: 'r', dash: true }], { fmtL: big, fmtR: v => Math.round(v), every: every(B) })}</div>`;
  },
};

PAGES['#/a/ops'] = {
  title: '运维监控', sub: '服务健康度与故障排查',
  html() {
    const R = rangeData(), B = bucket(R.days), last = DAILY.slice(-14);
    return rangeBar() + `<div class="grid g21 mb" data-tour="ops"><div class="card"><div class="row" style="gap:30px">${Charts.gauge(92, { label: '健康', color: '#14b8a6' })}
      <div style="flex:1"><div class="row between"><b>${Icon('pulse', 16)} 实时信息</b><span class="tag g">运行中</span></div><div class="grid g2 mt"><div><div class="muted">当前 QPS</div><div style="font-size:26px;font-weight:700">1.7</div></div><div><div class="muted">当前 TPS</div><div style="font-size:26px;font-weight:700">68,412</div></div></div>${Charts.spark(last.map(d => d.req), '#3b82f6')}</div></div></div>
      <div class="card">${sectionTitle('shield', 'SLA（排除业务限制）', 'green')}<div style="font-size:34px;font-weight:800" class="good">99.81%</div><div class="progress mt"><i style="width:99.8%;background:var(--good)"></i></div><div class="kv mt"><span>异常数（近 30 天）</span><span>23</span><span>业务限制（429 等）</span><span>164</span></div></div></div>
    <div class="grid g3 mb">
      <div class="card">${sectionTitle('clock', '请求时长 · P99', 'blue')}<div style="font-size:28px;font-weight:700">41.8 s</div><div class="kv mt"><span>P95</span><span>26.9 s</span><span>P90</span><span>20.4 s</span><span>P50</span><span>6.9 s</span></div></div>
      <div class="card">${sectionTitle('zap', '首字延迟 TTFT · P50', 'amber')}<div style="font-size:28px;font-weight:700" class="warn">1.6 s</div><div class="kv mt"><span>P95</span><span>5.4 s</span><span>P99</span><span>8.7 s</span><span>平均</span><span>2.2 s</span></div></div>
      <div class="card">${sectionTitle('alert', '上游错误率', 'rose')}<div style="font-size:28px;font-weight:700" class="good">0.27%</div><div class="kv mt"><span>429 / 529</span><span>88</span><span>5xx</span><span>31</span><span>超时</span><span>6</span></div></div></div>
    <div class="card mb">${sectionTitle('chart', '错误率趋势' + (R.days.length > 120 ? '（按周平均）' : ''), 'rose')}<p class="muted" style="font-size:12px;margin-top:-6px">v1.x 阶段以用户侧配置错误（401 / 404）为主；v2.0 新手引导与 v3.0 全流程引导上线后持续下降。</p>${Charts.combo(B.map(d => d.label), [{ name: '错误率', data: B.map(d => d.errRate), color: '#f43f5e', area: true, fmt: v => v + '%' }], { h: 180, fmtL: v => v.toFixed(1) + '%', every: every(B) })}</div>
    <div class="card mb">${sectionTitle('route', '上游渠道健康', 'blue')}<div class="tbl"><table><tr><th>渠道</th><th>类型</th><th>分组</th><th>状态</th><th>权重</th><th>并发</th><th>平均延迟</th><th>成功率</th></tr>${CHANNELS.map(c => `<tr><td>${c.name}</td><td>${c.type}</td><td>${c.group}</td><td><span class="tag ${c.status === '正常' ? 'g' : c.status === '限流中' ? 'y' : 'r'}">${c.status}</span></td><td>${c.weight}</td><td>${c.conc}</td><td>${c.latency ? c.latency + ' s' : '-'}</td><td>${c.success ? c.success + '%' : '-'}</td></tr>`).join('')}</table></div></div>
    <div class="grid g4">${[['cpu', 'CPU', '14.2%', '警告 80% · 严重 95%'], ['server', '内存', '53.1%', '15.9 GB / 30 GB'], ['database', '数据库', '4%', '连接 11 / 256'], ['zap', 'Redis', '9%', '连接 372 / 4096']].map(([ic, a, b, c]) => `<div class="card stat">${IconTile(ic, 'teal', 18)}<div><div class="muted" style="font-size:12px">${a}</div><div style="font-size:22px;font-weight:700" class="good">${b}</div><div class="muted" style="font-size:12px">${c}</div></div></div>`).join('')}</div>`;
  },
};

PAGES['#/a/growth'] = {
  title: '运营看板', sub: '月度经营 · 转化漏斗 · 用户分层 · 版本记录',
  html() {
    const b = FUNNEL.before.steps, a = FUNNEL.after.steps;
    const act = s => (s[4][1] / s[1][1] * 100).toFixed(0);
    const per = PERSONA.map(p => ({ n: p, v: USERS.filter(u => u.persona === p && u.orders).length }));
    const months = []; for (let m = 1; m <= 11; m++) { const os = ORDERS.filter(o => o.time.getMonth() === m); months.push({ label: (m + 1) + '月', rev: +os.reduce((s, o) => s + o.price, 0).toFixed(1), n: os.length, users: USERS.filter(u => u.reg.getMonth() === m && u.role !== '管理员').length }); }
    const best = months.reduce((x, m) => m.rev > x.rev ? m : x);
    const cum = []; DAILY.reduce((s, d) => (cum.push(+(s + d.revenue).toFixed(1)), s + d.revenue), 0);
    const C = bucket(DAILY.map((d, i) => ({ ...d, cum: cum[i] }))), cumW = []; for (let i = 0; i < DAILY.length; i += 7) cumW.push(cum[Math.min(i + 6, cum.length - 1)]);
    const paid = USERS.filter(u => u.orders), rep = paid.filter(u => u.orders > 1).length;
    return `<div class="row between mb"><div class="muted">${Icon('timeline', 14)} 2026-02-10 上线 · 已持续运营 <b class="acc">${DAYS}</b> 天</div><span class="period">${Icon('clock', 13)} ${UPDATED}</span></div>
    <div class="grid g4 mb">${statCard('coins', 'green', '累计成交', money(allRev), `${ORDERS.length} 笔订单 · 本月 ${money(months[10].rev)}`)}
      ${statCard('users', 'blue', '累计付费用户', paid.length, `复购用户 ${rep} 人（${(rep / paid.length * 100).toFixed(0)}%）`)}
      ${statCard('user', 'indigo', '累计注册', USERS.length, `付费转化 ${(paid.length / USERS.length * 100).toFixed(0)}%`)}
      ${statCard('peak', 'amber', '成交最高月份', best.label, money(best.rev))}</div>
    <div class="grid g2 mb"><div class="card"><div class="row between">${sectionTitle('chart', '月度成交额与订单数')}${Charts.legend([['成交额（元）', '#14b8a6'], ['订单数', '#3b82f6']])}</div>
      ${Charts.combo(months.map(m => m.label), [{ name: '成交额', data: months.map(m => m.rev), color: '#14b8a6', type: 'bar', fmt: money }, { name: '订单', data: months.map(m => m.n), color: '#3b82f6', axis: 'r' }], { h: 220, fmtL: v => '¥' + Math.round(v), fmtR: v => Math.round(v), every: 1 })}
      <p class="muted" style="font-size:12px;margin:4px 0 0">12 月数据截至 ${fmtDate(TODAY)}。</p></div>
      <div class="card"><div class="row between">${sectionTitle('coins', '累计成交额与新注册（按周）', 'green')}${Charts.legend([['累计成交额', '#14b8a6'], ['周新注册', '#3b82f6']])}</div>
      ${Charts.combo(C.map(d => d.label), [{ name: '累计成交', data: cumW, color: '#14b8a6', area: true, fmt: money }, { name: '新注册', data: C.map(d => d.newUsers), color: '#3b82f6', type: 'bar', axis: 'r' }], { h: 220, fmtL: v => '¥' + Math.round(v), fmtR: v => Math.round(v), every: every(C) })}</div></div>
    <div class="row between" style="margin:4px 0 10px"><b>${Icon('flow', 16)} 冷启动期转化对比</b><span class="muted" style="font-size:12px">v1.x 与 v2.x 两阶段；“首次调用成功”为核心激活指标</span></div>
    <div class="grid g4 mb">${statCard('target', 'green', '注册 → 首次调用成功', `${act(b)}% → ${act(a)}%`, 'v1.x → v2.x 激活率')}
      ${statCard('refresh', 'blue', '复购订单', `${b[5][1]} → ${a[5][1]}`, '前 4 周 → 后 4 周')}
      ${statCard('plug', 'amber', '配置类咨询占比', '52% → 23%', '工具接入与接口地址问题')}
      ${statCard('clock', 'indigo', '首次跑通耗时（中位数）', '38 → 9 分钟', '注册至首次调用成功')}</div>
    <div class="grid g2 mb" data-tour="funnel"><div class="card">${sectionTitle('flow', FUNNEL.before.label, 'blue')}${Charts.funnel(b, '#64748b')}</div><div class="card"><div class="row between">${sectionTitle('flow', FUNNEL.after.label)}<span class="tag g">新手引导 · 接入助手</span></div>${Charts.funnel(a, '#14b8a6')}</div></div>
    <div class="grid g2"><div class="card">${sectionTitle('users', '付费用户分层', 'indigo')}${Charts.hbars(per, { fmt: v => v + ' 人' })}<p class="muted" style="font-size:12px">分层依据：首次咨询问题类型、购买规格与并发升级记录。</p></div>
      <div class="card">${sectionTitle('timeline', '版本与关键事件', 'blue')}<div style="max-height:330px;overflow:auto">${[...RELEASES].reverse().map(([d, v, t]) => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap"><span class="tag b mono">${d}</span><span class="tag mono">${v}</span><span>${t}</span></div>`).join('')}</div></div></div>`;
  },
};

PAGES['#/a/issues'] = {
  title: '问题归类与改进', sub: '收集 → 归类 → 反馈 → 上线 → 复盘',
  html() {
    const tot = ISSUE_CATS.reduce((s, c) => s + c.n, 0), totA = ISSUE_CATS.reduce((s, c) => s + c.after, 0);
    return `<div class="row between mb"><div class="muted">前 4 周共归档 <b>${tot}</b> 条问题；改进后同口径 4 周降至 <b class="good">${totA}</b> 条（-${((1 - totA / tot) * 100).toFixed(0)}%）</div><span class="period">${Icon('clock', 13)} 对比周期：v1.x（02-10 ~ 03-13）· v2.x（03-14 ~ 04-10）</span></div>
    <div class="grid g21 mb"><div class="card" data-tour="issues">${sectionTitle('chart', '问题类型分布')}${Charts.combo(ISSUE_CATS.map(c => c.cat), [{ name: '改进前', data: ISSUE_CATS.map(c => c.n), color: '#64748b', type: 'bar' }, { name: '改进后', data: ISSUE_CATS.map(c => c.after), color: '#14b8a6' }], { h: 230, every: 1 })}${Charts.legend([['改进前（条）', '#64748b'], ['改进后（条）', '#14b8a6']])}</div>
      <div class="card">${sectionTitle('flow', '闭环流程', 'blue')}${[['chat', '收集：社群与售后问题（截图、工具、错误信息）'], ['list', '归类：按 7 类打标签，每周汇总高频问题'], ['book', '文档：可通过说明解决的，更新 FAQ 与标准回复'], ['route', '反馈：需产品解决的，整理场景与复现步骤提交技术'], ['refresh', '复盘：上线后追踪同类问题量']].map(([ic, s]) => `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap"><span class="acc">${Icon(ic, 16)}</span><span>${s}</span></div>`).join('')}</div></div>
    <div class="card">${sectionTitle('list', '归类明细与改进动作', 'cyan')}<div class="tbl"><table><tr><th>类型</th><th>问题量</th><th>典型问题</th><th>改进动作</th><th>改进后</th><th>状态</th></tr>
    ${ISSUE_CATS.map(c => `<tr><td><b>${c.cat}</b></td><td>${c.n}</td><td class="muted" style="white-space:normal;max-width:280px">${c.top}</td><td style="white-space:normal;max-width:300px">${c.action}</td><td class="good">${c.after}（-${((1 - c.after / c.n) * 100).toFixed(0)}%）</td><td><span class="tag g">已上线</span></td></tr>`).join('')}</table></div></div>`;
  },
};

PAGES['#/a/users'] = {
  title: '用户管理', sub: '管理用户账户与权限', pg: 0,
  html() {
    return `<div class="row between mb"><div class="row"><span class="muted">${Icon('search', 16)}</span><input id="us" placeholder="搜索邮箱 / 用户类型" style="width:300px"></div><div class="row"><select id="uf"><option value="">全部用户</option><option value="paid">已付费</option><option value="free">未付费</option><option value="stuck">已付费 · 未完成首次调用</option></select><button class="btn pri">${Icon('plus', 15)}创建用户</button></div></div>
    <div class="card"><div class="tbl" id="ut"></div><div class="row between mt"><span class="muted" id="uinfo"></span><div class="row"><button class="btn sm" id="pp">上一页</button><button class="btn sm" id="np">下一页</button></div></div></div>`;
  },
  mount() {
    const draw = () => {
      const q = $('#us').value.trim(), f = $('#uf').value;
      let list = USERS.filter(u => (!q || (u.email + u.persona).includes(q)) && (!f || (f === 'paid' ? u.orders : f === 'free' ? !u.orders : u.orders && !u.firstCallOk)));
      const n = list.length, pages = Math.max(1, Math.ceil(n / 20)); this.pg = Math.min(this.pg, pages - 1);
      list = [...list].reverse().slice(this.pg * 20, this.pg * 20 + 20);
      $('#ut').innerHTML = `<table><tr><th>ID</th><th>用户</th><th>角色</th><th>用户类型</th><th>余额</th><th>累计消耗</th><th>订单</th><th>并发</th><th>首次调用</th><th>状态</th><th>注册时间</th><th>操作</th></tr>${list.map(u => `<tr><td>${u.id}</td><td><div class="row" style="gap:8px;flex-wrap:nowrap"><span class="avatar" style="width:24px;height:24px;font-size:10px">${u.email[0].toUpperCase()}</span>${u.email}</div></td><td><span class="tag ${u.role === '管理员' ? 'v' : ''}">${u.role}</span></td><td>${u.persona}</td><td>${usd(u.balance)}</td><td>${usd(u.spent)}</td><td>${u.orders}</td><td>${u.concurrency}</td><td>${u.orders ? (u.firstCallOk ? `<span class="good">${Icon('checkCircle', 15)}</span>` : '<span class="tag y">待回访</span>') : '-'}</td><td><span class="tag ${u.status === '启用' ? 'g' : 'r'}">${u.status}</span></td><td>${fmtDT(u.reg)}</td><td><button class="btn sm icon-only" title="编辑">${Icon('edit', 14)}</button> <button class="btn sm icon-only" title="充值">${Icon('wallet', 14)}</button> <button class="btn sm icon-only" title="禁用">${Icon('ban', 14)}</button></td></tr>`).join('')}</table>`;
      $('#uinfo').textContent = `共 ${n} 条 · 第 ${this.pg + 1} / ${pages} 页`;
    };
    $('#us').oninput = () => { this.pg = 0; draw(); }; $('#uf').onchange = () => { this.pg = 0; draw(); };
    $('#pp').onclick = () => { this.pg = Math.max(0, this.pg - 1); draw(); }; $('#np').onclick = () => { this.pg++; draw(); }; draw();
  },
};

PAGES['#/a/groups'] = { title: '分组管理', sub: '分组决定密钥可调用的模型范围与计费倍率', html: () => `<div class="row mb" style="justify-content:flex-end"><button class="btn pri">${Icon('plus', 15)}新建分组</button></div><div class="grid g3">${GROUPS.map(g => `<div class="card"><div class="row between"><div class="row">${IconTile('layers', g.tone)}<div><h3 style="margin:0">${g.name}</h3><div class="muted" style="font-size:12px">${g.desc}</div></div></div><span class="tag b">倍率 ${g.rate}</span></div><div style="margin:12px 0">${g.models.map(m => `<span class="tag mono" style="margin:0 4px 4px 0">${m}</span>`).join('')}</div><div class="kv"><span>用户数</span><span>${g.users}</span><span>密钥数</span><span>${g.keys}</span></div></div>`).join('')}</div>
  <div class="card mt">${sectionTitle('bulb', '设计说明', 'amber')}<p class="muted" style="line-height:1.8;margin:0">用户创建密钥时可直接查看各分组包含的模型与适用场景，接入助手会根据所选工具提示匹配的分组，从源头减少 403 错误。新用户默认加入“GPT 通用”。</p></div>` };

PAGES['#/a/models'] = { title: '模型目录', sub: '维护各分组可用模型及展示信息', html: () => `<div class="row mb" style="justify-content:flex-end"><button class="btn pri">${Icon('plus', 15)}添加模型</button></div><div class="card"><div class="tbl"><table><tr><th>模型</th><th>分组</th><th>定位</th><th>上下文</th><th>说明（用户可见）</th><th>状态</th></tr>${MODELS.map(m => `<tr><td class="mono">${m.id}</td><td>${GROUPS.find(g => g.family === m.family).name}</td><td>${m.cat}</td><td>${m.ctx}</td><td class="muted">${m.plain}</td><td><span class="tag g">已上架</span></td></tr>`).join('')}</table></div></div>` };

PAGES['#/a/channels'] = { title: '渠道管理', sub: '上游账号、线路与调度权重', html: () => `<div class="row mb" style="justify-content:flex-end"><button class="btn pri">${Icon('plus', 15)}添加渠道</button></div><div class="card"><div class="tbl"><table><tr><th>渠道</th><th>类型</th><th>分组</th><th>状态</th><th>调度权重</th><th>并发</th><th>延迟</th><th>成功率</th><th>操作</th></tr>${CHANNELS.map(c => `<tr><td>${c.name}</td><td>${c.type}</td><td>${c.group}</td><td><span class="tag ${c.status === '正常' ? 'g' : c.status === '限流中' ? 'y' : 'r'}">${c.status}</span></td><td>${c.weight}</td><td>${c.conc}</td><td>${c.latency ? c.latency + ' s' : '-'}</td><td>${c.success ? c.success + '%' : '-'}</td><td><button class="btn sm">${Icon('play', 13)}测试</button> <button class="btn sm icon-only">${Icon('edit', 13)}</button></td></tr>`).join('')}</table></div></div>` };

PAGES['#/a/products'] = {
  title: '套餐与订单', sub: '商品规格与订单记录（下单后自动发放兑换码）',
  html() {
    const R = rangeData(); return rangeBar() + `<div class="grid g3 mb">${PRODUCTS.map(p => { const os = R.orders.filter(o => o.pid === p.id); return `<div class="card"><div class="row between"><div class="row">${IconTile(p.type === '并发' ? 'gauge' : p.type === '体验' ? 'gift' : 'coins', p.type === '并发' ? 'indigo' : p.type === '体验' ? 'amber' : 'teal', 18)}<b>${p.name}</b></div><span class="tag">${p.type}</span></div><div style="font-size:24px;font-weight:700;margin:10px 0 4px" class="acc">${money(p.price)}</div><div class="muted" style="font-size:12px">${p.desc}</div><div class="row between mt"><span class="muted">已售 ${os.length} 单</span><b>${money(os.reduce((s, o) => s + o.price, 0))}</b></div></div>`; }).join('')}</div>
    <div class="card"><div class="row between">${sectionTitle('receipt', `订单列表 · ${rangeData().orders.length} 笔`, 'blue')}</div><div class="tbl" style="max-height:480px"><table><tr><th>订单号</th><th>商品</th><th>金额</th><th>买家账户</th><th>渠道</th><th>发放兑换码</th><th>下单时间</th></tr>${[...rangeData().orders].reverse().map(o => `<tr><td class="mono">${o.id}</td><td>${o.product}</td><td class="good">${money(o.price)}</td><td>${o.user}</td><td>${o.channel}</td><td class="mono">${o.code}</td><td>${fmtDT(o.time)}</td></tr>`).join('')}</table></div></div>`;
  },
};

PAGES['#/a/redeem'] = {
  title: '兑换码', sub: '生成与核销记录', html() {
    return `<div class="row between mb"><span class="muted">共 ${REDEEM.length} 个 · 已使用 ${REDEEM.filter(r => r.status === '已使用').length}</span><button class="btn pri" id="gen">${Icon('plus', 15)}批量生成</button></div>
    <div class="card"><div class="tbl" style="max-height:560px"><table><tr><th>兑换码</th><th>商品</th><th>额度</th><th>状态</th><th>使用者</th><th>生成时间</th><th>使用时间</th><th>下单至兑换</th></tr>${[...REDEEM].reverse().map(r => `<tr><td class="mono">${r.code}</td><td>${r.product}</td><td>${r.value ? usd(r.value) : '并发'}</td><td><span class="tag ${r.status === '已使用' ? 'g' : 'y'}">${r.status}</span></td><td>${r.user}</td><td>${fmtDT(r.created)}</td><td>${r.used ? fmtDT(r.used) : '-'}</td><td>${r.used ? Math.round((r.used - r.created) / 6e4) + ' 分钟' : '-'}</td></tr>`).join('')}</table></div></div>`;
  },
  mount() {
    $('#gen').onclick = () => modal(`<h3 style="margin-top:0">批量生成兑换码</h3><div class="row"><select id="gp">${PRODUCTS.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select><input id="gn" type="number" value="5" min="1" max="50" style="width:90px"><button class="btn pri" id="go">生成</button></div><pre class="code mt" id="gout" style="display:none"></pre>`, m => {
      $('#go', m).onclick = () => { const p = PRODUCTS.find(x => x.id === $('#gp', m).value); const codes = Array.from({ length: +$('#gn', m).value }, () => 'QL-' + Math.random().toString(16).slice(2, 8).toUpperCase() + '-' + (1000 + Math.floor(Math.random() * 9000))); codes.forEach(c => REDEEM.push({ code: c, product: p.name, value: p.quota, status: '未使用', user: '-', created: new Date(), used: null })); const o = $('#gout', m); o.style.display = 'block'; o.textContent = codes.join('\n'); copy(codes.join('\n')); };
    });
  },
};

PAGES['#/a/usage'] = {
  title: '使用记录', sub: '按日汇总的请求、Token 与成本',
  html() {
    const R = rangeData(), B = bucket(R.days);
    return rangeBar() + `<div class="grid g4 mb">${statCard('list', 'blue', '请求数', R.req.toLocaleString(), `日均 ${Math.round(R.req / R.n).toLocaleString()}`)}${statCard('hash', 'teal', 'Token', big(R.tokens), '输入 / 输出 / 缓存')}${statCard('coins', 'green', '额度消耗', usd(R.tokens / 1e6), '按 1 刀 = 100 万 Token')}${statCard('clock', 'indigo', '平均耗时', '17.6 s', '含长上下文任务')}</div>
  <div class="card mb">${sectionTitle('chart', '请求数' + (R.days.length > 120 ? '（按周）' : ''), 'indigo')}${Charts.combo(B.map(d => d.label), [{ name: '请求', data: B.map(d => d.req), color: '#6366f1', type: 'bar' }], { h: 200, every: every(B) })}</div>
  <div class="card"><div class="tbl" style="max-height:420px"><table><tr><th>日期</th><th>请求</th><th>Token</th><th>消耗</th><th>新注册</th><th>订单</th><th>成交额</th><th>错误率</th></tr>${[...R.days].reverse().map(d => `<tr><td>${fmtDate(d.date)}</td><td>${d.req}</td><td>${big(d.tokens)}</td><td>${usd(d.cost)}</td><td>${d.newUsers}</td><td>${d.orders}</td><td class="good">${d.revenue ? money(d.revenue) : '-'}</td><td>${d.errRate}%</td></tr>`).join('')}</table></div></div>`;
  },
};

PAGES['#/a/notice'] = { title: '公告', sub: '发布版本更新与服务通知', html: () => `<div class="row mb" style="justify-content:flex-end"><button class="btn pri">${Icon('plus', 15)}发布公告</button></div>` + PAGES['#/u/notice'].html() };

PAGES['#/a/scripts'] = {
  title: '标准回复', sub: '客服统一口径，支持一键复制', html: () => `<div class="banner mb" style="font-size:13px">${Icon('shield', 15)} 沟通规范：在第三方平台咨询中统一使用“大模型 / AI 编程模型 / API 接口”等表述；不作“绝对安全”“全网最低价”“与官方完全一致”等承诺。</div>
  <div class="card mb">${sectionTitle('book', '运营知识卡 · 点开查看图解', 'indigo')}${kbWall(KB_ADMIN)}</div><div class="grid g2">${SCRIPTS.map((s, i) => `<div class="card"><div class="row between"><span class="tag b">${s.scene}</span><button class="btn sm" data-sc="${i}">${Icon('copy', 13)}复制</button></div><p style="line-height:1.8;margin:10px 0 0">${s.text}</p></div>`).join('')}</div>`,
  mount() { $$('[data-sc]').forEach(b => b.onclick = () => copy(SCRIPTS[b.dataset.sc].text)); },
};

PAGES['#/a/settings'] = {
  title: '系统设置', sub: '站点与新手体验配置', html: () => `<div class="card" style="max-width:760px"><div class="kv" style="gap:14px 20px;align-items:center">
  <span>站点名称</span><input value="${SITE.fullName}"><span>API 接口地址</span><input value="${SITE.baseUrl}" class="mono"><span>默认并发</span><input type="number" value="${SITE.defaultConcurrency}" style="width:90px">
  <span>新用户默认分组</span><select>${GROUPS.map(g => `<option>${g.name}</option>`).join('')}</select>
  <span>新手引导</span><label><input type="checkbox" checked> 新用户首次登录自动播放</label><span>兑换码输入</span><label><input type="checkbox" checked> 自动去除空格与换行、忽略大小写</label>
  <span>余额提醒</span><label><input type="checkbox" checked> 额度低于 5 刀时站内提醒</label><span>错误诊断</span><label><input type="checkbox" checked> 在帮助中心展示</label>
  <span>当前版本</span><span class="mono">${SITE.version} · build ${SITE.build}</span></div><div class="row mt"><button class="btn pri" onclick="toast('设置已保存')">${Icon('check', 15)}保存</button></div></div>` };

/* =================== 启动 =================== */
window.addEventListener('hashchange', () => App.render());
document.addEventListener('DOMContentLoaded', () => {
  $$('.role-switch button').forEach(b => b.onclick = () => App.setRole(b.dataset.role));
  if (localStorage.getItem('ql_light')) document.body.classList.add('light');
  App.render();
  setTimeout(() => Guide.autoStart(), 300);
});
