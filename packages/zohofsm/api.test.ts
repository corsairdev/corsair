import { createCorsair } from 'corsair';
import type { ZohoFSMRegion } from './index';
import { zohofsm } from './index';

const key = process.env.ZOHO_FSM_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho FSM live tests. Set ZOHO_FSM_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho FSM live API', () => {
	test('lists requests', async () => {
		const sdk = createCorsair({
			plugins: [
				zohofsm({
					key,
					region: process.env.ZOHO_FSM_REGION as ZohoFSMRegion | undefined,
				}),
			],
		});
		await expect(
			sdk.zohofsm.api.requests.list({ per_page: 1 }),
		).resolves.toHaveProperty('data');
	});
});
