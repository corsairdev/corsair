import { createCorsair } from 'corsair/core';
import { cleverreach } from './index';

const key = process.env.CLEVERREACH_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping CleverReach live tests. Set CLEVERREACH_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('CleverReach live', () => {
	it('reads the connected account', async () => {
		const api = createCorsair({ plugins: [cleverreach({ key })] }).cleverreach
			.api;
		const result = await api.account.get({});
		expect(result).toBeDefined();
	});
});
