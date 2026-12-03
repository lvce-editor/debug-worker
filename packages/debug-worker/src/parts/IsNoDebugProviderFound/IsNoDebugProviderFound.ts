const RE_NO_DEBUG_PROVIDER_FOUND = /no debug provider "([^"]+)" found/

export const getDebugProviderName = (error: unknown): string => {
  const message = (error as { readonly message?: string } | null)?.message || ''
  const match = RE_NO_DEBUG_PROVIDER_FOUND.exec(message)
  if (!match) {
    return ''
  }
  return match[1]
}

export const isNoDebugProviderFound = (error: unknown): boolean => {
  return getDebugProviderName(error) !== ''
}
