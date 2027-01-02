import path from 'node:path';

import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

import { baseConfig } from '#src/baseConfig.ts';
import { fixturesDir, lintFixture, listRuleMessages, typedParserSettings } from '#src/test-utils/lintFixture.ts';
import { toLinterConfigs } from '#src/test-utils/toLinterConfigs.ts';

import { createConfig } from '../createConfig.ts';

describe('createConfig.react()', () => {
  it('enables no rule under both @eslint-react and react-hooks', async () => {
    const enabled = await listEnabledRules();
    const hooksNames = enabled
      .filter((id) => id.startsWith('react-hooks/'))
      .map((id) => id.slice('react-hooks/'.length));

    expect(hooksNames).not.toHaveLength(0);
    expect(
      enabled.filter((id) => hooksNames.includes(id.slice('@eslint-react/'.length)) && id.startsWith('@eslint-react/')),
    ).toStrictEqual([]);
  });

  it('enables the counterparts of display-name and jsx-no-target-blank', async () => {
    const enabled = await listEnabledRules();

    expect(enabled).toContain('@eslint-react/no-missing-component-display-name');
    expect(enabled).toContain('@eslint-react/dom-no-unsafe-target-blank');
  });

  it('does not register eslint-plugin-react', async () => {
    const enabled = await listEnabledRules();

    expect(enabled.filter((id) => id.startsWith('react/'))).toStrictEqual([]);
  });

  it('counts a component used only in JSX as used', async () => {
    const results = await lintFixture(
      [...baseConfig, ...(await createConfig.react()), typedParserSettings],
      'jsx-reference.tsx',
    );

    expect(listRuleMessages(results, '@typescript-eslint/no-unused-vars')).toStrictEqual([]);
  });

  it('reports a type-aware rule on a TSX file', async () => {
    const results = await lintFixture(
      [...baseConfig, ...(await createConfig.react()), typedParserSettings],
      'conditional-render.tsx',
    );

    expect(listRuleMessages(results, '@eslint-react/no-leaked-conditional-rendering')).not.toHaveLength(0);
  });

  it('lints a JavaScript file without type information', async () => {
    const results = await lintFixture([...baseConfig, ...(await createConfig.react())], 'conditional-render.jsx');

    expect(listRuleMessages(results, '@eslint-react/no-leaked-conditional-rendering')).toStrictEqual([]);
    expect(results).toHaveLength(1);
  });
});

// region | Helpers

/** Lists the IDs of the rules that the composed React config enables for a `.tsx` file. */
async function listEnabledRules(): Promise<string[]> {
  const eslint = new ESLint({
    cwd: fixturesDir,
    overrideConfigFile: true,
    overrideConfig: toLinterConfigs([...baseConfig, ...(await createConfig.react()), typedParserSettings]),
  });
  const resolved: unknown = await eslint.calculateConfigForFile(path.join(fixturesDir, 'component.tsx'));

  return Object.entries(readRules(resolved))
    .filter(([, entry]) => readSeverity(entry) !== 0)
    .map(([id]) => id);
}

/** Reads the `rules` record of a resolved config, which `calculateConfigForFile` types as `any`. */
function readRules(resolved: unknown): Record<string, unknown> {
  if (typeof resolved !== 'object' || resolved === null || !('rules' in resolved)) return {};
  const { rules } = resolved;
  return typeof rules === 'object' && rules !== null ? Object.fromEntries(Object.entries(rules)) : {};
}

/** Reads a resolved rule entry's severity, which ESLint normalizes to a number in the first position. */
function readSeverity(entry: unknown): unknown {
  return Array.isArray(entry) ? entry[0] : entry;
}
// endregion | Helpers
