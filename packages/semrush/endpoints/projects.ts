import { makeSemrushRequest } from '../client';
import type { SemrushEndpoints } from '../index';
import { projectSegment, runEndpoint } from './helpers';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './types';

export const list: SemrushEndpoints['projectsList'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'semrush.projects.list',
		SemrushEndpointInputSchemas.projectsList,
		SemrushEndpointOutputSchemas.projectsList,
		rawInput,
		(parsed) =>
			makeSemrushRequest('/projects', ctx.key, {
				method: 'GET',
				query: parsed,
			}),
	);

export const get: SemrushEndpoints['projectsGet'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'semrush.projects.get',
		SemrushEndpointInputSchemas.projectsGet,
		SemrushEndpointOutputSchemas.projectsGet,
		rawInput,
		(parsed) =>
			makeSemrushRequest(
				`/projects/${projectSegment(parsed.project_id)}`,
				ctx.key,
				{ method: 'GET' },
			),
	);

export const create: SemrushEndpoints['projectsCreate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'semrush.projects.create',
		SemrushEndpointInputSchemas.projectsCreate,
		SemrushEndpointOutputSchemas.projectsCreate,
		rawInput,
		(parsed) =>
			makeSemrushRequest('/projects', ctx.key, {
				method: 'POST',
				body: {
					domain: parsed.domain,
					project_name: parsed.project_name,
				},
			}),
	);

export const update: SemrushEndpoints['projectsUpdate'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'semrush.projects.update',
		SemrushEndpointInputSchemas.projectsUpdate,
		SemrushEndpointOutputSchemas.projectsUpdate,
		rawInput,
		(parsed) => {
			const body: { project_name?: string } = {};
			if (parsed.project_name !== undefined) {
				body.project_name = parsed.project_name;
			}
			return makeSemrushRequest(
				`/projects/${projectSegment(parsed.project_id)}`,
				ctx.key,
				{
					method: 'PATCH',
					body,
				},
			);
		},
	);

export const remove: SemrushEndpoints['projectsDelete'] = (ctx, rawInput) =>
	runEndpoint(
		ctx,
		'semrush.projects.delete',
		SemrushEndpointInputSchemas.projectsDelete,
		SemrushEndpointOutputSchemas.projectsDelete,
		rawInput,
		(parsed) =>
			makeSemrushRequest(
				`/projects/${projectSegment(parsed.project_id)}`,
				ctx.key,
				{ method: 'DELETE' },
			),
	);
