import { createCorsair } from 'corsair/core';
import { eztexting } from './index';

const options = {
	keyId: process.env.EZTEXTING_KEY_ID,
	key: process.env.EZTEXTING_KEY_SECRET,
};
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the EZ Texting live read. Set EZTEXTING_KEY_ID, EZTEXTING_KEY_SECRET to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [eztexting(options)] });
		expect(await app.eztexting.api.credits.get({})).toBeDefined();
	},
	65_000,
);
