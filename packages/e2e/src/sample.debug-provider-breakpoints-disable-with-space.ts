import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.debug-provider-breakpoints-disable-with-space'

// Skip reason: Requires the integrated debugger and its sample debug-provider extension.
export const skip = 1

export const test: Test = async ({ expect, Extension, FileSystem, Locator, RunAndDebug, SideBar, Workspace }) => {
  // arrange
  await SideBar.open('Explorer')
  const tmpDir = await FileSystem.getTmpDir()
  const extensionUrl = new URL(`../fixtures/${name}`, import.meta.url).href
  await using _extension = await Extension.addWebExtension(extensionUrl)
  await Workspace.setUri(tmpDir)
  await SideBar.open('Run And Debug')
  const debugButtonOne = Locator('.DebugButton').nth(0)
  await expect(debugButtonOne).toHaveAttribute('title', 'Resume')
  await RunAndDebug.handleClickSectionBreakPoints()
  await RunAndDebug.selectIndex(2)

  // act
  await RunAndDebug.handleSpace()

  // assert
  const checkBox = Locator('[name="PauseOnExceptions"]')
  await expect(checkBox).toHaveValue('on')
}
