import { createCorsair } from 'corsair/core';
import { vastai } from './index';

const key = process.env.VASTAI_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Vast.ai live check. Set VASTAI_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [vastai({ key })] });
		expect(await app.vastai.api.account.get({})).toBeDefined();
	},
	65_000,
);
