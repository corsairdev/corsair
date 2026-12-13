import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { UnkeyContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		UnkeyContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, args) => {
		const valid = input.safeParse(args);
		if (!valid.success)
			throw new Error(
				'Invalid Unkey input (' + valid.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(valid.data)));
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid Unkey response'
					: 'Invalid Unkey response. The change may have succeeded. Check before retrying.',
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const selector = z
	.string()
	.min(3)
	.max(255)
	.regex(/^[A-Za-z0-9_-]+$/);
const name = z.string().trim().min(1).max(256);
const id = z.string().min(1);
const meta = z.object({ requestId: id });
const pagination = z.object({
	cursor: z.string().nullish(),
	hasMore: z.boolean(),
});
const project = z.object({
	id,
	name: z.string(),
	slug: id,
	createdAt: z.int(),
	deleteProtection: z.boolean(),
});
const app = project.extend({
	isRolledBack: z.boolean(),
	currentDeploymentId: id.nullish(),
});
const environment = z.object({
	id,
	slug: id,
	kind: id,
	createdAt: z.int(),
	deleteProtection: z.boolean(),
	currentDeploymentId: id.nullish(),
});
const deployment = z.object({
	id,
	status: id,
	isCurrent: z.boolean(),
	environment: id,
	app: id,
	project: id,
	createdAt: z.int(),
	finishedAt: z.int().nullish(),
});
const domain = z.object({
	id,
	domain: id,
	status: id,
	projectId: id,
	appId: id,
	environmentId: id,
	createdAt: z.int(),
});
const state = z.enum([
	'pending',
	'starting',
	'building',
	'deploying',
	'network',
	'finalizing',
	'ready',
	'failed',
	'skipped',
	'awaiting_approval',
	'stopped',
	'superseded',
	'cancelled',
]);

const operations = {
	'projects.list': operation(
		'read',
		'List projects',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			search: z.string().max(256).optional(),
		}),
		z.object({ meta, data: z.array(project), pagination }),
		(fields) => ({ method: 'POST', path: `/v2/projects.listProjects`, fields }),
	),
	'projects.get': operation(
		'read',
		'Get one project',
		z.strictObject({ project: selector }),
		z.object({ meta, data: project }),
		(fields) => ({ method: 'POST', path: `/v2/projects.getProject`, fields }),
	),
	'apps.list': operation(
		'read',
		'List apps',
		z.strictObject({
			project: selector,
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			search: z.string().max(256).optional(),
		}),
		z.object({ meta, data: z.array(app), pagination }),
		(fields) => ({ method: 'POST', path: `/v2/apps.listApps`, fields }),
	),
	'apps.get': operation(
		'read',
		'Get one app',
		z.strictObject({ project: selector, app: selector }),
		z.object({ meta, data: app }),
		(fields) => ({ method: 'POST', path: `/v2/apps.getApp`, fields }),
	),
	'environments.list': operation(
		'read',
		'List environments',
		z.strictObject({ project: selector, app: selector }),
		z.object({ meta, data: z.array(environment) }),
		(fields) => ({
			method: 'POST',
			path: `/v2/environments.listEnvironments`,
			fields,
		}),
	),
	'environments.get': operation(
		'read',
		'Get one environment',
		z.strictObject({ project: selector, app: selector, environment: selector }),
		z.object({ meta, data: environment }),
		(fields) => ({
			method: 'POST',
			path: `/v2/environments.getEnvironment`,
			fields,
		}),
	),
	'deployments.list': operation(
		'read',
		'List deployments',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			project: selector.optional(),
			app: selector.optional(),
			environment: selector.optional(),
			branch: z.array(z.string()).optional(),
			status: z.array(state).optional(),
			startTime: z.int().nonnegative().optional(),
			endTime: z.int().nonnegative().optional(),
		}),
		z.object({ meta, data: z.array(deployment), pagination }),
		(fields) => ({
			method: 'POST',
			path: `/v2/deployments.listDeployments`,
			fields,
		}),
	),
	'deployments.get': operation(
		'read',
		'Get one deployment',
		z.strictObject({ deploymentId: selector }),
		z.object({ meta, data: deployment }),
		(fields) => ({
			method: 'POST',
			path: `/v2/deployments.getDeployment`,
			fields,
		}),
	),
	'domains.list': operation(
		'read',
		'List domains',
		z.strictObject({
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			search: z.string().max(256).optional(),
			project: selector.optional(),
			app: selector.optional(),
			environment: selector.optional(),
		}),
		z.object({ meta, data: z.array(domain), pagination }),
		(fields) => ({ method: 'POST', path: `/v2/domains.listDomains`, fields }),
	),
	'domains.get': operation(
		'read',
		'Get one domain',
		z.strictObject({
			domain: z
				.string()
				.min(1)
				.max(255)
				.regex(/^[^\s\/:?#]+$/),
		}),
		z.object({ meta, data: domain }),
		(fields) => ({ method: 'POST', path: `/v2/domains.getDomain`, fields }),
	),
	'projects.create': operation(
		'write',
		'Create a project',
		z.strictObject({ name, slug: selector }),
		z.object({ meta, data: z.object({ id }) }),
		(fields) => ({
			method: 'POST',
			path: `/v2/projects.createProject`,
			fields,
		}),
	),
	'projects.update': operation(
		'write',
		'Rename a project',
		z.strictObject({ project: selector, name }),
		z.object({ meta, data: project }),
		(fields) => ({
			method: 'POST',
			path: `/v2/projects.updateProject`,
			fields,
		}),
	),
};
export const unkeyEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
		create: operations['projects.create'].endpoint,
		update: operations['projects.update'].endpoint,
	},
	apps: {
		list: operations['apps.list'].endpoint,
		get: operations['apps.get'].endpoint,
	},
	environments: {
		list: operations['environments.list'].endpoint,
		get: operations['environments.get'].endpoint,
	},
	deployments: {
		list: operations['deployments.list'].endpoint,
		get: operations['deployments.get'].endpoint,
	},
	domains: {
		list: operations['domains.list'].endpoint,
		get: operations['domains.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function projectField<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const unkeyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const unkeyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const unkeyEndpointInputSchemas = projectField('input');
export const unkeyEndpointOutputSchemas = projectField('output');
