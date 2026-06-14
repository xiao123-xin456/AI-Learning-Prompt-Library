/**
 * 每周更新模板池
 *
 * 前端根据日期每周自动解锁 10 条，已解锁的永久保留。
 * 模板按 batch 分组，每 batch 10 条，共 6 批 = 60 条 = 6 周用量。
 *
 * 追加新模板时只需在 POOL 数组末尾添加即可，格式与主数据一致。
 */

var WEEKLY_POOL = [

  // ═══════════════════════════════════════════
  //  Batch 1 — 第 1 周上线
  // ═══════════════════════════════════════════

  {
    id:'w1-1',cat:'代码排错',title:'Docker 容器问题排查',
    tags:['docker','容器','docker-compose','日志','容器崩溃','docker排查','容器网络','镜像'],
    scenario:'Docker 容器启动失败、运行异常、网络不通等问题。',
    basic:'我的 Docker 容器出了问题，请帮我排查：\n\n问题描述：【容器无法启动 / 运行后退出 / 网络不通 / ...】\n相关命令：【你执行的 docker 命令】\n错误日志：【粘贴 docker logs 输出】\n\n请给出排查步骤和解决方案。',
    example:'问题：docker-compose up 后容器立即退出\n\nAI：\n1. docker logs <容器名> 查看退出原因\n2. 常见：入口命令错误、端口占用、挂载路径不存在\n3. 加 --entrypoint /bin/sh 进入容器调试',
    variable:'Docker 版本：{...}\n操作系统：{...}\n容器用途：{...}\n问题描述：{...}\n日志输出：【粘贴】\n\n请给出分步排查方案。'
  },
  {
    id:'w1-2',cat:'代码排错',title:'Linux 命令不生效排查',
    tags:['linux','命令','bash','shell','权限','path','环境变量','命令找不到','command not found','nohup'],
    scenario:'Linux 上执行命令报错 command not found、权限不够、找不到文件等。',
    basic:'在 Linux 上执行命令遇到问题，请帮我解决：\n\n执行的命令：【粘贴】\n报错信息：【粘贴】\n操作系统：{Ubuntu / CentOS / ...}\n\n请分析原因并给出解决方案。',
    example:'报错：bash: npm: command not found\n\nAI：Node.js 未安装或未加入 PATH。\n1. which node 检查是否安装\n2. 若用 nvm：source ~/.nvm/nvm.sh\n3. 若手动安装：export PATH=$PATH:/usr/local/node/bin',
    variable:'Linux 发行版：{Ubuntu/CentOS/Arch/...}\nShell：{bash/zsh/...}\n执行的命令：{...}\n报错信息：{...}\n是否用 sudo：{是/否}\n\n请给出解决方案和预防措施。'
  },
  {
    id:'w1-3',cat:'代码排错',title:'SQL 查询报错与优化',
    tags:['sql','数据库','mysql','postgresql','sqlite','查询','报错','慢查询','sql优化','索引'],
    scenario:'SQL 语句报错、查询太慢、结果不对等问题。',
    basic:'以下 SQL 语句有问题，请帮我排查：\n\nSQL 语句：【粘贴】\n数据库：{MySQL / PostgreSQL / SQLite ...}\n问题：{报错 / 结果不对 / 太慢}\n\n报错信息（如有）：【粘贴】',
    example:'SELECT * FROM users WHERE name LIKE "%john%" ORDER BY created_at\n\nAI：1）%john% 无法用索引，改用全文索引  2）缺少 LIMIT  3）SELECT * 浪费带宽',
    variable:'数据库类型及版本：{...}\n表结构：【粘贴 CREATE TABLE】\nSQL 语句：【粘贴】\n数据量：{...}\n问题描述：{...}\n\n请分析问题并给出优化后的 SQL。'
  },
  {
    id:'w1-4',cat:'代码排错',title:'API 接口调试与排错',
    tags:['api','接口','http','请求','404','500','401','cors','跨域','restful','postman','fetch','axios'],
    scenario:'调用 API 接口返回错误、跨域、超时等问题。',
    basic:'我调用一个 API 接口遇到问题，请帮我排查：\n\n请求方式：{GET / POST / PUT / DELETE}\n请求 URL：【粘贴】\n请求参数/Body：【粘贴】\n返回状态码：{...}\n返回内容：【粘贴】\n\n请分析原因并给出解决方案。',
    example:'状态码 403 Forbidden\n\nAI：权限不足。检查：1）API Key 是否正确  2）Token 是否过期  3）请求头 Authorization 格式',
    variable:'请求方式：{...}\nURL：{...}\nHeaders：{...}\nBody：{...}\n状态码：{...}\n返回内容：{...}\n使用的工具：{Postman / curl / fetch / axios}\n\n请分析问题根因并给出修复方案。'
  },
  {
    id:'w1-5',cat:'代码排错',title:'内存泄漏排查',
    tags:['内存泄漏','memory leak','oom','内存','性能','node','python','java','heap','gc','垃圾回收'],
    scenario:'程序运行一段时间后内存持续增长，最终 OOM 崩溃。',
    basic:'我的程序疑似内存泄漏，请帮我排查：\n\n编程语言：{...}\n框架：{...}\n症状：{内存持续增长 / 运行X小时后 OOM / ...}\n代码片段：【粘贴可疑代码】\n\n请分析可能的泄漏原因和排查方法。',
    example:'Node.js 程序运行 2 小时后内存占满\n\nAI：常见原因：1）事件监听器未移除  2）闭包持有大对象  3）全局缓存无限增长。用 --inspect + Chrome DevTools 定位。',
    variable:'语言：{...}\n运行环境：{...}\n内存增长曲线：{线性增长 / 阶梯增长 / ...}\n代码片段：【粘贴】\n已尝试的方法：{...}\n\n请给出排查步骤和修复建议。'
  },
  {
    id:'w1-6',cat:'代码排错',title:'网络连接问题排查',
    tags:['网络','连接','timeout','超时','dns','ping','curl','网络不通','代理','proxy','vpn','防火墙','iptables'],
    scenario:'网络请求超时、DNS 解析失败、连接被拒绝等网络问题。',
    basic:'我遇到网络连接问题，请帮我排查：\n\n问题描述：{...}\n目标地址：{...}\n错误信息：【粘贴】\n操作系统：{...}\n网络环境：{公司内网 / 家庭网络 / 云服务器}\n\n请给出排查步骤。',
    example:'curl: (7) Failed to connect to api.example.com port 443\n\nAI：1）ping 测试连通性  2）nslookup 检查 DNS  3）telnet 测试端口  4）检查代理/防火墙设置',
    variable:'问题描述：{...}\n目标地址：{...}\n错误信息：{...}\n操作系统：{...}\n网络环境：{...}\n是否使用代理：{...}\n\n请按网络分层逐层排查。'
  },
  {
    id:'w1-7',cat:'源码解读',title:'异步代码执行流程解读',
    tags:['异步','async','await','promise','callback','事件循环','event loop','协程','多线程','并发'],
    scenario:'看不懂异步代码的执行顺序，不知道回调/协程怎么流转。',
    basic:'以下异步代码我看不懂执行顺序，请帮我理清：\n\n编程语言：{Python / JavaScript / ...}\n代码：\n【粘贴代码】\n\n请：1）标注执行顺序（用数字）  2）说明每步在哪个线程/事件循环  3）画出调用时序',
    example:'JS: async function a(){ await b(); c(); }\n\nAI：1. a() 同步执行到 await  2. b() 返回 Promise，a 暂停  3. 主线程继续其他任务  4. b 完成后 c() 入微任务队列  5. 主线程空闲时执行 c()',
    variable:'语言：{...}\n异步模型：{Promise/async-await/协程/回调}\n代码：【粘贴】\n我不理解的地方：{...}\n\n请用时序图（文字）解释执行流程。'
  },
  {
    id:'w1-8',cat:'源码解读',title:'代码重构建议',
    tags:['重构','refactor','代码质量','代码异味','code smell','clean code','优化代码','改代码','代码规范'],
    scenario:'代码能跑但很乱，想知道怎么重构得更清晰。',
    basic:'以下代码需要重构，请帮我分析并给出重构方案：\n\n代码：\n【粘贴代码】\n\n请分析：1）代码异味（哪里不好）  2）重构策略  3）重构后的代码',
    example:'一个 200 行的函数做了 5 件事\n\nAI：1）违反单一职责  2）拆分为 5 个子函数  3）提取公共参数为配置  4）加类型注解',
    variable:'语言：{...}\n代码功能：{...}\n代码：【粘贴】\n重构目标：{可读性 / 可测试性 / 性能 / ...}\n团队规范：{如有}\n\n请给出重构方案，保持功能不变。'
  },
  {
    id:'w1-9',cat:'知识点讲解',title:'设计模式通俗讲解',
    tags:['设计模式','工厂','单例','观察者','策略','装饰器','代理','适配器','设计','gof','23种模式'],
    scenario:'想学设计模式但书上太抽象，想要通俗解释。',
    basic:'请用通俗语言解释以下设计模式，让我能直觉理解：\n\n设计模式：【填入】\n\n要求：\n1）一句话说清这个模式在干什么\n2）用生活类比解释\n3）Python/JavaScript 代码示例\n4）适用场景和常见误用',
    example:'观察者模式\n\nAI：1）一个对象变了，通知所有关注者  2）像微信群发消息，群里所有人都收到  3）代码：EventEmitter / addEventListener  4）适用：事件系统、消息推送',
    variable:'设计模式：{...}\n编程语言：{...}\n我的水平：{...}\n我想解决的问题：{...}\n\n请结合实际项目场景讲解。'
  },
  {
    id:'w1-10',cat:'知识点讲解',title:'数据库基础概念讲解',
    tags:['数据库','sql','mysql','postgresql','mongodb','redis','索引','事务','范式','orm','nosql','关系型'],
    scenario:'数据库概念看不懂，索引、事务、范式等搞不清。',
    basic:'请用通俗语言解释以下数据库概念：\n\n概念：【填入，如：索引 / 事务 / 范式 / ACID / ...】\n\n要求：\n1）一句话定义\n2）生活类比\n3）SQL 示例\n4）常见误区\n5）面试怎么问',
    example:'数据库索引\n\nAI：1）像书的目录，快速定位数据  2）类比字典的拼音索引  3）CREATE INDEX idx_name ON users(name)  4）误区：索引不是越多越好，写入会变慢',
    variable:'数据库类型：{MySQL/PostgreSQL/MongoDB/...}\n概念：{...}\n我的水平：{...}\n使用场景：{...}\n\n请用通俗语言 + 代码示例讲解。'
  },

  // ═══════════════════════════════════════════
  //  Batch 2 — 第 2 周上线
  // ═══════════════════════════════════════════

  {
    id:'w2-1',cat:'代码排错',title:'前端样式/布局问题调试',
    tags:['css','前端','布局','样式','flex','grid','响应式','居中','css调试','样式不生效','overflow','z-index'],
    scenario:'CSS 布局不对、元素不显示、居中失败等前端样式问题。',
    basic:'以下 CSS 布局有问题，请帮我解决：\n\n期望效果：【描述或截图】\n实际效果：【描述】\nHTML 结构：【粘贴】\nCSS 样式：【粘贴】\n\n请分析原因并给出修复代码。',
    example:'div 里的文字无法垂直居中\n\nAI：flexbox 解法：display:flex; align-items:center; justify-content:center;',
    variable:'浏览器：{Chrome/Firefox/Safari}\n屏幕尺寸：{...}\nHTML：【粘贴】\nCSS：【粘贴】\n期望效果：{...}\n\n请给出兼容性好的 CSS 解法。'
  },
  {
    id:'w2-2',cat:'代码排错',title:'正则表达式调试',
    tags:['正则','regex','正则调试','匹配','不匹配','正则测试','正则错误','re','pattern'],
    scenario:'正则表达式匹配不到或匹配太多，需要调试。',
    basic:'以下正则表达式有问题，请帮我调试：\n\n正则表达式：【粘贴】\n编程语言：{...}\n期望匹配：【给出应该匹配的示例】\n实际结果：{匹配不到 / 匹配太多 / 报错}\n\n请分析问题并给出修正版。',
    example:'正则：\\d{3}-\\d{8}  匹配不到 010-12345678\n\nAI：原正则只匹配连续数字。\\d{8} 可能被前面的 - 干扰。改用 ^(\\d{3})-(\\d{8})$ 并测试。',
    variable:'正则：【粘贴】\n语言：{...}\n测试字符串：{...}\n期望结果：{...}\n实际结果：{...}\n\n请给出修正版正则 + 测试用例。'
  },
  {
    id:'w2-3',cat:'代码排错',title:'TypeScript 类型错误修复',
    tags:['typescript','ts','类型','类型错误','type','interface','泛型','类型体操','ts报错','any'],
    scenario:'TypeScript 编译报错，类型不匹配、泛型不会写等。',
    basic:'TypeScript 报了以下类型错误，请帮我修复：\n\n错误信息：【粘贴】\n相关代码：【粘贴】\n\n请分析原因并给出修复方案。',
    example:'Type \'string\' is not assignable to type \'number\'\n\nAI：变量声明时类型不对。检查赋值来源，或用类型断言 as number，或修正声明类型。',
    variable:'TypeScript 版本：{...}\n错误信息：【粘贴】\n代码：【粘贴】\n期望行为：{...}\n\n请给出类型安全的修复方案，避免使用 any。'
  },
  {
    id:'w2-4',cat:'源码解读',title:'React/Vue 组件源码解读',
    tags:['react','vue','组件','源码','hooks','composition api','生命周期','虚拟dom','jsx','template'],
    scenario:'看不懂 React/Vue 组件的实现逻辑。',
    basic:'请帮我解读以下 React/Vue 组件的源码：\n\n框架：{React / Vue}\n代码：\n【粘贴组件代码】\n\n请解释：1）组件做了什么  2）数据流怎么走  3）生命周期/钩子执行顺序  4）有无可优化的地方',
    example:'一个 useEffect 依赖了 state 但没写在 deps 里\n\nAI：这是常见 Bug。useEffect 不会自动追踪闭包外的变量。必须把依赖加入数组，否则拿到的是旧值。',
    variable:'框架及版本：{React 18 / Vue 3 / ...}\n代码：【粘贴】\n我不理解的部分：{...}\n\n请逐行解释并指出潜在问题。'
  },
  {
    id:'w2-5',cat:'源码解读',title:'REST API 代码逻辑梳理',
    tags:['api','rest','接口','路由','controller','middleware','express','fastapi','flask','django','spring'],
    scenario:'看不懂一个 API 接口的完整处理流程。',
    basic:'以下是一个 API 接口的代码，请帮我梳理完整处理流程：\n\n框架：{Express / FastAPI / Flask / ...}\n代码：\n【粘贴路由+控制器代码】\n\n请梳理：1）请求从进入到返回的完整链路  2）中间件执行顺序  3）数据怎么流转',
    example:'一个 Express 中间件链\n\nAI：请求 -> logger -> auth -> validate -> controller -> response。每个中间件调 next() 传给下一个。',
    variable:'框架：{...}\n代码：【粘贴】\n我想了解的部分：{路由匹配 / 中间件 / 数据验证 / ...}\n\n请画出请求处理流程图（文字描述）。'
  },
  {
    id:'w2-6',cat:'知识点讲解',title:'Git 进阶用法讲解',
    tags:['git','rebase','cherry-pick','stash','bisect','worktree','reflog','git进阶','分支管理','git技巧'],
    scenario:'想学 Git 进阶操作，rebase、cherry-pick、stash 等。',
    basic:'请讲解以下 Git 操作的用法：\n\n操作：【填入，如 rebase / cherry-pick / stash / bisect / ...】\n\n要求：\n1）这个操作是干什么的\n2）和类似操作的区别（如 rebase vs merge）\n3）常用命令\n4）使用场景\n5）注意事项和避坑',
    example:'git rebase\n\nAI：1）把分支的提交"搬"到目标分支最新位置  2）vs merge：rebase 保持线性历史，merge 保留分支  3）git rebase -i 交互式变基  4）避坑：不要 rebase 已推送的公共分支',
    variable:'操作：{...}\n当前分支情况：{...}\n我想达到的效果：{...}\n\n请给出命令示例和图示说明。'
  },
  {
    id:'w2-7',cat:'知识点讲解',title:'Linux 常用命令精讲',
    tags:['linux','命令','bash','shell','grep','awk','sed','find','chmod','chown','ps','top','系统管理'],
    scenario:'想系统学习 Linux 常用命令。',
    basic:'请精讲以下 Linux 命令：\n\n命令：【填入】\n\n要求：\n1）一句话说清用途\n2）最常用的 5 个参数\n3）3 个实际使用场景\n4）常见坑和注意事项\n5）配合其他命令的组合用法',
    example:'grep 命令\n\nAI：1）文本搜索  2）-r 递归 -n 显示行号 -i 忽略大小写 -v 反向 -c 计数  3）场景：搜日志、找配置、过滤输出  4）坑：正则需要 -E 或 egrep',
    variable:'命令：{...}\n使用场景：{...}\n我的水平：{...}\n\n请给出实用示例和组合用法。'
  },
  {
    id:'w2-8',cat:'知识点讲解',title:'网络协议通俗讲解',
    tags:['网络','tcp','udp','http','https','dns','websocket','协议','网络协议','三次握手','四次挥手','osi'],
    scenario:'网络协议抽象难懂，想要通俗解释。',
    basic:'请用通俗语言解释以下网络协议：\n\n协议：【填入】\n\n要求：\n1）一句话说清这个协议干什么\n2）生活类比\n3）工作流程（分步）\n4）关键字段/概念\n5）和相关协议的区别',
    example:'TCP 三次握手\n\nAI：1）建立可靠连接  2）像打电话：你拨号 -> 对方接听 -> 你说"喂"确认通了  3）SYN -> SYN-ACK -> ACK  4）vs UDP：TCP 可靠但慢，UDP 快但不保证送达',
    variable:'协议：{...}\n我想了解的方面：{握手过程 / 报文结构 / 应用场景 / ...}\n我的基础：{...}\n\n请用通俗语言 + 图示讲解。'
  },
  {
    id:'w2-9',cat:'项目构思',title:'全栈项目技术栈推荐',
    tags:['全栈','技术栈','前后端','框架','react','vue','nextjs','nuxt','express','fastapi','spring','选型'],
    scenario:'想做全栈项目，不知道前后端分别用什么技术栈。',
    basic:'我想做一个全栈项目，请推荐技术栈：\n\n项目描述：【一句话说明】\n我会的技术：【列出】\n团队规模：{1人 / 小团队}\n部署环境：{云服务器 / Vercel / ...}\n\n请推荐前后端技术栈并说明理由。',
    example:'个人博客系统，会 Python 和基本 JS\n\nAI：前端 Next.js（SSR 利于 SEO）+ 后端 FastAPI（Python 你熟）+ SQLite（轻量）+ Vercel 部署',
    variable:'项目：{...}\n我会的技术：{...}\n团队：{...}\n预算：{免费 / 有预算}\n上线要求：{...}\n\n请给出 2 种方案对比 + 推荐。'
  },
  {
    id:'w2-10',cat:'项目构思',title:'自动化脚本项目创意',
    tags:['自动化','脚本','爬虫','定时任务','批处理','automation','脚本项目','效率工具','自动'],
    scenario:'想做自动化脚本提升效率，但不知道做什么。',
    basic:'我想做一些自动化脚本提升效率，请推荐：\n\n我的工作/学习场景：【描述日常重复性工作】\n会的语言：{Python / Shell / JavaScript ...}\n希望自动化的目标：{...}\n\n请推荐 5 个自动化脚本创意。',
    example:'每天手动从网站下载数据整理成 Excel\n\nAI：1）Python 爬虫 + pandas 自动抓取整理  2）定时任务每天自动运行  3）异常时发邮件通知',
    variable:'日常重复工作：{...}\n会的语言：{...}\n数据来源：{网页 / API / 文件 / 数据库}\n输出格式：{Excel / 邮件 / 通知 / ...}\n\n请推荐可落地的自动化方案。'
  },

  // ═══════════════════════════════════════════
  //  Batch 3 — 第 3 周上线
  // ═══════════════════════════════════════════

  {
    id:'w3-1',cat:'代码排错',title:'Python 包管理与虚拟环境',
    tags:['python','pip','conda','venv','virtualenv','包管理','依赖','requirements','pyproject','poetry'],
    scenario:'Python 包安装失败、版本冲突、虚拟环境不会用。',
    basic:'我在 Python 包管理上遇到问题：\n\n问题描述：{...}\nPython 版本：{...}\n使用的工具：{pip / conda / poetry}\n报错信息：【粘贴】\n\n请分析原因并给出解决方案。',
    example:'pip install 报版本冲突\n\nAI：1）pip install --upgrade 包名  2）用 pipdeptree 查看依赖树  3）创建新 venv 隔离环境  4）用 requirements.txt 锁定版本',
    variable:'Python 版本：{...}\n包管理工具：{...}\n虚拟环境：{有/无}\n问题描述：{...}\n报错：【粘贴】\n\n请给出解决方案和最佳实践。'
  },
  {
    id:'w3-2',cat:'代码排错',title:'浏览器控制台报错分析',
    tags:['前端','console','浏览器','报错','javascript','chrome','devtools','控制台','报错分析','f12'],
    scenario:'浏览器控制台报错看不懂。',
    basic:'浏览器控制台报了以下错误，请帮我分析：\n\n错误信息：【粘贴控制台完整报错】\n浏览器：{Chrome / Firefox / ...}\n相关代码：【粘贴】\n触发操作：【描述做了什么操作后报错】\n\n请分析原因并给出修复方案。',
    example:'Uncaught TypeError: Cannot read property \'map\' of undefined\n\nAI：数据还没加载就渲染了。用可选链 obj?.map() 或加 loading 判断。',
    variable:'浏览器：{...}\n错误信息：【粘贴】\n代码：【粘贴】\n触发时机：{页面加载 / 点击按钮 / ...}\n\n请给出修复代码和预防措施。'
  },
  {
    id:'w3-3',cat:'源码解读',title:'算法实现源码逐行解读',
    tags:['算法','源码','实现','排序','查找','动态规划','图算法','bfs','dfs','算法实现','算法代码'],
    scenario:'想看懂某个算法的具体代码实现。',
    basic:'请逐行解读以下算法的实现代码：\n\n算法名称：{...}\n编程语言：{...}\n代码：\n【粘贴代码】\n\n请：1）逐行注释  2）画出执行过程  3）分析时间/空间复杂度  4）指出关键技巧',
    example:'快速排序 partition 函数\n\nAI：选 pivot -> 双指针从两端扫描 -> 小的放左边大的放右边 -> pivot 放中间 -> 返回 pivot 位置',
    variable:'算法：{...}\n语言：{...}\n代码：【粘贴】\n我不理解的部分：{...}\n\n请结合图示逐步推导。'
  },
  {
    id:'w3-4',cat:'源码解读',title:'正则表达式性能分析',
    tags:['正则','性能','正则性能','回溯','灾难性回溯','regex','正则优化','re dos'],
    scenario:'正则表达式匹配很慢，怀疑有性能问题。',
    basic:'以下正则表达式性能有问题，请帮我分析：\n\n正则表达式：【粘贴】\n测试数据规模：{...}\n当前耗时：{...}\n编程语言：{...}\n\n请分析：1）性能瓶颈  2）是否有灾难性回溯  3）优化后的正则',
    example:'(a+)+b 匹配 aaaaaaaaaac 时卡死\n\nAI：灾难性回溯！嵌套量词导致指数级尝试。改用 a+b 或原子组 (?>a+)+b。',
    variable:'正则：【粘贴】\n语言：{...}\n测试字符串：{...}\n耗时：{...}\n\n请分析回溯路径并给出优化版。'
  },
  {
    id:'w3-5',cat:'知识点讲解',title:'API 设计原则讲解',
    tags:['api','rest','restful','api设计','接口设计','http','状态码','版本控制','api规范','graphql'],
    scenario:'想学怎么设计好的 API 接口。',
    basic:'请讲解 API 设计的核心原则：\n\n我想设计的 API 类型：{REST / GraphQL / gRPC}\n应用场景：{...}\n\n请讲解：1）设计原则  2）URL 命名规范  3）状态码使用  4）版本管理  5）认证方案',
    example:'RESTful API 设计\n\nAI：资源导向 + HTTP 动词 + 状态码。/users GET 列表，/users/123 GET 单个，POST 创建，PUT 更新，DELETE 删除。',
    variable:'API 类型：{...}\n应用场景：{...}\n技术栈：{...}\n是否需要版本控制：{...}\n\n请给出设计规范和示例。'
  },
  {
    id:'w3-6',cat:'知识点讲解',title:'缓存策略讲解',
    tags:['缓存','cache','redis','memcached','浏览器缓存','cdn','缓存策略','缓存穿透','缓存雪崩','缓存击穿'],
    scenario:'不了解缓存的概念和使用策略。',
    basic:'请讲解缓存相关知识：\n\n我想了解的方面：{基础概念 / Redis 使用 / 缓存策略 / 缓存问题}\n\n请讲解：1）什么是缓存  2）常见缓存策略  3）缓存穿透/雪崩/击穿  4）实际使用示例',
    example:'缓存穿透\n\nAI：请求的数据 DB 里也没有，每次都打到 DB。解法：1）布隆过滤器  2）缓存空值',
    variable:'想了解的方面：{...}\n使用场景：{...}\n技术栈：{...}\n\n请结合实际场景讲解。'
  },
  {
    id:'w3-7',cat:'知识点讲解',title:'CI/CD 流水线搭建讲解',
    tags:['ci','cd','ci/cd','github actions','jenkins','gitlab ci','部署','自动化部署','流水线','pipeline','devops'],
    scenario:'想了解 CI/CD 的概念和搭建方法。',
    basic:'请讲解 CI/CD 流水线的搭建：\n\n我的项目：{...}\n代码托管：{GitHub / GitLab / ...}\n部署目标：{云服务器 / Vercel / Docker / ...}\n\n请讲解：1）CI/CD 概念  2）搭建步骤  3）配置文件示例  4）常见问题',
    example:'GitHub Actions 自动部署到服务器\n\nAI：on push main -> npm test -> npm build -> scp 到服务器 -> 重启服务',
    variable:'项目类型：{...}\n代码托管：{...}\n部署目标：{...}\n技术栈：{...}\n\n请给出完整的配置文件和步骤。'
  },
  {
    id:'w3-8',cat:'项目构思',title:'CLI 命令行工具开发',
    tags:['cli','命令行','工具','argparse','click','commander','终端','命令行工具','shell','工具开发'],
    scenario:'想开发一个 CLI 命令行工具。',
    basic:'我想开发一个 CLI 工具，请帮我设计：\n\n工具功能：【一句话描述】\n编程语言：{Python / Node / Go}\n\n请给出：1）功能设计  2）命令结构  3）技术选型  4）实现代码骨架',
    example:'文件批量重命名工具\n\nAI：Python + argparse。命令：rename --pattern "*.jpeg" --replace "jpg" --dry-run',
    variable:'工具功能：{...}\n语言：{...}\n目标用户：{...}\n核心命令：{...}\n\n请给出完整设计方案和代码骨架。'
  },
  {
    id:'w3-9',cat:'项目构思',title:'Chrome 浏览器扩展开发',
    tags:['chrome','extension','浏览器插件','扩展','chrome extension','manifest','content script','popup'],
    scenario:'想开发一个 Chrome 浏览器扩展。',
    basic:'我想开发一个 Chrome 扩展，请帮我设计：\n\n扩展功能：【描述】\n\n请给出：1）manifest.json 配置  2）核心文件结构  3）实现代码骨架  4）调试和发布流程',
    example:'网页高亮标注工具\n\nAI：content script 注入页面 + popup 控制面板 + background 处理存储。manifest V3。',
    variable:'扩展功能：{...}\n目标网站：{所有网站 / 特定网站}\n需要的权限：{...}\n\n请给出完整项目结构和代码。'
  },
  {
    id:'w3-10',cat:'论文翻译解读',title:'论文 Related Work 段落解读',
    tags:['related work','相关工作','文献综述','论文','研究背景','前人工作','研究脉络'],
    scenario:'论文的 Related Work 部分看不懂，理不清研究脉络。',
    basic:'以下是论文的 Related Work 段落，请帮我梳理：\n\n原文：【粘贴】\n\n请：1）列出提到的各个研究方向  2）每个方向的代表工作  3）本文与它们的区别  4）画出研究脉络图',
    example:'某 NLP 论文的 Related Work\n\nAI：3 个方向：1）预训练语言模型（BERT/GPT）2）提示学习（GPT-3/PET）3）少样本学习（SetFit）。本文结合了 2 和 3。',
    variable:'论文领域：{...}\n原文：【粘贴】\n我想了解的重点：{...}\n\n请梳理研究脉络，标注本文的定位。'
  },

  // ═══════════════════════════════════════════
  //  Batch 4 — 第 4 周上线
  // ═══════════════════════════════════════════

  {
    id:'w4-1',cat:'代码排错',title:'JWT/Session 认证问题排查',
    tags:['jwt','session','认证','登录','token','401','403','cookie','auth','权限','鉴权'],
    scenario:'登录认证相关问题：token 失效、跨域 cookie 丢失、权限不足等。',
    basic:'我在做用户认证时遇到问题：\n\n认证方式：{JWT / Session / OAuth}\n问题描述：{...}\n相关代码：【粘贴】\n报错信息：【粘贴】\n\n请分析原因并给出解决方案。',
    example:'JWT token 过期后前端没自动刷新\n\nAI：在 axios interceptor 里捕获 401，用 refresh token 换新 token，然后重试原请求。',
    variable:'认证方式：{...}\n框架：{...}\n问题描述：{...}\n代码：【粘贴】\n\n请给出完整的认证流程修复方案。'
  },
  {
    id:'w4-2',cat:'代码排错',title:'Webpack/Vite 构建报错',
    tags:['webpack','vite','构建','打包','报错','build','loader','plugin','bundle','esbuild','rollup'],
    scenario:'前端构建工具打包报错。',
    basic:'构建工具报了以下错误：\n\n构建工具：{Webpack / Vite / Rollup / ...}\n错误信息：【粘贴】\n配置文件：【粘贴 webpack.config.js 或 vite.config.js】\n\n请分析原因并给出修复方案。',
    example:'Module not found: Can\'t resolve \'xxx\'\n\nAI：1）检查 import 路径是否正确  2）检查是否 npm install  3）检查 resolve.alias 配置',
    variable:'构建工具及版本：{...}\n错误信息：【粘贴】\n配置文件：【粘贴】\npackage.json 依赖：{...}\n\n请给出修复方案。'
  },
  {
    id:'w4-3',cat:'源码解读',title:'ORM 查询逻辑解读',
    tags:['orm','sqlalchemy','django orm','prisma','typeorm','sequelize','数据库','查询','orm查询'],
    scenario:'看不懂 ORM 框架生成的查询逻辑。',
    basic:'以下 ORM 查询我看不懂，请帮我解读：\n\nORM 框架：{SQLAlchemy / Django ORM / Prisma / ...}\n代码：\n【粘贴 ORM 查询代码】\n\n请：1）解释查询逻辑  2）生成对应的 SQL  3）指出可能的性能问题  4）给出优化建议',
    example:'Django: User.objects.filter(orders__status="paid").distinct()\n\nAI：LEFT JOIN orders 表，筛选已支付订单的用户，DISTINCT 去重。可能 N+1 问题，加 select_related。',
    variable:'ORM 框架：{...}\n代码：【粘贴】\n数据量：{...}\n\n请生成 SQL 并分析性能。'
  },
  {
    id:'w4-4',cat:'知识点讲解',title:'消息队列概念讲解',
    tags:['消息队列','mq','rabbitmq','kafka','redis','队列','异步','解耦','削峰','消息','message queue'],
    scenario:'不了解消息队列的概念和使用场景。',
    basic:'请讲解消息队列相关知识：\n\n我想了解的方面：{基础概念 / 具体产品对比 / 使用场景 / ...}\n\n请讲解：1）什么是消息队列  2）解决什么问题  3）主流产品对比  4）代码示例',
    example:'为什么用消息队列\n\nAI：三大作用：1）异步处理（下单后发邮件不用等）2）系统解耦（订单和库存分离）3）削峰填谷（秒杀场景）',
    variable:'想了解的方面：{...}\n使用场景：{...}\n技术栈：{...}\n\n请结合实际场景讲解。'
  },
  {
    id:'w4-5',cat:'知识点讲解',title:'Docker 容器化入门讲解',
    tags:['docker','容器','镜像','dockerfile','docker-compose','容器化','部署','k8s','kubernetes'],
    scenario:'想学 Docker 但不知从哪开始。',
    basic:'请系统讲解 Docker 入门知识：\n\n我的水平：{完全不懂 / 了解概念 / 用过一点}\n\n请讲解：1）Docker 是什么（通俗类比）  2）核心概念  3）常用命令  4）Dockerfile 编写  5）docker-compose',
    example:'Docker 是什么\n\nAI：像一个标准化的集装箱。你的代码 + 依赖 + 环境打包在一起，到哪台机器都能跑。',
    variable:'我的水平：{...}\n使用场景：{开发环境 / 部署上线 / ...}\n项目类型：{...}\n\n请从零开始讲解，配合实操命令。'
  },
  {
    id:'w4-6',cat:'知识点讲解',title:'前端状态管理方案讲解',
    tags:['状态管理','redux','zustand','pinia','vuex','mobx','context','前端','状态','state management'],
    scenario:'前端状态管理方案太多，不知道选哪个。',
    basic:'请对比前端状态管理方案：\n\n框架：{React / Vue}\n项目规模：{小型 / 中型 / 大型}\n\n请对比：1）各方案的优缺点  2）适用场景  3）代码示例  4）推荐选择',
    example:'React 项目用 Redux 还是 Zustand\n\nAI：小项目用 Zustand（简单），大项目用 Redux Toolkit（生态好）。Zustand 代码量少 80%。',
    variable:'框架：{...}\n项目规模：{...}\n团队水平：{...}\n\n请给出对比表格和推荐。'
  },
  {
    id:'w4-7',cat:'项目构思',title:'数据可视化项目创意',
    tags:['数据可视化','echarts','d3','图表','dashboard','数据大屏','可视化','canvas','svg','antv'],
    scenario:'想做数据可视化项目练手。',
    basic:'我想做一个数据可视化项目，请帮我设计：\n\n数据来源：{公开数据集 / API / 爬虫 / ...}\n展示形式：{图表 / 数据大屏 / 交互式分析}\n技术栈偏好：{...}\n\n请推荐项目方案和技术实现。',
    example:'GitHub 热门项目趋势可视化\n\nAI：GitHub API 获取数据 + ECharts 渲染图表 + React 前端。展示 star 增长曲线、语言分布、贡献者网络。',
    variable:'数据来源：{...}\n展示形式：{...}\n技术栈：{...}\n时间限制：{...}\n\n请给出项目方案和实现步骤。'
  },
  {
    id:'w4-8',cat:'项目构思',title:'微信小程序项目创意',
    tags:['小程序','微信小程序','miniprogram','wxml','wxss','小程序开发','uniapp','taro'],
    scenario:'想开发一个微信小程序。',
    basic:'我想开发一个微信小程序，请帮我设计：\n\n小程序功能：【描述】\n\n请给出：1）功能设计  2）页面结构  3）技术选型（原生/Taro/UniApp）  4）后端方案  5）实现步骤',
    example:'记账小程序\n\nAI：原生开发。页面：首页账单列表 + 记账页 + 统计图表 + 设置。云开发做后端，免服务器。',
    variable:'小程序功能：{...}\n目标用户：{...}\n技术选型偏好：{...}\n是否需要后端：{...}\n\n请给出完整设计方案。'
  },
  {
    id:'w4-9',cat:'论文翻译解读',title:'论文公式推导解读',
    tags:['公式','数学','推导','论文公式','数学公式','loss','梯度','导数','矩阵','概率','统计'],
    scenario:'论文中的数学公式看不懂，需要逐步推导。',
    basic:'以下论文公式我看不懂，请帮我逐步推导：\n\n公式：【粘贴 LaTeX 或截图描述】\n所在论文：{...}\n上下文：【这个公式用在什么地方】\n\n请：1）解释每个符号的含义  2）逐步推导  3）给出直觉理解  4）数值示例',
    example:'交叉熵损失 L = -Σ y_i log(p_i)\n\nAI：y 是真实标签（one-hot），p 是预测概率。当真实类别概率越低，损失越大。直觉：惩罚"自信地答错"。',
    variable:'公式：【粘贴】\n论文领域：{...}\n上下文：{...}\n我的数学水平：{...}\n\n请从直觉出发逐步推导。'
  },
  {
    id:'w4-10',cat:'论文翻译解读',title:'论文实验设计解读',
    tags:['实验','实验设计','baseline','消融实验','ablation','数据集','评估指标','实验部分','实验方法'],
    scenario:'看不懂论文实验部分的设计思路。',
    basic:'以下论文的实验设计我看不懂，请帮我解读：\n\n论文标题：{...}\n实验部分：【粘贴】\n\n请：1）实验目的是什么  2）用了哪些数据集  3）baseline 有哪些  4）评估指标含义  5）实验结论',
    example:'消融实验（Ablation Study）\n\nAI：逐个去掉模型组件，看性能下降多少，验证每个组件都有贡献。像做实验时逐个改变变量。',
    variable:'论文：{...}\n实验部分：【粘贴】\n我不理解的地方：{...}\n\n请解读实验设计思路和结论。'
  },

  // ═══════════════════════════════════════════
  //  Batch 5 — 第 5 周上线
  // ═══════════════════════════════════════════

  {
    id:'w5-1',cat:'代码排错',title:'移动端 H5 兼容性问题',
    tags:['移动端','h5','兼容','ios','android','微信','safari','webkit','移动端适配','1px','安全区'],
    scenario:'H5 页面在手机上显示异常、兼容性问题。',
    basic:'我的 H5 页面在移动端有兼容性问题：\n\n问题描述：{...}\n测试设备：{iPhone / Android / 微信内嵌}\n相关代码：【粘贴 CSS 或 HTML】\n\n请分析原因并给出兼容性解决方案。',
    example:'iOS Safari 上 position:fixed + 输入框，弹出键盘时页面错乱\n\n AI：iOS 的 fixed 在键盘弹出时变 absolute。用 visualViewport API 监听，或改用 absolute + scrollTop。',
    variable:'问题：{...}\n设备/浏览器：{...}\n代码：【粘贴】\n\n请给出兼容性方案。'
  },
  {
    id:'w5-2',cat:'代码排错',title:'部署上线问题排查',
    tags:['部署','上线','nginx','apache','pm2','supervisor','服务器','域名','ssl','https','部署失败'],
    scenario:'本地能跑但部署到服务器就出问题。',
    basic:'我的项目本地运行正常，部署到服务器后出问题：\n\n项目类型：{...}\n部署方式：{Nginx / Docker / PM2 / ...}\n服务器：{云服务器 / Vercel / ...}\n问题描述：{...}\n报错日志：【粘贴】\n\n请分析原因并给出解决方案。',
    example:'Nginx 反向代理 Node.js 接口 502\n\nAI：1）检查 Node 进程是否运行  2）检查端口是否一致  3）检查 Nginx error.log  4）pm2 list 看进程状态',
    variable:'项目：{...}\n部署方式：{...}\n服务器：{...}\n问题：{...}\n日志：【粘贴】\n\n请给出排查步骤。'
  },
  {
    id:'w5-3',cat:'源码解读',title:'微服务架构代码解读',
    tags:['微服务','microservice','服务发现','api gateway','熔断','限流','分布式','rpc','grpc','feign'],
    scenario:'看不懂微服务架构的代码组织和调用关系。',
    basic:'以下是一个微服务项目的代码，请帮我梳理架构：\n\n项目结构：【粘贴目录树】\n技术栈：{Spring Cloud / Go Micro / ...}\n\n请梳理：1）有哪些服务  2）服务间怎么调用  3）配置中心/注册中心在哪  4）请求链路',
    example:'Spring Cloud 微服务\n\nAI：Eureka 注册中心 -> Gateway 网关 -> User Service / Order Service。Feign 做服务间调用，Hystrix 做熔断。',
    variable:'技术栈：{...}\n项目结构：【粘贴】\n我想了解的部分：{...}\n\n请画出服务调用链路图。'
  },
  {
    id:'w5-4',cat:'知识点讲解',title:'前端性能优化讲解',
    tags:['前端','性能','优化','首屏','加载','懒加载','代码分割','tree shaking','cdn','压缩','性能优化','lighthouse'],
    scenario:'想学前端性能优化的方法。',
    basic:'请系统讲解前端性能优化：\n\n我的项目：{...}\n当前问题：{首屏慢 / 包体积大 / ...}\n技术栈：{React / Vue / ...}\n\n请按优先级列出优化方案。',
    example:'首屏加载 5 秒太慢\n\nAI：1）代码分割 + 懒加载路由  2）图片 WebP + 懒加载  3）CDN 加速静态资源  4）SSR/SSG  5）Tree Shaking 减包体积',
    variable:'项目：{...}\n技术栈：{...}\n当前性能指标：{Lighthouse 分数 / 首屏时间 / 包大小}\n目标：{...}\n\n请给出可落地的优化清单。'
  },
  {
    id:'w5-5',cat:'知识点讲解',title:'TypeScript 进阶类型讲解',
    tags:['typescript','ts','泛型','类型体操','高级类型','conditional types','mapped types','infer','工具类型'],
    scenario:'TypeScript 高级类型看不懂。',
    basic:'请讲解以下 TypeScript 高级类型：\n\n类型特性：【填入，如：泛型 / 条件类型 / 映射类型 / infer / ...】\n\n请：1）通俗解释  2）代码示例  3）实际应用场景  4）常见用法',
    example:'条件类型 T extends U ? X : Y\n\nAI：像三元运算符。T 能赋值给 U 就是 X 类型，否则 Y。示例：IsString<T> = T extends string ? true : false',
    variable:'类型特性：{...}\n我的 TS 水平：{...}\n使用场景：{...}\n\n请从基础出发逐步深入讲解。'
  },
  {
    id:'w5-6',cat:'知识点讲解',title:'安全攻防基础知识',
    tags:['安全','xss','csrf','sql注入','安全','攻击','防御','渗透','漏洞','安全开发','owasp'],
    scenario:'想了解 Web 安全基础知识。',
    basic:'请讲解 Web 安全的基础知识：\n\n我想了解的攻击类型：{XSS / CSRF / SQL注入 / ...}\n\n请讲解：1）攻击原理  2）攻击演示  3）防御方法  4）代码示例（正确 vs 错误）',
    example:'XSS 攻击\n\n AI：攻击者在页面注入恶意脚本。防御：1）转义输出  2）CSP 策略  3）HttpOnly Cookie',
    variable:'想了解的攻击类型：{...}\n我的角色：{前端 / 后端 / 全栈}\n技术栈：{...}\n\n请结合代码讲解攻防。'
  },
  {
    id:'w5-7',cat:'项目构思',title:'开源项目源码阅读计划',
    tags:['开源','源码阅读','学习开源','源码分析','reading source','开源学习','项目选择'],
    scenario:'想通过阅读开源项目源码来提升技术。',
    basic:'我想阅读一个开源项目的源码来学习，请帮我制定计划：\n\n我的技术栈：{...}\n想提升的方向：{前端 / 后端 / 工具库 / ...}\n可用时间：{...}\n\n请推荐项目并给出阅读计划。',
    example:'想学 React 源码\n\nAI：推荐 mini-react 入手（100 行实现核心）。然后读 React 源码的 reconciler + scheduler。先理解 Fiber 架构。',
    variable:'技术栈：{...}\n想提升的方向：{...}\n水平：{...}\n可用时间：{...}\n\n请推荐 3 个项目 + 阅读路线。'
  },
  {
    id:'w5-8',cat:'项目构思',title:'AI 应用项目创意',
    tags:['ai','llm','chatgpt','大模型','ai应用','langchain','rag','agent','ai项目','机器学习','深度学习'],
    scenario:'想基于大模型做 AI 应用项目。',
    basic:'我想做一个 AI 应用项目，请帮我设计：\n\n应用想法：【描述】\n技术基础：{会 Python / 了解 LLM / 用过 API}\n\n请给出：1）产品设计  2）技术方案  3）实现步骤  4）成本估算',
    example:'AI 客服机器人\n\nAI：LangChain + RAG 架构。知识库 -> 向量化 -> 检索 -> LLM 回答。前端用 Gradio/Streamlit。',
    variable:'应用想法：{...}\n技术基础：{...}\n预算：{免费 / 有预算}\n上线要求：{...}\n\n请给出完整技术方案。'
  },
  {
    id:'w5-9',cat:'论文翻译解读',title:'论文写作方法指导',
    tags:['论文写作','学术写作','写论文','论文结构','abstract','introduction','method','论文怎么写'],
    scenario:'想学习学术论文的写作方法。',
    basic:'请指导学术论文的写作方法：\n\n论文类型：{会议论文 / 期刊论文 / 毕业论文}\n研究领域：{...}\n\n请讲解：1）论文结构  2）各部分怎么写  3）常见写作错误  4）写作模板',
    example:'Introduction 怎么写\n\nAI：四段式：1）大背景  2）现有方法的问题  3）本文贡献（3 点）  4）论文结构概述',
    variable:'论文类型：{...}\n领域：{...}\n目标会议/期刊：{...}\n我的写作经验：{...}\n\n请给出写作指南和模板。'
  },
  {
    id:'w5-10',cat:'论文翻译解读',title:'论文复现指导',
    tags:['论文复现','复现','reproduce','代码实现','论文代码','复现论文','实验复现'],
    scenario:'想复现一篇论文的方法，但不知从何入手。',
    basic:'我想复现以下论文，请指导：\n\n论文标题：{...}\n论文方法摘要：【粘贴】\n我的技术栈：{PyTorch / TensorFlow / ...}\n\n请：1）复现步骤规划  2）关键实现细节  3）可能遇到的坑  4）数据集准备',
    example:'复现一篇图像分类论文\n\nAI：1）准备数据集（ImageNet 子集）2）搭建模型（按论文图写）3）对齐超参数  4）先跑小数据验证  5）对比论文 Table 1',
    variable:'论文：{...}\n方法摘要：【粘贴】\n框架：{...}\nGPU 资源：{...}\n时间限制：{...}\n\n请给出详细的复现计划。'
  },

  // ═══════════════════════════════════════════
  //  Batch 6 — 第 6 周上线
  // ═══════════════════════════════════════════

  {
    id:'w6-1',cat:'代码排错',title:'并发/竞态条件问题排查',
    tags:['并发','竞态','race condition','锁','mutex','semaphore','多线程','async','死锁','线程安全'],
    scenario:'多线程/异步并发导致的数据不一致、死锁等问题。',
    basic:'我的程序出现了并发问题：\n\n编程语言：{...}\n问题描述：{数据错乱 / 死锁 / 偶发崩溃 / ...}\n相关代码：【粘贴】\n\n请分析并发问题的原因并给出修复方案。',
    example:'两个请求同时修改同一数据导致覆盖\n\nAI：竞态条件。解法：1）乐观锁（版本号）2）悲观锁（数据库行锁）3）队列串行化',
    variable:'语言：{...}\n并发模型：{多线程/异步/协程}\n问题描述：{...}\n代码：【粘贴】\n\n请分析并发问题并给出线程安全的修复方案。'
  },
  {
    id:'w6-2',cat:'代码排错',title:'Electron/Tauri 桌面应用问题',
    tags:['electron','tauri','桌面应用','跨平台','桌面端','ipc','主进程','渲染进程','native'],
    scenario:'Electron 或 Tauri 桌面应用开发中的问题。',
    basic:'我在开发桌面应用时遇到问题：\n\n框架：{Electron / Tauri}\n问题描述：{...}\n相关代码：【粘贴】\n\n请分析原因并给出解决方案。',
    example:'Electron 主进程和渲染进程通信失败\n\nAI：用 ipcMain.handle + ipcRenderer.invoke 做请求-响应模式。注意 contextBridge 暴露 API。',
    variable:'框架：{...}\n问题：{...}\n代码：【粘贴】\n\n请给出解决方案。'
  },
  {
    id:'w6-3',cat:'源码解读',title:'编译器/解释器工作原理',
    tags:['编译器','解释器','parser','ast','lexer','词法分析','语法分析','代码生成','编译原理'],
    scenario:'想了解编译器/解释器是怎么工作的。',
    basic:'请讲解编译器/解释器的工作原理：\n\n我想了解的部分：{整体流程 / 词法分析 / 语法分析 / 代码生成 / ...}\n\n请用通俗语言讲解，配合简单代码示例。',
    example:'AST（抽象语法树）\n\nAI：把代码解析成树结构。1+2*3 变成 Tree(+, 1, Tree(*, 2, 3))。编译器用 AST 做优化和代码生成。',
    variable:'想了解的部分：{...}\n编程语言：{...}\n我的基础：{...}\n\n请从简单例子出发讲解。'
  },
  {
    id:'w6-4',cat:'知识点讲解',title:'分布式系统基础概念',
    tags:['分布式','cap','一致性','可用性','分区容错','raft','paxos','分布式锁','分布式事务','微服务'],
    scenario:'想了解分布式系统的基础概念。',
    basic:'请讲解分布式系统的基础概念：\n\n我想了解的方面：{CAP 定理 / 一致性协议 / 分布式锁 / ...}\n\n请用通俗语言讲解，配合生活类比。',
    example:'CAP 定理\n\nAI：分布式系统三选二：一致性（所有人看到同一数据）、可用性（每次请求都能响应）、分区容错（网络断了还能工作）。实际只能 CP 或 AP。',
    variable:'想了解的方面：{...}\n使用场景：{...}\n我的基础：{...}\n\n请通俗讲解 + 实际案例。'
  },
  {
    id:'w6-5',cat:'知识点讲解',title:'GraphQL 入门讲解',
    tags:['graphql','query','mutation','subscription','apollo','graphql入门','api','查询语言'],
    scenario:'想了解 GraphQL 和 REST 的区别。',
    basic:'请讲解 GraphQL 入门知识：\n\n我的背景：{了解 REST API / 完全不懂 API}\n\n请讲解：1）GraphQL 是什么  2）vs REST 的区别  3）核心概念  4）代码示例  5）适用场景',
    example:'GraphQL vs REST\n\nAI：REST 多个端点返回固定结构，GraphQL 一个端点按需查询。REST 过取/不足，GraphQL 精确获取。',
    variable:'我的背景：{...}\n使用场景：{...}\n技术栈：{...}\n\n请从零讲解 GraphQL。'
  },
  {
    id:'w6-6',cat:'知识点讲解',title:'测试策略与最佳实践',
    tags:['测试','单元测试','集成测试','e2e','端到端','测试策略','tdd','mock','测试金字塔','测试最佳实践'],
    scenario:'想了解完整的测试策略。',
    basic:'请讲解软件测试的完整策略：\n\n项目类型：{...}\n技术栈：{...}\n当前测试状况：{没写过测试 / 写过一些 / ...}\n\n请讲解：1）测试金字塔  2）各类测试区别  3）工具选型  4）最佳实践',
    example:'测试金字塔\n\nAI：底层单元测试（多且快）-> 中层集成测试（适量）-> 顶层 E2E 测试（少而精）。单元测试占 70%。',
    variable:'项目：{...}\n技术栈：{...}\n当前状况：{...}\n\n请给出测试策略和工具推荐。'
  },
  {
    id:'w6-7',cat:'项目构思',title:'个人作品集网站设计',
    tags:['作品集','portfolio','个人网站','简历','github pages','前端项目','展示','个人品牌'],
    scenario:'想做一个个人作品集网站展示项目。',
    basic:'我想做一个个人作品集网站，请帮我设计：\n\n我的技术栈：{...}\n想展示的内容：{项目 / 博客 / 技能 / ...}\n风格偏好：{简约 / 科技感 / ...}\n\n请给出设计方案和技术实现。',
    example:'前端开发者作品集\n\nAI：Next.js + Tailwind CSS。首页介绍 + 项目展示（卡片布局）+ 技能雷达图 + 博客 + 联系方式。部署到 Vercel。',
    variable:'技术栈：{...}\n展示内容：{...}\n风格：{...}\n预算：{免费 / 有预算}\n\n请给出设计方案和代码骨架。'
  },
  {
    id:'w6-8',cat:'项目构思',title:'游戏开发入门项目',
    tags:['游戏','游戏开发','unity','godot','canvas','webgl','小游戏','游戏引擎','pygame','phaser'],
    scenario:'想尝试游戏开发但不知从何入手。',
    basic:'我想尝试游戏开发，请帮我选择方案：\n\n游戏类型：{2D / 3D / 文字 / ...}\n平台：{Web / 手机 / 桌面}\n编程基础：{...}\n\n请推荐引擎/框架和入门项目。',
    example:'想做 Web 小游戏\n\nAI：Phaser.js 入门。先做 Flappy Bird 克隆，学游戏循环、碰撞检测、计分。2 天可完成。',
    variable:'游戏类型：{...}\n平台：{...}\n编程基础：{...}\n时间：{...}\n\n请推荐方案和学习路线。'
  },
  {
    id:'w6-9',cat:'论文翻译解读',title:'学术会议/期刊投稿指南',
    tags:['投稿','会议','期刊','ccf','sci','ei','审稿','学术发表','论文投稿','拒稿'],
    scenario:'想了解学术会议/期刊的投稿流程。',
    basic:'请讲解学术会议/期刊投稿流程：\n\n目标：{会议论文 / 期刊论文}\n领域：{...}\n级别：{CCF-A / B / C / SCI / ...}\n\n请讲解：1）投稿流程  2）审稿周期  3）常见拒稿原因  4）回复审稿意见技巧',
    example:'投 ACL 会议\n\nAI：1）Abstract 截止 -> 全文截止 -> 审稿 2 个月 -> rebuttal -> 最终通知  2）ACL 双盲评审  3）常见拒稿：创新不足、实验不充分',
    variable:'目标：{...}\n领域：{...}\n级别：{...}\n我的经验：{...}\n\n请给出完整投稿指南。'
  },
  {
    id:'w6-10',cat:'论文翻译解读',title:'研究方法论讲解',
    tags:['研究方法','方法论','定量','定性','实验法','问卷','访谈','案例研究','研究设计','research method'],
    scenario:'不了解学术研究的方法论。',
    basic:'请讲解学术研究方法论：\n\n我的学科：{计算机 / 管理 / 教育 / ...}\n研究类型：{...}\n\n请讲解：1）研究方法分类  2）定量 vs 定性  3）实验设计  4）数据收集方法  5）常见方法论',
    example:'计算机科学研究方法\n\nAI：1）实验法（对比 baseline）2）系统法（构建系统验证）3）理论法（形式化证明）4）调研法（问卷/访谈）',
    variable:'学科：{...}\n研究类型：{...}\n我的基础：{...}\n\n请结合实例讲解研究方法。'
  }
];
