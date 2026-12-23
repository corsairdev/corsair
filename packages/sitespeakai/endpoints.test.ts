import { createCorsair, logEventFromContext } from 'corsair/core';
import { Endpoints } from './endpoints';
import { siteSpeakAIEndpointSchemas, sitespeakai } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const ctx = { key: 'sitespeak-test-key' };
let fetchMock: jest.SpyInstance;
const client = {
	id: 'client-1',
	name: 'Acme',
	external_reference: null,
	status: 'active',
	pause_mode: null,
	paused_at: null,
	byok_enabled: false,
	enabled_integrations: null,
	enabled_features: null,
	limits: {
		chatbots: null,
		sources: null,
		messages: null,
		response_tokens: null,
	},
	usage: { chatbots: 0, sources: 0, messages: 0 },
	messages_remaining: null,
	topup_credits_remaining: 0,
	credits_exhausted_at: null,
	credits_reset_at: null,
	created_at: '2026-01-01T00:00:00Z',
};
const chatbot = {
	id: 'bot-1',
	name: 'Helper',
	enabled: true,
	accent_color: null,
	messages_remaining: 1,
	created_at: '2026-01-01T00:00:00Z',
	team_id: 'team-1',
	type: 'assistant',
	header_icon: null,
	launcher_icon: null,
	open_count: 0,
	unread_count: 0,
};
const webhook = {
	id: 'hook-1',
	team_id: 'team-1',
	url: 'https://example.com/hook',
	events: null,
	active: true,
	created_at: '2026-01-01T00:00:00Z',
	updated_at: '2026-01-01T00:00:00Z',
};
const user = {
	id: 'user-1',
	name: 'Test',
	email: 'test@example.com',
	social_id: null,
	social_type: null,
	current_team_id: null,
	profile_photo_path: null,
	created_at: '2026-01-01T00:00:00Z',
	updated_at: '2026-01-01T00:00:00Z',
	avatar: '',
	profile_photo_url: '',
};
const outputFor = (name: keyof typeof Endpoints): unknown => {
	if (
		[
			'getClient',
			'createClient',
			'updateClient',
			'addTopupCredits',
			'pauseClient',
			'resumeClient',
			'suspendClient',
		].includes(name)
	)
		return { client };
	if (name === 'listClients') return { clients: [] };
	if (name === 'listClientChatbots') return { chatbots: [] };
	if (name === 'createClientChatbot') return { chatbot };
	if (name === 'listWebhooks') return { webhooks: [], events: [] };
	if (name === 'createWebhook' || name === 'updateWebhook')
		return name === 'createWebhook'
			? { webhook, secret: 'whsec_test' }
			: { webhook };
	if (name === 'testWebhook') return { delivery_id: 'delivery-1' };
	if (name === 'listWebhookDeliveries')
		return { current_page: 1, data: [], per_page: 25, total: 0 };
	if (name === 'getChatbot')
		return {
			id: 'bot-1',
			user_id: 'user-1',
			name: 'Helper',
			description: null,
			welcome_message: 'Hi',
			placeholder: 'Ask',
			accent_color: '#000000',
			launcher_icon: null,
			launcher_text: null,
			header_icon: null,
			share_icon: null,
			font_size: 'small',
			header_size: 'small',
			height: 720,
			sources_label: 'Sources',
			enable_sources: 1,
			hide_powered_by: 0,
			enable_hide_chatbot: 0,
			position: 'bottom-right',
			domain: null,
			domain_id: '',
			domain_verified: 0,
			goals_prompt: '',
			system_prompt: '',
			user_prompt: null,
			default_answer: '',
			default_language: 'auto',
			history_count: 1,
			gpt_model: 'ChatGPT',
			temperature: 0,
			topK: 3,
			enable_escalations: 1,
			enable_escalations_notification: 0,
			escalations_email: '',
			escalate_message_threshold: 1,
			enable_chatgpt_fallback: 0,
			fallback_excluded_topics: null,
			created_at: '2026-01-01T00:00:00Z',
			updated_at: '2026-01-01T00:00:00Z',
			deleted_at: null,
		};
	if (name === 'getAnalytics')
		return {
			fromDate: '2026-01-01',
			toDate: '2026-01-02',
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
			insights: null,
		};
	if (
		[
			'getConversations',
			'getEcho',
			'getLeads',
			'getPrompts',
			'getSources',
			'getChatbots',
		].includes(name)
	)
		return [];
	if (name === 'createEcho')
		return {
			message: 'Created',
			finetune: {
				question: 'Q?',
				suggested_answer: 'A.',
				vector_id: 'vec-1',
				chatbot_id: 'bot-1',
				id: 'ft-1',
				updated_at: '2026-01-01T00:00:00Z',
				created_at: '2026-01-01T00:00:00Z',
			},
		};
	if (name === 'queryChatbot') return { text: 'answer', urls: [] };
	if (name === 'getUser') return { user };
	return {};
};
const success = (name: keyof typeof Endpoints) =>
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(outputFor(name)), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
const q = (url: string) =>
	Object.fromEntries(new URL(url).searchParams.entries());
const last = () => {
	const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	return {
		url,
		method: init.method,
		headers: new Headers(init.headers),
		body: init.body ? JSON.parse(String(init.body)) : undefined,
	};
};

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(() => {
		throw new Error('unmocked fetch');
	});
});
afterEach(() => fetchMock.mockRestore());

const cases: Array<{
	name: keyof typeof Endpoints;
	path: string;
	method: string;
	input: Record<string, unknown>;
	expectedQuery: Record<string, string>;
	expectedPayload: unknown;
	idempotencyKey?: string;
}> = [
	{
		name: 'listClients',
		path: '/agency/clients',
		method: 'GET',
		input: { external_reference: 'acct-1' },
		expectedQuery: { external_reference: 'acct-1' },
		expectedPayload: undefined,
	},
	{
		name: 'getClient',
		path: '/agency/clients/client-1',
		method: 'GET',
		input: { client_id: 'client-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'createClient',
		path: '/agency/clients',
		method: 'POST',
		input: { name: 'Acme', idempotency_key: 'client-create-1' },
		expectedQuery: {},
		expectedPayload: { name: 'Acme' },
		idempotencyKey: 'client-create-1',
	},
	{
		name: 'updateClient',
		path: '/agency/clients/client-1',
		method: 'PATCH',
		input: {
			client_id: 'client-1',
			message_limit: 500,
			idempotency_key: 'client-update-1',
		},
		expectedQuery: {},
		expectedPayload: { message_limit: 500 },
		idempotencyKey: 'client-update-1',
	},
	{
		name: 'addTopupCredits',
		path: '/agency/clients/client-1/topups',
		method: 'POST',
		input: { client_id: 'client-1', amount: 20, idempotency_key: 'topup-1' },
		expectedQuery: {},
		expectedPayload: { amount: 20 },
		idempotencyKey: 'topup-1',
	},
	{
		name: 'listClientChatbots',
		path: '/agency/clients/client-1/chatbots',
		method: 'GET',
		input: { client_id: 'client-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'createClientChatbot',
		path: '/agency/clients/client-1/chatbots',
		method: 'POST',
		input: { client_id: 'client-1', name: 'Helper', idempotency_key: 'bot-1' },
		expectedQuery: {},
		expectedPayload: { name: 'Helper' },
		idempotencyKey: 'bot-1',
	},
	{
		name: 'pauseClient',
		path: '/agency/clients/client-1/pause',
		method: 'POST',
		input: { client_id: 'client-1', mode: 'hard', idempotency_key: 'pause-1' },
		expectedQuery: {},
		expectedPayload: { mode: 'hard' },
		idempotencyKey: 'pause-1',
	},
	{
		name: 'resumeClient',
		path: '/agency/clients/client-1/resume',
		method: 'POST',
		input: { client_id: 'client-1', idempotency_key: 'resume-1' },
		expectedQuery: {},
		expectedPayload: undefined,
		idempotencyKey: 'resume-1',
	},
	{
		name: 'suspendClient',
		path: '/agency/clients/client-1/suspend',
		method: 'POST',
		input: { client_id: 'client-1', idempotency_key: 'suspend-1' },
		expectedQuery: {},
		expectedPayload: undefined,
		idempotencyKey: 'suspend-1',
	},
	{
		name: 'listWebhooks',
		path: '/agency/webhooks',
		method: 'GET',
		input: {},
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'createWebhook',
		path: '/agency/webhooks',
		method: 'POST',
		input: { url: 'https://example.com/hook', events: ['lead.captured'] },
		expectedQuery: {},
		expectedPayload: {
			url: 'https://example.com/hook',
			events: ['lead.captured'],
		},
	},
	{
		name: 'updateWebhook',
		path: '/agency/webhooks/hook-1',
		method: 'PATCH',
		input: {
			webhook_id: 'hook-1',
			active: false,
			idempotency_key: 'hook-update-1',
		},
		expectedQuery: {},
		expectedPayload: { active: false },
		idempotencyKey: 'hook-update-1',
	},
	{
		name: 'deleteWebhook',
		path: '/agency/webhooks/hook-1',
		method: 'DELETE',
		input: { webhook_id: 'hook-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'testWebhook',
		path: '/agency/webhooks/hook-1/test',
		method: 'POST',
		input: { webhook_id: 'hook-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'listWebhookDeliveries',
		path: '/agency/webhooks/hook-1/deliveries',
		method: 'GET',
		input: { webhook_id: 'hook-1', page: 2, per_page: 10 },
		expectedQuery: { page: '2', per_page: '10' },
		expectedPayload: undefined,
	},
	{
		name: 'getChatbot',
		path: '/bot-1',
		method: 'GET',
		input: { chatbot_id: 'bot-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'getAnalytics',
		path: '/bot-1/analytics',
		method: 'GET',
		input: { chatbot_id: 'bot-1', from: '2026-06-01', to: '2026-06-30' },
		expectedQuery: { from: '2026-06-01', to: '2026-06-30' },
		expectedPayload: undefined,
	},
	{
		name: 'getConversations',
		path: '/bot-1/conversations',
		method: 'GET',
		input: {
			chatbot_id: 'bot-1',
			limit: 5,
			order: 'desc',
			include_sources: true,
			include_deleted: false,
			conversation_id: 'visitor-1',
		},
		expectedQuery: {
			conversation_id: 'visitor-1',
			include_deleted: 'false',
			include_sources: 'true',
			limit: '5',
			order: 'desc',
		},
		expectedPayload: undefined,
	},
	{
		name: 'getEcho',
		path: '/bot-1/finetunes',
		method: 'GET',
		input: { chatbot_id: 'bot-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'createEcho',
		path: '/bot-1/finetunes',
		method: 'POST',
		input: { chatbot_id: 'bot-1', question: 'Q?', suggested_answer: 'A.' },
		expectedQuery: {},
		expectedPayload: { question: 'Q?', suggested_answer: 'A.' },
	},
	{
		name: 'deleteEcho',
		path: '/bot-1/finetunes/ft-1',
		method: 'DELETE',
		input: { chatbot_id: 'bot-1', finetune_id: 'ft-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'getLeads',
		path: '/bot-1/leads',
		method: 'GET',
		input: { chatbot_id: 'bot-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'getPrompts',
		path: '/bot-1/prompts',
		method: 'GET',
		input: { chatbot_id: 'bot-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'queryChatbot',
		path: '/bot-1/query',
		method: 'POST',
		input: {
			chatbot_id: 'bot-1',
			prompt: 'What is this?',
			conversation_id: 'conv-1',
			format: 'markdown',
		},
		expectedQuery: {},
		expectedPayload: {
			prompt: 'What is this?',
			conversation_id: 'conv-1',
			format: 'markdown',
		},
	},
	{
		name: 'getSources',
		path: '/bot-1/sources',
		method: 'GET',
		input: { chatbot_id: 'bot-1' },
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'getUser',
		path: '/me',
		method: 'GET',
		input: {},
		expectedQuery: {},
		expectedPayload: undefined,
	},
	{
		name: 'getChatbots',
		path: '/me/chatbots',
		method: 'GET',
		input: {},
		expectedQuery: {},
		expectedPayload: undefined,
	},
];

describe('all SiteSpeakAI public endpoint contracts', () => {
	it('has one test case and schema for every implemented operation', () => {
		expect(cases).toHaveLength(28);
		expect(Object.keys(siteSpeakAIEndpointSchemas)).toHaveLength(28);
		expect(new Set(cases.map(({ name }) => name)).size).toBe(cases.length);
	});

	it.each(cases)(
		'$name sends exact method, URL, auth, query and payload',
		async ({
			name,
			path,
			method,
			input,
			expectedQuery,
			expectedPayload,
			idempotencyKey,
		}) => {
			success(name);
			await (
				Endpoints[name] as (context: unknown, args: unknown) => Promise<unknown>
			)(ctx, input);
			const request = last();
			expect(request.url).toBe(
				`https://api.sitespeak.ai/v1${path}${new URL(request.url).search}`,
			);
			expect(request.method).toBe(method);
			expect(request.headers.get('authorization')).toBe(
				'Bearer sitespeak-test-key',
			);
			expect(q(request.url)).toEqual(expectedQuery);
			expect(request.body).toEqual(expectedPayload);
			expect(request.headers.get('idempotency-key')).toBe(
				idempotencyKey ?? null,
			);
			expect(logEventFromContext).toHaveBeenCalled();
		},
	);

	it('rejects invalid pagination and insecure webhook URLs before fetch', async () => {
		fetchMock = jest.spyOn(globalThis, 'fetch');
		const api = createCorsair({
			plugins: [sitespeakai({ key: 'sitespeak-test-key' })],
		}).sitespeakai;
		await expect(
			api.api.agency.webhooks.listDeliveries({
				webhook_id: 'hook-1',
				per_page: 101,
			}),
		).rejects.toThrow();
		await expect(
			api.api.agency.webhooks.create({
				url: 'http://example.com/hook',
				events: ['lead.captured'],
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('logs operation metadata without customer input values', async () => {
		success('createClient');
		await Endpoints.createClient(
			ctx as never,
			{
				name: 'Acme',
				invite_email: 'customer@example.com',
				idempotency_key: 'client-private-test',
			} as never,
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'sitespeakai.agency.createClient',
			{ operation: 'createClient' },
			'completed',
		);
	});
});
