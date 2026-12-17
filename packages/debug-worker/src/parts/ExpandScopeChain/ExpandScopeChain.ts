import type { DebugId } from '../DebugProviderTypes/DebugProviderTypes.ts'
import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import type { ScopeChainItem } from '../ScopeChainItem/ScopeChainItem.ts'
import * as GetChildScopeChain from '../GetChildScopeChain/GetChildScopeChain.ts'
import { updateVisibleRows } from '../UpdateVisibleRows/UpdateVisibleRows.ts'
import * as WhenExpression from '../WhenExpression/WhenExpression.ts'

export const expandScopeChain = async (
  state: RunAndDebugState,
  expandedIds: readonly string[],
  scopeChain: readonly ScopeChainItem[],
  element: ScopeChainItem,
  scopeChainIndex: number,
  debugId: DebugId,
  index: number,
): Promise<RunAndDebugState> => {
  const { cache, maxDescriptionLength } = state
  const newScopeChain = await GetChildScopeChain.getChildScopeChain(cache, scopeChainIndex, debugId, scopeChain, maxDescriptionLength)
  const { objectId } = scopeChain[scopeChainIndex]
  const newExpandedIds = [...expandedIds, objectId]
  const newState: RunAndDebugState = {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
    ...state,
    expandedIds: newExpandedIds,
    focus: WhenExpression.FocusDebugRow,
    focusedIndex: index,
    scopeChain: newScopeChain,
    scopeFocusedIndex: scopeChainIndex,
    selectedIndex: index,
  }
  return updateVisibleRows(newState)
}
