import type { ConvexContext } from '..';
import type { Deployment, Project } from './types';

type Sync = (
	ctx: ConvexContext,
	input: Record<string, unknown>,
	reply: unknown,
) => Promise<void>;

const saveDeployments = async (ctx: ConvexContext, items: Deployment[]) => {
	for (const item of items)
		await ctx.db.deployments?.upsertByEntityId(item.name, { ...item });
};

const saveOne: Sync = (ctx, _input, reply) =>
	saveDeployments(ctx, [reply as Deployment]);

const saveList: Sync = (ctx, _input, reply) =>
	saveDeployments(ctx, (reply as { items: Deployment[] }).items);

/** What to change in the local copies after a call. createEndpoint ignores a failure here. */
export const syncAfter: Record<string, Sync> = {
	'projects.update': async (ctx, _input, reply) => {
		const project = reply as Project;
		await ctx.db.projects?.upsertByEntityId(String(project.id), { ...project });
	},
	'deployments.getForProject': saveOne,
	'deployments.getForProjectSlug': saveOne,
	'deployments.listForTeam': saveList,
	'deployments.listLocal': saveList,
	// The copy names the old project. The next read saves the new one.
	'deployments.transfer': async (ctx, input) => {
		await ctx.db.deployments?.deleteByEntityId(String(input.deployment_name));
	},
	// Convex takes the key's name or its value here; only the name is in the copy.
	'deployKeys.delete': async (ctx, input) => {
		for (const row of (await ctx.db.deployKeys?.list()) ?? [])
			if (
				row.data.deploymentName === input.deployment_name &&
				row.data.name === input.id
			)
				await ctx.db.deployKeys?.deleteByEntityId(row.entity_id);
	},
};
