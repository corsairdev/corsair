import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { apiflash } from './index';

const key = 'apiflash-test-credential';
const api = () => createCorsair({ plugins: [apiflash({ key })] }).apiflash.api;
afterEach(() => jest.restoreAllMocks());

it('gets quota using the documented access_key query and response', async () => {
	const quota = { limit: 10000, remaining: 5400, reset: 1584549777 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(quota));
	expect(await api().quota.get({})).toEqual(quota);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.apiflash.com/v1/urltoimage/quota?access_key=apiflash-test-credential',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('captures a PNG with POST form data and receives the default binary response', async () => {
	const bytes = new Uint8Array([137, 80, 78, 71]);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(bytes, { headers: { 'content-type': 'image/png' } }),
		);
	expect(
		await api().screenshots.capture({
			url: 'https://example.com',
			format: 'png',
		}),
	).toMatchObject({
		contentBase64: 'iVBORw==',
		byteLength: 4,
		contentType: 'image/png',
	});
	const [url, request] = fetch.mock.calls[0]!;
	expect(url).toBe('https://api.apiflash.com/v1/urltoimage');
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(request?.body).toBe(
		'access_key=apiflash-test-credential&url=https%3A%2F%2Fexample.com&format=png',
	);
});

it('requests extracted text and returns the cache links supplied by ApiFlash', async () => {
	const result = {
		url: 'https://api.apiflash.com/v1/urltoimage/cache/5df1bf439b1a4ca5b3e715fc.png',
		extracted_text:
			'https://api.apiflash.com/v1/urltoimage/cache/5df1bf439b1a4ca5b3e715fc.txt',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	expect(
		await api().screenshots.capture({
			url: 'https://example.com',
			format: 'png',
			response_type: 'json',
			extract_text: true,
		}),
	).toEqual(result);
	expect(fetch.mock.calls[0]?.[1]?.body).toBe(
		'access_key=apiflash-test-credential&url=https%3A%2F%2Fexample.com&format=png&response_type=json&extract_text=true',
	);
});

it('downloads extracted text using the vendor cache URL', async () => {
	const url =
		'https://api.apiflash.com/v1/urltoimage/cache/5df1bf439b1a4ca5b3e715fc.txt?token=mock-cache-token';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('Example Domain', {
			headers: { 'content-type': 'text/plain' },
		}),
	);
	expect(await api().screenshots.download({ url })).toMatchObject({
		contentType: 'text/plain',
		text: 'Example Domain',
	});
	expect(fetch).toHaveBeenCalledWith(
		url,
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps documented error type and message while removing echoed request data', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error_type: 'name_not_resolved',
				error_message: `Cannot resolve https://example.com for key ${key}`,
			},
			{ status: 400 },
		),
	);
	const error = await api()
		.screenshots.capture({ url: 'https://example.com', response_type: 'json' })
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 400,
		body: {
			error_type: 'name_not_resolved',
			error_message: 'Cannot resolve [REDACTED] for key [REDACTED]',
		},
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('does not retry a throttled capture', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('Too many requests for this screenshot', { status: 429 }),
		);
	const error = await api()
		.screenshots.capture({ url: 'https://example.com' })
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 429,
		message: 'Too many requests for this screenshot',
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledTimes(1);
});
