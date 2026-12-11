import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { CompanyCamContext, CompanyCamOperationId } from './index';
import { companycam, createCompanyCamOperation } from './index';
import routes from './reference-routes.json';

const token = 'mock-companycam-access';
const secret = 'mock-companycam-webhook';
const ctx = {
	key: token,
	tenantId: 'default',
	options: { webhookSecret: secret },
} as CompanyCamContext;
const projectAddress = {
	street_address_1: '100 Sample Way',
	city: 'Lincoln',
	state: 'NE',
	postal_code: '68502',
	country: 'US',
};
function json(value: unknown, status = 200) {
	return new Response(JSON.stringify(value), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}
function envelope(data: unknown, meta = {}) {
	return { data, errors: [], meta };
}
function queue(...responses: Response[]) {
	const mock = jest.spyOn(globalThis, 'fetch');
	for (const response of responses) mock.mockResolvedValueOnce(response);
	return mock;
}
function sent(mock: jest.SpiedFunction<typeof fetch>, index = 0) {
	const [input, init] = mock.mock.calls[index] ?? [];
	expect(input).toBeDefined();
	return {
		url: new URL(String(input)),
		init,
		headers: new Headers(init?.headers),
	};
}

const routesFromSpec = routes as [
	CompanyCamOperationId,
	string,
	string,
	Record<string, unknown>,
][];
const ticket = () =>
	envelope({
		upload_id: '123',
		upload_url:
			'https://example-bucket.s3.amazonaws.com/site.png?X-Amz-Signature=synthetic',
		method: 'PUT',
		headers: { 'Content-Type': 'image/png', 'Content-MD5': 'test-checksum' },
		expires_in: 300,
	});
it.each(routesFromSpec)(
	'%s sends the published method and route',
	async (id, method, path, args) => {
		const mock =
			id === 'uploads.send'
				? queue(json(ticket(), 201), new Response(null, { status: 200 }))
				: queue(new Response(null, { status: 204 }));
		await createCompanyCamOperation(id)(ctx, args as never);
		const { url, init, headers } = sent(mock);
		expect(url.origin).toBe('https://api.companycam.com');
		expect(url.pathname).toBe(
			path.replace(/\{(\w+)\}/g, (_, name: string) =>
				encodeURIComponent(String(args[name])),
			),
		);
		expect(init?.method).toBe(method);
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		expect(init?.redirect).toBe('manual');
	},
);

it('follows the next cursor with the same project list limit', async () => {
	const mock = queue(
		json(
			envelope([{ id: '123', name: 'Exterior inspection' }], {
				next_cursor: 'next-page',
				has_next: true,
			}),
		),
		json(
			envelope([{ id: '124', name: 'Window repair' }], {
				next_cursor: null,
				has_next: false,
			}),
		),
	);
	const list = createCompanyCamOperation('projects.list');
	await expect(list(ctx, { limit: 1 })).resolves.toMatchObject({
		data: [{ id: '123' }],
		meta: { next_cursor: 'next-page' },
	});
	await list(ctx, { limit: 1, after: 'next-page' });
	expect(sent(mock).url.href).toBe(
		'https://api.companycam.com/public_api/v1/projects?limit=1',
	);
	const next = sent(mock, 1).url;
	expect(next.pathname).toBe('/public_api/v1/projects');
	expect(next.searchParams.get('after')).toBe('next-page');
	expect(next.searchParams.get('limit')).toBe('1');
});
it('creates a project with the vendor project envelope', async () => {
	const mock = queue(
		json(envelope({ id: '123', name: 'Exterior inspection' }), 201),
	);
	await expect(
		createCompanyCamOperation('projects.create')(ctx, {
			project: { ...projectAddress, name: 'Exterior inspection' },
		}),
	).resolves.toMatchObject({ data: { id: '123' } });
	const { url, init } = sent(mock);
	expect(url.href).toBe('https://api.companycam.com/public_api/v1/projects');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		project: { ...projectAddress, name: 'Exterior inspection' },
	});
});
it('uploads a photo as Rails multipart with the optional acting-user header', async () => {
	const mock = queue(json(envelope({ id: '125' }), 201));
	await createCompanyCamOperation('projectPhotos.upload')(ctx, {
		project_id: 123,
		actingUserEmail: 'builder@example.com',
		photo_data: {
			filename: 'site.png',
			contentType: 'image/png',
			base64: 'iVBORw0KGgo=',
		},
		captured_at: '2026-12-10T18:00:00Z',
	});
	const { url, init, headers } = sent(mock);
	expect(url.href).toBe(
		'https://api.companycam.com/public_api/v1/projects/123/photos',
	);
	expect(headers.get('x-companycam-user')).toBe('builder@example.com');
	const form = init?.body as FormData;
	expect([...form.keys()]).toEqual(['photo[photo_data]', 'photo[captured_at]']);
	expect(form.get('photo[photo_data]')).toMatchObject({
		name: 'site.png',
		type: 'image/png',
		size: 8,
	});
	expect(form.get('photo[captured_at]')).toBe('2026-12-10T18:00:00Z');
});
it('uploads bytes to the documented signed S3 destination without forwarding bearer auth', async () => {
	const mock = queue(json(ticket(), 201), new Response(null, { status: 200 }));
	expect(
		await createCompanyCamOperation('uploads.send')(ctx, {
			file: {
				filename: 'site.png',
				contentType: 'image/png',
				base64: 'iVBORw0KGgo=',
			},
		}),
	).toEqual(envelope({ upload_id: '123', expires_in: 300 }));
	const first = sent(mock);
	expect(first.url.href).toBe(
		'https://api.companycam.com/public_api/v1/uploads',
	);
	expect(JSON.parse(String(first.init?.body))).toEqual({
		upload: {
			filename: 'site.png',
			content_type: 'image/png',
			checksum: expect.any(String),
		},
	});
	const second = sent(mock, 1);
	expect(second.url.hostname).toBe('example-bucket.s3.amazonaws.com');
	expect(second.init?.method).toBe('PUT');
	expect(second.headers.get('authorization')).toBeNull();
	expect(Buffer.from(second.init?.body as ArrayBuffer).toString('base64')).toBe(
		'iVBORw0KGgo=',
	);
});
it('deletes a project with an empty successful response', async () => {
	const mock = queue(new Response(null, { status: 204 }));
	await expect(
		createCompanyCamOperation('projects.delete')(ctx, { id: 123 }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(sent(mock).url.href).toBe(
		'https://api.companycam.com/public_api/v1/projects/123',
	);
	expect(sent(mock).init?.method).toBe('DELETE');
});
it.each(['', ' '])(
	'preserves the provider reason when the project name is %j',
	async (name) => {
		queue(
			json(
				{
					data: {},
					errors: [
						{ code: 'invalid_parameter', message: "Name can't be blank" },
					],
					meta: {},
				},
				422,
			),
		);
		await expect(
			createCompanyCamOperation('projects.create')(ctx, {
				project: { ...projectAddress, name },
			}),
		).rejects.toMatchObject({
			status: 422,
			message: "CompanyCam 422: Name can't be blank (invalid_parameter)",
		});
	},
);
it('uses the configured webhook token and removes echoed signing credentials', async () => {
	const mock = queue(
		json(
			envelope({
				id: '42',
				token: secret,
				enabled: true,
				url: 'https://example.com/callback',
			}),
			201,
		),
	);
	await expect(
		createCompanyCamOperation('webhooks.create')(ctx, {
			webhook: {
				url: 'https://example.com/callback',
				scopes: ['project.created'],
			},
		}),
	).resolves.toEqual(
		envelope({ id: '42', enabled: true, url: 'https://example.com/callback' }),
	);
	expect(JSON.parse(String(sent(mock).init?.body))).toEqual({
		webhook: {
			url: 'https://example.com/callback',
			scopes: ['project.created'],
			token: secret,
		},
	});
});
it('prefers the saved access key and uses the inline key if storage has no key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'companycam', 'default');
		const corsair = createCorsair({
			plugins: [companycam({ key: token })],
			database: db.db,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		const mock = queue(json(envelope([])), json(envelope([])));
		await corsair.companycam.api.projects.list({});
		expect(sent(mock).headers.get('authorization')).toBe(`Bearer ${token}`);
		await corsair.companycam.keys.issue_new_dek();
		await corsair.companycam.keys.set_api_key('mock-companycam-stored');
		await corsair.companycam.api.projects.list({});
		expect(sent(mock, 1).headers.get('authorization')).toBe(
			'Bearer mock-companycam-stored',
		);
	} finally {
		db.cleanup();
	}
});

it('selects the saved webhook signing secret before the inline default', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'companycam', 'default');
		const corsair = createCorsair({
			plugins: [companycam({ key: token, webhookSecret: secret })],
			database: db.db,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		const mock = queue(
			json(envelope({ id: '42' }), 201),
			json(envelope({ id: '43' }), 201),
		);
		const input = {
			webhook: {
				url: 'https://example.com/callback',
				scopes: ['project.created' as const],
			},
		};
		await corsair.companycam.api.webhooks.create(input);
		expect(JSON.parse(String(sent(mock).init?.body)).webhook.token).toBe(
			secret,
		);
		await corsair.companycam.keys.issue_new_dek();
		await corsair.companycam.keys.set_webhook_signature(
			'mock-companycam-signature-stored',
		);
		await corsair.companycam.api.webhooks.create(input);
		expect(JSON.parse(String(sent(mock, 1).init?.body)).webhook.token).toBe(
			'mock-companycam-signature-stored',
		);
	} finally {
		db.cleanup();
	}
});

it('passes project group continuation cursors to the list route', async () => {
	const mock = queue(
		json(envelope([], { has_next: true, next_cursor: 'test-continuation' })),
		json(envelope([], { has_next: false, next_cursor: null })),
	);
	const list = createCompanyCamOperation('projectGroups.list');
	await expect(list(ctx, { limit: 10 })).resolves.toMatchObject({
		meta: { next_cursor: 'test-continuation' },
	});
	await list(ctx, { limit: 10, after: 'test-continuation' });
	expect(sent(mock, 1).url.searchParams.get('after')).toBe('test-continuation');
});

it('removes an echoed punctuation-only password from the provider error', async () => {
	const password = '!@#$%^&*!';
	queue(
		json({ errors: [{ message: `Password ${password} is invalid.` }] }, 422),
	);
	const error = await createCompanyCamOperation('users.create')(ctx, {
		user: {
			first_name: 'Test',
			last_name: 'User',
			email_address: 'builder@example.com',
			password,
		},
	}).catch((reason: unknown) => reason);
	expect(error).toMatchObject({
		status: 422,
		message: expect.stringContaining('[REDACTED]'),
	});
	expect(JSON.stringify(error)).not.toContain(password);
});
