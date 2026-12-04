import { test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { sendMessagePortToEditorWorker } from '../src/parts/SendMessagePortToEditorWorker/SendMessagePortToEditorWorker.ts'
import { createTestRpc } from './CreateTestRpc.ts'

test('sendMessagePortToEditorWorker sends port to editor worker', async () => {
  const mockRpc = createTestRpc({
    invoke: (method: string): unknown => {
      if (method === 'SendMessagePortToExtensionHostWorker.sendMessagePortToEditorWorker') {
        return
      }
      throw new Error(`unexpected method ${method}`)
    },
    invokeAndTransfer: (method: string, port: unknown, command: string, rpcId: unknown): unknown => {
      if (method === 'SendMessagePortToExtensionHostWorker.sendMessagePortToEditorWorker') {
        return
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)
  const { port2 } = new MessageChannel()
  await sendMessagePortToEditorWorker(port2)
})
