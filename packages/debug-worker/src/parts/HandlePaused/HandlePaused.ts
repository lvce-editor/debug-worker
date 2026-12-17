import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import * as Debug from '../Debug/Debug.ts'
import * as DebugState from '../DebugState/DebugState.ts'

/**
@deprecated
*/
export const handlePaused = async (state: RunAndDebugState, params: unknown): Promise<RunAndDebugState> => {
  return state
}

// TODO maybe store scope chain elements as tree
// TODO when collapsing, store collapsed elements by parent id in cache
// TODO when expanding, retrieve items from cache by parent id first
// if they don't exist, query the actual items

export const resume = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugId } = state
  await Debug.resume(debugId)
  return state
}

export const pause = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugId } = state
  await Debug.pause(debugId)
  return state
}

export const togglePause = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugState } = state
  if (debugState === DebugState.Default) {
    return pause(state)
  }
  return resume(state)
}

export const stepOver = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugId } = state
  await Debug.stepOver(debugId)
  return state
}

export const stepInto = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugId } = state
  await Debug.stepInto(debugId)
  return state
}

export const stepOut = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { debugId } = state
  await Debug.stepOut(debugId)
  return state
}

export const handleDebugInput = (state: RunAndDebugState, value: string): RunAndDebugState => {
  return {
    ...state,
    debugInputValue: value,
  }
}

export const handleEvaluate = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { callFrameId, debugId, debugInputValue } = state
  const result = await Debug.evaluate(debugId, debugInputValue, callFrameId)
  const response = result as unknown as Readonly<{ result: Readonly<{ result: Readonly<{ value: string }> }> }>
  const actualResult = response.result.result.value
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
    ...state,
    debugInputValue: '',
    debugOutputValue: `${actualResult}`,
  }
}

export const handleArrowUp = (state: RunAndDebugState): RunAndDebugState => {
  return state
}

export const handleArrowDown = (state: RunAndDebugState): RunAndDebugState => {
  return state
}

export const focusPrevious = (state: RunAndDebugState): RunAndDebugState => {
  return state
}

export const focusNext = (state: RunAndDebugState): RunAndDebugState => {
  return state
}

export const resize = (state: RunAndDebugState, dimensions: Partial<RunAndDebugState>): RunAndDebugState => {
  return { ...state, ...dimensions }
}

export { handleClickScopeValue } from '../HandleClickScopeValue/HandleClickScopeValue.ts'
