import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SonarQubeContext } from '../index';
import { routes } from './routes';
import {
	sonarqubeEndpointInputSchemas as inputs,
	sonarqubeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SonarQubeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid SonarQube ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty SonarQube ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	favorites: { search: operation('favorites.search') },
	ce: {
		activity: operation('ce.activity'),
		activityStatus: operation('ce.activityStatus'),
		component: operation('ce.component'),
		task: operation('ce.task'),
	},
	components: {
		search: operation('components.search'),
		show: operation('components.show'),
		tree: operation('components.tree'),
	},
	duplications: { show: operation('duplications.show') },
	issues: {
		addComment: operation('issues.addComment'),
		assign: operation('issues.assign'),
		authors: operation('issues.authors'),
		changelog: operation('issues.changelog'),
		deleteComment: operation('issues.deleteComment'),
		doTransition: operation('issues.doTransition'),
		editComment: operation('issues.editComment'),
		search: operation('issues.search'),
		setTags: operation('issues.setTags'),
		tags: operation('issues.tags'),
	},
	languages: { list: operation('languages.list') },
	measures: {
		component: operation('measures.component'),
		componentTree: operation('measures.componentTree'),
		searchHistory: operation('measures.searchHistory'),
	},
	metrics: {
		search: operation('metrics.search'),
		types: operation('metrics.types'),
	},
	projectAnalyses: { search: operation('projectAnalyses.search') },
	projectBranches: { list: operation('projectBranches.list') },
	projectPullRequests: { list: operation('projectPullRequests.list') },
	projectTags: { search: operation('projectTags.search') },
	projects: { search: operation('projects.search') },
	qualityprofiles: {
		changelog: operation('qualityprofiles.changelog'),
		inheritance: operation('qualityprofiles.inheritance'),
		projects: operation('qualityprofiles.projects'),
		search: operation('qualityprofiles.search'),
	},
	rules: {
		repositories: operation('rules.repositories'),
		search: operation('rules.search'),
		show: operation('rules.show'),
		tags: operation('rules.tags'),
	},
};
