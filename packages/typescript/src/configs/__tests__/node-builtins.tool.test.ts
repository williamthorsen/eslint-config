import globals from 'globals';
import { describe, expect, it } from 'vitest';

import { baseConfig } from '#src/baseConfig.ts';
import { fixtureWiring, lintFixture, listRuleMessages } from '#src/test-utils/lintFixture.ts';

const ruleId = 'n/no-unsupported-features/node-builtins';

// Each fixture calls `fs.globSync`, which Node added in 22.0.0, under a `package.json` of its own: The rule
// reads the `engines.node` floor from the manifest nearest the linted file.
describe('the base config', () => {
  it('reports a builtin API that is newer than the package floor', async () => {
    const results = await lintFixture([...baseConfig, fixtureWiring], 'node-builtins/old-floor/uses-glob-sync.ts');

    expect(listRuleMessages(results, ruleId)).toHaveLength(1);
  });

  it('accepts a builtin API that the package floor supports', async () => {
    const results = await lintFixture([...baseConfig, fixtureWiring], 'node-builtins/current-floor/uses-glob-sync.ts');

    expect(listRuleMessages(results, ruleId)).toStrictEqual([]);
  });

  it('accepts the browser APIs that Node implements only as experimental', async () => {
    const browserGlobals = { languageOptions: { globals: globals.browser } };
    const results = await lintFixture(
      [...baseConfig, fixtureWiring, browserGlobals],
      'node-builtins/current-floor/uses-browser-apis.ts',
    );

    expect(listRuleMessages(results, ruleId)).toStrictEqual([]);
  });
});
