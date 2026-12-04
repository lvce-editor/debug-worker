import { expect, jest, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as EditorWorker from '../src/parts/EditorWorker/EditorWorker.ts'
import { initializeEditorWorker } from '../src/parts/InitializeEditorWorker/InitializeEditorWorker.ts'
import { createTestRpc } from './CreateTestRpc.ts'

test('initializEditorWorker - success', async () => {
  const mockInvokeRendererWorker = jest.fn()
  const mockRpc = createTestRpc({
    invoke: () => {},
    invokeAndTransfer: mockInvokeRendererWorker,
  })
  RendererWorker.set(mockRpc)
  await initializeEditorWorker()
  await EditorWorker.dispose()
  expect(mockInvokeRendererWorker).toHaveBeenCalledTimes(1)
  expect(mockInvokeRendererWorker).toHaveBeenCalledWith(
    'SendMessagePortToExtensionHostWorker.sendMessagePortToEditorWorker',
    expect.anything(),
    'HandleMessagePort.handleMessagePort',
    55,
  )
})
