import { expect, test } from '@jest/globals'
import { getCallStack } from '../src/parts/GetCallStack/GetCallStack.ts'

test('getCallStack - returns empty array for empty input', () => {
  const result = getCallStack([])
  expect(result).toStrictEqual([])
})

test('getCallStack - transforms call frames correctly', () => {
  const firstLocation = { columnNumber: 1, lineNumber: 1, scriptId: 'test.js' }
  const secondLocation = { columnNumber: 2, lineNumber: 2, scriptId: 'test.js' }
  const callFrames = [
    { functionLocation: firstLocation, functionName: 'testFunction', location: firstLocation },
    { functionLocation: secondLocation, functionName: '', location: secondLocation },
  ]

  const result = getCallStack(callFrames)
  expect(result).toStrictEqual([
    { functionLocation: firstLocation, functionName: 'testFunction', location: firstLocation },
    { functionLocation: secondLocation, functionName: '(anonymous)', location: secondLocation },
  ])
})
