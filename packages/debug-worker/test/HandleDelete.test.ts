import { test, expect } from '@jest/globals'
import type { RunAndDebugState } from '../src/parts/RunAndDebugState/RunAndDebugState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleDelete } from '../src/parts/HandleDelete/HandleDelete.ts'
import { updateVisibleRows } from '../src/parts/UpdateVisibleRows/UpdateVisibleRows.ts'

test('handleDelete removes watch expression at current index', async () => {
  const state: RunAndDebugState = createDefaultState()
  const stateWithExpressions: RunAndDebugState = {
    ...state,
    watchExpanded: true,
    watchExpressions: [
      { expression: 'x', isEditing: false, value: 42 },
      { expression: 'y', isEditing: false, value: 'test' },
    ],
  }
  const stateWithVisibleRows: RunAndDebugState = updateVisibleRows(stateWithExpressions)
  const stateWithSelectedIndex: RunAndDebugState = {
    ...stateWithVisibleRows,
    selectedIndex: 2, // Index of the second watch expression in visible rows
  }

  const result = await handleDelete(stateWithSelectedIndex)

  expect(result.watchExpressions).toHaveLength(1)
  expect(result.watchExpressions[0].expression).toBe('x')
})

test.each([
  { name: 'the selected row is the section heading', selectedIndex: 0 },
  { name: 'the selected row is out of bounds', selectedIndex: 999 },
  { name: 'there are no watch expressions', selectedIndex: 1 },
] as const)('handleDelete does nothing when $name', async ({ selectedIndex }) => {
  const state: RunAndDebugState = { ...createDefaultState(), selectedIndex, watchExpanded: true }
  expect(await handleDelete(state)).toBe(state)
})
