import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { evaluateWatchExpression } from '../src/parts/EvaluateWatchExpression/EvaluateWatchExpression.ts'
import { createTestRpc } from './CreateTestRpc.ts'
import { setExtensionHostProviderMock } from './MockExtensionHost.ts'

test('evaluateWatchExpression', async () => {
  const mockRpc = createTestRpc({
    invoke: (method: string) => {
      if (method === 'Debug.evaluate' || method === 'ExtensionHostDebug.evaluate') {
        return {
          result: 'evaluated result',
        }
      }
      if (method === 'ExtensionHostManagement.activateByEvent') {
        return undefined
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)
  setExtensionHostProviderMock(mockRpc.invoke)
  const expression = 'x + y'
  const result = await evaluateWatchExpression(123, 456, expression)
  expect(result).toStrictEqual({ result: 'evaluated result' })
})
