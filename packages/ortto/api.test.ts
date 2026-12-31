import { createCorsair } from 'corsair/core';
import { ortto } from './index';

const key = process.env.ORTTO_API_KEY;
const region = process.env.ORTTO_REGION;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Ortto live check. Set ORTTO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [ortto({ key, region })] });
		expect(await app.ortto.api.audiences.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
