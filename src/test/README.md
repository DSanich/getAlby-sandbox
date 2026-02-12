# Testing Guide

## Running Tests

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test

# Run tests with UI
yarn test:ui

# Generate coverage report
yarn test:coverage
```

## Test Structure

```
src/
├── test/
│   ├── setup.ts              # Global test setup
│   ├── helpers.tsx            # Test utilities
│   └── README.md             # This file
├── stores/__tests__/         # Store tests
├── lib/__tests__/            # Utility tests
├── types/__tests__/          # Type tests
├── hooks/__tests__/          # Hook tests
├── components/__tests__/     # Component tests
└── components/scenarios/__tests__/  # Integration tests
```

## Test Coverage

Current target: **70-80%** overall coverage

- **Stores**: 90%+ (critical business logic)
- **Utils/Helpers**: 85%+
- **Hooks**: 75%+
- **Components**: 70%+
- **Scenarios**: 60%+ (1-2 scenarios as examples)

## Writing Tests

### Store Tests

```typescript
import { useMyStore } from '../my-store'

describe('my-store', () => {
  beforeEach(() => {
    // Reset store
    useMyStore.setState({ /* initial state */ })
  })

  it('should do something', () => {
    const { doSomething } = useMyStore.getState()
    doSomething()
    expect(useMyStore.getState().value).toBe('expected')
  })
})
```

### Component Tests

```typescript
import { render, screen } from '@testing-library/react'
import { MyComponent } from '../my-component'

describe('MyComponent', () => {
  it('should render', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

### Hook Tests

```typescript
import { renderHook, waitFor } from '@testing-library/react'
import { useMyHook } from '../use-my-hook'

describe('useMyHook', () => {
  it('should return value', async () => {
    const { result } = renderHook(() => useMyHook())
    
    await waitFor(() => {
      expect(result.current).toBe('value')
    })
  })
})
```

## Mocking

### Mock NWC Client

```typescript
import { createMockNWCClient } from '@/test/helpers'

const mockClient = createMockNWCClient()
```

### Mock Fetch

```typescript
global.fetch = vi.fn().mockResolvedValue({
  ok: true,
  json: () => Promise.resolve({ data: 'test' }),
})
```

### Mock Lightning Tools

```typescript
vi.mock('@getalby/lightning-tools/fiat', () => ({
  getFiatValue: vi.fn().mockResolvedValue(0.001),
}))
```

## Continuous Integration

Tests run automatically on:
- Push to main/master/develop branches
- Pull requests
- Coverage reports uploaded to Codecov

## Troubleshooting

### Tests hanging?
- Check for missing `await` in async tests
- Ensure cleanup in `afterEach`

### Mock not working?
- Verify mock is defined before import
- Use `vi.clearAllMocks()` in `beforeEach`

### Act warnings?
- Wrap state updates in `waitFor()`
- Use `renderHook` for hooks

## Best Practices

1. **Test behavior, not implementation**
2. **Keep tests isolated** - use beforeEach/afterEach
3. **Mock external dependencies** - API calls, timers, etc.
4. **Test error cases** - not just happy paths
5. **Use descriptive test names** - should read like documentation
6. **Avoid implementation details** - test what the user sees

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
