import type { z } from 'zod';
import { callFlooTool } from '../client';
import type { FlooContext } from '../index';
import * as schemas from './types';

export async function orgs_list(
	ctx: FlooContext,
	args: z.input<typeof schemas.orgs_listInput>,
): Promise<z.output<typeof schemas.orgs_listOutput>> {
	schemas.orgs_listInput.parse(args);
	const raw = await callFlooTool(ctx.key, 'list_orgs', {});
	return schemas.orgs_listOutput.parse(raw);
}

export async function apps_list(
	ctx: FlooContext,
	args: z.input<typeof schemas.apps_listInput>,
): Promise<z.output<typeof schemas.apps_listOutput>> {
	const input = schemas.apps_listInput.parse(args);
	const raw = await callFlooTool(ctx.key, 'list_apps', {
		...(input.orgId ? { org_id: input.orgId } : {}),
	});
	return schemas.apps_listOutput.parse(raw);
}

export async function apps_create(
	ctx: FlooContext,
	args: z.input<typeof schemas.apps_createInput>,
): Promise<z.output<typeof schemas.apps_createOutput>> {
	const input = schemas.apps_createInput.parse(args);
	// Floo's tools take the request fields inside `body` (live tools/list, 12-11).
	const raw = await callFlooTool(ctx.key, 'create_app', {
		...(input.orgId ? { org_id: input.orgId } : {}),
		body: {
			name: input.name,
			...(input.accessMode ? { access_mode: input.accessMode } : {}),
			...(input.source ? { source: input.source } : {}),
		},
	});
	return schemas.apps_createOutput.parse(raw);
}

export async function deploys_plan(
	ctx: FlooContext,
	args: z.input<typeof schemas.deploys_planInput>,
): Promise<z.output<typeof schemas.deploys_planOutput>> {
	const input = schemas.deploys_planInput.parse(args);
	const raw = await callFlooTool(ctx.key, 'plan_deploy', {
		...(input.orgId ? { org_id: input.orgId } : {}),
		body: {
			app: input.app,
			...(input.source ? { source: input.source } : {}),
			...(input.branch ? { branch: input.branch } : {}),
			...(input.head ? { head: input.head } : {}),
			...(input.remotes ? { remotes: input.remotes } : {}),
		},
	});
	return schemas.deploys_planOutput.parse(raw);
}

export async function deploys_list(
	ctx: FlooContext,
	args: z.input<typeof schemas.deploys_listInput>,
): Promise<z.output<typeof schemas.deploys_listOutput>> {
	const input = schemas.deploys_listInput.parse(args);
	const raw = await callFlooTool(ctx.key, 'list_deploys', {
		app_id: input.appId,
	});
	return schemas.deploys_listOutput.parse(raw);
}

export async function logs_get(
	ctx: FlooContext,
	args: z.input<typeof schemas.logs_getInput>,
): Promise<z.output<typeof schemas.logs_getOutput>> {
	const input = schemas.logs_getInput.parse(args);
	const raw = await callFlooTool(ctx.key, 'get_logs', { app_id: input.appId });
	return schemas.logs_getOutput.parse(raw);
}

export async function envs_set(
	ctx: FlooContext,
	args: z.input<typeof schemas.envs_setInput>,
): Promise<z.output<typeof schemas.envs_setOutput>> {
	const input = schemas.envs_setInput.parse(args);
	const raw = await callFlooTool(
		ctx.key,
		'set_env_var',
		{
			...(input.orgId ? { org_id: input.orgId } : {}),
			app_id: input.appId,
			...(input.env ? { env: input.env } : {}),
			body: {
				key: input.key,
				value: input.value,
				...(input.isSecret !== undefined ? { is_secret: input.isSecret } : {}),
			},
		},
		{ sensitive: true },
	);
	return schemas.envs_setOutput.parse(raw);
}
