import { zohobillingRegionFromApiDomain } from './auth';
import { makeZohoBillingRequest } from './client';

const token = process.env.ZOHOBILLING_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOBILLING_API_DOMAIN;
const region = apiDomain ? zohobillingRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Billing live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Billing live test. Set ZOHOBILLING_ACCESS_TOKEN and, outside the US, ZOHOBILLING_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists organizations with Zoho Billing OAuth', async () => {
	await expect(
		makeZohoBillingRequest(
			{ key: token ?? '', options: { region } },
			{ method: 'GET', path: '/billing/v1/organizations', singleAttempt: true },
		),
	).resolves.toMatchObject({ organizations: expect.any(Array) });
});
