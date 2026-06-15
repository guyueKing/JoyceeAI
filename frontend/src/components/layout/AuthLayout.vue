<template>
  <div class="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-dark-950">
    <div class="pointer-events-none absolute inset-0">
      <div class="auth-grid absolute inset-0"></div>
      <div class="absolute -right-28 -top-32 h-80 w-80 rounded-full bg-primary-500/15 blur-3xl"></div>
      <div class="absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"></div>
    </div>

    <div class="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl lg:grid-cols-[1.02fr_0.98fr]">
      <section class="hidden border-r border-slate-200/70 px-12 py-14 lg:flex lg:flex-col lg:justify-between dark:border-dark-800/70">
        <div data-testid="auth-brand" class="flex items-center gap-3">
          <img
            data-testid="auth-logo"
            :src="siteLogo"
            :alt="`${siteName} logo`"
            class="h-12 w-12 rounded-2xl object-contain shadow-glow"
          />
          <div>
            <h1 class="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              {{ siteName }}
            </h1>
            <p class="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-dark-400">
              Intelligent Gateway
            </p>
          </div>
        </div>

        <div class="max-w-xl pb-12">
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/80 px-4 py-2 text-xs font-semibold text-primary-700 dark:border-primary-800/60 dark:bg-primary-950/40 dark:text-primary-300">
            <span aria-hidden="true">✦</span>
            Joycee AI
          </div>
          <h2 class="text-5xl font-bold leading-[1.08] tracking-[-0.05em] text-slate-950 dark:text-white">
            Welcome back.<br />
            Keep creating.
          </h2>
          <p
            data-testid="auth-subtitle"
            class="mt-6 max-w-lg text-base leading-8 text-slate-600 dark:text-dark-300"
          >
            {{ siteSubtitle }}
          </p>

          <div class="mt-10 grid max-w-lg grid-cols-3 gap-3">
            <div v-for="item in highlights" :key="item" class="rounded-xl border border-slate-200/80 bg-white/65 px-4 py-3 text-xs font-semibold text-slate-600 backdrop-blur dark:border-dark-700/60 dark:bg-dark-900/60 dark:text-dark-300">
              {{ item }}
            </div>
          </div>
        </div>

        <p class="text-xs text-slate-400 dark:text-dark-500">
          &copy; {{ currentYear }} {{ siteName }}. All rights reserved.
        </p>
      </section>

      <section class="flex min-h-screen items-center justify-center px-4 py-8 sm:px-8 lg:px-12">
        <div class="w-full max-w-md">
          <div data-testid="auth-brand" class="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <img
              data-testid="auth-logo"
              :src="siteLogo"
              :alt="`${siteName} logo`"
              class="h-12 w-12 rounded-2xl object-contain shadow-glow"
            />
            <div>
              <h1 class="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                {{ siteName }}
              </h1>
              <p
                data-testid="auth-subtitle"
                class="mt-0.5 text-xs text-slate-500 dark:text-dark-400"
              >
                {{ siteSubtitle }}
              </p>
            </div>
          </div>

          <div class="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur-xl sm:p-8 dark:border-dark-700/60 dark:bg-dark-900/82 dark:shadow-black/25">
            <slot />
          </div>

          <div class="mt-6 text-center text-sm text-slate-500 dark:text-dark-400">
            <slot name="footer" />
          </div>

          <p class="mt-8 text-center text-xs text-slate-400 lg:hidden dark:text-dark-500">
            &copy; {{ currentYear }} {{ siteName }}. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAppStore } from '@/stores'
import { DEFAULT_BRAND } from '@/config/brand'
import { sanitizeUrl } from '@/utils/url'

const appStore = useAppStore()

const siteName = computed(
  () => appStore.cachedPublicSettings?.site_name || appStore.siteName || DEFAULT_BRAND.name
)
const siteLogo = computed(() =>
  sanitizeUrl(
    appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || DEFAULT_BRAND.logoUrl,
    { allowRelative: true, allowDataUrl: true }
  )
)
const siteSubtitle = computed(
  () => appStore.cachedPublicSettings?.site_subtitle || DEFAULT_BRAND.subtitle
)
const currentYear = new Date().getFullYear()
const highlights = ['Unified API', 'Stable routing', 'Clear usage']

onMounted(() => {
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
})
</script>

<style scoped>
.auth-grid {
  background-image:
    linear-gradient(rgba(124, 58, 237, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(124, 58, 237, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: linear-gradient(to bottom right, black, transparent 78%);
}
</style>
