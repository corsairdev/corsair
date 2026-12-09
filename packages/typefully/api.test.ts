import { createCorsair } from 'corsair/core';
import { typefully } from './index';

const key = process.env.TYPEFULLY_API_KEY;
if (!key) {
	process.stderr.write(
		'Skipping Typefully live tests. Set TYPEFULLY_API_KEY to run them.\n',
	);
}

(key ? describe : describe.skip)('Typefully live', () => {
	it('reads the user the key belongs to', async () => {
		const api = createCorsair({ plugins: [typefully({ key })] }).typefully.api;
		const result = await api.user.get({});
		expect(result).toBeDefined();
	});
});
