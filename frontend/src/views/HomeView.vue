<template>
  <div v-if="homeContent" class="min-h-screen">
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <div v-else v-html="homeContent"></div>
  </div>

  <div
    v-else
    class="home-page relative flex min-h-screen flex-col overflow-hidden bg-slate-50 text-slate-950 dark:bg-dark-950 dark:text-white"
  >
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="home-glow home-glow-primary"></div>
      <div class="home-glow home-glow-secondary"></div>
      <div class="home-grid absolute inset-0"></div>
    </div>

    <header class="relative z-20 border-b border-slate-200/70 bg-white/55 backdrop-blur-xl dark:border-dark-800/70 dark:bg-dark-950/55">
      <nav class="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div data-testid="home-brand" class="flex items-center gap-3">
          <img
            data-testid="home-logo"
            :src="siteLogo"
            :alt="`${siteName} logo`"
            class="h-10 w-10 rounded-xl object-contain shadow-glow"
          />
          <div>
            <div class="text-base font-bold tracking-tight sm:text-lg">
              {{ siteName }}
            </div>
            <div class="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:block dark:text-dark-400">
              Intelligent Gateway
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 sm:gap-2">
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="home-icon-button"
            :title="t('home.viewDocs')"
          >
            <Icon name="book" size="sm" />
          </a>
          <LocaleSwitcher />
          <button
            type="button"
            class="home-icon-button"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon :name="isDark ? 'sun' : 'moon'" size="sm" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="ml-1 inline-flex items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700 dark:border-dark-700 dark:bg-dark-900 dark:text-dark-200 dark:hover:border-primary-700 dark:hover:text-white"
          >
            {{ isAuthenticated ? t('home.dashboard') : t('home.login') }}
          </router-link>
        </div>
      </nav>
    </header>

    <main class="relative z-10 flex-1">
      <section class="mx-auto max-w-7xl px-5 pb-20 pt-20 text-center sm:px-8 sm:pt-28 lg:pb-28 lg:pt-36">
        <div class="mx-auto max-w-4xl">
          <div class="mb-7 inline-flex items-center gap-2 rounded-full border border-primary-200/80 bg-primary-50/80 px-4 py-2 text-xs font-semibold text-primary-700 shadow-sm dark:border-primary-800/60 dark:bg-primary-950/45 dark:text-primary-300">
            <span aria-hidden="true" class="text-base leading-none">✦</span>
            {{ t('home.eyebrow') }}
          </div>
          <h1
            data-testid="home-title"
            class="text-balance text-4xl font-bold leading-[1.06] tracking-[-0.05em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white"
          >
            {{ t('home.heroTitle') }}
          </h1>
          <p
            data-testid="home-subtitle"
            class="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-dark-300"
          >
            {{ siteSubtitle }}
          </p>
          <p class="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base dark:text-dark-400">
            {{ t('home.heroDescription') }}
          </p>

          <div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <router-link
              data-testid="primary-cta"
              :to="isAuthenticated ? dashboardPath : '/login'"
              class="btn btn-primary min-w-40 px-6 py-3 text-base"
            >
              {{ isAuthenticated ? t('home.goToDashboard') : t('home.getStarted') }}
              <Icon name="arrowRight" size="sm" />
            </router-link>
            <a
              v-if="docUrl"
              :href="docUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary min-w-40 px-6 py-3 text-base"
            >
              {{ t('home.docs') }}
            </a>
          </div>
        </div>

        <div class="mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-200/80 bg-white/65 px-5 py-4 shadow-glass backdrop-blur-xl dark:border-dark-700/60 dark:bg-dark-900/60">
          <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-dark-400">
            {{ t('home.providers.label') }}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold text-slate-500 dark:text-dark-300">
            <span>Claude</span>
            <span>Codex</span>
            <span>Gemini</span>
            <span>OpenAI Compatible</span>
          </div>
        </div>
      </section>

      <section class="border-y border-slate-200/70 bg-white/55 py-20 backdrop-blur-sm dark:border-dark-800/70 dark:bg-dark-950/35">
        <div class="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div class="text-left">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
              {{ t('home.quickstart.eyebrow') }}
            </p>
            <h2 class="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {{ t('home.quickstart.title') }}
            </h2>
            <p class="mt-5 max-w-xl text-base leading-8 text-slate-600 dark:text-dark-300">
              {{ t('home.quickstart.description') }}
            </p>
          </div>

          <div class="overflow-hidden rounded-2xl border border-dark-700 bg-dark-950 shadow-2xl shadow-primary-950/30">
            <div class="flex items-center justify-between border-b border-dark-800 bg-dark-900/80 px-5 py-3">
              <div class="flex gap-2" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-amber-300"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <span class="font-mono text-[11px] text-dark-400">quickstart.sh</span>
            </div>
            <pre class="overflow-x-auto p-6 text-left font-mono text-xs leading-7 text-slate-300 sm:text-sm"><code><span class="text-primary-300">curl</span> <span data-testid="api-endpoint" class="text-sky-300">{{ apiEndpoint }}</span> \
  -H <span class="text-amber-200">"Authorization: Bearer $JOYCEE_API_KEY"</span> \
  -H <span class="text-amber-200">"Content-Type: application/json"</span> \
  -d <span class="text-emerald-300">'{
    "model": "claude-sonnet",
    "messages": [{"role": "user", "content": "Hello"}]
  }'</span></code></pre>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div class="grid gap-5 md:grid-cols-3">
          <article
            v-for="feature in features"
            :key="feature.title"
            class="group rounded-2xl border border-slate-200/80 bg-white/75 p-7 shadow-card backdrop-blur-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-card-hover dark:border-dark-700/60 dark:bg-dark-900/70 dark:hover:border-primary-800"
          >
            <div class="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-700 ring-1 ring-primary-200 dark:bg-primary-900/35 dark:text-primary-300 dark:ring-primary-700/40">
              <Icon :name="feature.icon" size="md" />
            </div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">{{ feature.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-dark-300">{{ feature.description }}</p>
          </article>
        </div>

        <div class="relative mt-20 overflow-hidden rounded-3xl border border-primary-200/80 bg-primary-50 px-6 py-12 text-center shadow-glass sm:px-12 dark:border-primary-800/50 dark:bg-primary-950/35">
          <div class="absolute inset-0 bg-mesh-gradient opacity-70"></div>
          <div class="relative">
            <h2 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {{ t('home.cta.title') }}
            </h2>
            <p class="mx-auto mt-4 max-w-xl text-slate-600 dark:text-dark-300">
              {{ t('home.cta.description') }}
            </p>
            <router-link
              :to="isAuthenticated ? dashboardPath : '/login'"
              class="btn btn-primary mt-8 px-7 py-3 text-base"
            >
              {{ isAuthenticated ? t('home.goToDashboard') : t('home.cta.button') }}
              <Icon name="arrowRight" size="sm" />
            </router-link>
          </div>
        </div>
      </section>
    </main>

    <footer class="relative z-10 border-t border-slate-200/70 px-5 py-8 dark:border-dark-800/70">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row sm:text-left dark:text-dark-400">
        <p>&copy; {{ currentYear }} {{ siteName }}. {{ t('home.footer.allRightsReserved') }}</p>
        <div class="flex items-center gap-5">
          <a v-if="docUrl" :href="docUrl" target="_blank" rel="noopener noreferrer" class="transition hover:text-primary-600 dark:hover:text-primary-300">
            {{ t('home.docs') }}
          </a>
          <a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="transition hover:text-primary-600 dark:hover:text-primary-300">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore, useAuthStore } from '@/stores'
import { DEFAULT_BRAND } from '@/config/brand'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import Icon from '@/components/icons/Icon.vue'

const { t } = useI18n()
const authStore = useAuthStore()
const appStore = useAppStore()

const siteName = computed(
  () => appStore.cachedPublicSettings?.site_name || appStore.siteName || DEFAULT_BRAND.name
)
const siteLogo = computed(
  () => appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || DEFAULT_BRAND.logoUrl
)
const siteSubtitle = computed(
  () => appStore.cachedPublicSettings?.site_subtitle || DEFAULT_BRAND.subtitle
)
const docUrl = computed(() => appStore.cachedPublicSettings?.doc_url || appStore.docUrl || '')
const homeContent = computed(() => appStore.cachedPublicSettings?.home_content || '')
const apiBaseUrl = computed(
  () => appStore.cachedPublicSettings?.api_base_url || appStore.apiBaseUrl || DEFAULT_BRAND.publicBaseUrl
)
const apiEndpoint = computed(() => `${apiBaseUrl.value.replace(/\/$/, '')}/v1/messages`)
const isHomeContentUrl = computed(() => /^https?:\/\//.test(homeContent.value.trim()))

const isAuthenticated = computed(() => authStore.isAuthenticated)
const dashboardPath = computed(() => (authStore.isAdmin ? '/admin/dashboard' : '/dashboard'))
const isDark = ref(document.documentElement.classList.contains('dark'))
const currentYear = new Date().getFullYear()
const githubUrl = 'https://github.com/Wei-Shaw/sub2api'

const featureDefinitions = [
  {
    icon: 'server',
    titleKey: 'home.features.unifiedGateway',
    descriptionKey: 'home.features.unifiedGatewayDesc'
  },
  {
    icon: 'shield',
    titleKey: 'home.features.multiAccount',
    descriptionKey: 'home.features.multiAccountDesc'
  },
  {
    icon: 'chart',
    titleKey: 'home.features.balanceQuota',
    descriptionKey: 'home.features.balanceQuotaDesc'
  }
] as const

const features = computed(() =>
  featureDefinitions.map((feature) => ({
    icon: feature.icon,
    title: t(feature.titleKey),
    description: t(feature.descriptionKey)
  }))
)

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
}

onMounted(() => {
  initTheme()
  authStore.checkAuth()
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
})
</script>

<style scoped>
.home-page {
  isolation: isolate;
}

.home-grid {
  background-image:
    linear-gradient(rgba(124, 58, 237, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(124, 58, 237, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: linear-gradient(to bottom, black, transparent 72%);
}

.home-glow {
  position: absolute;
  border-radius: 9999px;
  filter: blur(90px);
}

.home-glow-primary {
  right: 8%;
  top: 5rem;
  height: 24rem;
  width: 24rem;
  background: rgba(124, 58, 237, 0.18);
}

.home-glow-secondary {
  left: -8rem;
  top: 28rem;
  height: 22rem;
  width: 22rem;
  background: rgba(79, 70, 229, 0.1);
}

.home-icon-button {
  @apply inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition;
  @apply hover:bg-white hover:text-primary-700 dark:text-dark-300 dark:hover:bg-dark-900 dark:hover:text-white;
}

.text-balance {
  text-wrap: balance;
}
</style>
