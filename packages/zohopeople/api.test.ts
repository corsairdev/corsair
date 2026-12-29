import { zohopeopleRegionFromApiDomain } from './auth';
import { makeZohoPeopleRequest } from './client';

const token = process.env.ZOHOPEOPLE_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOPEOPLE_API_DOMAIN;
const region = apiDomain ? zohopeopleRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho People live test was skipped', () => {
		console.warn(
			'Skipping the Zoho People live test. Set ZOHOPEOPLE_ACCESS_TOKEN and, outside the US, ZOHOPEOPLE_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists holidays with Zoho People OAuth', async () => {
	await expect(
		makeZohoPeopleRequest(
			{ key: token ?? '', options: { region } },
			{
				method: 'GET',
				path: '/people/api/v3/leave-tracker/holidays',
				query: { offset: 1, limit: 1 },
				singleAttempt: true,
			},
		),
	).resolves.toMatchObject({ status: 'success', data: expect.any(Array) });
});
