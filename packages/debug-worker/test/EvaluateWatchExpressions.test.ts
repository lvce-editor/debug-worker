import { test, expect, jest } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import { evaluateWatchExpressions } from '../src/parts/EvaluateWatchExpressions/EvaluateWatchExpressions.ts'
import { createTestRpc } from './CreateTestRpc.ts'
import { setExtensionHostProviderMock } from './MockExtensionHost.ts'

const debugId = 1
const callFrameId = 2

test('evaluateWatchExpressions - all succeed', async () => {
  const mockRpc = createTestRpc({
    invoke: (method: string, ...args: unknown[]): unknown => {
      if (method === 'Debug.evaluate' || method === 'ExtensionHostDebug.evaluate') {
        return { description: `result:${args[1] as string}` }
      }
      if (method === 'ExtensionHostManagement.activateByEvent') {
        return undefined
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)
  setExtensionHostProviderMock(mockRpc.invoke)
  const watchExpressions = [
    { expression: 'a + b', isEditing: false, value: null },
    { expression: 'x * y', isEditing: false, value: null },
  ]
  const result = await evaluateWatchExpressions(debugId, callFrameId, watchExpressions)
  expect(result).toStrictEqual([
    { expression: 'a + b', isEditing: false, value: 'result:a + b' },
    { expression: 'x * y', isEditing: false, value: 'result:x * y' },
  ])
})

test('evaluateWatchExpressions - one fails', async () => {
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
  const mockRpc = createTestRpc({
    invoke: (method: string, ...args: unknown[]): unknown => {
      if (method === 'Debug.evaluate' || method === 'ExtensionHostDebug.evaluate') {
        if (args[1] === 'fail') {
          throw new Error('fail')
        }
        return { description: `result:${args[1] as string}` }
      }
      if (method === 'ExtensionHostManagement.activateByEvent') {
        return undefined
      }
      throw new Error(`unexpected method ${method}`)
    },
  })
  RendererWorker.set(mockRpc)
  setExtensionHostProviderMock(mockRpc.invoke)
  const watchExpressions = [
    { expression: 'ok', isEditing: false, value: null },
    { expression: 'fail', isEditing: false, value: null },
  ]
  const result = await evaluateWatchExpressions(debugId, callFrameId, watchExpressions)
  expect(result[0]).toStrictEqual({ expression: 'ok', isEditing: false, value: 'result:ok' })
  expect(result[1]).toStrictEqual({ expression: 'fail', isEditing: false, value: null })
  spy.mockRestore()
})
