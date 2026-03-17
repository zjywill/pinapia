<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'

const props = defineProps<{
  searchQuery: string
  totalAgents: number
  codingAgents: number
  comparisonDimensions: number
  lastUpdated: string
}>()

const emit = defineEmits<{
  (e: 'search', query: string): void
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('search', target.value)
}

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.from('.hero-title', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.3
  })
    .from('.hero-subtitle', {
      opacity: 0,
      y: 30,
      duration: 0.8
    }, '-=0.5')
    .from('.hero-search', {
      opacity: 0,
      y: 20,
      duration: 0.6
    }, '-=0.4')
    .from('.hero-cta', {
      opacity: 0,
      y: 20,
      duration: 0.6
    }, '-=0.4')
    .from('.hero-stats', {
      opacity: 0,
      y: 20,
      duration: 0.6
    }, '-=0.3')
})
</script>

<template>
  <section
    id="hero"
    class="relative min-h-[70vh] flex items-center justify-center pt-24 pb-12 overflow-hidden"
  >
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px]" />
    </div>

    <div class="relative z-10 max-w-5xl mx-auto px-6 text-center">
      <div class="hero-title">
        <span class="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-400 mb-6">
          Coding Agent Radar 2026
        </span>
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-4">
          <span class="text-white">把主流</span>
          <span class="text-gradient-cyber"> Coding Agents</span>
          <span class="text-white"> 一次看清</span>
        </h1>
      </div>

      <p class="hero-subtitle text-lg sm:text-xl text-white/60 max-w-3xl mx-auto mb-8 leading-relaxed">
        不只收录产品卡片，现在还能直接横向比较价格、模型、部署方式、适用场景和 Terminal-Bench 2.0 的公开成绩。
        <br class="hidden sm:block" />
        先用表格筛一轮，再往下看详细卡片，会更快找到适合你的 agent。
      </p>

      <div class="hero-search max-w-2xl mx-auto mb-6">
        <div class="relative">
          <svg
            class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            :value="props.searchQuery"
            @input="handleInput"
            placeholder="搜索产品、模型、榜单字段或关键词，例如 Codex CLI、#1、GPT-5.4..."
            class="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-cyan-500/50 transition-colors backdrop-blur-sm"
          />
        </div>
      </div>

      <div class="hero-cta flex flex-wrap items-center justify-center gap-4 mb-12">
        <a href="#compare" class="btn-primary">
          <span>先看横向对比</span>
        </a>
        <a
          href="#agents"
          class="px-6 py-4 rounded-2xl border border-white/10 bg-white/5 text-white/80 font-medium hover:bg-white/10 hover:text-white transition-colors"
        >
          浏览全部卡片
        </a>
      </div>

      <div class="hero-stats flex flex-wrap justify-center gap-4 sm:gap-6 text-center">
        <div class="glass rounded-2xl px-6 py-4 min-w-[140px]">
          <div class="text-3xl font-bold text-white">{{ props.totalAgents }}</div>
          <div class="text-sm text-white/50 mt-1">收录产品</div>
        </div>
        <div class="glass rounded-2xl px-6 py-4 min-w-[140px]">
          <div class="text-3xl font-bold text-white">{{ props.codingAgents }}</div>
          <div class="text-sm text-white/50 mt-1">Coding Agent</div>
        </div>
        <div class="glass rounded-2xl px-6 py-4 min-w-[140px]">
          <div class="text-3xl font-bold text-white">{{ props.comparisonDimensions }}</div>
          <div class="text-sm text-white/50 mt-1">对比维度</div>
        </div>
        <div class="glass rounded-2xl px-6 py-4 min-w-[140px]">
          <div class="text-3xl font-bold text-white">{{ props.lastUpdated }}</div>
          <div class="text-sm text-white/50 mt-1">最近校对</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.text-gradient-cyber {
  background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
