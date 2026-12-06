// Rewrites plugin-catalogs/<id>.json for every plugin-catalogs/<id>.mjs
// (scripts/plugin-catalogs.mjs says why). Run with the keys a source needs in
// the environment, then the explorer build to carry the entries into
// explorer/data:
//
//   node scripts/refresh-plugin-catalogs.mjs [--only anyapi,fal]
//   opa run --env-file <(echo REPLICATE_API_TOKEN=op://Corsair-Agents/REPLICATE/REPLICATE_API_TOKEN) -- node scripts/refresh-plugin-catalogs.mjs
//   pnpm build:explorer-catalog
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { refreshCatalogs } from './plugin-catalogs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = process.argv.indexOf('--only');
const only =
	at > 0 ? process.argv[at + 1]?.split(',').filter(Boolean) : undefined;

const results = await refreshCatalogs({ root, only });
if (Object.values(results).includes('failed')) process.exitCode = 1;
