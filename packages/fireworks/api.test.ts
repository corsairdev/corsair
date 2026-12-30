import { createCorsair } from 'corsair/core';
import { fireworks } from './index';

const key = process.env.FIREWORKS_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping Fireworks live tests. Set FIREWORKS_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Fireworks live API', () => {
	it('lists accounts without running inference', async () => {
		const client = createCorsair({ plugins: [fireworks({ key })] });
		const result = await client.fireworks.api.accounts.list({});
		expect(Array.isArray(result.accounts)).toBe(true);
	});
});
