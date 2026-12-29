import { zohoanalyticsRegionFromApiDomain } from './auth';
import { makeZohoAnalyticsRequest } from './client';

const token = process.env.ZOHOANALYTICS_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOANALYTICS_API_DOMAIN;
const region = apiDomain ? zohoanalyticsRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Analytics live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Analytics live test. Set ZOHOANALYTICS_ACCESS_TOKEN and, outside the US, ZOHOANALYTICS_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists organizations with Zoho Analytics OAuth', async () => {
	await expect(
		makeZohoAnalyticsRequest(
			{ key: token ?? '', options: { region } },
			{ method: 'GET', path: '/restapi/v2/orgs', singleAttempt: true },
		),
	).resolves.toMatchObject({ status: 'success', data: expect.any(Object) });
});
