import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	createHackerRankWorkOperation,
	HACKERRANKWORK_OPERATION_IDS,
} from './endpoints';
import { HackerRankWorkManifestSchema } from './endpoints/manifest';
import type { HackerRankWorkOperationId } from './endpoints/operation-types';
import manifest from './hackerrankwork-manifest.json';
import type { HackerRankWorkContext } from './index';
import { hackerrankwork } from './index';
import { maskOutput, scrubText } from './privacy';
import reference from './reference-fixtures.json';

const token = 'mock-hackerrank-api-token';
const ctx = { key: token } as HackerRankWorkContext;
const api = () =>
	createCorsair({ plugins: [hackerrankwork({ key: token })] }).hackerrankwork
		.api;

it('exercises every operation in the validated manifest', () => {
	expect(HackerRankWorkManifestSchema.safeParse(manifest).success).toBe(true);
	expect(reference.map(({ id }) => id).sort()).toEqual(
		[...HACKERRANKWORK_OPERATION_IDS].sort(),
	);
});

it.each(reference)(
	'calls the documented wire contract for $id',
	async (fixture) => {
		const sample = fixture.success[0];
		if (!sample) throw new Error('Missing a response example');
		const [status, value] = sample;
		if (typeof status !== 'number')
			throw new Error('Missing a response status');
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				value === null
					? new Response(null, { status })
					: Response.json(value, { status }),
			);
		const handler = createHackerRankWorkOperation(
			fixture.id as HackerRankWorkOperationId,
		) as (ctx: HackerRankWorkContext, args: object) => Promise<unknown>;
		const result = await handler(ctx, fixture.args);
		const [request, init] = fetch.mock.calls[0] ?? [];
		const url = new URL(String(request));
		const headers = new Headers(init?.headers);
		expect(url.origin).toBe('https://www.hackerrank.com');
		expect(url.pathname).toBe(fixture.path);
		expect(Object.fromEntries(url.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(fixture.query).map(([key, value]) => [
					key,
					String(value),
				]),
			),
		);
		expect(init?.method).toBe(fixture.method);
		expect(init?.redirect).toBe('error');
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(headers.get('accept')).toBe('application/vnd.api+json');
		expect(headers.get('content-type')).toBe(
			fixture.body ? 'application/json' : null,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			fixture.body,
		);
		expect(result).toEqual(
			value === null ? { ok: true, status } : maskOutput(value, token),
		);
	},
);

it('retains the next cursor and sends it on the next audit page', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [], has_more: true, next_cursor: 'opaque+/=' }),
		)
		.mockResolvedValueOnce(
			Response.json({ data: [], has_more: false, next_cursor: null }),
		);
	await expect(
		api().auditLogs.listByCursor({ includeTotal: true }),
	).resolves.toMatchObject({
		next_cursor: 'opaque+/=',
	});
	await api().auditLogs.listByCursor({ cursor: 'opaque+/=' });
	expect(String(send.mock.calls[0]?.[0])).toContain('include_total=true');
	expect(String(send.mock.calls[1]?.[0])).toContain('cursor=opaque%2B%2F%3D');
});

it('validates callback credentials and sends the correct union variant', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 101 }));
	const base = {
		testId: 'test-1',
		email: 'mock@example.com',
		test_result_url: 'https://example.com/results',
	};
	await expect(api().testCandidates.invite(base)).rejects.toThrow(
		'webhook_authentication is required',
	);
	await expect(
		api().testCandidates.invite({
			...base,
			webhook_authentication: {
				type: 'bearer_token',
				data: { username: 'mock', password: 'mock' },
			},
		} as unknown as Parameters<
			ReturnType<typeof api>['testCandidates']['invite']
		>[0]),
	).rejects.toThrow('Invalid HackerRank Work input');
	await expect(
		api().testCandidates.invite({
			...base,
			webhook_authentication: {
				type: 'bearer_token',
				data: { token: 'mock-callback-token' },
			},
		}),
	).resolves.toEqual({ id: 101 });
	expect(send).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(send.mock.calls[0]?.[1]?.body))).toEqual({
		email: 'mock@example.com',
		test_result_url: 'https://example.com/results',
		webhook_authentication: {
			type: 'bearer_token',
			data: { token: 'mock-callback-token' },
		},
	});
});

it('keeps vendor diagnostics when empty normal and secret fields are present', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						code: 'invalid_config',
						detail:
							'Master password or instructions rejected by support@hackerrank.com.',
					},
				],
			},
			{ status: 422 },
		),
	);
	await expect(
		api().tests.update({
			id: 'test-1',
			master_password: '',
			instructions: '',
		}),
	).rejects.toThrow(
		'Master password or instructions rejected by support@hackerrank.com.',
	);
	expect(scrubText('Empty! Retain this.', [{ text: '', exact: false }])).toBe(
		'Empty! Retain this.',
	);
});

it('redacts caller values in errors without erasing the vendor support address', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						detail: `Rejected Candidate sample@example.com, bearer=${token}; contact support@hackerrank.com.`,
					},
				],
			},
			{ status: 400 },
		),
	);
	await expect(
		api().testCandidates.invite({
			testId: 'test-1',
			email: 'sample@example.com',
		}),
	).rejects.toThrow(
		'Rejected Candidate [REDACTED], bearer=[REDACTED]; contact support@hackerrank.com.',
	);
});

it('masks credential and audit fields at every depth in ordinary reads', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [
				{
					source_id: 17,
					modified_fields: ['password'],
					modified_values: { unrelated: 'sample private value' },
					log: '{"master_password":"mock-private","result":"created"}',
					urls: ['https://example.com/signed?signature=mock'],
				},
			],
		}),
	);
	await expect(api().auditLogs.list({})).resolves.toEqual({
		data: [
			{
				source_id: 17,
				modified_fields: ['password'],
				log: '{"result":"created"}',
				urls: ['[REDACTED]'],
			},
		],
	});
});

it('reports an unexpected successful write without returning the invite link', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				id: [123],
				invite_link: 'https://example.com/private-link',
				test_link: 'https://example.com/login?b=fixture',
				extra: { token: 'mock-unexpected' },
			},
			{ status: 201 },
		),
	);
	await expect(
		api().testCandidates.invite({
			testId: 'test-1',
			email: 'fixture@example.com',
		}),
	).resolves.toEqual({ ok: true, status: 201, body: { id: [123], extra: {} } });
});

it('validates path selectors and rejects an empty write before a request', async () => {
	await expect(api().users.get({ id: '..' })).rejects.toThrow(
		'Invalid HackerRank Work input',
	);
	await expect(api().teams.update({ id: 'team-1' })).rejects.toThrow(
		'Provide at least one documented field',
	);
	await expect(api().interviews.list({ orderBy: 'title' })).rejects.toThrow(
		'orderDir is required',
	);
});

it('preserves a long Retry-After without retrying forever', async () => {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 429,
			headers: { 'Retry-After': '60' },
		}),
	);
	await expect(api().users.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 60000,
	});
	expect(send).toHaveBeenCalledTimes(1);
});

it('does not retry an invite after a server error', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api().testCandidates.invite({
			testId: 'test-1',
			email: 'fixture@example.com',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(send).toHaveBeenCalledTimes(1);
});

it('uses stored credentials first and keeps the option on the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hackerrankwork', 'default');
		const corsair = createCorsair({
			plugins: [hackerrankwork({ key: token })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ data: [] }));
		const defaultTenant = corsair.withTenant('default').hackerrankwork;
		const otherTenant = corsair.withTenant('other').hackerrankwork;
		await defaultTenant.api.users.list({});
		await expect(otherTenant.api.users.list({})).rejects.toThrow();
		for (const [tenant, value] of [
			[defaultTenant, 'mock-default-saved'],
			[otherTenant, 'mock-other-saved'],
		] as const) {
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_api_key(value);
			await tenant.api.users.list({});
		}
		expect(
			send.mock.calls.map(([, request]) =>
				new Headers(request?.headers).get('authorization'),
			),
		).toEqual([
			`Bearer ${token}`,
			'Bearer mock-default-saved',
			'Bearer mock-other-saved',
		]);
	} finally {
		db.cleanup();
	}
});
