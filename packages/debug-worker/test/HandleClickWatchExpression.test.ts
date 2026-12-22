import { test, expect } from '@jest/globals'
import type { RunAndDebugState } from '../src/parts/RunAndDebugState/RunAndDebugState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleClickWatchExpression } from '../src/parts/HandleClickWatchExpression/HandleClickWatchExpression.ts'
import { Script } from '../src/parts/InputSource/InputSource.ts'
import { FocusDebugWatchInput } from '../src/parts/WhenExpression/WhenExpression.ts'

const makeState = (): RunAndDebugState => {
  const state = createDefaultState(1)
  return {
    ...state,
    watchExpressions: [
      { expression: 'a + b', isEditing: false, value: 3 },
      { expression: 'x * y', isEditing: false, value: 10 },
    ],
  }
}

test('click valid watch expression index', async () => {
  const state = makeState()
  const result = await handleClickWatchExpression(state, '1', false)
  expect(result.watchExpressions[1]).toStrictEqual({ expression: 'x * y', isEditing: true, value: 10 })
  expect(result.focus).toBe(FocusDebugWatchInput)
  expect(result.inputSource).toBe(Script)
  expect(result.editingValue).toBe('x * y')
})

test.each([
  { name: 'click out-of-bounds index returns same state', value: '5', value2: false },
  { name: 'click with non-numeric index returns same state', value: 'foo', value2: false },
  { name: 'click with defaultPrevented true does not enter edit mode', value: '1', value2: true },
] as const)('$name', async ({ value, value2 }) => {
  const state = makeState()
  const result = await handleClickWatchExpression(state, value, value2)
  expect(result).toBe(state)
})
