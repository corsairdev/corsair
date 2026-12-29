import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { bingwebmaster } from './index';

const siteUrl = 'http://contoso.com';
function connect() {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected Bing Webmaster request'));
	const client = createCorsair({
		plugins: [bingwebmaster({ key: 'mock-bing-bearer' })],
	});
	return { fetchMock, api: client.bingwebmaster.api };
}

afterEach(() => jest.restoreAllMocks());

it('reads the documented d envelope with an OAuth bearer token', async () => {
	const { api, fetchMock } = connect();
	const response = {
		d: [
			{
				__type: 'Site:#Microsoft.Bing.Webmaster.Api',
				IsVerified: false,
				Url: siteUrl,
			},
		],
	};
	fetchMock.mockResolvedValueOnce(Response.json(response));
	await expect(api.sites.list({})).resolves.toEqual(response);
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://www.bing.com/webmaster/api.svc/json/GetUserSites');
	expect(request?.method).toBe('GET');
	expect(new Headers(request?.headers).get('authorization')).toBe(
		'Bearer mock-bing-bearer',
	);
});

it('requests the next link page using Bing’s TotalPages response', async () => {
	const { api, fetchMock } = connect();
	const page = {
		d: {
			Links: [{ Count: 14, Url: 'http://contoso.com/page1.html' }],
			TotalPages: 3,
		},
	};
	fetchMock
		.mockResolvedValueOnce(Response.json(page))
		.mockResolvedValueOnce(Response.json({ d: { Links: [], TotalPages: 3 } }));
	await expect(api.links.listCounts({ siteUrl, page: 0 })).resolves.toEqual(
		page,
	);
	await expect(
		api.links.listCounts({ siteUrl, page: 1 }),
	).resolves.toMatchObject({ d: { Links: [] } });
	expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
		'https://www.bing.com/webmaster/api.svc/json/GetLinkCounts?siteUrl=http%3A%2F%2Fcontoso.com&page=0',
		'https://www.bing.com/webmaster/api.svc/json/GetLinkCounts?siteUrl=http%3A%2F%2Fcontoso.com&page=1',
	]);
});

it('submits a URL with the documented JSON keys', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ d: null }));
	await expect(
		api.urls.submit({ siteUrl, url: 'http://contoso.com/url1' }),
	).resolves.toEqual({ d: null });
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://www.bing.com/webmaster/api.svc/json/SubmitUrl');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({
		siteUrl,
		url: 'http://contoso.com/url1',
	});
});

it('removes a site with the vendor’s POST operation', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ d: null }));
	await api.sites.delete({ siteUrl });
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://www.bing.com/webmaster/api.svc/json/RemoveSite');
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({ siteUrl });
});

it('maps Bing’s InvalidApiKey fault and retains the numeric error code', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json({ ErrorCode: 3, Message: 'InvalidApiKey' }, { status: 400 }),
	);
	const error = await api.sites.list({}).catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 400,
		message: 'Bing Webmaster 400 (3): InvalidApiKey',
		body: { ErrorCode: 3 },
	});
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
});

it('rejects a non-null Bing response on the void RemoveSite route', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(Response.json({ d: [] }));
	await expect(api.sites.delete({ siteUrl })).rejects.toThrow(
		/documented schema/,
	);
});

it('scrubs unquoted search terms and retains Bing’s recognized fault code', async () => {
	const { api, fetchMock } = connect();
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ ErrorCode: 3, Message: 'InvalidApiKey for private launch plan' },
			{ status: 400 },
		),
	);
	const error = await api.analytics
		.listQueryPages({ siteUrl, query: 'private launch plan' })
		.catch((failure: unknown) => failure);
	expect(errorHandlers.AUTH_ERROR.match(error as ApiError)).toBe(true);
	expect(JSON.stringify(error)).not.toContain('private launch plan');
});
