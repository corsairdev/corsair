import { createCorsair } from 'corsair/core';
import { dattormmApiError } from './client';
import { createDattoRmmOperation, DATTORMM_OPERATION_IDS } from './endpoints';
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
