import { createCorsair } from 'corsair/core';
import { manychat } from './index';

const key = process.env.MANYCHAT_API_KEY?.trim();
const enabled = Boolean(key);
if (!enabled)
	process.stderr.write(
		'Skipping live manychat read. Set MANYCHAT_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'verifies the connected account through an authenticated read',
	async () => {
		const api = createCorsair({
			plugins: [manychat({ key, permissions: { mode: 'readonly' } })],
		}).manychat.api;
		const result = await api.page.getInfo({});
		expect(result).toBeDefined();
	},
	70000,
);
