import { createCorsair } from 'corsair/core';
import { factorial } from './index';

const { FACTORIAL_LIVE, FACTORIAL_API_KEY } = process.env;
const enabled = FACTORIAL_LIVE === '1' && FACTORIAL_API_KEY;
if (!enabled)
	process.stderr.write(
		'Skipping Factorial live tests. Set FACTORIAL_LIVE and FACTORIAL_API_KEY to enable them.\n',
	);

(enabled ? describe : describe.skip)('Factorial live API', () => {
	it('reads the first page from a Factorial demo company', async () => {
		const corsair = createCorsair({
			plugins: [factorial({ key: FACTORIAL_API_KEY, environment: 'demo' })],
		});
		await expect(
			corsair.factorial.api.employees.list({ limit: 1 }),
		).resolves.toMatchObject({ data: expect.any(Array) });
	});
});
