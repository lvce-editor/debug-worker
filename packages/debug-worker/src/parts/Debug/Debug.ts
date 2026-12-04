import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { DebugId, DebugProperties } from '../DebugProviderTypes/DebugProviderTypes.ts'
import type { ExpressionResult } from '../ExpressionResult/ExpressionResult.ts'
import * as ExtensionHostDebug from '../ExtensionHostDebug/ExtensionHostDebug.ts'
import { getKey, openAtPausedLocation } from '../OpenAtPausedLocation/OpenAtPausedLocation.ts'
import { updateDebugInfo } from '../UpdateDebugInfo/UpdateDebugInfo.ts'

export const start = async (id: DebugId, webSocketDebuggerUrl?: string): Promise<void> => {
  return ExtensionHostDebug.start(id, webSocketDebuggerUrl)
}

export const resume = async (id: DebugId): Promise<void> => {
  return ExtensionHostDebug.resume(id)
}

export const pause = async (id: DebugId): Promise<void> => {
  return ExtensionHostDebug.pause(id)
}

export const stepOver = async (id: DebugId): Promise<void> => {
  return ExtensionHostDebug.stepOver(id)
}

export const stepInto = async (id: DebugId): Promise<void> => {
  return ExtensionHostDebug.stepInto(id)
}

export const stepOut = async (id: DebugId): Promise<void> => {
  return ExtensionHostDebug.stepOut(id)
}

export const setPauseOnExceptions = async (id: DebugId, value: number | boolean): Promise<void> => {
  return ExtensionHostDebug.setPauseOnExceptions(id, value)
}

export const getProperties = async (id: DebugId, objectId: string): Promise<DebugProperties> => {
  return ExtensionHostDebug.getProperties(id, objectId)
}

export const evaluate = async (id: DebugId, expression: string, callFrameId: string | number): Promise<ExpressionResult> => {
  return ExtensionHostDebug.evaluate(id, expression, callFrameId)
}

export const scriptParsed = async (script: unknown): Promise<void> => {
  // TODO find a better way to inform renderer worker about
  // without sending the data to renderer worker
  await RendererWorker.handleDebugScriptParsed(script)
}

export const paused = async (params: unknown): Promise<void> => {
  await RendererWorker.handleDebugPaused(params)
  await openAtPausedLocation()
}

export const resumed = async (params: unknown): Promise<void> => {
  await RendererWorker.handleDebugResumed(params)
  const key = getKey()
  await updateDebugInfo(key)
}

export const handleChange = async (params: unknown): Promise<void> => {
  await RendererWorker.handleDebugChange(params)
}
