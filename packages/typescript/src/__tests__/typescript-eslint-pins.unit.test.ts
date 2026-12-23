import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

const packageDir = path.resolve(import.meta.dirname, '../..');

// The compiled rules import `@typescript-eslint/utils` at runtime. As a regular dependency it is linked into this
// package's own `node_modules`, and at the exact version that `typescript-eslint` pins it dedupes to the copy that
// `typescript-eslint` already installs, so a consumer resolves one `@typescript-eslint/*` stack.
describe('@typescript-eslint/utils', () => {
  const manifest = readManifest(path.join(packageDir, 'package.json'));

  it('is a regular dependency', () => {
    expect(Object.hasOwn(manifest.dependencies, '@typescript-eslint/utils')).toBe(true);
  });

  it('is neither a peer nor a dev dependency', () => {
    expect(Object.hasOwn(manifest.peerDependencies, '@typescript-eslint/utils')).toBe(false);
    expect(Object.hasOwn(manifest.devDependencies, '@typescript-eslint/utils')).toBe(false);
  });

  it('resolves to the version that the installed typescript-eslint depends on', () => {
    const typescriptEslint = readManifest(installedManifestPath('typescript-eslint'));
    const utils = readManifest(installedManifestPath('@typescript-eslint/utils'));

    expect(utils.version).toBe(typescriptEslint.dependencies['@typescript-eslint/utils']);
  });
});

// region | Helpers

interface Manifest {
  dependencies: Record<string, unknown>;
  devDependencies: Record<string, unknown>;
  peerDependencies: Record<string, unknown>;
  version: unknown;
}

/** Returns the path of the manifest of a dependency linked into this package's `node_modules`. */
function installedManifestPath(name: string): string {
  return path.join(packageDir, 'node_modules', name, 'package.json');
}

/** Reports whether a value is a non-null object. */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** Returns a field of a record when it is itself a record, and an empty record otherwise. */
function pickRecord(record: Record<string, unknown>, field: string): Record<string, unknown> {
  const value = record[field];
  return isRecord(value) ? value : {};
}

/** Reads the dependency fields and version of a manifest, treating a missing field as empty. */
function readManifest(manifestPath: string): Manifest {
  const parsed: unknown = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const record = isRecord(parsed) ? parsed : {};

  return {
    dependencies: pickRecord(record, 'dependencies'),
    devDependencies: pickRecord(record, 'devDependencies'),
    peerDependencies: pickRecord(record, 'peerDependencies'),
    version: record['version'],
  };
}

// endregion | Helpers
