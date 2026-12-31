import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import type { routes } from './endpoints/routes';
import { manychat } from './index';

type Fixture = {
	op: keyof typeof routes;
	path: string;
	args: { body?: object };
	method: string;
	status: number;
	risk: string;
	query: Record<string, string | number | string[]>;
	// One table covers unrelated responses. Each endpoint parses its own fixture.
	reply: unknown;
};
const cases: Fixture[] = require('./wire.json');
const key = randomBytes(24).toString('hex');
const plugin = manychat({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).manychat.api;
const wire = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => wire.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => wire.mockRestore());
// The operation name comes from JSON, so its result cannot be typed
// until the matching endpoint validates the provider response.
async function invoke(id: string, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing group');
	// A dynamic group lookup may return a non-object.
	const tree: unknown = Reflect.get(api, group);
	if (!tree || typeof tree !== 'object')
		throw new Error('Expected operation group');
	// A fixture-supplied name is not guaranteed to select a callable member.
	const method: unknown = Reflect.get(tree, action);
	if (typeof method !== 'function') throw new Error('Missing operation');
	return method(args);
}
it('checks every endpoint and uses a read for connection verification', () => {
	expect(Object.keys(endpointSchemas).sort()).toEqual(
		cases.map((t) => t.op).sort(),
	);
	expect(endpointMeta['page.getInfo'].riskLevel).toBe('read');
	expect(endpointSchemas['page.getInfo'].input.safeParse({}).success).toBe(
		true,
	);
});
it.each(cases)(
	'$op sends $method to $path and validates the result',
	async (test) => {
		const { op, method, path, args, status, reply, risk } = test;
		expect(endpointMeta[op].riskLevel).toBe(risk);
		expect(
			endpointSchemas[op].input.safeParse({ ...args, apiKey: key }).success,
		).toBe(false);
		expect(endpointSchemas[op].output.safeParse(null).success).toBe(false);
		wire.mockResolvedValueOnce(
			status === 204
				? new Response(null, { status })
				: Response.json(reply, { status }),
		);
		const result = await invoke(op, args);
		expect(result).toEqual(reply);
		expect(wire).toHaveBeenCalledTimes(1);
		const [location, init] = wire.mock.calls[0]!;
		const url = new URL(String(location));
		expect(url.origin + url.pathname).toBe('https://api.manychat.com' + path);
		expect(url.toString()).not.toContain(key);
		for (const [field, value] of Object.entries(test.query))
			expect(url.searchParams.getAll(field)).toEqual(
				Array.isArray(value) ? value.map(String) : [String(value)],
			);
		expect(init).toMatchObject({
			method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe('Bearer ' + key);
		if (args.body !== undefined)
			expect(JSON.parse(String(init?.body))).toEqual(args.body);
		else expect(init?.body).toBeUndefined();
	},
);
it('keeps provider failures and credentials out of errors and never retries an uncertain write', async () => {
	const item = cases.find((x) => x.risk !== 'read')!;
	wire.mockResolvedValueOnce(new Response(key, { status: 503 }));
	try {
		await invoke(item.op, item.args);
		throw new Error('Expected a provider error');
	} catch (err) {
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status: 503 });
		expect(JSON.stringify(err) + String(err)).not.toContain(key);
	}
	expect(wire).toHaveBeenCalledTimes(1);
});
it('fails closed on malformed success and surfaces long rate limits', async () => {
	wire
		.mockResolvedValueOnce(Response.json(null))
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '80' } }),
		);
	await expect(api.page.getInfo({})).rejects.toThrow();
	await expect(api.page.getInfo({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 80000,
	});
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries a short read throttle once', async () => {
	const t = cases.find((x) => x.op === 'page.getInfo')!;
	wire
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(t.reply));
	await expect(api.page.getInfo({})).resolves.toEqual(t.reply);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not fall back to factory credentials for explicit accounts or tenants', async () => {
	const build = plugin.keyBuilder!;
	// This fixture supplies just the tenant selection used by the key builder.
	const resolve = (context: object) =>
		build(context as Parameters<typeof build>[0], 'endpoint');
	for (const scope of [
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	])
		await expect(resolve(scope)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});

it('requires channel consent fields and rejects failed 200 responses', async () => {
	const input = endpointSchemas['subscriber.createSubscriber'].input;
	expect(
		input.safeParse({ body: { email: 'person@example.org' } }).success,
	).toBe(false);
	expect(
		input.safeParse({ body: { phone: '+12025550123', has_opt_in_sms: true } })
			.success,
	).toBe(false);
	expect(
		input.safeParse({
			body: { email: 'person@example.org', has_opt_in_email: false },
		}).success,
	).toBe(true);
	wire.mockResolvedValueOnce(Response.json({ status: 'error', message: key }));
	await expect(api.page.getInfo({})).rejects.toThrow(
		/^Manychat refused the request: \[redacted\]$/,
	);
});

it('allows either selector and rejects ambiguous or empty bulk field updates', () => {
	const fields = [
		{ field_id: 12, field_value: false },
		{ field_name: 'plan', field_value: 'free' },
	];
	const page = endpointSchemas['page.setBotFields'].input;
	expect(page.parse({ body: { fields } })).toEqual({ body: { fields } });
	expect(
		endpointSchemas['subscriber.setCustomFields'].input.safeParse({
			body: { subscriber_id: 1, fields },
		}).success,
	).toBe(true);
	for (const invalid of [
		[],
		[{ field_value: 1 }],
		[{ field_id: 12, field_name: 'plan', field_value: 1 }],
		Array(21).fill(fields[0]),
	]) {
		expect(page.safeParse({ body: { fields: invalid } }).success).toBe(false);
	}
});
it('requires exactly one lookup value and a supported field type', () => {
	const lookup = endpointSchemas['subscriber.findBySystemField'].input;
	for (const invalid of [
		{},
		{ email: ' ' },
		{ email: 'name@example.org', phone: '+12025550101' },
	])
		expect(lookup.safeParse(invalid).success).toBe(false);
	expect(lookup.safeParse({ phone: '+12025550101' }).success).toBe(true);
	expect(
		endpointSchemas['page.createBotField'].input.safeParse({
			body: { type: 'example', name: 'plan' },
		}).success,
	).toBe(false);
});

it('rejects a read whose data is malformed, and never a change Manychat confirmed', async () => {
	for (const row of cases) {
		if (!row.reply || typeof row.reply !== 'object' || !('data' in row.reply))
			continue;
		const odd = { status: 'success', data: 42 };
		wire.mockResolvedValueOnce(Response.json(odd));
		if (row.risk === 'read')
			await expect(invoke(row.op, row.args)).rejects.toMatchObject({
				status: 502,
				message: `Invalid Manychat response for ${row.op} at data.`,
			});
		else
			await expect(invoke(row.op, row.args)).resolves.toEqual({
				status: 'success',
			});
	}
});

it('accepts arrays for custom user fields and rejects them for bot fields', async () => {
	const input = { caption: 'Items', type: 'array' } as const;
	const field = {
		id: 27,
		name: input.caption,
		type: input.type,
		description: 'Item codes',
	};
	const created = { status: 'success', data: { field } };
	wire.mockResolvedValueOnce(Response.json(created));
	await expect(api.page.createCustomField({ body: input })).resolves.toEqual(
		created,
	);
	const fields = { status: 'success', data: [field] };
	expect(endpointSchemas['page.getCustomFields'].output.parse(fields)).toEqual(
		fields,
	);
	expect(
		endpointSchemas['page.createBotField'].input.safeParse({
			body: { name: field.name, type: field.type },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['page.getBotFields'].output.safeParse({
			status: 'success',
			data: [{ ...field, value: [] }],
		}).success,
	).toBe(false);
});
it('retains array values on subscriber records', async () => {
	const sample = cases.find((f) => f.op === 'subscriber.getInfo')!;
	const reply = endpointSchemas['subscriber.getInfo'].output.parse(
		sample.reply,
	);
	const field = {
		id: 28,
		name: 'Items',
		type: 'array',
		description: 'Item codes',
		value: ['A', 'B'],
	};
	const record = { ...reply, data: { ...reply.data, custom_fields: [field] } };
	wire.mockResolvedValueOnce(Response.json(record));
	await expect(api.subscriber.getInfo({ subscriber_id: 1 })).resolves.toEqual(
		record,
	);
});
it('preserves the supplied bulk field name while rejecting blank selectors', async () => {
	const fields = [{ field_name: ' plan ', field_value: 2 }];
	const input = { body: { fields } };
	wire.mockResolvedValueOnce(Response.json({ status: 'success' }));
	await api.page.setBotFields(input);
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(input.body);
	expect(
		endpointSchemas['subscriber.setCustomFields'].input.safeParse({
			body: {
				subscriber_id: 1,
				fields: [{ field_name: '  ', field_value: 2 }],
			},
		}).success,
	).toBe(false);
});
it('reads a page and a contact that have no value for most fields', async () => {
	const page = {
		status: 'success',
		data: {
			id: 7,
			name: 'Sample store',
			category: null,
			avatar_link: 'https://example.org/store.png',
			username: null,
			about: null,
			description: null,
			is_pro: true,
			timezone: 'UTC',
		},
	};
	wire.mockResolvedValueOnce(Response.json(page));
	await expect(api.page.getInfo({})).resolves.toEqual(page);

	const contact = {
		status: 'success',
		data: { id: '1', first_name: 'Ada', phone: null, email: null, tags: [] },
	};
	wire.mockResolvedValueOnce(Response.json(contact));
	await expect(api.subscriber.getInfo({ subscriber_id: 1 })).resolves.toEqual(
		contact,
	);
});
it('keeps every digit of an Instagram id', async () => {
	wire.mockResolvedValueOnce(
		new Response(
			'{"status":"success","data":{"id":"1","ig_id":17841400000000123,"custom_fields":[{"id":3,"name":"n","type":"number","value":10000000000000000}]}}',
		),
	);
	await expect(
		api.subscriber.getInfo({ subscriber_id: 1 }),
	).resolves.toMatchObject({
		data: {
			ig_id: '17841400000000123',
			// A number someone stored stays a number.
			custom_fields: [{ id: 3, value: 1e16 }],
		},
	});
});
it('returns an empty list when a lookup finds nobody', async () => {
	const none = { status: 'success', data: [] };
	wire.mockResolvedValueOnce(Response.json(none));
	await expect(
		api.subscriber.findBySystemField({ phone: '+12025550101' }),
	).resolves.toEqual(none);
});
it('reads an optional field in an unusual form as null, and keeps the rest', async () => {
	for (const [data, kept] of [
		[
			{ id: null, name: 'Shop', is_pro: 1, category: ['Retail'] },
			{ id: null, name: 'Shop', is_pro: null, category: null },
		],
		[
			{ name: 'Shop', timezone: { name: 'UTC' } },
			{ name: 'Shop', timezone: null },
		],
	]) {
		wire.mockResolvedValueOnce(Response.json({ status: 'success', data }));
		await expect(api.page.getInfo({})).resolves.toEqual({
			status: 'success',
			data: kept,
		});
	}
});
it.each([
	['subscriber.getInfo', { subscriber_id: 1 }],
	['subscriber.findBySystemField', { email: 'ada@example.org' }],
])('does the same for a contact, which needs an id (%s)', async (op, args) => {
	const tags = [{ id: 2, name: 'vip' }];
	wire.mockResolvedValueOnce(
		Response.json({
			status: 'success',
			data: { id: 1, timezone: 3, phone: { number: 1 }, tags },
		}),
	);
	await expect(invoke(op, args)).resolves.toEqual({
		status: 'success',
		data: { id: 1, timezone: null, phone: null, tags },
	});
	for (const data of [{ first_name: 'Ada' }, { id: { odd: key } }, 'none']) {
		wire.mockResolvedValueOnce(Response.json({ status: 'success', data }));
		await expect(invoke(op, args)).rejects.toMatchObject({
			status: 502,
			message: `Invalid Manychat response for ${op} at data.`,
		});
	}
});
it('never reads a list it does not understand as an empty one', async () => {
	// `unknown` because the first reply is wrong on purpose.
	const contact = (custom_fields: unknown) => ({
		status: 'success',
		data: [{ id: 1, custom_fields }],
	});
	wire.mockResolvedValueOnce(Response.json(contact(4)));
	await expect(api.subscriber.findByName({ name: 'Ada' })).rejects.toThrow(
		'Invalid Manychat response for subscriber.findByName at data.0.custom_fields.',
	);
	const known = contact([{ id: 3, name: 'n', type: 'a new type', value: 1 }]);
	wire.mockResolvedValueOnce(Response.json(known));
	await expect(api.subscriber.findByName({ name: 'Ada' })).resolves.toEqual(
		known,
	);
});
it('does not take an empty or unreadable reply for a confirmed change', async () => {
	for (const body of ['', '<html></html>', '{"ok":true}']) {
		wire.mockResolvedValueOnce(new Response(body));
		await expect(
			api.subscriber.addTag({ body: { subscriber_id: 1, tag_id: 2 } }),
		).rejects.toMatchObject({
			status: 502,
			message: 'Invalid Manychat response. Verify the result before retrying.',
		});
	}
});
it('names the field a read lacks, and never its value', async () => {
	wire.mockResolvedValueOnce(
		Response.json({ status: 'success', data: [{ id: 7, name: { odd: key } }] }),
	);
	await expect(api.page.getTags({})).rejects.toMatchObject({
		status: 502,
		message: 'Invalid Manychat response for page.getTags at data.0.name.',
	});
});
it.each([
	[401, 'Wrong token', 401, 'Manychat request failed (401): Wrong token'],
	[
		400,
		'Validation error',
		400,
		'Manychat request failed (400): Validation error',
	],
	// Manychat can also refuse with a 200.
	[200, 'Upgrade to Pro', 422, 'Manychat refused the request: Upgrade to Pro'],
])(
	"passes on Manychat's words for a refusal (%i)",
	async (sent, words, status, message) => {
		wire.mockResolvedValueOnce(
			Response.json({ status: 'error', message: words }, { status: sent }),
		);
		await expect(api.page.getInfo({})).rejects.toMatchObject({
			status,
			message,
			body: { error: { message } },
		});
	},
);
it('says which part of a request Manychat refused, without private details', async () => {
	wire.mockResolvedValueOnce(
		Response.json(
			{
				status: 'error',
				message: 'Validation error',
				details: {
					messages: [
						{
							message: `Contact ada@example.org, +1 202 555 0123, +12025550123x42, ${key}`,
						},
					],
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.subscriber.addTag({ body: { subscriber_id: 1, tag_id: 2 } }),
	).rejects.toMatchObject({
		message:
			'Manychat request failed (400): Validation error Contact [redacted], [redacted], [redacted], [redacted]',
	});
});
it('reads a refusal that lists its reasons by field, the warning first', async () => {
	// What Manychat sent for a real account that may not import emails.
	wire.mockResolvedValueOnce(
		Response.json(
			{
				status: 'error',
				message: 'Validation error',
				details: {
					messages: {
						phone_number: { message: ['Fill in Phone or Email'] },
						warning: { message: 'Permission denied to import email.' },
					},
				},
			},
			{ status: 400 },
		),
	);
	await expect(
		api.subscriber.createSubscriber({
			body: { email: 'ada@example.org', has_opt_in_email: true },
		}),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Manychat request failed (400): Validation error Permission denied to import email. Fill in Phone or Email',
	});
});
it('tells a caller what is wrong with its input before anything is sent', async () => {
	// The wrong input is the point of this test.
	await expect(
		invoke('subscriber.addTag', { body: { subscriber: 1, tag_id: 2 } }),
	).rejects.toThrow(/subscriber_id/);
	expect(wire).not.toHaveBeenCalled();
});
it('says that an unanswered change may have happened', async () => {
	await expect(
		api.subscriber.addTag({ body: { subscriber_id: 1, tag_id: 2 } }),
	).rejects.toMatchObject({
		status: 504,
		message: 'Manychat did not answer. Verify the result before retrying.',
	});
});
