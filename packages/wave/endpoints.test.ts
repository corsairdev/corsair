import { waveEndpointsNested } from './endpoints/catalog';
import { waveOperations } from './endpoints/manifest';
import documents from './graphql-operations.json';
import type { WaveContext } from './index';

const {
	apiExamples,
}: { apiExamples: Record<string, { args: Record<string, unknown> }> } =
	require('./plugin-docs.yaml');

function read(value: unknown, path: string): unknown {
	const object = value as Record<string, unknown>;
	return object[path];
}

it.each(waveOperations)(
	'$id sends a Wave GraphQL document and variables',
	async (operation) => {
		const document = documents[operation.id as keyof typeof documents];
		const value = operation.output?.type === 'array' ? [] : {};
		const data = [...document.result]
			.reverse()
			.reduce<unknown>((body, key) => ({ [key]: body }), value);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(JSON.stringify({ data })));
		const endpoint = operation.id
			.split('.')
			.reduce(read, waveEndpointsNested as unknown) as (
			ctx: WaveContext,
			input: unknown,
		) => Promise<unknown>;
		const args = apiExamples[operation.id]?.args;
		expect(args).toBeDefined();
		await expect(
			endpoint({ key: 'wave-mock-token' } as WaveContext, args),
		).resolves.toEqual(value);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [url, req] = fetch.mock.calls[0] ?? [];
		expect(url).toBe('https://gql.waveapps.com/graphql/public');
		expect(req?.method).toBe('POST');
		expect(new Headers(req?.headers).get('authorization')).toBe(
			'Bearer wave-mock-token',
		);
		expect(JSON.parse(String(req?.body))).toEqual({
			query: document.query,
			variables: args,
		});
	},
);

it.each(['', '{}', '<html>Proxy error</html>'])(
	'rejects a missing GraphQL result (%j)',
	async (body) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			waveEndpointsNested.businesses.list(
				{ key: 'wave-mock-token' } as WaveContext,
				{ page: 1, pageSize: 2 },
			),
		).rejects.toThrow('Invalid Wave response for businesses.list');
	},
);
