export type AgentCategory = 'Coding' | 'Full-Stack' | 'General' | 'Multi-agent' | 'UI/UX'
export type AgentDeployment = '本地' | '云端' | '混合'
export type AgentOpenSource = '开源' | '闭源' | '源码可见'

export interface AgentComparison {
  formFactor: string
  deployment: AgentDeployment
  models: string
  pricing: string
  openSource: AgentOpenSource
  focus: string
}

export interface Agent {
  id: string
  name: string
  logo: string
  description: string
  features: string[]
  category: AgentCategory
  website: string
  tags: string[]
  isNew?: boolean
  comparison?: AgentComparison
}

export const dataVerifiedAt = '2026-03-17'

export const agents: Agent[] = [
  {
    id: 'codex',
    name: 'Codex',
    logo: '◇',
    description: 'OpenAI 的云端 coding agent，可并行接手 issue、代码修复和 PR 级任务。',
    features: [
      'codex-1 驱动的异步任务执行',
      '可在 ChatGPT 中并行运行多个编码任务',
      '读取仓库上下文并输出可审查变更',
      '支持本地 IDE 与云端 agent 协作',
      '任务历史、日志和差异可追踪',
      '适合长周期实现与代码维护'
    ],
    category: 'Coding',
    website: 'https://openai.com/codex/',
    tags: ['OpenAI', 'Cloud Agent', 'codex-1'],
    isNew: true,
    comparison: {
      formFactor: '云端任务执行器 + 本地接力',
      deployment: '云端',
      models: 'codex-1',
      pricing: '包含于 ChatGPT Free / Go / Plus / Pro / Business / Enterprise / Edu 计划',
      openSource: '闭源',
      focus: '适合把 issue、bugfix、重构拆成并行任务交给 agent 跑'
    }
  },
  {
    id: 'devin',
    name: 'Devin',
    logo: '👨‍💻',
    description: 'Cognition Labs 的自主软件工程师，强调长时间运行和端到端交付。',
    features: [
      '自主规划并执行多步开发任务',
      '自带工作站、浏览器和编辑器',
      '可处理 issue、修 bug、补测试',
      '支持代码部署与 CI/CD 流程',
      '适合接手较完整的工程任务',
      '结果可回放与复查'
    ],
    category: 'Coding',
    website: 'https://cognition.ai',
    tags: ['Cognition', 'Autonomous', 'Software Engineer'],
    comparison: {
      formFactor: '云端自主工程师',
      deployment: '云端',
      models: 'Cognition 自研栈，底层模型未公开',
      pricing: 'Team 免费；Core 500 美元 / 成员 / 月（年付）；Enterprise 定制',
      openSource: '闭源',
      focus: '更适合长任务、跨文件实现与独立交付'
    }
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    logo: '🧠',
    description: 'Anthropic 的终端 coding agent，擅长直接读仓库、改文件、跑命令。',
    features: [
      '命令行里直接搜索、编辑和执行',
      '项目级上下文理解能力强',
      '适合重构、调试与测试修复',
      'Git 集成自然，便于审查提交',
      '支持多步骤任务拆解',
      '可在本地安全边界内工作'
    ],
    category: 'Coding',
    website: 'https://docs.anthropic.com/en/docs/agents-and-tools/claude-code',
    tags: ['Anthropic', 'CLI', 'Claude'],
    isNew: true,
    comparison: {
      formFactor: 'CLI Agent',
      deployment: '本地',
      models: 'Claude 4 / Sonnet 系列',
      pricing: 'API 按量计费；Claude Max 可把 Claude Code 额度提升到 100 / 200 美元档',
      openSource: '闭源',
      focus: '适合在终端里深度改仓库、跑脚本、做复杂重构'
    }
  },
  {
    id: 'cursor',
    name: 'Cursor',
    logo: '✨',
    description: 'AI-first 代码编辑器，Agent 和 Composer 工作流都很成熟。',
    features: [
      'Agent 模式可跨文件执行改动',
      'Composer 适合多文件实现与重构',
      'Tab 预测补全体验优秀',
      '支持仓库级上下文引用',
      '内置终端与调试协作流',
      '多模型切换灵活'
    ],
    category: 'Coding',
    website: 'https://cursor.com',
    tags: ['IDE', 'Agent', 'Composer'],
    comparison: {
      formFactor: 'Agentic IDE',
      deployment: '混合',
      models: 'OpenAI、Claude、Gemini、Grok 等多模型',
      pricing: 'Free；Pro 20 美元 / 月；Business 40 美元 / 用户 / 月',
      openSource: '闭源',
      focus: '适合日常 IDE 内结对开发和多文件实现'
    }
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    logo: '🏄',
    description: 'Windsurf 走的是 agentic IDE 路线，Cascade 强调连续上下文与执行。',
    features: [
      'Cascade 持续记忆任务链路',
      '支持多 Agent 并行协作',
      '浏览器与代码环境联动',
      'Supercomplete 提升补全命中率',
      '支持内置与 BYOK 模型',
      '适合从想法一路做到上线'
    ],
    category: 'Coding',
    website: 'https://windsurf.com',
    tags: ['Cascade', 'IDE', 'SWE-1.5'],
    isNew: true,
    comparison: {
      formFactor: 'Agentic IDE',
      deployment: '混合',
      models: 'SWE-1.5 + Claude / OpenAI / Gemini / xAI（支持 BYOK）',
      pricing: 'Free；Pro 15 美元 / 月；Teams 30 美元 / 用户 / 月',
      openSource: '闭源',
      focus: '适合 IDE 内连续编排任务、代码与浏览器联动'
    }
  },
  {
    id: 'github-copilot-agent',
    name: 'GitHub Copilot Agent',
    logo: '🐙',
    description: 'GitHub 把 Copilot 推进到仓库级 agent，可直接接 issue 并产出 PR。',
    features: [
      '可从 GitHub issue 直接拉起任务',
      '在云端执行并生成可审查 PR',
      '有 session logs 便于追溯',
      '支持代码解释、修复与测试补充',
      '与 GitHub 工作流整合紧密',
      '适合团队仓库协同'
    ],
    category: 'Coding',
    website: 'https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent',
    tags: ['GitHub', 'PR Agent', 'Issue to PR'],
    isNew: true,
    comparison: {
      formFactor: 'GitHub 仓库内 Agent',
      deployment: '云端',
      models: 'OpenAI、Anthropic、Google 模型家族',
      pricing: '随 Copilot 计划提供；超出配额的 premium requests 单独计量',
      openSource: '闭源',
      focus: '最适合围绕 issue、PR、代码审查的团队协作流'
    }
  },
  {
    id: 'jules',
    name: 'Jules',
    logo: '🛠️',
    description: 'Google 的异步 coding agent，直接在云端读取仓库并处理工程任务。',
    features: [
      '从 bugfix 到依赖升级都可异步执行',
      '擅长生成测试和修复回归',
      '与 GitHub 仓库直接连接',
      '提供任务计划和变更说明',
      '适合后台慢慢跑的开发任务',
      '结果天然适合代码评审'
    ],
    category: 'Coding',
    website: 'https://jules.google',
    tags: ['Google', 'Async', 'Gemini 2.5 Pro'],
    isNew: true,
    comparison: {
      formFactor: '云端异步 Agent',
      deployment: '云端',
      models: 'Gemini 2.5 Pro',
      pricing: 'Beta 期间免费，官方说明免费开放至 2026 年',
      openSource: '闭源',
      focus: '适合把修 bug、补测试、升依赖外包给后台 agent'
    }
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    logo: '✦',
    description: 'Google 开源的终端 agent，主打 1M 上下文与免费个人配额。',
    features: [
      '终端内多步执行与代码修改',
      '1M context window 适合大仓库',
      '支持工具调用与多模态输入',
      '可用个人 Google 账号免费启动',
      '也支持 API key 按量用',
      '适合 shell-first 的工程流'
    ],
    category: 'Coding',
    website: 'https://github.com/google-gemini/gemini-cli',
    tags: ['Google', 'CLI', 'Open Source'],
    isNew: true,
    comparison: {
      formFactor: '开源 CLI Agent',
      deployment: '本地',
      models: 'Gemini 2.5 Pro（1M 上下文）',
      pricing: '个人账号免费含 60 req/min 与 1000 req/day；也可 API key 按量计费',
      openSource: '开源',
      focus: '适合终端重度用户和超大上下文工程分析'
    }
  },
  {
    id: 'amazon-q-developer',
    name: 'Amazon Q Developer',
    logo: '☁️',
    description: 'AWS 面向开发者的 agentic coding 产品，和云资源场景结合最深。',
    features: [
      'IDE 与 CLI 双入口',
      '擅长 AWS 资源与代码联调',
      '支持 Java 升级与迁移任务',
      '可做代码解释、修复与生成',
      '适合云应用与企业项目',
      '治理与权限体系成熟'
    ],
    category: 'Coding',
    website: 'https://aws.amazon.com/q/developer/',
    tags: ['AWS', 'IDE', 'Cloud'],
    comparison: {
      formFactor: 'IDE + CLI + 云开发助手',
      deployment: '混合',
      models: 'AWS 托管模型栈，底层模型按场景调度',
      pricing: 'Free；Pro 19 美元 / 用户 / 月',
      openSource: '闭源',
      focus: '适合 AWS 研发、迁移与云资源相关代码任务'
    }
  },
  {
    id: 'kiro',
    name: 'Kiro',
    logo: '🧩',
    description: 'Kiro 把 spec-driven development 做成 IDE + CLI 工作流，强调先规格后实现。',
    features: [
      'Spec、plan、tasks 一体化',
      '从需求拆解到落地连贯',
      '支持 agent hooks 与自动化触发',
      '适合复杂需求协同开发',
      '能在 IDE 与命令行间切换',
      '文档与代码保持同步更容易'
    ],
    category: 'Coding',
    website: 'https://kiro.dev/',
    tags: ['Spec-driven', 'IDE', 'Claude'],
    isNew: true,
    comparison: {
      formFactor: 'Spec-first IDE + CLI',
      deployment: '混合',
      models: 'Latest Claude Sonnet / Opus 系列',
      pricing: 'Free；Pro 19 美元 / 月；Pro+ 39 美元 / 月',
      openSource: '闭源',
      focus: '适合规格明确、多人协作的功能开发'
    }
  },
  {
    id: 'junie',
    name: 'Junie',
    logo: '🚀',
    description: 'JetBrains 的 coding agent，覆盖 IDE、CLI、GitHub 与 GitLab 工作流。',
    features: [
      '深度集成 JetBrains IDE 能力',
      '可跨终端与代码托管平台工作',
      '模型选择足够灵活',
      '任务拆解与上下文引用自然',
      '适合 IntelliJ 家族重度用户',
      '支持企业研发治理场景'
    ],
    category: 'Coding',
    website: 'https://junie.jetbrains.com/',
    tags: ['JetBrains', 'IDE', 'Multi-model'],
    isNew: true,
    comparison: {
      formFactor: 'JetBrains IDE Agent',
      deployment: '混合',
      models: 'Claude、Gemini、OpenAI、Grok 多模型',
      pricing: '按 JetBrains AI 付费层提供，不同产品线与预览资格略有差异',
      openSource: '闭源',
      focus: '适合 JetBrains 用户做工程内 agent 化开发'
    }
  },
  {
    id: 'cline',
    name: 'Cline',
    logo: '🪄',
    description: '开源 coding agent，强调每一步都可见、可审查、可控。',
    features: [
      '支持 VS Code 与 JetBrains',
      '工具调用过程透明',
      '可接浏览器、终端和文件系统',
      '支持本地与远程模型提供方',
      '适合喜欢审查每一步的开发者',
      '社区生态活跃'
    ],
    category: 'Coding',
    website: 'https://cline.bot/',
    tags: ['Open Source', 'VS Code', 'BYOK'],
    comparison: {
      formFactor: '开源 IDE Agent',
      deployment: '本地',
      models: 'OpenAI、Anthropic、Google、OpenRouter 与本地模型',
      pricing: '扩展免费；模型费用按你接入的 provider 实际计费',
      openSource: '开源',
      focus: '适合希望完全掌控模型与执行流程的用户'
    }
  },
  {
    id: 'roo-code',
    name: 'Roo Code',
    logo: '🦘',
    description: 'Roo Code 把模式、角色和工作流拆得很细，适合团队化 agent 协作。',
    features: [
      '支持多模式与自定义角色',
      '可在 IDE 内处理复杂任务链',
      '支持 BYOM 与云路由',
      '有面向团队的 cloud agents',
      '适合模板化和流程化开发',
      '插件化能力强'
    ],
    category: 'Coding',
    website: 'https://roocode.com/',
    tags: ['Open Source', 'Modes', 'Cloud Agents'],
    isNew: true,
    comparison: {
      formFactor: 'IDE Agent + 云端协作',
      deployment: '混合',
      models: 'Gemini、GPT、Claude，以及自带或自选模型路由',
      pricing: '扩展免费；Roo Code Cloud 15 美元 / 月起',
      openSource: '开源',
      focus: '适合想做多角色、多模式、多项目工作流的人'
    }
  },
  {
    id: 'dimcode',
    name: 'DimCode',
    logo: '💻',
    description: '更轻量可靠的 AI 编程 Agent，交互式 TUI 很适合终端原生工作流。',
    features: [
      'Vue 3 构建的精美 TUI 界面',
      '多会话并行管理，任务互不干扰',
      '内置工具审批机制，安全可控',
      '支持 MCP/ACP 协议扩展',
      '实时流式响应，反馈直接',
      '适合本地 agent 工作站场景'
    ],
    category: 'Coding',
    website: 'https://dimcode.dev',
    tags: ['Open Source', 'CLI', 'TUI'],
    isNew: true,
    comparison: {
      formFactor: 'TUI / CLI Agent',
      deployment: '本地',
      models: '支持多种兼容 OpenAI 的模型与自定义 provider',
      pricing: '开源自托管；模型费用取决于接入 provider',
      openSource: '开源',
      focus: '适合终端开发、多会话并行和工具审批场景'
    }
  },
  {
    id: 'aider',
    name: 'Aider',
    logo: '🎯',
    description: '老牌开源 AI 编程助手，Git 工作流和多文件编辑依旧很能打。',
    features: [
      '多文件同时编辑',
      'Git 自动提交与差异可审查',
      '支持语音输入和架构模式',
      '通过 LiteLLM 接入大量模型',
      '重构体验成熟',
      '适合 CLI 原生的工程流'
    ],
    category: 'Coding',
    website: 'https://aider.chat/',
    tags: ['Open Source', 'Git', 'LiteLLM'],
    comparison: {
      formFactor: '开源 CLI Pair Programmer',
      deployment: '本地',
      models: '几乎所有经 LiteLLM 支持的 LLM',
      pricing: '工具免费；模型费用由你绑定的 provider 计费',
      openSource: '开源',
      focus: '适合 Git 驱动、快速迭代的小步提交工作流'
    }
  },
  {
    id: 'openhands',
    name: 'OpenHands',
    logo: '👐',
    description: '开源 AI 软件开发 agent，能在沙箱里执行更完整的软件任务。',
    features: [
      '支持 CLI、GUI、本地和云端形态',
      '面向完整软件任务而非单次补全',
      '可在沙箱中跑命令和改代码',
      '自托管灵活，适合研究和二开',
      '社区活跃，迭代快',
      '适合做长时运行 agent'
    ],
    category: 'Multi-agent',
    website: 'https://github.com/OpenHands/OpenHands',
    tags: ['Open Source', 'Sandbox', 'Software Agent'],
    isNew: true,
    comparison: {
      formFactor: '开源软件工程 Agent',
      deployment: '混合',
      models: '模型无关，可接多种 LLM provider',
      pricing: '开源自托管为主；云端产品按官方当前计划提供',
      openSource: '开源',
      focus: '适合研究、定制化和需要完整沙箱环境的任务'
    }
  },
  {
    id: 'amp',
    name: 'Amp',
    logo: '⚙️',
    description: 'Amp 是更偏 frontier 的终端 coding agent，强调速度和现代模型组合。',
    features: [
      'Smart 与 Rush 双模式',
      '终端内执行、编辑和审查流畅',
      '会组合主模型与子 agent',
      '适合快速原型与实战修复',
      '界面轻，反馈直接',
      '定位鲜明的 terminal-native agent'
    ],
    category: 'Coding',
    website: 'https://ampcode.com/',
    tags: ['CLI', 'Claude', 'Subagents'],
    isNew: true,
    comparison: {
      formFactor: 'Frontier CLI Agent',
      deployment: '本地',
      models: 'Smart 用 Claude Opus 4.5 + GPT-5 / Gemini 3 子 agent；Rush 用 Claude Haiku 4.5',
      pricing: 'Personal 10 美元 / 月',
      openSource: '闭源',
      focus: '适合喜欢前沿模型编排、追求终端速度的人'
    }
  },
  {
    id: 'bolt',
    name: 'Bolt.new',
    logo: '⚡',
    description: 'StackBlitz 推出的 AI 全栈开发平台，浏览器内就能生成并运行应用。',
    features: [
      '浏览器内完整开发环境',
      '一键部署到生产环境',
      '全栈应用生成',
      'NPM 包安装支持',
      '实时预览和调试',
      'GitHub 集成'
    ],
    category: 'Full-Stack',
    website: 'https://bolt.new',
    tags: ['StackBlitz', 'Browser IDE', 'Deployment']
  },
  {
    id: 'lovable',
    name: 'Lovable',
    logo: '❤️',
    description: '对话式 AI 全栈应用构建器，强调从 prompt 到可编辑源代码的闭环。',
    features: [
      '对话式应用开发',
      '生成可编辑源代码',
      'Agent 模式自动执行',
      'GitHub 同步',
      'Supabase 后端集成',
      '一键部署'
    ],
    category: 'Full-Stack',
    website: 'https://lovable.dev',
    tags: ['No-code', 'Full-stack', 'Conversation']
  },
  {
    id: 'replit-agent',
    name: 'Replit Agent',
    logo: '🔄',
    description: 'Replit 的 AI Agent，适合从一句描述生成并部署完整应用。',
    features: [
      '从描述生成完整应用',
      '自定义 Agent 指令',
      '设计到代码转换',
      '实时调试',
      '自动部署',
      '云端协作顺滑'
    ],
    category: 'Full-Stack',
    website: 'https://replit.com/agent',
    tags: ['Replit', 'Cloud IDE', 'Instant Deploy']
  },
  {
    id: 'v0',
    name: 'v0.dev',
    logo: '▲',
    description: 'Vercel 的 AI UI 生成工具，特别适合快速拉出 React / Tailwind 界面。',
    features: [
      'AI 生成 UI 组件',
      'React / Next.js 优先',
      'Tailwind CSS 支持',
      '一键复制代码',
      '实时预览',
      'Vercel 一键部署'
    ],
    category: 'UI/UX',
    website: 'https://v0.dev',
    tags: ['Vercel', 'UI Generation', 'Frontend']
  },
  {
    id: 'manus',
    name: 'Manus',
    logo: '🎭',
    description: '通用型 AI Agent，可以自主执行复杂数字任务与跨站点流程。',
    features: [
      '完全自主任务执行',
      '浏览器自动化操作',
      '复杂数据处理',
      '报告和分析生成',
      '多步骤工作流',
      '云端虚拟机环境'
    ],
    category: 'General',
    website: 'https://manus.im',
    tags: ['General Purpose', 'Autonomous', 'VM'],
    isNew: true
  },
  {
    id: 'auto-gpt',
    name: 'AutoGPT',
    logo: '🤖',
    description: '经典开源自主 agent 框架，今天更多是实验与编排基础设施角色。',
    features: [
      '目标分解执行',
      '自我提示循环',
      '长期记忆存储',
      'Web 搜索集成',
      '任务链处理',
      '适合研究 multi-agent 模式'
    ],
    category: 'Multi-agent',
    website: 'https://agpt.co',
    tags: ['Open Source', 'Autonomous', 'Framework']
  }
]

export const categories = ['All', 'Coding', 'Full-Stack', 'UI/UX', 'General', 'Multi-agent'] as const

export type ComparedAgent = Agent & { comparison: AgentComparison }

export const comparisonAgents: ComparedAgent[] = agents.filter(
  (agent): agent is ComparedAgent => Boolean(agent.comparison) && (agent.category === 'Coding' || agent.category === 'Multi-agent')
)

export const totalAgentCount = agents.length
export const codingAgentCount = comparisonAgents.length
