import { describe, it, expect, beforeEach } from 'vitest'
import { useScenarioStore } from '../scenario-store'
import { scenarios } from '@/data/scenarios'

describe('scenario-store', () => {
  beforeEach(() => {
    // Reset to first scenario
    useScenarioStore.setState({ currentScenario: scenarios[0] })
  })

  describe('initialization', () => {
    it('should initialize with first scenario by default', () => {
      const { currentScenario } = useScenarioStore.getState()
      
      expect(currentScenario).toBe(scenarios[0])
      expect(currentScenario.id).toBe(scenarios[0].id)
    })
  })

  describe('setCurrentScenario', () => {
    it('should switch to scenario by ID', () => {
      const { setCurrentScenario } = useScenarioStore.getState()
      
      // Find a scenario that exists
      const targetScenario = scenarios.find(s => s.id === 'lightning-address')
      expect(targetScenario).toBeDefined()
      
      setCurrentScenario('lightning-address')
      
      const newScenario = useScenarioStore.getState().currentScenario
      expect(newScenario.id).toBe('lightning-address')
      expect(newScenario.title).toBe(targetScenario?.title)
    })

    it('should not change scenario with invalid ID', () => {
      const { setCurrentScenario } = useScenarioStore.getState()
      const originalScenario = useScenarioStore.getState().currentScenario
      
      setCurrentScenario('non-existent-scenario')
      
      const currentScenario = useScenarioStore.getState().currentScenario
      expect(currentScenario).toBe(originalScenario)
    })

    it('should handle switching to multiple scenarios', () => {
      const { setCurrentScenario } = useScenarioStore.getState()
      
      setCurrentScenario('simple-payment')
      expect(useScenarioStore.getState().currentScenario.id).toBe('simple-payment')
      
      setCurrentScenario('hold-invoice')
      expect(useScenarioStore.getState().currentScenario.id).toBe('hold-invoice')
      
      setCurrentScenario('wrapped-invoices')
      expect(useScenarioStore.getState().currentScenario.id).toBe('wrapped-invoices')
    })
  })

  describe('scenario properties', () => {
    it('should have all required properties', () => {
      const { currentScenario } = useScenarioStore.getState()
      
      expect(currentScenario).toHaveProperty('id')
      expect(currentScenario).toHaveProperty('title')
      expect(currentScenario).toHaveProperty('description')
      expect(currentScenario).toHaveProperty('education')
      expect(currentScenario).toHaveProperty('complexity')
      expect(currentScenario).toHaveProperty('requiredWallets')
      expect(currentScenario).toHaveProperty('icon')
      
      expect(typeof currentScenario.id).toBe('string')
      expect(typeof currentScenario.title).toBe('string')
      expect(typeof currentScenario.description).toBe('string')
      expect(typeof currentScenario.education).toBe('string')
      expect(Array.isArray(currentScenario.requiredWallets)).toBe(true)
    })

    it('should have valid complexity levels', () => {
      const validComplexities = ['simplest', 'simple', 'medium', 'advanced', 'expert']
      
      scenarios.forEach(scenario => {
        expect(validComplexities).toContain(scenario.complexity)
      })
    })

    it('should have valid wallet IDs in requiredWallets', () => {
      const validWallets = ['alice', 'bob', 'charlie', 'david']
      
      scenarios.forEach(scenario => {
        scenario.requiredWallets.forEach(walletId => {
          // Empty array is valid (no wallets required)
          if (scenario.requiredWallets.length > 0) {
            expect(validWallets).toContain(walletId)
          }
        })
      })
    })
  })

  describe('scenarios data', () => {
    it('should have at least one scenario', () => {
      expect(scenarios.length).toBeGreaterThan(0)
    })

    it('should have unique scenario IDs', () => {
      const ids = scenarios.map(s => s.id)
      const uniqueIds = new Set(ids)
      
      expect(uniqueIds.size).toBe(ids.length)
    })

    it('should be sorted by complexity', () => {
      const complexityOrder = {
        'simplest': 0,
        'simple': 1,
        'medium': 2,
        'advanced': 3,
        'expert': 4,
      }
      
      for (let i = 1; i < scenarios.length; i++) {
        const prevComplexity = complexityOrder[scenarios[i - 1].complexity]
        const currComplexity = complexityOrder[scenarios[i].complexity]
        
        expect(currComplexity).toBeGreaterThanOrEqual(prevComplexity)
      }
    })
  })
})
