import { DONATELY_API_BASE } from './client';
import { donatelyEndpointsNested } from './endpoints/catalog';
import { donatelyOperations } from './endpoints/manifest';
import type { DonatelyContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			calls.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
			});
			const payload =
				body instanceof Uint8Array
					? body
					: body === undefined
						? null
						: typeof body === 'string' && contentType !== 'application/json'
							? body
							: JSON.stringify(body);
			return new Response(payload, {
				status,
				headers: body === undefined ? {} : { 'content-type': contentType },
			});
		});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'mock-donately-key';

function ctx(options: Record<string, string> = {}): DonatelyContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: { accountId: 'act_ba7d12ab27bb', ...options },
		tenantId: 'default',
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DonatelyContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: DonatelyContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = donatelyEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(donatelyOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			reply(200, operation.id.endsWith('.list') ? { data: [] } : {});
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(DONATELY_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(
				`Basic ${Buffer.from(KEY + ':').toString('base64')}`,
			);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				expect(url.searchParams.get(wire)).toBe(String(value));
			}
		},
	);
});

const ORG = 'act_ba7d12ab27bb';

it('uses Basic auth and the version header and follows a second page', async () => {
	const campaigns = donatelyEndpointsNested.campaigns;
	reply(200, {
		object: 'list',
		data: [
			{
				object: 'campaign',
				id: 'cmp_1a2b3c4d5e6f',
				title: 'Annual Fund Drive',
			},
		],
		summary: { total_count: 142, offset: 0, limit: 20 },
		params: {
			account_id: ORG,
			api_version: '2022-12-15',
			limit: 20,
			offset: 0,
		},
		request_id: 'req_1234567890123',
	});
	const first = await campaigns.list(ctx(), {
		status: 'published',
		limit: 20,
		offset: 0,
	});
	expect(first).toMatchObject({ data: [{ id: 'cmp_1a2b3c4d5e6f' }] });
	reply(200, { data: [], summary: { offset: 20, limit: 20 } });
	await campaigns.list(ctx(), { status: 'published', limit: 20, offset: 20 });
	expect(calls[0]).toMatchObject({
		method: 'GET',
		headers: {
			authorization: `Basic ${Buffer.from('mock-donately-key:').toString('base64')}`,
			'donately-account': 'act_ba7d12ab27bb',
			'donately-version': '2022-12-15',
		},
	});
	for (const [index, offset] of [0, 20].entries()) {
		const url = new URL(calls[index]?.url ?? '');
		expect(url.origin + url.pathname).toBe(
			'https://api.donately.com/v2/campaigns',
		);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			status: 'published',
			limit: '20',
			offset: String(offset),
		});
	}
});

it.each(['default', 'named'])(
	'uses the stored account ID for the %s tenant',
	async (tenantId) => {
		const connection = {
			...ctx(),
			tenantId,
			keys: { get_account_id: async () => 'act_a1b2c3d4e5f6' },
		} as unknown as DonatelyContext;
		reply(200, { data: [] });
		await donatelyEndpointsNested.donations.list(connection, {});
		expect(calls[0]?.headers['donately-account']).toBe('act_a1b2c3d4e5f6');
	},
);

it('uses the option account ID when a stored key has no stored account ID', async () => {
	const connection = {
		...ctx(),
		keys: { get_account_id: async () => null, get_api_key: async () => KEY },
	} as unknown as DonatelyContext;
	reply(200, { data: [] });
	await donatelyEndpointsNested.donations.list(connection, {});
	expect(calls[0]?.headers['donately-account']).toBe(ORG);
});

it('does not borrow the default account ID for an unconfigured named tenant', async () => {
	await expect(
		donatelyEndpointsNested.donations.list({ ...ctx(), tenantId: 'named' }, {}),
	).rejects.toThrow('Set a valid Donately account ID');
	expect(calls).toHaveLength(0);
});

it('creates a webhook using the reference JSON body', async () => {
	const args = {
		hook: 'account.donation.create.success' as const,
		post_url: 'https://example.com/donately',
		title: 'New donations',
	};
	reply(200, { id: 'hok_ba7d12ab27bb', hook: args.hook, title: args.title });
	expect(
		await donatelyEndpointsNested.webhooks.create(ctx(), args),
	).toMatchObject({ id: 'hok_ba7d12ab27bb' });
	expect(calls[0]).toMatchObject({
		url: 'https://api.donately.com/v2/webhooks',
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: '{"hook":"account.donation.create.success","post_url":"https://example.com/donately","title":"New donations"}',
	});
});

it('deletes a campaign and accepts an empty 204', async () => {
	reply(204, undefined);
	await expect(
		donatelyEndpointsNested.campaigns.delete(ctx(), { id: 'cmp_1a2b3c4d5e6f' }),
	).resolves.toEqual({ ok: true, status: 204 });
	expect(calls[0]).toMatchObject({
		url: 'https://api.donately.com/v2/campaigns/cmp_1a2b3c4d5e6f',
		method: 'DELETE',
	});
});

it('accepts an empty successful read', async () => {
	reply(204, undefined);
	await expect(
		donatelyEndpointsNested.accounts.getCurrent(ctx(), {}),
	).resolves.toEqual({ ok: true, status: 204 });
});

it('preserves the documented validation message and request ID', async () => {
	reply(400, {
		type: 'bad_request',
		message: 'Description of what went wrong',
		code: '400',
		request_id: 'req_1234567890123',
	});
	await expect(
		donatelyEndpointsNested.campaigns.list(ctx(), {}),
	).rejects.toMatchObject({
		message: 'Donately 400: Description of what went wrong (400)',
		status: 400,
		body: { type: 'bad_request', request_id: 'req_1234567890123' },
	});
});

it('rejects unknown nested input fields and empty webhook updates without fetching', async () => {
	await expect(
		endpointFor('donations.create')(ctx(), {
			amount_in_cents: 5000,
			custom_unknown: 'value',
		}),
	).rejects.toThrow('unknown field');
	await expect(
		donatelyEndpointsNested.webhooks.update(ctx(), { id: 'hok_ba7d12ab27bb' }),
	).rejects.toThrow('requires a title, URL, or disabled state');
	expect(calls).toHaveLength(0);
});

it('accepts empty and non-alphanumeric text without garbling error messages', async () => {
	const message =
		'Contact support@donately.com: donation_type must be cash, ach, or paypal.';
	reply(422, { message });
	await expect(
		donatelyEndpointsNested.donations.create(ctx(), {
			amount_in_cents: 5000,
			donation_type: 'cash',
			comment: ' ',
			meta_data: { token: '', note: '' },
		}),
	).rejects.toThrow(`Donately 422: ${message}`);
});

it('removes a punctuation-only credential, unsent email, and Stripe secret', async () => {
	reply(422, {
		message: 'Check !!! or donor@other.test, then pi_abc_secret_def.',
	});
	await expect(
		donatelyEndpointsNested.donations.create(ctx(), {
			amount_in_cents: 5000,
			meta_data: { token: '!!!' },
		}),
	).rejects.toThrow(
		'Donately 422: Check [REDACTED] or [REDACTED], then [REDACTED].',
	);
});

it('gives credentials priority over protected vendor text', async () => {
	reply(401, { message: 'See https://developer.donate.ly/api/ for auth.' });
	await expect(
		donatelyEndpointsNested.accounts.getCurrent(
			{ ...ctx(), key: 'developer.donate.ly' },
			{},
		),
	).rejects.toThrow('Donately 401: See https://[REDACTED]/api/ for auth.');
});

it('strips payment secrets from both normal and unexpected successful writes', async () => {
	const input = { amount_in_cents: 5000, donation_type: 'cash' as const };
	reply(200, {
		object: 'donation',
		id: 'dnt_9f8e7d6c5b4a',
		amount_in_cents: 5000,
		payment_intent_secret: 'pi_abc_secret_def',
		url: 'https://example.com/pi_abc_secret_def',
	});
	const result = await donatelyEndpointsNested.donations.create(ctx(), input);
	expect(result).toMatchObject({
		id: 'dnt_9f8e7d6c5b4a',
		url: 'https://example.com/[REDACTED]',
	});
	expect(result).not.toHaveProperty('payment_intent_secret');
	reply(202, [
		{ id: 'evt_123456', payment_intent_secret: 'pi_abc_secret_def' },
	]);
	await expect(
		donatelyEndpointsNested.donations.create(ctx(), input),
	).resolves.toEqual({
		ok: true,
		status: 202,
		response: [{ id: 'evt_123456' }],
	});
});

it('honors a Retry-After over the total wait budget without delaying', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('{"message":"Too many requests"}', {
			status: 429,
			headers: { 'Retry-After': '120' },
		}),
	);
	await expect(
		donatelyEndpointsNested.accounts.getCurrent(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 120000,
		message: 'Donately 429: Too many requests',
	});
	expect(globalThis.fetch).toHaveBeenCalledTimes(1);
});

it('rejects malformed webhook URLs without including the caller URL', async () => {
	const input = {
		hook: 'account.donation.create.success' as const,
		post_url: 'https://bad host/?token=mock-secret',
	};
	await expect(
		donatelyEndpointsNested.webhooks.create(ctx(), input),
	).rejects.toThrow('post_url must be a valid');
	expect(calls).toHaveLength(0);
});

it('accepts an ordinary post_url field in arbitrary donation metadata', async () => {
	reply(200, { id: 'dnt_9f8e7d6c5b4a' });
	await expect(
		donatelyEndpointsNested.donations.create(ctx(), {
			amount_in_cents: 5000,
			meta_data: { post_url: 'newsletter' },
		}),
	).resolves.toMatchObject({ id: 'dnt_9f8e7d6c5b4a' });
});

it('protects a signed link without changing IDs that contain its short token', async () => {
	reply(200, {
		id: 'hok_ba7d12ab27bb',
		title: 'Annual Fund',
		post_url: 'https://example.com/hook?token=a',
	});
	await expect(
		donatelyEndpointsNested.webhooks.create(ctx(), {
			hook: 'account.donation.create.success',
			post_url: 'https://example.com/hook?token=a',
		}),
	).resolves.toMatchObject({
		id: 'hok_ba7d12ab27bb',
		title: 'Annual Fund',
		post_url: '[REDACTED]',
	});
});

it('reports a failed response-body read without exposing transport details', async () => {
	const broken = Response.json({ id: 'act_ba7d12ab27bb' });
	jest
		.spyOn(broken, 'text')
		.mockRejectedValueOnce(new Error('transport containing mock-donately-key'));
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(broken);
	await expect(
		donatelyEndpointsNested.accounts.getCurrent(ctx(), {}),
	).rejects.toThrow('Could not read the Donately response body.');
});
