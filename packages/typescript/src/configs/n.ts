import type { Linter } from 'eslint';
import { defineConfig } from 'eslint/config';
import nPlugin from 'eslint-plugin-n';

const modifiedRules: Linter.RulesRecord = {
  'n/no-callback-literal': 'off',
  'n/no-process-exit': 'off', // 🔴⚫ Needed in CLI tools and scripts
  'n/no-missing-import': 'warn', // 🔴🟠
  'n/no-unpublished-import': 'warn',
  // Browser APIs that Node implements only as experimental, which the rule reports at every `engines.node` floor
  'n/no-unsupported-features/node-builtins': [
    'error',
    {
      ignores: [
        'EventSource',
        'localStorage',
        'navigator',
        'Navigator',
        'navigator.locks',
        'sessionStorage',
        'Storage',
        'SubtleCrypto',
        'Worker',
      ],
    },
  ],
};

export const nConfig = defineConfig({
  extends: [nPlugin.configs['flat/recommended']],
  rules: modifiedRules,
});
