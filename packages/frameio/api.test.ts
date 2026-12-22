import { createCorsair } from 'corsair/core';
import { frameio } from './index';

const key = process.env.FRAMEIO_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Frame.io live tests. Set FRAMEIO_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Frame.io V4 live API', () => {
	it('returns the current Adobe IMS user', async () => {
		const corsair = createCorsair({ plugins: [frameio({ key })] });
		const response = await corsair.frameio.api.users.me({});
		expect(response.data?.id).toEqual(expect.any(String));
	});
});
