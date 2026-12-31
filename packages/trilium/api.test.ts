import { createCorsair } from 'corsair/core';
import { trilium } from './index';

const baseUrl = process.env.TRILIUM_BASE_URL;
const key = process.env.TRILIUM_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Trilium Notes live check. Set TRILIUM_BASE_URL, TRILIUM_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [trilium({ baseUrl, key })] });
		expect(await app.trilium.api.server.getInfo({})).toBeDefined();
	},
	65_000,
);
