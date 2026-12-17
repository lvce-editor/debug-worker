import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import * as Debug from '../Debug/Debug.ts'

export const setPauseOnExceptions = async (state: RunAndDebugState, value: number): Promise<RunAndDebugState> => {
  const { debugId, exceptionBreakPoints } = state
  if (exceptionBreakPoints === value) {
    return state
  }
  await Debug.setPauseOnExceptions(debugId, value)
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
    ...state,
    exceptionBreakPoints: value,
  }
}
