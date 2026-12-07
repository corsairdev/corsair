import { createCorsair } from 'corsair/core';
import { sitespeakai } from './index';

// Live tests against api.sitespeak.ai. API tokens need the Pro plan or above,
// and the agency.* operations need an agency plan, so they are not run here.
// query.ask is skipped unless SITESPEAKAI_ALLOW_QUERY=1: it spends a message
// credit.
const key = process.env.SITESPEAKAI_API_KEY;
const live = process.env.LIVE_TEST === '1' && !!key;
const describeIfKey = live ? describe : describe.skip;

if (!live) {
	console.warn(
		'Skipping SiteSpeakAI live API tests. Set LIVE_TEST=1 and SITESPEAKAI_API_KEY.',
	);
}

describeIfKey('SiteSpeakAI live API', () => {
	const client = createCorsair({ plugins: [sitespeakai({ key })] }).sitespeakai;
	let chatbotId = process.env.SITESPEAKAI_CHATBOT_ID ?? '';

	it('reads the authenticated account and chatbot list', async () => {
		const user = await client.api.user.get({});
		expect(typeof user.user.id).toBe('string');
		const chatbots = await client.api.user.listChatbots({});
		expect(Array.isArray(chatbots)).toBe(true);
		if (!chatbotId) chatbotId = chatbots[0]?.id ?? '';
		expect(chatbotId).not.toBe('');
	});

	it('reads chatbot settings, analytics, conversations, leads, prompts and sources', async () => {
		const settings = await client.api.chatbot.get({ chatbot_id: chatbotId });
		expect(settings.id).toBe(chatbotId);
		const analytics = await client.api.analytics.get({ chatbot_id: chatbotId });
		expect(analytics).toBeDefined();
		const conversations = await client.api.conversations.list({
			chatbot_id: chatbotId,
			limit: 5,
			order: 'desc',
		});
		expect(Array.isArray(conversations)).toBe(true);
		expect(
			Array.isArray(await client.api.leads.list({ chatbot_id: chatbotId })),
		).toBe(true);
		expect(
			Array.isArray(await client.api.prompts.list({ chatbot_id: chatbotId })),
		).toBe(true);
		expect(
			Array.isArray(await client.api.sources.list({ chatbot_id: chatbotId })),
		).toBe(true);
	});

	it('creates, lists and deletes an updated answer', async () => {
		const question = `corsair-plugin-test ${Date.now()}`;
		const created = await client.api.updatedAnswers.create({
			chatbot_id: chatbotId,
			question,
			suggested_answer: 'Created by the Corsair plugin live test.',
		});
		const id = created.finetune?.id;
		expect(typeof id).toBe('string');
		try {
			const list = await client.api.updatedAnswers.list({
				chatbot_id: chatbotId,
			});
			expect(list.some((answer) => answer.id === id)).toBe(true);
		} finally {
			await client.api.updatedAnswers.delete({
				chatbot_id: chatbotId,
				finetune_id: id as string,
			});
		}
		const after = await client.api.updatedAnswers.list({
			chatbot_id: chatbotId,
		});
		expect(after.some((answer) => answer.id === id)).toBe(false);
	});

	(process.env.SITESPEAKAI_ALLOW_QUERY === '1' ? it : it.skip)(
		'asks the chatbot a question (spends one message credit)',
		async () => {
			const answer = await client.api.query.ask({
				chatbot_id: chatbotId,
				prompt: 'What is this website about?',
			});
			expect(typeof answer.text).toBe('string');
		},
	);
});
