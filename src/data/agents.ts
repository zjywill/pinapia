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

export interface AgentBenchmark {
  suite: 'Terminal-Bench 2.0'
  trackedAs: string
  bestRank: number
  bestScore: string
  bestModel: string
  runDate: string
  agentOrg: string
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
  benchmark?: AgentBenchmark
  comparison?: AgentComparison
}

export const dataVerifiedAt = '2026-03-17'

const tb = (
  trackedAs: string,
  bestRank: number,
  bestScore: string,
  bestModel: string,
  runDate: string,
  agentOrg: string
): AgentBenchmark => ({
  suite: 'Terminal-Bench 2.0',
  trackedAs,
  bestRank,
  bestScore,
  bestModel,
  runDate,
  agentOrg
})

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
    benchmark: tb('Claude Code', 38, '58.0% +/- 2.9', 'Claude Opus 4.6', '2026-02-07', 'Anthropic'),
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
    benchmark: tb('Gemini CLI', 54, '47.4% +/- 2.0', 'Gemini 3 Flash', '2026-03-11', 'Google'),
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
    benchmark: tb('Junie CLI', 14, '71.0% +/- 1.9', 'Multiple', '2026-03-05', 'JetBrains'),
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
    benchmark: tb('OpenHands', 48, '51.9% +/- 1.9', 'Claude Opus 4.5', '2025-12-11', 'OpenHands'),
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
    id: 'codex-cli',
    name: 'Codex CLI',
    logo: '⌘',
    description: 'OpenAI 官方开源 CLI coding agent，把 GPT-5 / Codex 工作流直接带进终端。',
    features: [
      '仓库级搜索、编辑与命令执行一体化',
      '支持 AGENTS.md 与项目内协作规范',
      '内置审批、补丁与多步任务流程',
      '可和 ChatGPT 里的 Codex 异步任务互补',
      '适合 shell-first 的真实工程场景',
      'GitHub 仓库开源，生态在快速扩展'
    ],
    category: 'Coding',
    website: 'https://github.com/openai/codex',
    tags: ['OpenAI', 'CLI', 'Open Source'],
    isNew: true,
    benchmark: tb('Codex CLI', 26, '62.9% +/- 1.9', 'GPT-5.2', '2026-03-11', 'OpenAI'),
    comparison: {
      formFactor: '官方开源 CLI Agent',
      deployment: '本地',
      models: 'GPT-5、codex-1 与兼容 OpenAI 接口模型',
      pricing: 'CLI 开源；模型调用按 OpenAI 或接入 provider 计费',
      openSource: '开源',
      focus: '适合终端原生开发，以及和 ChatGPT Codex 做本地云端接力'
    }
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    logo: '◎',
    description: 'OpenCode 是开源终端 AI coding agent，强调本地优先、多 provider 与现代 TUI 体验。',
    features: [
      'Terminal-first 的交互式 TUI',
      '支持 OpenAI、Anthropic、Google 与 OpenRouter',
      '本地工具调用、审批和会话管理清晰',
      '适合和现有 shell / Git 工作流自然融合',
      '支持多 provider 与自定义配置',
      '社区活跃，适合二开与自托管'
    ],
    category: 'Coding',
    website: 'https://opencode.ai/',
    tags: ['Open Source', 'CLI', 'TUI'],
    isNew: true,
    benchmark: tb('OpenCode', 49, '51.7% +/- 2.0', 'Claude Opus 4.5', '2026-02-04', 'SST'),
    comparison: {
      formFactor: '开源 TUI / CLI Agent',
      deployment: '本地',
      models: 'Anthropic、OpenAI、Google、OpenRouter 与自定义 provider',
      pricing: '开源自托管；模型费用取决于接入 provider',
      openSource: '开源',
      focus: '适合想要开源终端代理，但又不想牺牲交互体验的人'
    }
  },
  {
    id: 'goose',
    name: 'Goose',
    logo: '🪿',
    description: 'Block 开源的 on-machine AI agent，强调本地执行、扩展能力和多模型接入。',
    features: [
      'On-machine 本地执行，数据边界更可控',
      '可通过 extensions 与外部系统连接',
      '支持主流云模型与本地模型',
      '适合自动化脚本和仓库任务',
      '命令行工作流成熟',
      '由 Block 持续维护'
    ],
    category: 'Coding',
    website: 'https://block.github.io/goose/',
    tags: ['Open Source', 'Local Agent', 'Extensions'],
    isNew: true,
    benchmark: tb('Goose', 43, '54.3% +/- 2.1', 'Claude Opus 4.5', '2025-12-11', 'Block'),
    comparison: {
      formFactor: '开源本地 Agent',
      deployment: '本地',
      models: 'Anthropic、OpenAI、Gemini、Ollama 等多模型',
      pricing: '开源；模型费用由接入 provider 决定',
      openSource: '开源',
      focus: '适合本地优先、重扩展和自动化工作流的团队'
    }
  },
  {
    id: 'warp',
    name: 'Warp',
    logo: '🌀',
    description: 'Warp 把 agent 深度塞进现代终端，把命令、知识与仓库任务统一到一个工作台。',
    features: [
      'Agent Mode 可直接接手终端与编码任务',
      '终端历史、命令建议和知识管理一体化',
      '适合开发者和 DevOps 混合工作流',
      '协作与共享体验成熟',
      '现代终端 UI 反馈很快',
      '适合把 AI 工作流放在 shell 中心'
    ],
    category: 'Coding',
    website: 'https://www.warp.dev/',
    tags: ['Terminal', 'Agent Mode', 'Team'],
    isNew: true,
    benchmark: tb('Warp', 30, '61.2% +/- 1.8', 'Multiple', '2026-03-05', 'Warp'),
    comparison: {
      formFactor: 'Agentic Terminal',
      deployment: '混合',
      models: '官方托管的多模型路由栈',
      pricing: 'Free；团队与企业计划按官方套餐提供',
      openSource: '闭源',
      focus: '适合想把终端、知识和 agent 执行统一在一个入口的人'
    }
  },
  {
    id: 'letta-code',
    name: 'Letta Code',
    logo: '🧬',
    description: 'Letta Code 把记忆型 agent 带进终端，强调状态持久化与长会话软件工程。',
    features: [
      '终端里直接创建和运行可记忆 agent',
      '更强调长期状态和上下文持续性',
      '可做代码编辑、命令执行和任务迭代',
      '适合复杂项目与长任务',
      '与 Letta agent 平台能力相连',
      '对研究记忆型编程 agent 很有代表性'
    ],
    category: 'Coding',
    website: 'https://docs.letta.com/letta-code/overview',
    tags: ['Memory', 'CLI', 'Agent Platform'],
    isNew: true,
    benchmark: tb('Letta Code', 35, '59.1% +/- 2.1', 'Claude Opus 4.5', '2026-02-04', 'Letta'),
    comparison: {
      formFactor: '记忆型 CLI Agent',
      deployment: '混合',
      models: 'Letta 支持的 Claude、OpenAI 等模型',
      pricing: '按 Letta 平台 / 自托管方案使用',
      openSource: '源码可见',
      focus: '适合需要长期记忆、反复迭代和代理状态持久化的项目'
    }
  },
  {
    id: 'abacus-ai-desktop',
    name: 'Abacus AI Desktop',
    logo: '🧮',
    description: 'Abacus AI Desktop 是桌面形态的 coding agent，面向本地工程和企业数据工作台。',
    features: [
      '桌面端直接接手代码与数据任务',
      '强调企业环境和多应用协同',
      '可作为本地工作台来调起 agent',
      '适合把研发与分析任务放在统一桌面入口',
      '支持多步骤任务执行',
      '在 Terminal-Bench 2.0 也有公开成绩'
    ],
    category: 'Coding',
    website: 'https://abacus.ai/',
    tags: ['Desktop', 'Enterprise', 'Workbench'],
    isNew: true,
    benchmark: tb('Abacus AI Desktop', 36, '58.4% +/- 2.0', 'Multiple', '2026-03-05', 'Abacus AI'),
    comparison: {
      formFactor: '桌面工作台 Agent',
      deployment: '混合',
      models: 'Abacus AI 托管模型栈',
      pricing: '商业套餐为主，公开定价按官方计划提供',
      openSource: '闭源',
      focus: '适合想用桌面工作台承接编码、分析与企业数据任务的团队'
    }
  },
  {
    id: 'forgecode',
    name: 'ForgeCode',
    logo: '🛡️',
    description: 'ForgeCode 是 Terminal-Bench 2.0 排名前列的开源 coding agent，强调高成功率与可控执行。',
    features: [
      '终端内完成搜索、编辑、运行与验证',
      '以 benchmark 表现著称',
      '开源，适合直接审查实现细节',
      '支持真实仓库任务与多步规划',
      '适合对 agent 能力做严肃对比',
      '社区可复现与扩展空间大'
    ],
    category: 'Coding',
    website: 'https://github.com/antinomyhq/forge',
    tags: ['Open Source', 'Terminal-Bench 2.0', 'CLI'],
    isNew: true,
    benchmark: tb('ForgeCode', 1, '81.8% +/- 2.0', 'GPT-5.4', '2026-03-11', 'Antinomy'),
    comparison: {
      formFactor: '开源 CLI Agent',
      deployment: '本地',
      models: '依赖接入的 Claude、Gemini、OpenAI 等模型',
      pricing: '开源；模型费用由 provider 决定',
      openSource: '开源',
      focus: '适合关注 benchmark 表现、希望自己复现和改造 agent 的开发者'
    }
  },
  {
    id: 'tongagents',
    name: 'TongAgents',
    logo: '🧭',
    description: 'TongAgents 是面向软件工程的多智能体系统，在 Terminal-Bench 2.0 上长期排在前列。',
    features: [
      '多 agent 分工处理规划、编码与验证',
      '公开项目页展示研究思路与实验结果',
      '适合复杂软件工程任务',
      '支持多模型路线',
      '更偏研究型与 benchmark 驱动',
      '适合作为前沿 agent 设计参考'
    ],
    category: 'Coding',
    website: 'https://tongagents.com/',
    tags: ['Terminal-Bench 2.0', 'Multi-agent', 'Research'],
    isNew: true,
    benchmark: tb('TongAgents', 3, '80.2% +/- 1.7', 'Gemini 3.1 Pro', '2026-03-02', 'Tongyi Lab & Tsinghua University'),
    comparison: {
      formFactor: '多智能体软件工程 Agent',
      deployment: '混合',
      models: 'Gemini 2.5 Pro、o3 等多模型提交均有成绩',
      pricing: '研究原型，商业定价未公开',
      openSource: '闭源',
      focus: '适合关注前沿多智能体软件工程路线与 benchmark 进展的人'
    }
  },
  {
    id: 'sageagent',
    name: 'SageAgent',
    logo: '📚',
    description: 'SageAgent 是面向终端软件工程任务的研究型 agent，在 Terminal-Bench 2.0 表现靠前。',
    features: [
      '项目页公开 benchmark 与方法介绍',
      '偏终端原生的软件工程执行',
      '强调规划、工具调用与反馈回路',
      '适合研究型对比与复现实验',
      '能覆盖真实仓库任务',
      '在榜单上有多条高分记录'
    ],
    category: 'Coding',
    website: 'https://sageagent.github.io/',
    tags: ['Terminal-Bench 2.0', 'Research', 'CLI'],
    isNew: true,
    benchmark: tb('SageAgent', 5, '78.4% +/- 1.8', 'GPT-5.3-Codex', '2026-03-11', 'UIUC'),
    comparison: {
      formFactor: '研究型 CLI Agent',
      deployment: '本地',
      models: 'Claude 4 Sonnet、Gemini 2.5 Pro 等模型配置',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合把它当成前沿终端 agent 的研究样本与对照项'
    }
  },
  {
    id: 'droid',
    name: 'Droid',
    logo: '🧪',
    description: 'Droid 是面向软件工程 benchmark 的研究型 coding agent，公开了项目页与方法说明。',
    features: [
      '强调在真实终端任务里完成闭环',
      '项目页展示方法与结果',
      '支持多步规划与工具调用',
      '适合做 benchmark 对比',
      '更偏研究和实验路线',
      '在 Terminal-Bench 2.0 有公开成绩'
    ],
    category: 'Coding',
    website: 'https://droid-dna.github.io/',
    tags: ['Terminal-Bench 2.0', 'Research', 'Benchmark'],
    isNew: true,
    benchmark: tb('Droid', 6, '77.3% +/- 2.0', 'GPT-5.3-Codex', '2026-03-11', 'Droid Team'),
    comparison: {
      formFactor: '研究型软件工程 Agent',
      deployment: '本地',
      models: 'Gemini 2.5 Pro 等前沿模型',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合跟踪研究团队如何把终端任务做成可评测闭环'
    }
  },
  {
    id: 'capy',
    name: 'Capy',
    logo: '🐹',
    description: 'Capy 是面向软件交付的 AI 工程代理，榜单成绩与产品化路线都比较突出。',
    features: [
      '从理解需求到执行编码更偏端到端',
      '产品站点与 waitlist 已公开',
      '强调把 AI 工程师带入真实团队流程',
      '适合关注商业化 agent 路线',
      '在 Terminal-Bench 2.0 有高分提交',
      '兼顾 benchmark 与产品形态'
    ],
    category: 'Coding',
    website: 'https://capy.ai/',
    tags: ['Product', 'Terminal-Bench 2.0', 'Software Engineer'],
    isNew: true,
    benchmark: tb('Capy', 7, '75.3% +/- 2.0', 'Claude Opus 4.6', '2026-03-11', 'Capy'),
    comparison: {
      formFactor: '产品化软件工程 Agent',
      deployment: '混合',
      models: '官方未详列，榜单上以 Gemini 2.5 Pro 等模型提交',
      pricing: 'Waitlist 阶段，公开定价未完整披露',
      openSource: '闭源',
      focus: '适合关注 benchmark 选手里更像商业产品的一类 agent'
    }
  },
  {
    id: 'terminus-kira',
    name: 'Terminus-KIRA',
    logo: '🌌',
    description: 'Terminus-KIRA 是 ByteDance Seed 公开论文中的软件工程 agent，在 Terminal-Bench 2.0 取得了前列成绩。',
    features: [
      '来自研究论文而非独立商业产品页',
      '强调多步规划、执行与验证闭环',
      '在榜单上有非常靠前的提交',
      '适合作为前沿研究样本',
      '公开资料以论文和榜单为主',
      '更适合研究对比而非直接采购'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Research', 'ByteDance Seed'],
    isNew: true,
    benchmark: tb('Terminus-KIRA', 9, '74.8% +/- 2.1', 'Gemini 3.1 Pro', '2026-03-02', 'ByteDance Seed'),
    comparison: {
      formFactor: '研究型软件工程 Agent',
      deployment: '混合',
      models: '榜单公开提交包含 Gemini 2.5 Pro 等配置',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合关注头部研究团队如何设计高分软件工程 agent'
    }
  },
  {
    id: 'mux',
    name: 'Mux',
    logo: '🧰',
    description: 'Mux 是强调工具混合使用的研究型 coding agent，在 Terminal-Bench 2.0 有多条上榜成绩。',
    features: [
      '主打 mixture of tools 思路',
      '适合复杂仓库任务的工具编排',
      '公开资料以论文 / 榜单为主',
      '榜单上覆盖多个模型配置',
      '更偏研究系统而非成品 IDE',
      '适合做 agent 设计参考'
    ],
    category: 'Coding',
    website: 'https://arxiv.org/abs/2508.00634',
    tags: ['Terminal-Bench 2.0', 'Research', 'Tools'],
    isNew: true,
    benchmark: tb('Mux', 11, '74.6% +/- 2.0', 'GPT-5.3-Codex', '2026-03-11', 'Mux Team'),
    comparison: {
      formFactor: '研究型 CLI Agent',
      deployment: '本地',
      models: 'Gemini 2.5 Pro、o3 等模型配置',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合研究工具编排型 agent 在软件工程中的表现'
    }
  },
  {
    id: 'maya-v2',
    name: 'MAYA-V2',
    logo: '🗿',
    description: 'MAYA-V2 是 Terminal-Bench 2.0 榜单中的研究型 coding agent，当前公开资料主要来自榜单本身。',
    features: [
      '榜单中有公开分数与模型配置',
      '偏终端软件工程任务',
      '更适合作为 benchmark 对照项',
      '公开产品信息仍较少',
      '便于追踪不同 agent 路线的差异',
      '属于值得补齐的长尾参赛者'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Research', 'Benchmark'],
    isNew: true,
    benchmark: tb('MAYA-V2', 12, '72.1% +/- 2.2', 'Claude 4.6 Opus', '2026-03-03', 'MAYA Team'),
    comparison: {
      formFactor: 'Benchmark Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合补齐 Terminal-Bench 2.0 榜单里的长尾 agent 名单'
    }
  },
  {
    id: 'codebrain-1',
    name: 'CodeBrain-1',
    logo: '🧠',
    description: 'CodeBrain-1 是榜单中的研究型 coding agent，当前公开资料以论文和榜单信息为主。',
    features: [
      'Terminal-Bench 2.0 有公开成绩',
      '更偏研究项目而非成品工具',
      '适合做 benchmark 对照',
      '强调复杂软件工程任务',
      '公开产品化信息较少',
      '有助于补齐中文团队相关 agent 版图'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Research', 'Benchmark'],
    isNew: true,
    benchmark: tb('CodeBrain-1', 15, '70.3% +/- 2.0', 'GPT-5.3-Codex', '2026-03-10', 'CodeBrain'),
    comparison: {
      formFactor: '研究型软件工程 Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合追踪研究团队在终端软件工程 benchmark 上的思路'
    }
  },
  {
    id: 'ante',
    name: 'Ante',
    logo: '♟️',
    description: 'Ante 是 Terminal-Bench 2.0 上榜的研究型 coding agent，公开信息主要来自论文与榜单。',
    features: [
      '覆盖终端软件工程任务',
      '能作为榜单长尾强者的参考项',
      '更偏研究原型和实验路线',
      '公开产品页相对有限',
      '适合和头部 agent 做能力对照',
      '补齐榜单覆盖面时很关键'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Research', 'Benchmark'],
    isNew: true,
    benchmark: tb('Ante', 17, '69.4% +/- 1.9', 'Gemini 3 Pro', '2026-03-05', 'HKU'),
    comparison: {
      formFactor: 'Benchmark Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合补足榜单里非商业化但有竞争力的 agent 名单'
    }
  },
  {
    id: 'crux',
    name: 'Crux',
    logo: '✳️',
    description: 'Crux 是由 o1Labs 公开介绍的软件工程 agent，在 Terminal-Bench 2.0 也有可见成绩。',
    features: [
      '公开方法文章说明设计思路',
      '偏终端与仓库级软件工程任务',
      '适合跟踪研究团队路线',
      '在榜单上有公开分数',
      '更偏研究与工程结合',
      '可作为前沿 agent 对照样本'
    ],
    category: 'Coding',
    website: 'https://www.o1labs.org/blog/crux',
    tags: ['Terminal-Bench 2.0', 'Research', 'o1Labs'],
    isNew: true,
    benchmark: tb('Crux', 18, '66.9% +/- 1.8', 'Claude Opus 4.6', '2026-03-11', 'o1Labs'),
    comparison: {
      formFactor: '研究型软件工程 Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合关注研究团队如何把 agent 设计推向真实仓库任务'
    }
  },
  {
    id: 'deep-agents',
    name: 'Deep Agents',
    logo: '🕸️',
    description: 'Deep Agents 是 LangChain 推出的多 agent 框架路线，也被用于 Terminal-Bench 2.0 提交。',
    features: [
      '更强调多 agent 分工与编排',
      '官方文档清楚，适合二开',
      '可作为软件工程 agent 的底座',
      '偏框架而不是单一 IDE 产品',
      '适合研究复杂任务拆解',
      '榜单成绩能反映框架上限'
    ],
    category: 'Coding',
    website: 'https://docs.langchain.com/oss/python/deepagents/overview',
    tags: ['LangChain', 'Multi-agent', 'Framework'],
    isNew: true,
    benchmark: tb('Deep Agents', 20, '66.5% +/- 2.0', 'GPT-5.2-Codex', '2026-03-11', 'LangChain'),
    comparison: {
      formFactor: '多智能体框架 / Agent',
      deployment: '混合',
      models: '取决于接入的模型 provider',
      pricing: '框架开源；模型与运行成本由接入环境决定',
      openSource: '开源',
      focus: '适合想自己搭建多 agent 软件工程系统而不是直接买成品的人'
    }
  },
  {
    id: 'terminus-2',
    name: 'Terminus 2',
    logo: '🛰️',
    description: 'Terminus 2 是榜单里的软件工程 agent 版本迭代，当前公开资料主要来自 Terminal-Bench 2.0。',
    features: [
      '榜单中有多模型公开成绩',
      '属于研究型 benchmark 参赛者',
      '可用于观察同系列 agent 的迭代',
      '产品化信息暂不充分',
      '适合作为长尾 agent 对照项',
      '补齐榜单时应单独收录'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Benchmark', 'Research'],
    isNew: true,
    benchmark: tb('Terminus 2', 23, '64.7% +/- 2.0', 'GPT-5.3-Codex', '2026-03-11', 'Terminus Team'),
    comparison: {
      formFactor: 'Benchmark Agent',
      deployment: '本地',
      models: 'Gemini 2.5 Pro、Claude 4 Sonnet 等榜单配置',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合跟踪同一研究路线下不同版本 agent 的进步'
    }
  },
  {
    id: 'ii-agent',
    name: 'II-Agent',
    logo: '📐',
    description: 'II-Agent 是榜单中的研究型 coding agent，公开信息主要来自论文、项目页与 Terminal-Bench 2.0。',
    features: [
      '面向终端软件工程任务',
      '有公开 paper page 可供追踪',
      '更偏研究实现而非商业产品',
      '适合 benchmark 对照和论文阅读',
      '榜单上有多条公开成绩',
      '补齐榜单覆盖面时值得收录'
    ],
    category: 'Coding',
    website: 'https://arxiv.org/abs/2508.14458',
    tags: ['Terminal-Bench 2.0', 'Research', 'Paper'],
    isNew: true,
    benchmark: tb('II-Agent', 29, '61.8% +/- 2.2', 'Gemini 3 Pro', '2026-03-05', 'II-Agent Team'),
    comparison: {
      formFactor: '研究型 CLI Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合关注论文型 agent 如何在真实 benchmark 中落地'
    }
  },
  {
    id: 'camel-ai',
    name: 'CAMEL-AI',
    logo: '🐫',
    description: 'CAMEL-AI 是经典多 agent 开源社区，也在 Terminal-Bench 2.0 上提交了 coding agent 结果。',
    features: [
      '多 agent 社区和框架基础扎实',
      '强调 role-playing 与协作智能体',
      '适合研究 agent 社会化协作',
      '可以扩展到软件工程任务',
      '开源生态成熟',
      '榜单结果提供了实际编码场景参考'
    ],
    category: 'Coding',
    website: 'https://www.camel-ai.org/',
    tags: ['Open Source', 'Multi-agent', 'Community'],
    isNew: true,
    benchmark: tb('CAMEL-AI', 55, '46.5% +/- 2.1', 'Claude Sonnet 4.5', '2025-12-11', 'CAMEL-AI'),
    comparison: {
      formFactor: '多智能体开源框架 / Agent',
      deployment: '混合',
      models: '取决于接入的模型 provider',
      pricing: '开源；运行成本由接入模型与基础设施决定',
      openSource: '开源',
      focus: '适合研究多 agent 协作如何迁移到 coding agent 场景'
    }
  },
  {
    id: 'mini-swe-agent',
    name: 'Mini-SWE-Agent',
    logo: '🧱',
    description: 'Mini-SWE-Agent 是面向软件工程任务的轻量开源 agent，可作为复现实验和二开的起点。',
    features: [
      '轻量实现，便于阅读和改造',
      '专注软件工程类任务',
      '适合教学、实验和 benchmark 复现',
      'GitHub 可直接查看实现',
      '容易和其他开源 agent 做对照',
      '在榜单中也有实际成绩'
    ],
    category: 'Coding',
    website: 'https://github.com/SWE-agent/mini-swe-agent',
    tags: ['Open Source', 'SWE', 'Lightweight'],
    isNew: true,
    benchmark: tb('Mini-SWE-Agent', 65, '42.5% +/- 1.9', 'Claude Sonnet 4.5', '2025-12-11', 'Princeton Language + Intelligence'),
    comparison: {
      formFactor: '轻量开源 SWE Agent',
      deployment: '本地',
      models: '取决于接入模型与实验配置',
      pricing: '开源；模型费用由 provider 决定',
      openSource: '开源',
      focus: '适合想从更小、更易懂的 agent 实现开始做实验的人'
    }
  },
  {
    id: 'dakou-agent',
    name: 'Dakou Agent',
    logo: '🚪',
    description: 'Dakou Agent 是面向软件工程的产品化代理路线，在 Terminal-Bench 2.0 榜单上也有公开提交。',
    features: [
      '产品站点已公开',
      '强调代码任务与工程交付',
      '适合关注新兴商业 agent',
      '榜单成绩可作为能力参考',
      '更接近产品化而非纯论文',
      '值得和传统 IDE agent 一起比较'
    ],
    category: 'Coding',
    website: 'https://dakou.ai/',
    tags: ['Product', 'Terminal-Bench 2.0', 'Software Engineering'],
    isNew: true,
    benchmark: tb('Dakou Agent', 92, '27.2% +/- 1.8', 'Qwen3 Coder 480B', '2026-03-11', 'Dakou AI'),
    comparison: {
      formFactor: '产品化软件工程 Agent',
      deployment: '混合',
      models: '官方未完整披露，榜单中有 Gemini 2.5 Pro 等配置',
      pricing: '公开定价未完整披露',
      openSource: '闭源',
      focus: '适合关注新一代产品化 coding agent 的补充选项'
    }
  },
  {
    id: 'simple-codex',
    name: 'Simple Codex',
    logo: '△',
    description: 'Simple Codex 是 Terminal-Bench 2.0 榜单中的基线型 coding agent，公开资料目前主要来自榜单。',
    features: [
      '更像 benchmark baseline 而非完整商业产品',
      '有助于理解 Codex 系列不同代理形态的差异',
      '便于做榜单内对照',
      '公开产品化信息较少',
      '适合作为研究参考项',
      '补齐榜单时不应遗漏'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Baseline', 'Benchmark'],
    isNew: true,
    benchmark: tb('Simple Codex', 8, '75.1% +/- 2.1', 'GPT-5.3-Codex', '2026-03-11', 'OpenAI'),
    comparison: {
      formFactor: 'Benchmark Baseline Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究 / 基线提交，未见独立商业定价',
      openSource: '闭源',
      focus: '适合作为 Codex 路线在 benchmark 中的基线对照'
    }
  },
  {
    id: 'spoox-m',
    name: 'spoox-m',
    logo: '🕶️',
    description: 'spoox-m 是 Terminal-Bench 2.0 榜单中的长尾 coding agent，目前公开信息主要来自榜单本身。',
    features: [
      '榜单中有独立提交记录',
      '当前公开产品资料较少',
      '适合作为长尾对照样本',
      '有助于把榜单 agent 名单补齐',
      '更偏 benchmark 观察对象',
      '后续若有项目页可继续补全'
    ],
    category: 'Coding',
    website: 'https://www.tbench.ai/leaderboard/terminal-bench/2.0',
    tags: ['Terminal-Bench 2.0', 'Long Tail', 'Benchmark'],
    isNew: true,
    benchmark: tb('spoox-m', 79, '34.8% +/- 1.7', 'GPT-5 Mini', '2026-03-11', 'spoox-m'),
    comparison: {
      formFactor: 'Benchmark Agent',
      deployment: '本地',
      models: '榜单公开模型配置为主',
      pricing: '研究原型 / 未公开',
      openSource: '闭源',
      focus: '适合把 Terminal-Bench 2.0 的长尾参赛 agent 也系统性纳入库中'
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
