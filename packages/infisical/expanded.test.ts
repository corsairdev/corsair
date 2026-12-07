import { ApiError } from 'corsair/http';
import { expandedContracts } from './endpoints/generated';
import type { WireContract } from './endpoints/wire';
import { bindRoute } from './endpoints/wire';
import { infisical } from './index';

// Baseline wire paths from the public API, independent of the generated dispatcher.
const routes: Record<keyof typeof expandedContracts, string> = {
	'environments.create': 'POST /api/v1/projects/{projectId}/environments',
	'environments.get': 'GET /api/v1/projects/{projectId}/environments/{envId}',
	'environments.getBySlug':
		'GET /api/v1/projects/{projectId}/environments/slug/{envSlug}',
	'environments.update': 'PATCH /api/v1/projects/{projectId}/environments/{id}',
	'environments.delete':
		'DELETE /api/v1/projects/{projectId}/environments/{id}',
	'environments.restore':
		'POST /api/v1/projects/{projectId}/environments/{id}/restore',
	'tags.list': 'GET /api/v1/projects/{projectId}/tags',
	'tags.create': 'POST /api/v1/projects/{projectId}/tags',
	'tags.get': 'GET /api/v1/projects/{projectId}/tags/{tagId}',
	'tags.getBySlug': 'GET /api/v1/projects/{projectId}/tags/slug/{tagSlug}',
	'tags.update': 'PATCH /api/v1/projects/{projectId}/tags/{tagId}',
	'tags.delete': 'DELETE /api/v1/projects/{projectId}/tags/{tagId}',
	'secrets.createMany': 'POST /api/v4/secrets/batch',
	'secrets.updateMany': 'PATCH /api/v4/secrets/batch',
	'secrets.deleteMany': 'DELETE /api/v4/secrets/batch',
	'secrets.move': 'POST /api/v4/secrets/move',
	'secrets.duplicate': 'POST /api/v4/secrets/duplicate',
	'secrets.getReferenceTree':
		'GET /api/v4/secrets/{secretName}/secret-reference-tree',
	'secrets.getReferenceDependencies':
		'GET /api/v4/secrets/{secretName}/reference-dependency-tree',
	'folders.updateMany': 'PATCH /api/v2/folders/batch',
	'folders.move': 'POST /api/v2/folders/move',
	'imports.getSecrets': 'GET /api/v2/secret-imports/secrets',
	'rotations.listOptions': 'GET /api/v2/secret-rotations/options',
	'rotations.list': 'GET /api/v2/secret-rotations',
	'rotations.listByProvider': 'GET /api/v2/secret-rotations/{rotationType}',
	'rotations.create': 'POST /api/v2/secret-rotations/{rotationType}',
	'rotations.get': 'GET /api/v2/secret-rotations/{rotationType}/{rotationId}',
	'rotations.getByName':
		'GET /api/v2/secret-rotations/{rotationType}/rotation-name/{rotationName}',
	'rotations.update':
		'PATCH /api/v2/secret-rotations/{rotationType}/{rotationId}',
	'rotations.delete':
		'DELETE /api/v2/secret-rotations/{rotationType}/{rotationId}',
	'rotations.getGeneratedCredentials':
		'GET /api/v2/secret-rotations/{rotationType}/{rotationId}/generated-credentials',
	'rotations.checkCredentials':
		'POST /api/v2/secret-rotations/{rotationType}/{rotationId}/check-credentials',
	'rotations.rotate':
		'POST /api/v2/secret-rotations/{rotationType}/{rotationId}/rotate-secrets',
	'rotations.reconcile':
		'POST /api/v2/secret-rotations/{rotationType}/{rotationId}/reconcile',
	'rotations.move':
		'POST /api/v2/secret-rotations/{rotationType}/{rotationId}/move',
	'syncs.listOptions': 'GET /api/v1/secret-syncs/options',
	'syncs.list': 'GET /api/v1/secret-syncs',
	'syncs.listByProvider': 'GET /api/v1/secret-syncs/{destination}',
	'syncs.create': 'POST /api/v1/secret-syncs/{destination}',
	'syncs.get': 'GET /api/v1/secret-syncs/{destination}/{syncId}',
	'syncs.getByName':
		'GET /api/v1/secret-syncs/{destination}/sync-name/{syncName}',
	'syncs.update': 'PATCH /api/v1/secret-syncs/{destination}/{syncId}',
	'syncs.delete': 'DELETE /api/v1/secret-syncs/{destination}/{syncId}',
	'syncs.sync': 'POST /api/v1/secret-syncs/{destination}/{syncId}/sync-secrets',
	'syncs.importSecrets':
		'POST /api/v1/secret-syncs/{destination}/{syncId}/import-secrets',
	'syncs.removeSecrets':
		'POST /api/v1/secret-syncs/{destination}/{syncId}/remove-secrets',
};
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = { key: 'fixture-token', options: {} };
const names = Object.keys(routes) as (keyof typeof expandedContracts)[];
afterEach(() => jest.restoreAllMocks());

it.each(names)(
	'%s uses its documented route and argument locations',
	async (name) => {
		const args = { ...docs.apiExamples[name]!.args };
		const [method, template] = routes[name].split(' ') as [string, string];
		const wireArgs = { ...args };
		const pathname = template.replace(/\{(\w+)\}/g, (_, field: string) => {
			delete wireArgs[field];
			return encodeURIComponent(String(args[field]));
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({}, { status: 403 }));
		const contract: WireContract<
			Record<string, unknown>,
			unknown
		> = expandedContracts[name];
		await expect(bindRoute(contract)(ctx, args)).rejects.toBeInstanceOf(
			ApiError,
		);
		const [url, init] = fetch.mock.calls[0]!;
		const target = new URL(String(url));
		expect(target.pathname).toEqual(pathname);
		expect(init?.method).toEqual(method);
		const usesQuery =
			method === 'GET' ||
			[
				'environments.delete',
				'syncs.delete',
				'rotations.delete',
				'syncs.importSecrets',
			].includes(name);
		if (usesQuery) {
			expect(Object.fromEntries(target.searchParams)).toEqual(
				Object.fromEntries(
					Object.entries(wireArgs).map(([k, v]) => [k, String(v)]),
				),
			);
			expect(init?.body).toBeUndefined();
		} else if (Object.keys(wireArgs).length) {
			expect(JSON.parse(String(init?.body))).toEqual(wireArgs);
			expect(target.search).toEqual('');
		}
	},
);

it('checks destination-specific configuration before sending a request', async () => {
	const api = infisical().endpoints;
	if (!api) throw new Error('Infisical endpoints are missing');
	const sample = docs.apiExamples['syncs.create']!.args;
	const schema = expandedContracts['syncs.create'].input;
	expect(schema.safeParse(sample).success).toBe(true);
	expect(schema.safeParse({ ...sample, destination: 'github' }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({ ...sample, destination: 'unregistered' }).success,
	).toBe(false);
	const id = '00000000-0000-4000-8000-000000000001';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await expect(
		api.rotations.checkCredentials(ctx, {
			rotationId: id,
			rotationType: 'postgres-credentials',
		}),
	).resolves.toBeUndefined();
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(
		expandedContracts['rotations.reconcile'].input.safeParse({
			rotationId: id,
			rotationType: 'postgres-credentials',
		}).success,
	).toBe(false);
});

it('classifies destination-changing and credential-changing actions for approval', () => {
	const meta = infisical().endpointMeta;
	for (const name of [
		'rotations.rotate',
		'syncs.sync',
		'syncs.importSecrets',
		'syncs.removeSecrets',
		'secrets.deleteMany',
	] as const)
		expect(meta?.[name]?.riskLevel).toBe('destructive');
});
