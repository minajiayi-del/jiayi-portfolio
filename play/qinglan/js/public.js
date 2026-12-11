/* =================== 未登录页面：官网首页 · 注册 · 登录 =================== */
const PUB_NAV = () => `<header class="pub-top"><a class="row" href="#/" style="gap:10px;color:inherit"><span class="logo" style="width:34px;height:34px;border-radius:10px">${Icon('logo', 20)}</span><b style="letter-spacing:3px;font-size:16px">${SITE.name}</b><span class="ver">${SITE.version}</span></a>
  <nav class="pub-links"><a href="#/" data-anchor="flow">接入流程</a><a href="#/" data-anchor="models">模型</a><a href="#/" data-anchor="tools">支持工具</a><a href="#/" data-anchor="price">价格</a><a href="#/" data-anchor="faq">常见问题</a><a href="javascript:;" id="pub-guide" class="acc">新手引导</a></nav>
  <div class="row"><a class="btn" href="#/login" data-g="pub-login">登录</a><a class="btn pri" href="#/register" data-g="pub-reg">免费注册</a></div></header>`;

const RIDGE = `<svg class="ridge" viewBox="0 0 800 220" preserveAspectRatio="none" width="100%" height="220"><path d="M0 220 L0 150 L120 90 L210 140 L330 60 L450 130 L560 80 L680 140 L800 100 L800 220Z" fill="rgba(20,184,166,.18)"/><path d="M0 220 L0 180 L150 130 L260 170 L400 110 L520 165 L650 120 L800 160 L800 220Z" fill="rgba(59,130,246,.2)"/></svg>`;

function renderLanding() {
  const paidUsers = USERS.filter(u => u.orders).length;
  const STEPS5 = [['user', '注册账号', '邮箱注册，1 分钟完成'], ['ticket', '兑换额度', '输入兑换码，额度即时到账'], ['key', '创建密钥', '选择与工具匹配的分组'], ['plug', '配置工具', '接入助手生成配置，一键复制'], ['play', '开始使用', '连通性测试通过即可调用']];
  $('#login-root').innerHTML = `<div class="pub">${PUB_NAV()}
  <section class="hero"><div class="hero-l">
    <span class="tag b">${Icon('sparkle', 13)} ${NOTICES[0].title}</span>
    <h1>${SITE.slogan}</h1>
    <p>统一接入 GPT、Codex、Claude、Gemini、Grok 等主流大模型，兼容 Claude Code、Codex CLI、Antigravity、VSCode 插件等开发工具。国内直连，按量计费，五步完成接入。</p>
    <div class="row" style="gap:12px;margin-top:26px"><a class="btn pri big" href="#/register" data-g="cta-reg">${Icon('user', 16)} 免费注册</a><a class="btn big" href="#/" data-anchor="flow">${Icon('play', 16)} 了解接入流程</a></div>
    <div class="hero-stats">${[[`${DAYS} 天`, '持续稳定运行'], [`${USERS.length}+`, '注册开发者'], ['13', '可用模型'], ['8', '工具配置模板']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>
    <div class="hero-r"><div class="term-card"><div class="term-bar"><i></i><i></i><i></i><span>PowerShell · Claude Code</span></div>
<pre>$env:ANTHROPIC_BASE_URL="${SITE.baseUrl}"
$env:ANTHROPIC_AUTH_TOKEN="sk-ql-••••••••••••"
$env:ANTHROPIC_MODEL="claude-sonnet-5-5"
claude

<span class="c">✓ 已连接 ${SITE.name} · claude-sonnet-5-5 · 1.2s</span></pre></div>
    <div class="float-card">${IconTile('checkCircle', 'green', 18)}<div><b>连通性测试通过</b><div class="muted" style="font-size:12px">接口地址 · 密钥 · 额度 · 模型权限 · 首次调用</div></div></div></div>
    ${RIDGE}</section>

  <section class="pub-sec" id="sec-flow"><h2>五步完成接入</h2><p class="muted">无需理解接口细节，平台在每一步提供引导，首次接入约需 5 分钟。</p>
    <div class="pub-steps">${STEPS5.map(([ic, t, d], i) => `<div class="pub-step"><span class="n">0${i + 1}</span>${IconTile(ic, 'teal', 20)}<b>${t}</b><small>${d}</small></div>`).join(`<span class="acc">${Icon('arrow', 18)}</span>`)}</div></section>

  <section class="pub-sec" id="sec-models"><h2>五大模型分组</h2><p class="muted">分组决定密钥可调用的模型范围与计费倍率，创建密钥时选择即可。</p>
    <div class="grid g5">${GROUPS.map(g => `<div class="card">${IconTile('layers', g.tone, 18)}<div class="row between" style="margin:10px 0 4px"><b>${g.name}</b><span class="tag">${g.rate}</span></div><div class="muted" style="font-size:12px;min-height:34px">${g.desc}</div><div style="margin-top:8px">${g.models.map(m => `<div class="mono muted" style="font-size:11.5px">${m}</div>`).join('')}</div></div>`).join('')}</div></section>

  <section class="pub-sec" id="sec-tools"><h2>兼容主流开发工具</h2><p class="muted">选择工具后自动生成配置，并处理接口路径（/v1）与环境变量格式差异。</p>
    <div class="grid g4">${TOOLS.map(t => `<div class="card row" style="gap:12px;flex-wrap:nowrap">${IconTile(t.icon, t.tone, 20)}<div><b>${t.name}</b><div class="muted" style="font-size:12px">${t.kind}</div></div></div>`).join('')}</div></section>

  <section class="pub-sec" id="sec-price"><h2>价格</h2><p class="muted">1 刀 ≈ 100 万 Token。首次使用建议选择体验规格，跑通流程后再选择大额度。</p>
    <div class="grid g4">${PRODUCTS.slice(0, 4).map((p, i) => `<div class="card price ${i === 2 ? 'hot' : ''}">${i === 2 ? '<span class="tag g" style="position:absolute;top:14px;right:14px">最受欢迎</span>' : ''}<b>${p.name}</b><div class="pv">${money(p.price)}</div><div class="muted" style="font-size:12.5px;min-height:38px">${p.desc}</div></div>`).join('')}</div>
    <p class="muted" style="font-size:12.5px;margin-top:12px">${Icon('gauge', 14)} 并发升级：默认并发 5，可永久提升至 10（¥38）或 20（¥88）。</p></section>

  <section class="pub-sec" id="sec-faq"><h2>常见问题</h2><div class="card">${FAQ.slice(0, 5).map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div></section>

  <section class="pub-cta"><h2>现在开始，五分钟完成接入</h2><p>注册后即可使用新用户体验额度，全程引导。</p><a class="btn pri big" href="#/register">${Icon('user', 16)} 免费注册</a></section>
  <footer class="pub-foot"><span>© 2026 ${SITE.name} ${SITE.en} · ${SITE.version}</span><span>服务条款 · 隐私政策 · <span class="good">● 服务正常</span> · ${paidUsers} 位开发者正在使用</span></footer></div>`;
  $('#pub-guide').onclick = () => Guide.start('user', 0);
  $$('[data-anchor]').forEach(a => a.onclick = e => { e.preventDefault(); const s = $('#sec-' + a.dataset.anchor); s && s.scrollIntoView({ behavior: 'smooth' }); });
}

function authShell(inner) {
  return `<div class="login">
    <div class="login-art"><a class="row" href="#/" style="gap:12px;color:inherit"><div class="logo" style="width:44px;height:44px;border-radius:13px">${Icon('logo', 26)}</div><div><b style="font-size:18px;letter-spacing:3px">${SITE.name}</b><div style="font-size:11px;color:#7f93b0;letter-spacing:2px">${SITE.en} · ${SITE.version}</div></div></a>
      <div style="position:relative;z-index:1"><h2>${SITE.slogan}</h2><p>统一接入 GPT、Claude、Gemini、Grok 等主流模型，兼容 Claude Code、Codex、Antigravity、VSCode 等开发工具。国内直连，五步完成接入。</p></div>
      <div class="login-feat"><div>${Icon('shield', 16)} 稳定运行 ${DAYS} 天</div><div>${Icon('zap', 16)} 国内直连</div><div>${Icon('layers', 16)} 5 大模型分组</div></div>${RIDGE}</div>
    <div class="login-form"><div class="login-card">${inner}</div></div></div>`;
}

function enterConsole(email, role) {
  Session.set({ email, role });
  localStorage.setItem('ql_last_email', email);
  if (U.s.email !== email) { U.s = structuredClone(DEF_USER); U.s.email = email; U.save(); }
  App.role = role === '管理员' ? 'admin' : 'user'; localStorage.setItem('ql_role', App.role);
  location.hash = App.role === 'user' ? '#/u/start' : '#/a/dash';
  if (role === '管理员') setTimeout(() => Guide.autoStart(), 400);
}

function renderLogin() {
  const last = localStorage.getItem('ql_last_email') || SITE.admin;
  $('#login-root').innerHTML = authShell(`<h3>欢迎回来</h3><div class="muted" style="font-size:13px">登录以管理密钥、额度与用量</div>
    <label>邮箱</label><div class="inp">${Icon('mail', 16)}<input id="l-email" value="${esc(last)}" placeholder="请输入注册邮箱" autocomplete="username"></div>
    <label>密码</label><div class="inp">${Icon('lock', 16)}<input id="l-pwd" type="password" value="${last === SITE.admin ? 'qinglan2026' : ''}" placeholder="请输入密码" autocomplete="current-password"></div>
    <div class="row between" style="margin-top:12px;font-size:12.5px"><label style="margin:0;display:flex;gap:6px;align-items:center;color:var(--muted)"><input type="checkbox" checked> 记住账号</label><a href="javascript:;" id="l-forget">忘记密码？</a></div>
    <button class="btn pri big" id="l-go" style="width:100%;margin-top:20px">登录</button>
    <div class="muted" style="font-size:13px;margin-top:16px;text-align:center">还没有账号？<a href="#/register" data-g="to-reg">免费注册</a></div>`);
  $('#l-forget').onclick = () => toast('请在登录邮箱中查收重置链接；如遗忘注册邮箱，可提供订单号联系客服找回。');
  const go = () => {
    const email = $('#l-email').value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('请输入有效的邮箱地址');
    if (!$('#l-pwd').value) return toast('请输入密码');
    const known = email === SITE.admin || USERS.some(u => u.email === email) || (JSON.parse(localStorage.getItem('ql_accounts') || '[]')).includes(email);
    if (!known) return toast('该邮箱尚未注册，请先注册账号');
    enterConsole(email, email === SITE.admin ? '管理员' : '用户');
  };
  $('#l-go').onclick = go; $('#l-pwd').onkeydown = e => e.key === 'Enter' && go();
}

const Reg = { code: '', sent: false, timer: 0 };
function renderRegister() {
  $('#login-root').innerHTML = authShell(`<h3>创建账号</h3><div class="muted" style="font-size:13px">注册后即可兑换额度、创建密钥并接入工具</div>
    <div class="reg-steps"><span class="on">1 填写信息</span><span>2 验证邮箱</span><span>3 进入控制台</span></div>
    <label>邮箱</label><div class="inp" id="r-email-box">${Icon('mail', 16)}<input id="r-email" placeholder="推荐使用 QQ 邮箱，例如 123456789@qq.com" autocomplete="off"></div>
    <label>邮箱验证码</label><div class="inp" id="r-code-box">${Icon('shield', 16)}<input id="r-code" placeholder="6 位验证码" maxlength="6" autocomplete="off"><button class="btn sm" id="r-send">获取验证码</button></div>
    <div class="muted" id="r-tip" style="font-size:12px;margin-top:6px">验证码 10 分钟内有效；未收到请检查垃圾邮件箱。</div>
    <div id="r-pwd-box"><label>设置密码</label><div class="inp">${Icon('lock', 16)}<input id="r-pwd" type="password" placeholder="至少 8 位，需包含字母与数字" autocomplete="new-password"></div>
    <div class="pwd-meter"><i></i><i></i><i></i></div>
    <label>确认密码</label><div class="inp">${Icon('lock', 16)}<input id="r-pwd2" type="password" placeholder="再次输入密码" autocomplete="new-password"></div></div>
    <label style="display:flex;gap:6px;align-items:center;margin-top:14px" id="r-agree-box"><input type="checkbox" id="r-agree"> 我已阅读并同意《服务条款》与《隐私政策》</label>
    <button class="btn pri big" id="r-go" style="width:100%;margin-top:16px">注册并进入控制台</button>
    <div class="muted" style="font-size:13px;margin-top:16px;text-align:center">已有账号？<a href="#/login">直接登录</a></div>`);
  const email = $('#r-email'), send = $('#r-send');
  const meter = () => { const v = $('#r-pwd').value; const sc = (v.length >= 8) + (/[a-zA-Z]/.test(v) && /\d/.test(v)) + (v.length >= 12 || /[^a-zA-Z0-9]/.test(v)); $$('.pwd-meter i').forEach((i, k) => i.className = k < sc ? ['', 'w', 'm', 's'][sc] : ''); };
  $('#r-pwd').oninput = meter;
  send.onclick = () => {
    const e = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e)) { toast('请先输入有效的邮箱地址'); email.focus(); return; }
    if (USERS.some(u => u.email === e) || e === SITE.admin) { toast('该邮箱已注册，请直接登录'); return; }
    Reg.code = String(100000 + Math.floor(Math.random() * 900000)); Reg.sent = true;
    let n = 60; send.disabled = true; send.textContent = n + ' 秒后重发';
    clearInterval(Reg.timer); Reg.timer = setInterval(() => { n--; if (!document.body.contains(send)) return clearInterval(Reg.timer); send.textContent = n > 0 ? n + ' 秒后重发' : '重新获取'; if (n <= 0) { send.disabled = false; clearInterval(Reg.timer); } }, 1000);
    $('#r-tip').innerHTML = `<span class="good">${Icon('checkCircle', 13)} 验证码已发送至 ${esc(e)}，请查收邮件。</span>`;
    $$('.reg-steps span')[1].classList.add('on');
    mailNotice(e, Reg.code);
  };
  $('#r-go').onclick = () => {
    const e = email.value.trim(), c = $('#r-code').value.trim(), p = $('#r-pwd').value, p2 = $('#r-pwd2').value;
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e)) return toast('请输入有效的邮箱地址');
    if (!Reg.sent) return toast('请先获取邮箱验证码');
    if (c !== Reg.code) return toast('验证码不正确，请检查邮件中的 6 位数字');
    if (p.length < 8 || !/[a-zA-Z]/.test(p) || !/\d/.test(p)) return toast('密码至少 8 位，且需包含字母与数字');
    if (p !== p2) return toast('两次输入的密码不一致');
    if (!$('#r-agree').checked) return toast('请阅读并勾选同意服务条款');
    const acc = JSON.parse(localStorage.getItem('ql_accounts') || '[]'); acc.push(e); localStorage.setItem('ql_accounts', JSON.stringify(acc));
    $('.mail-notice') && $('.mail-notice').remove();
    U.s = structuredClone(DEF_USER); U.s.email = e; U.s.isNew = true; U.save();
    enterConsole(e, '用户');
    toast(`${Icon('checkCircle', 15)} 注册成功，欢迎使用${SITE.name}`);
    Guide.onRegistered();
  };
}

// 模拟邮箱客户端的新邮件提醒
function mailNotice(to, code) {
  $('.mail-notice') && $('.mail-notice').remove();
  const n = document.createElement('div'); n.className = 'mail-notice';
  n.innerHTML = `<div class="row between"><span class="row" style="gap:6px">${Icon('mail', 15)}<b style="font-size:12.5px">新邮件 · ${esc(to.split('@')[1])}</b></span><span class="muted" style="font-size:11px">刚刚</span></div>
    <div style="font-size:12.5px;margin-top:6px"><b>【${SITE.name}】注册验证码</b><div class="muted">发件人 noreply@qinglan-ai.com</div></div>
    <div class="mail-code">${code}</div><div class="muted" style="font-size:11.5px">您正在注册${SITE.name}账号，验证码 10 分钟内有效。如非本人操作请忽略。</div>
    <div class="row mt" style="justify-content:flex-end"><button class="btn sm" data-x>关闭</button><button class="btn sm pri" data-fill>复制并填入</button></div>`;
  document.body.append(n);
  n.querySelector('[data-x]').onclick = () => n.remove();
  n.querySelector('[data-fill]').onclick = () => { const i = $('#r-code'); if (i) { i.value = code; i.dispatchEvent(new Event('input', { bubbles: true })); } copy(code); n.remove(); };
}
