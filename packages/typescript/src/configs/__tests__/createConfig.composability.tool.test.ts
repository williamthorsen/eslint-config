import { defineConfig } from 'eslint/config';
import { assert, describe, expect, it } from 'vitest';

import { baseConfig } from '#src/baseConfig.ts';
import { skyPilot } from '#src/plugins/index.ts';
import { fixtureWiring, lintFixture, typedParserSettings } from '#src/test-utils/lintFixture.ts';

import { createConfig } from '../createConfig.ts';
import { factoryCases } from '../test-utils/factoryCases.ts';

// Every composition below passes a factory result to `defineConfig()` with no type assertion. A
// factory that regressed to a typescript-eslint-typed return would fail to compile here, which is
// the type-level half of the contract; the runtime lint is the other half.

describe('createConfig composability with defineConfig', () => {
  it.each(factoryCases)(
    `$name: composes as a direct defineConfig() argument and lints the fixture`,
    async ({ fixture, load }) => {
      const composed = defineConfig(fixtureWiring, ...(await load()));

      await expect(lintFixture(composed, fixture)).resolves.toHaveLength(1);
    },
  );

  it.each(factoryCases)(
    `$name: composes through defineConfig()'s extends and lints the fixture`,
    async ({ fixture, load }) => {
      const composed = defineConfig(fixtureWiring, { extends: await load() });

      await expect(lintFixture(composed, fixture)).resolves.toHaveLength(1);
    },
  );
});

// The README's spread example composes these factories across the whole project, so each must leave the base
// config's JSON and YAML files to their own rules.
describe('spreadable factories composed with the base config', () => {
  const spreadCases = factoryCases
    .filter(({ name }) => ['jsxA11y', 'next', 'react'].includes(name))
    .flatMap(({ name, load }) => ['data.json', 'data.yaml'].map((fixture) => ({ name, load, fixture })));

  it.each(spreadCases)(`$name: lints $fixture without error`, async ({ fixture, load }) => {
    const composed = [...baseConfig, ...(await load()), typedParserSettings];

    await expect(lintFixture(composed, fixture)).resolves.toHaveLength(1);
  });
});

// Pin that the linter actually applies the plugin's rules under both composition forms: a composition that dropped
// them still lints the fixture.
describe('createConfig.next includes the plugin rules', () => {
  // `as const` keeps `form` a literal union, so a typo in the comparison below is a compile error rather than a
  // silent fall-through that runs the same composition form twice.
  it.each(['direct argument', 'extends'] as const)(`applies a @next/next rule when composed via %s`, async (form) => {
    const next = await createConfig.next();
    const composed =
      form === 'extends' ? defineConfig(fixtureWiring, { extends: next }) : defineConfig(fixtureWiring, ...next);

    const results = await lintFixture(composed, 'next-img.tsx');

    expect(results[0]?.messages.map((message) => message.ruleId)).toContain('@next/next/no-img-element');
  });
});

describe('createConfig.jsxA11y includes the plugin rules', () => {
  it.each(['direct argument', 'extends'] as const)(`applies a jsx-a11y-x rule when composed via %s`, async (form) => {
    const jsxA11y = await createConfig.jsxA11y();
    const composed =
      form === 'extends' ? defineConfig(fixtureWiring, { extends: jsxA11y }) : defineConfig(fixtureWiring, ...jsxA11y);

    const results = await lintFixture(composed, 'a11y-img.tsx');

    expect(results[0]?.messages.map((message) => message.ruleId)).toContain('jsx-a11y-x/alt-text');
  });
});

describe('plugins subpath composability with defineConfig', () => {
  it('composes the exported plugin config through extends and applies its rules', async () => {
    const composed = defineConfig(fixtureWiring, { extends: [skyPilot.default.configs.recommended] });

    const results = await lintFixture(composed, 'unused-map.ts');

    expect(results[0]?.messages.map((message) => message.ruleId)).toContain('sky-pilot/no-unused-map');
  });

  it('composes the exported plugin under a plugins key and applies its rules', async () => {
    // An index into `plugins` may miss, so narrow rather than assert; the repo forbids assertions.
    const skyPilotPlugin = skyPilot.default.configs.recommended.plugins['sky-pilot'];
    assert.exists(skyPilotPlugin, 'the recommended config must register the sky-pilot plugin');

    const composed = defineConfig(fixtureWiring, {
      plugins: { 'sky-pilot': skyPilotPlugin },
      rules: { 'sky-pilot/no-unused-map': 'warn' },
    });

    const results = await lintFixture(composed, 'unused-map.ts');

    expect(results[0]?.messages.map((message) => message.ruleId)).toContain('sky-pilot/no-unused-map');
  });
});
