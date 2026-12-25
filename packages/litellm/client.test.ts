import { createHash } from 'node:crypto';
import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	litellmEndpointInputSchemas as inputs,
	litellmEndpointSchemas,
} from './index';

const options = JSON.stringify({
	baseUrl: 'https://litellm.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const missing = () =>
	json({ detail: { error: 'Key not found in database' } }, 404);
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
			url: String(url).replace('https://litellm.example.org/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		return replies.shift() ?? json({});
	});
});
afterEach(() => jest.restoreAllMocks());
const paths = () => calls.map(({ method, url }) => `${method} ${url}`);

test.each([
	['https://litellm.example.org', 'https://litellm.example.org'],
	['litellm.example.org/', 'https://litellm.example.org'],
	[
		'https://litellm.example.org/ui/?page=api-keys',
		'https://litellm.example.org',
	],
	[
		'https://litellm.example.org/ui/virtual-keys',
		'https://litellm.example.org',
	],
	['https://litellm.example.org/v1', 'https://litellm.example.org'],
	['https://example.org/llm/', 'https://example.org/llm'],
	['http://localhost:4000', 'http://localhost:4000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://litellm.example.org',
	'https://user:pass@litellm.example.org',
	'https://litellm.example.org\\@evil.example',
	'ftp://litellm.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	[
		401,
		{ error: { message: 'Authentication Error, private' } },
		'credentials were not accepted',
	],
	[
		400,
		{ error: { message: 'Tag private already exists' } },
		'one with this name or id already',
	],
	[400, { detail: 'Prompt private not found' }, 'no such record'],
	[
		500,
		{ error: { message: "404: {'error': 'Tag private not found'}" } },
		'no such record',
	],
	[
		403,
		{ detail: { error: 'This is an Enterprise feature, private' } },
		'Enterprise licence',
	],
	[
		422,
		{ detail: [{ loc: ['body', 'max_budget'], msg: 'private' }] },
		'Check max_budget.',
	],
	[
		400,
		{ error: { message: 'private words' } },
		'the request was not accepted',
	],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(send(options, 'teams.get', { team_id: 't1' }));
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test.each([
	'Only proxy admin can be used to generate, private',
	'user not allowed to access this route. Your role=internal_user private',
	'This is an Enterprise feature, private',
])('a missing right is no broken key: %s', async (message) => {
	replies = [json({ error: { message } }, 401)];
	const error = await failure(send(options, 'teams.get', { team_id: 't1' }));
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).toMatch(/a proxy admin has|Enterprise licence/);
	expect(error.message).not.toContain('private');
});

const VALUE = 'sk-made-up-value-of-one-key-0001';
const HASH = createHash('sha256').update(VALUE).digest('hex');
const key = { key: VALUE, models: ['demo'], max_budget: 5 };

test('makes a key only when no key has its value, and never shows it', async () => {
	replies = [
		missing(),
		json({ key: VALUE, token: HASH, key_name: 'sk-...0001' }),
	];
	expect(await send(options, 'keys.create', key)).toEqual({
		key: '[hidden]',
		token: HASH,
		key_name: 'sk-...0001',
	});
	expect(paths()).toEqual([`GET key/info?key=${HASH}`, 'POST key/generate']);
	// Without a type, the key of a proxy admin would control the whole proxy.
	expect(calls[1]?.body).toMatchObject({
		key_type: 'llm_api',
		send_invite_email: false,
	});

	calls = [];
	replies = [json({ key: HASH, info: {} })];
	const error = await failure(send(options, 'keys.create', key));
	expect(error.message).toContain('a key with this value already');
	expect(calls).toHaveLength(1);
});

test('makes nothing when the check for an existing record fails', async () => {
	for (const status of [401, 403, 500]) {
		calls = [];
		replies = [json({ detail: 'boom' }, status)];
		await failure(send(options, 'keys.create', key));
		expect(calls).toHaveLength(1);
	}
});

test('a prompt that is there is not written over', async () => {
	const content = 'User: hi';
	const args = {
		prompt_id: 'hi',
		environment: 'staging',
		dotprompt_content: content,
	};
	replies = [json({ prompt_spec: {} })];
	const error = await failure(send(options, 'prompts.create', args));
	expect(error.message).toContain('nothing was saved');
	expect(calls).toHaveLength(1);

	calls = [];
	replies = [json({ detail: 'Prompt hi not found' }, 400)];
	await send(options, 'prompts.create', args);
	expect(calls[1]?.body).toEqual({
		prompt_id: 'hi',
		litellm_params: {
			prompt_id: 'hi',
			dotprompt_content: content,
			prompt_integration: 'dotprompt',
		},
		prompt_info: { prompt_type: 'db', environment: 'staging' },
	});
});

test('a prompt goes by its environment, never by a version in its id', async () => {
	const args = { prompt_id: 'greeting', environment: 'production' };
	for (const id of [
		'prompts.delete',
		'prompts.get',
		'prompts.listVersions',
	] as const) {
		expect(inputs[id].safeParse(args).success).toBe(true);
		expect(inputs[id].safeParse({ prompt_id: 'greeting' }).success).toBe(false);
		// The server cuts all of these to "greeting", and a delete would take the whole prompt.
		for (const prompt_id of ['greeting.v1', 'greeting_v2', 'greeting_video'])
			expect(inputs[id].safeParse({ ...args, prompt_id }).success).toBe(false);
	}
	await send(options, 'prompts.delete', args);
	await send(options, 'prompts.getVersion', { ...args, version: 3 });
	await send(options, 'prompts.update', {
		...args,
		dotprompt_content: 'User: hi',
	});
	expect(paths()).toEqual([
		'DELETE prompts/greeting?environment=production',
		'GET prompts/greeting.v3?environment=production',
		'PUT prompts/greeting',
	]);
	expect(calls[2]?.body).toMatchObject({
		prompt_info: { environment: 'production' },
	});
});

test('all-team-models is refused for a key without a team', async () => {
	const all = { ...key, models: ['all-team-models'] };
	expect((await failure(send(options, 'keys.create', all))).message).toContain(
		'every model',
	);
	expect(calls).toHaveLength(0);
	replies = [missing()];
	await send(options, 'keys.create', { ...all, team_id: 't1' });
	expect(calls).toHaveLength(2);

	calls = [];
	const change = { key: HASH, models: ['all-team-models'] };
	replies = [json({ info: { team_id: null } })];
	expect(
		(await failure(send(options, 'keys.update', change))).message,
	).toContain('every model');
	expect(calls).toHaveLength(1);
	replies = [json({ info: { team_id: 't1' } })];
	await send(options, 'keys.update', change);
	expect(paths()[2]).toBe('POST key/update');
});

test('notes cannot carry a setting of the server', () => {
	const team = { team_alias: 'x', models: ['m'], max_budget: null };
	const create = inputs['teams.create'];
	expect(
		create.safeParse({ ...team, metadata: { cost_center: 'docs', floor: 3 } })
			.success,
	).toBe(true);
	for (const metadata of [
		{ disable_global_guardrails: 'true' },
		{ opted_out_global_guardrails: 'x' },
		{ logging: 'x' },
		{ callback_settings: 'x' },
		{ tags: 'x' },
		{ service_account_id: 'x' },
		{ model_rpm_limit: 5 },
		{ note: [{ callback_name: 'langfuse' }] },
		{ note: true },
	])
		expect([metadata, create.safeParse({ ...team, metadata }).success]).toEqual(
			[metadata, false],
		);
	for (const id of [
		'keys.create',
		'keys.createServiceAccount',
		'users.create',
	] as const)
		expect(
			JSON.stringify(
				inputs[id].safeParse({ metadata: { logging: 'x' } }).error?.issues,
			),
		).toContain('reads one of these names');
});

test('a budget others have too is not changed through one customer or tag', async () => {
	const uuid = 'c81e5bf8-9d85-47ae-9570-52c4c0df6ae5';
	for (const [id, args, record] of [
		[
			'customers.update',
			{ user_id: 'c1', max_budget: 1000 },
			(budget_id?: string) => ({ user_id: 'c1', budget_id }),
		],
		[
			'tags.update',
			{ name: 'blue', max_budget: 1000 },
			(budget_id?: string) => ({
				blue: { litellm_budget_table: { budget_id } },
			}),
		],
	] as const) {
		calls = [];
		replies = [json(record('sam@example.org'))];
		const { message } = await failure(send(options, id, args));
		expect(message).toContain('budgets.update');
		// The name of a budget can be that of a person.
		expect(message).not.toContain('sam@');
		expect(calls).toHaveLength(1);
		for (const budget of [uuid, undefined]) {
			calls = [];
			replies = [json(record(budget))];
			await send(options, id, args);
			expect(calls).toHaveLength(2);
		}
		calls = [];
		replies = [json({})];
		expect((await failure(send(options, id, args))).message).toContain(
			'nothing was changed',
		);
		expect(calls).toHaveLength(1);
	}
	calls = [];
	await send(options, 'customers.update', { user_id: 'c1', budget_id: 'gold' });
	expect(calls).toHaveLength(1);
});

test('the only model of a team is not deleted', async () => {
	const found = json({
		data: [{ model_info: { team_id: 't1', team_public_model_name: 'own' } }],
	});
	replies = [found.clone(), json({ team_info: { models: ['own'] } })];
	expect(
		(await failure(send(options, 'models.delete', { id: 'm1' }))).message,
	).toContain('every model');
	expect(paths()).toEqual([
		'GET v2/model/info?modelId=m1',
		'GET team/info?team_id=t1',
	]);

	calls = [];
	const others = json({ team_info: { models: ['own', 'demo'] } });
	replies = [
		found.clone(),
		others.clone(),
		json({ message: 'deleted' }),
		json({ team_info: { models: ['demo'] } }),
	];
	await send(options, 'models.delete', { id: 'm1' });
	expect(paths().slice(2)).toEqual([
		'POST model/delete',
		'GET team/info?team_id=t1',
	]);

	calls = [];
	replies = [
		found.clone(),
		others.clone(),
		json({ message: 'deleted' }),
		json({ team_info: { models: [] } }),
		json({ team_id: 't1' }),
	];
	expect(
		(await failure(send(options, 'models.delete', { id: 'm1' }))).message,
	).toContain('The deployment itself is deleted');
	expect(calls[4]).toMatchObject({
		url: 'team/update',
		body: { team_id: 't1', models: ['own'] },
	});

	for (const [unread, reason] of [
		[{ detail: 'x' }, 'could not be read'],
		[{ data: [] }, 'no such deployment'],
	] as const) {
		calls = [];
		replies = [json(unread)];
		expect(
			(await failure(send(options, 'models.delete', { id: 'm1' }))).message,
		).toContain(reason);
		expect(calls).toHaveLength(1);
	}
});

test('hides a login in an address, and leaves the rest of a text alone', async () => {
	const shown = async (dotprompt_content: string) => {
		replies = [
			json({
				prompt_spec: { prompt_id: 'p', litellm_params: { dotprompt_content } },
			}),
		];
		return JSON.stringify(
			await send(options, 'prompts.get', {
				prompt_id: 'p',
				environment: 'production',
			}),
		);
	};
	expect(
		await shown('See https://example.org/profile/alex@example.net'),
	).toContain('https://example.org/profile/alex@example.net');
	expect(await shown('See https://sam:private@example.org/a')).toContain(
		'https://[hidden]@example.org/a',
	);
	const start = Date.now();
	await shown('https://x'.repeat(16384));
	expect(Date.now() - start).toBeLessThan(1000);
});

test('gives the largest page of daily spend, because its totals are those of the page', async () => {
	for (const id of [
		'spend.getDaily',
		'spend.getDailyByTeam',
		'spend.getDailyByCustomer',
		'spend.getDailyByTag',
	] as const) {
		await send(options, id, {
			start_date: '2026-12-01',
			end_date: '2026-12-07',
		});
		await send(options, id, {
			start_date: '2026-12-01',
			end_date: '2026-12-07',
			page_size: 5,
		});
	}
	expect(
		calls.map(({ url }) =>
			new URLSearchParams(url.split('?')[1]).get('page_size'),
		),
	).toEqual(['1000', '5', '1000', '5', '1000', '5', '1000', '5']);
});

test('the value from the docs makes no key', async () => {
	const error = await failure(
		send(options, 'keys.create', {
			...key,
			key: 'sk-made-up-value-0123456789abcdef',
		}),
	);
	expect(error.message).toContain('random generator');
	expect(calls).toHaveLength(0);
});

test('a filter rule names a known kind or gives an expression', () => {
	const rules = (rule: object) =>
		inputs['guardrails.setFilterRules'].safeParse({
			guardrail_id: 'g',
			patterns: [{ action: 'MASK', ...rule }],
			blocked_words: [],
		}).success;
	expect(rules({ pattern_type: 'prebuilt', pattern_name: 'email' })).toBe(true);
	expect(rules({ pattern_type: 'regex', pattern: 'PRJ-[0-9]+' })).toBe(true);
	expect(rules({ pattern_type: 'regex', pattern_name: 'email' })).toBe(false);
	expect(rules({ pattern_type: 'prebuilt' })).toBe(false);
});

test.each(['users.update', 'users.setRole'] as const)(
	'%s changes nobody when the person is unknown',
	async (id) => {
		const args = { user_id: 'u1', user_role: 'internal_user' };
		for (const reply of [
			json({ detail: 'User not found' }, 404),
			json({ user_id: null }),
			json({ user_id: 'u2' }),
		]) {
			calls = [];
			replies = [reply];
			await failure(send(options, id, args));
			expect(calls).toHaveLength(1);
		}
		calls = [];
		replies = [json({ user_id: 'u1' })];
		await send(options, id, args);
		expect(paths()[1]).toBe('POST user/update');
	},
);

test('a team keeps at least one model, an empty list would mean all', async () => {
	const args = { team_id: 't1', models: ['demo'] };
	for (const models of [['demo'], [], undefined]) {
		calls = [];
		replies = [json({ team_info: { models } })];
		const error = await failure(send(options, 'teams.removeModels', args));
		expect(error.message).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	}
	calls = [];
	const two = json({ team_info: { models: ['demo', 'other'] } });
	replies = [
		two.clone(),
		json({ team_id: 't1' }),
		json({ team_info: { models: ['other'] } }),
	];
	await send(options, 'teams.removeModels', args);
	expect(paths()).toEqual([
		'GET team/info?team_id=t1',
		'POST team/model/delete',
		'GET team/info?team_id=t1',
	]);

	// Somebody else took away the other one in between.
	const both = { team_id: 't1', models: ['demo', 'never-there'] };
	const empty = json({ team_info: { models: [] } });
	calls = [];
	replies = [
		two.clone(),
		json({ team_id: 't1' }),
		empty.clone(),
		json({ team_id: 't1' }),
	];
	expect(
		(await failure(send(options, 'teams.removeModels', both))).message,
	).toContain('are back in the list');
	expect(calls[3]).toMatchObject({
		url: 'team/update',
		body: { team_id: 't1', models: ['demo'] },
	});

	replies = [
		two.clone(),
		json({ team_id: 't1' }),
		empty.clone(),
		json({}, 500),
	];
	expect(
		(await failure(send(options, 'teams.removeModels', args))).message,
	).toContain('not known whether it could be filled again');
	replies = [two.clone(), json({ team_id: 't1' }), empty.clone(), json({})];
	expect(
		(await failure(send(options, 'teams.removeModels', args))).message,
	).toContain('not known whether it could be filled again');
	calls = [];
	replies = [two.clone()];
	expect(
		(
			await failure(
				send(options, 'teams.removeModels', {
					team_id: 't1',
					models: ['absent'],
				}),
			)
		).message,
	).toContain('nothing was changed');
	expect(calls).toHaveLength(1);
	replies = [two.clone(), json({ team_id: 't1' }), json({}, 500)];
	expect(
		(await failure(send(options, 'teams.removeModels', args))).message,
	).toContain('Check the outcome before retrying');
});

test('a budget to share has a name, not an id like those LiteLLM makes', () => {
	const budget_id = '3F2504E0-4f89-11d3-9a0c-0305e82c3301';
	expect(
		inputs['budgets.create'].safeParse({ budget_id, max_budget: 5 }).success,
	).toBe(false);
	for (const id of ['customers.create', 'customers.update'] as const) {
		expect(inputs[id].safeParse({ user_id: 'c1', budget_id }).success).toBe(
			false,
		);
		expect(
			inputs[id].safeParse({ user_id: 'c1', budget_id: 'gold' }).success,
		).toBe(true);
	}
	// One that LiteLLM made can still be changed.
	expect(
		inputs['budgets.update'].safeParse({ budget_id, max_budget: 5 }).success,
	).toBe(true);
});

test('an unlimited key has to be asked for', () => {
	const create = inputs['keys.create'];
	const all = { ...key, key_alias: 'a', max_budget: null, duration: null };
	expect(create.safeParse(all).success).toBe(true);
	for (const left of ['key', 'key_alias', 'models', 'max_budget', 'duration'])
		expect(create.safeParse({ ...all, [left]: undefined }).success).toBe(false);
	expect(create.safeParse({ ...all, models: [] }).success).toBe(false);
});

test('a new person gets no key and no email', async () => {
	await send(options, 'users.create', { user_id: 'u1' });
	expect(calls[0]?.body).toMatchObject({
		auto_create_key: false,
		send_invite_email: false,
	});
});

test('people join a team as plain members', async () => {
	await send(options, 'teams.addMembers', {
		team_id: 't1',
		member: [{ user_id: 'u1' }],
	});
	expect(calls[0]?.body).toMatchObject({
		member: [{ user_id: 'u1', role: 'user' }],
	});
});

test('customers.unblock changes the block and nothing else', async () => {
	await send(options, 'customers.unblock', { user_id: 'c1' });
	expect(calls[0]).toMatchObject({
		url: 'customer/update',
		body: { user_id: 'c1', blocked: false },
	});
});

test.each(['budgets.update', 'budgets.delete'] as const)(
	'%s says so when there is no such budget',
	async (id) => {
		replies = [json(null)];
		const error = await failure(send(options, id, { id: 'b', budget_id: 'b' }));
		expect(error.message).toContain('no budget with this name');
	},
);

test('filter rules go to a filter guardrail only', async () => {
	const args = { guardrail_id: 'g1', patterns: [], blocked_words: [] };
	replies = [json({ litellm_params: { guardrail: 'presidio' } })];
	const error = await failure(send(options, 'guardrails.setFilterRules', args));
	expect(error.message).toContain('nothing was changed');
	expect(calls).toHaveLength(1);

	calls = [];
	replies = [json({ litellm_params: { guardrail: 'litellm_content_filter' } })];
	await send(options, 'guardrails.setFilterRules', args);
	expect(calls[1]?.body).toEqual({
		litellm_params: { patterns: [], blocked_words: [] },
	});
});

test('a text the guardrail stops is an answer, not a failure', async () => {
	const args = { guardrail_name: 'g', text: 'x' };
	replies = [
		json({ error: { message: 'Content blocked: email private' } }, 403),
	];
	expect(await send(options, 'guardrails.test', args)).toEqual({
		blocked: true,
	});
	replies = [json({ response_text: 'y' })];
	expect(await send(options, 'guardrails.test', args)).toEqual({
		blocked: false,
		text: 'y',
	});
	replies = [json({ detail: 'Guardrail g not found' }, 404)];
	await expect(
		failure(send(options, 'guardrails.test', args)),
	).resolves.toMatchObject({ status: 404 });
});

test('makes a key for a service account of a team, once', async () => {
	const args = { team_id: 't1', key: VALUE, key_alias: 'ci' };
	replies = [
		missing(),
		json({ token: HASH, key: args.key }),
		json({ info: {} }),
	];
	expect(await send(options, 'keys.createServiceAccount', args)).toEqual({
		token: HASH,
		key: '[hidden]',
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		url: expect.stringContaining('key/service-account/generate'),
		body: { ...args, key_type: 'llm_api' },
	});
	expect(
		(await failure(send(options, 'keys.createServiceAccount', args))).message,
	).toContain('none was made');
	expect(calls).toHaveLength(3);
});

test('a key with stored settings can still be read', async () => {
	replies = [json({ info: { token: HASH, config: { a: 'private' } } })];
	const reply = await send(options, 'keys.get', { key: HASH });
	expect(reply).toEqual({ info: { token: HASH, config: { a: '[hidden]' } } });
	expect(
		litellmEndpointSchemas['keys.get'].output.safeParse(reply).success,
	).toBe(true);
});

test('gives the next page of budgets and members', async () => {
	await send(options, 'budgets.list', { page: 2, page_size: 100 });
	await send(options, 'teams.listMembers', { team_id: 't1', page: 2 });
	expect(calls.map(({ url }) => url)).toEqual([
		expect.stringMatching(/budgets\?page=2&page_size=100$/),
		expect.stringMatching(/teams\/t1\/members\?page=2$/),
	]);
});

test('keeps secrets out of replies', async () => {
	replies = [
		json({
			info: {
				token: HASH,
				key_name: 'sk-...0001',
				metadata: {
					app: 'a',
					logging: [{ callback_vars: { key: 'private' } }],
				},
			},
		}),
	];
	expect(await send(options, 'keys.get', { key: HASH })).toEqual({
		info: {
			token: HASH,
			key_name: 'sk-...0001',
			metadata: { app: 'a', logging: [{ callback_vars: '[hidden]' }] },
		},
	});
	replies = [
		json({
			data: [
				{
					model_name: 'demo',
					litellm_params: {
						model: 'openai/x',
						api_base: 'https://sam:private@h.example',
						api_key: 'private',
						extra_headers: { a: 'private' },
					},
				},
			],
		}),
	];
	expect(await send(options, 'models.listDeployments', {})).toEqual({
		data: [{ model_name: 'demo', litellm_params: { model: 'openai/x' } }],
	});
	replies = [
		json({
			credentials: [
				{
					credential_name: 'c',
					credential_values: { api_key: 'pr****te' },
					credential_info: { custom_llm_provider: 'openai', note: 'private' },
				},
			],
		}),
	];
	expect(await send(options, 'credentials.list', {})).toEqual({
		credentials: [
			{
				credential_name: 'c',
				credential_info: { custom_llm_provider: 'openai' },
			},
		],
	});
	replies = [
		json({ model_id: 'm1', litellm_params: { model: 'encrypted-private' } }),
	];
	expect(await send(options, 'models.create', { model_name: 'demo' })).toEqual({
		model_id: 'm1',
	});
});

test('keeps logins and keys out of settings and error texts', async () => {
	replies = [
		json({
			info: {
				token: HASH,
				metadata: {
					langfuse_secret_key: 'private',
					aws_secret_access_key: 'private',
					private_key: 'private',
					slack_webhook_url: 'https://hooks.example.org/private',
					redis_url: 'redis://:private@h',
					site: 'https://bob:private@h.example/x',
				},
			},
		}),
	];
	const reply = await send(options, 'keys.get', { key: HASH });
	expect(JSON.stringify(reply)).not.toContain('private"');
	expect(JSON.stringify(reply)).not.toContain('private@');
	replies = [
		json({
			data: [
				{
					error_message:
						'failed: https://sam:private@h.example/v1?api_key=private Bearer private with sk-private-0123456',
				},
			],
		}),
	];
	const checks = await send(options, 'health.listChecks', {});
	expect(checks).toEqual({
		data: [
			{
				error_message:
					'failed: https://[hidden]@h.example/v1?api_key=[hidden] Bearer [hidden] with [hidden]',
			},
		],
	});
});

test('a value that was hidden cannot be saved', async () => {
	const error = await failure(
		send(options, 'teams.update', { team_id: 't1', team_alias: '[hidden]' }),
	);
	expect(error.message).toContain('cannot be saved');
	expect(calls).toHaveLength(0);
});

test('the request log leaves the texts out and reads the time in UTC', async () => {
	replies = [
		json({
			total: 1,
			data: [
				{
					request_id: 'r1',
					messages: 'private',
					response: 'private',
					api_key: 'sk-not-a-hash-0123456789',
					metadata: {
						user_api_key_alias: 'reports',
						error_information: { error_code: '429', error_message: 'private' },
					},
				},
			],
		}),
	];
	expect(
		await send(options, 'spend.listRequests', {
			start_date: '2026-12-01T02:00:00+02:00',
			end_date: '2026-12-02T00:00:00Z',
		}),
	).toEqual({
		total: 1,
		data: [
			{
				request_id: 'r1',
				api_key: '[hidden]',
				key_alias: 'reports',
				error_code: '429',
			},
		],
	});
	const sent = new URLSearchParams(calls[0]?.url.split('?')[1]);
	expect(sent.get('start_date')).toBe('2026-12-01 00:00:00');
	expect(sent.get('end_date')).toBe('2026-12-02 00:00:00');
});

// The request bodies LiteLLM's own reference shows, where our operation takes the same fields.
const theirs: [Id, object][] = [
	['keys.update', { key: HASH, key_alias: 'my-key', max_budget: 100 }],
	[
		'teams.create',
		{
			team_alias: 'QA Prod Bot',
			models: ['gpt-4'],
			max_budget: 0.000000001,
			budget_duration: '1d',
		},
	],
	[
		'teams.update',
		{ team_id: '8d916b1c-510d-4894-a334-1c16a93344f5', tpm_limit: 100 },
	],
	[
		'teams.update',
		{ team_id: '8d916b1c-510d-4894-a334-1c16a93344f5', max_budget: 10 },
	],
	['teams.delete', { team_ids: ['8d916b1c-510d-4894-a334-1c16a93344f5'] }],
	['teams.block', { team_id: 'team-1234' }],
	['teams.unblock', { team_id: 'team-1234' }],
	['teams.addModels', { team_id: 'team-1234', models: ['gpt-4', 'claude-2'] }],
	['teams.removeModels', { team_id: 'team-1234', models: ['gpt-4'] }],
	[
		'teams.removeMember',
		{
			team_id: '45e3e396-ee08-4a61-a88e-16b3ce7e0849',
			user_id: 'krrish@example.org',
		},
	],
	[
		'users.setRole',
		{ user_id: 'test-litellm-user-4', user_role: 'proxy_admin_viewer' },
	],
	['users.delete', { user_ids: ['45e3e396-ee08-4a61-a88e-16b3ce7e0849'] }],
	['customers.create', { user_id: 'ishaan-jaff-3', budget_id: 'free_tier' }],
	[
		'customers.update',
		{ user_id: 'test-litellm-user-4', budget_id: 'paid_tier' },
	],
	['customers.delete', { user_ids: ['ishaan-jaff-5'] }],
];
test('takes the requests of the LiteLLM reference', () => {
	expect(theirs.length).toBeGreaterThan(10);
	for (const [id, body] of theirs)
		expect([id, inputs[id].safeParse(body).error?.issues]).toEqual([
			id,
			undefined,
		]);
});

test('refuses a budget of 0 where LiteLLM would skip it', () => {
	expect(
		inputs['customers.update'].safeParse({ user_id: 'c1', max_budget: 0 })
			.success,
	).toBe(false);
	expect(
		inputs['budgets.update'].safeParse({ budget_id: 'gold', max_budget: 0 })
			.success,
	).toBe(true);
});

test('reads a tag with the name of an error', async () => {
	for (const name of ['error', 'errors']) {
		replies = [json({ [name]: { name, description: 'Failed runs' } })];
		expect(await send(options, 'tags.get', { names: [name] })).toMatchObject({
			[name]: { name },
		});
	}
});

test('looks through a long text without delay', async () => {
	const time = async (note: string) => {
		replies = [json({ note })];
		const start = performance.now();
		await send(options, 'teams.get', { team_id: 't1' });
		return performance.now() - start;
	};
	const size = 100_000;
	await time('x'.repeat(size));
	for (const part of ['://a:b', '://', '?key', '&a-key-', 'Bearer ', 'sk-']) {
		const plain = await time('x'.repeat(size));
		expect((await time(part.repeat(size / part.length))) - plain).toBeLessThan(
			100,
		);
	}
	for (const start of ['?', '://a:', 'sk-'])
		expect(
			(await time(start + 'key'.repeat(size / 3))) -
				(await time('x'.repeat(size))),
		).toBeLessThan(100);
});

test('hides a key in an address inside another address', async () => {
	replies = [
		json({
			note: 'see https://a.example/go?url=https://b.example/v1?api_key=private&page=2, https://a.example/?api_key=private?token=private and ?api_key=&page=3',
		}),
	];
	expect(await send(options, 'teams.get', { team_id: 't1' })).toEqual({
		note: 'see https://a.example/go?url=https://b.example/v1?api_key=[hidden]&page=2, https://a.example/?api_key=[hidden] and ?api_key=&page=3',
	});
});
