import { zohocampaignsRegionFromApiDomain } from './auth';
import { makeZohoCampaignsRequest } from './client';

const token = process.env.ZOHOCAMPAIGNS_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOCAMPAIGNS_API_DOMAIN;
const region = apiDomain ? zohocampaignsRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Campaigns live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Campaigns live test. Set ZOHOCAMPAIGNS_ACCESS_TOKEN and the ZOHOCAMPAIGNS_API_DOMAIN for a non-US account.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists mailing lists with a Zoho Campaigns access token', async () => {
	await expect(
		makeZohoCampaignsRequest(
			{ key: token ?? '', options: { region } },
			{
				method: 'GET',
				path: '/api/v1.1/getmailinglists',
				query: { resfmt: 'JSON', fromindex: 1, range: 1 },
				singleAttempt: true,
			},
		),
	).resolves.toMatchObject({
		status: 'success',
		list_of_details: expect.any(Array),
	});
});
