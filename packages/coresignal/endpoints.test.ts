import { gzipSync } from 'node:zlib';
import { createCoresignalOperation } from './endpoints';
import type { CoresignalOperationId } from './endpoints/operation-types';
import { CORESIGNAL_OPERATION_IDS } from './endpoints/operation-types';
import type { CoresignalContext } from './index';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-coresignal-key';
// Only key and event logging are used in the endpoint. Authentication and
// tenant key resolution run independently in the reference tests.
const ctx = { key } as CoresignalContext;

afterEach(() => jest.restoreAllMocks());

it('has a wire fixture for every operation', () => {
	expect(fixtures.map(({ id }) => id).sort()).toEqual(
		[...CORESIGNAL_OPERATION_IDS].sort(),
	);
});

it.each(fixtures)('sends $method for $id', async (fixture) => {
	const bytes = gzipSync(Buffer.from('[]'));
	const onFetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) => {
			expect(String(url)).toBe(fixture.url);
			expect(init?.method).toBe(fixture.method);
			const headers = new Headers(init?.headers);
			expect(headers.get('apikey')).toBe(key);
			if (fixture.form) {
				expect(init?.body).toBeInstanceOf(FormData);
				const form = init?.body as FormData;
				const entries = Object.entries(fixture.form).flatMap(([name, value]) =>
					value === undefined
						? []
						: (Array.isArray(value) ? value : [value]).map((item) => [
								name,
								String(item),
							]),
				);
				expect(Array.from(form.entries())).toEqual(entries);
				expect(headers.has('Content-Type')).toBe(false);
			} else if (fixture.body) {
				expect(headers.get('Content-Type')).toBe('application/json');
				expect(JSON.parse(String(init?.body))).toEqual(fixture.body);
			} else {
				expect(init?.body).toBeUndefined();
			}
			if (fixture.gzip)
				return new Response(new Uint8Array(bytes), { status: fixture.status });
			if (fixture.status === 204) return new Response(null, { status: 204 });
			return Response.json(fixture.response, { status: fixture.status });
		});
	const operation = createCoresignalOperation(
		fixture.id as CoresignalOperationId,
	);
	const result = await operation(ctx, fixture.args as never);
	expect(onFetch).toHaveBeenCalledTimes(1);
	if (fixture.gzip) {
		expect(result).toMatchObject({
			contentType: 'application/gzip',
			byteLength: bytes.length,
			contentBase64: bytes.toString('base64'),
		});
	} else if (fixture.status === 204) {
		expect(result).toEqual({ success: true });
	} else if (
		fixture.url.includes('/search/') ||
		fixture.url.includes('/semantic_search/')
	) {
		expect(result).toMatchObject({
			items: fixture.response,
			totalResults: null,
		});
	} else {
		expect(result).toEqual(fixture.response);
	}
});
