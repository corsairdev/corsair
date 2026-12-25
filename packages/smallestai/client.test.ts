import { send } from './client';
import type { routes } from './endpoints/routes';
import { smallestaiEndpointInputSchemas as inputs } from './index';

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
					url: 'https://api.example.org/orders?key=[hidden]',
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
							{
								path: 'preCallAPI.headers.a',
								oldValue: 'private',
								newValue: 'private',
							},
							{ path: 'firstMessage', oldValue: 'Hi', newValue: 'Hello' },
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
		data: { diffs: [{ changes: [{}, { oldValue: 'Hi', newValue: 'Hello' }] }] },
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
		'hides header values',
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
		'hides header values',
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
	await send(options, 'drafts.save', { ...path, dispositionMetrics: [] });
	expect(calls.map(({ body }) => body)).toEqual([
		{ singlePromptConfig: { prompt: 'Be kind', toolRefs: [toolId] } },
		{ firstMessage: 'Hi' },
		{ postCallAnalyticsConfig: { dispositionMetrics: [] } },
	]);
	expect(calls[0]).toMatchObject({
		method: 'PUT',
		url: `atoms/v1/agent/${agentId}/branches/${branchId}/draft`,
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

// The requests that the documentation of Smallest AI shows, with real-shaped ids.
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
			scheduledAt: '2030-01-15T10:00:00.000Z',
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
			scheduledAt: '2030-01-15T10:00:00',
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
