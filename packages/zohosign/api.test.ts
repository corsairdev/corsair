import { zohosignRegionFromApiDomain } from './auth';
import { makeZohoSignRequest } from './client';

const token = process.env.ZOHOSIGN_ACCESS_TOKEN;
const apiDomain = process.env.ZOHOSIGN_API_DOMAIN;
const region = apiDomain ? zohosignRegionFromApiDomain(apiDomain) : 'us';
if (!token || !region) {
	console.warn(
		'Skipping the Zoho Sign live test. Set ZOHOSIGN_ACCESS_TOKEN and, outside the US, ZOHOSIGN_API_DOMAIN.',
	);
}
const live = token && region ? test : test.skip;

live('lists signature requests with a Zoho Sign OAuth token', async () => {
	const response = await makeZohoSignRequest(
		{ key: token ?? '', options: { region } },
		{ method: 'GET', path: '/api/v1/requests' },
	);
	expect(response).toEqual(
		expect.objectContaining({ code: 0, requests: expect.any(Array) }),
	);
});
