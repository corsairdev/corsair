import { zohobookingsRegionFromApiDomain } from './auth';
import { makeZohoBookingsRequest } from './client';

const token = process.env.ZOHOBOOKINGS_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOBOOKINGS_API_DOMAIN;
const region = apiDomain ? zohobookingsRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Bookings live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Bookings live test. Set ZOHOBOOKINGS_ACCESS_TOKEN and, outside the US, ZOHOBOOKINGS_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('fetches workspaces for the Bookings account', async () => {
	await expect(
		makeZohoBookingsRequest(
			{ key: token ?? '', options: { region } },
			{
				method: 'GET',
				path: '/bookings/v1/json/workspaces',
				singleAttempt: true,
			},
		),
	).resolves.toMatchObject({ response: { status: 'success' } });
});
