import { createCorsair } from 'corsair/core';
import { sitespeakai } from './index';

const key = process.env.SITESPEAKAI_API_KEY;
const describeIfKey =
	process.env.LIVE_TEST === '1' && key ? describe : describe.skip;

if (process.env.LIVE_TEST !== '1' || !key) {
	console.warn(
		'Skipping SiteSpeakAI live API tests. Set LIVE_TEST=1 and SITESPEAKAI_API_KEY.',
	);
}

describeIfKey('SiteSpeakAI read-only API tests', () => {
	const client = createCorsair({ plugins: [sitespeakai({ key })] }).sitespeakai;

	it('reads the authenticated account and chatbot list', async () => {
		const user = await client.api.user.get({});
		expect(typeof user.user.id).toBe('string');
		expect(typeof user.user.email).toBe('string');
		const chatbots = await client.api.user.listChatbots({});
		expect(Array.isArray(chatbots)).toBe(true);
	});
});
