import { RendererWorker } from '@lvce-editor/rpc-registry'

export const show = async (uid: number, x: number, y: number, id: number): Promise<void> => {
  await RendererWorker.showContextMenu2(uid, id, x, y, undefined)
}
