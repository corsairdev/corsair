import { createCorsair } from 'corsair/core';
import { createNinjaOneConnectionResolver } from './auth';
import { ninjaoneApiError } from './client';
import { createNinjaOneOperation, NINJAONE_OPERATION_IDS } from './endpoints';
import { NinjaOneManifestSchema } from './endpoints/manifest';
import type { NinjaOneOperationId } from './endpoints/operation-types';
import type { NinjaOneContext } from './index';
import { ninjaone } from './index';
import manifest from './ninjaone-manifest.json';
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

it.each([
	[404, { resultCode: 'Client app not exist' }, 'Client app not exist'],
	[400, { error: 'invalid_client' }, 'HTTP 400 (invalid_client)'],
])(
	'reports credentials refused with HTTP %i as a 401 that says what to check',
	async (status, body, said) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json(body, { status }));
		const corsair = createCorsair({
			plugins: [
				ninjaone({ clientId: 'one', clientSecret: 'test', region: 'us2' }),
			],
		});
		const reason = `${said}: check the client ID, the client secret and the region`;
		await expect(corsair.ninjaone.api.devices.list({})).rejects.toMatchObject({
			status: 401,
			body: { reason },
		});
		// One exchange: a refusal is final, so nothing tries the pair again.
		expect(fetcher).toHaveBeenCalledTimes(1);
		fetcher.mockRestore();
	},
);

it('reports a stored region NinjaOne does not have as refused, without a request', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		createNinjaOneConnectionResolver().resolve(
			'north',
			{},
			{
				get_client_id: async () => 'one',
				get_client_secret: async () => 'test',
				get_region: async () => 'europe',
			},
		),
	).rejects.toMatchObject({
		status: 401,
		body: { reason: 'Use the NinjaOne region us, us2, ca, eu, or oc' },
	});
	expect(fetcher).not.toHaveBeenCalled();
	fetcher.mockRestore();
});

it('keeps the status of a token exchange that failed on the side of NinjaOne', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}, { status: 503 }));
	await expect(
		createNinjaOneConnectionResolver().resolve('default', {
			clientId: 'one',
			clientSecret: 'test',
		}),
	).rejects.toMatchObject({ status: 503 });
});

it('reads a region typed with capitals or spaces', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 3600 }),
		);
	await createNinjaOneConnectionResolver().resolve(
		'north',
		{},
		{
			get_client_id: async () => 'one',
			get_client_secret: async () => 'test',
			get_region: async () => ' EU ',
		},
	);
	expect(String(fetcher.mock.calls[0]?.[0])).toBe(host + '/oauth/token');
});

it('acknowledges an empty successful inventory read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await createNinjaOneOperation('devices.list')(ctx, {})).toEqual({
		ok: true,
		status: 200,
	});
});

it.each(['default', 'north'])(
	'applies a regional option to stored credentials for tenant %s',
	async (tenant) => {
		const scoped = {
			get_client_id: jest.fn().mockResolvedValue('selected-id'),
			get_client_secret: jest.fn().mockResolvedValue('selected-secret'),
		};
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: key, expires_in: 3600 }),
			);
		await createNinjaOneConnectionResolver().resolve(
			tenant,
			{ region: 'eu' },
			scoped,
		);
		expect(String(fetcher.mock.calls[0]?.[0])).toBe(host + '/oauth/token');
		expect(
			new URLSearchParams(String(fetcher.mock.calls[0]?.[1]?.body)).get(
				'client_id',
			),
		).toBe('selected-id');
	},
);

it('does not wait for a replacement exchange when invalidating an old key', async () => {
	const resolve = createNinjaOneConnectionResolver();
	const credentials = { clientId: 'one', clientSecret: 'test' };
	let respond: (value: Response) => void = () => {};
	const pending = new Promise<Response>((finish) => {
		respond = finish;
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 3600 }),
		)
		.mockReturnValueOnce(pending);
	await resolve.resolve('default', credentials);
	const next = resolve.resolve('default', { ...credentials, clientId: 'two' });
	await resolve.invalidate('default', key);
	respond(Response.json({ access_token: 'new-token', expires_in: 3600 }));
	expect(JSON.parse(await next).token).toBe('new-token');
}, 1000);

it('requests and preserves the documented BitLocker encryption status', async () => {
	const response = [
		{
			name: 'System',
			bitLockerStatus: {
				conversionStatus: 'FULLY_ENCRYPTED',
				protectionStatus: 'PROTECTED',
			},
		},
	];
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(
		await createNinjaOneOperation('inventory.listVolumes')(ctx, {
			id: 1,
			include: 'bl',
		}),
	).toEqual(response);
	expect(String(fetcher.mock.calls[0]?.[0])).toBe(
		host + '/v2/device/1/volumes?include=bl',
	);
});

it('rejects invalid activity page sizes and redacts short device names', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Device display name HR is invalid.' },
				{ status: 400 },
			),
		);
	await expect(
		createNinjaOneOperation('devices.rename')(ctx, {
			id: 1,
			displayName: 'HR',
		}),
	).rejects.toThrow('Device display name [REDACTED] is invalid.');
	await expect(
		createNinjaOneOperation('activities.list')(ctx, { pageSize: 1001 }),
	).rejects.toThrow('Invalid input');
	expect(fetcher).toHaveBeenCalledTimes(1);
	expect(NinjaOneManifestSchema.parse(manifest).operations).toHaveLength(21);
});

it('uses factory credentials for an empty default key manager only', async () => {
	const plugin = ninjaone({
		region: 'eu',
		clientId: 'option-id',
		clientSecret: 'option-secret',
	});
	const scoped = {
		authType: 'api_key',
		tenantId: 'default',
		options: plugin.options,
		keys: {
			get_client_id: jest.fn().mockResolvedValue(null),
			get_client_secret: jest.fn().mockResolvedValue(null),
		},
	};
	const send = jest.spyOn(globalThis, 'fetch');
	send.mockResolvedValueOnce(
		Response.json({ access_token: key, expires_in: 3600 }),
	);
	await plugin.keyBuilder?.(scoped as never, 'endpoint');
	const form = new URLSearchParams(String(send.mock.calls[0]?.[1]?.body));
	expect(form.get('client_id')).toBe('option-id');
	expect(form.get('client_secret')).toBe('option-secret');
	await expect(
		plugin.keyBuilder?.(
			{ ...scoped, tenantId: 'another-tenant' } as never,
			'endpoint',
		),
	).rejects.toThrow();
});

it('requires a stored or configured region when using stored credentials', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	const resolve = createNinjaOneConnectionResolver();
	await expect(
		resolve.resolve(
			'north',
			{},
			{
				get_region: async () => null,
				get_client_id: async () => 'stored-id',
				get_client_secret: async () => 'stored-secret',
			},
		),
	).rejects.toThrow('Use the NinjaOne region');
	expect(send).not.toHaveBeenCalled();
});
