import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import * as DebugState from '../DebugState/DebugState.ts'
import { evaluateWatchExpressions } from '../EvaluateWatchExpressions/EvaluateWatchExpressions.ts'
import { getPausedInfo2 } from '../GetPausedInfo2/GetPausedInfo2.ts'
import { updateVisibleRows } from '../UpdateVisibleRows/UpdateVisibleRows.ts'

export const handlePaused2 = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugId, maxDescriptionLength, watchExpressions } = state
  try {
    const { callFrameId, callStack, expandedIds, pausedMessage, pausedReason, scopeChain, scriptMap } = await getPausedInfo2(
      debugId,
      maxDescriptionLength,
    )
    // TODO move this to getPausedInfo2
    const newWatchExpressions = await evaluateWatchExpressions(debugId, callFrameId, watchExpressions)
    const newState = {
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
      ...state,
      callFrameId,
      callStack,
      debugState: DebugState.Paused,
      expandedIds,
      parsedScripts: scriptMap,
      pausedMessage,
      pausedReason,
      scopeChain,
      scopeExpanded: true,
      watchExpressions: newWatchExpressions,
    }
    return updateVisibleRows(newState)
  } catch {
    return state
  }
}
