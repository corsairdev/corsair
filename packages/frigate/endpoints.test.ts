import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { frigate, frigateEndpointSchemas } from './index';
import type { Raw, Route } from './transport';

type Id = keyof typeof frigateEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, Raw>;
	method: string;
	url: string;
	// Request and reply bodies differ per operation.
	body: Raw;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: Raw;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: Raw;
	risk: string;
	/** Every request of an operation that takes several or builds its own. The case itself shows the one that counts. */
	steps?: Step[];
};
type Step = Pick<Case, 'method' | 'url' | 'body' | 'accept' | 'status'> & {
	// Reply bodies differ per operation. A reply that is no JSON is text, or bytes as base64.
	response?: Raw;
	text?: string;
	base64?: string;
	headers?: Record<string, string>;
};
// wire.json is made from the API reference, not from the plugin's routes.
const every: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const wire = every.filter((c) => !c.steps);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: Raw; output?: Raw }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = {
	baseUrl: 'https://frigate.example.org',
	username: 'robin',
	key: 'fixture-pass',
};
const plugin = frigate({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).frigate
	.api as unknown as Record<
	string,
	Record<string, (args: Raw) => Promise<Raw>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: Raw) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.fn<Promise<Response>, Parameters<typeof fetch>>();
// Signing in is answered here, so that each test sees only its own call.
const door = jest
	.spyOn(globalThis, 'fetch')
	.mockImplementation(async (url, init) =>
		String(url).endsWith('/api/login')
			? new Response(null, {
					headers: {
						'Set-Cookie': 'frigate_token=fixture.token.sign; HttpOnly; Path=/',
					},
				})
			: mock(url, init),
	);
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	door.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') {
		try {
			return JSON.parse(body);
		} catch {
			return body;
		}
	}
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: Raw): Raw[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

const isPlain = (c: Pick<Case, 'accept' | 'response'>) =>
	typeof c.response === 'string' && c.accept !== 'application/json';
const answer = (c: Case | Step) =>
	new Response(
		'base64' in c
			? Buffer.from(String(c.base64), 'base64')
			: 'text' in c
				? c.text
				: c.response === null
					? null
					: 'risk' in c && isPlain(c)
						? String(c.response)
						: JSON.stringify(c.response),
		{
			status: c.status,
			headers: 'headers' in c ? c.headers : { 'Content-Type': c.accept },
		},
	);

it.each(wire)('$id sends $method $url', async (c) => {
	const plain = isPlain(c);
	mock.mockResolvedValueOnce(answer(c));
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	const wanted = new URL(c.url);
	expect(url.origin + url.pathname).toBe(wanted.origin + wanted.pathname);
	expect([...url.searchParams].sort()).toEqual([...wanted.searchParams].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture.token.sign',
		'X-Cache-Bypass': '1',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(every.map((c) => c.id).sort()).toEqual(
		Object.keys(frigateEndpointSchemas).sort(),
	);
});

it.each(every.filter((c) => c.steps))(
	'$id sends its requests in order',
	async (c) => {
		const steps = c.steps!;
		// The time and the waits between two requests are fixed here.
		const now = globalThis.setTimeout;
		const fixed = [
			jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000),
			jest
				.spyOn(globalThis, 'setTimeout')
				.mockImplementation((then: () => void) => now(then, 0)),
		];
		for (const step of steps) mock.mockResolvedValueOnce(answer(step));
		try {
			const reply = await call(c.id, c.args);
			expect(reply).toEqual(c.expected);
		} finally {
			for (const one of fixed) one.mockRestore();
		}
		expect(
			await Promise.all(
				mock.mock.calls.map(async ([url, init]) => ({
					method: init?.method,
					url: String(url),
					body: await sent(init),
					accept: new Headers(init?.headers).get('Accept'),
				})),
			),
		).toEqual(
			steps.map(({ method, url, body, accept }) => ({
				method,
				url,
				body,
				accept,
			})),
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	},
);

const writes = ({ method }: { method: string }) => method !== 'GET';
it.each(every.filter((c) => c.risk !== 'read' && c.steps?.some(writes)))(
	'$id says no only while nothing was done',
	async (c) => {
		const steps = c.steps!;
		const first = steps.findIndex(writes);
		const now = globalThis.setTimeout;
		let clock = 1_800_000_000_000;
		const fixed = [
			jest.spyOn(Date, 'now').mockImplementation(() => (clock += 1000)),
			jest
				.spyOn(globalThis, 'setTimeout')
				.mockImplementation((then: () => void) => now(then, 0)),
		];
		try {
			// From one step on, everything fails: the line breaks, or the server refuses.
			for (let at = first; at < steps.length; at++)
				for (const refuses of at === first ? [false] : [false, true]) {
					mock.mockReset();
					mock.mockImplementation(async () => {
						if (refuses) return Response.json({}, { status: 403 });
						throw new TypeError('fetch failed');
					});
					for (const step of steps.slice(0, at))
						mock.mockResolvedValueOnce(answer(step));
					const error = await call(c.id, c.args).then(
						() => undefined,
						(e) => e,
					);
					// A status from 400 to 499 would say that nothing was done.
					expect({ at, refuses, error: !!error }).toEqual({
						at,
						refuses,
						error: true,
					});
					expect({
						at,
						refuses,
						status: error.status,
						message: error.message,
					}).toEqual({
						at,
						refuses,
						status: undefined,
						message: expect.stringContaining('Frigate'),
					});
					if (at === first) expect(error?.message).toContain('Check');
				}
		} finally {
			for (const one of fixed) one.mockRestore();
		}
	},
	30_000,
);

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = frigateEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
		// Some callers check the arguments before the operation checks them again.
		expect(schema.safeParse(parsed.data).error).toBeUndefined();
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	const tried = new Set<string>();
	for (const c of every) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		)) {
			tried.add(c.id);
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a%2Fb',
				'a%252Fb',
				'a?b',
				'a#b',
				// The name of a person can have a space, which goes out as %20.
				...(c.id.startsWith('faces.') ? [' a'] : ['a b']),
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
		}
	}
	// A name that no example has would check nothing.
	expect([...tried].sort()).toEqual(Object.keys(PATHS).sort());
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes no odd answer to a change for its result', async () => {
	const odd = [
		{},
		{ status: 'rejected' },
		{ message: 'Not saved' },
		false,
		0,
		'Failed',
	];
	for (const c of every.filter((v) => v.risk !== 'read')) {
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = frigateEndpointSchemas[c.id].output;
		expect(odd.filter((body) => schema.safeParse(body).success)).toEqual([]);
	}
	for (const c of wire.filter(
		(v) => v.risk !== 'read' && !(routes[v.id] as Route).empty,
	))
		for (const body of odd) {
			mock.mockResolvedValueOnce(Response.json(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'the username or the password was refused'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockImplementation(
			async () => new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		// The body has our own words as well, and nothing of the reply.
		expect(error).toMatchObject({
			status,
			body: { message: expect.stringContaining(words) },
		});
		expect(error!.message).toContain(words);
		expect(JSON.stringify([error!.message, error])).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error).toMatchObject({
			body: { message: expect.stringContaining('Check the outcome') },
		});
		// A status could say that nothing was done.
		expect(error).not.toHaveProperty('status');
		expect(JSON.stringify([error.message, error])).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_base_url: async () => 'https://a.example',
			get_username: async () => 'Zoë Lee',
			get_api_key: async () => 'pass wörd',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({
		username: 'Zoë Lee',
		key: 'pass wörd',
	});
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	// The address is good here, so only the key can be at fault.
	await expect(
		build({
			hasExplicitAccount: false,
			keys: {
				get_base_url: async () => 'https://a.example',
				get_username: async () => 'robin',
				get_api_key: async () => 'a\nb',
			},
		}),
	).rejects.toThrow('api_key');
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'users.delete': ['username'],
	'users.setRole': ['username'],
	'cameras.delete': ['camera'],
	'faces.addImage': ['name'],
	'faces.deleteImages': ['name'],
	'reviews.getByEvent': ['event_id'],
	'reviews.get': ['review_id'],
	'reviews.summarize': ['start_time', 'end_time'],
	'server.getLogs': ['service'],
	'cases.update': ['case_id'],
	'cases.delete': ['case_id'],
	'exports.create': ['camera', 'start_time', 'end_time'],
	'exports.get': ['export_id'],
	'events.get': ['event_id'],
	'events.keep': ['event_id'],
	'events.unkeep': ['event_id'],
	'events.setSubLabel': ['event_id'],
	'events.setPlate': ['event_id'],
	'events.setAttributes': ['event_id'],
	'events.setDescription': ['event_id'],
	'events.writeDescription': ['event_id'],
	'events.create': ['camera', 'label'],
	'events.end': ['event_id'],
	'recordings.getClip': ['camera', 'start_time', 'end_time'],
	'events.getSnapshot': ['event_id'],
	'events.getClip': ['event_id'],
	'reviews.getClip': ['review_id'],
	'motionSearch.start': ['camera'],
	'motionSearch.get': ['camera', 'job_id'],
	'motionSearch.cancel': ['camera', 'job_id'],
	'recordings.listHours': ['camera'],
	'recordings.list': ['camera'],
	'cameras.getLatestImage': ['camera'],
	'cameras.updateSettings': ['camera'],
	'cameras.setAreaEnabled': ['camera', 'kind', 'area'],
	'events.getThumbnail': ['event_id'],
	'recordings.getImage': ['camera', 'time'],
	'recordings.delete': ['start_time', 'end_time'],
	'exports.getVideo': ['export_id'],
	'exports.rename': ['export_id'],
	'faces.rename': ['name'],
};
const LISTS: readonly Id[] = [
	'labels.list',
	'labels.listSubLabels',
	'labels.listPlates',
	'recordings.listDays',
];
