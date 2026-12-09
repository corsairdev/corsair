import { z } from 'zod';

const id = z
	.string()
	.min(1)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\"']/.test(s),
		'Invalid id',
	);

// Every Floo MCP tool returns content the plugin does not control the shape
// of beyond the tool name, so outputs keep the parsed result as unknown and
// let callers narrow it; inputs are fully validated.
const toolOutput = z.object({ tool: z.string(), result: z.unknown() });

export const orgs_listInput = z.object({});
export const orgs_listOutput = toolOutput;

export const apps_listInput = z.object({ orgId: id.optional() });
export const apps_listOutput = toolOutput;

export const apps_createInput = z.object({
	orgId: id.optional(),
	name: z.string().min(1),
});
export const apps_createOutput = toolOutput;

export const deploys_planInput = z.object({ appId: id });
export const deploys_planOutput = toolOutput;

export const deploys_listInput = z.object({ appId: id });
export const deploys_listOutput = toolOutput;

export const logs_getInput = z.object({ appId: id });
export const logs_getOutput = toolOutput;

export const envs_setInput = z.object({
	appId: id,
	key: z.string().min(1),
	value: z.string(),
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
