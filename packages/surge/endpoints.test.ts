import { resolveApiKey } from './client';
import { surgeEndpointSchemas } from './index';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { surge } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { data: [], pagination: { next_cursor: 'next_cursor_1' } };
const api = createCorsair({
	plugins: [surge({ key, permissions: { mode: 'open' } })],
}).surge.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'surge');
			const plugin = surge({ key: 'configured' });
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(fixture));
			const account = client.withTenant('default', {
				accounts: { surge: 'surge-account' },
				connectLinks: false,
			}).surge;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.accounts.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.accounts.list({})).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(resolveApiKey(ctx, key)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			resolveApiKey({ ...scope, hasExplicitAccount: false }, key),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [surge({ key: secret })] }).surge.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: 'Monthly quota exceeded ' + echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.accounts.list({}).catch(rejection);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'40.71281',
			'-74.00602',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(api.accounts.list({})).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.accounts.list({})).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const cancel = jest.fn();
	const stream = new ReadableStream<Uint8Array>({
		start(c) {
			c.enqueue(new Uint8Array(16385));
		},
		cancel,
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(stream, { status: 400 }));
	await expect(api.accounts.list({})).rejects.toThrow('connection failed');

	await expect(api.accounts.list({})).rejects.toThrow('Invalid request');
	expect(cancel).toHaveBeenCalledTimes(1);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(api.accounts.list({})).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');

	await expect(
		resolveApiKey(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			},
			key,
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [surge({ key, permissions: { mode: 'readonly' } })],
	}).surge.api;
	await expect(
		readonly.contacts.create({
			account_id: 'account_1',
			body: { phone_number: '+12025550123', first_name: 'Robin' },
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.contacts.create>[0] = {
		account_id: 'account_1',
		body: { phone_number: '+12025550123', first_name: 'Robin' },
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.contacts.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.contacts.create({
			account_id: 'account_1',
			body: { phone_number: '+12025550123', first_name: 'Robin' },
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.contacts.create({
			account_id: 'account_1',
			body: { phone_number: '+12025550123', first_name: 'Robin' },
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('retries a short throttle and stops on an exhausted quota', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('', { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json(fixture))
		.mockResolvedValueOnce(
			new Response('quota exhausted', {
				status: 429,
				headers: { 'Retry-After': '0' },
			}),
		);
	expect(await api.accounts.list({})).toEqual(fixture);
	await expect(api.accounts.list({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('accepts pending campaigns and optional conversation phone labels from the provider examples', () => {
	expect(
		surgeEndpointSchemas['campaigns.get'].output.parse({
			...{
				account_id: 'account_1',
				consent_flow: 'consent_flow_1xxxxxxxxxxxxxxxxxxxxxxxxxx',
				description: 'Subscribers receive delivery updates for their orders.',
				id: 'example_1',
				includes: [],
				message_samples: ['message_samples_1xxx', 'message_samples_1xxx'],
				privacy_policy_url: 'https://example.com/updates',
				status: 'active',
				use_cases: ['account_notification'],
				volume: 'high',
			},
			status: 'pending',
		}).status,
	).toBe('pending');
	expect(
		surgeEndpointSchemas['messages.get'].output.parse({
			created_at: '2026-01-02T00:00:00Z',
			conversation: {
				id: 'conv_1',
				contact: { id: 'ct_1', phone_number: '+12025550123' },
				phone_number: {
					id: 'pn_1',
					metadata: {},
					type: 'local',
					number: '+12025550124',
				},
			},
		}).conversation?.phone_number?.name,
	).toBeUndefined();
});

it('distinguishes a broken response stream from malformed JSON without leaking details', async () => {
	const broken = () =>
		new ReadableStream<Uint8Array>({
			start(controller) {
				controller.error(new Error(key));
			},
		});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(broken()))
		.mockResolvedValueOnce(new Response('{'))
		.mockResolvedValueOnce(new Response(broken(), { status: 401 }));
	await expect(api.accounts.list({})).rejects.toThrow(
		/^Surge connection failed or timed out$/,
	);
	await expect(api.accounts.list({})).rejects.toThrow(
		/Invalid Surge .* response/,
	);
	await expect(api.accounts.list({})).rejects.toMatchObject({ status: 401 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('accepts mobile numbers after purchase and in message conversations', async () => {
	const number = {
		number: '+61491570156',
		type: 'mobile',
		id: 'pn_1',
		campaign: null,
		campaign_id: null,
		metadata: {},
		name: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(number));
	await expect(
		api.phoneNumbers.purchase({
			account_id: 'acct_1',
			body: { type: 'mobile', country: 'AU' },
		}),
	).resolves.toMatchObject(number);
	expect(wire).toHaveBeenCalledTimes(1);
	const message = surgeEndpointSchemas['messages.get'].output.parse({
		created_at: '2026-01-03T00:00:00Z',
		conversation: {
			id: 'cnv_1',
			contact: { id: 'ct_1', phone_number: '+61491570157' },
			phone_number: number,
		},
	});
	expect(message.conversation?.phone_number?.type).toBe('mobile');
});

it('accepts a last page with no cursors', async () => {
	const page = { data: [], pagination: {} };
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
	await expect(api.accounts.list({})).resolves.toEqual(page);
});
it.each([
	'monthly_outbound_message_limit',
	'monthly_outbound_verification_limit',
	'unknown_code',
])('only exposes allowlisted Surge quota codes: %s', async (type) => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { type, message: 'sensitive' } },
				{ status: 403, headers: { 'Retry-After': '12' } },
			),
		);
	const result = await api.accounts.list({}).catch(rejection);
	expect(result).toMatchObject({ status: 403, retryAfter: 12000 });
	expect(String(result)).toContain(
		type === 'unknown_code' ? 'Access denied' : type,
	);
	expect(JSON.stringify(result)).not.toMatch(/sensitive|unknown_code/);
	expect(fetch).toHaveBeenCalledTimes(1);
});
