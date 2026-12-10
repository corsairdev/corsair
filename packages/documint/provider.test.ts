import { createCorsair } from 'corsair/core';
import { documint } from './index';
import examples from './response-examples.json';

const accountApi = () =>
	createCorsair({ plugins: [documint({ key: 'mock-key' })] }).documint.api;
const templateId = '5f861bf738f0eb0017f70ba1';

afterEach(() => jest.restoreAllMocks());

it('sends the collection’s merge body directly and returns its published document', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['documents.create']));
	const document = await accountApi().documents.create({
		id: templateId,
		preview: true,
		active: true,
		data: { test_var: 'test string' },
	});

	const [input, init] = fetch.mock.calls[0]!;
	expect(String(input)).toBe(
		'https://api.documint.me/1/templates/5f861bf738f0eb0017f70ba1/content?preview=true&active=true',
	);
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('api_key')).toBe('mock-key');
	expect(JSON.parse(String(init?.body))).toEqual({ test_var: 'test string' });
	expect(document.fileExtension).toBe('pdf');
	expect(document.url).toBe(examples['documents.create'].url);
});

it('preserves nested template data and sends explicit false flags', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['documents.create']));
	const data = {
		customer: { name: 'Sample', notes: null },
		items: [{ quantity: 2 }, { quantity: 1 }],
	};
	await accountApi().documents.create({ id: templateId, active: false, data });
	expect(new URL(String(fetch.mock.calls[0]?.[0])).search).toBe(
		'?active=false',
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(data);
});

it('passes list search and page controls and parses the published template list', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['templates.list']));
	const result = await accountApi().templates.list({
		limit: 25,
		page: 2,
		name: 'Sales Contract',
		select: 'id,name',
		sort: '-createdAt',
	});
	const url = new URL(String(fetch.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/1/templates');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '25',
		page: '2',
		name: 'Sales Contract',
		select: 'id,name',
		sort: '-createdAt',
	});
	expect(result.result?.[0]?.name).toBe('Sales Contract');
});

it('sends the documented template update and accepts an empty success', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		accountApi().templates.update({ id: templateId, name: 'Updated Template' }),
	).resolves.toEqual({ success: true });
	const [input, init] = fetch.mock.calls[0]!;
	expect(String(input)).toBe(
		'https://api.documint.me/1/templates/5f861bf738f0eb0017f70ba1',
	);
	expect(init?.method).toBe('PUT');
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Updated Template' });
});

it('rejects unknown operation fields before sending merge data', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const input = {
		id: templateId,
		data: { test_var: 'test string' },
		callback: 'https://example.com/callback',
	};
	await expect(accountApi().documents.create(input)).rejects.toThrow(
		'1 unknown field',
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('keeps the provider’s unauthenticated error reason', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 'UNAUTHORIZED',
				message:
					'Please sign in or provide valid API credentials to access this resource',
				status: 'error',
			},
			{ status: 401 },
		),
	);
	await expect(accountApi().templates.list({})).rejects.toThrow(
		'Please sign in or provide valid API credentials to access this resource',
	);
});

it.each([Infinity, -Infinity, NaN])(
	'rejects a non-finite number in nested merge data',
	async (total) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('Unexpected Documint request'));
		await expect(
			accountApi().documents.create({
				id: templateId,
				data: { line_items: [{ summary: { total } }] },
			}),
		).rejects.toThrow('Invalid input');
		expect(fetch).not.toHaveBeenCalled();
	},
);

it('preserves the HTTP status when a validation path contains a malformed segment', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				detail: [
					{
						loc: ['body', { toString: null }, 'data', 1],
						msg: 'Invalid field',
						type: 'value_error',
					},
				],
			},
			{ status: 422 },
		),
	);
	await expect(
		accountApi().templates.update({ id: templateId, name: 'Updated Template' }),
	).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining('data.1: Invalid field'),
	});
});

it('omits undefined properties in nested objects when serializing merge data', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['documents.create']));
	await accountApi().documents.create({
		id: templateId,
		data: { customer: { name: 'Sample', notes: undefined } },
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		customer: { name: 'Sample' },
	});
});
