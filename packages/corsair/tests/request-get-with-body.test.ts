import type { ApiRequestOptions } from '../async-core/ApiRequestOptions';
import type { OpenAPIConfig } from '../async-core/OpenAPI';
import { request } from '../async-core/request';

const originalFetch = global.fetch;
const fetchMock = jest.fn();

const config: OpenAPIConfig = {
	BASE: 'https://api.example.com',
	VERSION: '1',
	WITH_CREDENTIALS: false,
	CREDENTIALS: 'same-origin',
	TOKEN: 'secret-token',
};

const form = new FormData();
form.append('name', 'private');
const blob = new Blob(['private']);

// What a plugin can hand to `request()` as a body, and what `fetch` then gets.
const bodies: Array<
	[string, Partial<ApiRequestOptions>, string | Blob | FormData]
> = [
	['an object', { body: { name: 'private' } }, '{"name":"private"}'],
	['an empty object', { body: {} }, '{}'],
	['text', { body: 'name=private', mediaType: 'text/plain' }, 'name=private'],
	['empty text', { body: '' }, ''],
	['a Blob', { body: blob }, blob],
	['a FormData', { body: form }, form],
	['form fields', { formData: { name: 'private' } }, form],
];

beforeEach(() => {
	// A fake `fetch` takes any request, which is how this fault stayed hidden.
	fetchMock.mockReset().mockImplementation(async () => Response.json({}));
	global.fetch = fetchMock;
});

afterEach(() => {
	global.fetch = originalFetch;
});

describe('A GET or HEAD with a body', () => {
	for (const method of ['GET', 'HEAD'] as const) {
		it.each(bodies)(
			`stops a ${method} with %s before fetch`,
			async (_, extra) => {
				const error = await request(config, {
					method,
					url: '/items',
					...extra,
				}).then(
					() => undefined,
					// unknown: a rejection has no declared type.
					(thrown: unknown) => thrown,
				);

				// The same type as fetch's own refusal, without a status or a cause,
				// so whatever judges a failed call judges this one as before.
				expect(error).toBeInstanceOf(TypeError);
				expect(error).toHaveProperty(
					'message',
					`A ${method} request cannot have a body, so nothing was sent.`,
				);
				expect(error).not.toHaveProperty('status');
				expect(error).not.toHaveProperty('cause');
				expect(fetchMock).not.toHaveBeenCalled();
			},
		);

		it(`sends a ${method} without a body`, async () => {
			for (const extra of [{}, { body: undefined }, { formData: undefined }]) {
				await request(config, { method, url: '/items', ...extra });
			}
			expect(fetchMock).toHaveBeenCalledTimes(3);
			// A real Request takes each of them.
			for (const [url, init] of fetchMock.mock.calls) {
				expect(new Request(url, init).method).toBe(method);
			}
		});
	}

	it.each(['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] as const)(
		'still sends a %s with any body',
		async (method) => {
			for (const [, extra] of bodies) {
				await request(config, { method, url: '/items', ...extra });
			}
			expect(fetchMock).toHaveBeenCalledTimes(bodies.length);
			for (const [i, [url, init]] of fetchMock.mock.calls.entries()) {
				expect(new Request(url, init).method).toBe(method);
				expect(init.body).toEqual(bodies[i]?.[2]);
			}
		},
	);

	it('stops a method in lower case too, as fetch does', async () => {
		// A cast, because the type allows upper case only.
		const options = { method: 'get' as 'GET', url: '/items', body: {} };
		await expect(request(config, options)).rejects.toThrow(
			'A GET request cannot have a body, so nothing was sent.',
		);
		expect(fetchMock).not.toHaveBeenCalled();
		expect(
			() => new Request('https://api.example.com', { method: 'get', body: '' }),
		).toThrow('cannot have body');
	});
});
