import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { skyvern } from './index';

const api = () =>
	createCorsair({ plugins: [skyvern({ key: 'skyvern-test-key' })] }).skyvern
		.api;
const folder = {
	folder_id: 'fld_123',
	title: 'Invoice Processing',
	description: null,
	organization_id: 'o_123',
	workflow_count: 0,
	created_at: '2026-09-30T15:20:42.160725',
	modified_at: '2026-09-30T15:20:42.160725',
};

afterEach(() => jest.restoreAllMocks());

it('pages through the folders collection', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([folder]))
		.mockResolvedValueOnce(Response.json([]));
	const folders = api().folders;
	expect(await folders.list({ page: 1, page_size: 1 })).toEqual([folder]);
	expect(await folders.list({ page: 2, page_size: 1 })).toEqual([]);
	expect(fetch.mock.calls.map(([url, req]) => [url, req?.method])).toEqual([
		['https://api.skyvern.com/v1/folders?page=1&page_size=1', 'GET'],
		['https://api.skyvern.com/v1/folders?page=2&page_size=1', 'GET'],
	]);
});

it('sends the exact JSON body to create the folder', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(folder));
	expect(await api().folders.create({ title: 'Invoice Processing' })).toEqual(
		folder,
	);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/folders',
		expect.objectContaining({
			method: 'POST',
			body: '{"title":"Invoice Processing"}',
		}),
	);
});

it('sends the delete workflow option on the query string', async () => {
	const response = { success: true };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(
		await api().folders.delete({
			folder_id: 'fld_123',
			delete_workflows: false,
		}),
	).toEqual(response);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.skyvern.com/v1/folders/fld_123?delete_workflows=false',
		expect.objectContaining({
			method: 'DELETE',
			body: undefined,
		}),
	);
});

it('retains the provider detail on the documented not-found response', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ detail: 'Folder not found' }, { status: 404 }),
		);
	const error = await api()
		.folders.get({ folder_id: 'fld_123' })
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 404,
		message: expect.stringContaining('Folder not found'),
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
});

it('sends the tenant key using x-api-key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ version: 'b7fdd9a' }));
	expect(await api().server.getVersion({})).toEqual({ version: 'b7fdd9a' });
	expect(fetch.mock.calls[0]?.[0]).toBe('https://api.skyvern.com/v1/version');
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('x-api-key')).toBe(
		'skyvern-test-key',
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});
