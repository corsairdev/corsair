import { ApiError } from 'corsair/http';
import { agentMailBase, agentMailReason } from './client';
import type { AgentMailOperationId } from './endpoints/generated/operation-types';
import type { OpenApiSchema } from './endpoints/manifest';
import {
	agentMailOperation,
	agentMailOperationIds,
	definition,
} from './endpoints/manifest';
import { inputSchema, outputSchema } from './endpoints/openapi-schema';
import { agentmail } from './index';

const KEY = 'am_us_0123456789abcdef';
const plugin = agentmail({});
// `unknown` here and in the helpers below: one table test calls all 139
// operations, whose inputs and answers share no narrower type. The generated
// types are checked by tsc, in compat.test.ts and where the operations are used.
type Call = (ctx: unknown, input: unknown) => Promise<Record<string, unknown>>;
const endpoints = plugin.endpoints as unknown as Record<
	string,
	Record<string, Call>
>;

function context(over: Record<string, unknown> = {}) {
	return {
		key: KEY,
		options: {},
		endpoints: {},
		$getAccountId: async () => 'test',
		database: undefined,
		db: {},
		...over,
	};
}
function call(id: string, input: unknown = {}, ctx = context()) {
	const [group = '', action = ''] = id.split('.');
	const run = endpoints[group]?.[action];
	if (!run) throw new Error(`No ${id}`);
	return run(ctx, input);
}

let sent: { url: URL; init: RequestInit }[] = [];
function answer(body: unknown, status = 200, type = 'application/json') {
	global.fetch = jest.fn(async (url: string | URL, init: RequestInit = {}) => {
		sent.push({ url: new URL(String(url)), init });
		const text = typeof body === 'string' ? body : JSON.stringify(body);
		return new Response(status === 204 ? null : text, {
			status,
			headers: { 'content-type': type },
		});
	}) as unknown as typeof fetch;
}
const realFetch = global.fetch;
beforeEach(() => {
	sent = [];
});
afterEach(() => {
	global.fetch = realFetch;
	jest.restoreAllMocks();
});
const last = () => {
	const request = sent.at(-1);
	if (!request) throw new Error('Nothing was sent');
	return request;
};
const json = () => JSON.parse(String(last().init.body));

/** A value AgentMail's own description allows. */
function sample(schema: OpenApiSchema, depth = 0): unknown {
	if (schema.$ref) return sample(definition(schema.$ref), depth);
	if (schema.enum) return schema.enum[0];
	if (schema.const !== undefined) return schema.const;
	const choice = schema.oneOf?.[0] ?? schema.anyOf?.[0];
	if (choice) return sample(choice, depth);
	switch (schema.type) {
		case 'string':
			if (schema.pattern) return 'a'.repeat(schema.minLength ?? 8);
			return schema.format === 'date-time' ? '2026-12-31T00:00:00Z' : 'text';
		case 'integer':
		case 'number':
			return schema.minimum ?? 1;
		case 'boolean':
			return true;
		case 'array':
			return depth > 3 ? [] : [sample(schema.items ?? {}, depth + 1)];
	}
	if (!schema.properties) return {};
	const required = new Set(schema.required);
	return Object.fromEntries(
		Object.entries(schema.properties)
			.filter(([name]) => depth < 2 || required.has(name))
			.map(([name, value]) => [name, sample(value, depth + 1)]),
	);
}

describe('every AgentMail operation', () => {
	it.each(agentMailOperationIds)(
		'%s sends its fields where AgentMail reads them',
		async (id) => {
			const operation = agentMailOperation(id);
			const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
			const input = Object.fromEntries(
				Object.entries(operation.input.properties ?? {})
					.filter(([name]) => operation.input.required?.includes(name))
					.map(([name, schema]) => [name, sample(schema)]),
			);
			const reply = sample(operation.output);
			if (operation.response === 'empty') answer('', 204);
			else if (operation.response === 'text')
				answer('zone', 200, 'application/octet-stream');
			else answer(reply);

			const result = await call(id, input);

			expect(last().init.method).toBe(operation.method);
			expect(last().url.pathname).not.toMatch(/[{}]|%7B/);
			expect(last().url.pathname.startsWith('/v0/')).toBe(true);
			for (const [field, where, wire] of operation.fields) {
				if (input[field] === undefined) continue;
				if (where === 'path')
					expect(last().url.pathname).toContain(
						encodeURIComponent(String(input[field])),
					);
				if (where === 'body') expect(json()[wire]).toEqual(input[field]);
			}
			if (operation.response === 'empty') expect(result).toEqual({ ok: true });
			else if (operation.response === 'text')
				expect(result).toEqual({ text: 'zone' });
			else expect(result).toEqual(reply);
			expect(warn).not.toHaveBeenCalled();
		},
	);

	it('covers all 282 documented routes once', () => {
		const routes = agentMailOperationIds.flatMap((id) => {
			const { method, path, scopes } = agentMailOperation(id);
			return [path, ...Object.values(scopes ?? {})].map(
				(p) => `${method} ${p}`,
			);
		});
		// drafts.schedule shares its route with drafts.update.
		expect(new Set(routes).size).toBe(282);
		expect(routes).toHaveLength(283);
	});

	it('has metadata and schemas for each one', () => {
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(
			[...agentMailOperationIds].sort(),
		);
		for (const id of agentMailOperationIds) {
			expect(inputSchema(id)).toBeDefined();
			expect(outputSchema(id)).toBeDefined();
		}
	});
});

describe('account, pod and inbox', () => {
	beforeEach(() => answer({ count: 0, threads: [] }));

	it('uses the route for what was asked', async () => {
		await call('threads.list');
		expect(last().url.pathname).toBe('/v0/threads');
		await call('threads.list', { inbox_id: 'a@agentmail.to' });
		expect(last().url.pathname).toBe('/v0/inboxes/a%40agentmail.to/threads');
		await call('threads.list', { pod_id: 'p1', labels: ['unread', 'vip'] });
		expect(last().url.pathname).toBe('/v0/pods/p1/threads');
		expect(last().url.searchParams.getAll('labels')).toEqual(['unread', 'vip']);
	});

	it('refuses both at once, and ids that leave the route, before sending', async () => {
		await expect(
			call('threads.delete', { thread_id: 't', inbox_id: 'a', pod_id: 'p' }),
		).rejects.toMatchObject({ status: 400 });
		for (const thread_id of ['..', '.', ' '])
			await expect(call('threads.delete', { thread_id })).rejects.toMatchObject(
				{ status: 400 },
			);
		expect(sent).toHaveLength(0);
	});
});

describe('email actions', () => {
	it('asks for approval, in cautious mode, for everything that sends an email', () => {
		const meta = plugin.endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		for (const id of [
			'messages.send',
			'messages.reply',
			'messages.replyAll',
			'messages.forward',
			'drafts.send',
			'drafts.schedule',
			'forwarding.startVerification',
			'calendar.createEvent',
			'calendar.updateEvent',
			'calendar.deleteEvent',
			'calendar.respondToEvent',
			'agent.signUp',
			'agent.attachHuman',
		])
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
	});

	it('marks read by labels', async () => {
		answer({ message_id: '<m@x>', labels: ['read'] });
		await call('messages.update', {
			inbox_id: 'a@agentmail.to',
			message_id: '<m@x>',
			add_labels: ['read'],
			remove_labels: ['unread'],
		});
		expect(last().init.method).toBe('PATCH');
		expect(last().url.pathname).toBe(
			'/v0/inboxes/a%40agentmail.to/messages/%3Cm%40x%3E',
		);
		expect(json()).toEqual({ add_labels: ['read'], remove_labels: ['unread'] });
	});

	it('takes the inputs messages.send took before, and an idempotency key', async () => {
		answer({ message_id: '<m@x>', thread_id: 't' });
		await call('messages.send', {
			inbox_id: 'a@agentmail.to',
			to: 'b@example.com',
			subject: 'Hi',
			text: 'Hello',
			idempotency_key: 'order-1',
		});
		expect(json()).toEqual({
			to: 'b@example.com',
			subject: 'Hi',
			text: 'Hello',
		});
		expect(new Headers(last().init.headers).get('idempotency-key')).toBe(
			'order-1',
		);
	});

	it('keeps scheduling, which sends, apart from editing a draft', async () => {
		const send_at = '2027-01-01T00:00:00Z';
		await expect(
			call('drafts.create', { inbox_id: 'a', send_at }),
		).rejects.toThrow('unknown field send_at');
		await expect(
			call('drafts.update', { inbox_id: 'a', draft_id: 'd', send_at }),
		).rejects.toThrow('unknown field send_at');
		answer({ draft_id: 'd' });
		await call('drafts.schedule', {
			inbox_id: 'a',
			draft_id: 'd',
			send_at: null,
		});
		expect(json()).toEqual({ send_at: null });
		const meta = plugin.endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta['drafts.schedule']?.riskLevel).toBe('destructive');
		expect(meta['drafts.create']?.riskLevel).toBe('write');
	});

	it('returns what AgentMail sent when an answer differs from its description', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const odd = { message_id: '<m@x>', thread_id: 7 };
		answer(odd);
		expect(
			await call('messages.send', { inbox_id: 'a', to: 'b@example.com' }),
		).toEqual(odd);
		expect(String(warn.mock.calls[0]?.[0])).toContain('thread_id');
	});
});

describe('the local copy of messages', () => {
	const message = {
		message_id: '<m@x>',
		inbox_id: 'a@agentmail.to',
		thread_id: 't',
		labels: ['unread'],
		timestamp: '2026-12-31T00:00:00Z',
		from: 'b@example.com',
		to: ['a@agentmail.to'],
		size: 1,
		updated_at: '2026-12-31T00:00:00Z',
		created_at: '2026-12-31T00:00:00Z',
	};
	function table() {
		const rows = new Map<
			string,
			{
				data: { labels: string[]; thread_id?: string; inbox_id?: string };
			}
		>();
		return {
			rows,
			messages: {
				upsertByEntityId: async (id: string, data: { labels: string[] }) => {
					rows.set(id, { data });
					return { id };
				},
				findByEntityId: async (id: string) => rows.get(id) ?? null,
				search: async ({
					data,
				}: {
					data: { thread_id?: string; inbox_id?: string };
				}) =>
					[...rows.values()].filter((row) =>
						data.inbox_id
							? row.data.inbox_id === data.inbox_id
							: row.data.thread_id === data.thread_id,
					),
				list: async ({ limit, offset }: { limit: number; offset: number }) =>
					[...rows.values()].slice(offset, offset + limit),
				deleteByEntityId: async (id: string) => rows.delete(id),
			},
		};
	}

	it('saves what is read, follows label changes and forgets a deleted message', async () => {
		const { rows, messages } = table();
		const ctx = context({ db: { messages } });
		answer({ count: 1, messages: [message] });
		await call('messages.list', { inbox_id: 'a' }, ctx);
		expect(rows.get('<m@x>')?.data.labels).toEqual(['unread']);
		answer({ message_id: '<m@x>', labels: ['read'] });
		await call(
			'messages.update',
			{ inbox_id: 'a', message_id: '<m@x>', add_labels: 'read' },
			ctx,
		);
		expect(rows.get('<m@x>')?.data.labels).toEqual(['read']);
		answer('', 204);
		await call('messages.delete', { inbox_id: 'a', message_id: '<m@x>' }, ctx);
		expect(rows.size).toBe(0);
	});

	it('follows a change to a whole thread, and only that thread', async () => {
		const { rows, messages } = table();
		const ctx = context({ db: { messages } });
		const thread = Array.from({ length: 150 }, (_, i) => ({
			...message,
			message_id: `<${i}@x>`,
		}));
		answer({ thread_id: 't', messages: thread });
		await call('threads.get', { thread_id: 't' }, ctx);
		answer({
			thread_id: 'other',
			messages: [{ ...message, message_id: '<o@x>', thread_id: 'other' }],
		});
		await call('threads.get', { thread_id: 'other' }, ctx);
		expect(rows.size).toBe(151);

		answer({ thread_id: 't', labels: ['read'] });
		await call(
			'threads.update',
			{ thread_id: 't', add_labels: ['read'], remove_labels: ['unread'] },
			ctx,
		);
		expect(rows.get('<149@x>')?.data.labels).toEqual(['read']);
		expect(rows.get('<o@x>')?.data.labels).toEqual(['unread']);

		answer('', 204);
		await call('threads.delete', { thread_id: 't' }, ctx);
		expect([...rows.keys()]).toEqual(['<o@x>']);
	});

	it('reaches every saved message when a search of encrypted rows gives up', async () => {
		const { rows, messages } = table();
		messages.search = async () => {
			throw new Error('opened 5000 rows (maxScanRows) without finishing');
		};
		const ctx = context({ db: { messages } });
		answer({
			count: 1200,
			messages: Array.from({ length: 1200 }, (_, i) => ({
				...message,
				message_id: `<${i}@x>`,
				thread_id: i % 2 ? 't' : 'other',
			})),
		});
		await call('messages.list', { inbox_id: 'a' }, ctx);
		answer('', 204);
		await call('threads.delete', { thread_id: 't' }, ctx);
		expect(rows.size).toBe(600);
		expect(rows.has('<1199@x>')).toBe(false);
	});

	it.each([
		['the address it was deleted by is a newer one', 200, 'a@agentmail.to'],
		['the key may not read inboxes', 403, 'a@agentmail.to'],
	])(
		"forgets a deleted inbox's messages, and no other inbox's, when %s",
		async (_when, status, permanent) => {
			const { rows, messages } = table();
			const ctx = context({ db: { messages } });
			answer({
				count: 2,
				messages: [
					message,
					{ ...message, message_id: '<o@x>', inbox_id: 'other@agentmail.to' },
				],
			});
			await call('messages.list', { inbox_id: permanent }, ctx);
			sent = [];
			answer(
				status === 200
					? { inbox_id: permanent }
					: { code: 'missing_permission', message: 'Forbidden' },
				status,
			);
			const read = global.fetch;
			global.fetch = (async (url: string, init: RequestInit = {}) => {
				if (init.method === 'GET') return read(url, init);
				sent.push({ url: new URL(url), init });
				return new Response('{}', {
					status: 202,
					headers: { 'content-type': 'application/json' },
				});
			}) as typeof fetch;
			const inbox_id = status === 200 ? 'new@agentmail.to' : permanent;
			expect(await call('inboxes.delete', { inbox_id }, ctx)).toEqual({
				ok: true,
			});
			expect(sent.map(({ init }) => init.method)).toEqual(['GET', 'DELETE']);
			expect([...rows.keys()]).toEqual(['<o@x>']);
		},
	);

	it('says so when saved messages may remain after a delete', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const { rows, messages } = table();
		const ctx = context({ db: { messages } });
		answer({ count: 1, messages: [message] });
		await call('messages.list', { inbox_id: 'a@agentmail.to' }, ctx);
		global.fetch = (async (_url: string, init: RequestInit = {}) =>
			new Response('{"code":"missing_permission","message":"Forbidden"}', {
				status: init.method === 'GET' ? 403 : 202,
				headers: { 'content-type': 'application/json' },
			})) as typeof fetch;
		await call('inboxes.delete', { inbox_id: 'new@agentmail.to' }, ctx);
		expect(rows.size).toBe(1);
		expect(String(warn.mock.calls[0]?.[0])).toContain('may remain');
		expect(String(warn.mock.calls[0]?.[0])).not.toContain('new@');

		// More saved messages than are read when a search gives up.
		warn.mockClear();
		messages.search = async () => {
			throw new Error('maxScanRows');
		};
		messages.list = async ({ limit }: { limit: number; offset: number }) =>
			Array.from({ length: limit }, () => ({
				data: { labels: [], thread_id: 'other' },
			}));
		answer('', 204);
		await call('threads.delete', { thread_id: 't' }, ctx);
		expect(String(warn.mock.calls[0]?.[0])).toContain('first 20000');
	});

	it('does not fail a change that worked when the copy cannot be saved', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const { messages } = table();
		messages.deleteByEntityId = async () => {
			throw new Error('offline');
		};
		answer('', 204);
		expect(
			await call(
				'messages.delete',
				{ inbox_id: 'a', message_id: '<m@x>' },
				context({ db: { messages } }),
			),
		).toEqual({ ok: true });
		expect(warn).toHaveBeenCalled();
	});
});

describe('what a refusal says', () => {
	it('names the cause, not only "Forbidden"', () => {
		expect(
			agentMailReason(
				403,
				{
					code: 'missing_permission',
					message: 'Forbidden',
					fix: "This API key does not have the 'message_send' permission. Retry with another.",
				},
				KEY,
			),
		).toBe("This API key does not have the 'message_send' permission.");
		expect(
			agentMailReason(
				400,
				{
					code: 'validation_error',
					message: 'Request validation failed',
					errors: [
						{ path: [], message: 'to, cc, or bcc must be specified' },
						{ path: ['limit'], message: 'expected number' },
					],
				},
				KEY,
			),
		).toBe('to, cc, or bcc must be specified; limit: expected number');
	});

	it('says that a key is not accepted', () => {
		expect(agentMailReason(403, { message: 'Forbidden' }, KEY)).toContain(
			'does not accept this API key',
		);
	});

	it('leaves out addresses and the key, and stays short', () => {
		const said = agentMailReason(
			409,
			{
				code: 'resource_taken',
				message: `jo@example.com and ${KEY} taken ${'x'.repeat(400)}`,
			},
			KEY,
		);
		expect(said).not.toContain('jo@example.com');
		expect(said).not.toContain(KEY);
		expect(said.length).toBeLessThanOrEqual(200);
	});

	it('keeps the status and Retry-After, and drops the request', async () => {
		global.fetch = jest.fn(
			async () =>
				new Response(
					JSON.stringify({ code: 'rate_limit_exceeded', message: 'Slow down' }),
					{
						status: 429,
						headers: { 'content-type': 'application/json', 'retry-after': '7' },
					},
				),
		) as unknown as typeof fetch;
		const error = await call('messages.send', {
			inbox_id: 'a@agentmail.to',
			to: 'private@example.com',
		}).catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status: 429,
			retryAfter: 7000,
			body: { error: { message: 'Slow down.' } },
		});
		expect(JSON.stringify(error)).not.toContain('private@example.com');
		// A write is not repeated.
		expect(global.fetch).toHaveBeenCalledTimes(1);
	});
});

describe('regions', () => {
	it('sends an EU key to the EU API', async () => {
		expect(agentMailBase('am_eu_1')).toBe('https://api.agentmail.eu/v0');
		expect(agentMailBase(KEY)).toBe('https://api.agentmail.to/v0');
		answer({ scope_type: 'organization' });
		await call('auth.me', {}, context({ key: 'am_eu_1' }));
		expect(last().url.host).toBe('api.agentmail.eu');
	});
});

// Type check: an id the plugin doesn't have is a compile error.
const known: AgentMailOperationId = 'messages.delete';
void known;
