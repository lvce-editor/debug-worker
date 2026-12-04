import { test, expect } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { RunAndDebugState } from '../src/parts/RunAndDebugState/RunAndDebugState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleWatchExpressionContextMenu } from '../src/parts/HandleWatchExpressionContextMenu/HandleWatchExpressionContextMenu.ts'
import { createTestRpc } from './CreateTestRpc.ts'

test('handleWatchExpressionContextMenu returns the same state', async () => {
  const mockRpc = createTestRpc({
    invoke: (method: string) => {
      if (method === 'ContextMenu.show2') {
        return undefined
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)

  const state: RunAndDebugState = createDefaultState()
  const x = 100
  const y = 200
  const index = '0'
  const result = await handleWatchExpressionContextMenu(state, x, y, index)
  expect(result).toBe(state)
})
