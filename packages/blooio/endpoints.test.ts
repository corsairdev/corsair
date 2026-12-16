import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blooio } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = { data: [] };
const api = createCorsair({
	plugins: [blooio({ key, permissions: { mode: 'open' } })],
}).blooio.api;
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
			if (db) await createIntegrationAndAccount(db.db, 'blooio');
			const plugin = blooio({ key: 'configured' });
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
				accounts: { blooio: 'blooio-account' },
				connectLinks: false,
			}).blooio;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(api.channels.list({ limit: 10 })).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(api.channels.list({ limit: 10 })).resolves.toMatchObject(
					fixture,
				);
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
		const api = createCorsair({ plugins: [blooio({ key: secret })] }).blooio
			.api;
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
		const error = await api.channels.list({ limit: 10 }).catch(rejection);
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
	await expect(api.channels.list({ limit: 10 })).rejects.toThrow(
		'Invalid request',
	);
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(api.channels.list({ limit: 10 })).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const cancel = jest.fn();
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.enqueue(new Uint8Array(16384));
			controller.enqueue(new Uint8Array(1));
			controller.enqueue(new Uint8Array(32));
			controller.close();
		},
		cancel,
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(stream, { status: 400 }));
	await expect(api.channels.list({ limit: 10 })).rejects.toThrow(
		'connection failed',
	);
	await expect(api.channels.list({ limit: 10 })).rejects.toThrow(
		'Invalid request',
	);
	expect(cancel).toHaveBeenCalledTimes(1);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(api.channels.list({ limit: 10 })).rejects.toMatchObject({
		status: 302,
	});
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
		plugins: [blooio({ key, permissions: { mode: 'readonly' } })],
	}).blooio.api;
	await expect(
		readonly.contacts.create({
			body: { name: 'Robin', identifier: '+12025550123' },
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.contacts.create>[0] = {
		body: { name: 'Robin', identifier: '+12025550123' },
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
			body: { name: 'Robin', identifier: '+12025550123' },
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.contacts.create({
			body: { name: 'Robin', identifier: '+12025550123' },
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
	expect(await api.channels.list({ limit: 10 })).toEqual(fixture);
	await expect(api.channels.list({ limit: 10 })).rejects.toMatchObject({
		status: 429,
	});
	expect(wire).toHaveBeenCalledTimes(3);
});

it('stores a signing secret only on request and never returns it', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'blooio');
		const account = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			plugins: [blooio({ permissions: { mode: 'open' } })],
		}).blooio;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const signing = Buffer.alloc(32, 4).toString('hex');
		const expected = { data: { id: 'example_1' } };
		const value = { data: { ...expected.data, signing_secret: signing } };
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(value))
			.mockResolvedValueOnce(Response.json(value));
		expect(
			await account.api.webhooks.create({
				body: { url: 'https://example.com/hooks/blooio' },
			}),
		).toEqual(expected);
		expect(await account.keys.get_webhook_signature()).toBeFalsy();
		expect(
			await account.api.webhooks.create({
				...{ body: { url: 'https://example.com/hooks/blooio' } },
				replaceSigningSecret: true,
			}),
		).toEqual(expected);
		expect(await account.keys.get_webhook_signature()).toBe(signing);
		expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toEqual(
			{ body: { url: 'https://example.com/hooks/blooio' } }.body,
		);
	} finally {
		cleanup();
	}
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
	await expect(api.channels.list({})).rejects.toThrow(
		/^Blooio connection failed or timed out$/,
	);
	await expect(api.channels.list({})).rejects.toThrow(
		/Invalid Blooio .* response/,
	);
	await expect(api.channels.list({})).rejects.toMatchObject({ status: 401 });
	expect(wire).toHaveBeenCalledTimes(3);
});

it('checks account encryption before registering a webhook that returns a secret once', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'blooio');
		const account = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			plugins: [blooio({ key, permissions: { mode: 'open' } })],
		}).blooio;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}));
		await expect(
			account.api.webhooks.create({
				body: { url: 'https://example.com/hook' },
				replaceSigningSecret: true,
			}),
		).rejects.toThrow(/encryption/);
		expect(wire).not.toHaveBeenCalled();
	} finally {
		cleanup();
	}
});
it.each(['messages.send', 'channels.sendMessage'] as const)(
	'keeps the per-recipient preview for %s',
	async (method) => {
		const preview = {
			data: [
				{ dry_run: true, would_send: true },
				{ dry_run: true, would_send: false },
			],
			fan_out: true,
			sent: 0,
			failed: 0,
			dry_run: true,
		};
		const body = {
			to: ['+12025550122', '+12025550123'],
			text: 'Welcome',
			dry_run: true,
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(preview));
		const result =
			method === 'messages.send'
				? await api.messages.send({ body })
				: await api.channels.sendMessage({ channel: 'ch_example', body });
		expect(result).toEqual(preview);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('keeps area code matching information for available numbers', async () => {
	const available = {
		data: [
			{
				area_code: '202',
				matched: true,
				custom_order: false,
				auto_assigned: false,
				zip_code: '20001',
			},
		],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(available));
	expect(await api.channels.listAvailableBlooioNumbers({})).toEqual(available);
});

it.each([true, false])(
	'handles unrecognized webhook metadata with storage opt-in %s',
	async (replaceSigningSecret) => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'blooio');
			const account = createCorsair({
				database: db,
				kek: Buffer.alloc(32, 2).toString('base64'),
				plugins: [blooio({ permissions: { mode: 'open' } })],
			}).blooio;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const signing = Buffer.alloc(32, 9).toString('hex');
			const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json({
					data: {
						id: 'wh_123',
						signing_secret: signing,
						api_version: '2099-11-30',
					},
				}),
			);
			const error = await account.api.webhooks
				.create({
					body: { url: 'https://example.org/hooks' },
					replaceSigningSecret,
				})
				.catch(rejection);
			expect(String(error)).not.toContain(signing);
			expect(wire).toHaveBeenCalledTimes(1);
			if (replaceSigningSecret) {
				expect(await account.keys.get_webhook_signature()).toBe(signing);
				expect(String(error)).toMatch(
					/webhook created.*secret stored.*invalid/i,
				);
			} else {
				expect(await account.keys.get_webhook_signature()).toBeFalsy();
				expect(String(error)).toMatch(/Invalid .*webhooks.create response/);
			}
		} finally {
			cleanup();
		}
	},
);
it.each([
	[429, 'conversation_awaiting_reply'],
	[429, 'conversation_streak_limit'],
	[429, 'conversation_inactive_paused'],
	[429, 'conversation_new_rule'],
	[429, 'safety_new_conversations_paused'],
	[403, 'conversation_content_restricted'],
	[403, 'safety_account_review'],
	[403, 'safety_reply_only'],
] as const)(
	'stops on a %i %s without disclosing vendor text',
	async (status, code) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json(
					{ error: { code, message: 'private' } },
					{ status, headers: { 'Retry-After': '0' } },
				),
			);
		const err = await api.messages
			.send({ body: { to: '+12025550123', text: 'Hello' } })
			.catch(rejection);
		expect(wire).toHaveBeenCalledTimes(1);
		expect(err).toMatchObject({ status, retryAfter: 0 });
		expect(String(err)).not.toContain('private');
		expect(String(err)).toContain(
			code === 'conversation_new_rule' ? 'Messaging restricted' : code,
		);
	},
);
it('keeps the cooldown for a blocked conversation', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ code: 'conversation_inactive_paused' },
				{ status: 429, headers: { 'Retry-After': '300' } },
			),
		);
	const err = await api.channels.list({}).catch(rejection);
	expect(wire).toHaveBeenCalledTimes(1);
	expect(err).toMatchObject({ status: 429, retryAfter: 300000 });
	expect(String(err)).toContain('conversation_inactive_paused');
});
it('does not retry escaped quota errors', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('{"error":{"code":"\\u0071uota"}}', {
				status: 429,
				headers: { 'Retry-After': '0' },
			}),
	);
	await expect(api.channels.list({})).rejects.toMatchObject({ status: 429 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects invalid reactions and unknown number products before transport', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected call'));
	await expect(
		api.chats.addReaction({
			chatId: 'ch_1',
			messageId: 'msg_1',
			body: { reaction: 'love' },
		}),
	).rejects.toThrow(/input/);
	await expect(
		api.numbers.searchAvailable({ products: 'unknown' }),
	).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
