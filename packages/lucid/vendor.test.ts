import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { LucidContext } from './index';
import { createLucidOperation, getLucidInputSchema } from './index';

const ctx = {
	key: 'fixture-key',
	options: {},
	$getAccountId: async () => 'fixture-account',
} as LucidContext;
afterEach(() => jest.restoreAllMocks());

it('uses the next Link token without following the URL as a new request target', async () => {
	const doc = { title: 'Planning', product: 'lucidchart' };
	const token = 'eyJvIjoiMSIsImUiOjE2Mjg2OTc3OTF9';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([doc], {
				headers: {
					Link: '<https://api.lucid.co/documents/search?pageSize=20&pageToken=eyJvIjoiMSIsImUiOjE2Mjg2OTc3OTF9>; rel="next"',
				},
			}),
		)
		.mockResolvedValueOnce(Response.json([]));
	const search = createLucidOperation('documents.search');
	const page = await search(ctx, { keywords: 'Planning', pageSize: 20 });
	expect(page).toEqual({ items: [doc], nextCursor: token });
	if (!page?.nextCursor)
		throw new Error('Lucid pagination lost the next page token');
	await expect(
		search(ctx, {
			keywords: 'Planning',
			pageSize: 20,
			pageToken: page.nextCursor,
		}),
	).resolves.toEqual({
		items: [],
		nextCursor: null,
	});
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.lucid.co/documents/search?pageSize=20',
		expect.objectContaining({
			method: 'POST',
			body: '{"keywords":"Planning"}',
		}),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.lucid.co/documents/search?pageSize=20&pageToken=eyJvIjoiMSIsImUiOjE2Mjg2OTc3OTF9',
		expect.objectContaining({
			method: 'POST',
			body: '{"keywords":"Planning"}',
		}),
	);
});

it('preserves the documented export error body and maps the 406', async () => {
	const body = {
		code: 'invalidExportType',
		message: 'The requested export type is not supported',
		details: {
			requested: 'application/json',
			supported: ['image/jpeg', 'image/png'],
		},
		requestId: '47CA40AE3BD1A335',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(body, { status: 406 }));
	const result = await createLucidOperation('documents.exportJobs.create')(
		ctx,
		{ id: '328caaff-08d6-4461-bd52-bb2fbd556420' },
	).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lucid.co/documents/328caaff-08d6-4461-bd52-bb2fbd556420/export/jobs',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(result).toBeInstanceOf(ApiError);
	expect(result).toMatchObject({
		status: 406,
		message: expect.stringContaining(body.message),
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(result as Error)).toBe(true);
});

it('creates a v2 folder with the documented name and folder type', async () => {
	const folder = { name: 'Planning', type: 'folder' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(folder, { status: 201 }));
	await expect(
		createLucidOperation('folders.create')(ctx, {
			name: 'Planning',
			type: 'folder',
		}),
	).resolves.toEqual(folder);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lucid.co/folders',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"Planning","type":"folder"}',
		}),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Lucid-Api-Version'),
	).toBe('2');
});

it('deletes a credential and accepts the documented bodyless success', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createLucidOperation('credentials.delete')(ctx, {
			credentialId: 'aws_123',
		}),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lucid.co/credentials/aws_123',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the Bearer token and the documented v1 header on get profile', async () => {
	const profile = { id: 1268 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(profile));
	await expect(
		createLucidOperation('users.getProfile')(ctx, {}),
	).resolves.toEqual(profile);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.lucid.co/users/me/profile',
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer fixture-key');
	expect(headers.get('lucid-api-version')).toBe('1');
});

it('rejects a malformed key before constructing authorization headers', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createLucidOperation('users.getProfile')(
			{ ...ctx, key: 'alpha\nbeta' },
			{},
		),
	).rejects.toThrow(/^Lucid API key contains invalid header characters$/);
	expect(fetch).not.toHaveBeenCalled();
});

it('rejects a Link pageToken with padding instead of changing the token', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json([], {
			headers: {
				Link: '<https://api.lucid.co/documents/search?pageToken=%20eyJvIjoiMSJ9>; rel="next"',
			},
		}),
	);
	await expect(
		createLucidOperation('documents.search')(ctx, { keywords: 'Planning' }),
	).rejects.toThrow(/is not a token/);
});

it('rejects a null Mermaid list even when a Link header is present', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(null, {
			headers: {
				Link: '<https://api.lucid.co/documents/328caaff-08d6-4461-bd52-bb2fbd556420/mermaidDiagrams?pageToken=eyJvIjoiMSJ9>; rel="next"',
			},
		}),
	);
	await expect(
		createLucidOperation('documents.mermaidDiagrams.list')(ctx, {
			documentId: '328caaff-08d6-4461-bd52-bb2fbd556420',
		}),
	).rejects.toThrow(/must be a JSON object/);
});

it('enforces Lucid feedback length in UTF-16 code units', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createLucidOperation('feedback.create')(ctx, {
			title: '🥑'.repeat(101),
			feedback: 'Support bulk export',
		}),
	).rejects.toThrow(/title.*200/);
	expect(fetch).not.toHaveBeenCalled();
});

it('requires a Standard Import collection ID and exactly one data source', () => {
	const schema = getLucidInputSchema('documents.create');
	const request = (collection: object) => ({
		title: 'Network diagram',
		product: 'lucidchart',
		content: {
			version: 1,
			pages: [{ id: 'network', title: 'Network' }],
			collections: [collection],
		},
	});
	expect(
		schema.safeParse(request({ id: 'inventory', values: [] })).success,
	).toBe(true);
	expect(schema.safeParse(request({ values: [] })).success).toBe(false);
	expect(
		schema.safeParse(
			request({ id: 'inventory', values: [], dataSource: 'Network.csv' }),
		).success,
	).toBe(false);
});

it('removes echoed diagram coordinates from error text and structured data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				code: 'invalidPosition',
				message: 'Invalid coordinate 123.25',
				position: { x: 123.25, y: 137.125 },
			},
			{ status: 400 },
		),
	);
	const error = await createLucidOperation(
		'documents.mermaidDiagrams.createInDocument',
	)(ctx, {
		documentId: '328caaff-08d6-4461-bd52-bb2fbd556420',
		markup: 'flowchart LR\n  A --> B',
		position: { x: 123.25, y: 137.125 },
	}).catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		message: expect.stringContaining('invalidPosition'),
	});
	expect(JSON.stringify(error)).not.toMatch(/123\.25|137\.125/);
});

it('rejects a continuation link with no page token', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json([], {
			headers: {
				Link: '<https://api.lucid.co/documents/search?pageToken=>; rel="next"',
			},
		}),
	);
	await expect(
		createLucidOperation('documents.search')(ctx, { keywords: 'Planning' }),
	).rejects.toThrow(/invalid next Link/);
});

it('rejects data-backed generators during document content replacement', () => {
	const page = { id: 'network', title: 'Network' };
	const content = {
		version: 1,
		pages: [{ ...page, dataBackedShapes: [{ type: 'assistedLayout' }] }],
	};
	const replacement = getLucidInputSchema('documents.replaceContent');
	expect(
		replacement.safeParse({
			documentId: '328caaff-08d6-4461-bd52-bb2fbd556420',
			content,
		}).success,
	).toBe(false);
	expect(
		replacement.safeParse({
			documentId: '328caaff-08d6-4461-bd52-bb2fbd556420',
			content: { version: 1, pages: [page] },
		}).success,
	).toBe(true);
});

it('keeps invalid continuation URLs out of errors', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json([], {
			headers: {
				Link: '<https://api.lucid.co:99999/documents/search?pageToken=redaction-test-token>; rel="next"',
			},
		}),
	);
	const error = await createLucidOperation('documents.search')(ctx, {
		keywords: 'Planning',
	}).catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		message: 'Lucid sent an invalid next Link header',
	});
	expect(JSON.stringify(error)).not.toContain('redaction-test-token');
});
