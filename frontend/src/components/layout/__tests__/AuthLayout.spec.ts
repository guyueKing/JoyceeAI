import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import { useAppStore } from '@/stores/app'

function mountLayout() {
  return mount(AuthLayout, {
    slots: {
      default: '<div data-testid="auth-content">Login form</div>',
      footer: '<a data-testid="auth-footer">Create account</a>'
    }
  })
}

describe('AuthLayout', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    const appStore = useAppStore()
    appStore.publicSettingsLoaded = true
  })

  it('renders Joycee AI defaults and both slots', () => {
    const wrapper = mountLayout()

    expect(wrapper.get('[data-testid="auth-brand"]').text()).toContain('Joycee AI')
    expect(wrapper.get('[data-testid="auth-logo"]').attributes('src')).toBe('/logo.svg')
    expect(wrapper.get('[data-testid="auth-subtitle"]').text()).toBe('Leading models, one reliable gateway.')
    expect(wrapper.get('[data-testid="auth-content"]').text()).toBe('Login form')
    expect(wrapper.get('[data-testid="auth-footer"]').text()).toBe('Create account')
  })

  it('keeps configured branding authoritative', () => {
    const appStore = useAppStore()
    appStore.cachedPublicSettings = {
      site_name: 'Custom AI',
      site_logo: '/custom-logo.svg',
      site_subtitle: 'Custom gateway'
    } as never

    const wrapper = mountLayout()

    expect(wrapper.get('[data-testid="auth-brand"]').text()).toContain('Custom AI')
    expect(wrapper.get('[data-testid="auth-logo"]').attributes('src')).toBe('/custom-logo.svg')
    expect(wrapper.get('[data-testid="auth-subtitle"]').text()).toBe('Custom gateway')
  })
})
