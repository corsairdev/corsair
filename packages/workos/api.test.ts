import type { WorkOSContext } from './index';
import { createWorkOSOperation } from './index';

const key = process.env.WORKOS_API_KEY;

if (!key) console.warn('Skipping WorkOS live test. Set WORKOS_API_KEY.');

(key ? describe : describe.skip)('WorkOS API', () => {
	it('lists one page of organizations', async () => {
		const list = createWorkOSOperation('organizations.list');
		const result = await list({ key, options: {} } as WorkOSContext, {
			limit: 1,
		});
		expect(Array.isArray(result?.data)).toBe(true);
	});
});
