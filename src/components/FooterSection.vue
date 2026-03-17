<script setup lang="ts">
const footerLinks = {
  product: {
    title: '产品',
    links: [
      { label: '横向对比', href: '#compare' },
      { label: 'Agent 列表', href: '#agents' },
      { label: '提交产品', href: '#' }
    ]
  },
  categories: {
    title: '分类',
    links: [
      { label: 'Coding', href: '#agents' },
      { label: 'Full-Stack', href: '#agents' },
      { label: 'General', href: '#agents' },
      { label: 'UI/UX', href: '#agents' }
    ]
  },
  about: {
    title: '关于',
    links: [
      { label: '关于我们', href: '#' },
      { label: '联系我们', href: '#' },
      { label: '加入我们', href: '#' }
    ]
  }
}

const socialLinks = [
  {
    name: 'Twitter',
    href: '#',
    icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
  },
  {
    name: 'GitHub',
    href: '#',
    icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z'
  }
]
</script>

<template>
  <footer class="relative pt-16 pb-8">
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div class="col-span-2">
          <a href="#hero" class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center">
              <span class="text-white font-bold text-xl">🤖</span>
            </div>
            <span class="text-xl font-bold text-white">Pina<span class="text-cyan-400">Pia</span></span>
          </a>
          <p class="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
            收录更多 coding agents，并提供价格、模型、部署形态的横向比较，帮你更快筛产品。
          </p>

          <div class="flex gap-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              class="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
              :aria-label="social.name"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path :d="social.icon" />
              </svg>
            </a>
          </div>
        </div>

        <div v-for="section in footerLinks" :key="section.title">
          <h4 class="text-white font-semibold mb-4">{{ section.title }}</h4>
          <ul class="space-y-3">
            <li v-for="link in section.links" :key="link.label">
              <a
                :href="link.href"
                class="text-white/40 text-sm hover:text-cyan-400 transition-colors duration-300"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
        <p class="text-white/30 text-sm">
          © {{ new Date().getFullYear() }} PinaPia. Coding Agent Radar.
        </p>
        <div class="flex items-center gap-2 text-white/30 text-sm">
          <span>Made with</span>
          <span class="text-cyan-400">🤖</span>
          <span>AI</span>
        </div>
      </div>
    </div>
  </footer>
</template>
