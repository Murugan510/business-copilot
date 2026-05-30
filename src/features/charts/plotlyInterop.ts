export function resolveDefaultExport<T>(module: T | { default: T }): T {
  if (module !== null && typeof module === 'object' && 'default' in module) {
    return (module as { default: T }).default
  }
  return module as T
}
