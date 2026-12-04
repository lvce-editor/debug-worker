import { test, expect, jest } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { openUri } from '../src/parts/OpenUri/OpenUri.ts'
import { createTestRpc } from './CreateTestRpc.ts'

test('openUri calls Main.openUri with correct parameters', async () => {
  const invoke = jest.fn<(method: string, ...args: unknown[]) => Promise<void>>().mockResolvedValue(undefined)

  const mockRpc = createTestRpc({
    invoke,
  })
  RendererWorker.set(mockRpc)

  await openUri('file:///test.ts', 'typescript', 1, 2)

  expect(invoke).toHaveBeenCalledWith('Main.openUri', {
    columnIndex: 2,
    focus: true,
    languageId: 'typescript',
    rowIndex: 1,
    uri: 'file:///test.ts',
  })
})
