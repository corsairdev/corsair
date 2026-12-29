import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jobadder } from './index';

const accessToken = 'mock-current-access';
const webhookId = '551d0540-8843-4cfd-ba91-edc7cf753887';

function corsairWithToken() {
	return createCorsair({ plugins: [jobadder({ key: accessToken })] });
}

it('follows the JobAdder candidates list offset and repeats the CandidateId filter', async () => {
	const corsair = corsairWithToken();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				items: [
					{ candidateId: 18220, firstName: 'Pon', lastName: 'Submitted' },
				],
				totalCount: 2,
				links: {
					next: 'https://api.jobadder.com/v2/candidates?Offset=1&Limit=1',
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				items: [{ candidateId: 10320 }],
				totalCount: 2,
			}),
		);
	const first = await corsair.jobadder.api.candidates.list({
		Offset: 0,
		Limit: 1,
		CandidateId: [18220, 10320],
	});
	expect(first.items?.[0]?.candidateId).toBe(18220);
	const offset = Number(
		new URL(first.links?.next ?? '').searchParams.get('Offset'),
	);
	const second = await corsair.jobadder.api.candidates.list({
		Offset: offset,
		Limit: 1,
		CandidateId: [18220, 10320],
	});
	expect(second.items?.[0]?.candidateId).toBe(10320);
	const requests = mock.mock.calls.map(([url, init]) => ({
		url: new URL(String(url)),
		method: init?.method,
		auth: new Headers(init?.headers).get('authorization'),
	}));
	expect(
		requests.map(({ url, method, auth }) => [
			url.origin + url.pathname,
			method,
			auth,
		]),
	).toEqual([
		[
			'https://api.jobadder.com/v2/candidates',
			'GET',
			'Bearer mock-current-access',
		],
		[
			'https://api.jobadder.com/v2/candidates',
			'GET',
			'Bearer mock-current-access',
		],
	]);
	expect(
		requests.map(({ url }) => [
			url.searchParams.get('Offset'),
			url.searchParams.get('Limit'),
			url.searchParams.getAll('CandidateId'),
		]),
	).toEqual([
		['0', '1', ['18220', '10320']],
		['1', '1', ['18220', '10320']],
	]);
});

it('creates a candidate note with the documented body and handles privacy deletion', async () => {
	const corsair = corsairWithToken();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ noteId: 1749, text: 'Confirmed interview availability.' },
				{ status: 201 },
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const note = await corsair.jobadder.api.candidates.notes.create({
		candidateId: 18220,
		text: 'Confirmed interview availability.',
		applicationId: [19916],
	});
	expect(note.noteId).toBe(1749);
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://api.jobadder.com/v2/candidates/18220/notes',
	);
	expect(mock.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		text: 'Confirmed interview availability.',
		applicationId: [19916],
	});
	await expect(
		corsair.jobadder.api.candidates.deleteForPrivacy({ candidateId: 18220 }),
	).resolves.toEqual({ success: true });
	expect(mock.mock.calls[1]?.[0]).toBe(
		'https://api.jobadder.com/v2/candidates/18220/privacy',
	);
	expect(mock.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it('preserves JobAdder validation reasons when optional identity and ordinary fields are empty', async () => {
	const corsair = corsairWithToken();
	const errorBody = {
		message: 'Validation error',
		errors: [
			{
				message: 'A note type is required.',
				fields: ['type'],
				code: 'MissingField',
			},
		],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () =>
			Response.json(errorBody, { status: 422 }),
		)
		.mockImplementationOnce(async () =>
			Response.json(errorBody, { status: 422 }),
		);
	for (const value of ['', ' ']) {
		await expect(
			corsair.jobadder.api.candidates.notes.create({
				candidateId: 18220,
				text: 'Confirmed interview availability.',
				type: value,
				reference: value,
			}),
		).rejects.toMatchObject({
			status: 422,
			message:
				'JobAdder 422: Validation error type: A note type is required. (MissingField)',
		});
	}
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('uses key and base URL options on an empty default account, then prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jobadder', 'default');
		const corsair = createCorsair({
			plugins: [
				jobadder({
					authType: 'api_key',
					key: accessToken,
					baseUrl: 'https://api-alt.jobadder.com/v2',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 23).toString('base64'),
		});
		await corsair.keys.jobadder.issue_new_dek();
		const keys = corsair.jobadder.keys;
		await keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ items: [], totalCount: 0 }),
			);
		await corsair.jobadder.api.jobs.list({});
		await keys.set_api_key('mock-saved-access');
		await corsair.jobadder.api.jobs.list({});
		await keys.set_api_base_url('https://api-sandbox.jobadder.com/v2');
		await corsair.jobadder.api.jobs.list({});
		expect(
			mock.mock.calls.map(([url, init]) => [
				url,
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			['https://api-alt.jobadder.com/v2/jobs', 'Bearer mock-current-access'],
			['https://api-alt.jobadder.com/v2/jobs', 'Bearer mock-saved-access'],
			['https://api-sandbox.jobadder.com/v2/jobs', 'Bearer mock-saved-access'],
		]);
	} finally {
		db.cleanup();
	}
});

it('refreshes an expired OAuth token with the documented form body for a named tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jobadder', 'harbor');
		const corsair = createCorsair({
			plugins: [jobadder()],
			database: db.db,
			kek: Buffer.alloc(32, 21).toString('base64'),
			multiTenancy: true,
		});
		const integration = corsair.keys.jobadder;
		await integration.issue_new_dek();
		await integration.set_client_id('mock-client');
		await integration.set_client_secret('mock-secret');
		const account = corsair.withTenant('harbor').jobadder;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('mock-expired');
		await account.keys.set_refresh_token('mock-refresh');
		await account.keys.set_expires_at('2020-01-01T00:00:00Z');
		await account.keys.set_api_base_url('https://api-sandbox.jobadder.com/v2');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-renewed',
					expires_in: 3600,
					token_type: 'Bearer',
					refresh_token: 'mock-rotated',
				}),
			)
			.mockResolvedValueOnce(Response.json({ items: [], totalCount: 0 }));
		await expect(account.api.jobs.list({ Limit: 2 })).resolves.toMatchObject({
			totalCount: 0,
		});
		expect(mock.mock.calls[0]?.[0]).toBe(
			'https://id.jobadder.com/connect/token',
		);
		expect(mock.mock.calls[0]?.[1]?.method).toBe('POST');
		expect(
			Object.fromEntries(
				new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body)),
			),
		).toEqual({
			client_id: 'mock-client',
			client_secret: 'mock-secret',
			grant_type: 'refresh_token',
			refresh_token: 'mock-refresh',
		});
		expect(mock.mock.calls[1]?.[0]).toBe(
			'https://api-sandbox.jobadder.com/v2/jobs?Limit=2',
		);
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer mock-renewed');
		expect(await account.keys.get_refresh_token()).toBe('mock-rotated');
	} finally {
		db.cleanup();
	}
});

it('routes two stored JobAdder webhook IDs and verifies each authorization value', async () => {
	const db = createTestDatabase();
	const secondId = 'f1b2ea83-e207-4089-a970-70e35540398c';
	try {
		await createIntegrationAndAccount(db.db, 'jobadder', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'jobadder-account-north',
				tenant_id: 'north',
				integration_id: 'jobadder-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [jobadder()],
			database: db.db,
			kek: Buffer.alloc(32, 22).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.jobadder.issue_new_dek();
		for (const [tenant, id, authorization] of [
			['harbor', webhookId, 'Bearer mock harbor'],
			['north', secondId, 'Bearer mock north'],
		] as const) {
			const keys = corsair.withTenant(tenant).jobadder.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_id(id);
			await keys.set_webhook_authorization(authorization);
		}
		const body = {
			apiVersion: 2,
			event: 'candidate_status_changed',
			eventId: '28288c41-f766-41fe-96f7-3dd4ae7f1c5a',
			eventDate: '2019-05-02T01:42:24Z',
			candidate: { candidateId: 18220 },
			statusChange: { newStatus: { name: 'Active', active: true } },
		};
		for (const [id, authorization] of [
			[webhookId, 'Bearer mock harbor'],
			[secondId, 'Bearer mock north'],
		]) {
			await expect(
				processWebhook(
					corsair,
					{ 'x-jobadder-webhookid': id, authorization },
					body,
				),
			).resolves.toMatchObject({
				plugin: 'jobadder',
				action: 'events.candidate_status_changed',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				{
					'x-jobadder-webhookid': webhookId,
					authorization: 'Bearer mock north',
				},
				body,
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, {}, body, undefined, {
				plugin: 'jobadder',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('passes attachment conversion MIME types as the vendor Accept header', async () => {
	const corsair = corsairWithToken();
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array([37, 80, 68, 70]), {
			headers: { 'content-type': 'application/pdf' },
		}),
	);
	await expect(
		corsair.jobadder.api.candidates.attachments.download({
			candidateId: 18220,
			attach: 42,
			accept: 'application/pdf',
		}),
	).resolves.toMatchObject({ contentType: 'application/pdf' });
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://api.jobadder.com/v2/candidates/18220/attachments/42',
	);
	expect(new Headers(mock.mock.calls[0]?.[1]?.headers).get('Accept')).toBe(
		'application/pdf',
	);
});

it('calls webhook hooks after authorization with contact fields masked', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			jobadder({
				webhookId,
				webhookAuthorization: 'Bearer mock-hook-credential',
				webhookHooks: { events: { candidate_status_changed: { after } } },
			}),
		],
	});
	const payload = {
		apiVersion: 2,
		event: 'candidate_status_changed',
		eventId: '28288c41-f766-41fe-96f7-3dd4ae7f1c5a',
		eventDate: '2019-05-02T01:42:24Z',
		eventUser: {
			userId: 42,
			email: 'person@example.com',
			mobile: '+12025550106',
		},
		candidate: {
			candidateId: 18220,
			email: 'candidate@example.com',
			mobile: '+12025550107',
		},
	};
	await processWebhook(
		corsair,
		{ 'x-jobadder-webhookid': webhookId, authorization: 'Bearer wrong' },
		payload,
	);
	expect(after).not.toHaveBeenCalled();
	await processWebhook(
		corsair,
		{
			'x-jobadder-webhookid': webhookId,
			authorization: 'Bearer mock-hook-credential',
		},
		payload,
	);
	expect(after).toHaveBeenCalledTimes(1);
	const data = after.mock.calls[0]?.[1]?.data;
	expect(data).toMatchObject({
		eventUser: { userId: 42 },
		candidate: { candidateId: 18220 },
	});
	expect(JSON.stringify(data)).not.toMatch(/example\.com|202555/);
});
