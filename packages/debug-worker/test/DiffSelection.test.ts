import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { isEqual } from '../src/parts/DiffSelection/DiffSelection.ts'

test.each([
  { expected: false, name: 'isEqual returns true when selection states are the same', value: 10, value2: 5 },
  { expected: true, name: 'isEqual returns true when selection states are identical', value: 0, value2: 0 },
  { expected: false, name: 'isEqual returns false when selection start differs', value: 0, value2: 5 },
  { expected: false, name: 'isEqual returns false when selection end differs', value: 10, value2: 0 },
] as const)('$name', ({ expected, value, value2 }) => {
  const oldState = createDefaultState()
  const newState = { ...oldState, editingselectionend: value, editingselectionstart: value2 }

  const result = isEqual(oldState, newState)
  expect(result).toBe(expected)
})
