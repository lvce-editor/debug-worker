import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.debug-provider-breakpoints-disable-with-space'

// Skip reason: Requires the integrated debugger and its sample debug-provider extension.
export const skip = 1

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, RunAndDebug, SideBar }) => {
  // arrange
  await SideBar.open('Explorer')
  const tmpDir = await FileSystem.getTmpDir()
  const extensionUrl = new URL(`../fixtures/${name}`, import.meta.url).href
  await Extension.addWebExtension(extensionUrl)
  // eslint-disable-next-line e2e/prefer-typed-api -- Workspace.setUri is not typed in the pinned @lvce-editor/test-with-playwright 12.x
  await Command.execute('Workspace.setUri', tmpDir)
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
