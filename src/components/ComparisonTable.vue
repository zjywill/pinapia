<script setup lang="ts">
import type { ComparedAgent } from '../data/agents'

const props = defineProps<{
  agents: ComparedAgent[]
  lastUpdated: string
}>()

const getBadgeClass = (value: ComparedAgent['comparison']['openSource'] | ComparedAgent['comparison']['deployment']) => {
  if (value === '开源' || value === '本地') {
    return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/20'
  }

  if (value === '混合' || value === '源码可见') {
    return 'bg-amber-500/15 text-amber-300 border-amber-400/20'
  }

  return 'bg-cyan-500/15 text-cyan-300 border-cyan-400/20'
}

const getBenchmarkRankLabel = (agent: ComparedAgent) => {
  return agent.benchmark ? `#${agent.benchmark.bestRank}` : '—'
}
</script>

<template>
  <section id="compare" class="relative py-20">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
        <div class="max-w-3xl">
          <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-300 mb-5">
            <span class="w-2 h-2 rounded-full bg-cyan-400" />
            Coding Agent 横向对比
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
            一屏比较价格、模型、部署形态和 benchmark
          </h2>
          <p class="text-white/60 leading-relaxed max-w-2xl">
            表格聚焦更偏开发场景的 coding agents，方便快速比较谁适合 CLI、谁更偏 IDE，以及谁在 Terminal-Bench 2.0 上跑出过公开成绩。
          </p>
        </div>

        <div class="glass rounded-2xl px-5 py-4 max-w-lg">
          <div class="text-xs uppercase tracking-[0.22em] text-white/35 mb-2">Data Note</div>
          <p class="text-sm text-white/65 leading-relaxed">
            数据按官方公开页面整理，最近校对日期 {{ lastUpdated }}。Terminal-Bench 2.0 取每个 agent 当前可见最佳成绩，价格仍建议去官网二次核对。
          </p>
        </div>
      </div>

      <div class="glass rounded-[28px] overflow-hidden border border-white/10 shadow-[0_24px_80px_rgba(9,13,30,0.45)]">
        <div class="overflow-x-auto">
          <table class="min-w-[1640px] w-full border-collapse">
            <thead>
              <tr class="bg-white/[0.03] text-left">
                <th class="sticky left-0 z-20 bg-[#0f1320] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                  产品
                </th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">TB 排名</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">TB 分数</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">TB 最佳配置</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">形态</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">部署</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">模型</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">价格</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">开源</th>
                <th class="px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">适合场景</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="agent in props.agents"
                :key="agent.id"
                class="group border-t border-white/8 transition-colors hover:bg-white/[0.025]"
              >
                <td class="sticky left-0 z-10 bg-[#0d111c]/95 px-6 py-5 backdrop-blur-xl">
                  <div class="flex items-start gap-3 min-w-[250px]">
                    <div class="w-11 h-11 rounded-2xl bg-white/6 border border-white/8 flex items-center justify-center text-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                      {{ agent.logo }}
                    </div>
                    <div>
                      <div class="flex items-center gap-2 mb-1">
                        <a
                          :href="agent.website"
                          target="_blank"
                          rel="noreferrer"
                          class="text-white font-semibold hover:text-cyan-300 transition-colors"
                        >
                          {{ agent.name }}
                        </a>
                        <span
                          v-if="agent.isNew"
                          class="px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/20 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300"
                        >
                          New
                        </span>
                      </div>
                      <p
                        v-if="agent.benchmark"
                        class="text-[11px] uppercase tracking-[0.18em] text-cyan-300/80 mb-1"
                      >
                        {{ agent.benchmark.suite }}
                        <span v-if="agent.benchmark.trackedAs !== agent.name"> · {{ agent.benchmark.trackedAs }}</span>
                      </p>
                      <p class="text-sm text-white/45 leading-relaxed max-w-[240px]">
                        {{ agent.description }}
                      </p>
                    </div>
                  </div>
                </td>
                <td class="px-5 py-5 align-top min-w-[120px]">
                  <div
                    :class="[
                      'inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-semibold',
                      agent.benchmark
                        ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/20'
                        : 'bg-white/5 text-white/35 border-white/10'
                    ]"
                  >
                    {{ getBenchmarkRankLabel(agent) }}
                  </div>
                </td>
                <td class="px-5 py-5 align-top text-sm text-white/70 min-w-[150px] leading-relaxed">
                  <template v-if="agent.benchmark">
                    {{ agent.benchmark.bestScore }}
                  </template>
                  <span v-else class="text-white/30">未公开</span>
                </td>
                <td class="px-5 py-5 align-top text-sm text-white/70 min-w-[260px] leading-relaxed">
                  <template v-if="agent.benchmark">
                    <div>{{ agent.benchmark.bestModel }}</div>
                    <div class="text-xs text-white/40 mt-2">
                      {{ agent.benchmark.runDate }} · {{ agent.benchmark.agentOrg }}
                    </div>
                  </template>
                  <span v-else class="text-white/30">当前未见公开提交</span>
                </td>
                <td class="px-5 py-5 align-top text-sm text-white/75 min-w-[180px] leading-relaxed">
                  {{ agent.comparison.formFactor }}
                </td>
                <td class="px-5 py-5 align-top min-w-[120px]">
                  <span
                    :class="[
                      'inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-medium',
                      getBadgeClass(agent.comparison.deployment)
                    ]"
                  >
                    {{ agent.comparison.deployment }}
                  </span>
                </td>
                <td class="px-5 py-5 align-top text-sm text-white/70 min-w-[260px] leading-relaxed">
                  {{ agent.comparison.models }}
                </td>
                <td class="px-5 py-5 align-top text-sm text-white/70 min-w-[260px] leading-relaxed">
                  {{ agent.comparison.pricing }}
                </td>
                <td class="px-5 py-5 align-top min-w-[120px]">
                  <span
                    :class="[
                      'inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-medium',
                      getBadgeClass(agent.comparison.openSource)
                    ]"
                  >
                    {{ agent.comparison.openSource }}
                  </span>
                </td>
                <td class="px-5 py-5 align-top text-sm text-white/70 min-w-[260px] leading-relaxed">
                  {{ agent.comparison.focus }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="props.agents.length === 0" class="mt-8 glass rounded-2xl p-8 text-center">
        <div class="text-4xl mb-3">🧭</div>
        <h3 class="text-lg font-semibold text-white mb-2">当前搜索没有匹配到 coding agent</h3>
        <p class="text-white/55 text-sm">试试输入产品名、模型名，或者直接搜 CLI / IDE / Open Source。</p>
      </div>
    </div>
  </section>
</template>
