<!-- readme-type: config -->

# @williamthorsen/eslint-config-typescript

Flat-config ESLint preset for TypeScript projects. Covers TypeScript, JavaScript, JSON, YAML, and `package.json` from a single default export, with opt-in framework configs for React, Next.js, JSX A11y, Vitest, and React Testing Library.

<!-- section:release-notes --><!-- /section:release-notes -->

## Installation

```shell
pnpm add -D @williamthorsen/eslint-config-typescript eslint typescript
```

Requires ESLint 10+ and TypeScript 5.7+.

## Quick start

```js
// eslint.config.ts
import { defineConfig } from 'eslint/config';

import tsConfig from '@williamthorsen/eslint-config-typescript';

export default defineConfig(tsConfig, {
  languageOptions: {
    parserOptions: {
      // Anchor type-aware linting at the repo root.
      tsconfigRootDir: import.meta.dirname,
    },
  },
  // project overrides
});
```

Spread the default export or pass it as an argument to `defineConfig`, as above; never place it in `extends`, which rejects the `basePath` of its git-ignores block.

Everything this package exports is typed with ESLint core's own `Config`, so the same composition typechecks unchanged in an `eslint.config.ts`: no `tseslint.config()`, type assertion, or widening cast.

## Type-aware linting

The TypeScript rules are type-aware, and the preset enables typescript-eslint's project service (`parserOptions.projectService`), which discovers each file's owning `tsconfig.json` automatically; a consuming config does **not** set `parserOptions.project`. Two requirements follow:

- Every linted `.ts`/`.tsx` file must belong to a discoverable `tsconfig.json` through its `include`. A file outside every project (for example, a test directory excluded from the build config) must be added to some `tsconfig.json`'s `include`, or ESLint reports it as not found in any project.
- Set `tsconfigRootDir` (as in Quick start) to anchor resolution at the repo root. Without it, resolution falls back to the current working directory, which varies by how ESLint is launched.

## Import specifiers

A relative specifier names the TypeScript source that it reaches: `./m.ts`, never `./m.js`. [`sky-pilot/no-js-extension-for-ts`](#sky-pilotno-js-extension-for-ts) reports and fixes the `.js` spelling, and `import-x/extensions` reports a specifier that omits its extension. The config also supplies an `import-x` resolver default that sets `extensionAlias`, so that `import-x/no-cycle` follows `./m.js` to `m.ts`. The alias is scoped to `**/*.{ts,cts,mts,tsx}`, so a JavaScript source keeps naming the JavaScript file that it loads.

`import-x/extensions` enforces relative specifiers and multi-segment `#` subpath imports, such as `#src/utils/assert.ts`. Every other bare specifier holding a slash is exempt, which lets a package import its own subpath export. A non-relative alias such as `src/foo/bar` is indistinguishable from one and goes unchecked too. A one-segment `#` specifier such as `#config` is exempt as well, because it usually names an exact mapping to a file and cannot take an extension.

A pattern mapping whose target contains the extension, such as `"#src/*": "./src/*.ts"`, makes the extensionless specifier the correct one. A project using one restores the exemption by restating the rule's options:

```ts
{
  rules: {
    'import-x/extensions': [
      'error',
      'ignorePackages',
      { checkTypeImports: true, pathGroupOverrides: [{ pattern: '*/**', action: 'ignore' }] },
    ],
  },
}
```

TypeScript rejects a `.ts` specifier unless the tsconfig owning the file sets `rewriteRelativeImportExtensions`, which rewrites the extension in output and declarations, or `allowImportingTsExtensions` alongside `noEmit` or `emitDeclarationOnly`. The first arrived in TypeScript 5.7, which is the peer floor declared by this package. The kit below reports a tsconfig setting neither.

`rewriteRelativeImportExtensions` rewrites a relative specifier alone. In a tsconfig that emits, a `#` specifier ending in `.ts` is error TS2877, so a package compiled by `tsc` needs a build step that rewrites the alias to a relative specifier, or restores the exemption with the override above.

ESLint merges `settings` deeply, so an override adding a resolver key of its own keeps the shipped alias; see the [`paths` snippet](#import-cycles).

## Migrating to v26

v26 builds `createConfig.jsxA11y()` on `eslint-plugin-jsx-a11y-x` in place of `eslint-plugin-jsx-a11y`: The optional peer changes, and the rule ids and the settings key become `jsx-a11y-x`. See [Migrating to v26](https://github.com/williamthorsen/eslint-config/blob/main/docs/migrating-to-v26.md), which names the rules that the fork removes.

## Migrating to v25

v25 builds `createConfig.react()` on `@eslint-react/eslint-plugin` in place of `eslint-plugin-react`: The optional peer changes, and React rule ids other than `react-hooks/` ones become `@eslint-react/`. See [Migrating to v25](https://github.com/williamthorsen/eslint-config/blob/main/docs/migrating-to-v25.md), which maps each replaced rule to its counterpart.

## Migrating to v15

v15 requires a relative specifier to name its TypeScript source, and raises the `typescript` peer floor to 5.7. See [Migrating to v15](https://github.com/williamthorsen/eslint-config/blob/main/docs/migrating-to-v15.md).

## Migrating to v13

v13 replaces `eslint-plugin-import` with `eslint-plugin-import-x`: Every `import/` rule id, disable directive, and settings key becomes `import-x/`. See [Migrating to v13](https://github.com/williamthorsen/eslint-config/blob/main/docs/migrating-to-v13.md).

## Migrating from `parserOptions.project`

This section covers the parser change alone. For the complete v5 → v6 upgrade (the Node and ESLint floors, the package bump, and post-upgrade cleanup), see [Migrating to v6](https://github.com/williamthorsen/eslint-config/blob/main/docs/migrating-to-v6.md).

Earlier versions left type-information wiring to the consumer, which set `parserOptions.project` and usually kept a dedicated `tsconfig.eslint.json`. This version supplies `projectService` itself, so:

1. Remove `parserOptions.project` from the ESLint config. Leaving it set now throws `Enabling "project" does nothing when "projectService" is enabled`.
2. Fold any lint-only `tsconfig.eslint.json` `include` entries into the real `tsconfig.json`, then delete the `tsconfig.eslint.json`. Widening `include` is safe when the config is typecheck-only.
3. Keep only `tsconfigRootDir: import.meta.dirname` in `parserOptions`.

## Migrating ESLint configs to TypeScript

ESLint 10 loads `eslint.config.ts` natively, which brings the config into the compiler and the project service. From ESLint 10 on, the kit below warns on each eslint config that is still JavaScript. Renaming it has two tsconfig prerequisites, both reported by the kit. See [Migrating ESLint configs to TypeScript](https://github.com/williamthorsen/eslint-config/blob/main/docs/migrating-eslint-configs-to-typescript.md).

## What's included

The default export bundles configs for the following surfaces:

| Surface        | File pattern                   | Notable plugins                                                     |
| -------------- | ------------------------------ | ------------------------------------------------------------------- |
| TypeScript     | `**/*.{ts,cts,mts,tsx}`        | `typescript-eslint` (type-aware), `sky-pilot`                       |
| JavaScript     | `**/*.{js,cjs,mjs,jsx}`        | core rules, JS-specific conventions                                 |
| Cross-cutting  | all code files                 | `eslint-comments`, `import-x`, `n`, `simple-import-sort`, `unicorn` |
| JSON / JSON5   | `**/*.{json,json5}`            | `jsonc` (`recommended-with-jsonc`)                                  |
| YAML           | `**/*.{yaml,yml}`              | `yml` (`recommended`)                                               |
| `package.json` | `**/package.json`              | `package-json` (recommended + stylistic, plus publish metadata)     |
| Tests          | `**/*.{spec,test}.{js,ts,...}` | strict TypeScript rules relaxed, `sky-pilot/no-real-time-sleep`     |

Every `package.json` must declare `author` and `engines`, and may not contain an empty field. One that publishes must also declare `bugs`, `homepage`, `keywords`, `repository`, and `sideEffects`, and may not declare a dependency on a local path (`file:`, `link:`, or a relative path). Every peer dependency declared by a package must also appear in its own `devDependencies`; in a pnpm workspace a [catalog](https://pnpm.io/catalogs) entry (`"eslint": "catalog:"`) satisfies this without repeating the version.

A package that publishes from a private repository cannot link to it, since each link would point readers at a page that they cannot open. Appending `configs.packageJsonPrivateRepo` drops the `bugs`, `homepage`, and `repository` requirements:

```ts
import { defineConfig } from 'eslint/config';

import config, { configs } from '@williamthorsen/eslint-config-typescript';

export default defineConfig(config, configs.packageJsonPrivateRepo);
```

Test files (`*.spec.*` / `*.test.*`) have several strict rules disabled (e.g., `no-unsafe-assignment`, `unbound-method`, `no-extraneous-class`) so that spec files are not reported for patterns that tests use routinely. They also get [`sky-pilot/no-real-time-sleep`](#sky-pilotno-real-time-sleep), which reports a wait on a real timer.

`unicorn/no-top-level-side-effects` reports a module that has runtime exports and mutates global state at its top level. It keeps the plugin's default and does not report calls whose effects it cannot determine; the rule's [`checkUnknownCalls`](https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/no-top-level-side-effects.md#checkunknowncalls) option enables that check.

[`n/no-unsupported-features/node-builtins`](https://github.com/eslint-community/eslint-plugin-n/blob/master/docs/rules/no-unsupported-features/node-builtins.md) reports a Node builtin API that is newer than the `engines.node` floor of the `package.json` nearest the linted file. It checks APIs, not option support: An option that an older Node ignores silently passes. The config sets the rule's `ignores` option to the browser APIs that Node implements only as experimental, which the rule would otherwise report at every floor: `EventSource`, `localStorage`, `navigator`, `Navigator`, `navigator.locks`, `sessionStorage`, `Storage`, `SubtleCrypto`, and `Worker`. Browser code can therefore share directories with server code without a config block of its own. A browser API that a later Node supports, such as `ErrorEvent` from Node 25, is still reported until the floor reaches that version. A consumer block that sets `ignores` replaces the shared list rather than extending it, so it restates these names alongside its own.

## File length

`max-lines` caps a source file at 300 lines and a test file (one matched by [`patterns.testFiles`](#file-patterns)) at 500, counting neither blank lines nor comments. A test file takes the higher ceiling because its fixtures and case tables repeat setup that source code would factor out. The rule reports at `warn` and is listed in [`advisoryRuleSeverities`](#advisory-rule-severities), so it stays a warning under `strict-lint` when that map caps promotion; otherwise `strict-lint` promotes it to an error.

To exempt generated files or change a ceiling, add a scoped block after this config:

```ts
export default defineConfig(
  tsConfig,
  { files: ['src/generated/**'], rules: { 'max-lines': 'off' } },
  { files: ['scripts/**'], rules: { 'max-lines': ['warn', { max: 400, skipBlankLines: true, skipComments: true }] } },
);
```

A block that sets a ceiling restates `skipBlankLines` and `skipComments`, because an options object replaces the earlier one rather than merging with it.

## Import order

`simple-import-sort/imports` sorts a module's imports into groups separated by a blank line, in this order:

1. Node built-ins with the `node:` prefix
2. Packages, such as `zod` or `@scope/pkg`
3. `@/` aliases
4. `~` aliases
5. `#` subpath imports
6. Any other absolute specifier, such as `$lib/foo`
7. Relative imports
8. Side-effect imports, such as `import './styles.css'`

Side-effect imports sort last and keep their source order, so a stylesheet follows the modules whose styles it overrides. The rule reports at `warn`, which `strict-lint` promotes to an error. To use another order, set `groups` on `simple-import-sort/imports` in a config object after this one.

## Type imports

A module's type and value imports go in one statement, with `type` on the specifier:

```ts
import { Component, type ComponentProps } from './Component.ts';
```

| Rule                                             | This config | Under `strict-lint` | Enforces                                                                               |
| ------------------------------------------------ | ----------- | ------------------- | -------------------------------------------------------------------------------------- |
| `@typescript-eslint/consistent-type-imports`     | `warn`      | `error`             | A type-only specifier has `type`; a mixed import is fixed to the combined form.        |
| `@typescript-eslint/no-import-type-side-effects` | `warn`      | `warn`              | A statement whose every specifier is a type is written as `import type`.               |
| `sky-pilot/no-split-imports`                     | `warn`      | `warn`              | Two statements importing one module merge into one, `type` moving onto the specifiers. |

`consistent-type-imports` is promoted to an error because under `verbatimModuleSyntax` its report changes what the compiled output imports at runtime. The other two report arrangement alone and are listed in [`advisoryRuleSeverities`](#advisory-rule-severities), which caps them at `warn` in any config that applies it; without it `strict-lint` promotes them too.

An all-type statement stays `import type { Foo }` rather than `import { type Foo }`: Under `verbatimModuleSyntax` TypeScript strips the inline specifiers and leaves a runtime side-effect import behind.

`sky-pilot/no-split-imports` merges every same-module group that one statement can contain: named specifiers, whether `type` is inline or top-level, and at most one default. It leaves alone a side-effect import (`import './m.ts'`), a namespace import, a type-only default (`import type d`), and a statement with import attributes, since none can join a named-specifier statement without changing what loads at runtime or which bindings are types; when the group's span contains a comment, it reports without fixing, so the comment survives. `import-x/no-duplicates` is not set: Its fixer mishandles exactly those shapes.

## Import cycles

`import-x/no-cycle` reports a circular import as an error. Nothing else in the toolchain catches one: A cycle compiles clean, and it appears at runtime as a binding that is briefly `undefined` rather than as a build failure.

The config supplies `settings['import-x/extensions']` itself, so the rule needs no wiring on the consumer's side. That setting, which is unrelated to the rule of the same name, lists the file extensions that the plugin opens when it builds its module graph. It defaults to `['.js', '.mjs', '.cjs']`, which is why a graph-walking rule reports nothing on a TypeScript source until it is set, and any other `import-x` rule that the config enables reads it too.

Three kinds of edge are passed over in silence, so a run with nothing reported is not by itself evidence of an acyclic graph:

- **A type-only import**, written either `import type { T } from './m.ts'` or `import { type T } from './m.ts'`. The rule excludes type-only edges by design. `tsc` cannot catch such a cycle either, because TypeScript erases them. [`sky-pilot/no-type-cycle`](#sky-pilotno-type-cycle) reports them when a project enables it.
- **A bare or scoped specifier**, such as `react` or `@scope/pkg`. The config sets `ignoreExternal`, which keeps the traversal out of `node_modules` and cuts the rule's run time by roughly twentyfold. It also drops a cycle running through a workspace sibling imported by its package name.
- **A specifier that the resolver cannot resolve**, such as a tsconfig `paths` alias. An unresolved specifier contributes no edge. `sky-pilot/no-type-cycle` resolves the alias, so enabling it covers this case for a cycle that includes a type-only edge; for one whose every edge is a value edge, point the bundled resolver at the project's tsconfig, which needs no additional package:

```ts
export default [
  ...baseConfig,
  {
    settings: {
      'import-x/resolver': { node: { tsconfig: { configFile: './tsconfig.json' } } },
    },
  },
];
```

Because ESLint merges `settings` deeply, this adds `tsconfig` to the resolver without displacing the `extensionAlias` that the config supplies, through which the rule follows a `.js` specifier to its TypeScript source. A TypeScript file keeps both; a JavaScript file gets the `tsconfig` resolver alone, its specifiers naming the files that they load.

## Custom rules (`sky-pilot`)

This config's own plugin contains ten rules. The TypeScript config enables seven of them, so they apply to `**/*.{ts,cts,mts,tsx}` only; a JavaScript file is unaffected unless a project enables them itself. Three are in neither preset: The base config enables [`no-real-time-sleep`](#sky-pilotno-real-time-sleep) in test files, and [`helpers-last`](#sky-pilothelpers-last) and [`no-type-cycle`](#sky-pilotno-type-cycle) are enabled per project.

| Rule                                    | `recommended` | `strict` | Enforces                                                                                |
| --------------------------------------- | ------------- | -------- | --------------------------------------------------------------------------------------- |
| `sky-pilot/helpers-last`                | opt-in        | opt-in   | Unexported functions come last, in region folds, sorted by name.                        |
| `sky-pilot/no-floating-disposable`      | `warn`        | `error`  | A disposable resource is bound with `using`, not discarded or left to a plain `const`.  |
| `sky-pilot/no-js-extension-for-ts`      | `error`       | `error`  | A specifier names a TypeScript source by its own extension, not by a JavaScript one.    |
| `sky-pilot/no-real-time-sleep`          | opt-in        | opt-in   | A test does not wait on a real timer; it advances fake timers.                          |
| `sky-pilot/no-split-imports`            | `warn`        | `error`  | A module is imported in one statement, with `type` on the specifiers that import types. |
| `sky-pilot/no-type-cycle`               | opt-in        | opt-in   | No module cycle passes through a type-only import, which `import-x/no-cycle` excludes.  |
| `sky-pilot/no-undefined-with-number`    | `error`       | `error`  | `Number()` is never passed a possibly-`undefined` value, which yields `NaN`.            |
| `sky-pilot/no-unpublished-barrel`       | `warn`        | `error`  | A barrel exists only at a module published by the package.                              |
| `sky-pilot/no-unused-map`               | `warn`        | `error`  | The result of `Array#map` is used, or the call is written as `forEach`.                 |
| `sky-pilot/prefer-function-declaration` | `warn`        | `error`  | An untyped function-valued variable is written as a function declaration.               |

`no-real-time-sleep` takes no preset severity: The base config sets it to `warn` in test files. `advisoryRuleSeverities` exempts `no-split-imports`, which reports arrangement (see [Type imports](#type-imports)), and none of the others, so [`@williamthorsen/strict-lint`](https://www.npmjs.com/package/@williamthorsen/strict-lint) promotes each of their warnings to an error: They report defects rather than style advice.

`createConfig.react()` adds a rule from a companion plugin, `sky-pilot-react/memoized-functions-returned-by-hook`, which requires that a function returned by a hook be memoized.

### `sky-pilot/helpers-last`

Enforces the helper half of the "Declaration order" convention in the [code-layout rulebook](https://github.com/williamthorsen/codeassembly-guidance/blob/main/packages/guidance/content/guidance/rulebooks/williamthorsen-code-layout-preferences.md#declaration-order). A helper is an unexported top-level function declaration; a function named in `export { name }`, `export default name`, or `export = name` is exported. Overload signatures and their implementation count as one helper, and an ambient `declare function` is not one. The rule reports four things, without a fix:

- **A helper outside a region fold.** A region runs from a top-level `// region | {Name}` line comment to its matching `// endregion | {Name}`, or to the end of the file when it is unclosed. Regions may nest, and a helper belongs to its innermost region.
- **An export after the helpers.** Once the outermost region that contains the file's first helper begins, every later export statement, re-exports included, is reported.
- **A test call after the helpers.** In the same position, every top-level call rooted at `describe`, `it`, or `test` is reported, such as `describe.each(table)(name, fn)`.
- **Unsorted helpers.** Within each region, helpers are sorted case-insensitively by name. The rule reports the first helper out of order in each region.

The helpers may sit in one `Helpers` region or in several named ones, and a region that contains no helper, such as `// region | Types`, may precede the exports:

```ts
export function build() {
  assertEmitSucceeded(emitPackage());
}

// region | Emit
function assertEmitSucceeded(succeeded: boolean) {
  /* ... */
}

function emitPackage() {
  /* ... */
}
// endregion | Emit
```

The rule is in neither preset, so that a project enables it once its code complies:

```ts
export default [
  ...baseConfig,
  {
    rules: { 'sky-pilot/helpers-last': 'error' },
  },
];
```

Other declarations, such as classes and function-valued constants, are not helpers: `sky-pilot/prefer-function-declaration` reports an untyped function-valued constant. The rule takes no options.

### `sky-pilot/no-floating-disposable`

Reports a resource that is acquired and never released, in either of the two shapes that leak. The message names `using` or `await using` to match the type, and the rule reads types, so it reports nothing when the parser supplies no TypeScript program.

**A discarded result.** A call or `new` expression whose result is dropped and whose type has `Symbol.dispose` or `Symbol.asyncDispose`. Such a result does nothing unless it is bound: The resource is acquired and never released, and nothing else reports the mistake, since the call typechecks. The rule reads an awaited call through the `await`, and reports a discarded `Promise<AsyncDisposable>` as well.

```ts
captureOutput(); // reported: the capture is installed and never removed
using captured = captureOutput(); // fine

await openHandle(); // reported: `openHandle` returns a Promise<AsyncDisposable>
await using handle = await openHandle(); // fine
```

**A resource bound to a plain declaration.** A `const`, `let`, or `var` whose initializer acquires a resource that the declaring scope then keeps. This leaks exactly as a discarded call does, and less visibly: Because the variable is read, `no-unused-vars` reports nothing either.

```ts
function assertsOnOutput() {
  const captured = captureOutput(); // reported: nothing releases the capture
  expect(captured.lines).toEqual(['ready']);
}
```

A suggestion rewrites the declaration keyword, making the fix one editor action. The rule withholds it when no valid edit exists: an `await using` outside an `async` function, and a declaration holding more than one declarator. The report still fires in both.

`checkDeclarations: false` keeps the discarded half and drops this one:

```js
export default defineConfig(config, {
  rules: {
    'sky-pilot/no-floating-disposable': ['warn', { checkDeclarations: false }],
  },
});
```

#### What the rule leaves alone

Three narrowings apply to both shapes:

- A call that yields its own receiver chains onto a resource that the caller already owns, so `server.listen(3000)` is left alone even though a `net.Server` is async-disposable. Either a signature declaring `this` as its return type or a call whose type is the receiver's own qualifies. A fluent method is covered whether it annotates `this`, annotates its own class type, or leaves the return inferred. The rule trusts the declared return type: A method that builds a fresh resource while declaring one of those returns is skipped too.
- A call whose type is identical to one of its argument types has passed ownership on rather than acquired anything. That is the shape of a registrar such as `<T extends Disposable>(resource: T): T`. The comparison is of types, not resources, so a callee that builds a fresh resource while declaring the type that it received on both sides is skipped too.
- An `allow` option names callees that the rule leaves alone, whether the result is discarded on purpose or is not a resource at all. It matches the callee's final name (`timers.setTimeout` matches alongside `setTimeout`) and adds to the defaults rather than replacing them:

```js
export default defineConfig(config, {
  rules: {
    'sky-pilot/no-floating-disposable': ['warn', { allow: ['registerHandle'] }],
  },
});
```

The defaults cover two families. Node's timer globals, `setImmediate`, `setInterval`, and `setTimeout`, return a `Timeout` implementing `Symbol.dispose`, so the rule would otherwise report a bare `setTimeout(fn, ms);`, a resource that is meant to be discarded. `node:crypto`'s stream factories, `createCipheriv`, `createDecipheriv`, `createHash`, `createHmac`, `createSign`, and `createVerify`, return a `Transform` or `Writable`, inheriting `Symbol.asyncDispose` from the stream base while owning no descriptor, socket, process, or lock: Nothing needs binding, because nothing is released. The rule matches both families by name alone. A userland `createHash` is exempt alongside `node:crypto`'s, and no option narrows the defaults back.

A declaration is left alone in five further cases, in each of which `using` would be the wrong binding:

- **The resource escapes.** A variable that is returned, passed as an argument, assigned onward, placed in a literal, reassigned, or read from a nested function belongs to something outliving the declaring scope. Only a member access on the resource itself can keep the declaration reportable.
- **It is handed a callback.** A call on the resource, or on one of its properties, that takes a function argument schedules work that the block does not contain, as `child.on('close', resolve)` and `child.stdout.on('data', collect)` do; `using` would release the resource before the callback runs. The argument is recognized by its type, so a named handler counts alongside an inline arrow. Because no signature distinguishes a retained listener from a synchronous higher-order call, `captured.lines.forEach(...)` leaves the declaration alone too, and one such reference is enough to do it. An argument whose type does not show whether it is a function, such as a spread or an `any`, is taken to be one.
- **It is at module or global scope.** `using` releases a module-level resource at the end of module evaluation, before any importer runs, so a singleton declared there must keep its `const`.
- **It is released by hand.** A `Symbol.dispose` or `Symbol.asyncDispose` call on the variable already frees the resource. Preferring `using` over a hand-written `finally` belongs to `unicorn/prefer-dispose`.
- **A `var` is read past its block.** Because `using` is block-scoped, rebinding one would leave the later read out of scope.

A deliberate discard is marked with `void`, or with an inline disable that states its reason:

```ts
void captureOutput();

// eslint-disable-next-line sky-pilot/no-floating-disposable -- the pool disposes this handle
acquireHandle();
```

typescript-eslint's `no-misused-disposable` covers these cases and more, but it is [still in draft](https://github.com/typescript-eslint/typescript-eslint/pull/12659).

### `sky-pilot/no-js-extension-for-ts`

Reports a relative or `#` specifier written with a JavaScript extension (`.js`, `.jsx`, `.mjs`, or `.cjs`) that resolves to a TypeScript source of the same base name, and fixes it to that source's extension:

```ts
import { a } from './a.js'; // fixed to './a.ts'
import { B } from './b.js'; // fixed to './b.tsx' when the source is `b.tsx`
export * from '#src/c.js'; // fixed to '#src/c.ts'
```

The specifier resolves as `tsc` resolves it, through the TypeScript program built by the project service, so a `#` subpath import resolves through the package's `imports` map. Because the rule reads the program, it reports nothing when the parser supplies none.

Every form that names a module is checked: an import, type-only or not, a side-effect import, a re-export, an `import()` expression or type, and `import x = require()`. Three kinds of specifier are passed over:

- **A specifier that resolves to a declaration file**, such as `./m.js` beside `m.d.ts`: The declaration describes JavaScript that exists at the written path.
- **A bare specifier**, which names a path that a package publishes, including a tsconfig `paths` alias such as `@/m.js`.
- **A specifier that resolves to nothing**, which `tsc` reports itself.

A specifier that omits its extension is reported by `import-x/extensions`. The rule takes no options.

### `sky-pilot/no-real-time-sleep`

Reports a promise that waits on a real timer in a test file, where it passes on an idle machine and fails intermittently under load. The base config enables it at `warn` for the files that [`patterns.testFiles`](#file-patterns) matches, JavaScript and TypeScript alike, and neither preset includes it, since a delay in production code is not a defect.

It reports where the sleep is created, so a `sleep()` helper is reported at its definition:

- a `new Promise` whose executor resolves from the global `setTimeout` (or `globalThis.setTimeout`), by passing `resolve` as the handler or by calling it anywhere inside the handler;
- a call to `setTimeout` from `node:timers/promises` or `timers/promises`, through a named import, renamed or not, or a namespace or default import.

A delay that is omitted or a literal `0` is left alone, because it yields one turn of the event loop rather than waiting on a duration. A `setTimeout` that a local declaration shadows is also left alone.

Run the test on fake timers and advance them explicitly:

```ts
beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

it('stops polling after the job finishes', async () => {
  startPolling();
  await vi.advanceTimersByTimeAsync(1000);

  expect(fetchStatus).toHaveBeenCalledTimes(2);
});
```

A test whose timer runs in another process cannot fake the clock, and polls on a condition with a deadline instead. That poll, and a timer promise that a test creates under fake timers and then advances, take an inline disable comment naming the reason:

```ts
// eslint-disable-next-line sky-pilot/no-real-time-sleep -- polls a server running in a child process
await new Promise((resolve) => setTimeout(resolve, 50));
```

The rule takes no options.

### `sky-pilot/no-type-cycle`

Reports a cycle in the module graph that passes through at least one type-only import. The rule is in neither preset, because TypeScript erases a type-only import: The cycle is cut at that edge, so it cannot exist in the emitted JavaScript.

One configuration keeps the cycle in the output, and is the reason to enable the rule. Under `verbatimModuleSyntax` TypeScript strips an inline type specifier without dropping the statement: `import { type A } from './a.ts'` emits `import {} from './a.ts'`, a live module load that keeps the cycle in the output. `import-x/no-cycle` does not report that case: It treats a statement whose specifiers are all inline `type` as type-only and skips it, which leaves this rule as the only one that reports it.

```ts
export default [
  ...baseConfig,
  {
    rules: { 'sky-pilot/no-type-cycle': 'error' },
  },
];
```

Without `verbatimModuleSyntax` the rule still reports every cycle that it finds, as a layering defect rather than a runtime one. Enabled either way, the two cycle rules divide the cycles on TypeScript sources between them: `import-x/no-cycle` reports a cycle whose every edge is a value edge, and this rule reports every other cycle.

The graph comes from the TypeScript program built by the project service, so a specifier resolves as `tsc` resolves it. A tsconfig `paths` alias and a `.d.ts` both contribute edges, neither of which the bundled `import-x` resolver resolves. Because the rule reads the program, it reports nothing when the parser supplies none.

Five spellings make a type-only edge, matching what TypeScript erases:

```ts
import type { T } from './m.ts';
import { type T } from './m.ts';
export type { T } from './m.ts';
export { type T } from './m.ts';
type Q = import('./m.ts').T;
```

The rule reports at the statement that begins the cycle, and the message names the chain of modules: A cycle spanning a directory of layered modules appears as a path rather than as one file.

Four things are passed over:

- **A cycle whose every edge is a value edge**, which `import-x/no-cycle` reports. Reporting it here too would put two messages on one statement.
- **A dynamic `import('./m.ts')` expression**, which loads asynchronously and so leaves no binding briefly `undefined`.
- **A file from `node_modules` or from TypeScript's own `lib`**, excluded by where it comes from rather than by what kind of file it is: A hand-written `.d.ts` in the project's own source is part of the graph.
- **A JavaScript file**, which no type-aware rule checks. `import-x/no-cycle` is the only cycle guard there.

The rule takes no options.

### `sky-pilot/no-unpublished-barrel`

Reports a file whose body contains only imports and re-exports (a barrel) unless the package publishes that module. Importing one symbol through a barrel loads every module re-exported by the barrel, so a barrel is justified at a package's entry point and nowhere else.

The rule computes the exemption from the linted file's own manifest; a consuming repo configures nothing. The rule finds the nearest ancestor `package.json`, collects every string appearing anywhere in its `exports` value, and leaves the file alone when either the path emitted by its build or the file's own package-relative path is among them. Matching the strings rather than the keys covers the bare-string form (`"exports": "./dist/esm/index.js"`) and the conditional-object form alike, and needs no list of condition names. A collected target containing `*` covers every path that the `*` spans, `/` included, as Node's subpath patterns do, and one ending in `/` covers everything below it.

That second match covers a package that publishes source instead of a build. A manifest naming `./src/mod.ts` states that `src/mod.ts` is an entry point, and no source-to-build mapping could say the same, since the mapping always rewrites the extension. The match disregards `sourceDir`, so a package with no source directory publishes `./mod.ts` the same way. It also follows the rules above: A `*` or trailing-slash target spans source paths as it spans built ones.

When the manifest declares no `exports`, the legacy `bin`, `main`, `module`, and `types` fields name the published paths in its place. Because a manifest declaring none of them publishes nothing, every barrel under it is reported: This is the application repository, where no barrel has an entry point. A file with no ancestor `package.json` at all is reported by nothing, an absent manifest being an absence of information rather than a statement that the package publishes nothing.

Mapping a source path onto the path emitted by the build is the one input that the manifest does not supply. It comes from an option, which defaults to the layout that this package itself uses:

```js
export default defineConfig(config, {
  rules: {
    'sky-pilot/no-unpublished-barrel': ['warn', { outDir: 'dist/esm', sourceDir: 'src' }],
  },
});
```

When the mapping does not match the build, the rule reports every published entry point rather than going quiet, and the message names both the path that it computed and the file's own, so the setting to correct is visible in the report. A package that publishes source needs no such setting, its entry points matching by their own paths.

A file under `__fixtures__`, `__mocks__`, `__tests__`, or `test-utils` is exempt, since test scaffolding is not published. A barrel at a vendor boundary, a directory containing the only permitted import site for an external dependency, takes an inline disable comment naming that boundary:

```ts
/* eslint-disable sky-pilot/no-unpublished-barrel -- the sole permitted import site for the vendor SDK */
```

`unicorn/no-barrel-files` detects the same files, but it takes no options, so exempting an entry point through it would mean a glob list in every consuming repo. This config leaves it off.

## Granular config access

The default export is the catch-all "everything on" preset. For à la carte composition, import individual configs:

```js
import { defineConfig } from 'eslint/config';

import { configs } from '@williamthorsen/eslint-config-typescript';

export default defineConfig(
  configs.typeScript,
  configs.import,
  // skip configs.unicorn entirely
);
```

| Config                           | Targets                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| `configs.javaScript`             | core JavaScript rules                                                              |
| `configs.typeScript`             | TypeScript rules (type-aware)                                                      |
| `configs.eslintComments`         | `eslint-disable` comment hygiene                                                   |
| `configs.import`                 | import order and resolution                                                        |
| `configs.n`                      | Node.js (`eslint-plugin-n`) rules                                                  |
| `configs.simpleImportSort`       | sorted imports                                                                     |
| `configs.unicorn`                | `eslint-plugin-unicorn` rules                                                      |
| `configs.json`                   | JSON rules                                                                         |
| `configs.json5`                  | JSON5 rules (apply _after_ `configs.json`)                                         |
| `configs.packageJson`            | `package.json` rules                                                               |
| `configs.packageJsonPrivateRepo` | link fields dropped for a private repository (apply _after_ `configs.packageJson`) |
| `configs.yaml`                   | YAML rules                                                                         |

## Framework configs (lazy-loaded)

Framework-specific configs are exposed via `createConfig` so that their plugin dependencies (`@eslint-react/eslint-plugin`, `@next/eslint-plugin-next`, etc.) load only when used. Every factory resolves to a config array, so spread each one (or pass them through `extends`):

```js
import { defineConfig } from 'eslint/config';

import config, { createConfig } from '@williamthorsen/eslint-config-typescript';

export default defineConfig(
  config,
  ...(await createConfig.react()),
  ...(await createConfig.jsxA11y()),
  ...(await createConfig.next()),
);
```

Scope the test-oriented factories to the test files rather than spreading them across the whole project. Applied to ordinary source, `vitest/require-hook` reports on every top-level statement:

```js
import { defineConfig } from 'eslint/config';

import config, { createConfig, patterns } from '@williamthorsen/eslint-config-typescript';

export default defineConfig(config, {
  files: patterns.testFiles,
  extends: [await createConfig.vitest(), await createConfig.reactTestingLibrary()],
});
```

`patterns.testFiles` covers JavaScript as well as TypeScript test files. Three of the Vitest rules read type information (`unbound-method`, `valid-title`, and `prefer-describe-function-title`), and each aborts the ESLint run rather than degrading when a file has no parser services, so `createConfig.vitest()` disables all three on JavaScript globs. That makes the scoping above safe whether or not the JavaScript test files get a type-aware parser.

| Method                               | Loads                                                      |
| ------------------------------------ | ---------------------------------------------------------- |
| `createConfig.react()`               | `@eslint-react/eslint-plugin`, `eslint-plugin-react-hooks` |
| `createConfig.next()`                | `@next/eslint-plugin-next`                                 |
| `createConfig.jsxA11y()`             | `eslint-plugin-jsx-a11y-x`                                 |
| `createConfig.reactTestingLibrary()` | `eslint-plugin-jest-dom`, `eslint-plugin-testing-library`  |
| `createConfig.vitest()`              | `@vitest/eslint-plugin`                                    |

This package declares these plugins as optional [peer dependencies](#peer-dependencies). A project that calls a factory declares that factory's plugins itself, and pnpm links them to this package from that declaration.

`createConfig.react()` extends `@eslint-react`'s [`recommended-type-checked` preset](https://eslint-react.xyz/docs/presets), takes the hooks and React Compiler rules from `eslint-plugin-react-hooks` in place of the preset's ports of them, and adds `@eslint-react/no-missing-component-display-name` and `@eslint-react/dom-no-unsafe-target-blank`. It scopes these rules to code files, so that spreading the factory leaves the base config's JSON and YAML files to their own rules. It turns the preset's type-aware rules off on JavaScript globs, because the base config gives JavaScript files no type information, and a type-aware rule aborts the ESLint run on a file without it.

`createConfig.next()` leaves `settings.next.rootDir` to the consumer, and `no-html-link-for-pages` needs it to be absolute. The plugin globs the value against the working directory, and falls back to that directory when the setting is absent. Under either, a repo linted from anywhere but the app's own directory finds no pages directory, and the rule stops running without failing the lint run:

```js
export default defineConfig(config, ...(await createConfig.next()), {
  settings: { next: { rootDir: import.meta.dirname } },
});
```

## File patterns

For composing scoped configs without re-deriving the globs:

```js
import { defineConfig } from 'eslint/config';

import { patterns } from '@williamthorsen/eslint-config-typescript';

export default defineConfig({
  files: patterns.typeScriptFiles,
  rules: {
    // TypeScript-only overrides
  },
});
```

| Constant                        | Value                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------- |
| `patterns.javaScriptFiles`      | `['**/*.{js,cjs,mjs,jsx}']`                                                  |
| `patterns.typeScriptFiles`      | `['**/*.{ts,cts,mts,tsx}']`                                                  |
| `patterns.codeFiles`            | both of the above                                                            |
| `patterns.testFiles`            | `['**/*.{spec,test}.{js,cjs,mjs,jsx}', '**/*.{spec,test}.{ts,cts,mts,tsx}']` |
| `patterns.javaScriptExtensions` | `['{js,cjs,mjs,jsx}']`                                                       |
| `patterns.typeScriptExtensions` | `['{ts,cts,mts,tsx}']`                                                       |
| `patterns.codeExtensions`       | both                                                                         |

## Ignore lists

The preset skips every untracked path that git ignores in the repository containing the working directory, whether the pattern comes from a `.gitignore` at any depth, `.git/info/exclude`, or `core.excludesFile`. A tracked file is linted whatever pattern matches it. The preset reads the list once, when the config loads, so a long-lived process such as an editor lints a newly ignored path until it reloads the config. Outside a repository, or where git cannot run, the preset lints as it would without the list.

The package also exports two lists of globs, which the preset does not apply. A consumer opts in by spreading them into `globalIgnores`:

```js
import { defineConfig, globalIgnores } from 'eslint/config';

import config, { commonIgnores, toolIgnores } from '@williamthorsen/eslint-config-typescript';

export default defineConfig(config, globalIgnores([...commonIgnores, ...toolIgnores, 'fixtures/**']));
```

Both are also reachable from the `./ignores` subpath, for a consumer who wants the lists without the config.

What separates them decides where a new glob belongs. `commonIgnores` collects three kinds of path:

- Build output: `dist/`, `dist-ssr/`, `coverage/`, and minified files.
- Directories holding nothing a developer authored: `local/` and `tmp/`.
- Files on which no rule can usefully report: shell scripts and lockfiles, which no config parses; `CHANGELOG*` and `LICENSE*`; and `**/*.md/*.ts`, which parses but belongs to no tsconfig, so the project service cannot type it.

None of it depends on which tools a repo runs, which separates this list from `toolIgnores`.

`toolIgnores` collects content that a named developer tool owns and generates. Its entries are facts about which tools a repo happens to run:

| Entry                       | Owner                            |
| --------------------------- | -------------------------------- |
| `**/.claude/**`             | Claude Code                      |
| `**/.readyup/**/*.js`       | readyup, compiled kit bundles    |
| `**/.readyup/manifest.json` | readyup, the recorded kit hashes |
| `**/.rovo/**`               | Rovo Dev                         |
| `**/.rovodev/**`            | Rovo Dev                         |

Only the readyup entries are scoped, because `.readyup/` also contains authored TypeScript: the kit declaration and the predicates that it composes, which stay linted. The two entries that are ignored are ones of which rdy records a hash, so an autofix rewriting either makes the kit report as stale.

## Advisory rule severities

`advisoryRuleSeverities` maps the rules that this config sets (`@typescript-eslint/no-deprecated`, the two type-import rules `@typescript-eslint/no-import-type-side-effects` and `sky-pilot/no-split-imports`, `eslint-comments/require-description`, most of the `unicorn` `prefer-*` set, `max-lines`, and their neighbours) to `'warn'`, because they report style, structure, and modernization advice rather than defects. Rules that this config disables outright are not included.

Add a reason after `--` on ESLint directives, for example `// eslint-disable-next-line no-console -- CLI output goes to stdout`. A missing description produces a warning.

Use it with [`@williamthorsen/strict-lint`](https://www.npmjs.com/package/@williamthorsen/strict-lint) to exempt them from error promotion, so that a stricter CI run still fails on genuine defects only:

```ts
// .config/strict-lint.config.ts
import { advisoryRuleSeverities } from '@williamthorsen/eslint-config-typescript';
import { defineConfig } from '@williamthorsen/strict-lint/config';

export default defineConfig({
  maxSeverity: { ...advisoryRuleSeverities },
});
```

Or spread it into an ordinary flat-config `rules` block to set those severities directly:

```js
import { advisoryRuleSeverities } from '@williamthorsen/eslint-config-typescript';

export default [{ rules: { ...advisoryRuleSeverities } }];
```

An unscoped block applies `'warn'` everywhere, including in test files, in which this config turns `unicorn/consistent-function-scoping` and `unicorn/no-useless-undefined` off. Scope the block with `files` to keep those exceptions.

## Peer dependencies

| Dependency                      | Range      | Optional |
| ------------------------------- | ---------- | -------- |
| `@eslint-react/eslint-plugin`   | `^5.30.10` | Yes      |
| `@next/eslint-plugin-next`      | `^16.3.5`  | Yes      |
| `@vitest/eslint-plugin`         | `^1.6.27`  | Yes      |
| `eslint`                        | `>=10`     |          |
| `eslint-plugin-jest-dom`        | `^5.10.1`  | Yes      |
| `eslint-plugin-jsx-a11y-x`      | `^0.2.1`   | Yes      |
| `eslint-plugin-react-hooks`     | `^7.1.1`   | Yes      |
| `eslint-plugin-testing-library` | `^7.16.2`  | Yes      |
| `readyup`                       | `>=0.33.0` | Yes      |
| `typescript`                    | `>=5.7`    |          |

`readyup` is needed only to run the readiness kit described below, and each plugin only for the [framework config](#framework-configs-lazy-loaded) that loads it.

## Checking the configuration

This package ships a [ReadyUp](https://www.npmjs.com/package/readyup) kit that checks whether the project is wired correctly for the installed version. It is a migration aid rather than a CI gate: Only a failure that stops ESLint loading or running the config is reported as an error, and everything else caps at a warning.

Run it once:

```shell
pnpm exec rdy run --from npm:@williamthorsen/eslint-config-typescript
```

Or list it in `.config/readyup.config.ts` to include it in every `rdy run --sources`:

```ts
import { defineRdyConfig } from 'readyup';

export default defineRdyConfig({
  sources: ['npm:@williamthorsen/eslint-config-typescript'],
});
```

The `readyup >=0.33.0` peer names the version against which the kit is developed and tested. Below 0.33.0, readyup does not report the repo root among a monorepo's workspaces, so the kit supplies the root itself and sweeps every member package alongside it. The kit declares readyup 0.25.0 as its floor (`minReadyupVersion`), the oldest release that runs its checks correctly, so readyup does not warn of version skew when the running release is older than the one that compiled the kit.

The kit runs at the version resolved from the project's `node_modules` and reports whether the configuration matches that version. It never reports whether that version is current.

Two checks judge each eslint config's language, at the repo root and in every workspace, and both skip below ESLint 10, which cannot load a TypeScript config. The kit reports a JavaScript config sharing a directory with a TypeScript one as an error, because the loader resolves the JavaScript basename first and the TypeScript config never runs. It warns on every JavaScript config, a shadowing one included, since a lone JavaScript config still loads.

The check that the root config extends this package matches the package specifier as text, or a path into a workspace that provides the package: A config reaching it through a local re-export or a path alias is reported as not extending it.

The `settings.next.rootDir` check matches `createConfig.next()` or the plugin's own specifier the same way. Because a config reaching the factory through a local re-export names neither, one that also sets no `rootDir` goes unreported rather than reporting a wrong failure. One that does set it is still judged on the value that it writes.

The extension-import check reports a `tsconfig.json` whose effective compiler options permit no import path ending in a TypeScript extension, which the config requires of every relative specifier naming a TypeScript source. It reads the one at the repo root and one per workspace, resolving each setting through the `extends` chain, so a value supplied by a base counts as the consumer's own. A repo declaring no `tsconfig.json` contains no TypeScript to measure, and the check skips.

The enumeration check judges each eslint config against the nearest `tsconfig.json` at or above its directory, which is the config that the project service resolves; a sibling under another basename, such as `tsconfig.build.json`, goes unread. It reports a `files` or `include` that names the eslint config's siblings one by one without naming the config itself. When nothing enumerates, it stays silent rather than reporting every project whose inputs omit the file: A root declaring `files: []` alongside `references`, or a project reached through `allowDefaultProject`, covers the config by a route that its own inputs do not show.

Both tsconfig checks judge only the `tsconfig.json` files whose `extends` chain they read in full. A file that does not parse, or one that extends a config that does not resolve or does not parse, such as a published base before `install`, is named in the check's result rather than judged. A check that could read none of the chains that it needs skips.

## License

ISC.
