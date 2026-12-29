import { createCorsair } from 'corsair/core';
import { pleoEnvironment } from './client';
import { pleo } from './index';

const key = process.env.PLEO_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping Pleo live tests. Set PLEO_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Pleo live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({
			plugins: [
				pleo({
					key,
					environment: pleoEnvironment(process.env.PLEO_ENVIRONMENT),
				}),
			],
		});
		const result = await corsair.pleo.api.employees.list({ limit: 10 });
		expect(result).toHaveProperty('data');
	});
});
