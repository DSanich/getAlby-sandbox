import { render, RenderOptions } from '@testing-library/react'
import { ReactElement } from 'react'
import { vi } from 'vitest'
import { ThemeProvider } from '@/components/theme-provider'
import type { Wallet } from '@/types'

// Wrapper for testing with providers
export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, {
    wrapper: ({ children }) => <ThemeProvider>{children}</ThemeProvider>,
    ...options,
  })
}

// Mock wallet factory
export function createMockWallet(overrides?: Partial<Wallet>): Wallet {
  return {
    id: 'alice',
    name: 'Alice',
    emoji: '👩',
    balance: 10000,
    connectionString: 'nostr+walletconnect://test',
    lightningAddress: 'alice@test.com',
    status: 'connected',
    ...overrides,
  }
}

// Mock NWC client factory
export function createMockNWCClient(overrides = {}) {
  return {
    makeInvoice: vi.fn().mockResolvedValue({
      invoice: 'lnbc1000test',
      payment_hash: 'abc123',
    }),
    payInvoice: vi.fn().mockResolvedValue({
      preimage: 'xyz789',
    }),
    getBalance: vi.fn().mockResolvedValue({
      balance: 10000000, // millisats
    }),
    close: vi.fn(),
    lud16: 'alice@test.com',
    // Add any missing methods that might be needed
    lookupInvoice: vi.fn().mockResolvedValue({}),
    makeQuote: vi.fn().mockResolvedValue({}),
    ...overrides,
  }
}
