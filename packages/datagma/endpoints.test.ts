import { createDatagmaOperation } from './endpoints';
import type { DatagmaOperationId } from './endpoints/operation-types';
import { DATAGMA_OPERATION_IDS } from './endpoints/operation-types';
import type { DatagmaContext } from './index';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const ctx = { key: 'mock-datagma-key' } as DatagmaContext;

afterEach(() => jest.restoreAllMocks());

it('covers every operation with a wire fixture', () => {
	expect(fixtures.map(({ id }) => id).sort()).toEqual(
		[...DATAGMA_OPERATION_IDS].sort(),
	);
});

it.each(fixtures)(
	'sends the documented GET for $id',
	async ({ args, body, id, output, url }) => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input, init) => {
				expect(String(input)).toBe(url);
				expect(init?.method).toBe('GET');
				expect(new Headers(init?.headers).has('Authorization')).toBe(false);
				expect(init?.body).toBeUndefined();
				return Response.json(body);
			});
		await expect(
			createDatagmaOperation(id as DatagmaOperationId)(ctx, args as never),
		).resolves.toEqual(output);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);
