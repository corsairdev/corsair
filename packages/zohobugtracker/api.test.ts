import { createCorsair } from 'corsair';
import type { ZohoBugTrackerRegion } from './index';
import { zohobugtracker } from './index';

const key = process.env.ZOHO_BUGTRACKER_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'api.test.ts: Skipping Zoho BugTracker live tests. Set ZOHO_BUGTRACKER_ACCESS_TOKEN.\n',
	);

(key ? describe : describe.skip)('Zoho BugTracker live API', () => {
	test('lists standalone BugTracker portals', async () => {
		const sdk = createCorsair({
			plugins: [
				zohobugtracker({
					key,
					region: process.env.ZOHO_BUGTRACKER_REGION as
						| ZohoBugTrackerRegion
						| undefined,
				}),
			],
		});
		await expect(
			sdk.zohobugtracker.api.portals.list({}),
		).resolves.toHaveProperty('portals');
	});
});
