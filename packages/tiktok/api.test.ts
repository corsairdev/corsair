import { createCorsair } from 'corsair/core';
import { tiktok } from './index';

const key = process.env.TIKTOK_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping TikTok live tests. Set TIKTOK_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('TikTok live', () => {
	it('reads the connected profile', async () => {
		const api = createCorsair({ plugins: [tiktok({ key })] }).tiktok.api;
		const result = await api.users.get({ fields: 'open_id,display_name' });
		expect(result).toBeDefined();
	});
});
