import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { collectStaticExternalImports, parseExternalImports } from '../test-utils/collectStaticImports.ts';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Published packages whose eager configs are loaded by external consumers. `strict-lint` is absent because it is
// a CLI with no eager plugin imports.
const packagesUnderGuard = ['typescript'];

// Framework plugins that the package loads only through a dynamic `import()` in `createConfig`. Consumers install
// them as devDependencies, so they must never appear in the static graph.
const optInPlugins = [
  '@eslint-react/eslint-plugin',
  '@next/eslint-plugin-next',
  '@vitest/eslint-plugin',
  'eslint-plugin-jest-dom',
  'eslint-plugin-jsx-a11y-x',
  'eslint-plugin-react-hooks',
  'eslint-plugin-testing-library',
];

const manifestSchema = z.object({
  dependencies: z.record(z.string(), z.string()).optional(),
  devDependencies: z.record(z.string(), z.string()).optional(),
  peerDependencies: z.record(z.string(), z.string()).optional(),
});
type Manifest = z.infer<typeof manifestSchema>;

interface Violation {
  packageName: string;
  status: 'absent' | 'devDependencies';
  importers: string[];
}

describe('eager-config dependency guard', () => {
  it.each(packagesUnderGuard)(
    'every eager import in packages/%s is declared as a dependency or peerDependency',
    (pkg) => {
      const packageDir = path.join(repoRoot, 'packages', pkg);
      const collected = collectStaticExternalImports(path.join(packageDir, 'src', 'index.ts'), repoRoot);
      const violations = findUndeclared(collected, readManifest(packageDir));

      expect(violations, formatViolations(pkg, violations)).toStrictEqual([]);
    },
  );

  it('excludes opt-in framework plugins reached only through a dynamic import', () => {
    const entry = path.join(repoRoot, 'packages', 'typescript', 'src', 'index.ts');
    const collected = collectStaticExternalImports(entry, repoRoot);

    for (const plugin of optInPlugins) {
      expect(collected.has(plugin), `${plugin} should not be reachable via a static import`).toBe(false);
    }
  });

  it('throws on an unresolvable edge rather than silently under-reporting the graph', () => {
    const missingEntry = path.join(repoRoot, 'packages', 'typescript', 'src', 'does-not-exist.ts');

    expect(() => collectStaticExternalImports(missingEntry, repoRoot)).toThrow(/Unresolved import/);
  });
});

describe('import-graph classification', () => {
  it('collects value and scoped-subpath imports but not type-only, dynamic, builtin, or # subpath', () => {
    const source = [
      "import valuePlugin from 'eslint-plugin-value';",
      "import { local } from '#src/local.ts';",
      "import * as namespaced from '@scope/pkg/subpath';",
      "import type { Type } from 'type-only-pkg';",
      "import { type NamedType } from 'all-named-type-pkg';",
      "import fs from 'node:fs';",
      "async function load() { return import('dynamic-only-pkg'); }",
      'export const used = [valuePlugin, namespaced, local, load];',
    ].join('\n');

    expect(parseExternalImports(source)).toStrictEqual(['@scope/pkg', 'eslint-plugin-value']);
  });
});

describe('dependency check', () => {
  it('reports a devDependency-only import and an absent one, and accepts deps and peers', () => {
    const importers = new Set(['packages/x/src/config.ts']);
    const collected = new Map([
      ['plugin-in-deps', importers],
      ['plugin-in-peers', importers],
      ['plugin-in-dev', importers],
      ['plugin-absent', importers],
    ]);
    const manifest: Manifest = {
      dependencies: { 'plugin-in-deps': '1.0.0' },
      devDependencies: { 'plugin-in-dev': '1.0.0' },
      peerDependencies: { 'plugin-in-peers': '1.0.0' },
    };

    expect(findUndeclared(collected, manifest)).toStrictEqual([
      { packageName: 'plugin-absent', status: 'absent', importers: ['packages/x/src/config.ts'] },
      { packageName: 'plugin-in-dev', status: 'devDependencies', importers: ['packages/x/src/config.ts'] },
    ]);
  });
});

// region | Helpers

/** Lists each collected import that the manifest declares as neither a dependency nor a peer, sorted by name. */
function findUndeclared(collected: Map<string, Set<string>>, manifest: Manifest): Violation[] {
  const declared = new Set([
    ...Object.keys(manifest.dependencies ?? {}),
    ...Object.keys(manifest.peerDependencies ?? {}),
  ]);
  const devOnly = new Set(Object.keys(manifest.devDependencies ?? {}));

  const violations: Violation[] = [];
  for (const [packageName, importers] of collected) {
    if (declared.has(packageName)) {
      continue;
    }
    violations.push({
      packageName,
      status: devOnly.has(packageName) ? 'devDependencies' : 'absent',
      importers: [...importers].toSorted((a, b) => a.localeCompare(b)),
    });
  }

  return violations.toSorted((a, b) => a.packageName.localeCompare(b.packageName));
}

/** Formats the violations as an assertion message that names the remedy for each. */
function formatViolations(pkg: string, violations: Violation[]): string {
  if (violations.length === 0) {
    return '';
  }
  const lines = violations.map((violation) => {
    const remedy = violation.status === 'devDependencies' ? 'move it to dependencies' : 'add it to dependencies';
    return `  - ${violation.packageName} (${violation.status}), imported by ${violation.importers.join(', ')} -- ${remedy}`;
  });
  return `packages/${pkg}: eager configs import modules not declared as a dependency or peerDependency:\n${lines.join('\n')}`;
}

/** Reads and validates a package's `package.json`. */
function readManifest(packageDir: string): Manifest {
  const parsed: unknown = JSON.parse(readFileSync(path.join(packageDir, 'package.json'), 'utf8'));
  return manifestSchema.parse(parsed);
}

// endregion | Helpers
