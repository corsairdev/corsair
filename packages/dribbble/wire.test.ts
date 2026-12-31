import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { DribbbleOperationId } from './index';
import { dribbble, dribbbleEndpointSchemas } from './index';
import fixtures from './reference-fixtures.json';

const sample = { id: 471756, title: 'Sasquatch', width: 400, height: 300 };
const mockToken = 'mock-dribbble-token';
const host = 'https://api.dribbble.com/v2';
const image = {
	base64: 'iVBORw0KGgo=',
	filename: 'sasquatch.png',
	contentType: 'image/png',
};
const api = () =>
	createCorsair({ plugins: [dribbble({ accessToken: mockToken })] }).dribbble
		.api;
function wire(method: string, path: string) {
	const [url, request] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe(host + path);
	expect(request?.method).toBe(method);
	expect(new Headers(request?.headers).get('Authorization')).toBe(
		`Bearer ${mockToken}`,
	);
	return request;
}

it('pages through the authenticated user shots using Link', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json([sample], {
			headers: {
				Link: '<https://api.dribbble.com/v2/user/shots?page=2>; rel="next"',
			},
		}),
	);
	const first = await api().shots.list({ page: 1 });
	expect(first).toMatchObject({ data: [sample], pagination: { nextPage: 2 } });
	wire('GET', '/user/shots?page=1');
	jest.mocked(fetch).mockResolvedValueOnce(Response.json([]));
	const next = 'pagination' in first ? first.pagination?.nextPage : undefined;
	await expect(api().shots.list({ page: next })).resolves.toMatchObject({
		data: [],
	});
	wire('GET', '/user/shots?page=2');
});

it('uploads the shot as multipart and returns its ID from Location', async () => {
	const location = 'https://api.dribbble.com/v2/shots/471756';
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			new Response(null, { status: 202, headers: { Location: location } }),
		);
	await expect(
		api().shots.create({
			image,
			title: 'Sasquatch',
			tags: ['sasquatch', 'illustration'],
		}),
	).resolves.toEqual({ data: { location, shotId: 471756 } });
	const req = wire('POST', '/shots');
	expect(req?.redirect).toBe('manual');
	expect(req?.body).toBeInstanceOf(FormData);
	const form = req?.body as FormData;
	expect(form.get('image')).toBeInstanceOf(File);
	expect(form.getAll('tags[]')).toEqual(['sasquatch', 'illustration']);
	expect(form.get('title')).toBe('Sasquatch');
});

it('sends the bare JSON body with the Dribbble write media type', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(sample));
	await expect(
		api().shots.update({
			id: 471756,
			title: 'Sasquatch',
			tags: [],
			team_id: '',
		}),
	).resolves.toHaveProperty('data.id', 471756);
	const req = wire('PUT', '/shots/471756');
	expect(req?.body).toBe('{"title":"Sasquatch","tags":[],"team_id":""}');
	expect(new Headers(req?.headers).get('Content-Type')).toBe(
		'application/x-www-form-urlencoded',
	);
});

it('deletes an attachment with no request body', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api().attachments.delete({ shot: 471756, id: 206165 }),
	).resolves.toEqual({ ok: true, status: 204 });
	expect(
		wire('DELETE', '/shots/471756/attachments/206165')?.body,
	).toBeUndefined();
});

it.each(['', ' ', '-'])(
	'keeps the documented validation error for a %j description',
	async (description) => {
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					message: 'Validation failed.',
					errors: [{ attribute: 'body', message: "can't be blank" }],
				},
				{ status: 422 },
			),
		);
		await expect(
			api().shots.update({ id: 471756, description }),
		).rejects.toMatchObject({
			status: 422,
			message: "Dribbble HTTP 422: Validation failed. body: can't be blank",
		});
	},
);

it('says that another person’s shot is out of reach, not only "Not found."', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ message: 'Not found.' }, { status: 404 }),
		);
	const said =
		"Not found. Dribbble's API only works with shots the connected account owns, and a new upload answers this until Dribbble has processed it. To find other people's shots, search the web for pages on dribbble.com.";
	await expect(api().shots.get({ id: 24000000 })).rejects.toMatchObject({
		status: 404,
		message: `Dribbble HTTP 404: ${said}`,
		body: { message: said },
	});
});

it('does not retry a 429 after a daily window', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{ message: 'API rate limit exceeded.' },
			{
				status: 429,
				headers: {
					'X-RateLimit-Reset': String(Math.floor(Date.now() / 1000) + 86400),
					'X-RateLimit-Remaining': '0',
				},
			},
		),
	);
	await expect(api().shots.list({})).rejects.toMatchObject({
		status: 429,
		message: 'Dribbble HTTP 429: API rate limit exceeded.',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('validates unexpected fields inside file inputs before resolving them', async () => {
	await expect(
		api().shots.create({
			title: 'Sasquatch',
			image: { ...image, extension: true },
		} as never),
	).rejects.toThrow('Invalid Dribbble input');
	expect(fetch).not.toHaveBeenCalled();
});

it('reads an OAuth access token from a named tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'dribbble', 'designer');
		const corsair = createCorsair({
			plugins: [dribbble({ accessToken: 'different-default' })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const tenant = corsair.withTenant('designer').dribbble;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_access_token(mockToken);
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json({ id: 1, login: 'dribbble', can_upload_shot: true }),
			);
		await expect(tenant.api.users.getCurrent({})).resolves.toHaveProperty(
			'data.can_upload_shot',
			true,
		);
		wire('GET', '/user');
	} finally {
		await db.cleanup();
	}
});

it('reads the token of a connection made through Corsair', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'dribbble', 'designer');
		const corsair = createCorsair({
			plugins: [dribbble({ authType: 'managed' })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'ck_test',
				signingSecret: 'mock-signing-secret',
			},
		});
		const tenant = corsair.withTenant('designer').dribbble;
		await tenant.keys.issue_new_dek();
		await expect(tenant.api.users.getCurrent({})).rejects.toThrow(
			'auth-missing:dribbble:managed',
		);
		// Dribbble's token response has no expiry and no refresh token.
		await tenant.keys.set_access_token(mockToken);
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ id: 1, login: 'dribbble' }));
		await expect(tenant.api.users.getCurrent({})).resolves.toHaveProperty(
			'data.login',
			'dribbble',
		);
		wire('GET', '/user');
	} finally {
		await db.cleanup();
	}
});

it.each(fixtures)(
	'honors the public reference for $id',
	async ({ id, method, path, args, responses, files, body }) => {
		const schema = dribbbleEndpointSchemas[id as DribbbleOperationId];
		expect(schema.input.safeParse(args).success).toBe(true);
		for (const data of responses)
			expect(schema.output.safeParse({ data }).success).toBe(true);
		const instance = api() as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const [group, verb] = id.split('.');
		const action = instance[group ?? '']?.[verb ?? ''];
		expect(action).toBeDefined();
		const inputs = files ? { ...args, [files]: image } : args;
		const data = responses[0];
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				data === undefined
					? new Response(null, { status: 204 })
					: Response.json(data),
			);
		const result = await action?.(inputs);
		if (data === undefined) expect(result).toEqual({ ok: true, status: 204 });
		else expect(result).toHaveProperty('data');
		const req = wire(method, path);
		if (files) expect((req?.body as FormData).get(files)).toBeInstanceOf(File);
		else if (body) expect(JSON.parse(String(req?.body))).toEqual(body);
		else expect(req?.body).toBeUndefined();
	},
);
