# Changelog

All notable changes to this project will be documented in this file.

## 17.1.0 — 2026-12-31

### 🎉 Features

- Upgrade lint packages (#410)

  Upgrades `typescript-eslint` to 8.79.0, which adds three rules to the `strictTypeChecked` set that `@williamthorsen/eslint-config-typescript` extends, and upgrades `eslint-plugin-import-x` to a patch release that contains rule fixes. Because the new rules report at the error level, a consumer's code that passed lint before can fail it.

## 17.0.0 — 2026-12-23

### 🎉 Features

- 🚨 **Breaking:** Enable the node-builtins check in the typescript preset (#401)

  Enables `n/no-unsupported-features/node-builtins` at error in `@williamthorsen/eslint-config-typescript`, which makes lint report any Node builtin API that is newer than the `engines.node` floor of the `package.json` nearest the linted file. Documents in the README how to turn the rule off in a config block whose `files` cover browser code, because the rule also reports browser APIs that Node implements as experimental, such as `navigator` and `localStorage`.

## 16.1.0 — 2026-12-06

### 🎉 Features

- Upgrade eslint-plugin-unicorn to 80.0.0 (#390)

  Upgrades `eslint-plugin-unicorn` in `@williamthorsen/eslint-config-typescript` from 79.0.0 to 80.0.0, which adds three rules from the plugin's `recommended` preset to what consumers' lint reports and turns off `unicorn/no-async-promise-finally`. The config sets one of the new rules, `unicorn/prefer-options-parameter`, to a warning, because the rule flags the shape of a signature and does not offer a fix.

## 16.0.1 — 2026-11-21

### 📦 Dependencies

- Upgrades `toolbelt.vitest` to 0.14.0, `toolbelt.testing` to 0.9.0, `toolbelt.packaging` to 0.10.0, `toolbelt.filesystem` to 0.12.0, `toolbelt.strings` to 11.0.0, and `toolbelt.errors` to 0.11.4, and moves each import of an export that changed entry point, which leaves the published `strict-lint` code importing `findProjectRoot` and `loadConfigCascade` from `/candidate`. (#384)

## 16.0.0 — 2026-11-17

### 🎉 Features

- Adds the `--version` and `-V` options to `strict-lint`, which print the package version and exit without linting, and lists them in the `--help` text and the README, which notes that `strict-lint` does not accept ESLint's `-v`. (#356)
- Makes `strict-lint --rule` accept the numeric severities `0`, `1`, and `2`, as in `--rule "no-console: 2"`, and report any other value, such as `2.0`, as an error that lists the accepted severities. (#360)
- 🚨 **Breaking:** Makes `strict-lint` and `strict-lint init` exit 2 rather than 1 on a usage error: an option that `strict-lint` does not recognize, an invalid value for `--rule`, `--cache-strategy`, `--concurrency`, `--fix-type`, or `--max-warnings`, a `--config` path that does not name an existing file, `--concurrency` together with a programmatic `baseConfig`, or a positional argument to `init`. (#361)
- Changes `strict-lint` to report an anticipated failure, such as an invalid strict-lint config or a native TypeScript load failure, as one line prefixed with `strict-lint:` (`strict-lint init:` for `init`) without a stack trace, and to report any other error as `strict-lint: internal error:` followed by its stack. (#361)
- Adds a suggestion of the nearest declared long option to the unknown-option error of `strict-lint` and `strict-lint init`, which for the lint command also considers negated forms such as `--no-cache`, and leaves a mistyped short option without a suggestion. (#371)

### ♻️ Refactoring

- Moves each unexported top-level function into a sorted "Helpers" region fold at the end of its module across all three workspaces and the root tests, and alphabetizes the exports of `packages/strict-lint/src/common/severity.ts`. (#357)
- Renames the functions in `strict-lint`'s sources and tests whose names did not start with a verb, such as `toSeverityNumber` to `convertSeverityToNumber` and `countOf` to `formatCount`, and stops exporting the `RepeatedRule` interface, which nothing outside `findRepeatedRules.ts` imported. (#358)
- Moves `reportConfigProvenance` and the helpers used only by it from `strictLint.ts` into `reportConfigProvenance.ts`, and tests it directly in `reportConfigProvenance.unit.test.ts`, leaving only the `--debug` gate's tests of the report in `strictLint.unit.test.ts`. (#362)
- Adds an internal `createStrictLint` factory and a `loadConfigs` option on `createCeilingResolver`, which now takes an options object rather than a positional `overrides` argument, so that the unit tests pass a stub loader in place of mocking `loadStrictLintConfigs` with `vi.mock`. (#369)

### 🧪 Tests

- Replaces the hand-rolled temp-directory fixtures in the `strict-lint` unit and tool tests with `createTempTree` from `@williamthorsen/toolbelt.testing/candidate`, held by `using` declarations so that each tree is removed when its test ends. (#354)
- Moves the strict-lint tool tests onto `runCli` and `readJsonReport` in `src/test-utils/strictLintCli.ts`, which replace the CLI path, `spawnSync` runner, `ReportedResult` type, and JSON-report parsing that the test files declared for themselves, and tightens the `./init` case to assert that the report contains exactly one linted result. (#355)
- Replaces the copies of `buildResult`, `buildCascade`, and `buildConfigPath` in strict-lint's unit tests with shared builders in `src/test-utils/`, and replaces the local `isRecord` in `strictLint.unit.test.ts` with the one from `src/common`. (#368)
- Removes the per-test `30_000` timeout argument from strict-lint's `*.tool.test.ts` files, leaving the 30-second `testTimeout` that nmr sets for the `tool` tier to govern those tests. (#370)

### 📦 Dependencies

- Upgrades `@williamthorsen/toolbelt.errors` to 0.11.0, `toolbelt.filesystem` to 0.11.1, `toolbelt.packaging` to 0.9.0, and `toolbelt.testing` to 0.8.4, and adapts strict-lint's `describeRootSource` to the `ProjectRoot` type of `toolbelt.packaging` 0.9.0, which is now a union discriminated by `source`. (#344)

## 15.1.0 — 2026-11-15

### 🎉 Features

- Lowers the `engines.node` floor of `@williamthorsen/strict-lint`, `@williamthorsen/tsconfig`, and `@williamthorsen/eslint-config-typescript` from `>=26` to `>=24`, so that the packages support Node 24, an LTS line until April 2028. (#314)

## 15.0.0 — 2026-11-13

### 🪦 Removed

- 🚨 **Breaking:** Raises the `engines.node` floor of `@williamthorsen/eslint-config-typescript`, `@williamthorsen/strict-lint`, and `@williamthorsen/tsconfig` from `>=24` to `>=26`, and updates `strict-lint`'s error for a runtime without native TypeScript support to name Node 26. (#312)

### ♻️ Refactoring

- Replaces the private `describeError` helper in `strict-lint`'s config loader with `describeError` from `@williamthorsen/toolbelt.errors`, which `@williamthorsen/strict-lint` now declares as a dependency. (#309)

### ⚙️ Tooling

- Makes the committed `strict-lint` bin wrapper load `src/bin/strict-lint.ts` when `src/` is present, which only a checkout has, and the build output otherwise, so that the repo lints without a build. (#301)

### 📦 Dependencies

- Upgrades `@williamthorsen/toolbelt.filesystem` from 0.10.3 to 0.11.0 and passes strict-lint's config validator to `loadConfigCascade` as its new `parseConfig` option, which replaces the validation pass that ran after the cascade returned. (#310)

## 14.2.1 — 2026-10-17

### 🧪 Tests

- Removes test-helper parameters to which every call passed the same value, renaming each helper for the value that it now uses. (#273)

## 14.2.0 — 2026-10-16

### 🎉 Features

- 🚨 **Breaking:** Upgrade eslint-plugin-unicorn to 76.0.0 (#262)

  Upgrades `eslint-plugin-unicorn` in `@williamthorsen/eslint-config-typescript` from 74.0.0 to 76.0.0, which adds error-level rules that can fail a consumer's lint. The change also turns off `unicorn/prefer-ternary`, because since unicorn 75 that rule asks for a guard clause to be rewritten as a ternary.

- Ships `CHANGELOG.md` and the machine-readable `.meta/changelog.json` in the tarball of each published package, so that consumers receive the release history with the package. (#267)

### 🐛 Bug fixes

- Turn off unicorn/no-nested-ternary (#270)

  Fixes the issue that `eslint --fix` and Prettier undid each other's edits to a nested ternary, by turning off `unicorn/no-nested-ternary` in `@williamthorsen/eslint-config-typescript` and removing it from `advisoryRuleSeverities`, because the rule's autofix adds parentheses that Prettier removes.

### ♻️ Refactoring

- Rewrites the imports in `strict-lint` and `typescript` that climb with `..` to a target outside the importing file's directory as `#src/` specifiers, and leaves a test's single `..` to the directory beside its `__tests__/` relative. (#260)

### ⚙️ Tooling

- Replaces the root tsconfig's unused `~/*` alias with a `#src/*` alias that `strict-lint` and `typescript` each declare in their tsconfig `paths` and, for jiti and Node, which do not read `paths`, in their `package.json` `imports`, and configures Vitest and the `import-x` resolver in `eslint.config.ts` to resolve it. (#260)

## 14.1.0 — 2026-09-29

### 🎉 Features

- Rewrites the hint that the `strict-lint` repeat check prints for a config element that it cannot attribute, replacing "name the config each extends in sharedConfigs" with "add each listed element's source config to sharedConfigs". (#249)
- Rewords several other messages that `strict-lint` prints, among them the `init` install hint, the help text, the label for an unnamed config element, and the error for a TypeScript config that uses non-erasable syntax. (#249)

### 📚 Documentation

- Revises the comments under `packages/strict-lint/` to follow the comment-discipline rules, adding descriptions to the undocumented functions and test helpers, removing comments that restate the code or record its history, and correcting the descriptions of `runInit` and the `formattedText` test helper, which misstated what each does. (#235)
- Revises the `@williamthorsen/strict-lint` README, code comments, and test titles to align with plain-speech doctrine and writing conventions. (#249)

## 14.0.0 — 2026-09-08

### 🎉 Features

- 🚨 **Breaking:** Stop exempting vitest from n/no-extraneous-import (#219)

  - Removes the `allowModules: ['vitest']` option from `n/no-extraneous-import`, so the rule now reports `vitest` in any workspace whose own `package.json` does not declare it.

  Migration: Declare `vitest` in the `devDependencies` of every workspace that imports it; in a pnpm workspace, a catalog entry (`"vitest": "catalog:"`) declares it without repeating the version. To keep the old behavior instead, set `'n/no-extraneous-import': ['error', { allowModules: ['vitest'] }]` in the consuming config's own `rules` block.

### 📚 Documentation

- Remove second person from package documentation (#216)

  - Removes the second-person pronouns from READMEs, migration guides, and the config template.

## 13.0.0 — 2026-09-06

### 🎉 Features

- 🚨 **Breaking:** Require a relative specifier to name its TypeScript source (#209)

  - Adds an `import-x/resolver` default to `@williamthorsen/eslint-config-typescript`. The default sets `extensionAlias` and is scoped to TypeScript files, so `import-x/no-cycle` reports a cycle among specifiers ending in `.js` and a JavaScript source still resolves `./b.js` to `b.js`.
  - Raises the `typescript` peer range to `>=5.7`, the first version in which a project emitting with `tsc` can write the required spelling.
  - Sets `rewriteRelativeImportExtensions` in `@williamthorsen/tsconfig`'s base, so that a build that clears `noEmit` compiles a TypeScript-extension import.

  Migration: Upgrade `typescript` to 5.7 or later, rewrite each relative specifier naming a TypeScript file to end in that file's own extension (`./b.ts`, not `./b.js`), and in the tsconfig owning those sources set `allowImportingTsExtensions` alongside `noEmit` or `emitDeclarationOnly`, or set `rewriteRelativeImportExtensions`. Do the rewrite by hand or with a codemod, and do not apply the editor suggestion that `import-x/extensions` offers: it appends the resolved extension rather than replacing the written one, turning `./b.js` into `./b.js.ts`. `docs/migrating-to-v15.md` walks through each step.

### 🐛 Bug fixes

- Point strict-lint's bin at a wrapper that exists at link time (#208)

  - Fixes the `strict-lint` bin link, which pnpm failed to create whenever the package was installed before its build output existed, leaving `pnpm exec strict-lint` broken for the life of the `node_modules` tree.

  Migration: Delete `node_modules` and reinstall in any tree whose `strict-lint` link is already missing, since a later install does not create it, `--force` included.

## 12.0.0 — 2026-08-30

### 🎉 Features

- 🚨 **Breaking:** Enforce the combined inline form for a module's type and value imports (#198)

  A module's type and value imports now go in one statement, with `type` marking the type specifiers: `import { Component, type ComponentProps } from './Component.ts'`. A new rule, `sky-pilot/no-split-imports`, reports a module imported in more than one statement and merges the group wherever one statement can carry it. Nothing reported a split pair before, and the config's own autofix produced one, so lint pushed code away from the form the config recommends.

  **Migration.** `eslint-plugin-import-x` replaces `eslint-plugin-import`, which does not support ESLint 10. In your own config:

  1. Rename every `import/` rule id, `eslint-disable` directive, and `settings` key to `import-x/`. Grep for the namespace rather than leaving it to the run: a stale `settings` key is ignored without a word.
  2. Delete `import/no-duplicates` rather than renaming it: its fixer writes invalid syntax for a default import and deletes side-effect imports. `sky-pilot/no-split-imports` replaces it.
  3. Run `eslint --fix` once.

  `docs/migrating-to-v13.md` walks through each step. Separately, `unicorn/no-named-default` is now off, so `import { default as x }` no longer reports.

## 11.1.0 — 2026-08-26

### 🎉 Features

- Report lint rules that repeat the shared config (#166)

  `strict-lint` gains an optional check for dead entries in an ESLint config -- that is, rules that can merely duplicate rules set by shared configs that the config extends. Naming the shared configs in `.config/strict-lint.config.ts` enables the check. Findings are advisory and do not trigger a non-zero exit code.

### ♻️ Refactoring

- Replace strict-lint's hand-rolled test mocks with toolbelt helpers (#175)

  Replaces the hand-rolled `process.exit`, `process.argv`, and console mocks in `@williamthorsen/strict-lint`'s tests with shared helpers from `@williamthorsen/toolbelt.vitest` and `@williamthorsen/toolbelt.testing`. Both packages join `packages/strict-lint` as devDependencies. The mocked exit now throws instead of returning, so a test ends at the exit, just as a real run does.

  Narrows `strictLint`'s `try` to the lint itself. The function exits for two reasons: The lint found errors, or the lint crashed. Both exits used to sit inside one `try`. The `catch` written for a crash therefore caught the exit that reports errors, logged it as a crash, and exited again. Under a throwing mock, the tests would have measured that second exit.

- Align function names with naming conventions (#181)

  Renames functions in the `tsconfig`, `eslint-config-typescript`, and `strict-lint` workspaces to align with naming conventions.

## 11.0.0 — 2026-08-12

### 🎉 Features

- Add an init command that scaffolds a config file (#163)

  Adds `strict-lint init`, which scaffolds a `.config/strict-lint.config.ts` in the working directory. `--dry-run` reports without writing, `--force` replaces a diverged config, and a config already matching the template is left untouched and reported as up to date. A locally installed package is not required; the command can be run via `npx @williamthorsen/strict-lint init`.

  Separately, the help flag (`-h` or `--help`) is now usable both with the bare `strict-lint` command and its `strict-lint init` subcommand.

- 🚨 **Breaking:** Enforce package-json/specify-peers-locally (#165)

  Enforces `package-json/specify-peers-locally`. Every peer dependency a package declares must also appear in its own `devDependencies`; in a pnpm workspace a catalog entry satisfies it without repeating the version.

  Migration: A consumer relying on the workspace root's hoisting or on pnpm's `autoInstallPeers` to resolve its peers gets new errors until each peer is declared locally.

## 10.0.0 — 2026-08-11

### 🎉 Features

- 🚨 **Breaking:** Require author, engines, and publish metadata in package.json (#162)

  Adds six `package-json` rules to `@williamthorsen/eslint-config-typescript` and removes three overrides that suppressed rules the plugin's `recommended` preset supplies. Every `package.json` must now declare `author` and `engines` and carry no empty field; one that publishes must also declare `bugs`, `homepage`, `keywords`, `repository`, and `sideEffects`, and may not take a dependency on a local path. `specify-peers-locally` is the only rule the config still disables.

### 📦 Dependencies

- Upgrade to toolbelt.filesystem v0.3.0 (#156)

  Upgrades `@williamthorsen/toolbelt.filesystem` to 0.3.0 and adds `@williamthorsen/toolbelt.packaging` 0.2.0 as a second runtime dependency.

### 🤖 Agentic support

- Update AGENTS.md (#161)

  Updates project guidance in AGENTS.md. In particular, most information about the `nmr` task runner has been removed in deference to the guidance bundled with `nmr` itself. `nmr check` is now promoted as the usual check in place of the much slower, and usually unnecessary, `nmr ci`.

## 9.4.0 — 2026-08-07

### 🎉 Features

- Support explicit resource management for consumers (#148)

  Adds `ESNext.Disposable` to the libraries recognized by TypeScript in the exported base config. This enables the use of `using` and `await using` declarations.

## 9.3.0 — 2026-08-04

### 🎉 Features

- Resolve config per linted file and support concurrency (#141)

  `strict-lint` now reports what `eslint` reports for every package in a monorepo. It is no longer necessary to have a separate run per workspace for correct results. A package's own `.config/strict-lint.config.ts` now sets the severity ceilings for that package's files, whichever directory the run starts from.

  `--concurrency` now works and is off by default, as it is in `eslint`. It is unavailable when an ESLint config is supplied programmatically.

  Linting with a TypeScript ESLint config now requires `jiti`. Such a config may now use any TypeScript syntax, not only the subset that can be stripped to plain JavaScript.

### 🐛 Bug fixes

- Stop printing a blank line when nothing is reported (#140)

  Fixes an issue where a `strict-lint` run that found no problems still printed a blank line, potentially resulting in many blank lines when run recursively in a monorepo. Separately, when a run exceeds its `--max-warnings` threshold with nothing else to report, the message saying so now starts at the top of the output instead of below a blank line.

### ⚙️ Tooling

- Migrate the test suite to nmr's isolation tiers (#137)

  Changes Vitest configuration so that test suites are selected by a tier ("unit", "tool", "localhost", and "remote") corresponding to the services they use. `nmr test:unit` and `nmr test:tool` each run one of these; `nmr test:all` runs every suite. A test verifies that all test file names include the tier infix. `nmr test:integration` no longer exists, and no tests carry the `.int.` infix.

## 9.2.0 — 2026-08-02

### 🎉 Features

- Add defineConfig for authoring strict-lint configs (#133)

  Adds a `defineConfig` helper function for authoring the `strict-lint` config file.

### 🐛 Bug fixes

- Correct misbehaving Vitest rules (#132)

  Corrects some Vitest rules that were triggering broken behavior in repos using them. The Vitest config is now used in this repo's own linting configuration; some violations surfaced by the newly enabled rules have been fixed. The ESLint config for TypeScript now exports `patterns.testFiles`, an array of file patterns commonly used for tests.

## 9.1.0 — 2026-08-01

### 🎉 Features

- Accept every ESLint severity as a maxSeverity ceiling (#127)

  The max-severity feature of `strict-lint` now accepts every ESLint severity, instead of only `'warn'` and `'error'`. A rule's severity can also be set to `undefined`, which unsets a value inherited for that rule.

### ⚙️ Tooling

- Migrate Vitest configs to the nmr projects model (#126)

  The suite in which a test runs is now determined by filename alone: An `.int.` infix marks an integration test; an `.app.` marks an app test; and anything else under `__tests__` runs as a unit test. Integration tests are again excluded from the default test run and from the standard check, and are instead run by `nmr test:integration`. A new workspace picks up the same rules without a test config.

## 9.0.1 — 2026-07-26

### ⚙️ Tooling

- Consume TypeScript config from source (#121)

  Simplifies the repo's own ESLint configuration and migrates the configuration to TypeScript. Tooling no longer depends on a build step; `nmr build` now serves publishing alone. The `strict-lint` command runs its compiled entry point directly instead of a committed launcher. `tsx` is no longer a dependency.

## 9.0.0 — 2026-07-24

### 🎉 Features

- 🚨 **Breaking:** Bound config discovery and remove the built-in allowlist (#115)

  `strict-lint` now stops at the project root when walking up the directory tree to find configs. Within the project, all configs on the path from the project root to the directory where the command is run are merged; later settings prevail. A new `--debug` flag reports the resolved project root and the config files that contributed.

  `@williamthorsen/strict-lint` no longer carries built-in exemptions: The style and modernization rules that used to stay warnings now fail the lint run unless a config exempts them. Projects that want the previous exemptions can now import them from `@williamthorsen/eslint-config-typescript`, which exports that set of downgrades as `advisoryRuleSeverities`.

### 🐛 Bug fixes

- Apply the nearest strict-lint config found from the working directory (#112)

  Fixes the issue that `strict-lint`, if run from a workspace, would ignore the workspace-level `strict-lint` configuration if no ESLint configuration file existed at the same level. `strict-lint` now finds its configuration by searching upward from the directory the run starts in, rather than from the nearest ESLint config. The nearest configuration is used outright; configurations at farther levels are ignored rather than merged into it. The search ascends to the filesystem root.

## 8.0.0 — 2026-07-20

### 🎉 Features

- 🚨 **Breaking:** Support .ts ESLint config file types (#104)

  strict-lint now lints projects whose ESLint config is any `eslint.config.*` file — `.ts`, `.mts`, `.cts`, `.mjs`, or `.cjs` — not only `eslint.config.js`. TypeScript configs need no build step or separate transformer. Now requires Node 24 or later.

## 7.0.0 — 2026-07-18

### 🎉 Features

- 🚨 **Breaking:** Adopt projectService in the published TypeScript config (#86)

  The TypeScript preset now resolves each file's owning `tsconfig.json` itself, so type-aware linting no longer needs per-repo parser wiring. Consumers no longer set `parserOptions.project` or maintain a lint-only `tsconfig.eslint.json`; the only setting they keep is `tsconfigRootDir`.

  Upgrading is breaking: Remove any `parserOptions.project` and ensure every linted TypeScript file belongs to a discoverable `tsconfig.json`, folding any lint-only `tsconfig.eslint.json` include globs into the real `tsconfig.json` before deleting it.

### ⚙️ Tooling

- Migrate the build to nmr-compile by converging packages on the canonical src/ layout (#75)

  The two compiled packages now build on the project's shared build tooling, so upgrading that tooling no longer risks silently breaking either package's build. Anyone importing either package's main entry now receives its type declarations — one of the two previously shipped its main entry without them.

- Reduce tsconfigs to deviations from TypeScript 6 defaults (#83)

  Streamlines TypeScript configs by removing settings that were identical to the default.

  Two behavior changes are included: Unused function parameters now raise a type error (prefix a parameter's name with `_` to exempt one), and the compilation target now matches the supported Node version instead of trailing it.

- Simplify nmr config by adopting devBin for strict-lint (#88)

  Consolidates the location of the strict-lint source entry point into a single record in the repo's nmr config, replacing three differently spelled copies. `nmr lint:strict` behaves exactly as before in every context — repo root and workspaces — but a future move of the entry point is now a one-line config change instead of a multi-file hunt, and there is no longer a stale copy that could silently break the command.

### 📦 Dependencies

- Upgrade dependencies to latest and drop Node 18/20 support (#78)

  Consuming a published config now requires ESLint 10 and Node `^22.13.0 || >=24`; support for Node 18 and 20 is dropped.

## 6.3.0 — 2026-05-01

### ⚙️ Tooling

- Adopt the nmr script runner (#58)

  Replaces the hand-rolled `run-workspace-script.ts` infrastructure and custom utility scripts with `@williamthorsen/nmr`, a context-aware script runner for pnpm monorepos. The root `package.json` scripts go from ~30 entries to 3 (`ci`, `postinstall`, `prepare`), and the consistency tests are replaced with a single `runConsistencyChecks` import from nmr. In total, ~635 lines are removed and ~76 added.

## 6.2.1 — 2026-03-28

### 🐛 Bug fixes

- Handle numeric severity 1 in convertWarnToError (#50)

  `convertWarnToError` now handles ESLint's numeric severity `1` in both bare and array forms. The array-form branch no longer incorrectly targets numeric `2` (which was a no-op converting error to error).

## 6.2.0 — 2026-03-23

### 🎉 Features

- Modify strict-lint to accept ESLint CLI arguments (#49)

  Adds full ESLint CLI argument support to `strict-lint`. A new `parseCliArgs` module parses `process.argv` using `node:util` `parseArgs` and maps flags to ESLint constructor options, file patterns, rule overrides, and output-control flags. The programmatic API gains `patterns` and `ruleOverrides` fields for parity.

## 6.1.2 — 2026-03-12

### ⚙️ Tooling

- Migrate to release-kit v1.0.0 CLI (#47)

  Upgrade `@williamthorsen/release-kit` from v0.2.3 to v1.0.0 and migrate from the script-based release preparation to the CLI-driven approach. The CLI auto-discovers workspaces from `pnpm-workspace.yaml`, replacing the manually maintained component list and custom scripts.

## 6.1.1 — 2026-03-11

### 🐛 Bug fixes

- Exit 0 when only warnings are reported (#44)

  Replaced the regex-based exit logic in `strictLint()` with an `errorCount` check on ESLint's `LintResult[]` objects. `doLint()` now returns `{ text, errorCount }` and `strictLint()` exits 1 only when `errorCount > 0`. Also refactored `strictLint()` from `.then()/.catch()` promise chaining to `async/await` with `try/catch`.

## 6.0.0 — 2026-03-11

### 🎉 Features

- 🚨 **Breaking:** Add maxSeverity support to exclude rules from escalation (#42)

  Add a three-layer `maxSeverity` merge system that controls which rules are excluded from warn-to-error escalation.

  Built-in defaults ship with `@typescript-eslint/no-deprecated` set to 'warn'.

  A project-level `.config/strict-lint.config.ts` file can override defaults, and programmatic options passed to `strictLint()` take highest precedence.

  The `strictLint()` signature changes from positional `baseConfig` to an options object (`StrictLintOptions`).

  The `convertWarnToError` function accepts an optional `MaxSeverityMap` that skips escalation for rules mapped to 'warn'.

  A new `loadStrictLintConfig` loader uses tsx's `tsImport` to dynamically load TypeScript config files with shape validation.

<!-- Generated by release-kit. Do not edit this file. Use .meta/changelog-overrides.json to override entries. -->
