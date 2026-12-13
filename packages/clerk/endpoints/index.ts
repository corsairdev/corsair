import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { ClerkContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		ClerkContext,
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
				`Invalid Clerk ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Clerk ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const page = {
	limit: z.int().min(1).max(500).optional(),
	offset: z.int().nonnegative().optional(),
	query: z.string().trim().min(1).optional(),
};
const counts = {
	include_members_count: z.boolean().optional(),
	include_missing_member_with_elevated_permissions: z.boolean().optional(),
};
const timestamps = { created_at: z.int(), updated_at: z.int() };
const organization = z.object({
	id: identifier,
	name: z.string(),
	slug: z.string(),
	members_count: z.int().nullish(),
	pending_invitations_count: z.int().nullish(),
	max_allowed_memberships: z.int().nullish(),
	missing_member_with_elevated_permissions: z.boolean().nullish(),
	role_set_key: z.string().nullish(),
	...timestamps,
});
const membership = z.object({
	id: identifier,
	role: z.string(),
	role_name: z.string().nullish(),
	permissions: z.array(z.string()),
	public_user_data: z.object({ user_id: identifier }).nullish(),
	...timestamps,
});
const common = {
	id: identifier,
	name: z.string(),
	key: z.string(),
	description: z.string().nullish(),
	...timestamps,
};
const permission = z.object({ ...common, type: z.string() });
const role = z.object({
	...common,
	is_creator_eligible: z.boolean().nullish(),
	permissions: z.array(permission),
});
const roleItem = z.object({
	...common,
	members_count: z.int().nullish(),
	has_members: z.boolean().nullish(),
});
const roleSet = z.object({
	...common,
	type: z.string(),
	roles: z.array(roleItem),
	default_role: roleItem.nullish(),
	creator_role: roleItem.nullish(),
});

const operations = {
	'organizations.list': operation(
		'organizations.list',
		'GET',
		'/v1/organizations',
		z.strictObject({
			...page,
			...counts,
			order_by: z
				.enum([
					'name',
					'+name',
					'-name',
					'created_at',
					'+created_at',
					'-created_at',
					'members_count',
					'+members_count',
					'-members_count',
				])
				.optional(),
		}),
		z.object({
			data: z.array(organization),
			total_count: z.int().nonnegative(),
		}),
		'List organizations and optionally include member counts.',
	),
	'organizations.get': operation(
		'organizations.get',
		'GET',
		'/v1/organizations/{organization_id}',
		z.strictObject({ organization_id: identifier, ...counts }),
		organization,
		'Read organization limits and its assigned role set.',
	),
	'memberships.list': operation(
		'memberships.list',
		'GET',
		'/v1/organizations/{organization_id}/memberships',
		z.strictObject({
			...page,
			organization_id: identifier,
			created_at_before: z.int().optional(),
			created_at_after: z.int().optional(),
			last_active_at_before: z.int().optional(),
			last_active_at_after: z.int().optional(),
		}),
		z.object({ data: z.array(membership), total_count: z.int().nonnegative() }),
		'Inspect user IDs, roles and permissions within an organization. Date filters use Unix milliseconds.',
	),
	'roles.list': operation(
		'roles.list',
		'GET',
		'/v1/organization_roles',
		z.strictObject({ ...page }),
		z.object({ data: z.array(role), total_count: z.int().nonnegative() }),
		'Search the instance for organization roles.',
	),
	'roles.get': operation(
		'roles.get',
		'GET',
		'/v1/organization_roles/{organization_role_id}',
		z.strictObject({ organization_role_id: identifier }),
		role,
		'Read a single organization role by ID.',
	),
	'permissions.list': operation(
		'permissions.list',
		'GET',
		'/v1/organization_permissions',
		z.strictObject({ ...page }),
		z.object({ data: z.array(permission), total_count: z.int().nonnegative() }),
		'Search the instance for organization permissions.',
	),
	'permissions.get': operation(
		'permissions.get',
		'GET',
		'/v1/organization_permissions/{permission_id}',
		z.strictObject({ permission_id: identifier }),
		permission,
		'Read a single organization permission by ID.',
	),
	'roleSets.list': operation(
		'roleSets.list',
		'GET',
		'/v1/role_sets',
		z.strictObject({ ...page }),
		z.object({ data: z.array(roleSet), total_count: z.int().nonnegative() }),
		'Search the instance for organization role sets.',
	),
	'roleSets.get': operation(
		'roleSets.get',
		'GET',
		'/v1/role_sets/{role_set_key_or_id}',
		z.strictObject({
			role_set_key_or_id: z.string().regex(/^[A-Za-z0-9_:-]+$/),
		}),
		roleSet,
		'Read a single organization role set by ID or key.',
	),
};
export const clerkEndpoints = {
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
	},
	memberships: { list: operations['memberships.list'].endpoint },
	roles: {
		list: operations['roles.list'].endpoint,
		get: operations['roles.get'].endpoint,
	},
	permissions: {
		list: operations['permissions.list'].endpoint,
		get: operations['permissions.get'].endpoint,
	},
	roleSets: {
		list: operations['roleSets.list'].endpoint,
		get: operations['roleSets.get'].endpoint,
	},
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
export const clerkEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const clerkEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const clerkEndpointInputSchemas = project('input');
export const clerkEndpointOutputSchemas = project('output');
