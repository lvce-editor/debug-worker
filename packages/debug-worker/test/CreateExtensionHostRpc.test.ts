import { expect, jest, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { createExtensionHostRpc } from '../src/parts/CreateExtensionHostRpc/CreateExtensionHostRpc.ts'
import { createTestRpc } from './CreateTestRpc.ts'

test('createExtensionHostRpc - success', async () => {
  const mockInvokeRendererWorker = jest.fn()
  const mockRpc = createTestRpc({
    invoke() {},
    invokeAndTransfer: mockInvokeRendererWorker,
  })
  RendererWorker.set(mockRpc)
  const rpc = await createExtensionHostRpc()
  expect(mockInvokeRendererWorker).toHaveBeenCalledTimes(1)
  expect(mockInvokeRendererWorker).toHaveBeenCalledWith(
    'SendMessagePortToExtensionHostWorker.sendMessagePortToExtensionManagementWorker',
    expect.anything(),
    'Extensions.handleMessagePort',
    55,
  )
  expect(rpc).toBeDefined()
  await rpc.dispose()
})

test('createExtensionHostRpc - error in invokeAndTransfer', async () => {
  const mockInvokeRendererWorker = jest.fn().mockRejectedValue(new Error('test error') as never)
  const mockRpc = createTestRpc({
    invoke() {},
    invokeAndTransfer: mockInvokeRendererWorker,
  })
  RendererWorker.set(mockRpc)
  await expect(createExtensionHostRpc()).rejects.toThrow(new Error('Failed to create extension host rpc: test error'))
})
