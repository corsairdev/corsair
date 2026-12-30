import { zohocalendarRegionFromApiDomain } from './auth';
import { makeZohoCalendarRequest } from './client';

const token = process.env.ZOHOCALENDAR_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOCALENDAR_API_DOMAIN;
const region = apiDomain ? zohocalendarRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Calendar live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Calendar live test. Set ZOHOCALENDAR_ACCESS_TOKEN and, outside the US, ZOHOCALENDAR_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists calendars with Zoho Calendar OAuth', async () => {
	const response = await makeZohoCalendarRequest(
		{ key: token ?? '', options: { region } },
		{ method: 'GET', path: '/api/v1/calendars' },
	);
	expect(response).toHaveProperty('calendars');
	expect(Array.isArray((response as { calendars: unknown }).calendars)).toBe(
		true,
	);
});
