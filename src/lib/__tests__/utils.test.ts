import { describe, it, expect } from 'vitest'
import { cn } from '../utils'

describe('utils', () => {
  describe('cn (classname merger)', () => {
    it('should merge single className', () => {
      expect(cn('text-red-500')).toBe('text-red-500')
    })

    it('should merge multiple classNames', () => {
      const result = cn('text-red-500', 'bg-blue-500', 'p-4')
      expect(result).toContain('text-red-500')
      expect(result).toContain('bg-blue-500')
      expect(result).toContain('p-4')
    })

    it('should handle conditional classNames', () => {
      const isActive = true
      const isDisabled = false
      
      const result = cn(
        'base-class',
        isActive && 'active-class',
        isDisabled && 'disabled-class'
      )
      
      expect(result).toContain('base-class')
      expect(result).toContain('active-class')
      expect(result).not.toContain('disabled-class')
    })

    it('should handle undefined and null values', () => {
      const result = cn('text-red-500', undefined, null, 'bg-blue-500')
      expect(result).toContain('text-red-500')
      expect(result).toContain('bg-blue-500')
    })

    it('should merge conflicting Tailwind classes correctly', () => {
      // tailwind-merge should keep the last conflicting class
      const result = cn('p-2', 'p-4')
      expect(result).toBe('p-4')
    })

    it('should handle array of classNames', () => {
      const result = cn(['text-red-500', 'bg-blue-500'])
      expect(result).toContain('text-red-500')
      expect(result).toContain('bg-blue-500')
    })

    it('should handle empty input', () => {
      expect(cn()).toBe('')
      expect(cn('')).toBe('')
      expect(cn(undefined)).toBe('')
    })

    it('should deduplicate identical classes', () => {
      const result = cn('text-red-500', 'text-red-500')
      // Should only appear once
      const matches = result.match(/text-red-500/g)
      expect(matches?.length).toBe(1)
    })

    it('should handle complex conditional expressions', () => {
      const variant = 'primary'
      const size = 'large'
      
      const result = cn(
        'button',
        variant === 'primary' && 'bg-blue-500',
        variant === 'secondary' && 'bg-gray-500',
        size === 'large' ? 'text-lg' : 'text-sm'
      )
      
      expect(result).toContain('button')
      expect(result).toContain('bg-blue-500')
      expect(result).not.toContain('bg-gray-500')
      expect(result).toContain('text-lg')
    })

    it('should merge responsive classes', () => {
      const result = cn('text-sm', 'md:text-base', 'lg:text-lg')
      expect(result).toContain('text-sm')
      expect(result).toContain('md:text-base')
      expect(result).toContain('lg:text-lg')
    })

    it('should handle hover and state variants', () => {
      const result = cn('text-blue-500', 'hover:text-blue-700', 'active:text-blue-900')
      expect(result).toContain('text-blue-500')
      expect(result).toContain('hover:text-blue-700')
      expect(result).toContain('active:text-blue-900')
    })
  })
})
