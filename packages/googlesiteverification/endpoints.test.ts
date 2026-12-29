import { discovery, operationIds } from './endpoints/discovery';
import fixtures from './endpoints/fixtures.json';
import type { OperationId } from './endpoints/types';
import { googlesiteverification } from './index';

type Fixture = {
	id: OperationId;
	input: Record<string, unknown>;
	method: string;
	url: string;
	query: Record<string, string[]>;
	body?: unknown;
	upload?: { base64: string; contentType?: string };
	accept?: string;
	empty: boolean;
	download: boolean;
};

describe('Google Site Verification HTTP operations', () => {
	const plugin = googlesiteverification();
	afterEach(() => jest.restoreAllMocks());

	it('covers every Discovery operation and registers every endpoint schema', () => {
		expect(fixtures.map(({ id }) => id)).toEqual(operationIds);
		expect(Object.keys(plugin.endpointSchemas ?? {})).toEqual(operationIds);
		expect(Object.keys(plugin.endpointMeta ?? {})).toEqual(operationIds);
	});

	it.each(fixtures as unknown as Fixture[])(
		'$id sends its documented request',
		async (fixture) => {
			const response = { futureField: 'kept' };
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () =>
					fixture.empty
						? new Response(null, { status: 204 })
						: fixture.download
							? new Response('test', {
									headers: { 'Content-Type': 'text/plain' },
								})
							: Response.json(response),
				);
			// The generated fixture supplies the arguments for this endpoint ID.
			const entry: unknown = fixture.id
				.split('.')
				.reduce<unknown>(
					(node, segment) => (node as Record<string, unknown>)[segment],
					plugin.endpoints,
				);
			const call = entry as (
				ctx: { key: string },
				input: Record<string, unknown>,
			) => Promise<unknown>;
			const result = await call({ key: 'mock-oauth' }, fixture.input);
			expect(fetchMock).toHaveBeenCalledTimes(1);
			const [rawUrl, init] = fetchMock.mock.calls[0] ?? [];
			const url = new URL(String(rawUrl));
			expect(url.origin + url.pathname).toBe(fixture.url);
			expect(
				Object.fromEntries(
					[...new Set(url.searchParams.keys())].map((key) => [
						key,
						url.searchParams.getAll(key),
					]),
				),
			).toEqual(fixture.query);
			expect(init?.method).toBe(fixture.method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				'Bearer mock-oauth',
			);
			if (fixture.accept)
				expect(new Headers(init?.headers).get('Accept')).toBe(fixture.accept);
			if (fixture.upload) {
				expect(init?.body).toBeInstanceOf(Blob);
				const bytes = Buffer.from(await (init?.body as Blob).arrayBuffer());
				expect(
					bytes.includes(Buffer.from(fixture.upload.base64, 'base64')),
				).toBe(true);
				if (fixture.query.uploadType?.[0] === 'multipart') {
					expect(bytes.toString()).toContain(JSON.stringify(fixture.body));
				}
			} else if (fixture.body !== undefined) {
				expect(JSON.parse(String(init?.body))).toEqual(fixture.body);
			} else {
				expect(init?.body).toBeUndefined();
			}
			expect(result).toEqual(
				fixture.empty
					? {}
					: fixture.download
						? { base64: 'dGVzdA==', contentType: 'text/plain' }
						: response,
			);
			expect(discovery.operations[fixture.id].specId).toContain('.');
		},
	);
});
