import * as ExtensionHost from '../ExtensionHost/ExtensionHost.ts'

export const executeProvider = async <Result>({
  event,
  method,
  params,
}: Readonly<{ event: string; method: string; params: readonly unknown[] }>): Promise<Result> => {
  const results: readonly Result[] = await ExtensionHost.invoke('Extensions.executeProvidersByEvent', event, method, ...params)
  if (results.length === 0) {
    throw new Error(`Failed to execute debug provider: no debug provider "${params[0] as string | number}" found`)
  }
  return results[0]
}
