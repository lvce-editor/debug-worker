import { RendererWorker } from '@lvce-editor/rpc-registry'

export const show = async (x: number, y: number, id: number, ...args: readonly unknown[]): Promise<void> => {
  await RendererWorker.showContextMenu(x, y, id, ...args)
}
