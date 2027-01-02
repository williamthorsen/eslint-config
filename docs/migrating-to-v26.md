# Migrating to eslint-config-typescript v26

v26 builds `createConfig.jsxA11y()` on [`eslint-plugin-jsx-a11y-x`](https://github.com/eslint-community/eslint-plugin-jsx-a11y-x), the eslint-community fork, in place of `eslint-plugin-jsx-a11y`. The optional peer changes, and every rule id and the settings key change from `jsx-a11y` to `jsx-a11y-x`. A project that does not call `createConfig.jsxA11y()` needs no change.

## Why

eslint-plugin-jsx-a11y 6.10.2 declares `eslint` only up to `^9`, while this package requires ESLint 10, so a consumer had to exempt that peer range in its package manager. The fork declares `eslint` as `^9.0.0 || ^10.0.0`, and its `recommended` preset enables the same rules at the same severities as upstream's.

## Step 1: Swap the plugin

```sh
pnpm remove eslint-plugin-jsx-a11y
pnpm add --save-dev eslint-plugin-jsx-a11y-x
```

## Step 2: Remove the workaround

Delete any `eslint-plugin-jsx-a11y>eslint` entry from the package manager's peer exemptions, such as pnpm's `peerDependencyRules.allowedVersions` or npm's `overrides`.

## Step 3: Rename rule references and settings

- In disable directives and rule overrides, rename each `jsx-a11y/` rule id to `jsx-a11y-x/`. Every rule keeps its name after the prefix, except three that the fork removes: `accessible-emoji`, `label-has-for`, and `no-onchange`. Upstream deprecated all three and left them out of its presets; delete a directive or an override that names one.
- Move any `settings['jsx-a11y']` block, such as `components` or `polymorphicPropName`, to `settings['jsx-a11y-x']`. The fork does not read the old key, and a block left under it is ignored without an error.
