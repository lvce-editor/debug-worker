import type { DebugCallFrame, DebugPausedStatus, DebugProperties } from '../DebugProviderTypes/DebugProviderTypes.ts'
import type { DebugId } from '../DebugProviderTypes/DebugProviderTypes.ts'
import type { ExpressionResult } from '../ExpressionResult/ExpressionResult.ts'
import type { ParsedScript } from '../ParsedScript/ParsedScript.ts'
import * as Assert from '../Assert/Assert.ts'
import * as ExecuteProvider from '../ExecuteProvider/ExecuteProvider.ts'
import { getDebugEvent } from '../GetDebugEvent/GetDebugEvent.ts'

export const listProcesses = async (debugId: DebugId): Promise<readonly unknown[]> => {
  const processes: readonly unknown[] = await ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.listProcesses',
    params: [debugId],
  })
  Assert.array(processes)
  return processes
}

export const resume = (debugId: DebugId): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.resume',
    params: [debugId],
  })
}

export const pause = (debugId: DebugId): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.pause',
    params: [debugId],
  })
}

export const stepOver = (debugId: DebugId): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.stepOver',
    params: [debugId],
  })
}

export const stepInto = (debugId: DebugId): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.stepInto',
    params: [debugId],
  })
}

export const stepOut = (debugId: DebugId): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.stepOut',
    params: [debugId],
  })
}

export const setPauseOnExceptions = (debugId: DebugId, value: number | boolean): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.setPauseOnExceptions',
    params: [debugId, value],
  })
}

export const start = (debugId: DebugId, webSocketDebuggerUrl?: string): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.start',
    params: webSocketDebuggerUrl === undefined ? [debugId] : [debugId, webSocketDebuggerUrl],
  })
}

export const getProperties = (debugId: DebugId, objectId: string): Promise<DebugProperties> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.getProperties',
    params: [debugId, objectId],
  })
}

export const evaluate = (debugId: DebugId, expression: string, callFrameId: string | number): Promise<ExpressionResult> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.evaluate',
    params: [debugId, expression, callFrameId],
  })
}

export const getScriptSource = (debugId: DebugId, scriptId: string): Promise<string> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.getScriptSource',
    params: [debugId, scriptId],
  })
}

export const getPausedStatus = (debugId: DebugId): Promise<DebugPausedStatus> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.getPausedStatus',
    params: [debugId],
  })
}

export const getCallStack = (debugId: DebugId): Promise<readonly DebugCallFrame[]> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.getCallStack',
    params: [debugId],
  })
}

export const getScripts = (debugId: DebugId): Promise<readonly ParsedScript[]> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.getScripts',
    params: [debugId],
  })
}

export const addWatchExpression = (debugId: DebugId, expression: string): Promise<void> => {
  return ExecuteProvider.executeProvider({
    event: getDebugEvent(debugId),
    method: 'ExtensionHostDebug.addWatchExpression',
    params: [debugId, expression],
  })
}
