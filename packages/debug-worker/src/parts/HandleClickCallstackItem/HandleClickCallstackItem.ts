import type { CallStackItem } from '../CallStackItem/CallStackItem.ts'
import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import { getOpenInfo } from '../GetOpenInfo/GetOpenInfo.ts'
import * as OpenUri from '../OpenUri/OpenUri.ts'
import { parseIndex } from '../ParseIndex/ParseIndex.ts'

export const handleClickCallstackItem = async (state: RunAndDebugState, dataIndex: string): Promise<RunAndDebugState> => {
  const index = parseIndex(dataIndex)
  const { callStack, parsedScripts, uid: id } = state
  const item = callStack[index] as CallStackItem | undefined
  if (!item) {
    return state
  }
  const { columnIndex, languageId, rowIndex, uri } = getOpenInfo(id, parsedScripts, item)
  await OpenUri.openUri(uri, languageId, rowIndex, columnIndex)
  return state
}
