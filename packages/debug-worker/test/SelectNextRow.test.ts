import { test, expect } from '@jest/globals'
import type { DebugRow } from '../src/parts/DebugRow/DebugRow.ts'
import type { RunAndDebugState } from '../src/parts/RunAndDebugState/RunAndDebugState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { selectNextRow } from '../src/parts/SelectNextRow/SelectNextRow.ts'

const mockRow: DebugRow = {
  description: '',
  expanded: false,
  indent: 0,
  index: 0,
  key: 'test',
  name: '',
  text: 'test',
  type: 1,
  value: '',
  valueType: '',
}

test('selectNextRow increments selectedIndex', () => {
  const visibleRows = Array.from({ length: 7 }, () => ({ ...mockRow }))
  const state: RunAndDebugState = { ...createDefaultState(), selectedIndex: 5, visibleRows }
  const result = selectNextRow(state)
  expect(result.selectedIndex).toBe(6)
  expect(result).not.toBe(state)
})

test.each([
  { expected: 0, name: 'works from -1', rowCount: 2, selectedIndex: -1 },
  { expected: 1, name: 'does not exceed the maximum index', rowCount: 2, selectedIndex: 1 },
  { expected: -1, name: 'handles no visible rows', rowCount: 0, selectedIndex: 0 },
  { expected: -1, name: 'handles a negative selected index', rowCount: 2, selectedIndex: -5 },
  { expected: 1, name: 'handles an index beyond the visible rows', rowCount: 2, selectedIndex: 10 },
  { expected: 1, name: 'stays at the maximum when already there', rowCount: 2, selectedIndex: 1 },
] as const)('selectNextRow $name', ({ expected, rowCount, selectedIndex }) => {
  const visibleRows = Array.from({ length: rowCount }, () => ({ ...mockRow }))
  const state: RunAndDebugState = { ...createDefaultState(), selectedIndex, visibleRows }
  expect(selectNextRow(state).selectedIndex).toBe(expected)
})
