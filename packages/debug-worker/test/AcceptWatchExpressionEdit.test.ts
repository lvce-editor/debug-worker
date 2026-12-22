import { test, expect } from '@jest/globals'
import type { RunAndDebugState } from '../src/parts/RunAndDebugState/RunAndDebugState.ts'
import { acceptWatchExpressionEdit } from '../src/parts/AcceptWatchExpressionEdit/AcceptWatchExpressionEdit.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'

test('should return state unchanged if no expression is being edited', async () => {
  const state: RunAndDebugState = createDefaultState()
  const result = await acceptWatchExpressionEdit(state)
  expect(result).toStrictEqual(state)
})

test('should remove watch expression when editing value is empty', async () => {
  const state: RunAndDebugState = createDefaultState()
  const stateWithEditingExpression: RunAndDebugState = {
    ...state,
    watchExpressions: [
      {
        expression: 'old',
        isEditing: true,
        value: null,
      },
    ],
  }
  const result = await acceptWatchExpressionEdit(stateWithEditingExpression)
  expect(result.watchExpressions).toHaveLength(0)
  expect(result.focus).toBe(1299)
})

test('should update watch expression with editing value and reset focus', async () => {
  const state: RunAndDebugState = createDefaultState()
  const stateWithEditingExpression: RunAndDebugState = {
    ...state,
    editingValue: 'x + y',
    watchExpressions: [
      {
        expression: 'old',
        isEditing: true,
        value: null,
      },
    ],
  }
  const result = await acceptWatchExpressionEdit(stateWithEditingExpression)
  expect(result.watchExpressions).toHaveLength(1)
  expect(result.watchExpressions[0]).toStrictEqual({
    expression: 'x + y',
    isEditing: false,
    value: null,
  })
  expect(result.focus).toBe(1299)
})

test('should update correct watch expression when multiple exist', async () => {
  const state: RunAndDebugState = createDefaultState()
  const stateWithMultipleExpressions: RunAndDebugState = {
    ...state,
    editingValue: 'updated',
    watchExpressions: [
      {
        expression: 'first',
        isEditing: false,
        value: null,
      },
      {
        expression: 'second',
        isEditing: true,
        value: null,
      },
      {
        expression: 'third',
        isEditing: false,
        value: null,
      },
    ],
  }
  const result = await acceptWatchExpressionEdit(stateWithMultipleExpressions)
  expect(result.watchExpressions).toHaveLength(3)
  expect(result.watchExpressions[1]).toStrictEqual({
    expression: 'updated',
    isEditing: false,
    value: null,
  })
  expect(result.focus).toBe(1299)
})
