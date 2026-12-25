import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { request } from './client';
import {
	evernote,
	evernoteEndpointSchemas,
	exchangeEvernoteCode,
} from './index';
import { smoke } from './smoke';

const plugin = evernote();
const cases = require('./wire.json') as Record<
	string,
	{ args: object; wire?: object; tool: string; risk: string }
>;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: object }>;
};
const content = {
	content: [{ type: 'text', text: 'your verification code is 123456' }],
	structuredContent: {
		tasks: [{ id: 'example', label: 'Review draft', description: null }],
		nextCursor: 'next',
		token: 'customer',
	},
};
function init() {
	return Response.json(
		{
			jsonrpc: '2.0',
			id: 1,
			result: {
				protocolVersion: '2025-06-18',
				capabilities: { tools: {} },
				serverInfo: { name: 'evernote', version: '1' },
			},
		},
		{ headers: { 'mcp-session-id': 'session' } },
	);
}
function ack() {
	return new Response(null, { status: 202 });
}
function reply(id = 2) {
	return Response.json({ jsonrpc: '2.0', id, result: content });
}
function connection() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(init())
		.mockResolvedValueOnce(ack());
}
it('covers all published endpoints and setup examples', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(evernoteEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});
for (const [path, { args, wire, tool, risk }] of Object.entries(cases)) {
	it(path + ' sends the documented tool and parameters', async () => {
		const fetcher = connection();
		const attachment = tool === 'finalize_attachment';
		const info = {
			noteId: '11111111-1111-4111-8111-111111111111',
			hash: '900150983cd24fb0d6963f7d28e17f72',
			sizeBytes: 3,
		};
		if (attachment) {
			fetcher
				.mockResolvedValueOnce(
					Response.json({
						jsonrpc: '2.0',
						id: 2,
						result: {
							content: [],
							structuredContent: {
								alreadyUploaded: false,
								uploadUrl: 'https://storage.googleapis.com/start',
							},
						},
					}),
				)
				.mockResolvedValueOnce(
					new Response(null, {
						status: 201,
						headers: { location: 'https://storage.googleapis.com/bytes' },
					}),
				)
				.mockResolvedValueOnce(new Response(null, { status: 200 }));
		}
		fetcher.mockResolvedValueOnce(reply(attachment ? 3 : 2));
		const [group, verb] = path.split('.');
		// Fixture names cover heterogeneous tool arguments, validated by each endpoint.
		const fn = Reflect.get(Reflect.get(plugin.endpoints!, group!), verb!) as (
			ctx: { key: string },
			args: object,
		) => Promise<unknown>;
		expect(await fn({ key: 'access' }, args)).toEqual(content);
		expect(docs.apiExamples[path]?.args).toEqual(args);
		expect(
			plugin.endpointMeta?.[path as keyof typeof evernoteEndpointSchemas]
				?.riskLevel,
		).toBe(risk);
		const calls = fetcher.mock.calls;
		expect(calls).toHaveLength(attachment ? 6 : 3);
		const rpc = calls.filter(
			([url]) => String(url) === 'https://mcp.evernote.com/mcp',
		);
		for (const [i, [url, options]] of rpc.entries()) {
			expect(url).toBe('https://mcp.evernote.com/mcp');
			expect(options).toMatchObject({
				method: 'POST',
				redirect: 'error',
				headers: {
					Authorization: 'Bearer access',
					Accept: 'application/json, text/event-stream',
					'Content-Type': 'application/json',
				},
			});
			if (i)
				expect(options?.headers).toMatchObject({
					'Mcp-Session-Id': 'session',
					'MCP-Protocol-Version': '2025-06-18',
				});
		}
		const messages = rpc.map(([, o]) => JSON.parse(String(o?.body)));
		expect(messages[0]).toMatchObject({
			jsonrpc: '2.0',
			method: 'initialize',
			id: 1,
			params: { protocolVersion: '2025-06-18' },
		});
		expect(messages[1]).toEqual({
			jsonrpc: '2.0',
			method: 'notifications/initialized',
			params: {},
		});
		if (attachment) {
			expect(messages[2].params).toEqual({
				name: 'start_attachment_upload',
				arguments: info,
			});
			expect(String(calls[3]![0])).toBe('https://storage.googleapis.com/start');
			expect(calls[3]![1]).toMatchObject({
				method: 'POST',
				redirect: 'error',
				headers: {
					'x-goog-resumable': 'start',
					'x-upload-content-length': '3',
				},
			});
			expect(String(calls[4]![0])).toBe('https://storage.googleapis.com/bytes');
			expect(calls[4]![1]).toMatchObject({
				method: 'PUT',
				redirect: 'error',
				headers: { 'Content-Type': 'application/octet-stream' },
				body: Buffer.from('abc'),
			});
			for (const [, opts] of calls.slice(3, 5))
				expect(new Headers(opts?.headers).has('authorization')).toBe(false);
		}
		expect(messages.at(-1)).toEqual({
			id: attachment ? 3 : 2,
			jsonrpc: '2.0',
			method: 'tools/call',
			params: {
				name: tool,
				arguments: attachment
					? { ...info, filename: 'draft.txt', mimeType: 'text/plain' }
					: (wire ?? args),
			},
		});
	});
}
it('exchanges a verifier as a public client', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			access_token: 'new',
			refresh_token: 'next',
			expires_in: 1800,
		}),
	);
	expect(
		await exchangeEvernoteCode(
			'https://example.org/cb',
			'client',
			'code',
			'verifier',
		),
	).toMatchObject({ access_token: 'new' });
	expect(fetcher.mock.calls[0]![0]).toBe(
		'https://accounts.evernote.com/auth/token',
	);
	expect(
		Object.fromEntries(fetcher.mock.calls[0]![1]?.body as URLSearchParams),
	).toEqual({
		redirect_uri: 'https://example.org/cb',
		client_id: 'client',
		grant_type: 'authorization_code',
		code: 'code',
		code_verifier: 'verifier',
		resource: 'https://mcp.evernote.com',
	});
});
it('renews once on 401 with the public client and stores the replacement', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'evernote');
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
		});
		await app.keys.evernote.issue_new_dek();
		await app.keys.evernote.set_client_id('client');
		const account = app.evernote;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('first');
		await account.keys.set_refresh_token('previous');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'second',
					refresh_token: 'next',
					expires_in: 1800,
				}),
			)
			.mockResolvedValueOnce(init())
			.mockResolvedValueOnce(ack())
			.mockResolvedValueOnce(reply());
		expect(await account.api.notes.search({ query: '' })).toEqual(content);
		expect(fetcher).toHaveBeenCalledTimes(5);
		expect(await account.keys.get_refresh_token()).toBe('next');
		expect(fetcher.mock.calls[1]![0]).toBe(
			'https://accounts.evernote.com/auth/token',
		);
		expect(
			new Headers(fetcher.mock.calls[2]![1]?.headers).get('authorization'),
		).toBe('Bearer second');
	} finally {
		cleanup();
	}
});
it('refuses managed mode without Hub and rejects header injection', async () => {
	await expect(
		evernote({ authType: 'managed' }).keyBuilder!(
			{
				authType: 'managed',
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {},
			} as never,
			'endpoint',
		),
	).rejects.toThrow('Hub');
	await expect(
		request('private\nbad', { tool: 'search_notes', args: {} }, false),
	).rejects.toThrow('oauth_2');
});
it('reads a stored account and ignores unrelated SSE notifications', async () => {
	connection().mockResolvedValueOnce(
		new Response(
			'data: {"jsonrpc":"2.0","method":"notifications/progress"}\n\ndata: ' +
				JSON.stringify({ jsonrpc: '2.0', id: 2, result: content }) +
				'\n\n',
			{ headers: { 'Content-Type': 'text/event-stream' } },
		),
	);
	expect(await smoke('access', 'client')).toEqual(content);
});
it('retains retry delay without exposing the server message', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('private', { status: 429, headers: { 'Retry-After': '7' } }),
		);
	await expect(
		request('access', { tool: 'search_notes', args: {} }, false),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 7000,
		message: expect.not.stringContaining('private'),
	});
});
it('does not replay tool errors or forward their content', async () => {
	const fetcher = connection().mockResolvedValueOnce(
		Response.json({
			jsonrpc: '2.0',
			id: 2,
			result: { isError: true, content: [{ type: 'text', text: 'private' }] },
		}),
	);
	await expect(
		request('access', { tool: 'create_note', args: { title: 'test' } }, true),
	).rejects.toThrow('Check the outcome before retrying');
	expect(fetcher).toHaveBeenCalledTimes(3);
});

it('guards a refreshed account and installs a second renewal for a rejected fresh token', async () => {
	const saved = jest.fn().mockResolvedValue(undefined);
	const claim = jest
		.fn()
		.mockResolvedValue({ lease: 'lease', accountId: 'account' });
	const ctx: { _refreshAuth?: () => Promise<string> } = {};
	const keys = {
		get_access_token: async () => 'old',
		get_refresh_token: async () => 'refresh',
		get_expires_at: async () => '1',
		getManagedAccountId: async () => 'account',
		saveManagedTokens: saved,
		claimOAuthRefresh: claim,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'fresh',
				refresh_token: 'rotated',
				expires_in: 1800,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ access_token: 'again', expires_in: 1800 }),
		);
	const { localGrant } = await import('./auth');
	expect(await localGrant(keys, 'client', ctx)).toBe('fresh');
	expect(saved).toHaveBeenCalledWith(
		expect.objectContaining({
			access_token: 'fresh',
			refresh_token: 'rotated',
		}),
		expect.any(String),
		{
			lease: 'lease',
			accountId: 'account',
			accessToken: 'old',
			refreshToken: 'refresh',
		},
	);
	expect(await ctx._refreshAuth?.()).toContain('again');
	expect(claim).toHaveBeenLastCalledWith({
		accountId: 'account',
		accessToken: 'fresh',
		refreshToken: 'rotated',
	});
});
it('retries only the unauthorized write RPC once after a new handshake', async () => {
	const refresh = jest.fn().mockResolvedValue('renewed');
	const fetcher = connection()
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(init())
		.mockResolvedValueOnce(ack())
		.mockResolvedValueOnce(reply());
	expect(
		await request(
			'initial',
			{ tool: 'create_note', args: { title: 'test' } },
			true,
			refresh,
		),
	).toEqual(content);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledTimes(6);
	expect(
		new Headers(fetcher.mock.calls[5]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer renewed');
});
it('handles SSE delimiters split over multiple chunks', async () => {
	const wire =
		'data: ' +
		JSON.stringify({ jsonrpc: '2.0', id: 2, result: content }) +
		'\r\n\r\n';
	const body = new ReadableStream({
		start(controller) {
			for (const b of new TextEncoder().encode(wire))
				controller.enqueue(Uint8Array.of(b));
			controller.close();
		},
	});
	connection().mockResolvedValueOnce(
		new Response(body, { headers: { 'Content-Type': 'text/event-stream' } }),
	);
	expect(
		await request('access', { tool: 'search_notes', args: {} }, false),
	).toEqual(content);
});
it.each(['managed', 'oauth_2'] as const)(
	'reads a saved %s token with no local application credentials',
	async (authType) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		const ctx = {
			tenantId: 'north',
			authType,
			hasExplicitAccount: true,
			hub: {},
			keys: {
				get_access_token: async () => 'saved-access',
				get_refresh_token: async () => null,
				get_expires_at: async () => null,
				get_integration_credentials: async () => ({}),
			},
		};
		expect(
			await evernote({ authType }).keyBuilder!(ctx as never, 'endpoint'),
		).toBe('saved-access');
		expect(fetcher).not.toHaveBeenCalled();
	},
);
it('limits move and tag batches to five and fifty notes', () => {
	for (const [schema, limit, fields] of [
		[
			evernoteEndpointSchemas['notes.move'].input,
			5,
			{ destinationNotebookId: 'target' },
		],
		[
			evernoteEndpointSchemas['notes.updateTags'].input,
			50,
			{ tagIdsToAdd: ['tag'] },
		],
	] as const) {
		const noteIds = Array.from({ length: limit }, (_, i) => String(i));
		expect(schema.safeParse({ ...fields, noteIds }).success).toBe(true);
		expect(
			schema.safeParse({ ...fields, noteIds: [...noteIds, 'extra'] }).success,
		).toBe(false);
	}
});
it.each([
	['find text not found', 'could not find'],
	['found twice', 'multiple matches'],
	['invalid ENML', 'rejected the ENML'],
	['paid plan required', 'supported paid plan'],
])('explains %s without returning private content', async (text, reason) => {
	connection().mockResolvedValueOnce(
		Response.json({
			jsonrpc: '2.0',
			id: 2,
			result: {
				isError: true,
				content: [{ type: 'text', text: text + ' private note' }],
			},
		}),
	);
	await expect(
		request('access', { tool: 'edit_note', args: {} }, true),
	).rejects.toMatchObject({ message: expect.stringContaining(reason) });
});
it.each([
	[429, 'failed'],
	[503, 'unknown'],
] as const)(
	'keeps the status and clears only a confirmed refresh refusal (%s)',
	async (status, outcome) => {
		const fail = jest.fn().mockResolvedValue(undefined);
		const keys = {
			get_access_token: async () => 'old',
			get_refresh_token: async () => 'refresh',
			get_expires_at: async () => '1',
			claimOAuthRefresh: async () => ({ lease: 'claim', accountId: 'id' }),
			saveManagedTokens: jest.fn(),
			failOAuthRefresh: fail,
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('private', { status, headers: { 'Retry-After': '2' } }),
			);
		const { localGrant } = await import('./auth');
		await expect(localGrant(keys, 'client', {})).rejects.toMatchObject({
			status,
			retryAfter: 2000,
			message: expect.not.stringContaining('private'),
		});
		expect(fail).toHaveBeenCalledWith(
			expect.objectContaining({ lease: 'claim' }),
			outcome,
		);
		expect(keys.saveManagedTokens).not.toHaveBeenCalled();
	},
);
