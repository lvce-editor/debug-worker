import type { DebugId } from '../DebugProviderTypes/DebugProviderTypes.ts'
export const getDebugEvent = (debugId: DebugId): string => {
  return `onDebug:${debugId}`
}
