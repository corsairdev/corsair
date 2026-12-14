import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { TerraformContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		TerraformContext,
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
				`Invalid Terraform ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Terraform ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const page = {
	page: z.int().positive().optional(),
	pageSize: z.int().min(1).max(100).optional(),
};
const pagination = z.object({
	'current-page': z.int().positive(),
	'next-page': z.int().positive().nullable(),
	'prev-page': z.int().positive().nullish(),
	'total-pages': z.int().nonnegative().nullish(),
	'total-count': z.int().nonnegative().nullish(),
	'page-size': z.int().positive().nullish(),
});
const meta = z.object({ pagination: pagination.optional() }).nullish();
const query = z.string().trim().min(1).optional();
const filters = { ...page, operations: query, statuses: query };
const link = z
	.object({
		data: z.object({ id: z.string().min(1), type: z.string() }).nullish(),
	})
	.nullish();
const organizationSchema = z.object({
	type: z.literal('organizations'),
	id: z.string().min(1),
	attributes: z.object({
		name: z.string(),
		'external-id': z.string().nullish(),
		'created-at': z.string().nullish(),
	}),
});
const projectSchema = z.object({
	type: z.literal('projects'),
	id: identifier,
	attributes: z.object({
		name: z.string(),
		'workspace-count': z.int().nullish(),
		'team-count': z.int().nullish(),
		'default-execution-mode': z.string().nullish(),
	}),
});
const workspaceSchema = z.object({
	type: z.literal('workspaces'),
	id: identifier,
	attributes: z.object({
		name: z.string(),
		'terraform-version': z.string().nullish(),
		'execution-mode': z.string().nullish(),
		locked: z.boolean().nullish(),
		'auto-apply': z.boolean().nullish(),
		'resource-count': z.int().nullish(),
		'updated-at': z.string().nullish(),
	}),
	relationships: z
		.object({ 'current-run': link, project: link, organization: link })
		.nullish(),
});
const runSchema = z.object({
	id: identifier,
	type: z.literal('runs'),
	attributes: z.object({
		status: z.string().min(1),
		'created-at': z.string().nullish(),
		'has-changes': z.boolean().nullish(),
		'is-destroy': z.boolean().nullish(),
		'plan-only': z.boolean().nullish(),
		'auto-apply': z.boolean().nullish(),
		source: z.string().nullish(),
	}),
	relationships: z
		.object({ plan: link, apply: link, workspace: link })
		.nullish(),
});
const counts = {
	status: z.string().min(1),
	'resource-additions': z.int().nullish(),
	'resource-changes': z.int().nullish(),
	'resource-destructions': z.int().nullish(),
	'resource-imports': z.int().nullish(),
	'action-invocations': z.int().nullish(),
};
const planSchema = z.object({
	type: z.literal('plans'),
	id: identifier,
	attributes: z.object({ ...counts, 'has-changes': z.boolean().nullish() }),
});
const applySchema = z.object({
	type: z.literal('applies'),
	id: identifier,
	attributes: z.object(counts),
});

function mutation<
	// Each operation supplies its own Zod schema, so field types vary by operation.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'write' | 'destructive',
	description: string,
	encode?: (args: z.output<I>) => object,
) {
	const endpoint: CorsairEndpoint<
		TerraformContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Terraform ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Terraform ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = encode
			? encode(result.data)
			: Object.keys(fields).length
				? fields
				: undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success)
			throw new Error('Invalid Terraform ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const projectName = z
	.string()
	.min(3)
	.max(40)
	.regex(/^[a-zA-Z0-9_-][a-zA-Z0-9 _-]*[a-zA-Z0-9_-]$/);
const projectDescription = z.string().max(256);
const projectResult = z.object({ data: projectSchema });
const workspaceResult = z.object({ data: workspaceSchema });

const operations = {
	'projects.create': mutation(
		'projects.create',
		'POST',
		'/api/v2/organizations/{organization}/projects',
		z.strictObject({
			organization: identifier,
			name: projectName,
			description: projectDescription.optional(),
		}),
		projectResult,
		'write',
		'Create a project in an organization.',
		(args) => ({
			data: {
				type: 'projects',
				attributes: { name: args.name, description: args.description },
			},
		}),
	),
	'projects.update': mutation(
		'projects.update',
		'PATCH',
		'/api/v2/projects/{projectId}',
		z
			.strictObject({
				projectId: identifier,
				name: projectName.optional(),
				description: projectDescription.optional(),
			})
			.refine(
				(v) => v.name !== undefined || v.description !== undefined,
				'Supply a new name or description.',
			),
		projectResult,
		'write',
		'Change a project name or description by ID.',
		(args) => ({
			data: {
				type: 'projects',
				attributes: { name: args.name, description: args.description },
			},
		}),
	),
	'workspaces.create': mutation(
		'workspaces.create',
		'POST',
		'/api/v2/organizations/{organization}/workspaces',
		z.strictObject({
			organization: identifier,
			name: identifier,
			description: z.string().optional(),
			projectId: identifier.optional(),
		}),
		workspaceResult,
		'write',
		'Create a workspace in an organization.',
		(args) => ({
			data: {
				type: 'workspaces',
				attributes: { name: args.name, description: args.description },
				relationships: args.projectId
					? { project: { data: { type: 'projects', id: args.projectId } } }
					: undefined,
			},
		}),
	),
	'workspaces.update': mutation(
		'workspaces.update',
		'PATCH',
		'/api/v2/workspaces/{workspaceId}',
		z
			.strictObject({
				workspaceId: identifier,
				name: identifier.optional(),
				description: z.string().optional(),
			})
			.refine(
				(v) => v.name !== undefined || v.description !== undefined,
				'Supply a new name or description.',
			),
		workspaceResult,
		'write',
		'Change a workspace name or description by ID.',
		(args) => ({
			data: {
				type: 'workspaces',
				attributes: { name: args.name, description: args.description },
			},
		}),
	),
	'projects.delete': mutation(
		'projects.delete',
		'DELETE',
		'/api/v2/projects/{projectId}',
		z.strictObject({ projectId: identifier }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a project containing no workspaces or stacks.',
	),
	'workspaces.safeDelete': mutation(
		'workspaces.safeDelete',
		'POST',
		'/api/v2/workspaces/{workspaceId}/actions/safe-delete',
		z.strictObject({ workspaceId: identifier }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete an empty workspace. HCP Terraform refuses this action when the workspace still manages resources.',
	),

	'organizations.list': operation(
		'organizations.list',
		'GET',
		'/api/v2/organizations',
		z.strictObject({ ...page }),
		z.object({ data: z.array(organizationSchema), meta }),
		'List organizations visible to the token. Supply a page number to request pagination.',
	),
	'projects.list': operation(
		'projects.list',
		'GET',
		'/api/v2/organizations/{organization}/projects',
		z.strictObject({ organization: identifier, ...page, q: query }),
		z.object({ data: z.array(projectSchema), meta }),
		'Search projects by name in an organization.',
	),
	'workspaces.list': operation(
		'workspaces.list',
		'GET',
		'/api/v2/organizations/{organization}/workspaces',
		z.strictObject({
			organization: identifier,
			...page,
			nameSearch: query,
			runStatus: query,
			projectIdFilter: identifier.optional(),
		}),
		z.object({ data: z.array(workspaceSchema), meta }),
		'Find workspaces by name, project ID or current run status.',
	),
	'runs.list': operation(
		'runs.list',
		'GET',
		'/api/v2/workspaces/{workspaceId}/runs',
		z.strictObject({ workspaceId: identifier, ...filters }),
		z.object({ data: z.array(runSchema), meta }),
		'List workspace runs. Pass comma-separated statuses or operations. The default excludes plan_only runs.',
	),
	'runs.byOrganization': operation(
		'runs.byOrganization',
		'GET',
		'/api/v2/organizations/{organization}/runs',
		z.strictObject({ organization: identifier, ...filters }),
		z.object({ data: z.array(runSchema), meta }),
		'List organization runs by comma-separated statuses or operations. Pagination omits totals.',
	),
	'organizations.get': operation(
		'organizations.get',
		'GET',
		'/api/v2/organizations/{organization}',
		z.strictObject({ organization: identifier }),
		z.object({ data: organizationSchema }),
		'Read an organization by name.',
	),
	'projects.get': operation(
		'projects.get',
		'GET',
		'/api/v2/projects/{projectId}',
		z.strictObject({ projectId: identifier }),
		z.object({ data: projectSchema }),
		'Read project counts and default execution mode.',
	),
	'workspaces.get': operation(
		'workspaces.get',
		'GET',
		'/api/v2/workspaces/{workspaceId}',
		z.strictObject({ workspaceId: identifier }),
		z.object({ data: workspaceSchema }),
		'Read workspace settings and the current run reference.',
	),
	'runs.get': operation(
		'runs.get',
		'GET',
		'/api/v2/runs/{runId}',
		z.strictObject({ runId: identifier }),
		z.object({ data: runSchema }),
		'Inspect a run and its plan and apply references.',
	),
	'plans.get': operation(
		'plans.get',
		'GET',
		'/api/v2/plans/{planId}',
		z.strictObject({ planId: identifier }),
		z.object({ data: planSchema }),
		'Inspect planned resource counts without downloading the plan.',
	),
	'applies.get': operation(
		'applies.get',
		'GET',
		'/api/v2/applies/{applyId}',
		z.strictObject({ applyId: identifier }),
		z.object({ data: applySchema }),
		'Inspect the apply status and resource counts.',
	),
	'workspaces.byName': operation(
		'workspaces.byName',
		'GET',
		'/api/v2/organizations/{organization}/workspaces/{name}',
		z.strictObject({ organization: identifier, name: identifier }),
		z.object({ data: workspaceSchema }),
		'Look up a workspace by organization and workspace names.',
	),
};
export const terraformEndpoints = {
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
	},
	projects: {
		create: operations['projects.create'].endpoint,
		update: operations['projects.update'].endpoint,
		delete: operations['projects.delete'].endpoint,
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
	},
	workspaces: {
		create: operations['workspaces.create'].endpoint,
		update: operations['workspaces.update'].endpoint,
		safeDelete: operations['workspaces.safeDelete'].endpoint,
		list: operations['workspaces.list'].endpoint,
		get: operations['workspaces.get'].endpoint,
		byName: operations['workspaces.byName'].endpoint,
	},
	runs: {
		list: operations['runs.list'].endpoint,
		byOrganization: operations['runs.byOrganization'].endpoint,
		get: operations['runs.get'].endpoint,
	},
	plans: { get: operations['plans.get'].endpoint },
	applies: { get: operations['applies.get'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const terraformEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const terraformEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const terraformEndpointInputSchemas = project('input');
export const terraformEndpointOutputSchemas = project('output');
