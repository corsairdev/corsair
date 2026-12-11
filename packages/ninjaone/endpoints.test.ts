import { createCorsair } from 'corsair/core';
import { ninjaoneApiError } from './client';
import { createNinjaOneOperation, NINJAONE_OPERATION_IDS } from './endpoints';
import type { NinjaOneOperationId } from './endpoints/operation-types';
import type { NinjaOneContext } from './index';
import { ninjaone } from './index';
import contracts from './reference-fixtures.json';

const key = 'mock-ninjaone-token';
const host = 'https://eu.ninjarmm.com';
const ctx = {
	key: JSON.stringify({ token: key, origin: host }),
	options: {},
	db: {},
} as NinjaOneContext;

it('covers every registered operation in the reference cases', () => {
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...NINJAONE_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the documented wire request for $id and parses each example',
	async (contract) => {
		const execute = createNinjaOneOperation(
			contract.id as NinjaOneOperationId,
		) as (ctx: NinjaOneContext, args: object) => Promise<unknown>;
		for (const example of contract.examples) {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					example === null
						? new Response(null, { status: contract.status })
						: Response.json(example, { status: contract.status }),
				);
			expect(await execute(ctx, contract.args)).toEqual(
				example ?? { ok: true, status: contract.status },
			);
			const query = new URLSearchParams();
			for (const [name, value] of Object.entries(contract.query))
				query.set(name, String(value));
			const [url, request] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(
				host + contract.path + (query.size ? `?${query}` : ''),
			);
			expect(request?.method).toBe(contract.method);
			expect(new Headers(request?.headers).get('authorization')).toBe(
				`Bearer ${key}`,
			);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(contract.body);
			fetcher.mockRestore();
		}
	},
);

it('exchanges EU client credentials once and sends the next page on the same regional host', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 3600 }),
		)
		.mockResolvedValueOnce(
			Response.json([
				{ id: 12, displayName: 'Seattle Workstation 1', offline: false },
			]),
		)
		.mockResolvedValueOnce(Response.json([]));
	const corsair = createCorsair({
		plugins: [
			ninjaone({
				region: 'eu',
				clientId: 'test-client',
				clientSecret: 'test-secret',
			}),
		],
	});
	const api = corsair.ninjaone.api.devices;
	expect(await api.list({ pageSize: 20 })).toMatchObject([{ id: 12 }]);
	expect(await api.list({ pageSize: 20, after: 12 })).toEqual([]);
	expect(fetcher.mock.calls.map(([target]) => String(target))).toEqual([
		host + '/oauth/token',
		host + '/v2/devices?pageSize=20',
		host + '/v2/devices?pageSize=20&after=12',
	]);
	expect(String(fetcher.mock.calls[0]?.[1]?.body)).toBe(
		'grant_type=client_credentials&client_id=test-client&client_secret=test-secret',
	);
	expect(
		new Headers(fetcher.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${key}`);
});

it('does not use a regional host outside the vendor list', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const corsair = createCorsair({
		plugins: [
			ninjaone({
				region: 'https://example.com' as never,
				clientId: 'test-client',
				clientSecret: 'test-secret',
			}),
		],
	});
	await expect(corsair.ninjaone.api.devices.list({})).rejects.toThrow(
		'NinjaOne region',
	);
	expect(fetcher).not.toHaveBeenCalled();
});

it.each(['', ' '])(
	'preserves the vendor reason with a blank echoed value %p',
	(echo) => {
		expect(
			ninjaoneApiError(
				{ method: 'GET', url: '/v2/devices' },
				new Response(null, { status: 400 }),
				{ message: 'Invalid request' },
				[echo],
			).message,
		).toBe('NinjaOne 400: Invalid request');
	},
);

it('acknowledges an empty successful inventory read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await createNinjaOneOperation('devices.list')(ctx, {})).toEqual({
		ok: true,
		status: 200,
	});
});
