import { beforeEach, expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { render2 } from '../src/parts/Render2/Render2.ts'
import * as RunAndDebugStates from '../src/parts/RunAndDebugStates/RunAndDebugStates.ts'
import { FocusDebugWatchInput } from '../src/parts/WhenExpression/WhenExpression.ts'

beforeEach(() => {
  RunAndDebugStates.clear()
})

test('render2 renders state changes made after the caller computed its diff', () => {
  const uid = 1
  const oldState = createDefaultState(uid)
  RunAndDebugStates.set(uid, oldState, { ...oldState, focus: FocusDebugWatchInput })

  expect(render2(uid, []).length).toBeGreaterThan(0)
})
