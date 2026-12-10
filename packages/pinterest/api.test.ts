import { createCorsair } from 'corsair/core';
import { pinterest } from './index';

const key = process.env.PINTEREST_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping Pinterest live tests. Set PINTEREST_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('Pinterest live', () => {
	it('reads the connected user account', async () => {
		const api = createCorsair({ plugins: [pinterest({ key })] }).pinterest.api;
		const result = await api.userAccount.get({});
		expect(result).toBeDefined();
	});
});
