import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import manifest from './autodesk-manifest.json';
import { autodeskApiError } from './client';
import { AUTODESK_OPERATION_IDS, createAutodeskOperation } from './endpoints';
import { AutodeskManifestSchema } from './endpoints/manifest';
import type { AutodeskOperationId } from './endpoints/operation-types';
import type { AutodeskContext } from './index';
import { autodesk } from './index';
import contracts from './reference-fixtures.json';

const key = 'mock-autodesk-token';
const ctx = { key, options: {}, db: {} } as AutodeskContext;
const host = 'https://developer.api.autodesk.com';

it('covers every registered operation in the reference cases', () => {
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...AUTODESK_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the documented wire request for $id and parses each example',
	async (contract) => {
		const execute = createAutodeskOperation(
			contract.id as AutodeskOperationId,
		) as (ctx: AutodeskContext, args: object) => Promise<unknown>;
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
			if (contract.body)
				expect(new Headers(request?.headers).get('content-type')).toBe(
					'application/vnd.api+json',
				);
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

it('validates the manifest parsed by the endpoint registry', () => {
	expect(AutodeskManifestSchema.parse(manifest).operations).toHaveLength(19);
});

it('uses an existing bearer token at the public plugin entry point', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	const corsair = createCorsair({ plugins: [autodesk({ key })] });
	expect(await corsair.autodesk.api.hubs.list({})).toEqual({ data: [] });
	expect(String(fetcher.mock.calls[0]?.[0])).toBe(host + '/project/v1/hubs');
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${key}`);
});

it.each(['', ' '])(
	'preserves the documented JSON:API detail when an echoed value is %p',
	(echo) => {
		const error = autodeskApiError(
			{ url: '/project/v1/hubs', method: 'GET' },
			new Response(null, { status: 403 }),
			{
				errors: [
					{
						status: '403',
						code: 'ERR_FORBIDDEN',
						title: 'Forbidden',
						detail: 'Access denied',
					},
				],
			},
			[echo],
		);
		expect(error.message).toBe(
			'Autodesk 403: Forbidden: Access denied: ERR_FORBIDDEN',
		);
	},
);

it('rejects other state changes and mismatched IDs on a folder rename', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const folder = {
		project_id: 'b.c2960674-2d1e-4cc8-a5f0-4b9026fd3f5d',
		folder_id: 'urn:adsk.wipprod:fs.folder:co.mgS-lb-BThaTdHnhiN_mbA',
		jsonapi: { version: '1.0' as const },
		data: {
			type: 'folders' as const,
			id: 'urn:adsk.wipprod:fs.folder:co.mgS-lb-BThaTdHnhiN_mbB',
			attributes: { name: 'Drawings' },
		},
	};
	await expect(
		createAutodeskOperation('folders.rename')(ctx, folder),
	).rejects.toThrow('resource ID must match');
	await expect(
		createAutodeskOperation('folders.rename')(ctx, {
			...folder,
			data: {
				...folder.data,
				id: folder.folder_id,
				attributes: { hidden: true },
			},
		} as never),
	).rejects.toThrow('Invalid input');
	expect(fetcher).not.toHaveBeenCalled();
});

it('uses a success acknowledgment for an empty response or a malformed mutation body', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(
			Response.json({ data: 'bad', access_token: 'private' }, { status: 201 }),
		);
	expect(await createAutodeskOperation('hubs.list')(ctx, {})).toEqual({
		ok: true,
		status: 200,
	});
	const create = contracts.find(({ id }) => id === 'folders.create');
	expect(create?.args).toBeDefined();
	expect(
		await createAutodeskOperation('folders.create')(ctx, create?.args as never),
	).toEqual({ ok: true, status: 201 });
});

it('enforces APS folder name and pagination bounds before sending a request', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const folder = contracts.find(({ id }) => id === 'folders.create')?.args;
	expect(folder).toBeDefined();
	const input = {
		...folder,
		data: {
			...folder?.data,
			attributes: { ...folder?.data?.attributes, name: 'A'.repeat(256) },
		},
	};
	await expect(
		createAutodeskOperation('folders.create')(ctx, input as never),
	).rejects.toThrow('Invalid input');
	await expect(
		createAutodeskOperation('projects.list')(ctx, {
			hub_id: 'a.ZXhhbXBsZQ',
			pageNumber: -1,
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createAutodeskOperation('projects.list')(ctx, {
			hub_id: 'a.ZXhhbXBsZQ',
			pageLimit: 201,
		}),
	).rejects.toThrow('Invalid input');
	expect(fetcher).not.toHaveBeenCalled();
	expect(autodesk().oauthConfig?.scopes).toContain('data:search');
});

it.each([false, true])(
	'uses the factory token with an empty database key store (initialized: %s)',
	async (initialized) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'autodesk', 'default');
			const corsair = createCorsair({
				plugins: [autodesk({ key: key })],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
			});
			const keys = corsair.autodesk.keys;
			if (initialized) await keys.issue_new_dek();
			const send = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({ data: [] }));
			await corsair.autodesk.api.hubs.list({});
			expect(
				new Headers(send.mock.calls[0]?.[1]?.headers).get('authorization'),
			).toBe(`Bearer ${key}`);
			if (!initialized) await keys.issue_new_dek();
			await keys.set_api_key('stored-token');
			send.mockResolvedValueOnce(Response.json({ data: [] }));
			await corsair.autodesk.api.hubs.list({});
			expect(
				new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
			).toBe('Bearer stored-token');
		} finally {
			db.cleanup();
		}
	},
);
