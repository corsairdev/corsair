import { createCorsair } from 'corsair/core';
import { sendblue } from './index';

const options = {
	keyId: process.env.SENDBLUE_API_KEY_ID,
	key: process.env.SENDBLUE_API_SECRET_KEY,
};
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the Sendblue live read. Set SENDBLUE_API_KEY_ID, SENDBLUE_API_SECRET_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [sendblue(options)] });
		expect(await app.sendblue.api.contacts.count({})).toBeDefined();
	},
	65_000,
);
