import type { Linter } from 'eslint';
import { type Config, defineConfig } from 'eslint/config';

import { codeFiles, javaScriptFiles } from '#src/patterns.ts';
import { skyPilotReactConfigs } from '#src/plugins/eslint-plugin-sky-pilot-react.ts';
import { ensureExtendsElement } from '#src/utils/ensureExtendsElement.ts';

const REACT_HOOKS_PREFIX = 'react-hooks/';
const ESLINT_REACT_PREFIX = '@eslint-react/';

/** Builds the React config: @eslint-react's type-checked recommended set, react-hooks, and the sky-pilot rules. */
export async function createReactConfig(): Promise<Config[]> {
  const { default: eslintReactPlugin } = await import('@eslint-react/eslint-plugin');
  const { default: reactHooksPlugin } = await import('eslint-plugin-react-hooks');

  return defineConfig(
    {
      // Unscoped, the preset's type-aware rules reach the base config's JSON and YAML files and abort the run.
      files: codeFiles,
      extends: [
        eslintReactPlugin.configs['recommended-type-checked'],
        ensureExtendsElement(reactHooksPlugin.configs.flat['recommended-latest']),
        skyPilotReactConfigs.recommended,
      ],
      rules: {
        // react-hooks owns the hooks and React Compiler rules, which @eslint-react ports under the same names.
        ...listHooksCounterpartsOff(eslintReactPlugin.configs['disable-conflict-eslint-plugin-react-hooks']),
        '@eslint-react/dom-no-unsafe-target-blank': 'error',
        '@eslint-react/no-missing-component-display-name': 'error',
      },
    },
    {
      // The base config gives JavaScript files no type information, without which a type-aware rule aborts the run.
      files: javaScriptFiles,
      rules: { ...eslintReactPlugin.configs['disable-type-checked'].rules },
    },
  );
}

// region | Helpers

/** Maps each `react-hooks/{name}` in @eslint-react's conflict config to `@eslint-react/{name}`, turned off. */
function listHooksCounterpartsOff(conflictConfig: Linter.Config): Linter.RulesRecord {
  return Object.fromEntries(
    Object.keys(conflictConfig.rules ?? {})
      .filter((name) => name.startsWith(REACT_HOOKS_PREFIX))
      .map((name) => [`${ESLINT_REACT_PREFIX}${name.slice(REACT_HOOKS_PREFIX.length)}`, 'off']),
  );
}
// endregion | Helpers
