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
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			url: `${result.url}?access_key=${key}`,
			extracted_text: `${result.extracted_text}?%41CCESS%5FKEY=${key}%2Da%2B`,
			extracted_html: `<a href="${result.url}?ACCESS_KEY=${key}&amp;format=png">Link</a>`,
		}),
	);
	expect(
		await api().screenshots.capture({
			url: 'https://example.com',
			format: 'png',
			response_type: 'json',
			extract_text: true,
		}),
	).toEqual({
		...result,
		extracted_html: `<a href="${result.url}?format=png">Link</a>`,
	});
	expect(fetch.mock.calls[0]?.[1]?.body).toBe(
		'access_key=apiflash-test-credential&url=https%3A%2F%2Fexample.com&format=png&response_type=json&extract_text=true',
	);
});

it('downloads extracted text using the vendor cache URL', async () => {
	const url =
		'https://api.apiflash.com/v1/urltoimage/cache/5df1bf439b1a4ca5b3e715fc.txt';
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
		`${url}?access_key=${key}`,
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps the error reason, target status and request ID while removing echoed data', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error_type: 'invalid_status_code',
				status_code: 404,
				request_id: 'mock-request-for-support',
				error_message: `Target https://example.com returned HTTP 404 for key ${key}`,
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
			error_type: 'invalid_status_code',
			status_code: 404,
			request_id: 'mock-request-for-support',
			error_message: 'Target [REDACTED] returned HTTP 404 for key [REDACTED]',
		},
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('does not retry a throttled capture', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('<p>Too many API calls have been made.</p>', {
			status: 429,
			headers: { 'content-type': 'text/html' },
		}),
	);
	const error = await api()
		.screenshots.capture({ url: 'https://example.com' })
		.catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 429,
		message: 'Too many API calls have been made.',
	});
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('only uses the effective viewport for the full-page WebP size check', async () => {
	const url = 'https://example.com';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array([1]), {
			headers: { 'content-type': 'image/webp' },
		}),
	);
	const input = {
		url,
		format: 'webp' as const,
		height: 10_000,
		scale_factor: 2,
	};
	await expect(
		api().screenshots.capture({ ...input, full_page: true }),
	).resolves.toMatchObject({ contentType: 'image/webp' });
	await expect(api().screenshots.capture(input)).rejects.toThrow(
		'The scaled WebP viewport cannot exceed',
	);
	await expect(
		api().screenshots.capture({ ...input, full_page: true, width: 9_000 }),
	).rejects.toThrow('The scaled WebP viewport cannot exceed');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps the valid format names and strips the URL from parameter errors', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				format: ['format must be one of jpeg, png, webp'],
				url: ['https://example.com has an invalid URL parameter'],
			},
			{ status: 400 },
		),
	);
	await expect(
		api().screenshots.capture({
			url: 'https://example.com',
			format: 'webp',
			response_type: 'json',
		}),
	).rejects.toThrow(
		'format must be one of jpeg, png, webp; url: [REDACTED] has an invalid URL parameter',
	);
});

it('keeps the vendor HTML authentication error', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('<p>The provided access key cannot be found.</p>', {
			status: 401,
			headers: { 'content-type': 'text/html' },
		}),
	);
	await expect(api().quota.get({})).rejects.toThrow(
		'The provided access key cannot be found.',
	);
});

it('retries a quota request once after a burst limit', async () => {
	const quota = { limit: 10000, remaining: 5400, reset: 1584549777 };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('<p>Too many API calls have been made.</p>', {
				status: 429,
				headers: { 'retry-after': '1', 'content-type': 'text/html' },
			}),
		)
		.mockResolvedValueOnce(Response.json(quota));
	await expect(api().quota.get({})).resolves.toEqual(quota);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it.each(['a', 'div'])(
	'keeps the tag selector %s and matching articles in the complete vendor error',
	async (element) => {
		const message = `Unable to find element ${element} on the page. Wait for a selector or use a different one.`;
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: message, error_type: 'element_not_found' },
					{ status: 400 },
				),
			);
		await expect(
			api().screenshots.capture({
				url: 'https://example.com',
				element,
				cookies: '',
				css: '',
				response_type: 'json',
			}),
		).rejects.toHaveProperty('message', `${message} (element_not_found)`);
	},
);
