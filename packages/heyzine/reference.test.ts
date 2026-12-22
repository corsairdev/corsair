import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { heyzine } from './index';

const key = 'unit-heyzine-key';
const clientId = 'demo-client';
const api = () =>
	createCorsair({ plugins: [heyzine({ key, clientId })] }).heyzine.api;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;
beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

it.each(fixtures)(
	'$op sends the documented Heyzine request',
	async ({ op, url, method, args, response, auth }) => {
		fetchMock.mockResolvedValueOnce(Response.json(response));
		const [group = '', action = ''] = op.split('.');
		const client = api() as unknown as Record<
			string,
			Record<string, (value: unknown) => Promise<unknown>>
		>;
		await expect(client[group]![action]!(args)).resolves.toEqual(response);
		const [request, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(request)).toBe(url);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			auth ? `Bearer ${key}` : null,
		);
		expect(
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		).toEqual('body' in args ? args.body : undefined);
	},
);

it('preserves error messages for empty and punctuation-only titles', async () => {
	for (const title of ['', ' ', '-']) {
		fetchMock.mockResolvedValueOnce(
			Response.json({
				success: false,
				code: 422,
				msg: 'Provide a valid title.',
			}),
		);
		await expect(
			api().flipbooks.updateDesign({ body: { id: 'flipbook-id.pdf', title } }),
		).rejects.toMatchObject({
			status: 422,
			message: 'Heyzine HTTP 422: Provide a valid title.',
		});
	}
});

it('keeps echoed passwords out of successful and error responses', async () => {
	const password = 'sample-private-pass';
	fetchMock.mockResolvedValueOnce(
		Response.json({ success: true, code: 200, data: { password } }),
	);
	await expect(
		api().access.configure({
			body: { name: 'flipbook-id.pdf', mode: 'everyone', password },
		}),
	).resolves.toEqual({ success: true, code: 200, data: {} });
	fetchMock.mockResolvedValueOnce(
		Response.json({
			success: false,
			code: 400,
			msg: `Password ${password} rejected.`,
		}),
	);
	await expect(
		api().access.configure({
			body: { name: 'flipbook-id.pdf', mode: 'everyone', password },
		}),
	).rejects.toMatchObject({
		status: 400,
		message: 'Heyzine HTTP 400: Password [REDACTED] rejected.',
	});
});

it('supports public XML oEmbed without sending account credentials', async () => {
	fetchMock.mockResolvedValueOnce(
		new Response('<oembed><type>rich</type></oembed>', {
			headers: { 'Content-Type': 'text/xml' },
		}),
	);
	await expect(
		api().embeds.get({
			url: 'https://heyzine.com/flip-book/example.html',
			format: 'xml',
		}),
	).resolves.toBe('<oembed><type>rich</type></oembed>');
	expect(
		new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBeNull();
});

it('prefers encrypted credentials and preserves default option fallback for each independently', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'heyzine', 'default');
		const client = createCorsair({
			plugins: [heyzine({ key, clientId })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await client.keys.heyzine.issue_new_dek();
		await client.heyzine.keys.issue_new_dek();
		const a = client.heyzine.api;
		fetchMock.mockResolvedValueOnce(Response.json([]));
		await a.flipbooks.list({});
		await client.heyzine.keys.set_api_key('stored-heyzine-key');
		fetchMock.mockResolvedValueOnce(Response.json([]));
		await a.flipbooks.list({});
		fetchMock.mockResolvedValueOnce(Response.json({}));
		await a.flipbooks.convertAsync({
			body: { pdf: 'https://example.com/document.pdf' },
		});
		await client.heyzine.keys.set_client_id('stored-client');
		fetchMock.mockResolvedValueOnce(Response.json({}));
		await a.flipbooks.convertAsync({
			body: { pdf: 'https://example.com/document.pdf' },
		});
		expect(
			fetchMock.mock.calls.map(([, init]) => [
				new Headers(init?.headers).get('Authorization'),
				init?.body && JSON.parse(String(init.body)).client_id,
			]),
		).toEqual([
			['Bearer unit-heyzine-key', undefined],
			['Bearer stored-heyzine-key', undefined],
			[null, 'demo-client'],
			[null, 'stored-client'],
		]);
	} finally {
		db.cleanup();
	}
});

it.each(['!!!', 'heyzine.com'])(
	'masks an explicit password even when it resembles punctuation or a vendor domain',
	async (password) => {
		fetchMock.mockResolvedValueOnce(
			Response.json({
				success: false,
				code: 422,
				msg: `Password ${password} rejected. Contact support@heyzine.com.`,
			}),
		);
		const error = await api()
			.access.configure({
				body: { name: 'flipbook-id.pdf', mode: 'everyone', password },
			})
			.catch((value: unknown) => value);
		expect(error).toMatchObject({
			status: 422,
			message: expect.stringContaining('Password [REDACTED] rejected.'),
		});
		expect((error as Error).message).not.toContain(password);
	},
);
