import { test } from '@jest/globals'
import * as RpcRegistry from '@lvce-editor/rpc-registry'
import { RpcId } from '@lvce-editor/rpc-registry'
import { updateDebugInfo } from '../src/parts/UpdateDebugInfo/UpdateDebugInfo.js'
import { createTestRpc } from './CreateTestRpc.ts'

test.skip('updateDebugInfo', async () => {
  const mockRpc = createTestRpc({
    invoke: (method: string) => {
      if (method === 'Editor.updateDebugInfo') {
        return
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RpcRegistry.set(RpcId.EditorWorker, mockRpc)
  await updateDebugInfo(1)
})
