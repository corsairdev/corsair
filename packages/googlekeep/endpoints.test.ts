import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { googlekeepEndpoints as api } from './endpoints';
import type { GoogleKeepContext } from './index';
import { googlekeep, googlekeepEndpointSchemas as schemas } from './index';

const note = 'notes/1rF1MivA5l0';
const attachment = 'notes/1rF1MivA5l0/attachments/59Y6n';
const permission = 'notes/1rF1MivA5l0/permissions/8bD1G';
const token = 'mock-keep-access';
const ctx = { key: token } as GoogleKeepContext;

function json(data: unknown, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}
function queue(...replies: Response[]) {
	const mock = jest.spyOn(globalThis, 'fetch');
	for (const reply of replies) mock.mockResolvedValueOnce(reply);
	return mock;
}
function sent(mock: jest.SpiedFunction<typeof fetch>, index = 0) {
	const [target, init] = mock.mock.calls[index] ?? [];
	expect(target).toBeDefined();
	return {
		url: new URL(String(target)),
		init,
		headers: new Headers(init?.headers),
	};
}

it('uses the next page token with the same list filter', async () => {
	const mock = queue(
		json({
			notes: [{ name: note, title: 'Project handoff' }],
			nextPageToken: 'page-2',
		}),
		json({ notes: [] }),
	);
	const input = { filter: 'trashed = false', pageSize: 1 };
	await expect(api.notes.list(ctx, input)).resolves.toMatchObject({
		notes: [{ name: note }],
		nextPageToken: 'page-2',
	});
	await expect(
		api.notes.list(ctx, { ...input, pageToken: 'page-2' }),
	).resolves.toEqual({ notes: [] });
	const first = sent(mock);
	expect(first.url.href).toBe(
		'https://keep.googleapis.com/v1/notes?pageSize=1&filter=trashed+%3D+false',
	);
	expect(first.headers.get('authorization')).toBe(`Bearer ${token}`);
	expect(first.init?.method).toBe('GET');
	expect(sent(mock, 1).url.searchParams.get('pageToken')).toBe('page-2');
});

it('gets a note using the slash-separated resource name and masks permission email fields', async () => {
	const mock = queue(
		json({
			name: note,
			title: 'Project handoff',
			permissions: [
				{
					name: permission,
					role: 'WRITER',
					email: 'writer@example.com',
					user: { email: 'writer@example.com' },
				},
			],
		}),
	);
	expect(await api.notes.get(ctx, { name: note })).toEqual({
		name: note,
		title: 'Project handoff',
		permissions: [{ name: permission, role: 'WRITER', user: {} }],
	});
	expect(sent(mock).url.href).toBe(`https://keep.googleapis.com/v1/${note}`);
});

it('posts a checklist with one nested item', async () => {
	const body = {
		title: 'Project handoff',
		body: {
			list: {
				listItems: [
					{
						text: { text: 'Review the design' },
						childListItems: [
							{ text: { text: 'Check the mobile layout' }, checked: true },
						],
					},
				],
			},
		},
	};
	const mock = queue(json({ name: note, ...body }, 201));
	await expect(api.notes.create(ctx, body)).resolves.toMatchObject({
		name: note,
		...body,
	});
	const { url, init, headers } = sent(mock);
	expect(url.href).toBe('https://keep.googleapis.com/v1/notes');
	expect(init?.method).toBe('POST');
	expect(headers.get('content-type')).toBe('application/json');
	expect(JSON.parse(String(init?.body))).toEqual(body);
});

it('rejects unknown fields in a note body before sending', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.notes.create(ctx, {
			body: { text: { text: 'Design', extra: true } },
		} as never),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('deletes the note with an empty 200 acknowledgment', async () => {
	const mock = queue(new Response(null));
	await expect(api.notes.delete(ctx, { name: note })).resolves.toEqual({
		success: true,
		status: 200,
	});
	expect(sent(mock).url.href).toBe(`https://keep.googleapis.com/v1/${note}`);
	expect(sent(mock).init?.method).toBe('DELETE');
	expect(sent(mock).init?.body).toBeUndefined();
});

it('creates WRITER permissions atomically with the vendor request envelope', async () => {
	const requests = [
		{
			parent: note,
			permission: {
				user: { email: 'writer@example.com' },
				role: 'WRITER' as const,
			},
		},
	];
	const mock = queue(
		json({ permissions: [{ name: permission, role: 'WRITER' }] }),
	);
	await expect(
		api.permissions.createMany(ctx, { parent: note, requests }),
	).resolves.toMatchObject({
		permissions: [{ name: permission, role: 'WRITER' }],
	});
	const { url, init } = sent(mock);
	expect(url.href).toBe(
		`https://keep.googleapis.com/v1/${note}/permissions:batchCreate`,
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({ requests });
});

it('deletes a batch of permissions using the parent path and the full names', async () => {
	const mock = queue(json({}));
	await expect(
		api.permissions.deleteMany(ctx, { parent: note, names: [permission] }),
	).resolves.toEqual({
		success: true,
		status: 200,
		body: {},
	});
	const { url, init } = sent(mock);
	expect(url.href).toBe(
		`https://keep.googleapis.com/v1/${note}/permissions:batchDelete`,
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({ names: [permission] });
});

it('reads metadata and fetches bytes using the required mimeType and alt parameters', async () => {
	const mock = queue(
		json({ name: attachment, mimeType: ['image/png'] }),
		new Response(new Uint8Array([137, 80, 78, 71]), {
			headers: { 'content-type': 'image/png' },
		}),
	);
	await expect(api.attachments.get(ctx, { name: attachment })).resolves.toEqual(
		{ name: attachment, mimeType: ['image/png'] },
	);
	await expect(
		api.attachments.download(ctx, { name: attachment, mimeType: 'image/png' }),
	).resolves.toMatchObject({
		contentType: 'image/png',
		contentBase64: 'iVBORw==',
	});
	expect(sent(mock).url.href).toBe(
		`https://keep.googleapis.com/v1/${attachment}`,
	);
	expect(sent(mock, 1).url.href).toBe(
		`https://keep.googleapis.com/v1/${attachment}?alt=media&mimeType=image%2Fpng`,
	);
});

it.each(['', ' '])(
	'preserves Google error details when a title is %j',
	async (title) => {
		queue(
			json(
				{
					error: {
						code: 400,
						status: 'INVALID_ARGUMENT',
						message: 'The note body is required.',
						details: [
							{
								'@type': 'type.googleapis.com/google.rpc.BadRequest',
								fieldViolations: [
									{ field: 'body', description: 'Provide text or a list.' },
								],
							},
						],
					},
				},
				400,
			),
		);
		await expect(api.notes.create(ctx, { title })).rejects.toMatchObject({
			status: 400,
			message:
				'Google Keep 400: The note body is required. (INVALID_ARGUMENT) body: Provide text or a list.',
		});
	},
);

it('redacts credentials on an unexpected successful write response', async () => {
	queue(json([{ accessToken: token, email: 'writer@example.com' }], 201));
	await expect(api.notes.create(ctx, { title: 'Handoff' })).resolves.toEqual({
		success: true,
		status: 201,
		body: [{}],
	});
});

it('keeps the Retry-After reason without sleeping past the capped wait', async () => {
	const mock = queue(
		new Response(
			JSON.stringify({
				error: {
					code: 429,
					status: 'RESOURCE_EXHAUSTED',
					message: 'Quota exceeded.',
				},
			}),
			{
				status: 429,
				headers: { 'retry-after': '3600' },
			},
		),
	);
	await expect(api.notes.list(ctx, {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 3_600_000,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	{ errors: [{ reason: 'dailyLimitExceeded' }] },
	{ details: [{ violations: [{ quotaId: 'RequestsPerMonthPerProject' }] }] },
])('does not retry an exhausted quota without Retry-After', async (details) => {
	const mock = queue(
		json(
			{
				error: {
					code: 429,
					status: 'RESOURCE_EXHAUSTED',
					message: 'Quota exceeded.',
					...details,
				},
			},
			429,
		),
	);
	await expect(api.notes.list(ctx, {})).rejects.toMatchObject({ status: 429 });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('refreshes a Workspace OAuth token on a 401 and uses the new token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'googlekeep', 'workspace');
		const instance = createCorsair({
			plugins: [googlekeep()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		const app = instance.keys.googlekeep;
		const scoped = instance.withTenant('workspace').googlekeep;
		await app.issue_new_dek();
		await app.set_client_id('mock-keep-client');
		await app.set_client_secret('mock-keep-secret');
		await scoped.keys.issue_new_dek();
		await scoped.keys.set_access_token(token);
		await scoped.keys.set_refresh_token('mock-keep-refresh');
		await scoped.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 3600),
		);
		const mock = queue(
			json(
				{
					error: {
						status: 'UNAUTHENTICATED',
						message: 'Invalid authentication credentials.',
					},
				},
				401,
			),
			json({
				access_token: 'mock-keep-updated',
				expires_in: 3600,
				token_type: 'Bearer',
			}),
			json({ notes: [] }),
		);
		await expect(scoped.api.notes.list({})).resolves.toEqual({ notes: [] });
		expect(sent(mock, 1).url.href).toBe('https://oauth2.googleapis.com/token');
		expect(
			new URLSearchParams(String(sent(mock, 1).init?.body)).get(
				'refresh_token',
			),
		).toBe('mock-keep-refresh');
		expect(sent(mock, 2).headers.get('authorization')).toBe(
			'Bearer mock-keep-updated',
		);
	} finally {
		db.cleanup();
	}
});

it('parses the documented examples against each operation input', () => {
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<keyof typeof schemas, { args: unknown }>;
	};
	expect(Object.keys(docs.apiExamples)).toEqual(Object.keys(schemas));
	for (const [name, schema] of Object.entries(schemas)) {
		expect(
			schema.input.safeParse(
				docs.apiExamples[name as keyof typeof schemas].args,
			).success,
		).toBe(true);
	}
});
