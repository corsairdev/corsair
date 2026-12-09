import { createCorsair } from 'corsair/core';
import { datagma } from './index';

const key = process.env.DATAGMA_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Datagma live tests: DATAGMA_API_KEY is not set\n',
	);

(key ? describe : describe.skip)('Datagma live API', () => {
	it('returns the account credit balance without the key', async () => {
		const { api } = createCorsair({ plugins: [datagma({ key })] }).datagma;
		const result = await api.credits.get({});
		expect(result.currentCredit).toBeDefined();
		expect(result).not.toHaveProperty('apiId');
	});
});
