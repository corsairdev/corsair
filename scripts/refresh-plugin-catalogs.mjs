// Rewrites plugin-catalogs/<id>.json for every plugin-catalogs/<id>.mjs
// (scripts/plugin-catalogs.mjs says why). Run with the keys a source needs in
// the environment, then the explorer build to carry the entries into
// explorer/data:
//
//   REPLICATE_API_TOKEN=<your token> pnpm refresh:plugin-catalogs [--only anyapi,fal]
//   pnpm build:explorer-catalog

import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { refreshCatalogs } from './plugin-catalogs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { values } = parseArgs({ options: { only: { type: 'string' } } });
const only = values.only?.split(',').map((id) => id.trim());
const results = await refreshCatalogs({ root, only });
if (Object.values(results).includes('failed')) process.exitCode = 1;
