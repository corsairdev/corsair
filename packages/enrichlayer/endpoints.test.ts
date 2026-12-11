import { createEnrichLayerOperation } from './endpoints';
import type { EnrichLayerOperationId } from './endpoints/operation-types';
import { ENRICHLAYER_OPERATION_IDS } from './endpoints/operation-types';
import type { EnrichLayerContext } from './index';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-enrichlayer-key';
const ctx = { key } as EnrichLayerContext;

afterEach(() => jest.restoreAllMocks());

it('covers every operation with a wire fixture', () => {
	expect(fixtures.map(({ id }) => id).sort()).toEqual(
		[...ENRICHLAYER_OPERATION_IDS].sort(),
	);
});

it.each(fixtures)(
	'sends the documented GET for $id',
	async ({ id, args, response, url }) => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input, init) => {
				expect(String(input)).toBe(url);
				expect(init?.method).toBe('GET');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					`Bearer ${key}`,
				);
				expect(init?.body).toBeUndefined();
				return Response.json(response);
			});
		await expect(
			createEnrichLayerOperation(id as EnrichLayerOperationId)(
				ctx,
				args as never,
			),
		).resolves.toEqual(
			new URL(url).pathname.startsWith('/v3/') ? { data: response } : response,
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);
