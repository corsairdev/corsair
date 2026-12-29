import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	createTempoOperation,
	getTempoOutputSchema,
	TEMPO_OPERATION_IDS,
	tempoEndpointMeta,
} from './endpoints';
import { TempoManifestSchema } from './endpoints/manifest';
import type { TempoOperationId } from './endpoints/operation-types';
import type { TempoContext } from './index';
import { tempo } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import contracts from './reference-fixtures.json';
import manifest from './tempo-manifest.json';

const token = 'mock-tempo-bearer';
const ctx = { key: JSON.stringify(['global', token]) } as TempoContext;
const api = () => createCorsair({ plugins: [tempo({ key: token })] }).tempo.api;
const host = 'https://api.tempo.io';

it('requires destructive approval for team updates that can archive a team', () => {
	expect(tempoEndpointMeta['teams.update'].riskLevel).toBe('destructive');
});

it('validates the manifest and exercises every route', () => {
	expect(TempoManifestSchema.safeParse(manifest).success).toBe(true);
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...TEMPO_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'calls the documented wire contract for $id',
	async (fixture) => {
		const sample = fixture.success[0];
		if (!sample) throw new Error('Missing a response example');
		const [status, value] = sample;
		if (typeof status !== 'number') throw new Error('Missing response status');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				value === null
					? new Response(null, { status })
					: Response.json(value, { status }),
			);
		const call = createTempoOperation(fixture.id as TempoOperationId) as (
			ctx: TempoContext,
			args: object,
		) => Promise<unknown>;
		const result = await call(ctx, fixture.args);
		const [url, init] = send.mock.calls[0] ?? [];
		const parsed = new URL(String(url));
		expect(parsed.origin).toBe(host);
		expect(parsed.pathname).toBe(fixture.path);
		expect(init?.method).toBe(fixture.method);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${token}`,
		);
		for (const [key, expected] of Object.entries(fixture.query)) {
			expect(
				parsed.searchParams.getAll(key).flatMap((v) => v.split(',')),
			).toEqual((Array.isArray(expected) ? expected : [expected]).map(String));
		}
		expect(new Set(parsed.searchParams.keys()).size).toBe(
			Object.keys(fixture.query).length,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			fixture.body ?? (init?.body ? {} : undefined),
		);
		expect(result).toEqual(
			value === null ? { ok: true, status } : maskOutput(value, token),
		);
	},
);

it('parses documented success examples', () => {
	const failures = contracts.flatMap(({ id, success }) =>
		success
			.filter(
				([, value]) =>
					value !== null &&
					!getTempoOutputSchema(id).safeParse(maskOutput(value, token)).success,
			)
			.map(() => id),
	);
	expect(failures).toEqual([]);
});

it('preserves offset pagination and sends the next worklogs page', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				metadata: {
					count: 50,
					offset: 0,
					limit: 50,
					next: 'https://api.tempo.io/4/worklogs?offset=50&limit=50',
				},
				results: [],
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				metadata: { count: 1, offset: 50, limit: 50 },
				results: [],
			}),
		);
	await expect(
		api().worklogs.list({ offset: 0, limit: 50 }),
	).resolves.toMatchObject({
		metadata: { next: 'https://api.tempo.io/4/worklogs?offset=50&limit=50' },
	});
	await api().worklogs.list({ offset: 50, limit: 50 });
	expect(
		send.mock.calls.map(([url, init]) => [String(url), init?.method]),
	).toEqual([
		['https://api.tempo.io/4/worklogs?offset=0&limit=50', 'GET'],
		['https://api.tempo.io/4/worklogs?offset=50&limit=50', 'GET'],
	]);
});

it('deletes a worklog by ID with an empty result', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(api().worklogs.delete({ id: '1' })).resolves.toEqual({
		ok: true,
		status: 204,
	});
	expect(send).toHaveBeenCalledWith(
		'https://api.tempo.io/4/worklogs/1',
		expect.objectContaining({
			method: 'DELETE',
		}),
	);
});

it('keeps multiple provider errors while scrubbing a token and a person ID', async () => {
	const accountId = '712020:33c2f5ef-5063-4f26-9f7c-21de949205bd';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{ message: 'Permission denied.' },
					{ message: `Token ${token} cannot access ${accountId}.` },
				],
			},
			{ status: 403 },
		),
	);
	await expect(api().worklogs.listByUser({ accountId })).rejects.toMatchObject({
		status: 403,
		message:
			'Tempo HTTP 403: Permission denied. | Token [REDACTED] cannot access [REDACTED].',
	});
});

it.each(['', ' '])(
	'skips blank customer content and credential values (%p)',
	(text) => {
		const echoes: Echo[] = [];
		collectEcho(text, {}, 'sharedSecret', echoes);
		collectEcho(text, {}, 'description', echoes);
		expect(echoes).toEqual([]);
		expect(
			scrubText('The description was invalid.', [{ text, exact: false }]),
		).toBe('The description was invalid.');
	},
);

it('keeps the body of an irregular write response while dropping credentials', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ sharedSecret: 'mock-lost-secret', active: true }]),
		);
	await expect(api().worklogs.delete({ id: '1' })).resolves.toEqual({
		ok: true,
		status: 200,
		body: [{ active: true }],
	});
});

it('prefers saved tokens and regions independently with an initialized database', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tempo');
		const corsair = createCorsair({
			plugins: [tempo({ key: token, region: 'eu' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const current = corsair.withTenant('default').tempo;
		await current.keys.issue_new_dek();
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ results: [] }))
			.mockResolvedValueOnce(Response.json({ results: [] }))
			.mockResolvedValueOnce(Response.json({ results: [] }));
		await current.api.worklogs.list({});
		await current.keys.set_api_key('stored-key');
		await current.api.worklogs.list({});
		await current.keys.set_region('us');
		await current.api.worklogs.list({});
		expect(
			send.mock.calls.map(([url, req]) => [
				new URL(String(url)).hostname,
				new Headers(req?.headers).get('authorization'),
			]),
		).toEqual([
			['api.eu.tempo.io', `Bearer ${token}`],
			['api.eu.tempo.io', 'Bearer stored-key'],
			['api.us.tempo.io', 'Bearer stored-key'],
		]);
	} finally {
		db.cleanup();
	}
});

it('refreshes a named OAuth connection using its registered redirect URI and saved API region', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'tempo', 'team');
		const corsair = createCorsair({
			plugins: [
				tempo({
					authType: 'oauth_2',
					jiraUrl: 'https://demo.atlassian.net',
					region: 'us',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const app = corsair.keys.tempo;
		await app.issue_new_dek();
		await app.set_client_id('mock-tempo-app');
		await app.set_client_secret('mock-tempo-client-secret');
		await app.set_redirect_url('https://example.com/oauth/callback');
		const tenant = corsair.withTenant('team').tempo;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_access_token('mock-old-token');
		await tenant.keys.set_refresh_token('mock-old-refresh');
		await tenant.keys.set_expires_at('1');
		await tenant.keys.set_region('eu');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-new-token',
					refresh_token: 'mock-new-refresh',
					expires_in: 3600,
					token_type: 'Bearer',
				}),
			)
			.mockResolvedValueOnce(Response.json({ results: [] }));
		await expect(tenant.api.worklogs.list({})).resolves.toEqual({
			results: [],
		});
		expect(send.mock.calls.map(([url]) => String(url))).toEqual([
			'https://api.tempo.io/oauth/token/',
			'https://api.eu.tempo.io/4/worklogs',
		]);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)),
			),
		).toMatchObject({
			grant_type: 'refresh_token',
			redirect_uri: 'https://example.com/oauth/callback',
			refresh_token: 'mock-old-refresh',
		});
		expect(
			new Headers(send.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer mock-new-token');
	} finally {
		db.cleanup();
	}
});

it('posts a worklog to the documented route with Jira issue and author fields', async () => {
	const body = {
		authorAccountId: '712020:33c2f5ef-5063-4f26-9f7c-21de949205bd',
		issueId: 10000,
		startDate: '2023-05-08',
		startTime: '08:30:00',
		timeSpentSeconds: 3600,
	};
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ tempoWorklogId: 1 }));
	await api().worklogs.create(body);
	expect(send).toHaveBeenCalledWith(
		'https://api.tempo.io/4/worklogs',
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify(body),
		}),
	);
});
