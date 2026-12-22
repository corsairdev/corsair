import { zohorecruitRegionFromApiDomain } from './auth';
import { makeZohoRecruitRequest } from './client';

const token = process.env.ZOHORECRUIT_ACCESS_TOKEN;
const apiDomain = process.env.ZOHORECRUIT_API_DOMAIN;
const region = apiDomain ? zohorecruitRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Recruit live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Recruit live test. Set ZOHORECRUIT_ACCESS_TOKEN and, outside the US, ZOHORECRUIT_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists active users with Zoho Recruit OAuth', async () => {
	await expect(
		makeZohoRecruitRequest(
			{ key: token ?? '', options: { region } },
			{
				method: 'GET',
				path: '/recruit/v2/users',
				query: { type: 'ActiveUsers', page: 1, per_page: 1 },
				singleAttempt: true,
			},
		),
	).resolves.toMatchObject({ users: expect.any(Array) });
});
