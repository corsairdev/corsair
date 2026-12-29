import { agencySchemas } from './endpoints/schemas/agency';
import { ChatbotSchema } from './endpoints/schemas/common';
import { coreSchemas } from './endpoints/schemas/core';
import { sitespeakai } from './index';
import { SiteSpeakAISchema } from './schema';

describe('SiteSpeakAI schema and contract edge cases', () => {
	it('declares a semantic version and entity map', () => {
		expect(SiteSpeakAISchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(SiteSpeakAISchema.entities).toBeDefined();
	});

	it('accepts empty list responses and documented nullable lead fields', () => {
		expect(coreSchemas.getLeads.output.parse([])).toEqual([]);
		expect(
			coreSchemas.getLeads.output.parse([
				{
					id: 'lead-1',
					chatbot_id: 'bot-1',
					visitor_id: 'visitor-1',
					name: null,
					email: null,
					phone: null,
					status: 'read',
					last_entry_at: '2026-06-01 00:00:00',
					created_at: '2026-06-01 00:00:00',
					updated_at: '2026-06-01 00:00:00',
				},
			]),
		).toHaveLength(1);
	});

	it('accepts a null analytics lead count and null unanswered insights', () => {
		const result = coreSchemas.getAnalytics.output.safeParse({
			fromDate: '2026-06-01',
			toDate: '2026-06-30',
			totalConversations: 0,
			averageConversationsPerDay: 0,
			answeredQuestionsPercentage: 0,
			negativeSentimentPercentage: 0,
			messagesPerConversation: 0,
			positiveFeedback: 0,
			negativeFeedback: 0,
			uniqueLinkClicks: 0,
			leads: null,
			previousPeriodConversations: 0,
			previousPeriodAnsweredQuestionsPercentage: 0,
			previousPeriodNegativeSentimentPercentage: 0,
			previousPeriodMessagesPerConversation: 0,
			previousPeriodPositiveFeedback: 0,
			previousPeriodNegativeFeedback: 0,
			conversationsPerDay: {},
			popular: {
				popularLinks: [],
				popularCategories: [],
				popularEvents: [],
				topCountries: [],
			},
			insights: {
				period_type: 'weekly',
				answered_questions: null,
				unanswered_questions: null,
			},
		});
		expect(result.success).toBe(true);
	});

	it('validates webhook delivery pagination bounds', () => {
		expect(
			agencySchemas.listWebhookDeliveries.input.safeParse({
				webhook_id: 'wh-1',
				page: 2,
				per_page: 100,
			}).success,
		).toBe(true);
		expect(
			agencySchemas.listWebhookDeliveries.input.safeParse({
				webhook_id: 'wh-1',
				per_page: 101,
			}).success,
		).toBe(false);
	});

	it('rejects insecure webhook URLs and keeps the event list open', () => {
		expect(
			agencySchemas.createWebhook.input.safeParse({
				url: 'http://example.com/hook',
			}).success,
		).toBe(false);
		// SiteSpeak adds event types over time (client.credits_exhausted came
		// after the first two), so any event name is accepted.
		expect(
			agencySchemas.createWebhook.input.safeParse({
				url: 'https://example.com/hook',
				events: ['client.credits_exhausted', 'some.future_event'],
			}).success,
		).toBe(true);
		expect(
			agencySchemas.createWebhook.input.safeParse({
				url: 'https://example.com/hook',
				events: [''],
			}).success,
		).toBe(false);
		expect(
			agencySchemas.listWebhooks.output.parse({
				webhooks: [],
				events: [
					'lead.captured',
					'escalation.created',
					'client.credits_exhausted',
				],
			}).events,
		).toHaveLength(3);
	});

	it('keeps unknown response fields and accepts missing optional ones', () => {
		const parsed = coreSchemas.getLeads.output.parse([
			{ id: 'lead-1', new_field: 'kept' },
		]);
		expect(parsed[0]).toEqual({ id: 'lead-1', new_field: 'kept' });
		expect(
			coreSchemas.queryChatbot.output.parse({
				text: 'answer',
				urls: ['/relative/page'],
			}).urls,
		).toEqual(['/relative/page']);
	});

	it('preserves documented chatbot updated_at', () => {
		expect(
			ChatbotSchema.parse({
				id: 'bot-1',
				name: 'Helper',
				updated_at: '2026-06-01T00:00:00Z',
			}),
		).toMatchObject({
			updated_at: '2026-06-01T00:00:00Z',
		});
	});

	it('uses the documented chatbot query contract', () => {
		expect(
			coreSchemas.queryChatbot.input.safeParse({
				chatbot_id: 'bot-1',
				prompt: 'question',
				format: 'markdown',
			}).success,
		).toBe(true);
		expect(
			coreSchemas.queryChatbot.input.safeParse({
				chatbot_id: 'bot-1',
				query: 'question',
			}).success,
		).toBe(false);
		expect(
			coreSchemas.queryChatbot.output.parse({ text: 'answer', urls: [] }),
		).toEqual({ text: 'answer', urls: [] });
	});

	it('marks credit purchases and paid chatbot answers destructive', () => {
		const meta = sitespeakai().endpointMeta as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta['agency.clients.addTopupCredits']?.riskLevel).toBe(
			'destructive',
		);
		expect(meta['agency.webhooks.delete']?.riskLevel).toBe('destructive');
		expect(meta['updatedAnswers.delete']?.riskLevel).toBe('destructive');
		expect(meta['query.ask']?.riskLevel).toBe('destructive');
		expect(meta['user.get']?.riskLevel).toBe('read');
	});

	it('accepts the live chatbot.get shape (boolean flags, null prompts, extra fields)', () => {
		// Seen on api.sitespeak.ai 12-02: the docs show 0/1 flags and string
		// prompts, the live API sends booleans and nulls plus many more fields.
		const parsed = coreSchemas.getChatbot.output.parse({
			id: '67763062-896a-437c-a10c-cf90ae5aaa48',
			name: 'Corsair Test Agent',
			domain_verified: false,
			enable_sources: true,
			goals_prompt: null,
			system_prompt: null,
			escalations_email: null,
			allowed_models: ['gpt-4.1-mini'],
		});
		expect(parsed.domain_verified).toBe(false);
		expect(parsed.system_prompt).toBeNull();
		expect(parsed.allowed_models).toEqual(['gpt-4.1-mini']);
	});

	it('keeps the undocumented conversation fields the live API sends', () => {
		const [entry] = coreSchemas.getConversations.output.parse([
			{
				id: 'c-1',
				speaker: 'bot',
				entry: 'answer',
				sources: [],
				model: 'gpt-4.1-mini',
				credit_cost: 1,
				input_tokens: 812,
				output_tokens: 64,
				channel: 'api',
			},
		]);
		expect(entry).toMatchObject({ credit_cost: 1, model: 'gpt-4.1-mini' });
	});
});
