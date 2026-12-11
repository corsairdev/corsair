import { createCorsair } from 'corsair/core';
import { bitly } from './index';

const key = process.env.BITLY_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping Bitly live tests. Set BITLY_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('Bitly live', () => {
	it('reads the signed-in user', async () => {
		const api = createCorsair({ plugins: [bitly({ key })] }).bitly.api;
		const result = await api.user.get({});
		expect(result).toBeDefined();
	});
});
