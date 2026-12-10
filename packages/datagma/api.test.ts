import { createCorsair } from 'corsair/core';
import { datagma } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.DATAGMA_API_KEY
		: undefined;
if (!key)
	process.stderr.write(
		'Skipping Datagma live tests: set CORSAIR_PLUGIN_LIVE=1 and DATAGMA_API_KEY\n',
	);

(key ? describe : describe.skip)('Datagma live API', () => {
	it('returns the account credit balance without the key', async () => {
		const { api } = createCorsair({ plugins: [datagma({ key })] }).datagma;
		const result = await api.credits.get({});
		expect(result.currentCredit).toBeDefined();
		expect(result).not.toHaveProperty('apiId');
	});
});
