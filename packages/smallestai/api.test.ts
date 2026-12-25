import { createCorsair } from 'corsair/core';
import { smallestai } from './index';

const key = process.env.SMALLESTAI_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Smallest AI live check. Set SMALLESTAI_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [smallestai({ key })] });
		expect(await app.smallestai.api.account.get({})).toBeDefined();
	},
	65_000,
);
