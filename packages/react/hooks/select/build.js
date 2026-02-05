import run from '@design-system/esbuild-config';
import pkg from './package.json' with { type: 'json' };

run({
    pkg,
})