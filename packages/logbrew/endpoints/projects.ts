import type { LogBrewEndpoints } from '..';
import { call } from './call';
import {
	LogBrewEndpointInputSchemas as Inputs,
	LogBrewEndpointOutputSchemas as Outputs,
} from './types';

export const list: LogBrewEndpoints['projectsList'] = async (ctx, input) => {
	const result = await call(
		ctx,
		{
			event: 'projects.list',
			input: Inputs.projectsList,
			output: Outputs.projectsList,
		},
		input,
		() => ({ path: '/api/projects' }),
		(_, projects) => ({ count: projects.length }),
	);

	if (ctx.database && ctx.db.projects) {
		try {
			for (const project of result) {
				await ctx.db.projects.upsertByEntityId(project.id, {
					id: project.id,
					name: project.name,
					language: project.language,
					setup_status: project.setup_status,
					last_release: project.last_release,
					last_environment: project.last_environment,
					last_seen_at: project.last_seen_at,
					created_at: project.created_at,
				});
			}
		} catch (error) {
			console.warn('Failed to save LogBrew projects to the database:', error);
		}
	}

	return result;
};
