<script setup lang="ts">
import { computed, ref } from 'vue'
import NavigationBar from './components/NavigationBar.vue'
import HeroSection from './components/HeroSection.vue'
import AgentsGrid from './components/AgentsGrid.vue'
import ComparisonTable from './components/ComparisonTable.vue'
import FooterSection from './components/FooterSection.vue'
import {
  agents,
  categories,
  comparisonAgents,
  codingAgentCount,
  dataVerifiedAt,
  totalAgentCount
} from './data/agents'
import type { Agent } from './data/agents'

const selectedCategory = ref('All')
const searchQuery = ref('')

const matchesAgent = (agent: Agent, query: string) => {
  const normalized = query.trim().toLowerCase()

  if (!normalized) {
    return true
  }

  const comparisonText = agent.comparison
    ? [
        agent.comparison.formFactor,
        agent.comparison.deployment,
        agent.comparison.models,
        agent.comparison.pricing,
        agent.comparison.openSource,
        agent.comparison.focus
      ].join(' ')
    : ''

  const benchmarkText = agent.benchmark
    ? [
        agent.benchmark.suite,
        agent.benchmark.trackedAs,
        `#${agent.benchmark.bestRank}`,
        agent.benchmark.bestScore,
        agent.benchmark.bestModel,
        agent.benchmark.runDate,
        agent.benchmark.agentOrg
      ].join(' ')
    : ''

  return [agent.name, agent.description, ...agent.tags, ...agent.features, comparisonText, benchmarkText]
    .join(' ')
    .toLowerCase()
    .includes(normalized)
}

const filteredAgents = computed(() => {
  return agents.filter((agent) => {
    const matchesCategory = selectedCategory.value === 'All' || agent.category === selectedCategory.value
    return matchesCategory && matchesAgent(agent, searchQuery.value)
  })
})

const filteredComparisonAgents = computed(() => {
  return comparisonAgents.filter((agent) => matchesAgent(agent, searchQuery.value))
})

const handleSearch = (query: string) => {
  searchQuery.value = query
}

const handleCategoryChange = (category: string) => {
  selectedCategory.value = category
}

const lastUpdatedLabel = dataVerifiedAt.replace(/-/g, '.')
const comparisonDimensionCount = 9
</script>

<template>
  <div class="relative min-h-screen bg-dark-bg overflow-x-hidden">
    <NavigationBar />

    <main class="relative z-10">
      <HeroSection
        :search-query="searchQuery"
        :total-agents="totalAgentCount"
        :coding-agents="codingAgentCount"
        :comparison-dimensions="comparisonDimensionCount"
        :last-updated="lastUpdatedLabel"
        @search="handleSearch"
      />

      <ComparisonTable :agents="filteredComparisonAgents" :last-updated="dataVerifiedAt" />

      <AgentsGrid
        :agents="filteredAgents"
        :categories="categories"
        :selected-category="selectedCategory"
        @category-change="handleCategoryChange"
      />
    </main>

    <FooterSection />
  </div>
</template>
