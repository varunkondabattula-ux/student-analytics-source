import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import { ChartCard } from './Charts.jsx'

test('ChartCard shows its title', () => {
  globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
  render(<ChartCard title="Marks"><svg /></ChartCard>)
  expect(screen.getByText('Marks')).toBeTruthy()
})
