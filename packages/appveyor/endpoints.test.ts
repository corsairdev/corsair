import { createCorsair } from 'corsair/core';
import manifest from './appveyor-manifest.json';
import { appveyorApiError } from './client';
import { APPVEYOR_OPERATION_IDS, createAppVeyorOperation } from './endpoints';
import { AppVeyorManifestSchema } from './endpoints/manifest';
import type { AppVeyorOperationId } from './endpoints/operation-types';
import type { AppVeyorContext } from './index';
import { appveyor } from './index';
import contracts from './reference-fixtures.json';

const key = 'mock-appveyor-token';
const ctx = { key, options: {}, db: {} } as AppVeyorContext;
const host = 'https://ci.appveyor.com';

it('covers every registered operation in the reference cases', () => {
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...APPVEYOR_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the documented wire request for $id and parses each example',
	async (contract) => {
		const execute = createAppVeyorOperation(
			contract.id as AppVeyorOperationId,
		) as (ctx: AppVeyorContext, args: object) => Promise<unknown>;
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

it('acknowledges an empty successful project read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const corsair = createCorsair({ plugins: [appveyor({ key })] });
	expect(await corsair.appveyor.api.projects.list({})).toEqual({
		ok: true,
		status: 200,
	});
});

it.each(['', ' '])(
	'preserves a vendor reason with an empty or blank echo value %p',
	async (echo) => {
		expect(
			appveyorApiError(
				{ url: '/api/projects', method: 'GET' },
				new Response(null, { status: 404 }),
				{ message: 'Project not found' },
				[echo],
			).message,
		).toBe('AppVeyor 404: Project not found');
	},
);

it('projects approved fields from project and build responses', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			project: { projectId: 22321, name: 'simple-web', webhookUrl: 'secret' },
			build: {
				buildId: 642688,
				authorEmail: 'author@example.invalid',
				jobs: [{ downloadToken: 'secret' }],
			},
		}),
	);
	expect(
		await createAppVeyorOperation('projects.get')(ctx, {
			accountName: 'appvyr',
			projectSlug: 'simple-web',
		}),
	).toEqual({
		project: { projectId: 22321, name: 'simple-web' },
		build: { buildId: 642688 },
	});
});

it('does not schedule another build when AppVeyor throttles a start request', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Too many requests' }, { status: 429 }),
		);
	await expect(
		createAppVeyorOperation('builds.start')(ctx, {
			accountName: 'appvyr',
			projectSlug: 'simple-web',
			branch: 'master',
		}),
	).rejects.toMatchObject({ status: 429 });
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('encodes slashes inside the branch route parameter and carries the build history cursor', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				project: { projectId: 22321 },
				build: { buildId: 642688 },
			}),
		)
		.mockResolvedValueOnce(Response.json({ builds: [{ buildId: 642686 }] }));
	await createAppVeyorOperation('builds.latestForBranch')(ctx, {
		accountName: 'appvyr',
		projectSlug: 'simple-web',
		buildBranch: 'release/1.0',
	});
	await createAppVeyorOperation('builds.list')(ctx, {
		accountName: 'appvyr',
		projectSlug: 'simple-web',
		recordsNumber: 10,
		startBuildId: 642688,
	});
	expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
		host + '/api/projects/appvyr/simple-web/branch/release%2F1.0',
		host +
			'/api/projects/appvyr/simple-web/history?recordsNumber=10&startBuildId=642688',
	]);
});

it('lets AppVeyor default to a full rerun and rejects an oversized page before fetch', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await createAppVeyorOperation('builds.rerun')(ctx, { buildId: 642688 }),
	).toEqual({ ok: true, status: 204 });
	expect(fetcher.mock.calls[0]?.[1]?.body).toBe('{"buildId":642688}');
	await expect(
		createAppVeyorOperation('builds.list')(ctx, {
			accountName: 'appvyr',
			projectSlug: 'simple-web',
			recordsNumber: 101,
		}),
	).rejects.toThrow('Invalid input');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('uses the selected storage key manager instead of a standalone token', async () => {
	const plugin = appveyor({ key });
	const scoped = {
		authType: 'api_key',
		tenantId: 'default',
		options: plugin.options,
		keys: { get_api_key: jest.fn().mockResolvedValue('selected-token') },
	};
	await expect(plugin.keyBuilder?.(scoped as never, 'endpoint')).resolves.toBe(
		'selected-token',
	);
});

it('validates the manifest and omits unstructured provider error text', () => {
	expect(AppVeyorManifestSchema.parse(manifest).operations).toHaveLength(17);
	const error = appveyorApiError(
		{ url: '/api/projects', method: 'GET' },
		new Response(null, { status: 400 }),
		'Private client name',
		[],
	);
	expect(error.message).toBe('AppVeyor 400: HTTP 400');
});
