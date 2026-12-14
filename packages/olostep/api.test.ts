import { createCorsair } from 'corsair/core';
import { olostep } from './index';

const key = process.env.OLOSTEP_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping Olostep live tests. Set OLOSTEP_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Olostep live API', () => {
	it('reads the account credit balance', async () => {
		const client = createCorsair({ plugins: [olostep({ key })] });
		const result = await client.olostep.api.credits.get({});
		expect(result).toHaveProperty('credits');
	});
});
