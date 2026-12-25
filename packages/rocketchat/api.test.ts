import { createCorsair } from 'corsair/core';
import { rocketchat } from './index';

const options = {
	key: process.env.ROCKETCHAT_TOKEN,
	userId: process.env.ROCKETCHAT_USER_ID,
	baseUrl: process.env.ROCKETCHAT_URL,
};
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the Rocket.Chat live read. Set ROCKETCHAT_TOKEN, ROCKETCHAT_USER_ID, ROCKETCHAT_URL to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [rocketchat(options)] });
		expect(await app.rocketchat.api.me.get({})).toBeDefined();
	},
	65_000,
);
