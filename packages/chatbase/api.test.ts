import { createCorsair } from 'corsair/core';
import { chatbase } from './index';

const options = { key: process.env.CHATBASE_API_KEY };
const enabled = Object.values(options).every(Boolean);
if (!enabled)
	process.stderr.write(
		'Skipping the Chatbase live read. Set CHATBASE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads a real account',
	async () => {
		const app = createCorsair({ plugins: [chatbase(options)] });
		expect(await app.chatbase.api.agents.list({ limit: 1 })).toBeDefined();
	},
	65_000,
);
