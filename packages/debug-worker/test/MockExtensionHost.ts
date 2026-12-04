import { MockRpc } from '@lvce-editor/rpc'
import * as ExtensionHost from '../src/parts/ExtensionHost/ExtensionHost.ts'

type Invoke = (method: string, ...params: readonly unknown[]) => unknown

export const createExtensionHostProviderMock = (invokeProvider: Invoke): ReturnType<typeof MockRpc.create> => {
  return MockRpc.create({
    commandMap: {},
    invoke: async (method: string, ...params: readonly unknown[]) => {
      if (method !== 'Extensions.executeProvidersByEvent') {
        throw new Error(`unexpected method ${method}`)
      }
      const [, providerMethod, ...providerParams] = params
      if (typeof providerMethod !== 'string') {
        throw new TypeError('Expected the provider method name')
      }
      const result = await invokeProvider(providerMethod, ...providerParams)
      return [result]
    },
  })
}

export const setExtensionHostProviderMock = (invokeProvider: Invoke): void => {
  ExtensionHost.set(createExtensionHostProviderMock(invokeProvider))
}
