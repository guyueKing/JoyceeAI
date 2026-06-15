import { describe, expect, it } from 'vitest'
import { DEFAULT_BRAND } from '@/config/brand'

describe('DEFAULT_BRAND', () => {
  it('defines the Joycee AI public defaults', () => {
    expect(DEFAULT_BRAND).toEqual({
      name: 'Joycee AI',
      subtitle: 'Leading models, one reliable gateway.',
      domain: 'joycee.xyz',
      publicBaseUrl: 'https://joycee.xyz',
      logoUrl: '/logo.svg'
    })
  })
})
