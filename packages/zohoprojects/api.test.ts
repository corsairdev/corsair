import { zohoprojectsApiBase, zohoprojectsRegionFromApiDomain } from './auth';
import { makeZohoProjectsRequest } from './client';

const accessToken = process.env.ZOHOPROJECTS_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOPROJECTS_API_DOMAIN;
const region = apiDomain ? zohoprojectsRegionFromApiDomain(apiDomain) : 'us';
if (!accessToken || !region) {
	test('reports why the Zoho Projects live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Projects live test. Set ZOHOPROJECTS_ACCESS_TOKEN and, outside the US, ZOHOPROJECTS_API_DOMAIN.',
		);
	});
}
const live = accessToken && region ? test : test.skip;

live('lists portals with the Zoho Projects OAuth token', async () => {
	const response = await makeZohoProjectsRequest(
		{ key: accessToken ?? '', options: { region } },
		{ method: 'GET', path: '/api/v3.1/portals', singleAttempt: true },
	);
	expect(zohoprojectsApiBase(region)).toMatch(/^https:/);
	expect(response).toEqual(
		expect.objectContaining({ portals: expect.any(Array) }),
	);
});
