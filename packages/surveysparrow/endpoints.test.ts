import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import {
	surveysparrowEndpointSchemas as schemas,
	surveysparrow,
} from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	// Every operation takes its own fields. Its input schema checks them when the test calls it.
	args: Record<string, unknown>;
	// Every operation has its own reply, which its output schema checks.
	response: unknown;
	// What the caller gets, where the plugin leaves a part of the reply out. Its shape differs per operation too.
	expected?: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	sent?: string;
	type?: string | null;
	accept?: string;
	file?: string;
	form?: Record<string, string>;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture', region: 'us' };
const plugin = surveysparrow({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.surveysparrow.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.file
			? new Response(Buffer.from(t.file, 'base64'), { status: t.status })
			: t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.expected === undefined ? t.response : t.expected);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe(t.accept ?? 'application/json');
	expect(headers.get('content-type')).toBe(
		t.type !== undefined
			? t.type
			: t.args.body === undefined
				? null
				: 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	if (t.form) {
		if (!(init?.body instanceof FormData)) throw new Error('Expected a form');
		expect(
			Object.fromEntries(
				[...init.body].map(([k, v]) => [
					k,
					typeof v === 'string' ? v : v.name + ' ' + v.type + ' ' + v.size,
				]),
			),
		).toEqual(t.form);
	} else if (t.sent !== undefined) expect(String(init?.body)).toBe(t.sent);
	else
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			t.args.body,
		);
});
const first = wire.find((t) => t.id === 'surveys.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: 'slow_down', message: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_region: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('uses the host of the data center, and takes a pasted API address', async () => {
	const mock = intercept();
	for (const [region, host] of [
		['eu', 'eu-api'],
		['uk', 'eu-ln-api'],
		['Sydney', 'ap-sy-app'],
		['https://me-api.surveysparrow.com/', 'me-api'],
		['us', 'api'],
	]) {
		mock.mockResolvedValueOnce(Response.json({ data: [] }));
		await createCorsair({
			plugins: [surveysparrow({ key: 'fixture', region })],
		}).surveysparrow.api.surveys.list({});
		expect(String(mock.mock.calls.at(-1)![0])).toBe(
			'https://' + host + '.surveysparrow.com/v3/surveys',
		);
	}
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await createCorsair({
		plugins: [surveysparrow({ key: 'fixture' })],
	}).surveysparrow.api.surveys.list({});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://api.surveysparrow.com/v3/surveys',
	);
	await expect(
		createCorsair({
			plugins: [surveysparrow({ key: 'fixture', region: 'evil.example.org' })],
		}).surveysparrow.api.surveys.list({}),
	).rejects.toThrow('region');
});
it('masks webhook secrets and refuses to save the mask', async () => {
	const mock = intercept();
	const hook = {
		id: 1,
		url: 'https://me:pa@ss@example.com/hook?token=abc',
		headers: [{ key: 'Authorization', value: 'Bearer abc' }],
		payload: { token: '{answer}' },
	};
	mock.mockResolvedValueOnce(Response.json({ data: [hook] }));
	const url = 'https://example.com/***';
	expect(await call('webhooks.list', {})).toEqual({
		data: [{ ...hook, url, headers: [{ key: 'Authorization', value: '***' }] }],
	});
	mock.mockResolvedValueOnce(
		Response.json({
			count: 1,
			events: [
				{
					id: 1,
					event: 'SURVEY_CREATED',
					url: hook.url,
					http_method: 'POST',
					headers: { Authorization: 'Bearer abc' },
				},
			],
		}),
	);
	expect(await call('auditLogs.listSubscriptions', {})).toMatchObject({
		events: [{ url, headers: { Authorization: '***' } }],
	});
	await expect(
		call('webhooks.update', { id: 1, body: { url } }),
	).rejects.toThrow('url');
	await expect(
		call('webhooks.update', {
			id: 1,
			body: { headers: [{ key: 'Authorization', value: '***' }] },
		}),
	).rejects.toThrow('headers');
});
it('never starts workflows or shares from the quiet operations', async () => {
	const answers = [{ question_id: 1, answer: '9' }];
	await expect(
		call('responses.create', {
			body: { survey_id: 1, answers, trigger_workflow: true },
		}),
	).rejects.toThrow('Invalid SurveySparrow');
	await expect(
		call('responses.importMany', {
			body: { survey_id: 1, responses: [{ answers, trigger_workflow: true }] },
		}),
	).rejects.toThrow('Invalid SurveySparrow');
	await expect(
		call('contacts.update', { id: 1, body: { unsubscribed: false } }),
	).rejects.toThrow('Invalid SurveySparrow');
	await expect(
		call('folders.create', { body: { name: 'x', visibility: 'ALL' } }),
	).rejects.toThrow('Invalid SurveySparrow');
});
it('shows only the host of an address, however it is written', async () => {
	const mock = intercept();
	for (const url of [
		'https://example.com\\secret/path',
		'https://a:b@c@example.com/x',
		'https://a:b/c@example.com',
		'https://example.com?k=p@ss',
	]) {
		mock.mockResolvedValueOnce(Response.json({ data: [{ id: 1, url }] }));
		const { data } = (await call('webhooks.list', {})) as {
			data: { url: string }[];
		};
		expect(['https://example.com/***', 'https://a/***', '***']).toContain(
			data[0]!.url,
		);
	}
});
it('keeps custom answers whole, whatever their keys are called', async () => {
	const variables = {
		secret: 's',
		token: 't',
		webhook_url: 'https://example.com/?a=b',
	};
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ data: { id: 1, variables } }));
	expect(await call('responses.get', { id: 1, survey_id: 2 })).toMatchObject({
		data: { variables },
	});
});
it('takes the values the reference allows', async () => {
	const mock = intercept();
	for (const [type, rating_scale] of [
		['Rating', 1],
		['Rating', 5],
		['GroupRating', 10],
	]) {
		mock.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
		await call('questions.create', {
			body: {
				survey_id: 1,
				question: {
					text: 'How was it?',
					type,
					properties: { data: { rating_scale } },
				},
			},
		});
	}
	for (const [type, rating_scale] of [
		['Rating', 10],
		['GroupRating', 2],
	])
		await expect(
			call('questions.create', {
				body: {
					survey_id: 1,
					question: {
						text: 'How was it?',
						type,
						properties: { data: { rating_scale } },
					},
				},
			}),
		).rejects.toThrow('Invalid SurveySparrow');
	mock.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
	await call('tickets.update', { id: 1, body: { parent_ticket_id: null } });
	expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual({
		parent_ticket_id: null,
	});
});
it('respects the survey limit unless told otherwise', async () => {
	const mock = intercept();
	const share = {
		survey_id: 1,
		name: 'x',
		type: 'EMAIL',
		mode: 'BLAST',
		contact_list_ids: [5],
	};
	const sent = async (id: Id, args: object) => {
		mock.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
		await call(id, args);
		return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
	};
	expect(await sent('channels.create', { body: share })).toMatchObject({
		ignore_throttled_contacts: false,
	});
	expect(
		await sent('channels.create', {
			body: { ...share, ignore_throttled_contacts: true },
		}),
	).toMatchObject({ ignore_throttled_contacts: true });
	expect(
		await sent('channels.update', {
			id: 1,
			body: { survey_id: 1, mode: 'BLAST', name: 'x' },
		}),
	).toMatchObject({ ignore_throttled_contacts: false });
});
it('never sends a survey sooner, or to someone else, than asked', async () => {
	const share = {
		survey_id: 1,
		name: 'x',
		type: 'EMAIL',
		mode: 'BLAST',
		contact_list_ids: [5],
	};
	const schedule = { frequency: 'WEEKLY', config: { h: [9], m: [0], d: [1] } };
	for (const body of [
		{ ...share, mode: undefined, schedule },
		{ ...share, schedule },
		{ ...share, mode: 'RECURRING' },
		{ ...share, mode: 'RELATIVE_RECURRING', schedule },
		{ ...share, contact_list_ids: undefined },
		{ ...share, contact_list_ids: undefined, contacts: [{}] },
		{ ...share, send_after_date: '2020-01-01T09:00:00Z' },
		{ ...share, send_after_date: '2099-01-01T09:00:00' },
		{ ...share, send_after_date: '2099-02-30T09:00:00Z' },
	])
		await expect(call('channels.create', { body })).rejects.toThrow(
			'Invalid SurveySparrow',
		);
	for (const more of [
		{ contacts: [{ email: 'a@example.com' }] },
		{ contact_list_ids: [5] },
		{ email: { subject: 'x' } },
	])
		await expect(
			call('channels.update', {
				id: 1,
				body: { survey_id: 1, link: {}, ...more },
			}),
		).rejects.toThrow('mode');
	const mock = intercept();
	for (const reply of [
		{ data: { id: 1, type: 'EMAIL' } },
		{ data: { id: 1, type: 'SMS' } },
		{ data: { id: 1 } },
		{ data: {} },
	]) {
		const before = mock.mock.calls.length;
		mock.mockResolvedValueOnce(Response.json(reply));
		await expect(
			call('channels.update', {
				id: 1,
				body: { survey_id: 1, name: 'x', link: {} },
			}),
		).rejects.toThrow('Nothing was changed');
		expect(mock.mock.calls.length - before).toBe(1);
		expect(mock.mock.calls.at(-1)![1]?.method).toBe('GET');
	}
	mock
		.mockResolvedValueOnce(Response.json({ data: { id: 1, type: 'LINK' } }))
		.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
	await call('channels.update', { id: 1, body: { survey_id: 1, name: 'x' } });
	expect(mock.mock.calls.at(-1)![1]?.method).toBe('PUT');
	mock.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
	mock.mockResolvedValueOnce(Response.json({ data: { id: 1 } }));
	await call('channels.create', {
		body: { ...share, mode: 'RECURRING', schedule },
	});
	await call('channels.create', {
		body: { ...share, send_after_date: '2099-01-01T09:00:00+02:00' },
	});
});
it('reads the expiry of a personal link the way it was meant', () => {
	const ok = (extra: object) =>
		schemas['channels.createUniqueLinks'].input.safeParse({
			body: { survey_id: 1, channel_id: 2, contact_ids: [3], ...extra },
		}).success;
	expect(ok({ expires_at: 30, expiry_type: 'relative' })).toBe(true);
	expect(ok({ expires_at: '2099-01-31', expiry_type: 'absolute' })).toBe(true);
	expect(ok({ expires_at: '2099-01-31' })).toBe(true);
	expect(
		ok({ contacts: [{ email: 'a@example.com', expires_at: '2099-01-31' }] }),
	).toBe(true);
	expect(
		ok({
			contacts: [{ email: 'a@example.com', expires_at: 30 }],
			expiry_type: 'relative',
		}),
	).toBe(true);
	for (const extra of [
		{ expires_at: 30 },
		{ expires_at: 30, expiry_type: 'absolute' },
		{ expires_at: '2099-01-31', expiry_type: 'relative' },
		{ contacts: [{ email: 'a@example.com', expires_at: 30 }] },
	])
		expect(ok(extra)).toBe(false);
});
it('refuses inputs that would lose data or mention someone by accident', async () => {
	const refused: [Id, object][] = [
		['responses.update', { id: 1, body: { survey_id: 1, answers: [] } }],
		['responses.create', { body: { survey_id: 1, answers: [] } }],
		['responses.importMany', { body: { survey_id: 1, responses: [] } }],
		[
			'employee360.updateEvaluators',
			{ survey_id: 1, subject_id: 1, body: { evaluators: [] } },
		],
		['tickets.addNote', { id: 1, body: 'Ask @jane@example.com' }],
		['contacts.update', { id: 1, body: { email: '' } }],
		['translations.update', { survey_id: 1, language_code: 'fr' }],
		[
			'surveys.updateSettings',
			{ id: 1, body: { settings: { response_limit: 0 } } },
		],
		[
			'auditLogs.subscribe',
			{
				body: {
					events: [{ name: 'SURVEY_CREATED' }],
					http_method: 'POST',
					url: 'https://example.com',
					headers: { a: '***' },
				},
			},
		],
		[
			'webhooks.create',
			{
				body: { survey_id: 1, url: 'http://example.com', http_method: 'POST' },
			},
		],
	];
	for (const [id, args] of refused)
		await expect(call(id, args)).rejects.toThrow('Invalid SurveySparrow');
});
it('takes a refusal inside a success reply as a failure', async () => {
	for (const id of [
		'questions.create',
		'responses.addAnswers',
		'users.create',
		'employee360.invite',
	] as const)
		for (const body of [
			{ success: false, message: 'private' },
			{ errors: ['private'] },
		]) {
			const mock = intercept();
			mock.mockResolvedValueOnce(Response.json(body));
			await expect(
				call(id, wire.find((t) => t.id === id)!.args),
			).rejects.toThrow('invalid request 400');
		}
});
it('refuses dates that do not exist', async () => {
	await expect(
		call('responses.list', { survey_id: 1, 'date.gte': '2026-02-30' }),
	).rejects.toThrow('Invalid SurveySparrow');
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'surveys.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ error: 'bad_token' }, { status: 401 }),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			!schemas[t.id].output.safeParse([[]]).success &&
			![
				'sections.remove',
				'variables.remove',
				'contacts.remove',
				'contactLists.remove',
				'channels.remove',
				'reminders.remove',
				'responses.remove',
				'tickets.remove',
				'users.remove',
				'auditLogs.unsubscribe',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'sections.remove',
			'variables.remove',
			'contacts.remove',
			'contactLists.remove',
			'channels.remove',
			'reminders.remove',
			'responses.remove',
			'tickets.remove',
			'users.remove',
			'auditLogs.unsubscribe',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
	// Outseta-style: a blank reply is fine, and JSON is passed on.
	for (const t of writes.filter((t) =>
		[
			'questions.create',
			'sections.create',
			'sections.update',
			'responses.addAnswers',
			'responses.update',
			'employee360.invite',
			'employee360.updateEvaluators',
			'users.create',
		].includes(t.id),
	))
		expect(await reply(t, '')).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'sections.remove')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name!]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(0);
	expect(mock.mock.calls).toHaveLength(before);
});
