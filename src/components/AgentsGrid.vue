<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import gsap from 'gsap'
import type { Agent } from '../data/agents'

const props = defineProps<{
  agents: Agent[]
  categories: readonly string[]
  selectedCategory: string
}>()

const emit = defineEmits<{
  (e: 'categoryChange', category: string): void
}>()

const handleCategoryClick = (category: string) => {
  emit('categoryChange', category)
}

const handleVisitWebsite = (website: string) => {
  window.open(website, '_blank', 'noopener,noreferrer')
}

const animateCards = () => {
  const cards = document.querySelectorAll('.agent-card')

  gsap.from(cards, {
    opacity: 0,
    y: 24,
    duration: 0.45,
    stagger: 0.04,
    ease: 'power2.out',
    clearProps: 'all'
  })
}

onMounted(() => {
  animateCards()
})

watch(
  () => props.agents.map((agent) => agent.id).join(','),
  async () => {
    await nextTick()
    animateCards()
  }
)
</script>

<template>
  <section id="agents" class="relative py-16">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col gap-6 mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-300 mb-4">
            <span class="w-2 h-2 rounded-full bg-cyan-400" />
            Agent Gallery
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold text-white mb-3">详细卡片库</h2>
          <p class="text-white/60 max-w-2xl leading-relaxed">
            上面先筛大方向，这里再看每个产品的介绍、标签和亮点。分类筛选适合粗排，搜索适合精确找产品或模型。
          </p>
        </div>

        <div class="glass rounded-2xl px-5 py-4 self-start lg:self-auto">
          <div class="text-xs uppercase tracking-[0.22em] text-white/35 mb-2">Results</div>
          <div class="text-3xl font-bold text-white">{{ agents.length }}</div>
          <p class="text-sm text-white/55 mt-1">当前筛选结果</p>
        </div>
      </div>

      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button
          v-for="category in categories"
          :key="category"
          @click="handleCategoryClick(category)"
          :class="[
            'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border',
            selectedCategory === category
              ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-transparent shadow-[0_12px_32px_rgba(6,182,212,0.25)]'
              : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border-white/10'
          ]"
        >
          {{ category }}
        </button>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="agent in agents"
          :key="agent.id"
          class="agent-card group relative glass rounded-2xl p-6 card-hover overflow-hidden"
        >
          <div
            v-if="agent.isNew"
            class="absolute top-4 right-4 px-2 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-xs font-bold text-white"
          >
            NEW
          </div>

          <div class="flex items-start gap-4 mb-4 pr-12">
            <div class="text-4xl">{{ agent.logo }}</div>
            <div class="flex-1 min-w-0">
              <h3 class="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                {{ agent.name }}
              </h3>
              <div class="flex flex-wrap gap-2 mt-2">
                <span class="px-2 py-0.5 rounded bg-cyan-500/10 text-xs text-cyan-300 border border-cyan-400/10">
                  {{ agent.category }}
                </span>
                <span
                  v-for="tag in agent.tags.slice(0, 2)"
                  :key="tag"
                  class="px-2 py-0.5 rounded bg-white/5 text-xs text-white/50"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>

          <p class="text-white/60 text-sm leading-relaxed mb-4 line-clamp-3">
            {{ agent.description }}
          </p>

          <div
            v-if="agent.benchmark"
            class="mb-4 rounded-2xl border border-cyan-400/15 bg-cyan-500/8 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            <div class="flex items-center justify-between gap-3 mb-2">
              <div class="text-[11px] uppercase tracking-[0.18em] text-cyan-300/85">
                {{ agent.benchmark.suite }}
              </div>
              <div class="text-sm font-semibold text-white">
                #{{ agent.benchmark.bestRank }}
              </div>
            </div>
            <div class="flex items-end justify-between gap-3">
              <div class="text-base font-semibold text-white">
                {{ agent.benchmark.bestScore }}
              </div>
              <div
                v-if="agent.benchmark.trackedAs !== agent.name"
                class="text-[11px] text-right text-cyan-100/60"
              >
                榜单名称：{{ agent.benchmark.trackedAs }}
              </div>
            </div>
            <p class="text-xs text-white/55 mt-2 line-clamp-2">
              {{ agent.benchmark.bestModel }} · {{ agent.benchmark.runDate }} · {{ agent.benchmark.agentOrg }}
            </p>
          </div>

          <div v-if="agent.comparison" class="grid grid-cols-2 gap-3 mb-5">
            <div class="rounded-xl bg-white/5 border border-white/8 p-3">
              <div class="text-[11px] uppercase tracking-[0.18em] text-white/35 mb-1">Price</div>
              <p class="text-sm text-white/70 line-clamp-2">{{ agent.comparison.pricing }}</p>
            </div>
            <div class="rounded-xl bg-white/5 border border-white/8 p-3">
              <div class="text-[11px] uppercase tracking-[0.18em] text-white/35 mb-1">Models</div>
              <p class="text-sm text-white/70 line-clamp-2">{{ agent.comparison.models }}</p>
            </div>
          </div>

          <div v-if="agent.comparison" class="flex flex-wrap gap-2 mb-5">
            <span class="px-3 py-1 rounded-full bg-white/5 text-xs text-white/60 border border-white/8">
              {{ agent.comparison.formFactor }}
            </span>
            <span class="px-3 py-1 rounded-full bg-white/5 text-xs text-white/60 border border-white/8">
              {{ agent.comparison.deployment }}
            </span>
            <span class="px-3 py-1 rounded-full bg-white/5 text-xs text-white/60 border border-white/8">
              {{ agent.comparison.openSource }}
            </span>
          </div>

          <div class="space-y-2 mb-6">
            <div
              v-for="feature in agent.features.slice(0, 3)"
              :key="feature"
              class="flex items-center gap-2 text-sm text-white/50"
            >
              <svg class="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span class="truncate">{{ feature }}</span>
            </div>
          </div>

          <div class="flex gap-3">
            <button
              @click="handleVisitWebsite(agent.website)"
              class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              访问官网
            </button>
          </div>

          <div class="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
        </div>
      </div>

      <div v-if="agents.length === 0" class="text-center py-20">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-xl font-bold text-white mb-2">没有找到匹配的 Agent</h3>
        <p class="text-white/50">试试其他关键词或分类</p>
      </div>
    </div>
  </section>
</template>
