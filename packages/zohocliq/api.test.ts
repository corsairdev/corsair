import { zohocliqRegionFromApiDomain } from './auth';
import { makeZohoCliqRequest } from './client';

const token = process.env.ZOHOCLIQ_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOCLIQ_API_DOMAIN;
const region = apiDomain ? zohocliqRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	test('reports why the Zoho Cliq live test was skipped', () => {
		console.warn(
			'Skipping the Zoho Cliq live test. Set ZOHOCLIQ_ACCESS_TOKEN and, outside the US, ZOHOCLIQ_API_DOMAIN.',
		);
	});
}
const live = token && region ? test : test.skip;
live('lists chats with a Zoho Cliq token', async () => {
	await expect(
		makeZohoCliqRequest(
			{ key: token ?? '', options: { region } },
			{ method: 'GET', path: '/api/v3/chats', query: { limit: 1 } },
		),
	).resolves.toEqual(expect.any(Object));
});
