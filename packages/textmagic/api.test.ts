import { createCorsair } from 'corsair/core';
import { textmagic } from './index';

const options = {
	username: process.env.TEXTMAGIC_USERNAME,
	key: process.env.TEXTMAGIC_API_KEY,
};
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the Textmagic live read. Set TEXTMAGIC_USERNAME, TEXTMAGIC_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [textmagic(options)] });
		expect(await app.textmagic.api.account.ping({})).toBeDefined();
	},
	65_000,
);
