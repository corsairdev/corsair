import { createCorsair } from 'corsair/core';
import { L2sEndpointOutputSchemas } from './endpoints/types';
import { l2s } from './index';

const apiKey = process.env.L2S_API_KEY;
const describeIfKey = apiKey ? describe : describe.skip;

if (!apiKey) {
	console.warn('L2S_API_KEY is not set: live tests skipped');
}

describeIfKey('L2S live API', () => {
	const corsair = createCorsair({ plugins: [l2s({ key: apiKey })] });

	it('reads the authenticated user settings', async () => {
		const parsed = L2sEndpointOutputSchemas.settings.parse(
			await corsair.l2s.api.user.settings({}),
		);
		expect(parsed.ok).toBe(true);
	}, 30_000);

	it('lists shortened URLs', async () => {
		const parsed = L2sEndpointOutputSchemas.list.parse(
			await corsair.l2s.api.urls.list({ page: 1, pageSize: 5 }),
		);
		expect(parsed.ok).toBe(true);
	}, 30_000);
});
