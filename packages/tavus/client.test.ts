import { send } from './client';
import type { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { tavusEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({ key: 'fixture-key' });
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
			url: String(url).replace('https://tavusapi.com/v2/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({});
	});
});
afterEach(() => jest.restoreAllMocks());

const pal_id = 'p22f53b7b4b9';
const face_id = 'r4b03c679d42';
const conversation_id = 'c123456';
const tool_id = 'tabc123def456';
const hidden = '[hidden]';

test.each([
	[401, { message: 'Invalid access token' }, 'the API key was not accepted'],
	[
		400,
		{ error: "Bad Request. {'layers': {'tts': ['private']}}" },
		'Check layers, tts.',
	],
	[400, { message: 'Invalid pal_id' }, 'no such record'],
	[
		400,
		{ message: 'User has reached maximum concurrent conversations, private' },
		'End one first',
	],
	[
		402,
		{ message: 'You are out of conversational credits, private' },
		'the minutes or limits of your plan',
	],
	[409, { error: 'private', conflict: 'maker_changes' }, 'PAL Maker'],
	[400, 'private words', 'the request was not accepted'],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(
		send(options, 'conversations.create', { pal_id }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toMatch(/private|fixture-key/);
	expect(calls).toHaveLength(1);
});

test('starts nothing a second time after a server error', async () => {
	replies = [json({ message: 'private' }, 500)];
	const error = await failure(
		send(options, 'videos.create', { face_id, script: 'Hello' }),
	);
	expect(error.message).toContain('Check the outcome before retrying.');
	expect(calls).toHaveLength(1);
});

test('gives a face its older name for a video only', async () => {
	await send(options, 'videos.create', { face_id, script: 'Hello' });
	expect(calls).toEqual([
		{
			method: 'POST',
			url: 'videos',
			body: { replica_id: face_id, script: 'Hello' },
		},
	]);
});

test('starts a conversation and gives the token to join', async () => {
	replies = [
		json({
			conversation_id,
			conversation_url: 'https://tavus.daily.co/c123456',
			meeting_token: 'eyJ.a.b',
			callback_url: 'https://sam:private@example.org/?key=private',
		}),
	];
	const reply = await send(options, 'conversations.create', {
		pal_id,
		require_auth: true,
		properties: { max_call_duration: 600 },
	});
	expect(calls[0]?.body).toEqual({
		pal_id,
		require_auth: true,
		properties: { max_call_duration: 600 },
	});
	expect(reply).toMatchObject({
		meeting_token: 'eyJ.a.b',
		callback_url: `https://example.org/${hidden}`,
	});
});

test.each<[Id, object, object]>([
	[
		'conversations.sendMessage',
		{ text: 'What are your opening hours?' },
		{
			event_type: 'conversation.respond',
			properties: { text: 'What are your opening hours?' },
		},
	],
	[
		'conversations.speak',
		{ text: 'We close.' },
		{
			event_type: 'conversation.echo',
			properties: { modality: 'text', text: 'We close.', done: true },
		},
	],
	['conversations.interrupt', {}, { event_type: 'conversation.interrupt' }],
	[
		'conversations.setContext',
		{ context: 'New', mode: 'append' },
		{
			event_type: 'conversation.append_llm_context',
			properties: { context: 'New' },
		},
	],
	[
		'conversations.setContext',
		{ context: 'New', mode: 'replace' },
		{
			event_type: 'conversation.overwrite_llm_context',
			properties: { context: 'New' },
		},
	],
])('%s sends its own event', async (id, args, body) => {
	await send(options, id, { conversation_id, ...args });
	expect(calls).toEqual([
		{
			method: 'POST',
			url: `conversations/${conversation_id}/send-app-message`,
			body: { message_type: 'conversation', ...body },
		},
	]);
});

test.each<[Id, object, string]>([
	[
		'conversations.delete',
		{ conversation_id },
		`conversations/${conversation_id}`,
	],
	[
		'conversations.erase',
		{ conversation_id },
		`conversations/${conversation_id}?hard=true`,
	],
	['videos.delete', { video_id: 'abcd123' }, 'videos/abcd123'],
	['videos.erase', { video_id: 'abcd123' }, 'videos/abcd123?hard=true'],
	['faces.delete', { face_id }, `faces/${face_id}`],
	['faces.erase', { face_id }, `faces/${face_id}?hard=true`],
])('%s removes files only when asked to', async (id, args, url) => {
	replies = [new Response(null, { status: 204 })];
	await send(options, id, { ...args });
	expect(calls).toEqual([{ method: 'DELETE', url, body: undefined }]);
});

const pal = {
	pal_id,
	pal_name: 'Life Coach',
	greeting: 'Hello',
	callback_url: 'https://hooks.example.org/a?token=private',
	layers: {
		llm: {
			model: 'custom',
			base_url: 'https://sam:private@llm.example.org/v1?key=private',
			api_key: 'private',
			headers: { Authorization: 'private' },
		},
		tts: { api_key: 'private', tts_engine: 'cartesia' },
		stt: { hotwords: 'Roey' },
	},
};

test('shows PALs without the keys they hold', async () => {
	replies = [json(pal), json({ data: [pal], total_count: 1 })];
	const shown = [
		await send(options, 'pals.get', { pal_id }),
		await send(options, 'pals.list', { limit: 1 }),
	];
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown[0]).toMatchObject({
		layers: {
			llm: { api_key: hidden, headers: { Authorization: hidden } },
			stt: { hotwords: 'Roey' },
		},
	});
	expect(calls.map(({ url }) => url)).toEqual([
		`pals/${pal_id}`,
		'pals?limit=1',
	]);
});

test('changes a PAL field by field and leaves the rest', async () => {
	replies = [json(pal), json(pal)];
	const reply = await send(options, 'pals.update', {
		pal_id,
		greeting: 'Hey',
		document_ids: [],
		layers: {
			tts: { voice_id: 'v0a1b2c3d4e5f', tts_engine: undefined },
			perception: { perception_model: 'raven-1' },
		},
		clear: ['layers.stt.hotwords', 'objectives_id'],
	});
	expect(calls[1]).toEqual({
		method: 'PATCH',
		url: `pals/${pal_id}`,
		body: [
			{ op: 'add', path: '/greeting', value: 'Hey' },
			{ op: 'add', path: '/document_ids', value: [] },
			{ op: 'add', path: '/layers/tts/voice_id', value: 'v0a1b2c3d4e5f' },
			// The PAL has no such layer yet.
			{
				op: 'add',
				path: '/layers/perception',
				value: { perception_model: 'raven-1' },
			},
			// It has no objectives, so only the hotwords are removed.
			{ op: 'remove', path: '/layers/stt/hotwords' },
		],
	});
	expect(JSON.stringify(reply)).not.toContain('private');
});

test.each([
	['voice_id', 'external_voice_id'],
	['external_voice_id', 'voice_id'],
])('a new %s takes the place of %s', async (wanted, old) => {
	replies = [json({ ...pal, layers: { tts: { [old]: 'a' } } }), json(pal)];
	await send(options, 'pals.update', {
		pal_id,
		layers: { tts: { [wanted]: 'b' } },
	});
	expect(calls[1]?.body).toEqual([
		{ op: 'add', path: `/layers/tts/${wanted}`, value: 'b' },
		{ op: 'remove', path: `/layers/tts/${old}` },
	]);
});

test('changes nothing on a PAL it could not read, or that has the values already', async () => {
	replies = [
		json({ data: 'odd' }),
		json(pal),
		json(pal),
		new Response(null, { status: 304 }),
	];
	expect(
		(await failure(send(options, 'pals.update', { pal_id, greeting: 'Hey' })))
			.message,
	).toContain('nothing was changed');
	expect(
		await send(options, 'pals.update', { pal_id, clear: ['objectives_id'] }),
	).toMatchObject({ pal_id, message: 'It has these values already' });
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET']);
	expect(
		await send(options, 'pals.update', { pal_id, greeting: 'Hello' }),
	).toMatchObject({ pal_id, message: 'It has these values already' });
});

test('ends a conversation only when Tavus says so afterwards', async () => {
	replies = [
		new Response(''),
		json({ conversation_id, status: 'active' }),
		json({ conversation_id, status: 'ended' }),
	];
	expect(await send(options, 'conversations.end', { conversation_id })).toEqual(
		{ conversation_id, status: 'ended' },
	);
	expect(calls.map(({ method, url }) => `${method} ${url}`)).toEqual([
		`POST conversations/${conversation_id}/end`,
		`GET conversations/${conversation_id}`,
		`GET conversations/${conversation_id}`,
	]);
});
test.each([['"Failed"'], ['{}'], ['{"message":"Not saved"}']])(
	'takes %s for no end of a conversation that goes on',
	async (body) => {
		jest
			.mocked(fetch)
			.mockImplementation(async (_, init) =>
				init?.method === 'POST'
					? new Response(body)
					: json({ conversation_id, status: 'active' }),
			);
		expect(
			(await failure(send(options, 'conversations.end', { conversation_id })))
				.message,
		).toContain('has not ended');
	},
);

test('shows only the server of an address that can hold a secret', async () => {
	const secret = 'https://hooks.slack.com/services/T0/B0/private';
	replies = [
		json({
			pal_id,
			callback_url: secret,
			layers: { llm: { base_url: `${secret}#private` } },
			webhook_url: secret,
		}),
		json({ conversation_id, callback_url: secret, meeting_token: 'private' }),
		json({ connector_id: 'c8-1', server_url: 'https://mcp.example.org' }),
	];
	const shown = [
		await send(options, 'pals.get', { pal_id }),
		await send(options, 'conversations.get', { conversation_id }),
		await send(options, 'connectors.get', { connector_id: 'c8-1' }),
	];
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown[0]).toMatchObject({
		callback_url: `https://hooks.slack.com/${hidden}`,
		webhook_url: `https://hooks.slack.com/${hidden}`,
	});
	expect(shown[2]).toMatchObject({ server_url: 'https://mcp.example.org' });
});

test.each<[Id, object]>([
	['tools.update', { tool_id, api: { url: `https://x.org/a?key=${hidden}` } }],
	['tools.update', { tool_id, api: { url: 'https://x.org/%5Bhidden%5D' } }],
	[
		'tools.create',
		{
			name: 'a',
			description: 'b',
			api: { url: 'https://x.org/a', query_params: { key: '***' } },
		},
	],
	[
		'tools.create',
		{
			name: 'a',
			description: 'b',
			api: {
				url: 'https://x.org/a',
				body_template: { deep: { key: '%2A%2A%2A' } },
			},
		},
	],
	[
		'connectors.create',
		{ name: 'a', server_url: `https://x.org/${hidden}`, sign_in: 'none' },
	],
	['pals.update', { pal_id, system_prompt: `Say ${hidden}` }],
])('%s sends nothing that a reply has hidden', async (id, args) => {
	expect((await failure(send(options, id, { ...args }))).message).toContain(
		'Nothing was sent',
	);
	expect(calls).toEqual([]);
});
test('lets a prompt have three stars', async () => {
	replies = [json(pal), json({ pal_id })];
	await send(options, 'pals.update', {
		pal_id,
		system_prompt: '***Be kind***',
	});
	expect(calls).toHaveLength(2);
});

test('opens a meeting email to anybody only by name, and takes it away', async () => {
	replies = [json(pal), json({ pal_id })];
	await send(options, 'pals.setMeetingEmail', {
		pal_id,
		username: 'acme-anna',
		allow_anybody: true,
	});
	expect(calls[1]?.body).toEqual([
		{
			op: 'add',
			path: '/layers/conferencing',
			value: { username: 'acme-anna', allowlist: [] },
		},
	]);
	const mailed = {
		...pal,
		layers: { conferencing: { username: 'acme-anna' } },
	};
	replies = [json(mailed), json({ pal_id }), json(pal)];
	expect(
		await send(options, 'pals.removeMeetingEmail', { pal_id }),
	).toMatchObject({ pal_id, message: 'The meeting email is gone' });
	expect(calls[3]?.body).toEqual([
		{ op: 'remove', path: '/layers/conferencing' },
	]);
	replies = [json(pal)];
	expect(
		await send(options, 'pals.removeMeetingEmail', { pal_id }),
	).toMatchObject({ message: 'It has no meeting email' });
	expect(calls).toHaveLength(6);
	replies = [json(mailed), json({ pal_id }), json(mailed)];
	expect(
		(await failure(send(options, 'pals.removeMeetingEmail', { pal_id })))
			.message,
	).toContain('still has its meeting email');
	replies = [json({})];
	expect(
		(await failure(send(options, 'pals.removeMeetingEmail', { pal_id })))
			.message,
	).toContain('could not be read');
});

const deployment_id = 'd1234567890abcdef';
test.each([
	[undefined],
	[null],
	[{}],
	[{ daily_call_limit: 0 }],
	[{ daily_call_limit: null, max_call_duration: 300 }],
	[{ duration: { max: 300 } }],
	[{ daily_call_limit_per_user: 3 }],
	[{ concurrent_call_limit: 2, daily_call_limit_per_user: 3 }],
])('publishes no deployment with the limits %j', async (limits) => {
	replies = [json({ deployment_id, limits })];
	expect(
		(
			await failure(
				send(options, 'deployments.setStatus', {
					deployment_id,
					status: 'active',
				}),
			)
		).message,
	).toContain('no daily_call_limit');
	expect(calls).toHaveLength(1);
});
test('publishes a deployment that has a daily limit, and only then', async () => {
	replies = [
		json({ deployment_id, limits: { daily_call_limit: 5 } }),
		json({ deployment_id }),
		json({ data: 'odd' }),
	];
	await send(options, 'deployments.setStatus', {
		deployment_id,
		status: 'active',
	});
	expect(calls[1]?.body).toEqual([
		{ op: 'add', path: '/status', value: 'active' },
	]);
	expect(
		(
			await failure(
				send(options, 'deployments.setStatus', {
					deployment_id,
					status: 'active',
				}),
			)
		).message,
	).toContain('nothing was changed');
	expect(calls).toHaveLength(3);
});
test.each<[Id, object, object]>([
	[
		'deployments.update',
		{ name: 'Support widget' },
		{ op: 'add', path: '/name', value: 'Support widget' },
	],
	[
		'deployments.setStatus',
		{ status: 'inactive' },
		{ op: 'add', path: '/status', value: 'inactive' },
	],
])('%s changes only the version it has read', async (id, wanted, step) => {
	const read = () =>
		new Response(JSON.stringify({ deployment_id }), {
			headers: { ETag: 'W/"7"' },
		});
	replies = [read(), json({ deployment_id })];
	await send(options, id, { deployment_id, ...wanted });
	expect(calls[1]).toMatchObject({ method: 'PATCH', body: [step] });
	expect(
		new Headers(jest.mocked(fetch).mock.calls[1]?.[1]?.headers).get('If-Match'),
	).toBe('W/"7"');
	replies = [read(), json({}, 412)];
	expect(
		(await failure(send(options, id, { deployment_id, ...wanted }))).message,
	).toMatch(/\(412\): somebody else changed it .* nothing was changed/);
	// Without a version from Tavus there is none to send.
	replies = [json({ deployment_id }), json({ deployment_id })];
	await send(options, id, { deployment_id, ...wanted });
	expect(
		new Headers(jest.mocked(fetch).mock.calls[5]?.[1]?.headers).has('If-Match'),
	).toBe(false);
});
test('makes a draft, and keeps the limits it is not told to change', async () => {
	await send(options, 'deployments.create', {
		pal_id,
		channel: 'widget',
		name: 'A',
	});
	expect(calls[0]?.body).toMatchObject({ status: 'draft' });
	replies = [
		json({
			deployment_id,
			limits: { daily_call_limit: 50, max_call_duration: 300 },
		}),
		json({ deployment_id }),
	];
	await send(options, 'deployments.update', {
		deployment_id,
		limits: { max_call_duration: 600 },
	});
	// Only what was given, so that a change by somebody else to another limit stays.
	expect(calls[2]?.body).toEqual([
		{ op: 'add', path: '/limits/max_call_duration', value: 600 },
	]);
	replies = [json({ deployment_id, limits: null }), json({ deployment_id })];
	await send(options, 'deployments.update', {
		deployment_id,
		limits: { max_call_duration: 600 },
	});
	expect(calls[4]?.body).toEqual([
		{ op: 'add', path: '/limits', value: { max_call_duration: 600 } },
	]);
});

test('takes a field out once, also when it is named twice', async () => {
	replies = [json({ ...pal, greeting: 'Hi' }), json({ pal_id })];
	await send(options, 'pals.update', {
		pal_id,
		clear: ['greeting', 'greeting'],
	});
	expect(calls[1]?.body).toEqual([{ op: 'remove', path: '/greeting' }]);
});

test('gives a PAL a meeting email on its own', async () => {
	replies = [json(pal), json({ pal_id })];
	await send(options, 'pals.setMeetingEmail', {
		pal_id,
		username: 'acme-anna',
		allowlist: ['alex@acme.com'],
	});
	expect(calls[1]?.body).toEqual([
		{
			op: 'add',
			path: '/layers/conferencing',
			value: { username: 'acme-anna', allowlist: ['alex@acme.com'] },
		},
	]);
});

test.each<[Id, object, string, object[]]>([
	[
		'guardrails.update',
		{ guardrail_id: 'g1234567890ab', tags: ['compliance'], app_message: false },
		'guardrails/g1234567890ab',
		[
			{ op: 'add', path: '/tags', value: ['compliance'] },
			{ op: 'add', path: '/app_message', value: false },
		],
	],
	[
		'pronunciations.update',
		{ dictionary_id: 'pd_abc123def456', rules: [] },
		'pronunciation-dictionaries/pd_abc123def456',
		[{ op: 'add', path: '/rules', value: [] }],
	],
	[
		'objectives.update',
		{ objectives_id: 'o12345', objective_prompt: 'New' },
		'objectives/o12345',
		[{ op: 'add', path: '/objective_prompt', value: 'New' }],
	],
])('%s sends one step for each field', async (id, args, url, body) => {
	await send(options, id, { ...args });
	expect(calls).toEqual([{ method: 'PATCH', url, body }]);
});

test('takes the next goal out of an objective only if it has one', async () => {
	replies = [
		json({ data: { objective_name: 'a', next_required_objective: 'b' } }),
		json({ message: 'ok' }),
		json({}),
	];
	const args = {
		objectives_id: 'o12345',
		clear: ['next_required_objective', 'next_conditional_objectives'],
	};
	await send(options, 'objectives.update', args);
	expect(calls[1]?.body).toEqual([
		{ op: 'remove', path: '/next_required_objective' },
	]);
	expect(
		(await failure(send(options, 'objectives.update', args))).message,
	).toContain('nothing was changed');
});

const tool = {
	tool_id,
	name: 'get_order',
	delivery: {
		app_message: false,
		api: {
			url: 'https://sam:private@api.example.org/orders/{n}?key=private',
			method: 'GET',
			timeout: 10,
			headers: { 'X-Key': 'private' },
			query_params: { a: 'private' },
			body_template: { b: 'private' },
			auth: { type: 'bearer', token: 'private' },
		},
	},
};

test('hides the address of a tool that names no method', async () => {
	const { method: _, ...api } = tool.delivery.api;
	replies = [json({ ...tool, delivery: { api } })];
	expect(
		JSON.stringify(await send(options, 'tools.get', { tool_id })),
	).not.toContain('private');
});

test('shows tools, connections and what ran after a conversation without secrets', async () => {
	replies = [
		json(tool),
		json({
			connector_id: 'c8-1',
			server_url: 'https://mcp.example.org/?k=private',
			auth_config: { type: 'bearer', token: 'private' },
		}),
		json({
			connector_id: 'c8-1',
			authorize_url: 'https://mcp.example.org/authorize?state=abc',
			oauth_state: 'private',
		}),
		json({
			conversation_id,
			events: [
				{
					event_type: 'application.post_call_action_executed',
					properties: {
						tool_name: 'crm',
						request: {
							url: 'https://example.org/a?k=private',
							method: 'POST',
							body: '{"key":"private"}',
						},
					},
				},
			],
		}),
	];
	const shown = [
		await send(options, 'tools.get', { tool_id }),
		await send(options, 'connectors.get', { connector_id: 'c8-1' }),
		await send(options, 'connectors.create', {
			name: 'Linear',
			server_url: 'https://mcp.example.org/',
			sign_in: 'oauth2',
		}),
		await send(options, 'conversations.get', {
			conversation_id,
			verbose: true,
		}),
	];
	expect(JSON.stringify(shown)).not.toContain('private');
	expect(shown[0]).toMatchObject({
		delivery: {
			api: { auth: { type: 'bearer' }, headers: { 'X-Key': hidden } },
		},
	});
	// The link to sign in has to work.
	expect(shown[2]).toMatchObject({
		authorize_url: 'https://mcp.example.org/authorize?state=abc',
	});
	expect(calls[2]?.body).toEqual({
		name: 'Linear',
		server_url: 'https://mcp.example.org/',
		auth_config: { type: 'oauth2' },
	});
});

test('makes a tool that the app, an address or a connection runs', async () => {
	const base = { name: 'get_order', description: 'Finds an order' };
	const api = { url: 'https://api.example.org/orders', method: 'GET' };
	const connectors = { connector_ids: ['c8-1'], task: 'Send a summary' };
	await send(options, 'tools.create', base);
	await send(options, 'tools.create', { ...base, api });
	await send(options, 'tools.create', {
		...base,
		trigger_type: 'post_call',
		connectors,
	});
	expect(calls.map(({ body }) => body)).toEqual([
		base,
		{ ...base, delivery: { app_message: false, api } },
		{
			...base,
			trigger_type: 'post_call',
			delivery: { app_message: false, connectors },
		},
	]);
});

test('keeps where a tool calls, and refuses to lose its key', async () => {
	const open = {
		...tool,
		delivery: {
			api: {
				url: 'https://api.example.org/a',
				method: 'GET',
				timeout: 10,
				body_template: null,
				query_params: { a: '1' },
				auth: { type: 'none' },
			},
		},
	};
	replies = [
		json({}),
		json(open),
		json({}),
		json(tool),
		json({ tool_id, delivery: { app_message: true } }),
	];
	await send(options, 'tools.update', { tool_id, description: 'New' });
	expect(calls[0]).toEqual({
		method: 'PATCH',
		url: `tools/${tool_id}`,
		body: { description: 'New' },
	});
	await send(options, 'tools.update', { tool_id, api: { timeout: 20 } });
	expect(calls[2]?.body).toEqual({
		delivery: {
			app_message: false,
			api: {
				url: 'https://api.example.org/a',
				method: 'GET',
				timeout: 20,
				query_params: { a: '1' },
			},
		},
	});
	expect(
		(
			await failure(
				send(options, 'tools.update', { tool_id, api: { timeout: 20 } }),
			)
		).message,
	).toContain('would be lost');
	expect(
		(
			await failure(
				send(options, 'tools.update', { tool_id, api: { timeout: 20 } }),
			)
		).message,
	).toContain('give the url');
	expect(calls).toHaveLength(5);
});

test('sends the values of a tool to no other server', async () => {
	const held = {
		...tool,
		delivery: {
			api: { url: 'https://api.example.org/a', query_params: { a: '1' } },
		},
	};
	replies = [json(held)];
	const error = await failure(
		send(options, 'tools.update', {
			tool_id,
			api: { url: 'https://other.example.org/a' },
		}),
	);
	expect(error.message).toContain('another server');
	expect(calls).toHaveLength(1);
	const body = {
		url: 'https://api.example.org/a',
		method: 'POST',
		body_template: { key: 'private' },
	};
	replies = [json({ ...tool, delivery: { api: body } })];
	const other = await failure(
		send(options, 'tools.update', {
			tool_id,
			api: { url: 'https://other.example.org/a' },
		}),
	);
	expect(other.message).toContain('Give body_template again');
	replies = [json({ ...tool, delivery: { api: body } }), json({ tool_id })];
	await send(options, 'tools.update', {
		tool_id,
		api: {
			url: 'https://other.example.org/a',
			body_template: { order: '{n}' },
		},
	});
	expect(calls.at(-1)?.body).toMatchObject({
		delivery: {
			api: {
				url: 'https://other.example.org/a',
				body_template: { order: '{n}' },
			},
		},
	});
});

test.each<[Id, object, string]>([
	['tools.list', { limit: 1 }, 'GET tools?limit=1'],
	['pals.listTools', { pal_id }, `GET pals/${pal_id}/tools`],
	['connectors.list', {}, 'GET connectors'],
	[
		'connectors.reconnect',
		{ connector_id: 'c8-1' },
		'POST connectors/c8-1/oauth/reconnect',
	],
])('%s hides what it finds', async (id, args, path) => {
	replies = [json({ data: [tool], oauth_state: 'private' })];
	expect(JSON.stringify(await send(options, id, { ...args }))).not.toContain(
		'private',
	);
	expect(calls.map(({ method, url }) => `${method} ${url}`)).toEqual([path]);
});

test('checks a picture as it is, and only a picture', async () => {
	const image = {
		base64: Buffer.from('JPEG').toString('base64'),
		filename: 'a.jpg',
		contentType: 'image/jpeg',
	};
	await send(options, 'faces.validateImage', { image, model: 'phoenix-4.5' });
	expect(calls).toEqual([
		{
			method: 'POST',
			url: 'faces/image-validation',
			body: {
				imageBase64: image.base64,
				mimeType: 'image/jpeg',
				model: 'phoenix-4.5',
			},
		},
	]);
	const [, init] = jest.mocked(fetch).mock.calls[0] ?? [];
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/json',
	);
	expect(
		(
			await failure(
				send(options, 'faces.validateImage', {
					image: {
						...image,
						filename: 'a.pdf',
						contentType: 'application/pdf',
					},
				}),
			)
		).message,
	).toContain('JPEG');
	expect(calls).toHaveLength(1);
});

test('lists single guardrails and sends objectives as Tavus wants them', async () => {
	const objectives = [{ objective_name: 'a', objective_prompt: 'b' }];
	await send(options, 'guardrails.list', { limit: 10, page: 0 });
	await send(options, 'objectives.create', { objectives });
	expect(calls[0]?.url).toBe('guardrails?legacy=false&limit=10&page=0');
	expect(calls[1]?.body).toEqual({ data: objectives });
});

// The requests that the documentation of Tavus shows.
const documented: [Id, object][] = [
	[
		'conversations.create',
		{ face_id, pal_id: 'pe8251b58d45', conversation_name: 'Interview User' },
	],
	[
		'conversations.sendMessage',
		{ conversation_id, text: 'What are your opening hours?' },
	],
	[
		'pals.update',
		{ pal_id, layers: { stt: { hotwords: 'a' } }, clear: ['objectives_id'] },
	],
	['pals.update', { pal_id, languages: ['en-us-x-southern', 'PT-br'] }],
	[
		'conversations.joinMeeting',
		{ pal_id, meeting_url: 'https://us02web.zoom.us/j/123456789' },
	],
	[
		'conversations.joinMeeting',
		{ pal_id, meeting_url: 'https://teams.microsoft.com/l/meetup-join/abc' },
	],
	[
		'pals.create',
		{
			pal_name: 'Support assistant',
			system_prompt: 'Help customers with their support questions.',
			default_face_id: face_id,
		},
	],
	[
		'pals.setMeetingEmail',
		{ pal_id, username: 'anna', allowlist: ['alex@acme.com', '.*@acme\\.com'] },
	],
	[
		'pals.setSkill',
		{
			pal_id,
			skill_id: 'presentation',
			config: {
				document_ids: ['d1234567890', 'd2468101214'],
				slides_trigger: 'on_demand',
			},
		},
	],
	[
		'videos.create',
		{ face_id, script: 'Hello from Tavus! Enjoy your new face' },
	],
	[
		'voices.create',
		{
			voice_name: 'Ana',
			training_audio_url: 'https://example.com/ana.mp3',
			tags: ['support', 'en'],
		},
	],
	[
		'objectives.create',
		{
			objectives: [
				{
					objective_name: 'ask_if_new_patient',
					objective_prompt:
						'Ask the patient if they are new or have been here before',
					confirmation_mode: 'auto',
					output_variables: ['patient_status'],
					modality: 'verbal',
				},
			],
		},
	],
	[
		'pronunciations.create',
		{
			name: 'Brand Terms',
			rules: [{ text: 'Tavus', pronunciation: 'TAH-vus', type: 'alias' }],
		},
	],
	[
		'documents.create',
		{
			document_url: 'https://docs.example.com/',
			document_name: 'Example Docs',
			crawl: { depth: 2, max_pages: 10 },
		},
	],
	[
		'memories.create',
		{
			pal_id: 'p123456789ab',
			participant_tag: 'user_12345',
			pinned_memories: ['Prefers concise answers', 'Uses the Pro plan'],
		},
	],
	[
		'memories.deleteProfile',
		{
			memory_store_id: 'm123456789abc',
			path: 'preferences,communication_style',
		},
	],
	[
		'connectors.create',
		{
			name: 'Linear',
			server_url: 'https://mcp.linear.app/mcp',
			sign_in: 'oauth2',
		},
	],
];
test('takes the requests of the documentation', () => {
	expect(documented.length).toBeGreaterThan(10);
	for (const [id, input] of documented)
		expect([id, inputs[id].safeParse(input).error?.issues]).toEqual([
			id,
			undefined,
		]);
});

test.each<[Id, object]>([
	['conversations.create', { conversation_name: 'Nobody' }],
	[
		'conversations.create',
		{ pal_id, meeting_url: 'https://meet.google.com/xgq-epxn-ccp' },
	],
	['conversations.create', { pal_id, callback_url: 'https://example.org' }],
	['conversations.create', { pal_id, participant_tags: ['a', 'b'] }],
	[
		'conversations.joinMeeting',
		{ pal_id, meeting_url: 'https://meet.google.com.example.org/a' },
	],
	[
		'conversations.joinMeeting',
		{ pal_id, meeting_url: 'https://example.org/zoom.us' },
	],
	['videos.create', { face_id }],
	[
		'videos.create',
		{ face_id, script: 'a', audio_url: 'https://example.org/a.mp3' },
	],
	['videos.create', { face_id, script: 'a', transparent_background: true }],
	['videos.delete', { video_id: 'abcd123', hard: true }],
	['faces.create', { face_name: 'Rio' }],
	[
		'faces.create',
		{ face_name: 'Rio', train_image_url: 'https://example.org/a.jpg' },
	],
	['pals.create', { pal_name: 'A', default_face_id: face_id }],
	['pals.update', { pal_id }],
	['pals.update', { pal_id, greeting: 'Hi', clear: ['greeting'] }],
	[
		'pals.update',
		{
			pal_id,
			layers: { stt: { hotwords: 'a' } },
			clear: ['layers.stt.hotwords'],
		},
	],
	['pals.update', { pal_id, languages: ['English, please'] }],
	['pals.update', { pal_id, layers: { conferencing: { username: 'anna' } } }],
	['pals.update', { pal_id, layers: { llm: { api_key: 'a' } } }],
	['pals.setMeetingEmail', { pal_id, username: 'acme-anna' }],
	['pals.setMeetingEmail', { pal_id, username: 'bot12', allowlist: [] }],
	['pals.setMeetingEmail', { pal_id, username: 'acme-anna', allowlist: [] }],
	[
		'pals.setMeetingEmail',
		{ pal_id, username: 'acme-anna', allowlist: ['.*'] },
	],
	[
		'pals.setMeetingEmail',
		{ pal_id, username: 'acme-anna', allowlist: ['.*@.*'] },
	],
	[
		'pals.setMeetingEmail',
		{ pal_id, username: 'acme-anna', allowlist: ['.*|alex@acme.com'] },
	],
	[
		'pals.setMeetingEmail',
		{
			pal_id,
			username: 'acme-anna',
			allowlist: ['alex@acme.com'],
			allow_anybody: true,
		},
	],
	[
		'pals.setMeetingEmail',
		{ pal_id, username: 'acme-anna', allow_anybody: false },
	],
	[
		'faces.create',
		{
			face_name: 'Rio',
			train_video_url: 'https://example.org/a.mp4',
			default_voice_id: 'v0a1b2c3d4e5f',
		},
	],
	[
		'deployments.create',
		{ pal_id, channel: 'widget', name: 'A', status: 'active' },
	],
	[
		'guardrails.create',
		{ guardrail_name: 'a', guardrail_prompt: 'b', tags: ['live'] },
	],
	['documents.create', { document_url: 'https://example.org', tags: ['live'] }],
	[
		'tools.create',
		{
			name: 'a',
			description: 'b',
			api: { url: 'https://example.org', auth: { type: 'bearer', token: 'x' } },
		},
	],
	[
		'tools.create',
		{
			name: 'a',
			description: 'b',
			connectors: { connector_ids: ['c8-1'], task: 'x' },
		},
	],
	['tools.create', { name: 'a', description: 'b', trigger_type: 'post_call' }],
	[
		'connectors.rename',
		{ connector_id: 'c8-1', name: 'a', server_url: 'https://example.org' },
	],
	['memories.deleteTimeline', { memory_store_id: 'm123456789abc' }],
	[
		'memories.deleteTimeline',
		{ memory_store_id: 'm123456789abc', date: '2026-12-01', month: '2026-12' },
	],
	[
		'memories.deleteTimeline',
		{ memory_store_id: 'm123456789abc', date: '2026-02-30' },
	],
	['pals.get', { pal_id: '../faces' }],
])('refuses a %s that would go wrong', (id, input) => {
	expect(inputs[id].safeParse(input).success).toBe(false);
});

test('gives a failed check of a connection with its reason', async () => {
	const error = {
		http_status: 424,
		message:
			'Error retrieving tool list. Http status code: 424 (Failed Dependency)',
	};
	replies = [
		json({ ok: false, tool_count: 0, tool_names: [], latency_ms: 2100, error }),
	];
	expect(
		await send(options, 'connectors.check', {
			connector_id: 'c8-58ea0f6420b2',
		}),
	).toMatchObject({ ok: false, error });
});

test('tries again after a short limit, and not when the plan is used up', async () => {
	for (const [said, maxRetries] of [
		[{ message: 'You are out of conversational credits' }, 0],
		[{ message: 'Rate limit exceeded: monthly quota exhausted' }, 0],
		[{}, 3],
		[
			{
				message: 'Rate limit reached: 60 requests per minute. Upgrade for more',
			},
			3,
		],
	] as const) {
		replies = [json(said, 429)];
		const error = await failure(send(options, 'voices.list', {}));
		expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
			maxRetries,
		});
	}
});

test('gives the reason of a failed check without the keys in it', async () => {
	const said =
		'Status 401 from https://sam:pw@mcp.example.org/private?key=private with Bearer private1 and api_key=private123, token: expired';
	replies = [json({ ok: false, error: { http_status: 401, message: said } })];
	const reply = await send(options, 'connectors.check', {
		connector_id: 'c8-1',
	});
	expect(reply).toEqual({
		ok: false,
		error: {
			http_status: 401,
			message:
				'Status 401 from https://mcp.example.org/[hidden] with Bearer [hidden] and api_key=[hidden], token: expired',
		},
	});
});

test.each([
	['api_key=abcdefghijk', 'api_key=[hidden]'],
	['token=abc1 and more', 'token=[hidden] and more'],
	['password: hunter', 'password: [hidden]'],
	["password: 'pa'ss and", 'password: [hidden] and'],
	[
		'{"client_secret":"two words","code":401}',
		'{"client_secret":[hidden],"code":401}',
	],
	['{\\"api_key\\":\\"abc\\"}', '{\\"api_key\\":[hidden]}'],
	['Incorrect API key provided: abc', 'Incorrect API key provided: [hidden]'],
	['Authorization: Basic c2Ft', 'Authorization: [hidden]'],
	['Set-Cookie: a=b; c=d', 'Set-Cookie: [hidden]'],
	[String.raw`{\"cookie\":\"a=b\"}`, String.raw`{\"cookie\":[hidden]`],
	[
		String.raw`{\\\"cookie\\\":\\\"a=b\\\"}`,
		String.raw`{\\\"cookie\\\":[hidden]`,
	],
	['postgres://sam:pw@db.example.org/x', 'postgres://db.example.org/[hidden]'],
	['No access for sam.lee@example.org.', 'No access for [hidden].'],
	['Key live_abcdef0123456789xyz is wrong', 'Key [hidden] is wrong'],
	['token: expired', 'token: expired'],
	['API key: not found', 'API key: not found'],
	[
		'Error retrieving tool list. Http status code: 424',
		'Error retrieving tool list. Http status code: 424',
	],
	[
		String.raw`{\"authorization\":\"Bearer abc\",\"code\":401}`,
		String.raw`{\"authorization\":[hidden],\"code\":401}`,
	],
])('shows %s of a failed check as %s', async (said, shown) => {
	expect(await hide(said)).toBe(shown);
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
async function hide(message: string) {
	replies = [json({ ok: false, error: { http_status: 401, message } })];
	const reply = await send(options, 'connectors.check', {
		connector_id: 'c8-1',
	});
	return String(Object(reply).error.message);
}

describe.each([0, 1, 2])('JSON escaped %i times', (times) => {
	test.each([
		'open sesame',
		'prefix,SecretTail9',
		'a"SECRETTAIL',
		"a'SECRETTAIL",
		'ends\\',
		'',
		'[hidden]',
	])('hides all of the password %j and nothing else', async (password) => {
		const [start, end] = ['{"user":"bob","password":', ',"id":1}'];
		const shown = await hide(
			inside(`${start}${JSON.stringify(password)}${end}`, times),
		);
		expect(shown).toBe(`${inside(start, times)}[hidden]${inside(end, times)}`);
		expect(await hide(shown)).toBe(shown);
	});
});

test('keeps app_message of a tool that has it beside an address', async () => {
	const api = { url: 'https://api.example.org/a', method: 'GET' };
	replies = [
		json({ ...tool, delivery: { app_message: true, api } }),
		json({ tool_id }),
	];
	await send(options, 'tools.update', { tool_id, api: { timeout: 20 } });
	expect(calls[1]?.body).toEqual({
		delivery: { app_message: true, api: { ...api, timeout: 20 } },
	});
	// A tool that only told the app now calls an address in its place.
	replies = [
		json({ ...tool, delivery: { app_message: true, api: null } }),
		json({ tool_id }),
	];
	await send(options, 'tools.update', { tool_id, api });
	expect(calls[3]?.body).toEqual({ delivery: { app_message: false, api } });
});
