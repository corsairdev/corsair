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

it('sends the company as data with the person name hint', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input) => {
			const url = new URL(String(input));
			expect(url.pathname).toBe('/api/ingress/v2/full');
			expect(url.searchParams.get('fullName')).toBe('Jane Doe');
			expect(url.searchParams.has('company')).toBe(false);
			expect(url.searchParams.get('data')).toBe('example.test');
			return Response.json({ credits: 2 });
		});
	await expect(
		createDatagmaOperation('profiles.enrich')(ctx, {
			fullName: 'Jane Doe',
			data: 'example.test',
		}),
	).resolves.toMatchObject({ credits: 2 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

// Datagma does not publish a quota-exhaustion example. This fixture exercises the quota-message heuristic.
it('does not retry an exhausted monthly quota reported as 429', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(
				{ code: 8, message: 'Monthly quota exhausted' },
				{ status: 429 },
			),
		);
	await expect(
		createDatagmaOperation('profiles.enrich')(ctx, { data: 'example.test' }),
	).rejects.toMatchObject({
		status: 429,
		body: { code: 8, message: 'Monthly quota exhausted' },
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});
