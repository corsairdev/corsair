import { send } from './client';
import type { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import {
	smallestaiEndpointInputSchemas as inputs,
	smallestaiEndpointOutputSchemas as outputs,
} from './index';

const options = JSON.stringify({ key: 'sk_fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: String(url).replace('https://api.smallest.ai/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({ status: true, data: {} });
	});
});
afterEach(() => jest.restoreAllMocks());

const agentId = '69fc7dd072a0c1d28d948ace';
const branchId = '69fc7dd072a0c1d28d948ad1';
const toolId = 'tool_abcdefghijklmnopqrstuvwx';
const file = {
	base64: Buffer.from('RIFF').toString('base64'),
	filename: 'a.wav',
	contentType: 'audio/wav',
};
const call = {
	agentId,
	phoneNumber: '+14155550101',
	fromNumber: '+14155550100',
};

test.each([
	[
		401,
		{ status: false, errors: ['Invalid API key, private'] },
		'the API key was not accepted',
	],
	[
		401,
		{
			status: false,
			errors: ['private'],
			error_type: 'creator-left',
			message: 'private',
		},
		'Make a new key',
	],
	[
		403,
		{ status: false, errors: ['private'], error_type: 'scope-denied' },
		'the API key is restricted',
	],
	[
		403,
		{ status: false, errors: ['private'], error_type: 'permission-denied' },
		'An Owner or Admin may',
	],
	[
		403,
		{ status: false, errors: ['+14155550101 is on the Do Not Call list'] },
		'do-not-call list',
	],
	[
		400,
		{
			status: false,
			errors: ['+14155550100 is not one of your outbound numbers'],
		},
		'numbers.list shows it',
	],
	[404, { status: false, errors: ['private not found'] }, 'no such record'],
	[
		400,
		{
			status: false,
			errors: [{ path: ['variables', 'a'], message: 'private' }],
		},
		'Check variables.a.',
	],
	[400, 'private words', 'the request was not accepted'],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(send(options, 'calls.start', call));
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toMatch(/private|\+1415|sk_fixture/);
	// Nobody is phoned twice.
	expect(calls).toHaveLength(1);
});

test('takes no refusal inside a 200 for a result', async () => {
	replies = [
		json({ status: false, errors: ['private is on the Do Not Call list'] }),
	];
	const error = await failure(send(options, 'calls.start', call));
	expect(error.message).toContain('do-not-call list');
	expect(error.message).not.toContain('private');
});

test('phones nobody a second time after a server error', async () => {
	replies = [json({ status: false, errors: ['private'] }, 500)];
	const error = await failure(send(options, 'calls.start', call));
	expect(error.message).toContain('Check the outcome before retrying.');
	expect(calls).toHaveLength(1);
});

const hidden = '[hidden]';
const tool = {
	toolId,
	definition: {
		type: 'api_call',
		name: 'find_order',
		description: 'Finds an order',
		url: 'https://sam:private@api.example.org/orders?key=private',
		method: 'GET',
		headers: { 'X-Key': 'private' },
		queryParams: [{ key: 'lang', value: 'private' }],
		requestBody: '{"k":"private"}',
		auth: { type: 'bearer', token: 'ORDERS_TOKEN' },
	},
};

test('shows a tool with the names of its values only', async () => {
	replies = [json({ status: true, data: [tool] })];
	const shown = await send(options, 'tools.list', {});
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown).toMatchObject({
		data: [
			{
				toolId,
				definition: {
					url: 'https://api.example.org/[hidden]',
					headers: { 'X-Key': hidden },
					queryParams: [{ key: 'lang', value: hidden }],
					requestBody: hidden,
					auth: { type: 'bearer', token: 'ORDERS_TOKEN' },
				},
			},
		],
	});
});

test('hides signing secrets and the values an agent sends before a call', async () => {
	replies = [
		json({
			status: true,
			data: [
				{
					_id: 'a',
					url: 'https://sam:private@hooks.example.org/a?key=private',
					subscriptions: [],
					decryptedSecretKey: 'whsec_private',
				},
			],
		}),
		json({
			status: true,
			data: {
				_id: agentId,
				preCallAPI: {
					url: 'https://api.example.org/?k=private',
					method: 'POST',
					headers: { a: 'private' },
					body: { b: 'private' },
					queryParams: { c: 'private' },
				},
			},
		}),
		json({
			status: true,
			data: {
				diffs: [
					{
						section: 'preCallAPI',
						changes: [
							{ path: 'headers.a', oldValue: 'private', newValue: 'private' },
							{ path: 'timeout', oldValue: 'private', newValue: 'private' },
						],
					},
					{
						section: 'workflow',
						changes: [
							{ path: 'firstMessage', oldValue: 'Hi', newValue: 'Hello' },
							{
								path: 'body.api_key',
								oldValue: 'private',
								newValue: 'private',
							},
						],
					},
				],
			},
		}),
	];
	const shown = [
		await send(options, 'webhooks.list', {}),
		await send(options, 'agents.get', { agentId }),
		await send(options, 'branches.compare', {
			agentId,
			a: branchId,
			b: branchId,
		}),
	];
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown[1]).toMatchObject({
		data: { preCallAPI: { body: { b: hidden } } },
	});
	expect(shown[2]).toMatchObject({
		data: {
			diffs: [{}, { changes: [{ oldValue: 'Hi', newValue: 'Hello' }, {}] }],
		},
	});
});

test('hides an address also when the fields beside it are left out', async () => {
	const url = 'https://sam:private@hooks.example.org/private?key=private';
	replies = [
		json({ status: true, data: { _id: 'a', url } }),
		json({
			status: true,
			data: [{ toolId, definition: { url, requestBody: { a: 'private' } } }],
		}),
		json({
			status: true,
			data: {
				preCallAPI: { url, body: { a: 'private' } },
				_resolvedConfig: { preCallAPI: { url } },
			},
		}),
	];
	const shown = [
		await send(options, 'webhooks.list', {}),
		await send(options, 'tools.list', {}),
		await send(options, 'agents.get', { agentId }),
	];
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown[0]).toMatchObject({
		data: { url: 'https://hooks.example.org/[hidden]' },
	});
});

test('gives back what the caller saved about a call as it is', async () => {
	const variables = { headers: 'invoice', url: 'https://example.org/?a=1' };
	replies = [json({ status: true, data: { variables } })];
	expect(await send(options, 'calls.get', { callId: 'CALL-1' })).toEqual({
		status: true,
		data: { variables },
	});
});

test.each([
	[
		'https://hooks.slack.com/services/T0/B0/private',
		'https://hooks.slack.com/[hidden]',
	],
	['https://sam:private@example.org', 'https://example.org'],
	['example.org/private', hidden],
])('shows only the server of %s', async (url, shown) => {
	replies = [
		json({ status: true, data: [{ url, subscriptions: [] }] }),
		json({
			status: true,
			data: [{ toolId, definition: { url, method: 'GET' } }],
		}),
		json({
			status: true,
			data: {
				preCallAPI: { url, method: 'GET' },
				_resolvedConfig: { tools: [{ url, method: 'GET' }] },
			},
		}),
	];
	expect(await send(options, 'webhooks.list', {})).toMatchObject({
		data: [{ url: shown }],
	});
	expect(await send(options, 'tools.list', {})).toMatchObject({
		data: [{ definition: { url: shown } }],
	});
	expect(await send(options, 'agents.get', { agentId })).toMatchObject({
		data: {
			preCallAPI: { url: shown },
			_resolvedConfig: { tools: [{ url: shown }] },
		},
	});
});

test.each<[string, Id, object]>([
	[
		'an address as a read shows it',
		'tools.update',
		{ toolId, url: 'https://x.example.org/[hidden]' },
	],
	[
		'the same mark, encoded',
		'tools.update',
		{ toolId, url: 'https://x.example.org/%5Bhidden%5D' },
	],
	[
		'stars in an address',
		'tools.update',
		{ toolId, url: 'https://x.example.org/a?key=***' },
	],
	[
		'a hidden address value',
		'tools.update',
		{ toolId, queryParams: [{ key: 'a', value: hidden }] },
	],
	[
		'stars in an address value',
		'tools.create',
		{ ...tool.definition, queryParams: [{ key: 'a', value: '****' }] },
	],
	[
		'a hidden body',
		'tools.create',
		{ ...tool.definition, requestBody: '{"a":"[hidden]"}' },
	],
	[
		'a hidden part of a prompt',
		'drafts.save',
		{ agentId, branchId, prompt: 'Say [hidden]' },
	],
])('saves nothing that holds %s', async (_name, id, input) => {
	expect((await failure(send(options, id, { ...input }))).message).toContain(
		'Nothing was sent',
	);
	expect(calls).toEqual([]);
});

test('lets a prompt have stars', async () => {
	await send(options, 'drafts.save', {
		agentId,
		branchId,
		prompt: '*** Rules ***',
	});
	expect(calls[0]?.body).toEqual({
		singlePromptConfig: { prompt: '*** Rules ***' },
	});
});

test('sends the sign-in of a tool to no other server', async () => {
	const url = 'https://other.example.org/orders';
	const list = (definition: object) =>
		json({ status: true, data: [{ toolId, definition }] });
	const open = {
		type: 'api_call',
		url: 'https://api.example.org/a',
		method: 'GET',
	};
	for (const held of [
		{ headers: { 'X-Key': 'a' } },
		{ headersArray: [{ key: 'a', value: 'b' }] },
		{ queryParams: [{ key: 'a', value: 'b' }] },
		{ auth: { type: 'bearer', token: 'KEY' } },
	]) {
		replies = [list({ ...open, ...held })];
		expect(
			(await failure(send(options, 'tools.update', { toolId, url }))).message,
		).toContain('another server');
	}
	replies = [
		list({
			...open,
			requestBody: '{"api_key":"S"}',
			queryParams: [{ key: 'a', value: 'b' }],
		}),
	];
	const error = await failure(send(options, 'tools.update', { toolId, url }));
	expect(error.message).toContain('Give queryParams and requestBody again');
	expect(error.message).not.toContain('api_key');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	calls = [];
	const auth = { type: 'bearer', token: 'OTHER' };
	replies = [
		list({ ...open, auth: { type: 'bearer', token: 'KEY' } }),
		json({ status: true }),
		list({ ...open, headers: { a: 'b' } }),
		json({ status: true }),
	];
	await send(options, 'tools.update', { toolId, url, auth });
	await send(options, 'tools.update', {
		toolId,
		url: 'https://api.example.org/b',
	});
	replies = [
		list({
			...open,
			requestBody: '{"api_key":"S"}',
			queryParams: [{ key: 'a', value: 'b' }],
		}),
		json({ status: true }),
	];
	await send(options, 'tools.update', {
		toolId,
		url,
		requestBody: '',
		queryParams: [],
	});
	expect(calls[5]?.body).toEqual({
		definition: { ...open, url, requestBody: '', queryParams: [] },
	});
	expect(calls[1]?.body).toEqual({ definition: { ...open, url, auth } });
	expect(calls[3]?.body).toEqual({
		definition: {
			...open,
			headers: { a: 'b' },
			url: 'https://api.example.org/b',
		},
	});
});

test('takes an empty text and an empty list in a draft', () => {
	const draft = { agentId, branchId };
	expect(
		inputs['drafts.save'].safeParse({ ...draft, backgroundSound: '' }).success,
	).toBe(true);
	expect(
		inputs['drafts.save'].safeParse({ ...draft, prompt: 'Help', toolRefs: [] })
			.success,
	).toBe(true);
	expect(
		inputs['drafts.save'].safeParse({ ...draft, backgroundSound: 'loud' })
			.success,
	).toBe(false);
});

test('changes one field of a tool and sends the others again', async () => {
	replies = [
		json({ status: true, data: [{ toolId: 'other' }, tool] }),
		json({ status: true, data: tool }),
	];
	const reply = await send(options, 'tools.update', { toolId, enabled: false });
	expect(calls).toEqual([
		{ method: 'GET', url: 'atoms/v1/tool', body: undefined },
		{
			method: 'PATCH',
			url: `atoms/v1/tool/${toolId}`,
			body: { definition: { ...tool.definition, enabled: false } },
		},
	]);
	expect(JSON.stringify(reply)).not.toContain('private');
});

test.each([
	['is not there', [], 'no such tool'],
	['cannot be read', [{ toolId }], 'could not be read'],
	[
		'has a masked header',
		[
			{
				toolId,
				definition: { ...tool.definition, headers: { 'X-Key': '••••••1234' } },
			},
		],
		'hides values of this tool',
	],
	[
		'has a masked body',
		[
			{
				toolId,
				definition: { ...tool.definition, requestBody: '{"k":"***"}' },
			},
		],
		'hides values of this tool',
	],
	[
		'has a masked address',
		[
			{
				toolId,
				definition: {
					...tool.definition,
					url: 'https://api.example.org/?key=***',
				},
			},
		],
		'hides values of this tool',
	],
	[
		'has a masked header list',
		[
			{
				toolId,
				definition: {
					...tool.definition,
					headersArray: [{ key: 'X-Key', value: '****' }],
				},
			},
		],
		'hides values of this tool',
	],
])('leaves a tool alone that %s', async (_name, data, words) => {
	replies = [json({ status: true, data })];
	expect(
		(await failure(send(options, 'tools.update', { toolId, enabled: false })))
			.message,
	).toContain(words);
	expect(calls).toHaveLength(1);
});

test('saves a whole tool and copies one', async () => {
	const { definition } = tool;
	await send(options, 'tools.create', definition);
	await send(options, 'tools.duplicate', { toolId });
	expect(calls).toEqual([
		{ method: 'POST', url: 'atoms/v1/tool', body: { definition } },
		{
			method: 'POST',
			url: `atoms/v1/tool/${toolId}/duplicate`,
			body: undefined,
		},
	]);
});

test('copies an agent inside its own organization only', async () => {
	replies = [
		json({ status: true, data: { organizationId: 'org1' } }),
		json({ status: true, data: {} }),
		json({ status: true, data: {} }),
	];
	await send(options, 'agents.duplicate', { agentId });
	expect(calls[1]).toEqual({
		method: 'POST',
		url: `atoms/v1/agent/${agentId}/duplicate`,
		body: { targetOrganizationId: 'org1' },
	});
	expect(
		(await failure(send(options, 'agents.duplicate', { agentId }))).message,
	).toContain('nothing was copied');
	expect(calls).toHaveLength(3);
});

test('archives and restores an agent', async () => {
	await send(options, 'agents.archive', { agentId });
	await send(options, 'agents.restore', { agentId });
	expect(calls.map(({ method, url }) => `${method} ${url}`)).toEqual([
		`DELETE atoms/v1/agent/${agentId}/archive?on=true`,
		`DELETE atoms/v1/agent/${agentId}/archive?on=false`,
	]);
});

test('saves only what was given in a draft', async () => {
	const path = { agentId, branchId };
	await send(options, 'drafts.save', {
		...path,
		prompt: 'Be kind',
		toolRefs: [toolId],
	});
	await send(options, 'drafts.save', { ...path, firstMessage: 'Hi' });
	expect(calls.map(({ body }) => body)).toEqual([
		{ singlePromptConfig: { prompt: 'Be kind', toolRefs: [toolId] } },
		{ firstMessage: 'Hi' },
	]);
	expect(calls[0]).toMatchObject({
		method: 'PUT',
		url: `atoms/v1/agent/${agentId}/branches/${branchId}/draft`,
	});
});

const switching = {
	isEnabled: false,
	minWordsForDetection: 4,
	strongSignalThreshold: 0.9,
	weakSignalThreshold: 0.1,
	minConsecutiveForWeakThresholdSwitch: 3,
};
const branch = (branch: object) => json({ status: true, data: { branch } });
const saved = (_resolvedConfig?: object) =>
	json({ status: true, data: { _resolvedConfig } });
const language = { default: 'es', supported: ['es', 'en'] };

test('changes the language with the saved settings for switching', async () => {
	const path = { agentId, branchId };
	replies = [
		branch({ openDraftId: 'd1', headRevisionId: 'r1' }),
		saved({ languageSwitching: switching }),
		json({ status: true }),
	];
	await send(options, 'drafts.save', { ...path, language });
	expect(calls.map(({ url }) => url)).toEqual([
		`atoms/v1/agent/${agentId}/branches/${branchId}`,
		`atoms/v1/agent/${agentId}?draftId=d1`,
		`atoms/v1/agent/${agentId}/branches/${branchId}/draft`,
	]);
	expect(calls[2]?.body).toEqual({ language: { ...language, switching } });
	// Without a draft the newest revision counts, not the live one.
	calls = [];
	replies = [
		branch({ openDraftId: null, headRevisionId: 'r1' }),
		saved({}),
		json({ status: true }),
	];
	await send(options, 'drafts.save', {
		...path,
		language: { ...language, switching: { isEnabled: true } },
	});
	expect(calls[1]?.url).toBe(`atoms/v1/agent/${agentId}?versionId=r1`);
	expect(calls[2]?.body).toEqual({
		language: {
			...language,
			switching: {
				isEnabled: true,
				minWordsForDetection: 2,
				strongSignalThreshold: 0.7,
				weakSignalThreshold: 0.3,
				minConsecutiveForWeakThresholdSwitch: 2,
			},
		},
	});
});

test('sends the whole of a part of which something changes', async () => {
	const voiceConfig = { model: 'waves_lightning_v3_1_pro', voiceId: 'v1' };
	const now = {
		synthesizer: { voiceConfig, speed: 1, consistency: 0.4 },
		smartTurnConfig: { isEnabled: false, waitTimeInSecs: 2 },
		llmIdleTimeoutConfig: { chatTimeoutTimeInSecs: 90, maxRetries: 1 },
		postCallAnalyticsConfig: {
			dispositionMetrics: [{ identifier: 'old' }],
			summaryPrompt: 'Short',
			useReasoningModel: true,
		},
	};
	replies = [branch({ openDraftId: 'd1' }), saved(now), json({ status: true })];
	await send(options, 'drafts.save', {
		agentId,
		branchId,
		synthesizer: { speed: 1.2 },
		smartTurnConfig: { isEnabled: true },
		llmIdleTimeoutConfig: { maxRetries: 2 },
		dispositionMetrics: [],
	});
	expect(calls[2]?.body).toEqual({
		synthesizer: { voiceConfig, speed: 1.2, consistency: 0.4 },
		smartTurnConfig: { isEnabled: true, waitTimeInSecs: 2 },
		llmIdleTimeoutConfig: { chatTimeoutTimeInSecs: 90, maxRetries: 2 },
		postCallAnalyticsConfig: {
			dispositionMetrics: [],
			summaryPrompt: 'Short',
			useReasoningModel: true,
		},
	});
});

test('saves no part whose other settings it cannot read', async () => {
	const path = { agentId, branchId };
	const voice = {
		voiceConfig: {
			model: 'waves_lightning_v3_1_pro',
			voiceId: 'v1',
			gender: 'male',
		},
	};
	replies = [
		branch({}),
		branch({ openDraftId: 'd1' }),
		saved(),
		branch({ openDraftId: 'd1' }),
		saved({}),
	];
	for (const change of [{ language }, { language }, { synthesizer: voice }])
		expect(
			(await failure(send(options, 'drafts.save', { ...path, ...change })))
				.message,
		).toContain('Nothing was changed');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [branch({ openDraftId: 'd1' }), saved({}), json({ status: true })];
	await send(options, 'drafts.save', {
		...path,
		synthesizer: { ...voice, speed: 1 },
	});
	expect(calls.at(-1)?.body).toEqual({ synthesizer: { ...voice, speed: 1 } });
});

test('asks for 100 records where Smallest AI gives 5', async () => {
	await send(options, 'calls.list', {});
	await send(options, 'campaigns.list', {});
	await send(options, 'audiences.listMembers', { audienceId: agentId });
	await send(options, 'calls.list', { limit: 7 });
	expect(calls.map(({ url }) => url)).toEqual([
		'atoms/v1/conversation?limit=100',
		'atoms/v1/campaign?offset=100',
		`atoms/v1/audience/${agentId}/members?offset=100`,
		'atoms/v1/conversation?limit=7',
	]);
});

const callingHours = {
	from: '09:00',
	to: '20:00',
	timeZone: 'America/New_York',
};
describe('a campaign', () => {
	const campaign = {
		name: 'Reminders',
		audienceId: agentId,
		agentId,
		fromNumbers: ['+14155550100'],
		consentConfirmed: true,
		callingHours,
	};
	afterEach(() => jest.useRealTimers());

	test('starts only within the calling hours', async () => {
		const start = { campaignId: agentId, consentConfirmed: true, callingHours };
		// 03:00 in New York.
		jest.useFakeTimers({ now: new Date('2030-01-15T08:00:00Z') });
		expect(
			(await failure(send(options, 'campaigns.start', start))).message,
		).toContain('It would be 03:00 there');
		jest.setSystemTime(new Date('2030-01-16T01:01:00Z'));
		expect(
			(await failure(send(options, 'campaigns.start', start))).message,
		).toContain('It would be 20:01 there');
		expect(
			(
				await failure(
					send(options, 'campaigns.start', {
						...start,
						callingHours: { ...callingHours, timeZone: 'New York' },
					}),
				)
			).message,
		).toContain('not a time zone');
		expect(calls).toEqual([]);
		jest.setSystemTime(new Date('2030-01-15T14:00:00Z'));
		await send(options, 'campaigns.start', start);
		expect(calls).toEqual([
			{
				method: 'POST',
				url: `atoms/v1/campaign/${agentId}/start`,
				body: undefined,
			},
		]);
	});

	test('is planned only within the calling hours', async () => {
		expect(
			(
				await failure(
					send(options, 'campaigns.createScheduled', {
						...campaign,
						scheduledAt: '2030-01-15T10:00:00Z',
					}),
				)
			).message,
		).toContain('05:00');
		expect(calls).toEqual([]);
		await send(options, 'campaigns.createScheduled', {
			...campaign,
			scheduledAt: '2030-01-15T16:00:00Z',
		});
		const { consentConfirmed: _c, callingHours: _h, ...sent } = campaign;
		expect(calls[0]?.body).toEqual({
			...sent,
			scheduledAt: '2030-01-15T16:00:00Z',
		});
	});
});

test('phones a number to try a branch, and gives no browser token', async () => {
	await send(options, 'calls.startTest', {
		agentId,
		branchId,
		toPhone: '+14155550101',
	});
	expect(calls).toEqual([
		{
			method: 'POST',
			url: `atoms/v1/agent/${agentId}/branches/${branchId}/test-call`,
			body: { mode: 'telephony', toPhone: '+14155550101' },
		},
	]);
});

test('keeps the description of a knowledge base when its name changes', async () => {
	const knowledgeBaseId = '69fc7dd072a0c1d28d948ad3';
	replies = [
		json({
			status: true,
			data: { name: 'Hours', description: 'When we are open' },
		}),
		json({ status: true }),
		json({ status: true, data: null }),
	];
	await send(options, 'knowledge.update', { knowledgeBaseId, name: 'Times' });
	expect(calls[1]).toMatchObject({
		method: 'POST',
		body: { name: 'Times', description: 'When we are open' },
	});
	expect(
		(
			await failure(
				send(options, 'knowledge.update', { knowledgeBaseId, name: 'Times' }),
			)
		).message,
	).toContain('nothing was changed');
	expect(calls).toHaveLength(3);
});

test('gives people of a campaign as JSON', async () => {
	await send(options, 'campaigns.exportPeople', { campaignId: agentId });
	expect(calls[0]?.url).toBe(
		`atoms/v1/campaign/${agentId}/export/by-audience-member?format=json`,
	);
});

test('makes speech and names the file', async () => {
	replies = [
		new Response(Buffer.from('ID3')),
		new Response(Buffer.from('RIFF')),
	];
	const said = { text: 'Hello from Smallest AI.', voice_id: 'meher' };
	expect(await send(options, 'speech.create', said)).toMatchObject({
		contentBase64: Buffer.from('ID3').toString('base64'),
		contentType: 'audio/mpeg',
		filename: 'speech.mp3',
	});
	expect(calls[0]).toEqual({
		method: 'POST',
		url: 'waves/v1/tts',
		body: { ...said, model: 'lightning_v3.1_pro', output_format: 'mp3' },
	});
	expect(
		await send(options, 'speech.create', { ...said, output_format: 'wav' }),
	).toMatchObject({ filename: 'speech.wav', contentType: 'audio/wav' });
});

test.each([
	false,
	'Failed',
	{ status: 'rejected' },
	{ message: 'private' },
	{},
])('takes %j for no audio', async (answer) => {
	for (const type of ['application/json', 'audio/mpeg']) {
		replies = [
			new Response(JSON.stringify(answer), {
				headers: { 'Content-Type': type },
			}),
		];
		const error = await failure(
			send(options, 'speech.create', { text: 'Hello', voice_id: 'meher' }),
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

test.each<[Id, unknown, boolean]>([
	['calls.start', { status: true, data: { conversationId: 'CALL-1' } }, true],
	['calls.start', { message: 'Not saved' }, false],
	['calls.start', { status: 'rejected' }, false],
	['calls.start', { status: true }, false],
	['campaigns.pause', { status: true }, true],
	['campaigns.pause', {}, false],
	['campaigns.start', { message: 'Not saved' }, false],
	['numbers.rent', {}, false],
	// The call has this status, the answer has its own.
	[
		'calls.stop',
		{
			status: true,
			data: { callId: 'CALL-1', status: 'aborted', previousStatus: 'failed' },
		},
		true,
	],
	['pronunciations.delete', { id: 'a', deleted: true }, true],
	['pronunciations.delete', { id: 'a', deleted: false }, false],
	['voices.clone', { message: 'Not saved' }, false],
	['speech.transcribe', { status: 'rejected' }, false],
	['speech.transcribe', { status: 'success', transcription: '' }, true],
])('reads the answer to %s: %j', (id, answer, done) => {
	expect(outputs[id].safeParse(answer).success).toBe(done);
});

test('sends a recording as it is, with the choices in the address', async () => {
	replies = [json({ status: 'success', transcription: 'Hello' })];
	expect(
		await send(options, 'speech.transcribe', {
			file,
			model: 'pulse-pro',
			language: 'en',
			word_timestamps: true,
		}),
	).toMatchObject({ transcription: 'Hello' });
	const [url, init] = jest.mocked(fetch).mock.calls[0] ?? [];
	expect([...new URL(String(url)).searchParams]).toEqual([
		['model', 'pulse-pro'],
		['language', 'en'],
		['word_timestamps', 'true'],
	]);
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/octet-stream',
	);
	expect(Buffer.from(init?.body as Uint8Array).toString()).toBe('RIFF');
});

test('names the voice model for a new voice', async () => {
	await send(options, 'voices.clone', {
		displayName: 'Sam',
		file,
		language: 'en',
	});
	const form = calls[0]?.body as FormData;
	expect(form.get('model')).toBe('lightning-v3.1-pro');
	expect(form.get('displayName')).toBe('Sam');
	expect(await (form.get('file') as File).text()).toBe('RIFF');
});

// Requests as the guides of Smallest AI show them, with real-shaped ids. Its API description has no examples.
const documented: [Id, object][] = [
	[
		'agents.create',
		{ name: 'lifecycle-demo', description: 'Agent for the lifecycle guide' },
	],
	[
		'drafts.save',
		{
			agentId,
			branchId,
			prompt:
				'You are a friendly receptionist. Book appointments and answer questions.',
			firstMessage: 'Hi, how can I help?',
		},
	],
	['drafts.publish', { agentId, branchId, label: 'Initial config' }],
	['branches.create', { agentId, sourceBranchId: branchId, name: 'staging' }],
	['calls.start', { ...call, variables: { customer_name: 'Sam' } }],
	[
		'speech.create',
		{
			text: 'Hello from Smallest AI.',
			voice_id: 'meher',
			output_format: 'wav',
		},
	],
	[
		'speech.transcribe',
		{ file, model: 'pulse-pro', language: 'en', word_timestamps: true },
	],
	[
		'campaigns.createScheduled',
		{
			name: 'Reminders',
			audienceId: agentId,
			agentId,
			fromNumbers: ['+14155550100'],
			scheduledAt: '2030-01-15T16:00:00.000Z',
			consentConfirmed: true,
			callingHours,
		},
	],
];
test('takes the requests of the documentation', () => {
	expect(documented.length).toBeGreaterThan(5);
	for (const [id, input] of documented)
		expect([id, inputs[id].safeParse(input).error?.issues]).toEqual([
			id,
			undefined,
		]);
});

test.each<[Id, object]>([
	['calls.start', { agentId, phoneNumber: '+14155550101' }],
	['calls.start', { ...call, phoneNumber: '4155550101' }],
	['calls.start', { ...call, webhookUrl: 'https://example.org' }],
	[
		'calls.startTest',
		{
			agentId,
			branchId,
			toPhone: '+14155550101',
			includeDraft: true,
			revisionId: branchId,
		},
	],
	[
		'campaigns.create',
		{
			name: 'Reminders',
			audienceId: agentId,
			agentId,
			fromNumbers: ['+14155550100'],
			scheduledAt: '2030-01-15T10:00:00.000Z',
		},
	],
	[
		'campaigns.createScheduled',
		{
			name: 'Reminders',
			audienceId: agentId,
			agentId,
			fromNumbers: ['+14155550100'],
			consentConfirmed: true,
			callingHours,
			scheduledAt: '2030-01-15T10:00:00',
		},
	],
	[
		'campaigns.createScheduled',
		{
			name: 'Reminders',
			audienceId: agentId,
			agentId,
			fromNumbers: ['+14155550100'],
			scheduledAt: '2030-01-15T16:00:00Z',
			callingHours,
		},
	],
	['campaigns.start', { campaignId: agentId }],
	[
		'campaigns.start',
		{ campaignId: agentId, consentConfirmed: false, callingHours },
	],
	['campaigns.start', { campaignId: agentId, consentConfirmed: true }],
	[
		'campaigns.start',
		{
			campaignId: agentId,
			consentConfirmed: true,
			callingHours: { ...callingHours, from: '9 am' },
		},
	],
	[
		'campaigns.start',
		{
			campaignId: agentId,
			consentConfirmed: true,
			callingHours: { ...callingHours, to: '08:00' },
		},
	],
	[
		'drafts.save',
		{
			agentId,
			branchId,
			synthesizer: {
				voiceConfig: {
					model: 'waves_lightning_v3_1',
					voiceId: 'v1',
					gender: 'male',
				},
			},
		},
	],
	['drafts.save', { agentId, branchId }],
	['drafts.save', { agentId, branchId, toolRefs: [toolId] }],
	[
		'tools.create',
		{ type: 'api_call', name: 'find_order', description: 'Finds an order' },
	],
	['tools.update', { toolId }],
	[
		'tools.create',
		{
			type: 'api_call',
			name: 'find_order',
			description: 'Finds an order',
			url: 'https://example.org',
			method: 'GET',
			headers: { a: 'b' },
		},
	],
	[
		'speech.transcribe',
		{ file, model: 'pulse-pro', language: 'en', redact_pii: true },
	],
	['speech.transcribe', { file, model: 'pulse-pro', language: 'fr' }],
	['agents.get', { agentId: '../user' }],
])('refuses a %s that would go wrong', (id, input) => {
	expect(inputs[id].safeParse(input).success).toBe(false);
});

const list = { name: 'A', phoneNumberColumnName: 'phone' };
test.each<[Id, string, object, number]>([
	['audiences.create', 'file', list, 5],
	['voices.clone', 'file', { displayName: 'Sam', language: 'en' }, 5],
	['knowledge.uploadFile', 'media', { knowledgeBaseId: agentId }, 25],
	['speech.transcribe', 'file', {}, 25],
])('%s sends no file above its limit', async (id, field, args, mb) => {
	const big = {
		...file,
		base64: Buffer.alloc(mb * 1024 * 1024 + 1).toString('base64'),
	};
	expect(
		(await failure(send(options, id, { ...args, [field]: big }))).message,
	).toMatch(/large|big|size|limit/i);
	expect(calls).toEqual([]);
});

test('tries again after a short limit, and not when the plan is used up', async () => {
	for (const [said, maxRetries] of [
		[{ errors: ['Monthly quota exceeded'] }, 0],
		[
			{ error_type: 'rate_limit_exceeded', errors: ['Monthly quota exceeded'] },
			0,
		],
		[{ message: 'Rate limit reached: 500 requests per day' }, 0],
		[{}, 3],
		[
			{
				message: 'Rate limit reached: 60 requests per minute. Upgrade for more',
			},
			3,
		],
	] as const) {
		replies = [json(said, 429)];
		const error = await failure(send(options, 'agents.list', {}));
		expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
			maxRetries,
		});
	}
});
