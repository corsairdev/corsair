import { z } from 'zod';

const id = z
	.string()
	.min(1)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/\"']/.test(s), 'Invalid id');

// Every Floo MCP tool returns content the plugin does not control the shape
// of beyond the tool name, so outputs keep the parsed result as unknown and
// let callers narrow it; inputs are fully validated.
const toolOutput = z.object({ tool: z.string(), result: z.unknown() });

export const orgs_listInput = z.object({});
export const orgs_listOutput = toolOutput;

export const apps_listInput = z.object({ orgId: id.optional() });
export const apps_listOutput = toolOutput;

// Floo app names: 2-40 chars, lowercase letters, digits and dashes (create_app).
const appName = z
	.string()
	.min(2)
	.max(40)
	.regex(/^[a-z][a-z0-9-]*[a-z0-9]$/, 'Lowercase letters, digits and dashes');

export const apps_createInput = z.object({
	orgId: id.optional(),
	name: appName,
	accessMode: z.enum(['public', 'accounts']).optional(),
	source: z
		.object({
			kind: z.enum(['github', 'floo']),
			repo: z
				.string()
				.regex(/^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/, 'owner/repo')
				.optional(),
			branch: z.string().min(1).max(255).optional(),
			template: z.enum(['starter', 'storefront']).optional(),
		})
		.optional(),
});
export const apps_createOutput = toolOutput;

export const deploys_planInput = z.object({
	orgId: id.optional(),
	/** The app name from floo.app.toml (plan_deploy plans by name, not id). */
	app: appName,
	source: z.enum(['github', 'floo']).optional(),
	branch: z.string().max(255).optional(),
	head: z
		.string()
		.regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/, 'Full git commit SHA')
		.optional(),
	remotes: z.record(z.string(), z.string()).optional(),
});
export const deploys_planOutput = toolOutput;

export const deploys_listInput = z.object({ appId: id });
export const deploys_listOutput = toolOutput;

export const logs_getInput = z.object({ appId: id });
export const logs_getOutput = toolOutput;

export const envs_setInput = z.object({
	orgId: id.optional(),
	appId: id,
	/** Environment to set it in (Floo's default: dev). */
	env: z.enum(['dev', 'prod']).optional(),
	key: z
		.string()
		.max(255)
		.regex(/^[A-Za-z_][A-Za-z0-9_]*$/, 'Letters, digits and underscores'),
	value: z.string().max(10000),
	isSecret: z.boolean().optional(),
});
export const envs_setOutput = toolOutput;

export const FlooEndpointInputSchemas = {
	orgs_list: orgs_listInput,
	apps_list: apps_listInput,
	apps_create: apps_createInput,
	deploys_plan: deploys_planInput,
	deploys_list: deploys_listInput,
	logs_get: logs_getInput,
	envs_set: envs_setInput,
} as const;

export const FlooEndpointOutputSchemas = {
	orgs_list: orgs_listOutput,
	apps_list: apps_listOutput,
	apps_create: apps_createOutput,
	deploys_plan: deploys_planOutput,
	deploys_list: deploys_listOutput,
	logs_get: logs_getOutput,
	envs_set: envs_setOutput,
} as const;
