import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { expandedContracts } from './endpoints/generated';
import type { InfisicalEndpointInputs } from './endpoints/types';
import type { WireContract, WireFields } from './endpoints/wire';
import { bindRoute, providerForm } from './endpoints/wire';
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
// YAML supplies untyped provider arguments; route validation runs before the mocked request.
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: WireFields }>;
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
		// Across all operations the response type varies; this test only checks the outgoing request.
		const contract: WireContract<WireFields, unknown> = expandedContracts[name];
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

it('checks destination-specific configuration before sending a request', () => {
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
	expect(
		expandedContracts['rotations.reconcile'].input.safeParse({
			rotationId: id,
			rotationType: 'postgres-credentials',
		}).success,
	).toBe(false);
});

it.each([200, 204])(
	'accepts an empty HTTP %i credential check',
	async (status) => {
		const api = infisical().endpoints;
		if (!api) throw new Error('Infisical endpoints are missing');
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(null, { status }));
		await expect(
			api.rotations.checkCredentials(ctx, {
				rotationId: '00000000-0000-4000-8000-000000000001',
				rotationType: 'postgres-credentials',
			}),
		).resolves.toBeUndefined();
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);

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

type DestinationConfig<D extends string> = Extract<
	InfisicalEndpointInputs['syncs.create'],
	{ destination: D }
>['destinationConfig'];
it('rejects misspelled configuration keys in the published SDK types and runtime schemas', () => {
	const awsTypo = {
		mappingBehavior: 'one-to-one',
		region: 'us-east-1',
		// @ts-expect-error A region typo must fail excess-property checking.
		regoin: 'typo',
	} satisfies DestinationConfig<'aws-secrets-manager'>;
	const octopusTypo = {
		spaceId: 'Spaces-1',
		scope: 'project',
		projectId: 'Projects-1',
		// @ts-expect-error Octopus only accepts named fields for the selected scope.
		projectNam: 'typo',
	} satisfies DestinationConfig<'octopus-deploy'>;
	for (const [destination, destinationConfig] of [
		['aws-secrets-manager', awsTypo],
		['octopus-deploy', octopusTypo],
	] as const) {
		expect(
			expandedContracts['syncs.update'].input.safeParse({
				destination,
				syncId: '00000000-0000-4000-8000-000000000001',
				destinationConfig,
			}).success,
		).toBe(false);
	}
});

it('preserves shared and variant fields when configuring AWS and Octopus syncs', () => {
	const variants = [
		{
			destination: 'aws-secrets-manager',
			config: { region: 'us-east-1', mappingBehavior: 'one-to-one' },
		},
		{
			destination: 'aws-secrets-manager',
			config: {
				region: 'us-east-1',
				mappingBehavior: 'many-to-one',
				secretName: 'billing',
			},
		},
		{
			destination: 'octopus-deploy',
			config: {
				spaceId: 'Spaces-1',
				spaceName: 'Infra',
				scope: 'project',
				projectId: 'Projects-1',
			},
		},
	];
	for (const { destination, config } of variants) {
		const create = {
			...docs.apiExamples['syncs.create']!.args,
			destination,
			syncOptions: { initialSyncBehavior: 'overwrite-destination' },
		};
		const update = {
			syncId: '00000000-0000-4000-8000-000000000001',
			destination,
		};
		for (const [schema, input] of [
			[expandedContracts['syncs.create'].input, create],
			[expandedContracts['syncs.update'].input, update],
		] as const) {
			expect(
				schema.parse({ ...input, destinationConfig: config }).destinationConfig,
			).toEqual(config);
			expect(
				schema.safeParse({
					...input,
					destinationConfig: { ...config, regoin: 'typo' },
				}).success,
			).toBe(false);
		}
	}
});

it('sends the provider variant’s parsed defaults and transforms', async () => {
	const input = providerForm(
		z.object({ name: z.string(), enabled: z.boolean().optional() }),
		z.object({ name: z.string().trim(), enabled: z.boolean().default(true) }),
	);
	const route = bindRoute({
		input,
		output: z.object({}),
		method: 'POST',
		url: '/test',
		query: [],
		body: true,
		riskLevel: 'write',
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	await route(ctx, { name: ' billing ', enabled: undefined });
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'billing',
		enabled: true,
	});
});
