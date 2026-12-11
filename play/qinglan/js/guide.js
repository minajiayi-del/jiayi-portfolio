/* =========================================================================
 * 新手引导 v3.5
 *  · 两套引导：用户新手引导（零基础用户）/ 运营上手指南（新接手的运营人员）
 *  · ← → 切换步骤，E 退出；输入框内输入时不响应快捷键
 *  · 每一步附“这一步常见问题”，点开进入图解问答页；不看则直接按 → 跳过
 *  · 引导跨页面进行；需要动手的步骤，完成操作后自动进入下一步
 * 内容来源：产品手册、接入教程 / FAQ、客服标准回复
 * ========================================================================= */
const val = s => { const e = document.querySelector(s); return e ? e.value.trim() : ''; };
const has = s => !!document.querySelector(s);
const hash = () => location.hash || '#/';
const logged = () => !!Session.get();

/* ---------- 图解组件 ---------- */
const V = {
  flow: items => `<div class="v-flow">${items.map(([ic, tone, t, s]) => `<div class="v-node">${IconTile(ic, tone, 22)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`).join(`<span class="v-arr">${Icon('arrow', 18)}</span>`)}</div>`,
  cards: (items, cols) => `<div class="v-cards" style="grid-template-columns:repeat(${cols || items.length},1fr)">${items.map(([ic, tone, t, s]) => `<div class="v-card">${IconTile(ic, tone, 18)}<b>${t}</b><small>${s}</small></div>`).join('')}</div>`,
  pairs: items => `<div class="v-pairs">${items.map(([ic, tone, a, eq, b]) => `<div class="v-pair">${IconTile(ic, tone, 18)}<div><b>${a}</b><span class="v-eq">≈ ${eq}</span>${b ? `<small>${b}</small>` : ''}</div></div>`).join('')}</div>`,
  table: (head, rows) => `<table class="v-table"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`,
  steps: items => `<ol class="v-steps">${items.map(t => `<li>${t}</li>`).join('')}</ol>`,
  two: (a, b) => `<div class="v-two"><div class="v-col good-c"><b>${a[0]}</b>${a[1].map(x => `<div>${Icon('checkCircle', 14)} ${x}</div>`).join('')}</div><div class="v-col bad-c"><b>${b[0]}</b>${b[1].map(x => `<div>${Icon('xCircle', 14)} ${x}</div>`).join('')}</div></div>`,
  meter: (items, max) => `<div class="v-meter">${items.map(([l, v, s]) => `<div><span>${l}</span><i><em style="width:${Math.max(3, v / max * 100)}%"></em></i><b>${s}</b></div>`).join('')}</div>`,
};

/* ---------- 图解问答库 ---------- */
const KB = {
  /* ===== 用户侧 ===== */
  what: { q: '青岚到底是什么？', vis: () => V.flow([['monitor', 'teal', '你电脑上的 AI 工具', '如 Claude Code 等编程助手'], ['logo', 'blue', '青岚', '一个入口 · 统一充值'], ['brain', 'indigo', '各家顶尖 AI', 'GPT · Claude · Gemini · Grok']]),
    tips: ['可以把青岚理解为“AI 能力的充值与转接站”：你在这里充值，电脑上的 AI 工具就能用上各家的 AI。', '不需要分别注册海外账号、绑定海外信用卡，也不需要特殊网络。', '它不是一个聊天网页，而是给“工具”用的服务。'] },
  model: { q: '什么是“大模型”？GPT、Claude 有什么区别？', vis: () => V.cards([['brain', 'teal', 'GPT', 'OpenAI 出品，综合能力强'], ['brain', 'amber', 'Claude', 'Anthropic 出品，写代码见长'], ['brain', 'blue', 'Gemini', 'Google 出品，擅长长文档'], ['brain', 'rose', 'Grok', 'xAI 出品，响应快']]),
    tips: ['“大模型”就是云端的 AI 大脑，能理解文字、回答问题、编写代码。', 'GPT、Claude、Gemini、Grok 是不同公司的 AI，各有所长。', '不确定选哪个时，使用“模型选择向导”回答 3 个问题即可。'] },
  nochat: { q: '为什么不直接用网页版聊天？', vis: () => V.two(['在开发工具里用 AI', ['直接读取、修改你电脑上的文件', '自动执行多步任务', '一次处理整个项目']], ['网页聊天', ['只能复制粘贴文字', '无法操作你的文件', '每次都要手动搬运']]),
    tips: ['网页聊天像“打电话问专家”，工具接入像“请专家到你的电脑前直接干活”。'] },
  nocode: { q: '我完全不懂编程，能用吗？', vis: () => V.flow([['plug', 'teal', '选择工具', '点一下'], ['copy', 'blue', '复制配置', '点一下'], ['play', 'green', '一键测试', '点一下']]),
    tips: ['可以。配置内容由“接入助手”自动生成，你只需要复制、粘贴。', '每一步都有引导；遇到报错，粘贴到“错误诊断”即可看到处理步骤。'] },
  trio: { q: 'API Key、Base URL、模型名称是什么？', vis: () => V.pairs([['key', 'teal', 'API Key（密钥）', '你的专属钥匙', '证明“这是你在用”，相当于专给软件用的密码'], ['route', 'blue', 'Base URL（接口地址）', '服务的门牌地址', `告诉工具去哪里找 AI：${SITE.baseUrl}`], ['cpu', 'indigo', '模型名称', '点哪一位 AI', '例如 claude-sonnet-5-5，需与目录一字不差']]),
    tips: ['所有工具的配置，本质上都是填这三项。', '你不需要背下来——接入助手会自动帮你填好。'] },
  dao: { q: '“刀”和 Token 是什么？额度够用多久？', vis: () => V.meter([['常规问答一次', 2, '≈ 2,000 Token'], ['中等编程任务一次', 60, '≈ 6 万 Token'], ['10 万字长文档', 150, '≈ 15 万 Token'], ['1 刀额度', 1000, '≈ 100 万 Token']], 1000),
    tips: ['“刀”指美元额度，30 刀即 30 美元额度。', 'Token 是 AI 的计量单位，约 0.5–1 个汉字。', '1 刀约等于 100 万 Token，够数百次常规问答。'] },
  spec: { q: '我该买哪个规格？', vis: () => V.table(['规格', '价格', '适合谁'], PRODUCTS.slice(0, 4).map((p, i) => [p.name, money(p.price), ['第一次使用，先跑通流程', '轻度使用', '日常编程（最受欢迎）', '高频使用，单价最低'][i]])),
    tips: ['第一次建议先买 5.8 元体验规格，确认能用再买大额度。', '虚拟商品兑换后不支持退款，所以先体验更稳妥。'] },
  redeem: { q: '兑换码提示无效怎么办？', vis: () => V.steps(['确认兑换码完整，以 <code>QL-</code> 开头', '每个兑换码只能使用一次', '复制时带入的空格、换行系统会自动去除', '仍无法兑换：提供订单号联系客服核实']), tips: ['绝大多数“无效”是复制不完整造成的，兑换码本身没有问题。'] },
  group: { q: '“分组”是什么？我该选哪个？', vis: () => V.table(['你使用的工具', '应选分组'], [['Claude Code', 'Claude'], ['Antigravity 反重力 / Gemini CLI', 'Gemini · 反重力'], ['Codex CLI', 'Codex 编程'], ['其他工具 / 不确定', 'GPT 通用']]),
    tips: ['分组决定这把钥匙能用哪些 AI，就像会员卡的“适用门店”。', '选错也没关系，可以在“API 密钥”页随时切换分组。'] },
  keysafe: { q: '密钥泄露了怎么办？', vis: () => V.steps(['打开“API 密钥”页', '删除泄露的密钥（立即失效）', '重新创建一个新密钥', '在工具里换成新密钥']), tips: ['密钥等同于账户密码，请不要发到群里或截图外传。', '建议每个工具用一个独立密钥，出问题时可以单独停用。'] },
  v1: { q: '地址要不要加 /v1？', vis: () => V.table(['工具', '地址末尾'], TOOLS.map(t => [t.name, t.needV1 ? '<span class="good">加 /v1</span>' : '<span class="muted">不加</span>'])),
    tips: ['不同工具要求不同，这是新用户最常见的错误来源。', '使用接入助手生成的配置，会自动处理好，不需要自己判断。'] },
  pickmodel: { q: '这么多模型，选哪个？', vis: () => V.table(['你的需求', '推荐模型'], [['综合效果最好', '<code>gpt-6.2-astra</code>'], ['写代码', '<code>gpt-6.2-codex</code> / <code>claude-sonnet-5-5</code>'], ['省钱', '<code>gpt-6.1-terra</code>'], ['读长文档', '<code>gemini-3-pro</code>'], ['要快', '<code>grok-4.1-fast</code>']]),
    tips: ['名字规律：astra / opus / pro 是旗舰，sol / sonnet 均衡，terra / haiku / flash 轻量。'] },
  errors: { q: '工具报错了，怎么看懂？', vis: () => V.table(['错误码', '意思', '怎么办'], [['401', '钥匙不对', '重新复制密钥，注意首尾空格'], ['402', '余额不足', '兑换新的额度'], ['403', '这把钥匙不能用这个模型', '切换分组或换模型'], ['404', '地址或模型名写错', '用接入助手重新复制'], ['429', '同时开的任务太多', '关掉几个，或升级并发'], ['5xx', '服务暂时波动', '1–2 分钟后重试']]),
    tips: ['把完整的报错文字粘贴到“帮助与错误诊断”，系统会自动识别并给出步骤。'] },
  conc: { q: '什么是并发？为什么会出现 429？', vis: () => V.cards([['monitor', 'teal', 'IDE 插件', '任务 1'], ['terminal', 'blue', '命令行 Agent', '任务 2'], ['bot', 'indigo', '其他工具', '任务 3…'], ['gauge', 'amber', '默认上限 5', '超出返回 429']]),
    tips: ['并发 = 同一时间能同时处理的任务数，像收银台的窗口数。', '默认 5 个，长期多工具同时使用可永久升级到 10 或 20。'] },
  mailcode: { q: '收不到邮箱验证码？', vis: () => V.steps(['检查邮箱地址是否填写正确', '查看“垃圾邮件 / 广告邮件”文件夹', 'QQ 邮箱可在“其他文件夹”中查找', '等待 60 秒后点击“重新获取”']), tips: ['验证码 10 分钟内有效。'] },
  testfail: { q: '连通性测试没通过怎么办？', vis: () => V.table(['没通过的项目', '处理'], [['密钥鉴权', '去“API 密钥”页创建或重新复制'], ['账户额度', '去“兑换码”页兑换'], ['模型权限', '换一个分组内的模型，或切换密钥分组']]), tips: ['测试会逐项告诉你是哪一步的问题，按提示处理即可。'] },

  /* ===== 运营侧 ===== */
  biz: { q: '这门业务是怎么运转的？', vis: () => V.flow([['cart', 'amber', '用户下单', '闲鱼 / 站内充值'], ['ticket', 'teal', '自动发码', '兑换码 QL-'], ['user', 'blue', '注册兑换', '额度到账'], ['plug', 'indigo', '工具调用', '消耗额度'], ['refresh', 'green', '用完复购', '或升级并发']]),
    tips: ['我们卖的是“AI 调用额度”：用户买额度，在自己的开发工具里调用各家 AI。', '成本来自上游渠道（各家 AI 的官方账号与线路），在“渠道管理”维护。', '收入看订单；健康度看用户能否顺利“首次调用成功”。'] },
  job: { q: '运营每天具体做什么？', vis: () => V.cards([['chat', 'teal', '答疑与售后', '社群、闲鱼消息，用标准回复'], ['chart', 'blue', '看数据', '成交、错误率、渠道状态'], ['flow', 'indigo', '推动改进', '高频问题归类，反馈技术']], 3),
    tips: ['原则：先保证用户能用起来，再谈卖得更多。'] },
  kpi: { q: '仪表盘上的指标分别什么意思？', vis: () => V.table(['指标', '含义', '关注点'], [['成交额', '所选时间内订单金额合计', '与上期对比的涨跌'], ['单日峰值', '成交最多的一天', '通常与版本发布、活动有关'], ['订单数 / 付费用户', '复购 = 订单数 − 付费用户', '复购说明用户真正用起来了'], ['新注册', '新来的用户', '注册多但成交少 → 看售前'], ['Token 用量', 'AI 调用总量', '突增可能是重度用户或异常'], ['首次调用成功', '真正完成接入的人数', '最核心的健康指标']]) },
  range: { q: '时间范围怎么用？', vis: () => V.table(['选项', '适合看什么'], [['今日', '当天是否正常出单'], ['近 7 / 30 天', '日常经营与周报、月报'], ['近 90 天', '季度趋势'], ['上线首两月', '冷启动期复盘（02-10 ~ 04-10）'], ['全部', '自上线以来的全貌（按周汇总）']]) },
  triage: { q: '用户说“用不了”，怎么判断是谁的问题？', vis: () => V.two(['用户配置问题（单个用户）', ['只有他一个人报错', '401 / 403 / 404 居多', '运维监控各项正常', '→ 用标准回复引导排查']], ['上游故障（多人同时）', ['10 分钟内 ≥ 3 人同类报错', '5xx / 超时居多', '渠道状态异常、错误率升高', '→ 立即转技术并发布公告']]),
    tips: ['先看“运维监控”的渠道健康和错误率，再回复用户。'] },
  outage: { q: '上游故障时的标准处理流程', vis: () => V.flow([['alert', 'rose', '0 分钟', '确认多人同类报错'], ['route', 'amber', '立即', '同步技术：时间 + 模型'], ['megaphone', 'blue', '5 分钟内', '发布公告：范围 + 替代模型'], ['checkCircle', 'green', '恢复后', '再次通知 + 回访']]),
    reply: '非常抱歉，目前上游线路出现临时波动，技术团队正在处理，预计 X 分钟内恢复，恢复后将第一时间通知。期间可临时切换至 XX 模型。', tips: ['不要承诺“不会再出现”，只说明影响范围与预计时间。'] },
  stuck: { q: '“已付费但未完成首次调用”的用户怎么跟进？', vis: () => V.steps(['在“用户管理”筛选“已付费 · 未完成首次调用”', '主动联系，询问卡在哪一步', '按五步流程逐项确认：兑换 → 密钥 → 工具 → 测试', '仍未解决：附问题反馈模板转技术']), tips: ['这类用户最容易产生退款与差评，越早回访越好。'] },
  groups: { q: '分组、模型、渠道是什么关系？', vis: () => V.flow([['key', 'teal', '用户密钥', '属于某个分组'], ['layers', 'blue', '分组', '决定可用模型与倍率'], ['cpu', 'indigo', '模型目录', '分组内的模型'], ['route', 'amber', '渠道', '模型背后的上游线路']]),
    tips: ['倍率：GPT / Codex / Gemini 1.0x，Grok 1.2x，Claude 1.5x。', '用户报 403，通常是密钥分组里没有他要用的模型。'] },
  codes: { q: '如何生成兑换码 / 给用户补偿？', vis: () => V.steps(['打开“兑换码”页，点击“批量生成”', '选择商品规格与数量', '生成后自动复制，发给用户', '在列表中可追踪是否已被使用']), tips: ['补偿需经负责人同意；建议记录原因与订单号。'] },
  refund: { q: '用户要求退款怎么处理？', vis: () => V.flow([['chat', 'teal', '先问卡在哪', '不直接拒绝'], ['plug', 'blue', '协助完成接入', '多数问题可解决'], ['shield', 'amber', '确属服务原因', '向负责人申请补偿']]),
    reply: '理解您的情况。按平台规则，虚拟商品兑换后不支持退款。请问您在哪一步遇到了问题？我们先协助完成接入；如确属服务原因，我们将向负责人申请补偿。' },
  rules: { q: '沟通有哪些红线？', vis: () => V.two(['可以说', ['大模型 / AI 编程模型 / API 接口', '已稳定运行 10 个月以上', '首次建议先买体验规格', '兑换后不支持退款（提前告知）']], ['不能说', ['绝对安全、绝对不会出问题', '全网最低价', '与官方完全一致', '在第三方平台引导站外交易']]) },
  escalate: { q: '什么时候需要升级给技术？', vis: () => V.table(['触发条件', '处理'], [['10 分钟内 ≥ 3 人同类报错', '立即转技术，按故障发公告'], ['按标准流程排查 2 轮仍未解决', '附问题反馈模板转技术'], ['同类问题一周 ≥ 5 次', '记入“问题归类”，周会提改进']]) },
  replies: { q: '常用的客服标准回复', vis: () => SCRIPTS.map(s => `<div class="v-reply"><span class="tag b">${s.scene}</span><p>${s.text}</p></div>`).join(''), tips: ['完整列表在“标准回复”页，可一键复制。'] },
  loop: { q: '“问题归类与改进”怎么做？', vis: () => V.flow([['chat', 'teal', '收集', '截图、工具、报错'], ['list', 'blue', '归类', '7 类标签，每周汇总'], ['book', 'cyan', '文档', '能说明的，补 FAQ'], ['route', 'indigo', '反馈', '需改产品的，提技术'], ['refresh', 'green', '复盘', '上线后看问题量']]),
    tips: ['例子：“/v1 配置错误”高发 → 推动上线“接入助手”自动生成配置 → 同类咨询明显下降。'] },
};
const KB_USER = ['what', 'model', 'nochat', 'nocode', 'trio', 'dao', 'spec', 'redeem', 'group', 'keysafe', 'v1', 'pickmodel', 'errors', 'conc', 'mailcode', 'testfail'];
const KB_ADMIN = ['biz', 'job', 'kpi', 'range', 'triage', 'outage', 'stuck', 'groups', 'codes', 'refund', 'rules', 'escalate', 'replies', 'loop'];

/* ---------- 用户新手引导 ---------- */
const USER_STEPS = [
  { ch: '认识青岚', icon: 'logo', title: '青岚是什么？', text: '一句话：在青岚充值，就能让你电脑上的 AI 工具，用上全球顶尖的 AI。', vis: KB.what.vis, faq: ['what', 'model', 'nochat'] },
  { ch: '认识青岚', icon: 'sparkle', title: '它能帮你做到什么？', text: '接入后，AI 可以直接在你的电脑上干活，而不只是聊天。', vis: () => V.cards([['code', 'teal', '写代码、改代码', '直接修改项目文件'], ['bot', 'blue', '自动完成任务', '多步骤一次做完'], ['book', 'indigo', '读长文档', '整本资料一次读完'], ['layers', 'amber', '一个账号用多家 AI', 'GPT · Claude · Gemini · Grok']]), faq: ['nocode', 'nochat'] },
  { ch: '认识青岚', icon: 'key', title: '只需要三样东西', text: '钥匙、地址、选哪位 AI。不用背——系统会自动帮你填好。', vis: () => V.pairs([['key', 'teal', 'API Key', '钥匙'], ['route', 'blue', 'Base URL', '地址'], ['cpu', 'indigo', '模型名称', '选哪位 AI']]), faq: ['trio'] },
  { ch: '认识青岚', icon: 'flow', title: '五步完成，约 5 分钟', text: '接下来带你一步一步走完。', vis: () => V.flow([['user', 'teal', '注册'], ['ticket', 'teal', '兑换额度'], ['key', 'teal', '创建密钥'], ['plug', 'teal', '配置工具'], ['play', 'green', '开始使用']]) },
  { ch: '注册账号', icon: 'bag', title: '先看看价格', text: '1 刀 ≈ 100 万 Token。第一次建议选 5.8 元体验规格。', pubOnly: true, route: '#/', target: '#sec-price', faq: ['dao', 'spec'] },
  { ch: '注册账号', icon: 'user', title: '点击“免费注册”', text: '点击高亮按钮，进入注册页面。', pubOnly: true, route: '#/', target: '[data-g=cta-reg]', auto: () => hash() === '#/register' },
  { ch: '注册账号', icon: 'mail', title: '填写邮箱，获取验证码', text: '推荐 QQ 邮箱。点击“获取验证码”，右下角会收到新邮件提醒。', pubOnly: true, route: '#/register', target: '#r-email-box', also: '#r-code-box', faq: ['mailcode'] },
  { ch: '注册账号', icon: 'lock', title: '设置密码并完成注册', text: '密码至少 8 位，包含字母和数字。勾选同意条款后点击“注册”。', pubOnly: true, route: '#/register', target: '#r-pwd-box', also: '#r-go' },
  { ch: '兑换额度', need: 'user', icon: 'start', route: '#/u/start', target: '[data-tour=steps]', title: '这是你的新手中心', text: '五个步骤的完成情况会实时打勾。接下来去兑换额度。' },
  { ch: '兑换额度', need: 'user', icon: 'ticket', route: '#/u/redeem', target: '[data-tour=redeem]', title: '兑换额度', text: '粘贴购买获得的兑换码，或点击“新用户体验码”自动填入，再点“兑换”。', done: () => U.s.redeemed.length > 0, faq: ['redeem', 'dao', 'spec'] },
  { ch: '创建密钥', need: 'user', icon: 'key', route: '#/u/keys', target: () => has('.modal') ? '.modal' : '#new-key', title: '创建你的钥匙（API Key）', text: '点击“创建密钥”，按你用的工具选择分组，然后生成。', done: () => U.s.keys.length > 0, faq: ['group', 'keysafe', 'trio'] },
  { ch: '配置工具', need: 'user', icon: 'monitor', route: '#/u/connect', target: '[data-tour=tools]', title: '选择你用的工具', text: '点选后，系统会自动配好对应的钥匙和 AI。', done: () => !!U.s.tool, faq: ['v1', 'group'] },
  { ch: '配置工具', need: 'user', icon: 'cpu', route: '#/u/connect', target: '[data-g=pick]', title: '确认钥匙和 AI', text: '已自动选好，一般不需要改动。', faq: ['pickmodel', 'group'] },
  { ch: '配置工具', need: 'user', icon: 'copy', route: '#/u/connect', target: '[data-g=cfg]', title: '复制配置', text: '点击“复制”，粘贴到你的工具里。', done: () => U.s.copied, faq: ['v1', 'nocode'] },
  { ch: '开始使用', need: 'user', icon: 'play', route: '#/u/connect', target: '[data-tour=test]', title: '一键测试', text: '点击“开始测试”，5 项全部打勾就说明接好了。', done: () => U.s.tested, faq: ['testfail', 'errors'] },
  { ch: '开始使用', need: 'user', icon: 'stethoscope', route: '#/u/help', target: '[data-tour=errfix]', title: '遇到报错，来这里', text: '把报错原文粘贴进来，系统会告诉你原因和处理步骤。', faq: ['errors', 'conc'] },
  { ch: '开始使用', need: 'user', icon: 'checkCircle', tone: 'green', title: '你已经学会了！', text: '重启工具即可开始使用。之后可随时点击右上角“新手引导”再看一遍。', vis: () => V.cards([['stethoscope', 'rose', '错误诊断', '帮助与错误诊断页'], ['compass', 'amber', '模型选择向导', '3 个问题推荐模型'], ['book', 'teal', '图解问答', '帮助页查看全部问题']]), faq: ['errors', 'pickmodel', 'conc'] },
];
// 需要动手的步骤：完成后自动进入下一步
USER_STEPS.forEach(s => { if (s.done && !s.auto) s.auto = () => s.done() && !has('.modal'); });
USER_STEPS[7].auto = () => logged();

/* ---------- 运营上手指南 ---------- */
const ADMIN_STEPS = [
  { ch: '认识业务', icon: 'logo', title: '欢迎接手青岚运营', text: '青岚卖的是“AI 调用额度”：用户买额度，在自己的开发工具里调用各家 AI。', vis: KB.biz.vis, faq: ['biz', 'what'] },
  { ch: '认识业务', icon: 'users', title: '我们的用户是谁？', text: '大多是用 AI 写代码的开发者，也有完全不懂技术的新手。', vis: () => V.table(['用户类型', '特征', '怎么沟通'], [['入门体验型', '问基础概念，怕用不了', '讲流程，推体验规格'], ['AI 编程型', '关注工具和模型效果', '推荐编程模型'], ['高频重度型', '多工具并行，常见 429', '推长期额度 + 并发'], ['成本敏感型', '比价格', '不拼价格，讲稳定']]), faq: ['nochat', 'model'] },
  { ch: '认识业务', icon: 'compass', title: '你的三项日常工作', text: '答疑售后、看数据、推动改进。下面按后台页面逐一介绍。', vis: KB.job.vis, faq: ['job', 'rules'] },
  { ch: '看数据', icon: 'dashboard', route: '#/a/dash', target: '[data-tour=kpi]', title: '仪表盘：经营概览', text: '每天先看这里：成交、订单、新注册、用量。', faq: ['kpi'] },
  { ch: '看数据', icon: 'clock', route: '#/a/dash', target: '.choice.range', title: '切换时间范围', text: '今日、近 7 / 30 / 90 天、上线首两月、全部，一键切换。', faq: ['range'] },
  { ch: '看数据', icon: 'target', route: '#/a/growth', target: '[data-tour=funnel]', title: '运营看板：转化漏斗', text: '看用户在哪一步流失；“首次调用成功”是最核心的指标。', faq: ['kpi', 'loop'] },
  { ch: '看数据', icon: 'pulse', route: '#/a/ops', target: '[data-tour=ops]', title: '运维监控：服务是否正常', text: '用户说“用不了”时，先来这里看渠道和错误率。', faq: ['triage', 'outage', 'escalate'] },
  { ch: '处理用户', icon: 'users', route: '#/a/users', target: '#ut', title: '用户管理', text: '重点关注“已付费 · 未完成首次调用”的用户，主动回访。', faq: ['stuck', 'refund'] },
  { ch: '处理用户', icon: 'layers', route: '#/a/groups', target: '#content .grid.g3', title: '分组管理', text: '分组决定用户能用哪些模型、按什么倍率计费。', faq: ['groups'] },
  { ch: '处理用户', icon: 'route', route: '#/a/channels', target: '#content .card', title: '渠道管理', text: '模型背后的上游线路。“限流中”“已停用”需留意。', faq: ['groups', 'outage'] },
  { ch: '处理用户', icon: 'bag', route: '#/a/products', target: '#content .grid.g3', title: '套餐与订单', text: '商品规格与每笔订单；下单后系统自动发兑换码。', faq: ['biz', 'refund'] },
  { ch: '处理用户', icon: 'ticket', route: '#/a/redeem', target: '#gen', title: '兑换码', text: '可批量生成，用于补发或补偿，并追踪是否已使用。', faq: ['codes'] },
  { ch: '沟通与改进', icon: 'chat', route: '#/a/scripts', target: '#content .grid.g2', title: '标准回复', text: '常见问题的统一口径，点击即可复制。', faq: ['replies', 'rules', 'refund'] },
  { ch: '沟通与改进', icon: 'megaphone', route: '#/a/notice', target: '#content .card', title: '公告', text: '版本更新、模型上新与故障通知都在这里发布。', faq: ['outage'] },
  { ch: '沟通与改进', icon: 'flow', route: '#/a/issues', target: '[data-tour=issues]', title: '问题归类与改进', text: '把重复出现的问题变成产品改进，这是运营最有价值的工作。', faq: ['loop', 'escalate'] },
  { ch: '沟通与改进', icon: 'checkCircle', tone: 'green', title: '每日检查清单', text: '照着做一遍，就能独立运营了。', vis: () => V.steps(['<b>仪表盘</b>：今日是否正常出单', '<b>运维监控</b>：渠道是否有“限流 / 停用”，错误率是否升高', '<b>用户管理</b>：回访“已付费 · 未完成首次调用”的用户', '<b>社群与售后</b>：用“标准回复”统一口径作答', '<b>问题归类</b>：把当天的高频问题记进去']), faq: ['triage', 'replies', 'rules'] },
];

/* ---------- 引导引擎 ---------- */
const BACK = () => Icon('arrow', 13).replace('<svg', '<svg style="transform:scaleX(-1)"');
const Guide = {
  st: JSON.parse(localStorage.getItem('ql_g') || 'null') || {},
  kind: null, i: 0, view: 'step', kbId: null, standalone: false, els: null, _fired: {}, _mode: '',
  save() { localStorage.setItem('ql_g', JSON.stringify(this.st)); },
  steps() { return this.kind === 'admin' ? ADMIN_STEPS : USER_STEPS; },
  isActive() { return !!this.kind; },
  label() { return this.kind === 'admin' ? '运营上手指南' : '用户新手引导'; },
  valid(s) { return !(s.pubOnly && logged()); },
  start(kind, at) {
    this.kind = kind; this.i = at || 0; this.view = 'step'; this.standalone = false; this._fired = {};
    while (this.i < this.steps().length - 1 && !this.valid(this.steps()[this.i])) this.i++;
    this.st.active = kind; this.st['seen_' + kind] = 1; this.st['i_' + kind] = this.i; this.save();
    this.mount(); this.show(true);
  },
  exit() { this.kind = null; this.view = 'step'; this.st.active = null; this.save(); this.unmount(); },
  go(d) {
    const S = this.steps(); let j = this.i + d;
    while (j >= 0 && j < S.length && !this.valid(S[j])) j += d;
    if (j < 0) return;
    if (j >= S.length) { const k = this.kind; this.exit(); toast(`${Icon('checkCircle', 15)} ${k === 'admin' ? '运营上手指南' : '新手引导'}已完成，可随时点击右上角再次打开`); return; }
    this.i = j; this.view = 'step'; this.st['i_' + this.kind] = j; this.save(); this.show(true);
  },
  firstUserStep() { return USER_STEPS.findIndex(s => s.need === 'user'); },
  // 首次访问官网自动开启；新注册用户自动继续；管理员首次登录开启运营指南
  autoStart() {
    const s = Session.get(), admin = !!(s && s.role === '管理员');
    const k = this.st.active;
    if (k && ((k === 'admin' && admin) || (k === 'user' && !admin))) return this.start(k, this.st['i_' + k] || 0);
    if (!s && !this.st.seen_user) return this.start('user', 0);
    if (admin && !this.st.seen_admin) return this.start('admin', 0);
  },
  onRegistered() { const at = this.kind === 'user' ? Math.max(this.i + 1, this.firstUserStep()) : this.firstUserStep(); setTimeout(() => this.start('user', at), 150); },
  cur() { return this.steps()[this.i]; },
  modeFor(s) { return s.need === 'user' && !logged() ? 'needlogin' : s.route && hash() !== s.route ? 'away' : ''; },
  show(nav) {
    if (!this.kind) return;
    const s = this.cur();
    if (nav && s.route && hash() !== s.route && !(s.need === 'user' && !logged())) { $$('.modal-bg').forEach(m => m.remove()); location.hash = s.route; setTimeout(() => this.draw(s, this.modeFor(s)), 180); return; }
    this.draw(s, this.modeFor(s));
  },
  mount() {
    if (this.els) return;
    const hole = document.createElement('div'); hole.className = 'g-hole';
    const pop = document.createElement('div'); pop.className = 'g-pop';
    document.body.append(hole, pop); this.els = { hole, pop };
    this._t = setInterval(() => this.tick(), 350);
    this._re = e => { if (e && e.type === 'resize') this._sc = null; this.place(); };
    window.addEventListener('resize', this._re); document.addEventListener('scroll', this._re, true);
  },
  unmount() { if (!this.els) return; Object.values(this.els).forEach(e => e.remove()); this.els = null; clearInterval(this._t); window.removeEventListener('resize', this._re); document.removeEventListener('scroll', this._re, true); },
  tick() {
    if (!this.els) return;
    if (this.view === 'step' && this.kind && !this._mode) {
      const s = this.cur(), st = this.els.pop.querySelector('.g-status');
      if (s.auto && !this._fired[this.i] && s.auto()) {
        this._fired[this.i] = 1;
        if (st) st.innerHTML = `<span class="good">${Icon('checkCircle', 14)} 完成！正在进入下一步…</span>`;
        const at = this.i; setTimeout(() => { if (this.kind && this.i === at) this.go(1); }, 800);
      } else if (s.done && st && st.dataset.d !== String(!!s.done())) this.draw(s, '');
    }
    this.place();
  },
  draw(s, mode) {
    this.mount(); this._mode = mode || ''; this._sc = null; this.view = 'step';
    const { pop } = this.els, S = this.steps(), vis = S.filter(x => this.valid(x)), total = vis.length, n = vis.indexOf(s) + 1;
    const chs = [...new Set(vis.map(x => x.ch))];
    let body;
    if (mode === 'needlogin') body = `<div class="g-title">${IconTile('user', 'amber', 20)}<div><h4>请先注册或登录</h4><p>这一步在登录后的控制台中进行。完成注册后，引导会自动从这里继续。</p></div></div>`;
    else if (mode === 'away') body = `<div class="g-title">${IconTile('compass', 'amber', 20)}<div><h4>你离开了引导所在的页面</h4><p>当前步骤“${s.title}”在另一个页面。按 → 或点击“回到这一步”继续。</p></div></div>`;
    else {
      const done = s.done ? !!s.done() : null;
      body = `<div class="g-title">${IconTile(s.icon, s.tone || 'teal', 20)}<div><h4>${s.title}</h4><p>${s.text}</p></div></div>
        ${s.vis ? `<div class="g-vis">${s.vis()}</div>` : ''}
        ${s.done ? `<div class="g-status" data-d="${done}">${done ? `<span class="good">${Icon('checkCircle', 14)} 这一步你已完成</span>` : `<span class="muted">${Icon('edit', 14)} 现在就可以动手操作，完成后自动进入下一步；也可以按 → 先往下看</span>`}</div>` : ''}
        ${s.faq ? `<div class="g-faq"><div class="g-faq-h">${Icon('help', 13)} 这一步常见问题<span>点开看图解；不看可直接按 →</span></div>${s.faq.map(id => `<button data-kb="${id}">${KB[id].q}<em>${Icon('arrow', 12)}</em></button>`).join('')}</div>` : ''}`;
    }
    const main = mode === 'needlogin' ? `<button class="btn sm pri" data-g-act="reg">去注册 ${Icon('arrow', 13)}</button>` : mode === 'away' ? `<button class="btn sm pri" data-g-act="back">回到这一步 ${Icon('arrow', 13)}</button>` : `<button class="btn sm pri" data-g-act="next">${n === total ? '完成' : '下一步'} ${Icon('arrow', 13)}</button>`;
    pop.className = 'g-pop' + (this.target(s) && !mode ? '' : ' wide');
    pop.innerHTML = `<div class="g-head"><span class="tag ${this.kind === 'admin' ? 'v' : 'b'}">${Icon(this.kind === 'admin' ? 'dashboard' : 'compass', 12)} ${this.label()}</span><span class="muted">${n} / ${total}</span></div>
      <div class="g-ch">${chs.map((c, k) => `<i class="${c === s.ch ? 'on' : k < chs.indexOf(s.ch) ? 'done' : ''}">${k < chs.indexOf(s.ch) ? Icon('check', 10) + ' ' : ''}${c}</i>`).join('')}</div>
      <div class="g-bar"><i style="width:${n / total * 100}%"></i></div>${body}
      <div class="g-foot"><span class="g-keys"><kbd>←</kbd><kbd>→</kbd> 切换　<kbd>E</kbd> 退出</span><div class="row">${n > 1 ? `<button class="btn sm" data-g-act="prev">${BACK()} 上一步</button>` : ''}<button class="btn sm" data-g-act="exit">退出</button>${main}</div></div>`;
    this.bind(); pop.classList.remove('pulse'); void pop.offsetWidth; pop.classList.add('pulse'); this.place();
  },
  openKB(id, standalone) {
    this.mount(); this.view = 'kb'; this.kbId = id; this.standalone = !!standalone || !this.kind;
    const k = KB[id], { pop } = this.els;
    const step = this.kind && !this.standalone ? this.cur() : null;
    const pool = step ? (step.faq || []) : (KB_USER.includes(id) ? KB_USER : KB_ADMIN);
    const others = pool.filter(x => x !== id).slice(0, step ? 9 : 4);
    pop.className = 'g-pop kb';
    pop.innerHTML = `<div class="g-head"><button class="btn sm" data-g-act="kbback">${BACK()} ${this.standalone ? '关闭' : '返回引导'}</button><span class="tag g">${Icon('book', 12)} 图解问答</span>${step ? `<span class="muted" style="font-size:12px">来自：${step.title}</span>` : '<span></span>'}</div>
      <h3 class="kb-q">${k.q}</h3><div class="kb-vis">${k.vis()}</div>
      ${k.tips ? `<div class="kb-tips">${k.tips.map(t => `<div>${Icon('bulb', 14)}<span>${t}</span></div>`).join('')}</div>` : ''}
      ${k.reply ? `<div class="kb-reply"><div class="row between"><b>${Icon('chat', 14)} 标准回复</b><button class="btn sm" data-copy-r>${Icon('copy', 13)} 复制</button></div><p>${k.reply}</p></div>` : ''}
      ${others.length ? `<div class="g-faq" style="margin-top:12px"><div class="g-faq-h">相关问题</div>${others.map(x => `<button data-kb="${x}">${KB[x].q}<em>${Icon('arrow', 12)}</em></button>`).join('')}</div>` : ''}
      <div class="g-foot"><span class="g-keys">${this.standalone ? '<kbd>←</kbd> / <kbd>Esc</kbd> 关闭' : '<kbd>←</kbd> 返回　<kbd>→</kbd> 跳过，继续下一步　<kbd>E</kbd> 退出'}</span>${this.standalone ? '' : `<button class="btn sm pri" data-g-act="next">继续下一步 ${Icon('arrow', 13)}</button>`}</div>`;
    const c = pop.querySelector('[data-copy-r]'); if (c) c.onclick = () => copy(k.reply);
    this.bind(); pop.scrollTop = 0; pop.classList.remove('pulse'); void pop.offsetWidth; pop.classList.add('pulse'); this.place();
  },
  closeKB() { this.view = 'step'; const sa = this.standalone; this.standalone = false; if (!this.kind) return this.unmount(); if (sa && !this.kind) return; this.draw(this.cur(), this.modeFor(this.cur())); },
  act(a) {
    if (a === 'next') { if (this.view === 'kb') this.view = 'step'; if (this._mode === 'away') return this.show(true); if (this._mode === 'needlogin') return; this.go(1); }
    else if (a === 'prev') this.go(-1);
    else if (a === 'exit') { this.exit(); toast('引导已退出，可随时点击右上角“新手引导”重新打开'); }
    else if (a === 'back') this.show(true);
    else if (a === 'reg') { this.i = USER_STEPS.findIndex(s => s.route === '#/register'); this.show(true); }
    else if (a === 'kbback') this.closeKB();
  },
  bind() {
    const { pop } = this.els;
    $$('[data-g-act]', pop).forEach(b => b.onclick = () => this.act(b.dataset.gAct));
    $$('[data-kb]', pop).forEach(b => b.onclick = () => this.openKB(b.dataset.kb, this.standalone));
  },
  target(s) { if (!s || this.view === 'kb') return null; return typeof s.target === 'function' ? s.target() : s.target; },
  place() {
    if (!this.els) return;
    const { hole, pop } = this.els, s = this.kind ? this.cur() : null;
    const sel = this._mode ? null : this.target(s), t = sel && document.querySelector(sel);
    let r = null;
    if (t && t.offsetParent !== null) {
      if (this._sc !== this.i + sel) { this._sc = this.i + sel; const b = t.getBoundingClientRect(); if (b.top < 70 || b.bottom > innerHeight - 20) t.scrollIntoView({ block: 'center' }); }
      r = t.getBoundingClientRect();
      const al = s.also && document.querySelector(s.also);
      if (al && al.offsetParent !== null) { const q = al.getBoundingClientRect(); const L = Math.min(r.left, q.left), T = Math.min(r.top, q.top); r = { left: L, top: T, width: Math.max(r.right, q.right) - L, height: Math.max(r.bottom, q.bottom) - T }; }
    }
    hole.classList.toggle('none', !r);
    if (!r) Object.assign(hole.style, { left: innerWidth / 2 + 'px', top: innerHeight / 2 + 'px', width: '0px', height: '0px' });
    else { const pd = 6; Object.assign(hole.style, { left: r.left - pd + 'px', top: r.top - pd + 'px', width: r.width + pd * 2 + 'px', height: r.height + pd * 2 + 'px' }); }
    const pw = pop.classList.contains('kb') ? Math.min(760, innerWidth - 40) : pop.classList.contains('wide') ? Math.min(640, innerWidth - 40) : 390;
    pop.style.width = pw + 'px'; pop.style.maxHeight = innerHeight - 24 + 'px';
    const ph = pop.offsetHeight || 260;
    let left, top;
    if (!r) { left = innerWidth / 2 - pw / 2; top = innerHeight / 2 - ph / 2; }
    else {
      left = r.left + r.width + 18; top = r.top;
      if (left + pw > innerWidth - 12) left = r.left - pw - 18;
      if (left < 12) { left = Math.min(Math.max(12, r.left), innerWidth - pw - 12); top = r.top + r.height + 16; if (top + ph > innerHeight - 12) top = r.top - ph - 16; }
    }
    top = Math.min(Math.max(12, top), Math.max(12, innerHeight - ph - 12));
    Object.assign(pop.style, { left: left + 'px', top: top + 'px' });
  },
};

/* ---------- 键盘：← → 切换，E 退出，Esc 关闭问答页 ---------- */
document.addEventListener('keydown', e => {
  if (!Guide.els) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if ((tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) && e.key !== 'Escape') return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (Guide.view === 'kb') {
    if (k === 'ArrowLeft' || k === 'Escape') { e.preventDefault(); Guide.closeKB(); }
    else if (k === 'ArrowRight' && !Guide.standalone) { e.preventDefault(); Guide.act('next'); }
    else if ((k === 'e' || k === 'E') && !Guide.standalone && Guide.kind) { e.preventDefault(); Guide.act('exit'); }
    return;
  }
  if (!Guide.kind) return;
  if (k === 'ArrowRight') { e.preventDefault(); Guide.act(Guide._mode === 'away' ? 'back' : 'next'); }
  else if (k === 'ArrowLeft') { e.preventDefault(); Guide.act('prev'); }
  else if (k === 'e' || k === 'E' || k === 'Escape') { e.preventDefault(); Guide.act('exit'); }
});
window.addEventListener('hashchange', () => setTimeout(() => { if (Guide.kind && Guide.view === 'step') { const s = Guide.cur(); const m = Guide.modeFor(s); if (m !== Guide._mode) Guide.draw(s, m); } }, 200));

/* ---------- 显眼入口：右下角悬浮按钮（所有页面可见） ---------- */
function guideFab() {
  let f = document.querySelector('.g-fab');
  if (!f) { f = document.createElement('div'); f.className = 'g-fab'; document.body.append(f); }
  const s = Session.get(), admin = !!(s && s.role === '管理员' && App.role === 'admin');
  f.innerHTML = `<button>${Icon('compass', 18)}<span>${admin ? '运营上手指南' : '新手引导'}</span></button>`;
  f.firstChild.onclick = () => Guide.start(admin ? 'admin' : 'user', 0);
}
// 图解问答卡片墙（帮助页 / 标准回复页使用）
const kbWall = ids => `<div class="kb-wall">${ids.map(id => `<button data-kbw="${id}">${IconTile(KB[id].icon || 'book', 'teal', 16).replace('itile', 'itile sm')}<span>${KB[id].q}</span>${Icon('arrow', 13)}</button>`).join('')}</div>`;
const bindKbWall = () => $$('[data-kbw]').forEach(b => b.onclick = () => Guide.openKB(b.dataset.kbw, true));
