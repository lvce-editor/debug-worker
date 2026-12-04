import * as EditorWorker from '../EditorWorker/EditorWorker.ts'

export const updateDebugInfo = async (key: number): Promise<void> => {
  await EditorWorker.updateDebugInfo(key)
}
