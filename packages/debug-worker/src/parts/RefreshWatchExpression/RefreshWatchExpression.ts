import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import * as DebugState from '../DebugState/DebugState.ts'
import { evaluateWatchExpressions } from '../EvaluateWatchExpressions/EvaluateWatchExpressions.ts'

export const refreshWatchExpression = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { callFrameId, debugId, debugState, watchExpressions } = state

  if (debugState !== DebugState.Paused) {
    return state
  }

  const newWatchExpressions = await evaluateWatchExpressions(debugId, callFrameId, watchExpressions)

  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
    ...state,
    watchExpressions: newWatchExpressions,
  }
}
