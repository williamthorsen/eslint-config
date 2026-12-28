# Migrating to eslint-config-typescript v25

v25 builds `createConfig.react()` on [`@eslint-react/eslint-plugin`](https://eslint-react.xyz) in place of `eslint-plugin-react`. The optional peer changes, and every React rule id other than the `react-hooks/` ones changes from `react/` to `@eslint-react/`. A project that does not call `createConfig.react()` needs no change.

## Why

eslint-plugin-react 7.37.5 declares `eslint` only up to `^9.7`, while this package requires ESLint 10. A consumer had to exempt that peer range in its package manager, and the exemption hid a plugin that is only partly compatible with ESLint 10: Its `settings.react.version: 'detect'` mode calls a removed API, so v24 pinned the version. `@eslint-react/eslint-plugin` accepts any ESLint version as a peer and resolves `'detect'` under ESLint 10.

## Step 1: Swap the plugin

```sh
pnpm remove eslint-plugin-react
pnpm add --save-dev @eslint-react/eslint-plugin
```

`eslint-plugin-react-hooks` stays: `createConfig.react()` still takes the hooks and React Compiler rules from it, and turns off the `@eslint-react/` ports of the same rules.

## Step 2: Remove the workarounds

- Delete any `eslint-plugin-react>eslint` entry from the package manager's peer exemptions, such as pnpm's `peerDependencyRules.allowedVersions`.
- Delete any `settings.react.version` override. `@eslint-react` reads its own setting, `settings['react-x'].version`, which defaults to `'detect'`.

## Step 3: Rename rule references

Rename each `react/` rule id in disable directives and rule overrides to its counterpart in the table below. Delete a directive or an override whose rule has none.

| eslint-plugin-react rule   | Counterpart in v25                                                                                                                                                                                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `display-name`             | `@eslint-react/no-missing-component-display-name`                                                                                                                                                                                                                                            |
| `jsx-key`                  | `@eslint-react/no-missing-key`, `@eslint-react/jsx-no-key-after-spread`                                                                                                                                                                                                                      |
| `jsx-no-comment-textnodes` | `@eslint-react/jsx-no-comment-textnodes` (now `warn`)                                                                                                                                                                                                                                        |
| `jsx-no-duplicate-props`   | None. TypeScript reports a duplicate JSX attribute (TS17001).                                                                                                                                                                                                                                |
| `jsx-no-target-blank`      | `@eslint-react/dom-no-unsafe-target-blank`                                                                                                                                                                                                                                                   |
| `jsx-no-undef`             | None. TypeScript reports an undefined name (TS2304).                                                                                                                                                                                                                                         |
| `jsx-uses-vars`            | None needed. The scope analysis counts a JSX reference as a use.                                                                                                                                                                                                                             |
| `no-children-prop`         | `@eslint-react/jsx-no-children-prop` (now `warn`)                                                                                                                                                                                                                                            |
| `no-danger-with-children`  | `@eslint-react/dom-no-dangerously-set-innerhtml-with-children`                                                                                                                                                                                                                               |
| `no-deprecated`            | Split across `@eslint-react/no-component-will-mount`, `no-component-will-receive-props`, `no-component-will-update`, `dom-no-render`, `dom-no-hydrate`, `dom-no-find-dom-node`, `dom-no-render-return-value`, `no-create-ref`, `no-forward-ref`, `no-context-provider`, and `no-use-context` |
| `no-direct-mutation-state` | `@eslint-react/no-direct-mutation-state`                                                                                                                                                                                                                                                     |
| `no-find-dom-node`         | `@eslint-react/dom-no-find-dom-node`                                                                                                                                                                                                                                                         |
| `no-is-mounted`            | None. `isMounted` exists only on `createReactClass` components, and React's types do not declare it on `Component`.                                                                                                                                                                          |
| `no-render-return-value`   | `@eslint-react/dom-no-render-return-value`                                                                                                                                                                                                                                                   |
| `no-string-refs`           | None. React 19 removed string refs, and its types reject a string `ref`.                                                                                                                                                                                                                     |
| `no-unescaped-entities`    | None. Nothing in v25 reports an unescaped `>`, `"`, `'`, or `}` in JSX text.                                                                                                                                                                                                                 |
| `no-unknown-property`      | `@eslint-react/dom-no-unknown-property`, which v25 leaves off: TypeScript rejects an unknown attribute on an intrinsic element.                                                                                                                                                              |
| `require-render-return`    | None. TypeScript rejects a `render` method that returns nothing.                                                                                                                                                                                                                             |

The rows that cite TypeScript describe its JSX diagnostics; in a `.jsx` or `.js` file, those problems go unreported.

## Rules gained

`createConfig.react()` extends `@eslint-react`'s `recommended-type-checked` preset, whose [rule list](https://eslint-react.xyz/docs/presets) states what it enables, among them rules for leaked conditional rendering, array-index keys, nested component definitions, and leaked timers and event listeners. Several are `warn`, which `strict-lint` promotes to errors.
