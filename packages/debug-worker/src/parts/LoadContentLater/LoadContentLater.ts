import type { DebugPausedStatus } from '../DebugProviderTypes/DebugProviderTypes.ts'
import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import * as Debug from '../Debug/Debug.ts'
import * as DebugState from '../DebugState/DebugState.ts'
import * as DebugStrings from '../DebugStrings/DebugStrings.ts'
import * as ExtensionHostDebug from '../ExtensionHostDebug/ExtensionHostDebug.ts'
import * as IsNoDebugProviderFound from '../IsNoDebugProviderFound/IsNoDebugProviderFound.ts'
import { updateVisibleRows } from '../UpdateVisibleRows/UpdateVisibleRows.ts'

export const loadContentLater = async (state: RunAndDebugState, webSocketDebuggerUrl?: string): Promise<RunAndDebugState> => {
  const { debugId } = state
  try {
    await Debug.start(debugId, webSocketDebuggerUrl)
  } catch (error) {
    if (!IsNoDebugProviderFound.isNoDebugProviderFound(error)) {
      throw error
    }
    const debugProviderName = IsNoDebugProviderFound.getDebugProviderName(error)
    const newState: RunAndDebugState = {
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
      ...state,
      debugProviderMessage: DebugStrings.noDebugProviderFound(debugProviderName),
      debugState: DebugState.MissingProvider,
    }
    return updateVisibleRows(newState)
  }
  // the debug provider is an extension, so the paused status can be missing at runtime
  const status = (await ExtensionHostDebug.getPausedStatus(debugId)) as DebugPausedStatus | undefined
  if (status && status.status === 'unavailable') {
    const newState: RunAndDebugState = {
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
      ...state,
      debugState: DebugState.Unavailable,
    }
    return updateVisibleRows(newState)
  }
  return state
}
