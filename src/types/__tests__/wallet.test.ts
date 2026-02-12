import { describe, it, expect } from 'vitest'
import { createWallet, WALLET_PERSONAS } from '../wallet'
import type { WalletStatus } from '../wallet'

describe('wallet types', () => {
  describe('WALLET_PERSONAS', () => {
    it('should define personas for all expected wallets', () => {
      expect(WALLET_PERSONAS.alice).toBeDefined()
      expect(WALLET_PERSONAS.bob).toBeDefined()
      expect(WALLET_PERSONAS.charlie).toBeDefined()
      expect(WALLET_PERSONAS.david).toBeDefined()
    })

    it('should have name and emoji for each persona', () => {
      expect(WALLET_PERSONAS.alice.name).toBe('Alice')
      expect(WALLET_PERSONAS.alice.emoji).toBe('👩')
      
      expect(WALLET_PERSONAS.bob.name).toBe('Bob')
      expect(WALLET_PERSONAS.bob.emoji).toBe('👨‍🦱')
      
      expect(WALLET_PERSONAS.charlie.name).toBe('Charlie')
      expect(WALLET_PERSONAS.charlie.emoji).toBe('👨‍🦰')
      
      expect(WALLET_PERSONAS.david.name).toBe('David')
      expect(WALLET_PERSONAS.david.emoji).toBe('👱‍♂️')
    })
  })

  describe('createWallet', () => {
    it('should create wallet with known persona (alice)', () => {
      const wallet = createWallet('alice')
      
      expect(wallet.id).toBe('alice')
      expect(wallet.name).toBe('Alice')
      expect(wallet.emoji).toBe('👩')
      expect(wallet.balance).toBeNull()
      expect(wallet.connectionString).toBeNull()
      expect(wallet.lightningAddress).toBeNull()
      expect(wallet.status).toBe('disconnected')
      expect(wallet.error).toBeUndefined()
    })

    it('should create wallet with known persona (bob)', () => {
      const wallet = createWallet('bob')
      
      expect(wallet.id).toBe('bob')
      expect(wallet.name).toBe('Bob')
      expect(wallet.emoji).toBe('👨‍🦱')
    })

    it('should create wallet with known persona (charlie)', () => {
      const wallet = createWallet('charlie')
      
      expect(wallet.id).toBe('charlie')
      expect(wallet.name).toBe('Charlie')
      expect(wallet.emoji).toBe('👨‍🦰')
    })

    it('should create wallet with known persona (david)', () => {
      const wallet = createWallet('david')
      
      expect(wallet.id).toBe('david')
      expect(wallet.name).toBe('David')
      expect(wallet.emoji).toBe('👱‍♂️')
    })

    it('should create wallet with fallback persona for unknown ID', () => {
      const wallet = createWallet('unknown-wallet')
      
      expect(wallet.id).toBe('unknown-wallet')
      expect(wallet.name).toBe('unknown-wallet')
      expect(wallet.emoji).toBe('👤')
    })

    it('should initialize all wallets with disconnected status', () => {
      const alice = createWallet('alice')
      const unknown = createWallet('test123')
      
      expect(alice.status).toBe('disconnected')
      expect(unknown.status).toBe('disconnected')
    })

    it('should initialize all wallets with null balance', () => {
      const wallet = createWallet('alice')
      expect(wallet.balance).toBeNull()
    })

    it('should initialize all wallets with null connection data', () => {
      const wallet = createWallet('bob')
      expect(wallet.connectionString).toBeNull()
      expect(wallet.lightningAddress).toBeNull()
    })

    it('should create wallet with all required properties', () => {
      const wallet = createWallet('alice')
      
      // Check all properties exist
      expect(wallet).toHaveProperty('id')
      expect(wallet).toHaveProperty('name')
      expect(wallet).toHaveProperty('emoji')
      expect(wallet).toHaveProperty('balance')
      expect(wallet).toHaveProperty('connectionString')
      expect(wallet).toHaveProperty('lightningAddress')
      expect(wallet).toHaveProperty('status')
      
      // Check types
      expect(typeof wallet.id).toBe('string')
      expect(typeof wallet.name).toBe('string')
      expect(typeof wallet.emoji).toBe('string')
      expect(typeof wallet.status).toBe('string')
    })

    it('should create independent wallet instances', () => {
      const wallet1 = createWallet('alice')
      const wallet2 = createWallet('alice')
      
      // Should be different instances
      expect(wallet1).not.toBe(wallet2)
      
      // But with same initial values
      expect(wallet1.id).toBe(wallet2.id)
      expect(wallet1.name).toBe(wallet2.name)
      expect(wallet1.emoji).toBe(wallet2.emoji)
    })
  })

  describe('WalletStatus type', () => {
    it('should accept valid status values', () => {
      const disconnected: WalletStatus = 'disconnected'
      const connecting: WalletStatus = 'connecting'
      const connected: WalletStatus = 'connected'
      const error: WalletStatus = 'error'
      
      expect(disconnected).toBe('disconnected')
      expect(connecting).toBe('connecting')
      expect(connected).toBe('connected')
      expect(error).toBe('error')
    })
  })
})
