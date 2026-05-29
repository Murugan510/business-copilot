/** Resolve CJS default exports under Vite ESM. */
export function resolveDefaultExport<T>(module: T | { default: T }): T {
  if (
    module !== null &&
    typeof module === 'object' &&
    'default' in module &&
    (module as { default: T }).default !== undefined
  ) {
    return (module as { default: T }).default
  }

  return module as T
}
