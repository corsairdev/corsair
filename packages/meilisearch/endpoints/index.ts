import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { MeilisearchContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		MeilisearchContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Meilisearch ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Meilisearch ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.int().nonnegative();
const paging = {
	offset: id.optional(),
	limit: z.int().min(1).max(100).optional(),
};
const range = {
	projectId: id,
	from: z.iso.date().optional(),
	to: z.iso.date().optional(),
};
const addon = z.object({
	key: z.string().min(1),
	name: z.string(),
	enabled: z.boolean(),
	pricingModel: z.string(),
	quantity: z.int().nullish(),
	state: z.string().nullish(),
});

const schemaResource = z.object({
	id: z.int(),
	name: z.string(),
	displayName: z.string().nullish(),
	plan: z.string(),
	regionId: z.int(),
	storage: z.number().nullish(),
	memory: z.number().nullish(),
	vcpu: z.number().nullish(),
	productionReady: z.boolean(),
});

const schemaProject = z.object({
	id: z.int(),
	name: z.string(),
	projectUid: z.string(),
	url: z.string().nullish(),
	teamId: z.int(),
	resourceId: z.int(),
	msVersion: z.string(),
	readOnly: z.boolean(),
	status: z.string(),
	paused: z.boolean(),
	createdAt: z.string(),
	terminatedAt: z.string().nullish(),
	freeTrialEndsAt: z.string().nullish(),
	resource: schemaResource,
});

const schemaPagination = z.object({
	offset: z.int(),
	limit: z.int(),
	total: z.int(),
});

const schemaOrganization = z.object({
	id: z.int(),
	name: z.string(),
	identifier: z.string(),
	isAdmin: z.boolean(),
});

const schemaTeam = z.object({
	id: z.int(),
	name: z.string(),
	organizationId: z.int(),
	isAdmin: z.boolean(),
});

const schemaMeilisearchVersion = z.object({
	name: z.string(),
	tag: z.string(),
	latest: z.boolean(),
});

const schemaRegion = z.object({
	id: z.int(),
	name: z.string(),
	awsRegion: z.string(),
	countryCode: z.string(),
	greenLabel: z.boolean(),
	regionUrl: z.string(),
});

const schemaProjectCostItem = z.object({
	kind: z.string(),
	resourceId: z.int().nullish(),
	quantity: z.number(),
	unit: z.string(),
	unitPrice: z.number(),
	amount: z.number(),
});

const schemaProjectCost = z.object({
	projectId: z.int(),
	from: z.string(),
	to: z.string(),
	currency: z.string(),
	total: z.number(),
	items: z.array(schemaProjectCostItem),
});

const schemaProjectUsageDay = z.object({
	date: z.string(),
	runtime: z.array(z.object({ resourceId: z.int(), hours: z.number() })),
	storageGb: z.int().nullable(),
	bandwidthBytes: z.int().nullable(),
	documents: z.int().nullable(),
	searches: z.int().nullable(),
	chatTokens: z.int().nullable(),
});

const schemaProjectUsage = z.object({
	projectId: z.int(),
	from: z.string(),
	to: z.string(),
	days: z.array(schemaProjectUsageDay),
});

const schemaSearchRulesQuota = z.object({
	activeRules: z.int(),
	activeRulesLimit: z.int(),
	addonEnabled: z.boolean(),
});

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/api/v2/projects',
		z.strictObject({
			...paging,
			teamId: id.optional(),
			includeTerminated: z.boolean().optional(),
		}),
		schemaPagination.extend({ results: z.array(schemaProject) }),
		'List projects by offset and limit.',
	),
	'projects.get': operation(
		'projects.get',
		'GET',
		'/api/v2/projects/{id}',
		z.strictObject({ id }),
		schemaProject,
		'Get one project by numeric ID.',
	),
	'organizations.list': operation(
		'organizations.list',
		'GET',
		'/api/v2/organizations',
		z.strictObject({ ...paging }),
		schemaPagination.extend({ results: z.array(schemaOrganization) }),
		'List organizations by offset and limit.',
	),
	'organizations.get': operation(
		'organizations.get',
		'GET',
		'/api/v2/organizations/{id}',
		z.strictObject({ id }),
		schemaOrganization,
		'Get one organization by numeric ID.',
	),
	'teams.list': operation(
		'teams.list',
		'GET',
		'/api/v2/teams',
		z.strictObject({ ...paging, organizationId: id.optional() }),
		schemaPagination.extend({ results: z.array(schemaTeam) }),
		'List teams by offset and limit.',
	),
	'teams.get': operation(
		'teams.get',
		'GET',
		'/api/v2/teams/{id}',
		z.strictObject({ id }),
		schemaTeam,
		'Get one team by numeric ID.',
	),
	'versions.list': operation(
		'versions.list',
		'GET',
		'/api/v2/meilisearch-versions',
		z.strictObject({ ...paging }),
		schemaPagination.extend({ results: z.array(schemaMeilisearchVersion) }),
		'List versions by offset and limit.',
	),
	'regions.list': operation(
		'regions.list',
		'GET',
		'/api/v2/regions',
		z.strictObject({ ...paging }),
		schemaPagination.extend({ results: z.array(schemaRegion) }),
		'List regions by offset and limit.',
	),
	'resources.list': operation(
		'resources.list',
		'GET',
		'/api/v2/resources',
		z.strictObject({
			...paging,
			regionId: id.optional(),
			plan: z
				.enum([
					'legacy',
					'build_plan',
					'pro_plan',
					'custom_plan',
					'grow_plan',
					'free_trial',
					'enterprise_plan',
					'resource_based_plan',
				])
				.optional(),
		}),
		schemaPagination.extend({ results: z.array(schemaResource) }),
		'List resources by offset and limit.',
	),
	'addons.list': operation(
		'addons.list',
		'GET',
		'/api/v2/projects/{projectId}/addons',
		z.strictObject({ ...paging, projectId: id }),
		schemaPagination.extend({ results: z.array(addon) }),
		'List addons by offset and limit.',
	),
	'addons.get': operation(
		'addons.get',
		'GET',
		'/api/v2/projects/{projectId}/addons/{key}',
		z.strictObject({
			projectId: id,
			key: z.string().regex(/^[a-zA-Z0-9_-]+$/),
		}),
		addon,
		'Check whether a project add-on is enabled.',
	),
	'projects.cost': operation(
		'projects.cost',
		'GET',
		'/api/v2/projects/{projectId}/cost',
		z.strictObject({ ...range }),
		schemaProjectCost,
		'Review project cost over a date range.',
	),
	'projects.usage': operation(
		'projects.usage',
		'GET',
		'/api/v2/projects/{projectId}/usage',
		z.strictObject({ ...range }),
		schemaProjectUsage,
		'Review project usage over a date range.',
	),
	'projects.ruleQuota': operation(
		'projects.ruleQuota',
		'GET',
		'/api/v2/projects/{projectId}/search-rules/quota',
		z.strictObject({ projectId: id }),
		schemaSearchRulesQuota,
		'Check active rules against the project limit.',
	),
};
export const meilisearchEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
		cost: operations['projects.cost'].endpoint,
		usage: operations['projects.usage'].endpoint,
		ruleQuota: operations['projects.ruleQuota'].endpoint,
	},
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
	},
	teams: {
		list: operations['teams.list'].endpoint,
		get: operations['teams.get'].endpoint,
	},
	versions: { list: operations['versions.list'].endpoint },
	regions: { list: operations['regions.list'].endpoint },
	resources: { list: operations['resources.list'].endpoint },
	addons: {
		list: operations['addons.list'].endpoint,
		get: operations['addons.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const meilisearchEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const meilisearchEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const meilisearchEndpointInputSchemas = project('input');
export const meilisearchEndpointOutputSchemas = project('output');
