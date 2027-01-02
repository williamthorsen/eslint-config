# Changelog

All notable changes to this project will be documented in this file.

## 26.0.0 — 2027-01-02

### 🎉 Features

- 🚨 **Breaking:** Builds `createConfig.jsxA11y()` on `eslint-plugin-jsx-a11y-x`, the eslint-community fork of `eslint-plugin-jsx-a11y` whose `eslint` peer range admits ESLint 10, which changes the optional peer dependency and the rule prefix from `jsx-a11y/` to `jsx-a11y-x/`. (#414)

### 🐛 Bug fixes

- Fixes the issue that `createConfig.react()`, when spread beside the base config as the README shows, applied `@eslint-react`'s type-aware rules to JSON and YAML files and aborted the ESLint run. (#413)

## 25.0.0 — 2026-12-31

### 🎉 Features

- 🚨 **Breaking:** Replaces `eslint-plugin-react` with `@eslint-react/eslint-plugin` (`^5.30.10`) as the optional peer of `createConfig.react()`, which now extends that plugin's `recommended-type-checked` preset, keeps the hooks rules from `eslint-plugin-react-hooks`, and reports React rules under `@eslint-react/` rather than `react/`. (#407)
- Upgrades `typescript-eslint` from 8.77.0 to 8.79.0, which adds the `@typescript-eslint/no-unnecessary-type-annotations`, `@typescript-eslint/no-unsafe-never`, and `@typescript-eslint/restrict-comparison-operands` rules at the error level to the `strictTypeChecked` set that `@williamthorsen/eslint-config-typescript` extends. (#410)

### 📦 Dependencies

- Upgrades `eslint-plugin-import-x` from 4.20.4 to 4.20.5, a patch release that fixes defects in existing rules, among them `import-x/no-cycle`, `import-x/no-duplicates`, and `import-x/no-extraneous-dependencies`. (#410)
- Upgrades the development installs of `@vitest/eslint-plugin` to 1.6.30 and `eslint-plugin-jest-dom` to 5.12.7 without changing their peer ranges, and removes the `eslint-plugin-jest-dom>eslint` peer allowance from `pnpm-workspace.yaml`, which the plugin's own `eslint` peer range makes unnecessary. (#410)

## 24.1.0 — 2026-12-24

### 🎉 Features

- Adds the browser APIs that Node implements only as experimental, such as `navigator`, `localStorage`, `EventSource`, and `Worker`, to the `ignores` option of `n/no-unsupported-features/node-builtins` in `@williamthorsen/eslint-config-typescript`, so that the rule no longer reports them at every `engines.node` floor. (#403)

## 24.0.0 — 2026-12-23

### 🎉 Features

- 🚨 **Breaking:** Enables `n/no-unsupported-features/node-builtins` at error in `@williamthorsen/eslint-config-typescript`, so that the rule reports a Node builtin API that is newer than the `engines.node` floor of the nearest `package.json`, as well as browser APIs that Node implements as experimental, such as `navigator` and `localStorage`. (#401)

## 23.3.1 — 2026-12-23

### 🐛 Bug fixes

- Fixes the issue that `@williamthorsen/eslint-config-typescript` declared `@typescript-eslint/utils` as a loosely ranged peer, which made every consumer declare it and installed a second copy of the `@typescript-eslint/*` packages when the consumer's version was newer than the config's pinned `typescript-eslint`. (#399)

## 23.3.0 — 2026-12-21

### 🎉 Features

- Upgrades `eslint-plugin-unicorn` from 80.0.0 to 81.0.2, which enables `unicorn/no-adjacent-block-comments`, `unicorn/no-magic-escape-sequences`, `unicorn/prefer-map-get`, `unicorn/prefer-named-character-references`, and `unicorn/prefer-string-coercion` at the severity that the plugin's recommended preset gives them. (#396)

### 📦 Dependencies

- Upgrades `eslint-plugin-import-x` to 4.20.4, `@next/eslint-plugin-next` to 16.5.3, and `eslint-plugin-jest-dom` to 5.12.4, all of which are bug-fix patch releases. (#396)

## 23.2.1 — 2026-12-08

### 📦 Dependencies

- Upgrades `typescript-eslint`, `@typescript-eslint/utils`, and `@typescript-eslint/rule-tester` from 8.74.0 to 8.75.0 and `@next/eslint-plugin-next` from 16.5.0 to 16.5.1, which raises the `typescript-eslint` version that `@williamthorsen/eslint-config-typescript` installs for its consumers. (#394)

## 23.2.0 — 2026-12-06

### 🎉 Features

- Upgrades `eslint-plugin-unicorn` from 79.0.0 to 80.0.0, which enables the new `unicorn/require-spread-parentheses` and `unicorn/prefer-regexp-exec` rules from the plugin's `recommended` preset and turns off `unicorn/no-async-promise-finally`, which the preset no longer includes. (#390)
- Sets `unicorn/prefer-options-parameter`, which unicorn 80 adds to `recommended` to flag an optional positional parameter placed before an options object, to `warn` rather than `error`, because the rule reports the shape of a signature rather than a defect and does not offer a fix. (#390)

### 🐛 Bug fixes

- Fixes the issue that the default config's git-ignores block omitted an ignored directory, such as `.venv/` or `node_modules/`, inside a directory that git does not track yet, which made ESLint lint files that `.gitignore` excludes. (#386)

### 📦 Dependencies

- Upgrades `typescript-eslint`, `@typescript-eslint/rule-tester`, and `@typescript-eslint/utils` from 8.73.0 to 8.74.0; because `@williamthorsen/eslint-config-typescript` declares `typescript-eslint` as a runtime dependency, its consumers install 8.74.0 as well. (#389)
- Upgrades `eslint-plugin-import-x` from 4.18.1 to 4.19.0 and `eslint-plugin-package-json` from 1.14.0 to 1.15.0, two runtime dependencies of `@williamthorsen/eslint-config-typescript`. (#392)
- Upgrades the development tooling, `lefthook` from 2.2.4 to 2.3.1, `prettier` from 3.10.1 to 3.10.2, and the dev-only `@next/eslint-plugin-next` from 16.4.6 to 16.5.0, and raises the Node pin in `.tool-versions` from 26.13.1 to 26.14.0. (#392)

## 23.1.1 — 2026-11-29

### Notes

- Forced version bump.

## 23.1.0 — 2026-11-21

### 🎉 Features

- Adds `configs.packageJsonPrivateRepo`, which turns off `package-json/require-bugs`, `package-json/require-homepage`, and `package-json/require-repository` for a public package whose repository is private, and leaves the other publishable-package requirements in force. (#382)

### 📦 Dependencies

- Upgrades `toolbelt.vitest` to 0.14.0, `toolbelt.testing` to 0.9.0, `toolbelt.packaging` to 0.10.0, `toolbelt.filesystem` to 0.12.0, `toolbelt.strings` to 11.0.0, and `toolbelt.errors` to 0.11.4, and moves each import of an export that changed entry point, which leaves the published `strict-lint` code importing `findProjectRoot` and `loadConfigCascade` from `/candidate`. (#384)

## 23.0.0 — 2026-11-17

### 🐛 Bug fixes

- Fixes the issue that the readyup kit's extension-import and enumeration checks ignored a `tsconfig.json` that did not parse and judged one whose `extends` did not resolve as though the unresolved configs did not exist, which let them pass without judging anything or fail a tsconfig that an uninstalled base config would have permitted. (#333)
- 🚨 **Breaking:** Fixes the issue that the JSON, JSON5, and YAML configs never enabled the rules of the `recommended-with-jsonc` and `recommended` configs from `eslint-plugin-jsonc` and `eslint-plugin-yml`, and now enables them at error, except for `yml/no-empty-mapping-value` and the jsonc rules that reject JSON5 syntax. (#336)
- Fixes the issue that `sky-pilot/prefer-function-declaration` skipped an arrow function that does not use `this` whenever the enclosing method, or a function nested inside the arrow, used `this`. (#337)
- Fixes the issue that readyup 0.35.0 and later reported a false `version-skew` warning for the readiness kits of `@williamthorsen/eslint-config-typescript` and `@williamthorsen/tsconfig` whenever the running readyup was older than the release that compiled the kit, by declaring readyup 0.25.0 as each kit's `minReadyupVersion`. (#380)

### ♻️ Refactoring

- Replaces the bare `try`/`catch` wrappers around `getParserServices` in `no-floating-disposable`, `no-js-extension-for-ts`, `no-type-cycle`, and `no-unused-map` with a shared `findParserServices` helper, which checks for both node maps rather than catching every error and silently disabling the rule. (#329)
- Exports each internal config module, each sky-pilot rule, and the sky-pilot-react configs by name instead of as a default, and moves each rule module's helpers below its exported rule into a single helpers region. (#331)
- Renames the check functions in both readyup kits with a leading `check`, such as `noLegacyParserProject` to `checkNoLegacyParserProject`, and re-sorts each kit's Helpers region to match. (#334)
- Moves each unexported top-level function into a sorted "Helpers" region fold at the end of its module across all three workspaces and the root tests, and alphabetizes the exports of `packages/strict-lint/src/common/severity.ts`. (#357)

### 🧪 Tests

- Makes `lintFixture` and `fixText` fail with the file's name and ESLint's parse error when the input does not parse, and removes the 21 `fatalErrorCount` assertions and the local guard in `baseConfig.tool.test.ts` that guarded against a vacuous pass one test at a time. (#332)
- Replaces the per-file `listCycleMessages` and `listSortMessages` copies with a `listRuleMessages` exported by `lintFixture.ts` that takes the rule id, and moves `toLinterConfigs` from `lintFixture.ts` and `fixText.ts` into its own module in the test utilities. (#332)
- Builds the 15 declaration-rebinding cases in `no-floating-disposable.rules.tool.test.ts` through a `buildRebindCase` helper, which derives the expected suggestion output by rebinding the code's declaration with the given keyword, so that a case no longer restates its error and output by hand. (#335)
- Moves the lint test helpers `lintFixture`, `fixText`, and `toLinterConfigs`, with their `parseGuard` test, from `src/configs/test-utils/` to `src/test-utils/`, the nearest common ancestor of the tests that import them. (#341)
- Adds `relativePathToDir.unit.test.ts`, which passes an explicit `currentDir` and sets the working directory to a temporary repo root, and checks the path that `relativePathToDir` returns for a sibling, an outside, and an ancestor target. (#342)
- Replaces the two local copies of `buildChainEntry` in the readiness tests with `makeTsconfigChainEntry` from `readyup/testing`, which readyup maintains beside the `TsconfigChainEntry` type, and deletes both `test-utils/buildChainEntry.ts` files. (#377)

### 📦 Dependencies

- Upgrades `@williamthorsen/toolbelt.errors` to 0.11.0, `toolbelt.filesystem` to 0.11.1, `toolbelt.packaging` to 0.9.0, and `toolbelt.testing` to 0.8.4, and adapts strict-lint's `describeRootSource` to the `ProjectRoot` type of `toolbelt.packaging` 0.9.0, which is now a union discriminated by `source`. (#344)
- Upgrades the catalog's `readyup` from 0.46.2 to 0.46.3 and recompiles the `@williamthorsen/tsconfig` and `@williamthorsen/eslint-config-typescript` kits, whose bundles and manifests record the compiler's version. (#344)

### 📚 Documentation

- States in the doc comment of `relativePathToDir` that `targetDir` is resolved against `currentDir`, which defaults to the module's own directory inside the installed package, and that a caller therefore passes its own directory, such as `import.meta.dirname`. (#342)

## 22.1.0 — 2026-11-15

### 🎉 Features

- Lowers the `engines.node` floor of `@williamthorsen/strict-lint`, `@williamthorsen/tsconfig`, and `@williamthorsen/eslint-config-typescript` from `>=26` to `>=24`, so that the packages support Node 24, an LTS line until April 2028. (#314)

## 22.0.0 — 2026-11-13

### 🎉 Features

- 🚨 **Breaking:** Adds the type-aware rule `sky-pilot/no-js-extension-for-ts`, enabled as an error in both presets, which reports a relative or `#` subpath-import specifier that names a TypeScript source by a JavaScript extension and whose autofix rewrites the specifier to that source's extension. (#302)
- Adds the opt-in rule `sky-pilot/helpers-last`, which reports an unexported top-level function that is outside a `// region | {Name}` fold or out of name order within its region, and an export or a `describe`, `it`, or `test` call that follows the first region containing such a function. (#308)
- 🚨 **Breaking:** Adds a `no-restricted-syntax` entry to the base config that reports `error instanceof Error ? error.message : String(error)` in TypeScript and JavaScript files and directs the developer to a shared helper such as `describeError` from `@williamthorsen/toolbelt.errors`, while a ternary with any other fallback, such as a fixed string, still passes. (#309)

### 🪦 Removed

- 🚨 **Breaking:** Raises the `engines.node` floor of `@williamthorsen/eslint-config-typescript`, `@williamthorsen/strict-lint`, and `@williamthorsen/tsconfig` from `>=24` to `>=26`, and updates `strict-lint`'s error for a runtime without native TypeScript support to name Node 26. (#312)

### 📦 Dependencies

- Upgrades `eslint-plugin-import-x` from 4.17.1 to 4.18.1, in which `import-x/extensions` no longer reports a `.js` specifier that names a TypeScript source. (#302)

## 21.0.0 — 2026-11-08

### 🐛 Bug fixes

- 🚨 **Breaking:** Fixes the issue that the `vitest` config reported a top-level `const it = baseIt.extend(...)` fixture declaration under `vitest/consistent-test-it`, by setting the rule to require `it` for every test call. (#298)

## 20.3.0 — 2026-11-07

### 🎉 Features

- Adds the `sky-pilot/no-real-time-sleep` rule, which reports a `Promise` resolved from `setTimeout` and a non-zero-delay `setTimeout` from `timers/promises`, and enables it at `warn` in the test files matched by the base config. (#295)

## 20.2.0 — 2026-11-01

### 🎉 Features

- Upgrades `eslint-plugin-unicorn` to 79.0.0 and adopts its default for `unicorn/no-top-level-side-effects`, which reports a module with runtime exports that mutates a global at its top level and no longer reports a top-level call whose effects the rule cannot determine. (#288)
- Removes the exemptions from `unicorn/no-top-level-side-effects` for config files, readyup kit entry files, and the readyup and WXT `define*` functions, so the rule now checks those files for global mutations as it checks any other module. (#288)
- Changes `unicorn/numeric-separators-style` to require a separator only in a decimal number of 5 or more digits, so that the rule accepts a 4-digit number such as `2026` and reports `2_026`, which `--fix` rewrites to `2026`. (#293)

## 20.1.3 — 2026-10-23

### 📦 Dependencies

- Upgrades `readyup` to 0.43.0 and recompiles the readyup kits of `@williamthorsen/tsconfig` and `@williamthorsen/eslint-config-typescript`, whose bundles change only in the stamped readyup version. (#286)
- Upgrades `@williamthorsen/nmr` to 0.50.1, `codeassembly` to 0.18.0, `typescript-eslint` to 8.71.2, and the remaining dependencies to their latest patch or minor releases, and keeps `lefthook` at 2.2.1 because its 2.2.2 release was published without provenance. (#286)

## 20.1.2 — 2026-10-17

### 🐛 Bug fixes

- Fixes the issue that `unicorn/no-top-level-side-effects` reported `export default defineCliConfig(…)` in a Sanity CLI config file (`sanity.cli.*`), which the Sanity CLI loads by name, like the `*.config.*` and `.*rc.*` files that the rule already skips. (#282)

## 20.1.1 — 2026-10-17

### 🐛 Bug fixes

- Fixes the issue that `unicorn/no-unnecessary-parameters` reported a test helper's parameter that receives the same value from every call, by turning the rule off for test files in the base config and keeping it at error for other files. (#280)

## 20.1.0 — 2026-10-17

### 🎉 Features

- Adds `defineAppConfig`, `defineBackground`, `defineContentScript`, `defineUnlistedScript`, and `defineWxtPlugin` from the WXT browser-extension framework to the functions that `unicorn/no-top-level-side-effects` treats as pure when they are imported from `#imports` or from the matching `wxt/utils/define-*` module, a condition that excludes a call that WXT auto-imports. (#278)

### 🐛 Bug fixes

- Fixes the issue that `unicorn/no-top-level-side-effects` reported a readyup kit entry file (a code file directly under `.readyup/kits/`) whose `defineRdyKit` call passed a value built by a call, by turning the rule off for those files while keeping it on for the modules in a `.readyup/kits/` subdirectory. (#276)

## 20.0.0 — 2026-10-17

### 🎉 Features

- 🚨 **Breaking:** Upgrades `eslint-plugin-unicorn` from 76.0.0 to 78.0.0, whose new and widened recommended rules are errors and can report code that passed lint before. (#273)
- Turns off `unicorn/no-asterisk-prefix-in-documentation-comments`, which reports the leading asterisks of standard JSDoc blocks. (#273)
- Turns off `unicorn/no-top-level-side-effects` in `*.config.*` and `.*rc.*` code files, which a tool loads rather than a module imports, and configures the rule elsewhere to treat readyup's `defineRdyKit` as pure. (#273)
- Adds the readiness-kit check "Every eslint config is TypeScript", which warns on each JavaScript eslint config from ESLint 10 on and links the README's section on migrating to `eslint.config.ts`. (#274)

### 🐛 Bug fixes

- Fixes the issue that the config reported consecutive guards with a shared exit as errors under `unicorn/prefer-combined-guards`, whose autofix merges them into one `||` condition, by turning the rule off. (#272)
- Fixes the issue that the config reported parallel-array loops as errors under `unicorn/prefer-iterator-zip`, which suggests `Iterator.zip()` even though Node 24 doesn't provide it and the `ES2025` lib doesn't declare it, by turning the rule off. (#272)

### ♻️ Refactoring

- Returns the single value directly from `flatMap` callbacks in the readiness predicates and kits of `@williamthorsen/tsconfig` and `@williamthorsen/eslint-config-typescript`, rather than wrapping it in a one-element array. (#273)

### 🧪 Tests

- Removes test-helper parameters to which every call passed the same value, renaming each helper for the value that it now uses. (#273)

## 19.0.0 — 2026-10-16

### 🎉 Features

- 🚨 **Breaking:** Upgrades `eslint-plugin-unicorn` from 74.0.0 to 76.0.0, which adds eight error-level rules to the `unicorn` config (`no-async-iterator-callback`, `no-unused-builtin-method-return`, `no-unused-iterator-helper`, `no-useless-set-construction`, `no-using-resource-escape`, `prefer-combined-guards`, `prefer-iterator-zip`, and `prefer-temporal-conversion`) and widens `prefer-continue`, `prefer-early-return`, `prefer-logical-operator-over-ternary`, and `prefer-minimal-ternary` to report more code shapes. (#262)
- Turns off `unicorn/prefer-ternary`, which since unicorn 75 reports a guard `if` that returns followed by a `return` and asks for a ternary in its place, against the early-return style that `unicorn/prefer-early-return` enforces. (#262)
- Ships `CHANGELOG.md` and the machine-readable `.meta/changelog.json` in the tarball of each published package, so that consumers receive the release history with the package. (#267)
- 🚨 **Breaking:** Enables `max-lines` at `warn` with a ceiling of 300 lines for a source file and 500 for a file matched by `patterns.testFiles`, counting neither blank lines nor comments, and adds the rule to `advisoryRuleSeverities` so that `strict-lint` keeps it a warning when that map caps severity. (#268)

### 🐛 Bug fixes

- 🚨 **Breaking:** Fixes the issue that `simple-import-sort/imports` sorted a package whose name starts with `import` or `export`, such as `import-meta-resolve`, after relative imports instead of with the other packages. (#259)
- 🚨 **Breaking:** Fixes the issue that `simple-import-sort/imports` sorted an absolute specifier not matched by any other group, such as `$lib/foo`, after relative imports, and gives such a specifier its own group before relative imports. (#259)
- Fixes the issue that `eslint --fix` and Prettier undid each other's edits to a nested ternary, by turning off `unicorn/no-nested-ternary`, whose autofix adds parentheses that Prettier removes. (#270)

### ♻️ Refactoring

- Rewrites the imports in `strict-lint` and `typescript` that climb with `..` to a target outside the importing file's directory as `#src/` specifiers, and leaves a test's single `..` to the directory beside its `__tests__/` relative. (#260)
- Rewrites the code reported by unicorn 76's new and widened rules in both readyup kits, `classifyChain`, and the `memoized-functions-returned-by-hook` and `no-undefined-with-number` rules, without changing what any of them returns. (#262)

### ⚙️ Tooling

- Replaces the root tsconfig's unused `~/*` alias with a `#src/*` alias that `strict-lint` and `typescript` each declare in their tsconfig `paths` and, for jiti and Node, which do not read `paths`, in their `package.json` `imports`, and configures Vitest and the `import-x` resolver in `eslint.config.ts` to resolve it. (#260)

### 📚 Documentation

- Documents the import order in a new "Import order" section of the package README, including how a consumer sets another order. (#259)
- Updates the readyup kit instructions in the `@williamthorsen/eslint-config-typescript` and `@williamthorsen/tsconfig` READMEs to the readyup 0.40 form, which lists the kit under `sources` as an `npm:` entry and runs it with `rdy run --sources`. (#265)

## 18.0.0 — 2026-10-01

### 🎉 Features

- 🚨 **Breaking:** Extends `import-x/extensions` to a multi-segment `#` subpath import such as `#src/utils/assert`, which the `*/**` exemption for package subpaths used to cover; a one-segment specifier such as `#config` stays exempt, because it usually maps to one file and cannot take an extension. (#258)
- 🚨 **Breaking:** Adds a `^#` group to `simple-import-sort/imports` after the `@/` and `~` alias groups, so that a `#` import sorts before relative imports instead of falling into the trailing catch-all. (#258)

## 17.1.0 — 2026-09-29

### 🎉 Features

- Rewords the `no-split-imports` report and rule description, which said that one statement could "carry" every binding, to say that it can "import" them, and the `no-floating-disposable` report, which said "so it is released", to state the purpose with "so that it is released". (#245)
- Rewords the messages that the package's ReadyUp kit reports: The peer checks name "the peer range declared by this config", the Next-plugin checks and skip reason say that a config "enables" the plugin, and the source-path detail reads "imported by source path from". (#248)
- Makes the default config of `@williamthorsen/eslint-config-typescript` skip every untracked path that git ignores in the repository containing the working directory, whether a root or nested `.gitignore`, `.git/info/exclude`, or `core.excludesFile` declares the pattern, while tracked files are still linted. (#254)

### 🐛 Bug fixes

- Fixes the `createConfig` factories failing to import their plugins under pnpm's `hoist=false`, or loading a version that the consumer did not declare, by declaring each plugin as an optional peer dependency with a caret range on the version that the package tests against. (#255)

### 🧪 Tests

- Adds a unit test that fails when a plugin imported by a `createConfig` factory is missing from `peerDependencies` or is not marked optional in `peerDependenciesMeta`. (#255)

### 📚 Documentation

- Replaces the four `../../docs/` migration-guide links in `packages/typescript/README.md` with absolute GitHub URLs on `main`, because the published tarball contains no `docs/` directory and the relative links broke wherever the README was read outside the repo. (#226)
- Revises the comments under `packages/typescript/src/plugins/` to follow the comment-discipline rules, adding a description to each rule's `create` and its helpers and removing comments that restate the code or record its history. (#233)
- Revises the comments in `packages/typescript` outside `src/plugins/` to follow the comment-discipline rules, adding descriptions to the undocumented config factories and helpers and removing comments that restate rule documentation, record the code's history, or hold commented-out rules. (#234)
- Revise comments in the tsconfig package (#236)

  Revises the comments in the `tsconfig` package, including its readyup kit and `tsconfig.base.json`, to follow the comment-discipline rules.

- Revises the comments and test titles of the custom rules and their typed rule tester to follow the plain-speech and writing conventions. (#245)
- Revises the prose in `packages/typescript/README.md` to follow the plain-speech and writing conventions. (#246)
- Revises the comments and test titles under `packages/typescript/src` and in the kit source to follow the plain-speech and writing conventions. (#248)

## 17.0.0 — 2026-09-08

### 🎉 Features

- 🚨 **Breaking:** Publish a toolIgnores list and correct commonIgnores (#217)

  - Adds `toolIgnores`, a list of patterns for content generated by developer tools: Claude, ReadyUp, and Rovo.
  - Corrects `commonIgnores` to cover build output and files no rule can usefully report on, dropping `**/lib/**`, `**/output/**`, and `*.d.ts`, and adding `**/*.sh`.

  Migration: Add `**/lib/**`, `**/output/**`, or `*.d.ts` to the consuming config's own ignore list wherever the path is genuinely a build target, since ESLint now reports on every such file that `commonIgnores` no longer covers.

- 🚨 **Breaking:** Stop exempting vitest from n/no-extraneous-import (#219)

  - Removes the `allowModules: ['vitest']` option from `n/no-extraneous-import`, so the rule now reports `vitest` in any workspace whose own `package.json` does not declare it.

  Migration: Declare `vitest` in the `devDependencies` of every workspace that imports it; in a pnpm workspace, a catalog entry (`"vitest": "catalog:"`) declares it without repeating the version. To keep the old behavior instead, set `'n/no-extraneous-import': ['error', { allowModules: ['vitest'] }]` in the consuming config's own `rules` block.

### 📚 Documentation

- Remove second person from package documentation (#216)

  - Removes the second-person pronouns from READMEs, migration guides, and the config template.

## 16.0.0 — 2026-09-06

### 🎉 Features

- 🚨 **Breaking:** Drop no-type-cycle from the recommended and strict presets (#215)

  - No longer includes `sky-pilot/no-type-cycle` in `recommended` or `strict`, so a consumer does not get the rule by default. TypeScript erases a type-only import, so the cycle the rule reports cannot reach the emitted JavaScript.

  Migration: Add `'sky-pilot/no-type-cycle': 'error'` to the consuming config's `rules` block to keep receiving the rule's reports.

## 15.0.0 — 2026-09-06

### 🎉 Features

- 🚨 **Breaking:** Add sky-pilot/no-type-cycle to report a cycle in the type graph (#206)

  Adds `sky-pilot/no-type-cycle` at `error` in `recommended` and `strict`, which reports a module cycle passing through at least one type-only import, a cycle that `tsc` compiles clean and `import-x/no-cycle` excludes by design.

  Resolves each specifier through the TypeScript program that the project service already builds, so that a `paths` alias, a `.js` specifier naming a `.ts` file, and a `.d.ts` each contribute an edge that the bundled `import-x` resolver does not reach.

  Migration: Break a cycle that passes through a type-only import, or set `sky-pilot/no-type-cycle` to `off` in a config block placed after the base config. A codebase carrying such a cycle otherwise fails `eslint` on upgrade.

- 🚨 **Breaking:** Require a relative specifier to name its TypeScript source (#209)

  - Adds an `import-x/resolver` default to `@williamthorsen/eslint-config-typescript`. The default sets `extensionAlias` and is scoped to TypeScript files, so `import-x/no-cycle` reports a cycle among specifiers ending in `.js` and a JavaScript source still resolves `./b.js` to `b.js`.
  - Raises the `typescript` peer range to `>=5.7`, the first version in which a project emitting with `tsc` can write the required spelling.
  - Sets `rewriteRelativeImportExtensions` in `@williamthorsen/tsconfig`'s base, so that a build that clears `noEmit` compiles a TypeScript-extension import.

  Migration: Upgrade `typescript` to 5.7 or later, rewrite each relative specifier naming a TypeScript file to end in that file's own extension (`./b.ts`, not `./b.js`), and in the tsconfig owning those sources set `allowImportingTsExtensions` alongside `noEmit` or `emitDeclarationOnly`, or set `rewriteRelativeImportExtensions`. Do the rewrite by hand or with a codemod, and do not apply the editor suggestion that `import-x/extensions` offers: it appends the resolved extension rather than replacing the written one, turning `./b.js` into `./b.js.ts`. `docs/migrating-to-v15.md` walks through each step.

- 🚨 **Breaking:** Require a type-only specifier to name its TypeScript source (#212)

  - Enables `checkTypeImports` on `import-x/extensions`, so that a `.js` specifier in a top-level `import type` or `export type ... from` statement is now reported when it names a `.ts` source; inline type specifiers were already being reported.

  Migration: Rewrite every type-only specifier that names a `.js` path so that it names the `.ts` source instead, as step 2 of `docs/migrating-to-v15.md` shows.

### 🐛 Bug fixes

- Stop import-x/extensions reporting a package self-reference subpath (#211)

  - Fixes the issue that `import-x/extensions` reported a missing extension on a subpath import written from inside the package that declared it, but adding the extension demanded by the rule would break the import at runtime.
  - Drops `import-x/extensions` enforcement on every non-relative specifier holding a slash, such as the alias `src/foo/bar`, because the rule cannot tell one from a package subpath; a relative specifier stays enforced.

## 14.0.0 — 2026-09-05

### 🎉 Features

- Check the tsconfig prerequisites a TypeScript eslint config depends on (#199)

  Adds two checks to the readiness kit in `@williamthorsen/eslint-config-typescript`, covering the tsconfig prerequisites for renaming an `eslint.config.js` to `eslint.config.ts`. One reports an eslint config that imports a file by `.ts`, `.mts`, or `.cts` specifier where no compiler option permits the import. The other reports a `tsconfig.json` whose `files` or `include` names the eslint config's siblings one by one without naming the config itself.

  Adds the ESLint-config-to-TypeScript migration guide to the repo's `docs/`, linked from the package README. Both checks point a consumer at it.

- 🚨 **Breaking:** Add import-x/no-cycle to report a circular import (#204)

  - Adds `import-x/no-cycle` at `error`, so a circular import fails the lint run instead of reaching runtime as a briefly-`undefined` binding.
  - Supplies `settings['import-x/extensions']`, so the rule needs no wiring on the consumer's side and any other graph-walking `import-x` rule enabled alongside it reads the same setting.

  Migration: Break an existing cycle, or set `import-x/no-cycle` to `off` or `warn` in a config block placed after the base config. A repository carrying a cycle otherwise fails `eslint` on upgrade.

## 13.0.0 — 2026-08-30

### 🎉 Features

- 🚨 **Breaking:** Enforce the combined inline form for a module's type and value imports (#198)

  A module's type and value imports now go in one statement, with `type` marking the type specifiers: `import { Component, type ComponentProps } from './Component.ts'`. A new rule, `sky-pilot/no-split-imports`, reports a module imported in more than one statement and merges the group wherever one statement can carry it. Nothing reported a split pair before, and the config's own autofix produced one, so lint pushed code away from the form the config recommends.

  **Migration.** `eslint-plugin-import-x` replaces `eslint-plugin-import`, which does not support ESLint 10. In your own config:

  1. Rename every `import/` rule id, `eslint-disable` directive, and `settings` key to `import-x/`. Grep for the namespace rather than leaving it to the run: a stale `settings` key is ignored without a word.
  2. Delete `import/no-duplicates` rather than renaming it: its fixer writes invalid syntax for a default import and deletes side-effect imports. `sky-pilot/no-split-imports` replaces it.
  3. Run `eslint --fix` once.

  `docs/migrating-to-v13.md` walks through each step. Separately, `unicorn/no-named-default` is now off, so `import { default as x }` no longer reports.

## 12.0.2 — 2026-08-29

### 🐛 Bug fixes

- Stop no-floating-disposable reporting a Node crypto stream (#195)

  Fixes an issue where `sky-pilot/no-floating-disposable` was triggered by the streams `node:crypto` returns, such as the `Hash` from `createHash`. The rule's default `allow` list has been expanded to include the six `node:crypto` factories that return a stream.

  The `allow` list matches a callee by name, so any userland function named `createHash` is also exempt from the rule.

### 🧪 Tests

- Fail typed rule-tester cases and outputs that do not typecheck (#196)

  Adds a compile gate to `createTypedRuleTester()`. Every case a typed rule suite declares, along with every fixer and suggestion `output` it asserts, is compiled under the rule fixture's `tsconfig.json`, and a compile error fails the suite.

  Corrects the seven `no-unused-map` cases the gate rejects; each reached for an ambient `console` the fixture program does not declare.

  Separately, moves the rule-tester helper from `__tests__/` to a sibling `test-utils/`, where coverage measures it.

## 12.0.1 — 2026-08-28

### 🐛 Bug fixes

- Stop no-floating-disposable reporting a call that returns its receiver (#191)

  Fixes a false positive in `sky-pilot/no-floating-disposable`, which demanded a `using` binding for a call that returns its own receiver and so acquires nothing to release. The rule now recognizes a receiver-returning call from its signature rather than by comparing types, so the exemption holds whatever type the checker resolves for the receiver.

- Stop no-floating-disposable reporting a resource handed a callback (#192)

  Fixes an issue where `sky-pilot/no-floating-disposable` flagged a resource that is still in use after its block ends, such as a child process or an event emitter driven by listeners. The `using` rebind it suggested disposed the resource before those listeners ran, so taking the suggestion broke working code.

  The rule now leaves alone any resource that is handed a callback. The signal is deliberately broad: it also covers a callback that runs immediately, so a few genuine leaks now go unreported.

## 12.0.0 — 2026-08-27

### 🎉 Features

- 🚨 **Breaking:** Add no-floating-disposable rule to the sky-pilot plugin (#185)

  Adds `sky-pilot/no-floating-disposable` to `@williamthorsen/eslint-config-typescript`. The rule reports a discarded call or `new` expression whose type is disposable, so a resource that needs `using` to be released is not left unbound; nothing else reports the mistake, since the call typechecks. Severity is `warn` in the plugin's `recommended` preset, which the TypeScript config extends, and `error` in `strict`.

  Migration: Fix or suppress any violations surfaced by the new rule.

- Add readiness checks that next.rootDir is set and absolute (#186)

  Adds two checks to `@williamthorsen/eslint-config-typescript`'s readiness kit: that an eslint config reaching `@next/eslint-plugin-next` sets `settings.next.rootDir`, and that every value it sets is absolute.

- 🚨 **Breaking:** Report a disposable resource bound to a plain declaration (#188)

  Extends `sky-pilot/no-floating-disposable` to report a disposable resource bound to a plain `const`, `let`, or `var` that never leaves the scope declaring it. A suggestion rewrites the declaration keyword to `using` or `await using`.

  A declaration is left alone where `using` would be the wrong binding: the resource escapes its scope, it sits at module or global scope, it is released by hand, or a `var` is read past its block. `checkDeclarations: false` drops the declaration half and keeps the discarded one.

  Migration: Fix or suppress any violations the declaration half surfaces.

### 🐛 Bug fixes

- Stop no-unpublished-barrel from reporting a source-path entry point (#184)

  Fixes an issue where `sky-pilot/no-unpublished-barrel` reported the entry point of a package that publishes source rather than a build.

- Restore the repo root to both readiness kits' search directories (#187)

  Fixes an issue where the readiness kits in `@williamthorsen/tsconfig` and `@williamthorsen/eslint-config-typescript` skipped the repo root in a monorepo running readyup below 0.33.0. Each kit now supplies the root itself, so the sweep is whole under any readyup version.

## 11.0.0 — 2026-08-26

### 🎉 Features

- 🚨 **Breaking:** Declare readyup as an optional peer of both kit-shipping packages (#179)

  Declares `readyup` as an optional peer dependency of `@williamthorsen/tsconfig` and `@williamthorsen/eslint-config-typescript`, with a `>=0.33.0` floor. Both packages ship readiness kits that run against the consumer's own readyup, and below 0.33.0 that readyup omits the repo root from a monorepo's workspace list, so the kits check every member package and leave the root unchecked.

  Both kits now take readyup's workspace list directly, dropping the root literal each carried to compensate for the older behavior.

  Migration: A consumer running `rdy` against either kit upgrades `readyup` to 0.33.0 or later.

- 🚨 **Breaking:** Add no-unpublished-barrel rule to the sky-pilot plugin (#180)

  Adds `sky-pilot/no-unpublished-barrel` to `@williamthorsen/eslint-config-typescript`. The rule reports a file whose body holds only imports and re-exports, unless the package publishes the module to which the file compiles. The rule has a severity of `warn` in the plugin's `recommended` preset, which the TypeScript config extends, and `error` in `strict`.

  Migration: A consumer whose repository holds a barrel outside a published entry point gets a new report on upgrade.

### ♻️ Refactoring

- Align function names with naming conventions (#181)

  Renames functions in the `tsconfig`, `eslint-config-typescript`, and `strict-lint` workspaces to align with naming conventions.

## 10.0.0 — 2026-08-12

### 🎉 Features

- 🚨 **Breaking:** Enforce package-json/specify-peers-locally (#165)

  Enforces `package-json/specify-peers-locally`. Every peer dependency a package declares must also appear in its own `devDependencies`; in a pnpm workspace a catalog entry satisfies it without repeating the version.

  Migration: A consumer relying on the workspace root's hoisting or on pnpm's `autoInstallPeers` to resolve its peers gets new errors until each peer is declared locally.

## 9.0.0 — 2026-08-11

### 🎉 Features

- 🚨 **Breaking:** Require author, engines, and publish metadata in package.json (#162)

  Adds six `package-json` rules to `@williamthorsen/eslint-config-typescript` and removes three overrides that suppressed rules the plugin's `recommended` preset supplies. Every `package.json` must now declare `author` and `engines` and carry no empty field; one that publishes must also declare `bugs`, `homepage`, `keywords`, `repository`, and `sideEffects`, and may not take a dependency on a local path. `specify-peers-locally` is the only rule the config still disables.

### 🐛 Bug fixes

- Accept a source-path import in the kit's extends check (#155)

  Fixes an issue where the readiness check bundled with `@williamthorsen/eslint-config-typescript` reported that this repo's root ESLint config did not extend the package. The kit now accepts that an import via the workspace path is equivalent.

### 🧪 Tests

- Adopt vitest's `assert` for test narrowing and retire `@sindresorhus/is` (#157)

  Consolidates the test suite's type-narrowing assertions on `vitest` in place of Node's built-in assertions. A failing narrowing check now names the value under test rather than reporting a bare truthiness result. Removes the disused `@sindresorhus/is` dependency.

### 🤖 Agentic support

- Update AGENTS.md (#161)

  Updates project guidance in AGENTS.md. In particular, most information about the `nmr` task runner has been removed in deference to the guidance bundled with `nmr` itself. `nmr check` is now promoted as the usual check in place of the much slower, and usually unnecessary, `nmr ci`.

## 8.7.0 — 2026-08-09

### 🎉 Features

- Add a readyup kit that checks consumer lint config (#150)

  Adds a readiness check that reports whether a project's ESLint setup is wired correctly for the version of this config it has installed, and names the change to make where it is not. Only a misconfiguration that stops ESLint running is reported as an error; the rest arrive as warnings and recommendations. Consumers run the checks with `rdy run --from npm:@williamthorsen/eslint-config-typescript`, or list the package in their readyup configuration to include them in a standing run.

## 8.6.0 — 2026-08-07

### 🎉 Features

- Disable prefer-simple-condition-first and repair inert rule overrides (#145)

  Disables two rules in `@williamthorsen/eslint-config-typescript`: `unicorn/prefer-simple-condition-first` and `unicorn/no-for-each`.

- Support explicit resource management for consumers (#148)

  Adds `ESNext.Disposable` to the libraries recognized by TypeScript in the exported base config. This enables the use of `using` and `await using` declarations.

## 8.5.0 — 2026-08-05

### 🎉 Features

- Disable conflicting class-member-order rule

  Disables `unicorn/consistent-class-member-order` because it conflicts with a similar `@typescript-eslint` rule.

## 8.4.0 — 2026-08-04

### ♻️ Refactoring

- Remove runtime logic from config barrel (#138)

  Removes logic from the typescript package's barrel file to make it pure. Expands test coverage to include the opt-in `createConfig` factories in `@williamthorsen/eslint-config-typescript`. Adds a guard that fails when the package or its `./configs` subpath drops or renames an export.

### ⚙️ Tooling

- Migrate the test suite to nmr's isolation tiers (#137)

  Changes Vitest configuration so that test suites are selected by a tier ("unit", "tool", "localhost", and "remote") corresponding to the services they use. `nmr test:unit` and `nmr test:tool` each run one of these; `nmr test:all` runs every suite. A test verifies that all test file names include the tier infix. `nmr test:integration` no longer exists, and no tests carry the `.int.` infix.

## 8.3.0 — 2026-08-02

### 🎉 Features

- Add defineConfig for authoring strict-lint configs (#133)

  Adds a `defineConfig` helper function for authoring the `strict-lint` config file.

### 🐛 Bug fixes

- Correct misbehaving Vitest rules (#132)

  Corrects some Vitest rules that were triggering broken behavior in repos using them. The Vitest config is now used in this repo's own linting configuration; some violations surfaced by the newly enabled rules have been fixed. The ESLint config for TypeScript now exports `patterns.testFiles`, an array of file patterns commonly used for tests.

## 8.1.1 — 2026-08-01

### ⚙️ Tooling

- Migrate Vitest configs to the nmr projects model (#126)

  The suite in which a test runs is now determined by filename alone: An `.int.` infix marks an integration test; an `.app.` marks an app test; and anything else under `__tests__` runs as a unit test. Integration tests are again excluded from the default test run and from the standard check, and are instead run by `nmr test:integration`. A new workspace picks up the same rules without a test config.

## 8.1.0 — 2026-07-26

### ⚙️ Tooling

- Consume TypeScript config from source (#121)

  Simplifies the repo's own ESLint configuration and migrates the configuration to TypeScript. Tooling no longer depends on a build step; `nmr build` now serves publishing alone. The `strict-lint` command runs its compiled entry point directly instead of a committed launcher. `tsx` is no longer a dependency.

## 8.0.0 — 2026-07-24

### 🎉 Features

- 🚨 **Breaking:** Bound config discovery and remove the built-in allowlist (#115)

  `strict-lint` now stops at the project root when walking up the directory tree to find configs. Within the project, all configs on the path from the project root to the directory where the command is run are merged; later settings prevail. A new `--debug` flag reports the resolved project root and the config files that contributed.

  `@williamthorsen/strict-lint` no longer carries built-in exemptions: The style and modernization rules that used to stay warnings now fail the lint run unless a config exempts them. Projects that want the previous exemptions can now import them from `@williamthorsen/eslint-config-typescript`, which exports that set of downgrades as `advisoryRuleSeverities`.

### 🐛 Bug fixes

- Eliminate no-unused-map false positives and false negatives (#118)

  Fixes an issue where the `sky-pilot/no-unused-map` rule erroneously flagged `.map()` calls whose results were in fact used: passed to a constructor, spread, interpolated into a template literal, or implicitly returned from an arrow function. The rule also now ignores `.map` calls on values that are not arrays, and it flags discarded `.map()` calls that previously slipped through, including calls inside a nested callback and calls written with optional chaining. A call prefixed with `void` is accepted as an explicit discard.

## 7.0.0 — 2026-07-23

### 🎉 Features

- 🚨 **Breaking:** Publish a shared TypeScript config on a Node 24 floor (#108)

  Introduces `@williamthorsen/tsconfig`, a published baseline that Node-only TypeScript projects can extend. It pairs the strictest available TypeScript settings with additional Node and build options. A consumer is left to declare its own ambient types, path aliases, JSX, and file globs.

  `@williamthorsen/eslint-config-typescript` now requires Node 24 or later.

- 🚨 **Breaking:** Make exported configs composable with ESLint core's defineConfig (#109)

  Every config this package exports now composes with ESLint's `defineConfig()` in a TypeScript `eslint.config.ts` that typechecks under strict mode. Previously this was a type error, so a TypeScript config had to fall back to the deprecated `tseslint.config()` or a cast, leaving a deprecation warning that could not be cleared.

  `createConfig.next()` now resolves to an array of configs and must be spread: `...(await createConfig.next())`.

## 6.0.2 — 2026-07-20

### 📦 Dependencies

- Declare eslint-plugin-import as a direct dependency (#99)

  Fixes a failure that prevented `@williamthorsen/eslint-config-typescript` from loading for consumers that had not separately installed `eslint-plugin-import`.

### 📚 Documentation

- Add a migrating-to-v6 guide for consumers upgrading from v5 (#101)

  Adds a guide with a complete walkthrough for migrating @williamthorsen/eslint-config-typescript from v5 to v6.

  Closes #100.

## 6.0.1 — 2026-07-19

### 📦 Dependencies

- Declare @eslint/js as a direct dependency (#96)

  Fixes a packaging defect where consuming `@williamthorsen/eslint-config-typescript` under a strict package manager such as pnpm forced every project to declare `@eslint/js` in its own package.json, even though the project's own code never uses that dependency. Consumers can now remove that spurious declaration.

## 6.0.0 — 2026-07-18

### 🎉 Features

- 🚨 **Breaking:** Adopt projectService in the published TypeScript config (#86)

  The TypeScript preset now resolves each file's owning `tsconfig.json` itself, so type-aware linting no longer needs per-repo parser wiring. Consumers no longer set `parserOptions.project` or maintain a lint-only `tsconfig.eslint.json`; the only setting they keep is `tsconfigRootDir`.

  Upgrading is breaking: Remove any `parserOptions.project` and ensure every linted TypeScript file belongs to a discoverable `tsconfig.json`, folding any lint-only `tsconfig.eslint.json` include globs into the real `tsconfig.json` before deleting it.

### 🧪 Tests

- Add a test suite to the typescript package and fix the defects it surfaced (#79)

  Fixes four defects in the package's opt-in config presets and custom lint rules. `createConfig.react()` now loads under ESLint 10 instead of erroring at config load, and the React strict preset now loads instead of failing. One custom rule now reports a violation instead of crashing the lint run when it matches, and another now flags discarded `Array#map` results that it previously missed — so projects using the recommended or strict preset may see new lint findings where `map` is called only for its side effects.

### ⚙️ Tooling

- Migrate the build to nmr-compile by converging packages on the canonical src/ layout (#75)

  The two compiled packages now build on the project's shared build tooling, so upgrading that tooling no longer risks silently breaking either package's build. Anyone importing either package's main entry now receives its type declarations — one of the two previously shipped its main entry without them.

- Reduce tsconfigs to deviations from TypeScript 6 defaults (#83)

  Streamlines TypeScript configs by removing settings that were identical to the default.

  Two behavior changes are included: Unused function parameters now raise a type error (prefix a parameter's name with `_` to exempt one), and the compilation target now matches the supported Node version instead of trailing it.

### 📦 Dependencies

- Upgrade dependencies to latest and drop Node 18/20 support (#78)

  Consuming a published config now requires ESLint 10 and Node `^22.13.0 || >=24`; support for Node 18 and 20 is dropped.

## 5.17.4 — 2026-05-01

### 🐛 Bug fixes

- Declare `@typescript-eslint/utils` as a peer dependency (#67)

  Fixes `ERR_MODULE_NOT_FOUND` failures in consumers of `@williamthorsen/eslint-config-typescript` whose pnpm graph does not happen to hoist `@typescript-eslint/utils` into a location reachable from the eslint-config's compiled files. The package's compiled rules import `@typescript-eslint/utils` at runtime, but it was previously declared only in `devDependencies` — so pnpm's strict isolation could leave it unreachable depending on the consumer's resolution graph. Declaring it as a peer dependency makes the contract explicit and ensures consumers resolve a single shared copy.

### ⚙️ Tooling

- Adopt the nmr script runner (#58)

  Replaces the hand-rolled `run-workspace-script.ts` infrastructure and custom utility scripts with `@williamthorsen/nmr`, a context-aware script runner for pnpm monorepos. The root `package.json` scripts go from ~30 entries to 3 (`ci`, `postinstall`, `prepare`), and the consistency tests are replaced with a single `runConsistencyChecks` import from nmr. In total, ~635 lines are removed and ~76 added.

## 5.17.1 — 2026-03-28

### 🐛 Bug fixes

- Fix broken next config with @next/eslint-plugin-next 16.x (#53)

  Update `configs/next.ts` and its ambient type declaration to use the `@next/eslint-plugin-next` 16.x API, which moved flat config exports from `flatConfig` to `configs` with kebab-case keys.

### ♻️ Refactoring

- Defer loading of optional config modules (#54)

  Replaces static imports of the 5 optional config modules (`jsx-a11y`, `next`, `react`, `testing-library`, `vitest`) with inline dynamic `import()` wrappers in `createConfig`. Fixes the `./plugins` export path, which incorrectly pointed to `configs/index.js` instead of `plugins/index.js`.

## 5.12.2 — 2026-03-12

### 🎉 Features

- Replace jsonc/sort-keys with eslint-plugin-package-json (#37)

  Replaces the hand-maintained `jsonc/sort-keys` package.json ordering configuration with `eslint-plugin-package-json`'s `recommended` and `stylistic` configs in both the `basic` and `typescript` ESLint config packages. This eliminates ~190 lines of manually maintained key-order rules and delegates to `sort-package-json`'s canonical ordering.

### 📦 Dependencies

- Upgrade all deps to latest compatible version (#33)

  Upgrades all dependencies to the latest compatible version across the monorepo. Includes 8 major version bumps, a deprecated package migration, parser import adaptations for breaking ESM changes, a pre-existing tsconfig bug fix, and audit-ci allowlist entries for transitive dev-only vulnerabilities.

  Major upgrades:
  - @types/node 22 → 25
  - globals 16 → 17
  - eslint-plugin-unicorn 62 → 63
  - eslint-plugin-jsonc 2 → 3, jsonc-eslint-parser 2 → 3
  - eslint-plugin-yml 1 → 3, yaml-eslint-parser 1 → 2
  - glob 11 → 13
  - vite-tsconfig-paths 5 → 6

  Replaced deprecated eslint-plugin-markdown with @eslint/markdown.

  Adapted parser imports to namespace imports (`import * as`) required by jsonc-eslint-parser v3 and yaml-eslint-parser v2, which dropped default exports.

  Fixed pre-existing bug in tsconfig.eslint.json where `include` patterns failed to resolve linted files, causing 27 parserOptions errors.

  Deduplicated lockfile and added audit-ci allowlist entries for 6 transitive dev-only vulnerabilities (3 × minimatch via ESLint 9, rollup via vite, ajv via eslint, js-yaml via changesets).

<!-- Generated by release-kit. Do not edit this file. Use .meta/changelog-overrides.json to override entries. -->
