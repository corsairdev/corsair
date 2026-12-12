import { createCorsair } from 'corsair/core';
import { createDattoRmmConnectionResolver } from './auth';
import { dattormmApiError } from './client';
import manifest from './dattormm-manifest.json';
import { createDattoRmmOperation, DATTORMM_OPERATION_IDS } from './endpoints';
import { DattoRmmManifestSchema } from './endpoints/manifest';
import type { DattoRmmOperationId } from './endpoints/operation-types';
import type { DattoRmmContext } from './index';
import { dattormm } from './index';
import contracts from './reference-fixtures.json';

const key = 'mock-dattormm-token';
const host = 'https://merlot-api.centrastage.net';
const ctx = {
	key: JSON.stringify({ token: key, origin: host }),
	options: {},
	db: {},
} as DattoRmmContext;

it('covers every registered operation in the reference cases', () => {
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...DATTORMM_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the documented wire request for $id and parses each example',
	async (contract) => {
		const execute = createDattoRmmOperation(
			contract.id as DattoRmmOperationId,
		) as (ctx: DattoRmmContext, args: object) => Promise<unknown>;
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

it('exchanges keys with the documented public client, then pages through the selected platform', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 360000 }),
		)
		.mockResolvedValueOnce(
			Response.json({
				sites: [
					{ uid: 'bb8b0c2e-4002-4ecf-8e61-6a2de2a3724a', name: 'Seattle' },
				],
				pageDetails: {
					count: 1,
					totalCount: 2,
					nextPageUrl: 'https://example.com/url',
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ sites: [], pageDetails: { count: 0, totalCount: 2 } }),
		);
	const corsair = createCorsair({
		plugins: [
			dattormm({
				platform: 'merlot',
				apiAccessKey: 'example-access',
				apiSecretKey: 'example-secret',
			}),
		],
	});
	const api = corsair.dattormm.api.sites;
	expect(await api.list({ page: 1, max: 10 })).toEqual({
		sites: [{ uid: 'bb8b0c2e-4002-4ecf-8e61-6a2de2a3724a', name: 'Seattle' }],
		pageDetails: { count: 1, totalCount: 2 },
	});
	expect(await api.list({ page: 2, max: 10 })).toEqual({
		sites: [],
		pageDetails: { count: 0, totalCount: 2 },
	});
	expect(fetcher.mock.calls.map(([target]) => String(target))).toEqual([
		host + '/auth/oauth/token',
		host + '/api/v2/account/sites?page=1&max=10',
		host + '/api/v2/account/sites?page=2&max=10',
	]);
	const request = fetcher.mock.calls[0]?.[1];
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Basic ${Buffer.from('public-client:public').toString('base64')}`,
	);
	expect(String(request?.body)).toBe(
		'grant_type=password&username=example-access&password=example-secret',
	);
});

it('rejects a non-Datto platform before issuing credentials', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const corsair = createCorsair({
		plugins: [
			dattormm({
				platform: 'https://example.com' as never,
				apiAccessKey: 'example-access',
				apiSecretKey: 'example-secret',
			}),
		],
	});
	await expect(corsair.dattormm.api.sites.list({})).rejects.toThrow(
		'Set the Datto RMM platform',
	);
	expect(fetcher).not.toHaveBeenCalled();
});

it.each(['', ' '])(
	'preserves the provider reason with a blank echoed value %p',
	(echo) => {
		expect(
			dattormmApiError(
				{ method: 'GET', url: '/api/v2/account/sites' },
				new Response(null, { status: 403 }),
				{ error: 'access_denied', error_description: 'Access is denied' },
				[echo],
			).message,
		).toBe('Datto RMM 403: Access is denied (access_denied)');
	},
);

it('excludes remote-control URLs, account usernames and proxy credentials from inventory', async () => {
	const uid = 'bb8b0c2e-4002-4ecf-8e61-6a2de2a3724a';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				uid,
				name: 'Seattle',
				proxySettings: { username: 'private', password: 'secret' },
				portalUrl: 'https://example.com/private',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				uid,
				online: true,
				lastLoggedInUser: 'private',
				webRemoteUrl: 'https://example.com/private',
			}),
		);
	expect(
		await createDattoRmmOperation('sites.get')(ctx, { siteUid: uid }),
	).toEqual({ uid, name: 'Seattle' });
	expect(
		await createDattoRmmOperation('devices.get')(ctx, { deviceUid: uid }),
	).toEqual({ uid, online: true });
});

it('acknowledges an empty successful device read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(
		await createDattoRmmOperation('devices.get')(ctx, {
			deviceUid: 'bb8b0c2e-4002-4ecf-8e61-6a2de2a3724a',
		}),
	).toEqual({ ok: true, status: 200 });
});

it('rejects an invalid warranty date and sends the documented null to clear it', async () => {
	const deviceUid = 'bb8b0c2e-4002-4ecf-8e61-6a2de2a3724a';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(
		createDattoRmmOperation('devices.setWarranty')(ctx, {
			deviceUid,
			warrantyDate: '2026-02-31',
		}),
	).rejects.toThrow('Invalid input');
	expect(
		await createDattoRmmOperation('devices.setWarranty')(ctx, {
			deviceUid,
			warrantyDate: null,
		}),
	).toEqual({ ok: true, status: 200 });
	expect(send).toHaveBeenCalledTimes(1);
	expect(send.mock.calls[0]?.[1]?.body).toBe('{"warrantyDate":null}');
	expect(DattoRmmManifestSchema.parse(manifest).operations).toHaveLength(22);
});

it('returns a rejection without waiting for a concurrent replacement exchange', async () => {
	const resolver = createDattoRmmConnectionResolver();
	const auth = {
		apiAccessKey: 'first',
		apiSecretKey: 'mock',
		platform: 'merlot' as const,
	};
	let reply: (value: Response) => void = () => {};
	const pending = new Promise<Response>((complete) => {
		reply = complete;
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 360000 }),
		)
		.mockReturnValueOnce(pending);
	await resolver.resolve('default', auth);
	const replacement = resolver.resolve('default', {
		...auth,
		apiAccessKey: 'second',
	});
	await resolver.invalidate('default', key);
	reply(
		Response.json({ access_token: 'replacement-token', expires_in: 360000 }),
	);
	expect(JSON.parse(await replacement).token).toBe('replacement-token');
}, 1000);

it('keeps the vendor reason when the query contains an unpaired surrogate', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Invalid site name.' }, { status: 400 }),
		);
	await expect(
		createDattoRmmOperation('sites.list')(ctx, { siteName: 'AB\ud800' }),
	).rejects.toThrow('Invalid site name.');
});

it('waits the documented request window when 429 has no retry header', async () => {
	jest.useFakeTimers();
	try {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ message: 'Too many requests' }, { status: 429 }),
			)
			.mockResolvedValueOnce(Response.json({ sites: [] }));
		const result = createDattoRmmOperation('sites.list')(ctx, {});
		await jest.advanceTimersByTimeAsync(59_999);
		expect(fetcher).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		expect(await result).toEqual({ sites: [] });
		expect(fetcher).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});

it('uses factory credentials for an empty default key manager only', async () => {
	const plugin = dattormm({
		platform: 'merlot',
		apiAccessKey: 'option-id',
		apiSecretKey: 'option-secret',
	});
	const scoped = {
		authType: 'api_key',
		tenantId: 'default',
		options: plugin.options,
		keys: {
			get_api_access_key: jest.fn().mockResolvedValue(null),
			get_api_secret_key: jest.fn().mockResolvedValue(null),
		},
	};
	const send = jest.spyOn(globalThis, 'fetch');
	send.mockResolvedValueOnce(
		Response.json({ access_token: key, expires_in: 3600 }),
	);
	await plugin.keyBuilder?.(scoped as never, 'endpoint');
	const form = new URLSearchParams(String(send.mock.calls[0]?.[1]?.body));
	expect(form.get('username')).toBe('option-id');
	expect(form.get('password')).toBe('option-secret');
	await expect(
		plugin.keyBuilder?.(
			{ ...scoped, tenantId: 'another-tenant' } as never,
			'endpoint',
		),
	).rejects.toThrow();
});

it('uses the factory platform with stored credentials that have no platform', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 3600 }),
		);
	await createDattoRmmConnectionResolver().resolve(
		'north',
		{ platform: 'merlot' },
		{
			get_platform: async () => null,
			get_api_access_key: async () => 'stored-key',
			get_api_secret_key: async () => 'stored-secret',
		},
	);
	expect(String(send.mock.calls[0]?.[0])).toBe(host + '/auth/oauth/token');
	const form = new URLSearchParams(String(send.mock.calls[0]?.[1]?.body));
	expect(form.get('username')).toBe('stored-key');
	expect(form.get('password')).toBe('stored-secret');
});
