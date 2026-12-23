import { StrictLintError } from './cliErrors.ts';

/**
 * Maps Node's two native-TypeScript failure modes (syntax that type stripping cannot erase, and a TypeScript extension
 * on a runtime whose stripping is disabled) to actionable errors, or returns undefined when the error is unrelated and
 * should propagate as-is. The config cascade calls Node's loader with no runtime pre-check of its own, so an
 * unsupported runtime appears here as an unknown extension rather than as a dedicated diagnostic.
 */
export function wrapNativeTsError(error: unknown, filePath: string): StrictLintError | undefined {
  if (hasErrorCode(error, 'ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX')) {
    return new StrictLintError(buildUnsupportedSyntaxMessage(filePath), { cause: error });
  }
  // eslint-disable-next-line n/no-unsupported-features/node-builtins -- detects the runtimes that lack the feature
  if (hasErrorCode(error, 'ERR_UNKNOWN_FILE_EXTENSION') && !process.features.typescript) {
    return new StrictLintError(buildUnsupportedRuntimeMessage(filePath), { cause: error });
  }
  return undefined;
}

// region | Helpers

/** Builds the message for a TypeScript config on a runtime without native type stripping. */
function buildUnsupportedRuntimeMessage(filePath: string): string {
  return `Cannot load the TypeScript config "${filePath}": this Node runtime has no native TypeScript support. Upgrade to Node >=24.`;
}

/** Builds the message for a TypeScript config whose syntax native type stripping cannot erase. */
function buildUnsupportedSyntaxMessage(filePath: string): string {
  return `Cannot load the TypeScript config "${filePath}": it uses syntax that Node's native type stripping cannot handle (for example an enum, or a namespace with runtime values). Use erasable TypeScript syntax only.`;
}

/** Checks whether `error` is an object whose `code` property equals `code`. */
function hasErrorCode(error: unknown, code: string): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === code;
}

// endregion | Helpers
