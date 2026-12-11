/* =========================================================
 * 青岚 · 平台数据配置
 * 数据周期：2026-02-10 上线至 2026-12-10（冷启动期 02-10 ~ 04-10 与经营复盘口径一致）
 * 用户账号均为虚构编排，不对应任何真实用户
 * ========================================================= */
const SITE = {
  name: '青岚',
  fullName: '青岚 · 大模型接入平台',
  en: 'QINGLAN',
  slogan: '一个入口，连接所有大模型',
  baseUrl: 'https://api.qinglan-ai.com',
  version: 'v3.4.2',
  build: '2026.12.08',
  defaultConcurrency: 5,
  admin: '2927411485@qq.com',
};

// ---------- 可复现的伪随机 ----------
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mulberry32(20260210);
const pick = arr => arr[Math.floor(rnd() * arr.length)];
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pad = n => String(n).padStart(2, '0');
const fmtDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtDT = d => `${fmtDate(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

// ---------- 商品 ----------
const PRODUCTS = [
  { id: 'p1', name: '1天·每天30刀额度', price: 5.8, quota: 30, type: '体验', desc: '首次使用，验证接入流程' },
  { id: 'p2', name: '100刀额度·无限期', price: 28, quota: 100, type: '额度', desc: '轻度使用，按需消耗' },
  { id: 'p3', name: '200刀额度·无限期', price: 48, quota: 200, type: '额度', desc: '日常编程，销量最高' },
  { id: 'p4', name: '500刀额度·无限期', price: 98, quota: 500, type: '额度', desc: '高频 Agent 场景，单价最低' },
  { id: 'p5', name: '并发永久提升至10', price: 38, quota: 0, type: '并发', desc: '多工具并行' },
  { id: 'p6', name: '并发永久提升至20', price: 88, quota: 0, type: '并发', desc: '高强度并行任务' },
];

// ---------- 模型目录（以站内模型页为准，可在此维护） ----------
// family 决定所属分组；q/s/c = 效果/速度/价格（1-5）
const MODELS = [
  { id: 'gpt-6.2-astra', family: 'GPT', cat: '旗舰通用', q: 5, s: 3, c: 5, plain: '综合能力最强，适合作为默认首选', ctx: '1M' },
  { id: 'gpt-6.2-sol', family: 'GPT', cat: '均衡', q: 4, s: 4, c: 3, plain: '效果与成本均衡，适合大多数日常任务', ctx: '400K' },
  { id: 'gpt-6.1-terra', family: 'GPT', cat: '轻量高性价比', q: 3, s: 5, c: 1, plain: '响应快、成本低，适合高频调用', ctx: '400K' },
  { id: 'gpt-6.2-codex', family: 'Codex', cat: '编程', q: 5, s: 3, c: 4, plain: '面向工程任务优化，擅长多文件修改', ctx: '1M' },
  { id: 'gpt-6.1-codex-mini', family: 'Codex', cat: '编程·轻量', q: 3, s: 5, c: 2, plain: '编程场景的低成本选项', ctx: '400K' },
  { id: 'claude-opus-5-5', family: 'Claude', cat: '旗舰通用', q: 5, s: 2, c: 5, plain: '长链路推理与复杂代码表现突出', ctx: '1M' },
  { id: 'claude-sonnet-5-5', family: 'Claude', cat: '均衡·编程', q: 4, s: 4, c: 3, plain: 'Claude Code 推荐默认模型', ctx: '1M' },
  { id: 'claude-haiku-5-5', family: 'Claude', cat: '轻量高速', q: 3, s: 5, c: 1, plain: '低延迟，适合补全与批量处理', ctx: '200K' },
  { id: 'gemini-3-pro', family: 'Gemini', cat: '旗舰·多模态', q: 5, s: 3, c: 4, plain: '多模态与长文档能力强，适配 Antigravity', ctx: '1M' },
  { id: 'gemini-3-flash', family: 'Gemini', cat: '轻量高速', q: 3, s: 5, c: 1, plain: '速度优先，适合高频短任务', ctx: '1M' },
  { id: 'grok-4.20', family: 'Grok', cat: '旗舰通用', q: 4, s: 3, c: 3, plain: '实时信息与开放问答表现较好', ctx: '256K' },
  { id: 'grok-4.20-thinking', family: 'Grok', cat: '深度推理', q: 5, s: 2, c: 4, plain: '先推理后作答，适合复杂分析', ctx: '256K' },
  { id: 'grok-4.1-fast', family: 'Grok', cat: '高速响应', q: 3, s: 5, c: 1, plain: '首字延迟最低', ctx: '2M' },
];

// ---------- 分组 ----------
const GROUPS = [
  { name: 'GPT 通用', family: 'GPT', rate: '1.0x', users: 41, keys: 58, tone: 'teal', desc: '默认分组，新用户自动加入' },
  { name: 'Codex 编程', family: 'Codex', rate: '1.0x', users: 24, keys: 31, tone: 'blue', desc: 'Codex CLI / IDE 编程场景' },
  { name: 'Claude', family: 'Claude', rate: '1.5x', users: 19, keys: 23, tone: 'indigo', desc: 'Claude Code 用户' },
  { name: 'Gemini · 反重力', family: 'Gemini', rate: '1.0x', users: 9, keys: 10, tone: 'cyan', desc: 'Antigravity / Gemini CLI 用户' },
  { name: 'Grok', family: 'Grok', rate: '1.2x', users: 6, keys: 6, tone: 'amber', desc: '实时信息与推理场景' },
];
GROUPS.forEach(g => g.models = MODELS.filter(m => m.family === g.family).map(m => m.id));

// ---------- 支持的工具 ----------
const TOOLS = [
  { id: 'cc', name: 'Claude Code', kind: '命令行 Agent', icon: 'terminal', tone: 'indigo', needV1: false, family: 'Claude' },
  { id: 'codex', name: 'Codex CLI', kind: '命令行 Agent', icon: 'code', tone: 'blue', needV1: true, family: 'Codex' },
  { id: 'gemini', name: 'Gemini CLI', kind: '命令行 Agent', icon: 'sparkle', tone: 'cyan', needV1: false, family: 'Gemini' },
  { id: 'antigravity', name: 'Antigravity 反重力', kind: 'Agent IDE', icon: 'orbit', tone: 'cyan', needV1: true, family: 'Gemini' },
  { id: 'vscode', name: 'VSCode · Cline / Continue', kind: 'IDE 插件', icon: 'monitor', tone: 'blue', needV1: true, family: null },
  { id: 'cherry', name: 'Cherry Studio', kind: '桌面客户端', icon: 'chat', tone: 'teal', needV1: false, family: null },
  { id: 'openclaw', name: 'OpenClaw 小龙虾', kind: 'Agent 工具', icon: 'claw', tone: 'amber', needV1: true, family: null },
  { id: 'python', name: 'Python SDK', kind: '代码调用', icon: 'fileCode', tone: 'green', needV1: true, family: null },
];

// ---------- 用户（虚构编排：QQ 号邮箱为主） ----------
const PERSONA = ['入门体验型', 'AI 编程型', '高频重度型', '成本敏感型'];
const PINYIN = ['chenyu', 'lixin', 'wanghao', 'zhangrui', 'liuyang', 'yangfan', 'zhaolei', 'huangjie', 'zhoutao', 'wujing', 'xuchen', 'sunhao', 'linfeng', 'heyu', 'guojia', 'luoqi'];
function fakeMail() {
  const r = rnd();
  if (r < 0.78) { const len = pick([9, 10, 10, 10]); let n = String(ri(1, 3)); while (n.length < len) n += ri(0, 9); return n + '@qq.com'; }
  if (r < 0.9) return pick(PINYIN) + ri(90, 2005) + '@163.com';
  if (r < 0.96) return pick(PINYIN) + '.' + ri(10, 99) + '@outlook.com';
  return pick(PINYIN) + ri(1, 999) + '@gmail.com';
}
// ---------- 时间轴：2026-02-10 上线，持续运营至今 ----------
const START = new Date(2026, 1, 10);
const TODAY = new Date(2026, 11, 10);                       // 数据截止日
const DAYS = Math.round((TODAY - START) / 864e5) + 1;       // 304 天
const COLD_DAYS = 60;                                       // 冷启动期 02-10 ~ 04-10
const NOW_HOUR = 18;                                        // 今日数据截至时刻
const dayDate = d => new Date(START.getTime() + d * 864e5);
const USERS = [];
const usedMail = new Set([SITE.admin]);
// 冷启动期 96 人；之后按增长曲线持续注册
function regDayFor(i) {
  if (i <= 96) return Math.min(COLD_DAYS - 1, Math.floor(Math.pow(rnd(), 0.8) * COLD_DAYS));
  return COLD_DAYS + Math.floor(Math.pow(rnd(), 0.72) * (DAYS - COLD_DAYS));
}
for (let i = 1; i <= 438; i++) {
  let email; do email = fakeMail(); while (usedMail.has(email)); usedMail.add(email);
  const regDay = regDayFor(i);
  let reg = new Date(dayDate(regDay).getTime() + ri(8, 23) * 36e5 + ri(0, 59) * 6e4);
  if (regDay === DAYS - 1) reg = new Date(dayDate(regDay).getTime() + ri(8, NOW_HOUR - 1) * 36e5 + ri(0, 59) * 6e4);
  USERS.push({ id: i, email, role: '用户', persona: pick(PERSONA), reg, regDay, balance: 0, spent: 0, concurrency: SITE.defaultConcurrency, status: rnd() < 0.03 ? '禁用' : '启用', orders: 0, keys: 0, firstCallOk: false });
}
Object.assign(USERS[0], { email: SITE.admin, role: '管理员', persona: '-', reg: new Date(2026, 1, 9, 21, 14), regDay: 0 });
usedMail.delete(USERS[0].email);

// ---------- 订单 ----------
// 冷启动期：67 单 · ¥3,028.4 · 峰值 03-14 ¥199.8（与经营复盘口径一致）
const ORDER_PLAN = { p1: 8, p2: 21, p3: 20, p4: 10, p5: 5, p6: 3 };
const PEAK_DAY = 32;
const PEAK_SET = ['p4', 'p3', 'p3', 'p1'];
const ORDERS = [];
(function buildOrders() {
  const daySum = new Array(DAYS).fill(0);
  const payers = USERS.slice(1).filter(u => u.status === '启用');
  const place = (pid, day) => {
    const p = PRODUCTS.find(x => x.id === pid);
    let cands = payers.filter(u => u.regDay <= day);
    if (pid === 'p5' || pid === 'p6') cands = cands.filter(u => u.orders > 0);
    if (!cands.length) cands = payers.filter(u => u.regDay <= day);
    if (!cands.length) return false;
    const buyers = cands.filter(u => u.orders > 0), fresh = cands.filter(u => u.orders === 0);
    const rep = day < COLD_DAYS ? 0.2 : 0.38;
    const u = (pid === 'p5' || pid === 'p6' || !fresh.length || (buyers.length > 8 && rnd() < rep)) ? pick(cands) : pick(fresh);
    const lastHour = day === DAYS - 1 ? NOW_HOUR - 1 : 23;
    const t = new Date(dayDate(day).getTime() + ri(9, lastHour) * 36e5 + ri(0, 59) * 6e4);
    u.orders++; if (p.quota) u.balance += p.quota;
    if (pid === 'p5') u.concurrency = Math.max(u.concurrency, 10);
    if (pid === 'p6') u.concurrency = 20;
    daySum[day] += p.price;
    ORDERS.push({ id: '3' + String(4718260192 + ORDERS.length * 7919 + ri(0, 999)), pid, product: p.name, price: p.price, user: u.email, uid: u.id, time: t, day, channel: rnd() < 0.86 ? '闲鱼' : '站内充值', code: '' });
    return true;
  };
  // 冷启动期
  const pool = [];
  Object.entries(ORDER_PLAN).forEach(([pid, n]) => { for (let i = 0; i < n; i++) pool.push(pid); });
  PEAK_SET.forEach(pid => pool.splice(pool.indexOf(pid), 1));
  PEAK_SET.forEach(pid => place(pid, PEAK_DAY));
  pool.sort(() => rnd() - 0.5);
  pool.forEach(pid => {
    const price = PRODUCTS.find(x => x.id === pid).price;
    for (let tries = 0; tries < 200; tries++) {
      const day = Math.floor(Math.pow(rnd(), 0.75) * COLD_DAYS);
      if (day === PEAK_DAY || daySum[day] + price > 160) continue;
      if (place(pid, day)) return;
    }
    place(pid, ri(40, COLD_DAYS - 1));
  });
  // 稳定运营期：每日 0~4 单，均值随时间缓慢增长；单日不超过 ¥185
  const W = [['p1', 14], ['p2', 30], ['p3', 30], ['p4', 16], ['p5', 6], ['p6', 4]];
  const wpick = () => { let r = rnd() * 100; for (const [id, w] of W) { if ((r -= w) < 0) return id; } return 'p3'; };
  for (let day = COLD_DAYS; day < DAYS; day++) {
    const t = (day - COLD_DAYS) / (DAYS - COLD_DAYS);
    const weekend = [0, 6].includes(dayDate(day).getDay()) ? 0.8 : 1;
    let lambda = (0.85 + t * 1.05) * weekend * (day === DAYS - 1 ? NOW_HOUR / 24 : 1);
    let n = 0; const L = Math.exp(-lambda); let p = 1; do { n++; p *= rnd(); } while (p > L); n--;
    for (let k = 0; k < n; k++) { const pid = wpick(); const price = PRODUCTS.find(x => x.id === pid).price; if (daySum[day] + price > 185) continue; place(pid, day); }
  }
  ORDERS.sort((a, b) => a.time - b.time);
})();

const hex6 = () => Math.floor(rnd() * 0xffffff).toString(16).toUpperCase().padStart(6, '0');
const REDEEM = ORDERS.map(o => ({ code: 'QL-' + hex6() + '-' + ri(1000, 9999), product: o.product, value: PRODUCTS.find(p => p.id === o.pid).quota, status: '已使用', user: o.user, created: o.time, used: new Date(o.time.getTime() + ri(2, 180) * 6e4), order: o.id }));
for (let i = 0; i < 14; i++) { const p = pick(PRODUCTS.slice(0, 4)); REDEEM.push({ code: 'QL-' + hex6() + '-' + ri(1000, 9999), product: p.name, value: p.quota, status: '未使用', user: '-', created: new Date(2026, 11, ri(1, 10), ri(9, 17), ri(0, 59)), used: null, order: '-' }); }
ORDERS.forEach((o, i) => o.code = REDEEM[i].code);

// ---------- 每日汇总 ----------
const DAILY = [];
for (let d = 0; d < DAYS; d++) {
  const date = dayDate(d);
  const os = ORDERS.filter(o => o.day === d);
  const rev = os.reduce((s, o) => s + o.price, 0);
  const active = USERS.filter(u => u.orders && u.regDay <= d).length;
  const part = d === DAYS - 1 ? NOW_HOUR / 24 : 1;
  const weekend = [0, 6].includes(date.getDay()) ? 0.78 : 1;
  const req = Math.round((90 + active * (8 + rnd() * 6)) * weekend * part);
  const tokens = Math.round(req * (38000 + rnd() * 30000));
  const newUsers = USERS.filter(u => u.regDay === d).length;
  DAILY.push({ d, date, label: `${date.getMonth() + 1}/${date.getDate()}`, revenue: +rev.toFixed(1), orders: os.length, payers: new Set(os.map(o => o.uid)).size, req, tokens, cost: +(tokens / 1e6).toFixed(2), newUsers, errRate: +(rnd() * 0.9 + (d < 20 ? 1.6 : d < COLD_DAYS ? 0.6 : 0.25)).toFixed(2) });
}
USERS.forEach(u => {
  if (u.orders) {
    u.spent = +(u.balance * (0.3 + rnd() * 0.6)).toFixed(2); u.balance = +(u.balance - u.spent).toFixed(2); u.keys = ri(1, 3); u.firstCallOk = rnd() < (u.regDay < 32 ? 0.8 : 0.95);
    const lastOrder = ORDERS.filter(o => o.uid === u.id).pop().day;
    const ad = Math.min(DAYS - 1, lastOrder + ri(0, 60)); u.lastActive = new Date(dayDate(ad).getTime() + ri(8, ad === DAYS - 1 ? NOW_HOUR - 1 : 23) * 36e5 + ri(0, 59) * 6e4);
  } else u.lastActive = u.reg;
});
USERS[0].lastActive = new Date(2026, 11, 10, NOW_HOUR - 1, 42);

const MODEL_USAGE = [
  ['gpt-6.2-astra', .21], ['claude-sonnet-5-5', .19], ['gpt-6.2-codex', .16], ['gpt-6.2-sol', .1], ['claude-opus-5-5', .09],
  ['gemini-3-pro', .09], ['gpt-6.1-terra', .07], ['gemini-3-flash', .04], ['grok-4.1-fast', .03], ['其他', .02],
].map(([model, share]) => { const tk = DAILY.reduce((s, d) => s + d.tokens, 0) * share; const rq = DAILY.reduce((s, d) => s + d.req, 0) * share; return { model, share, tokens: tk, req: Math.round(rq), cost: +(tk / 1e6).toFixed(2) }; });

const CHANNELS = [
  { name: 'GPT-主线路-01', type: 'API Key', group: 'GPT 通用', status: '正常', weight: 50, conc: '18/60', latency: 1.7, success: 99.7 },
  { name: 'GPT-主线路-02', type: 'API Key', group: 'GPT 通用', status: '正常', weight: 30, conc: '9/40', latency: 2.2, success: 99.4 },
  { name: 'Codex-订阅池-A', type: 'OAuth', group: 'Codex 编程', status: '正常', weight: 20, conc: '7/30', latency: 2.8, success: 98.9 },
  { name: 'Claude-订阅池-A', type: 'OAuth', group: 'Claude', status: '正常', weight: 25, conc: '11/30', latency: 2.3, success: 99.3 },
  { name: 'Claude-订阅池-B', type: 'OAuth', group: 'Claude', status: '正常', weight: 15, conc: '4/20', latency: 2.5, success: 99.1 },
  { name: 'Gemini-Antigravity', type: 'OAuth', group: 'Gemini · 反重力', status: '正常', weight: 10, conc: '3/20', latency: 2.0, success: 99.2 },
  { name: 'Grok-线路-01', type: 'API Key', group: 'Grok', status: '限流中', weight: 10, conc: '10/10', latency: 4.1, success: 94.6 },
  { name: 'GPT-备用线路', type: 'API Key', group: 'GPT 通用', status: '已停用', weight: 0, conc: '0/20', latency: 0, success: 0 },
];

// ---------- 版本与公告 ----------
const RELEASES = [
  ['02-10', 'v1.0', '平台部署上线，商品上架'], ['02-18', 'v1.1', '首版 FAQ（12 问）与标准回复'], ['03-05', 'v1.4', '归纳 /v1 问题，提交按工具生成配置需求'],
  ['03-14', 'v2.0', '图文教程与五步新手引导上线'], ['03-21', 'v2.2', '错误诊断上线'], ['03-28', 'v2.4', 'Claude 与 Gemini 分组上线'], ['04-08', 'v2.6', '接入助手支持 8 款工具'],
  ['05-20', 'v2.8', '余额预警邮件与用量换算'], ['07-02', 'v3.0', '官网首页改版，注册—接入全流程任务式引导'], ['08-18', 'v3.1', '密钥分组一键切换、工具与分组匹配提示'],
  ['09-26', 'v3.2', 'gpt-6.2 系列与 Claude 5.5 系列上架'], ['11-12', 'v3.3', 'Antigravity 配置模板升级，Gemini 3 系列上架'], ['12-08', 'v3.4.2', '连通性测试新增模型权限检查，问题修复'],
];
const NOTICES = [
  { date: '2026-12-08', level: '版本更新', title: 'v3.4.2 发布：连通性测试新增模型权限检查', body: '测试时将校验所选模型是否属于密钥分组，并给出切换建议；修复部分工具配置模板的显示问题。' },
  { date: '2026-11-12', level: '模型上新', title: 'Gemini 3 系列上架，Antigravity 模板升级', body: '“Gemini · 反重力”分组新增 gemini-3-pro 与 gemini-3-flash，接入助手同步更新 Antigravity 配置说明。' },
  { date: '2026-10-24', level: '维护通知', title: 'Grok 线路例行维护', body: '2026-10-25 02:00–03:00 Grok 分组可能短暂不可用，其他分组不受影响。' },
  { date: '2026-09-26', level: '模型上新', title: 'gpt-6.2 与 Claude 5.5 系列上架', body: '新增 gpt-6.2-astra、gpt-6.2-sol、gpt-6.2-codex 及 claude-opus / sonnet / haiku-5-5，原有密钥无需更换。' },
  { date: '2026-07-02', level: '版本更新', title: 'v3.0 发布：全流程新手引导', body: '新用户从注册开始即可获得逐步引导，依次完成兑换、创建密钥、配置工具与连通性测试。' },
  { date: '2026-03-21', level: '功能上线', title: '错误诊断工具上线', body: '在帮助中心粘贴工具返回的错误信息，系统将识别错误类型并给出处理步骤。' },
  { date: '2026-03-14', level: '版本更新', title: 'v2.0 发布：新手引导与图文教程', body: '新用户首次登录将展示五步接入引导：注册、兑换、创建密钥、配置工具、开始使用。' },
];

const ISSUE_CATS = [
  { cat: '工具接入', n: 34, top: '接口地址是否需要 /v1；Claude Code 环境变量设置', action: '上线接入助手，按工具生成配置', after: 11 },
  { cat: '模型选择', n: 19, top: '各模型差异、编程场景如何选择', action: '上线模型选择向导（3 项问题推荐）', after: 7 },
  { cat: '额度兑换', n: 16, top: '兑换码提示无效（复制时带入空格/换行）', action: '输入自动规范化 + 失败原因明确提示', after: 3 },
  { cat: '并发配置', n: 12, top: '多工具并行时出现 429', action: '密钥页展示并发占用与升级入口', after: 5 },
  { cat: '计费疑问', n: 11, top: '额度单位“刀”的含义及可用量', action: '用量页增加额度换算', after: 4 },
  { cat: '账号注册', n: 9, top: '未收到验证邮件 / 遗忘注册邮箱', action: '注册页提示 + 订单号找回账号', after: 3 },
  { cat: '其他', n: 6, top: '发票、退款、多人共用', action: '纳入标准回复库', after: 4 },
];

const FUNNEL = {
  before: { label: 'v1.x（02-10 ~ 03-13）', steps: [['咨询/访问', 120], ['注册', 46], ['首单兑换', 20], ['创建密钥', 18], ['首次调用成功', 12], ['复购(单)', 5]] },
  after: { label: 'v2.x（03-14 ~ 04-10）', steps: [['咨询/访问', 146], ['注册', 50], ['首单兑换', 29], ['创建密钥', 28], ['首次调用成功', 26], ['复购(单)', 13]] },
};

// ---------- 错误诊断规则 ----------
const ERRORS = [
  { re: /401|unauthori[sz]ed|invalid.*(api)?.?key|incorrect api key/i, code: '401', title: '鉴权失败：API 密钥无效', why: '密钥填写有误、复制不完整，或该密钥已被禁用、删除。', fix: ['在“API 密钥”页重新复制密钥', '检查密钥首尾是否带有空格或换行', '确认密钥状态为“活跃”'] },
  { re: /402|insufficient|quota|余额|balance/i, code: '402', title: '账户额度不足', why: '当前账户余额已用尽，请求被拒绝。', fix: ['在“兑换码”页兑换新的额度', '在“用量统计”页查看剩余额度'] },
  { re: /403|forbidden|not allowed|group/i, code: '403', title: '无权访问该模型', why: '密钥所属分组不包含所请求的模型。', fix: ['在“API 密钥”页将密钥切换至对应分组', '或改用当前分组内的模型'] },
  { re: /404|not.?found|no such model|does not exist/i, code: '404', title: '接口地址或模型名称错误', why: '常见原因为接口地址缺少或多出 /v1，或模型名称拼写有误。', fix: ['使用“接入助手”重新生成该工具的配置', '模型名称请复制使用，避免手动输入'] },
  { re: /429|too many|rate.?limit|concurren/i, code: '429', title: '并发数超出上限', why: '同一时间的请求数超过账户并发上限（默认 5）。', fix: ['减少同时运行的工具或任务数量', '如需长期并行，可升级并发至 10 / 20'] },
  { re: /5\d\d|bad gateway|timeout|timed out|overloaded|upstream/i, code: '5xx', title: '上游服务暂时不可用', why: '上游线路繁忙或维护，与本地配置无关。', fix: ['等待 1–2 分钟后重试', '查看“公告”是否有维护通知', '持续出现请提交工单'] },
  { re: /ENOTFOUND|ECONNREFUSED|network|connect|ssl|certificate/i, code: 'NET', title: '无法连接服务器', why: '接口地址填写错误，或网络代理拦截了请求。', fix: ['确认接口地址以 https:// 开头且拼写正确', '关闭代理软件的全局模式后重试'] },
];

const FAQ = [
  { cat: '入门', q: '平台提供什么服务？与网页版聊天产品有何区别？', a: '平台提供统一的大模型 API 接入服务，供 Claude Code、Codex、VSCode 插件、Agent 等工具调用。网页聊天产品面向人工对话，本服务面向软件与工具集成。' },
  { cat: '入门', q: '获得兑换码后如何开始使用？', a: '共五步：注册登录 → 兑换额度 → 创建 API 密钥 → 在接入助手中选择工具并复制配置 → 测试连通后重启工具。' },
  { cat: '入门', q: '没有编程基础可以使用吗？', a: '可以。接入助手会根据所选工具生成完整配置，按提示复制粘贴即可完成接入。' },
  { cat: '配置', q: '接口地址是否需要添加 /v1？', a: '取决于工具：Codex、VSCode 插件、Python SDK 等 OpenAI 兼容工具需要添加；Claude Code、Gemini CLI、Cherry Studio 不需要。使用接入助手生成的配置可避免此问题。' },
  { cat: '配置', q: '如何选择模型？', a: '综合任务推荐 gpt-6.2-astra；编程推荐 gpt-6.2-codex 或 claude-sonnet-5-5；控制成本推荐 gpt-6.1-terra。也可使用“模型选择向导”。' },
  { cat: '配置', q: '什么是并发？默认并发是多少？', a: '并发指同一时间可同时处理的请求数。默认为 5，适用于个人使用；多工具并行或批量 Agent 任务可永久升级至 10 或 20。' },
  { cat: '计费', q: '“刀”代表什么？1 刀可以使用多少？', a: '“刀”即美元额度单位。1 刀约等于 100 万 token，约可支持数百次常规对话。“用量统计”页会提供换算参考。' },
  { cat: '计费', q: '“1天每天30刀”如何理解？', a: '有效期 1 天，当日可用额度上限 30 刀，适合首次体验。长期使用建议选择无限期额度。' },
  { cat: '计费', q: '是否支持退款？', a: '虚拟商品兑换后不支持退款。建议首次购买 5.8 元体验规格，确认满足需求后再按需购买。' },
  { cat: '故障', q: '出现 401 / 404 / 429 等错误如何处理？', a: '401 为密钥无效，404 为地址或模型名称错误，429 为并发超限。可将完整错误信息粘贴至“错误诊断”获取处理步骤。' },
  { cat: '故障', q: '响应速度较慢是什么原因？', a: '长上下文与大型仓库任务耗时较长，上游繁忙时也可能变慢。对速度要求较高时可选用 terra、haiku、flash、fast 等轻量模型。' },
  { cat: '故障', q: '兑换码提示无效如何处理？', a: '系统已自动去除首尾空格与换行。请确认兑换码完整（以 QL- 开头）且未被使用；如仍无法兑换，请提供订单号联系客服核实。' },
];

const SCRIPTS = [
  { scene: '售前 · 产品介绍', text: '您好，这是面向 AI 编程工具、IDE 插件和 Agent 的大模型接口服务。获得密钥后，将“密钥、接口地址、模型名称”三项填入工具即可使用，平台提供图文教程和售后支持。' },
  { scene: '售前 · 价格咨询', text: '感谢关注。我们不以最低价为目标，重点保障稳定性、完整模型能力和国内直连体验，服务已稳定运行 10 个月以上。建议先购买 5.8 元体验规格，确认体验后再选择大额度。' },
  { scene: '售前 · 配置顾虑', text: '配置过程只需复制粘贴：登录 → 兑换 → 创建密钥 → 在“接入助手”选择工具并复制配置。如遇问题，请截图告知当前步骤，我们会协助完成。' },
  { scene: '售后 · 429 错误', text: '该提示表示同时运行的任务超过了并发上限（默认 5）。关闭部分工具窗口即可恢复；如需长期并行，可永久升级并发至 10 或 20。' },
  { scene: '售后 · 404 错误', text: '该错误通常由接口地址的 /v1 路径引起。请在“接入助手”中选择您使用的工具，重新复制生成的接口地址后再试。' },
  { scene: '售后 · 模型推荐', text: '编程场景推荐 gpt-6.2-codex 或 claude-sonnet-5-5；综合任务推荐 gpt-6.2-astra；控制成本推荐 gpt-6.1-terra。也可使用站内“模型选择向导”获取推荐。' },
];
