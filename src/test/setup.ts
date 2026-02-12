import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Cleanup after each test
afterEach(() => {
  cleanup()
})

// Mock environment variables
vi.stubEnv('VITE_FAUCET_URL', 'https://faucet.nwc.dev')

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock clipboard API - make it configurable so userEvent can override it
Object.defineProperty(navigator, 'clipboard', {
  writable: true,
  configurable: true,
  value: {
    writeText: vi.fn().mockResolvedValue(undefined),
    readText: vi.fn().mockResolvedValue(''),
  },
})

// Mock fetch globally with fiat rate support
global.fetch = vi.fn().mockImplementation((url: string) => {
  // Mock fiat rate API
  if (typeof url === 'string' && url.includes('blockchain.info/ticker')) {
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve({
        USD: { last: 100000 }
      }),
      text: () => Promise.resolve(''),
    } as Response)
  }
  
  // Default mock
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve({}),
    text: () => Promise.resolve(''),
  } as Response)
})
