import { beforeEach, test, expect } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { RunAndDebugState } from '../src/parts/RunAndDebugState/RunAndDebugState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as EditorWorker from '../src/parts/EditorWorker/EditorWorker.ts'
import { getKey, openAtPausedLocation } from '../src/parts/OpenAtPausedLocation/OpenAtPausedLocation.ts'
import * as RunAndDebugStates from '../src/parts/RunAndDebugStates/RunAndDebugStates.ts'
import { createTestRpc } from './CreateTestRpc.ts'

beforeEach(() => {
  RunAndDebugStates.clear()
})

test('getKey', () => {
  const mockKey = 1
  const state: RunAndDebugState = createDefaultState(mockKey)
  RunAndDebugStates.set(mockKey, state, state)
  const result = getKey()
  expect(result).toBe(mockKey)
})

test('openAtPausedLocation - with call stack', async () => {
  const mockKey = 1
  const mockState: RunAndDebugState = {
    ...createDefaultState(mockKey),
    callStack: [
      {
        functionLocation: {
          columnNumber: 5,
          lineNumber: 10,
          scriptId: 'test-script',
        },
        functionName: 'testFunction',
        location: {
          columnNumber: 5,
          lineNumber: 10,
          scriptId: 'test-script',
        },
      },
    ],
  }
  RunAndDebugStates.set(mockKey, mockState, mockState)

  let calledWith: unknown = undefined
  const mockRpc = createTestRpc({
    invoke: (method: string, ...args: unknown[]) => {
      if (method === 'Main.openUri') {
        calledWith = [method, ...args]
        return undefined
      }
      if (method === 'Editor.updateDebugInfo') {
        return undefined
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)
  EditorWorker.set(mockRpc)

  await openAtPausedLocation()

  expect(calledWith).toStrictEqual([
    'Main.openUri',
    {
      columnIndex: 5,
      focus: true,
      languageId: 'javascript',
      rowIndex: 10,
      uri: 'debug:///1/test-script',
    },
  ])
})

test('openAtPausedLocation - empty call stack', async () => {
  const mockKey = 1
  const mockState: RunAndDebugState = {
    ...createDefaultState(mockKey),
    callStack: [],
  }
  RunAndDebugStates.set(mockKey, mockState, mockState)

  let called = false
  const mockRpc = createTestRpc({
    invoke: (method: string) => {
      if (method === 'Main.openUri') {
        called = true
        return undefined
      }
      if (method === 'Editor.updateDebugInfo') {
        return undefined
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)
  EditorWorker.set(mockRpc)

  await openAtPausedLocation()

  expect(called).toBe(false)
})
