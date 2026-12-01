import { agencySchemas } from './endpoints/schemas/agency';
import { ChatbotSchema } from './endpoints/schemas/common';
import { coreSchemas } from './endpoints/schemas/core';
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

	it('rejects insecure webhook URLs and unknown webhook events', () => {
		expect(
			agencySchemas.createWebhook.input.safeParse({
				url: 'http://example.com/hook',
			}).success,
		).toBe(false);
		expect(
			agencySchemas.createWebhook.input.safeParse({
				url: 'https://example.com/hook',
				events: ['unknown.event'],
			}).success,
		).toBe(false);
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
});
