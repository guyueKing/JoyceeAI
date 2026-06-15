import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import HomeView from '@/views/HomeView.vue'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'

const translations = vi.hoisted(() => ({
  'home.eyebrow': 'Built for AI developers',
  'home.heroTitle': 'Leading models, one reliable gateway.',
  'home.heroDescription': 'Connect Claude, Codex, Gemini, and OpenAI-compatible clients.',
  'home.getStarted': 'Get Started',
  'home.goToDashboard': 'Go to Dashboard',
  'home.dashboard': 'Dashboard',
  'home.login': 'Login',
  'home.viewDocs': 'View Documentation',
  'home.docs': 'Docs',
  'home.switchToLight': 'Switch to Light Mode',
  'home.switchToDark': 'Switch to Dark Mode',
  'home.providers.label': 'Compatible ecosystems',
  'home.quickstart.eyebrow': 'Quick start',
  'home.quickstart.title': 'Ship your first request in minutes',
  'home.quickstart.description': 'Use your Joycee AI key.',
  'home.features.unifiedGateway': 'Unified access',
  'home.features.unifiedGatewayDesc': 'One endpoint.',
  'home.features.multiAccount': 'Stable routing',
  'home.features.multiAccountDesc': 'Reliable routing.',
  'home.features.balanceQuota': 'Transparent usage',
  'home.features.balanceQuotaDesc': 'Clear billing.',
  'home.cta.title': 'Build with fewer boundaries.',
  'home.cta.description': 'Start now.',
  'home.cta.button': 'Create account',
  'home.footer.allRightsReserved': 'All rights reserved.'
}))

vi.mock('vue-i18n', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-i18n')>()
  return {
    ...actual,
    useI18n: () => ({
      t: (key: keyof typeof translations) => translations[key] || key
    })
  }
})

function mountHome() {
  return mount(HomeView, {
    global: {
      stubs: {
        RouterLink: {
          props: ['to'],
          template: '<a :data-to="to"><slot /></a>'
        },
        LocaleSwitcher: true,
        Icon: true
      }
    }
  })
}

describe('HomeView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false })))

    const appStore = useAppStore()
    appStore.publicSettingsLoaded = true
    vi.spyOn(appStore, 'fetchPublicSettings').mockResolvedValue(null)

    const authStore = useAuthStore()
    vi.spyOn(authStore, 'checkAuth').mockImplementation(() => undefined)
  })

  it('renders Joycee AI defaults and the public API endpoint', () => {
    const wrapper = mountHome()

    expect(wrapper.get('[data-testid="home-brand"]').text()).toContain('Joycee AI')
    expect(wrapper.get('[data-testid="home-title"]').text()).toBe('Leading models, one reliable gateway.')
    expect(wrapper.get('[data-testid="api-endpoint"]').text()).toContain('https://joycee.xyz/v1/messages')
    expect(wrapper.get('[data-testid="primary-cta"]').attributes('data-to')).toBe('/login')
  })

  it('uses configured branding and API base URL', () => {
    const appStore = useAppStore()
    appStore.cachedPublicSettings = {
      site_name: 'Custom Gateway',
      site_subtitle: 'Custom subtitle',
      site_logo: '/custom.svg',
      api_base_url: 'https://api.custom.test'
    } as never

    const wrapper = mountHome()

    expect(wrapper.get('[data-testid="home-brand"]').text()).toContain('Custom Gateway')
    expect(wrapper.get('[data-testid="home-logo"]').attributes('src')).toBe('/custom.svg')
    expect(wrapper.get('[data-testid="home-subtitle"]').text()).toBe('Custom subtitle')
    expect(wrapper.get('[data-testid="api-endpoint"]').text()).toContain('https://api.custom.test/v1/messages')
  })

  it('routes authenticated administrators to the admin dashboard', () => {
    const authStore = useAuthStore()
    authStore.$patch({
      token: 'token',
      user: {
        id: 1,
        username: 'admin',
        email: 'admin@joycee.xyz',
        role: 'admin',
        balance: 0,
        concurrency: 1,
        status: 'active',
        allowed_groups: null,
        balance_notify_enabled: false,
        balance_notify_threshold: null,
        balance_notify_extra_emails: [],
        created_at: '',
        updated_at: ''
      }
    })

    const wrapper = mountHome()

    expect(wrapper.get('[data-testid="primary-cta"]').attributes('data-to')).toBe('/admin/dashboard')
  })
})
