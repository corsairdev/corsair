import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { linodeApiError } from './client';
import { createLinodeOperation, LINODE_OPERATION_IDS } from './endpoints';
import { LinodeManifestSchema } from './endpoints/manifest';
import type { LinodeOperationId } from './endpoints/operation-types';
import type { LinodeContext } from './index';
import { linode } from './index';
import manifest from './linode-manifest.json';
import contracts from './reference-fixtures.json';

const key = 'mock-linode-token';
const ctx = { key, options: {}, db: {} } as LinodeContext;
const host = 'https://api.linode.com';

it('covers every registered operation in the reference cases', () => {
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...LINODE_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the documented wire request for $id and parses each example',
	async (contract) => {
		const execute = createLinodeOperation(contract.id as LinodeOperationId) as (
			ctx: LinodeContext,
			args: object,
		) => Promise<unknown>;
		for (const example of contract.examples) {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(example));
			expect(await execute(ctx, contract.args)).toEqual(example);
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

it('uses a bearer token to read the first and second instance pages', async () => {
	const first = {
		data: [
			{ id: 123, label: 'linode123', status: 'running', region: 'us-east' },
		],
		page: 1,
		pages: 2,
		results: 26,
	};
	const second = {
		data: [
			{ id: 124, label: 'linode124', status: 'offline', region: 'us-east' },
		],
		page: 2,
		pages: 2,
		results: 26,
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const corsair = createCorsair({ plugins: [linode({ key })] });
	expect(
		await corsair.linode.api.instances.list({ page: 1, page_size: 25 }),
	).toEqual(first);
	expect(
		await corsair.linode.api.instances.list({ page: 2, page_size: 25 }),
	).toEqual(second);
	expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api.linode.com/v4/linode/instances?page=1&page_size=25',
		'https://api.linode.com/v4/linode/instances?page=2&page_size=25',
	]);
	expect(
		new Headers(fetcher.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${key}`);
});

it('renames a volume with the documented JSON body and deletes it with an empty request', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 12345, label: 'my-volume' }))
		.mockResolvedValueOnce(Response.json({}));
	expect(
		await createLinodeOperation('volumes.rename')(ctx, {
			volumeId: 12345,
			label: 'my-volume',
		}),
	).toEqual({ id: 12345, label: 'my-volume' });
	expect(
		await createLinodeOperation('volumes.delete')(ctx, { volumeId: 12345 }),
	).toEqual({});
	expect(
		fetcher.mock.calls.map(([url, request]) => [
			String(url),
			request?.method,
			request?.body,
		]),
	).toEqual([
		['https://api.linode.com/v4/volumes/12345', 'PUT', '{"label":"my-volume"}'],
		['https://api.linode.com/v4/volumes/12345', 'DELETE', undefined],
	]);
});

it.each(['', ' '])(
	'retains the response reason with a %p caller value',
	async (value) => {
		const response = { errors: [{ reason: 'Not found' }] };
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response, { status: 404 }));
		await expect(
			createLinodeOperation('volumes.get')(ctx, { volumeId: 12345 }),
		).rejects.toMatchObject({
			status: 404,
			message: 'Linode 404: Not found',
		});
		expect(
			linodeApiError(
				{ method: 'GET', url: '/v4/volumes/{volumeId}' },
				new Response(null, { status: 404 }),
				response,
				[value],
			).message,
		).toBe('Linode 404: Not found');
	},
);

it('preserves validation field names and masks caller labels and contact details', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						field: 'label',
						reason:
							'private-label is already in use. Contact owner@private.invalid.',
					},
				],
			},
			{ status: 400 },
		),
	);
	await expect(
		createLinodeOperation('volumes.rename')(ctx, {
			volumeId: 12345,
			label: 'private-label',
		}),
	).rejects.toThrow('label: [REDACTED] is already in use. Contact [REDACTED].');
});

it('rejects unknown fields on volume rename and excludes unexpected credentials from inventory', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		createLinodeOperation('volumes.rename')(ctx, {
			volumeId: 12345,
			label: 'my-volume',
			bypass: true,
		} as never),
	).rejects.toThrow('Accepted fields');
	expect(fetcher).not.toHaveBeenCalled();
	fetcher.mockResolvedValueOnce(
		Response.json({
			id: 12345,
			label: 'my-volume',
			access_token: 'private',
			metadata: { secret: 'private' },
		}),
	);
	expect(
		await createLinodeOperation('volumes.get')(ctx, { volumeId: 12345 }),
	).toEqual({ id: 12345, label: 'my-volume' });
});

it('reports an empty successful read and acknowledges a successful write with unexpected JSON', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({ id: [], token: 'private' }));
	expect(
		await createLinodeOperation('volumes.get')(ctx, { volumeId: 12345 }),
	).toEqual({ ok: true, status: 200 });
	expect(
		await createLinodeOperation('volumes.rename')(ctx, {
			volumeId: 12345,
			label: 'my-volume',
		}),
	).toEqual({ ok: true, status: 200 });
});

it('returns a 429 immediately when Retry-After exceeds the total budget', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{ errors: [{ reason: 'Rate limit exceeded' }] },
			{
				status: 429,
				headers: { 'Retry-After': '61' },
			},
		),
	);
	await expect(
		createLinodeOperation('instances.list')(ctx, {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 61000 });
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('preserves the documented string tag identifier and group-shared image marker', async () => {
	const event = {
		id: 123,
		entity: { id: 'cluster', type: 'tag', label: 'cluster' },
	};
	const image = { id: 'linode/debian11', is_shared: 'none' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(event))
		.mockResolvedValueOnce(Response.json(image));
	expect(
		await createLinodeOperation('events.get')(ctx, { eventId: 123 }),
	).toEqual(event);
	expect(
		await createLinodeOperation('images.get')(ctx, {
			imageId: 'linode/debian11',
		}),
	).toEqual(image);
});

it('rejects out-of-range and contradictory arguments before sending a request', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	await expect(
		createLinodeOperation('volumes.attach')(ctx, {
			volumeId: 12345,
			linode_id: 123,
			persist_across_boots: false,
			config_id: 3,
		}),
	).rejects.toThrow('cannot specify config_id');
	await expect(
		createLinodeOperation('instances.rename')(ctx, {
			linodeId: 123,
			label: 'app.',
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createLinodeOperation('instances.list')(ctx, { page_size: 501 }),
	).rejects.toThrow('Invalid input');
	expect(send).not.toHaveBeenCalled();
});

it('redacts short labels and customer-owned subdomains from provider errors', async () => {
	const rejectLabel = (label: string) =>
		Response.json(
			{ errors: [{ reason: `Label ${label} already exists.` }] },
			{ status: 400 },
		);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(rejectLabel('qa'))
		.mockResolvedValueOnce(rejectLabel('team.linode.com'));
	await expect(
		createLinodeOperation('volumes.rename')(ctx, {
			volumeId: 12345,
			label: 'qa',
		}),
	).rejects.toThrow('Label [REDACTED] already exists.');
	await expect(
		createLinodeOperation('instances.rename')(ctx, {
			linodeId: 123,
			label: 'team.linode.com',
		}),
	).rejects.toThrow('Label [REDACTED] already exists.');
});

it('validates the bundled operation manifest', () => {
	expect(LinodeManifestSchema.parse(manifest).operations).toHaveLength(24);
});

it.each([false, true])(
	'uses the factory token with an empty database key store (initialized: %s)',
	async (initialized) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'linode', 'default');
			const corsair = createCorsair({
				plugins: [linode({ key: key })],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
			});
			const keys = corsair.linode.keys;
			if (initialized) await keys.issue_new_dek();
			const send = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({ data: [], page: 1, pages: 1, results: 0 }),
				);
			await corsair.linode.api.instances.list({});
			expect(
				new Headers(send.mock.calls[0]?.[1]?.headers).get('authorization'),
			).toBe(`Bearer ${key}`);
			if (!initialized) await keys.issue_new_dek();
			await keys.set_api_key('stored-token');
			send.mockResolvedValueOnce(
				Response.json({ data: [], page: 1, pages: 1, results: 0 }),
			);
			await corsair.linode.api.instances.list({});
			expect(
				new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
			).toBe('Bearer stored-token');
		} finally {
			db.cleanup();
		}
	},
);
