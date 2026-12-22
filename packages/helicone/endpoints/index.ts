import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HeliconeContext } from '../index';
import { routes } from './routes';
import {
	heliconeEndpointInputSchemas as inputs,
	heliconeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HeliconeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Helicone ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Helicone ' +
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
	requests: {
		count: operation('requests.count'),
		setFeedback: operation('requests.setFeedback'),
		setProperty: operation('requests.setProperty'),
		setScore: operation('requests.setScore'),
		query: operation('requests.query'),
		queryAnalytics: operation('requests.queryAnalytics'),
		get: operation('requests.get'),
		getInputs: operation('requests.getInputs'),
		getByIds: operation('requests.getByIds'),
	},
	users: {
		getOverview: operation('users.getOverview'),
		getMetrics: operation('users.getMetrics'),
		list: operation('users.list'),
	},
	sessions: {
		count: operation('sessions.count'),
		getNames: operation('sessions.getNames'),
		getMetrics: operation('sessions.getMetrics'),
		list: operation('sessions.list'),
		setFeedback: operation('sessions.setFeedback'),
		getTag: operation('sessions.getTag'),
		setTag: operation('sessions.setTag'),
	},
	metrics: {
		getTotalRequests: operation('metrics.getTotalRequests'),
		getTotalCost: operation('metrics.getTotalCost'),
		getAverageLatency: operation('metrics.getAverageLatency'),
		getAverageTimeToFirstToken: operation('metrics.getAverageTimeToFirstToken'),
		getAverageTokensPerRequest: operation('metrics.getAverageTokensPerRequest'),
		getTotalThreats: operation('metrics.getTotalThreats'),
		getActiveUsers: operation('metrics.getActiveUsers'),
		getRequestOverTime: operation('metrics.getRequestOverTime'),
		getCostOverTime: operation('metrics.getCostOverTime'),
		getTokensOverTime: operation('metrics.getTokensOverTime'),
		getLatencyOverTime: operation('metrics.getLatencyOverTime'),
		getTimeToFirstToken: operation('metrics.getTimeToFirstToken'),
		getUsersOverTime: operation('metrics.getUsersOverTime'),
		getThreatsOverTime: operation('metrics.getThreatsOverTime'),
		getErrorOverTime: operation('metrics.getErrorOverTime'),
		getRequestStatusOverTime: operation('metrics.getRequestStatusOverTime'),
		getRequestCount: operation('metrics.getRequestCount'),
		getModels: operation('metrics.getModels'),
		getCountry: operation('metrics.getCountry'),
		getQuantiles: operation('metrics.getQuantiles'),
	},
	evaluator: {
		create: operation('evaluator.create'),
		get: operation('evaluator.get'),
		update: operation('evaluator.update'),
		delete: operation('evaluator.delete'),
		search: operation('evaluator.search'),
		getOnlineEvaluators: operation('evaluator.getOnlineEvaluators'),
		createOnlineEvaluator: operation('evaluator.createOnlineEvaluator'),
		deleteOnlineEvaluator: operation('evaluator.deleteOnlineEvaluator'),
		testLlmEvaluator: operation('evaluator.testLlmEvaluator'),
		testLastMileEvaluator: operation('evaluator.testLastMileEvaluator'),
		getStats: operation('evaluator.getStats'),
	},
	webhooks: {
		create: operation('webhooks.create'),
		list: operation('webhooks.list'),
		delete: operation('webhooks.delete'),
		test: operation('webhooks.test'),
	},
	trace: {
		logCustom: operation('trace.logCustom'),
		logTyped: operation('trace.logTyped'),
		log: operation('trace.log'),
		logPython: operation('trace.logPython'),
	},
	property: {
		getHistory: operation('property.getHistory'),
		list: operation('property.list'),
		hideProperty: operation('property.hideProperty'),
		listHidden: operation('property.listHidden'),
		restoreProperty: operation('property.restoreProperty'),
		searchProperties: operation('property.searchProperties'),
		getTopCosts: operation('property.getTopCosts'),
		getTopRequests: operation('property.getTopRequests'),
	},
	promptVersions: {
		getPrompt: operation('promptVersions.getPrompt'),
		rename: operation('promptVersions.rename'),
		updateTags: operation('promptVersions.updateTags'),
		deletePrompt: operation('promptVersions.deletePrompt'),
		deleteVersion: operation('promptVersions.deleteVersion'),
		getInputs: operation('promptVersions.getInputs'),
		getTags: operation('promptVersions.getTags'),
		getEnvironments: operation('promptVersions.getEnvironments'),
		createPrompt: operation('promptVersions.createPrompt'),
		updatePrompt: operation('promptVersions.updatePrompt'),
		setVersionEnvironment: operation('promptVersions.setVersionEnvironment'),
		removeEnvironmentFromVersion: operation(
			'promptVersions.removeEnvironmentFromVersion',
		),
		getCount: operation('promptVersions.getCount'),
		list: operation('promptVersions.list'),
		getVersions: operation('promptVersions.getVersions'),
		getTotalVersions: operation('promptVersions.getTotalVersions'),
		getBody: operation('promptVersions.getBody'),
		getVersion: operation('promptVersions.getVersion'),
		getEnvironmentVersion: operation('promptVersions.getEnvironmentVersion'),
		getProductionVersion: operation('promptVersions.getProductionVersion'),
	},
	prompt: {
		hasPrompts: operation('prompt.hasPrompts'),
		list: operation('prompt.list'),
		get: operation('prompt.get'),
		delete: operation('prompt.delete'),
		create: operation('prompt.create'),
		updateUserDefinedId: operation('prompt.updateUserDefinedId'),
		editPromptVersionLabel: operation('prompt.editPromptVersionLabel'),
		editPromptVersionTemplate: operation('prompt.editPromptVersionTemplate'),
		createSubversion: operation('prompt.createSubversion'),
		promotePromptVersionToProduction: operation(
			'prompt.promotePromptVersionToProduction',
		),
		getInputs: operation('prompt.getInputs'),
		getVersions: operation('prompt.getVersions'),
		getVersion: operation('prompt.getVersion'),
		deleteVersion: operation('prompt.deleteVersion'),
		compile: operation('prompt.compile'),
		getTemplates: operation('prompt.getTemplates'),
	},
	models: {
		list: operation('models.list'),
		getMultimodalModels: operation('models.getMultimodalModels'),
	},
	datasets: {
		add: operation('datasets.add'),
		mutateDataset: operation('datasets.mutateDataset'),
		queryRows: operation('datasets.queryRows'),
		countDatasetRows: operation('datasets.countDatasetRows'),
		query: operation('datasets.query'),
		updateRequest: operation('datasets.updateRequest'),
		delete: operation('datasets.delete'),
	},
	evals: {
		query: operation('evals.query'),
		getScores: operation('evals.getScores'),
		add: operation('evals.add'),
		queryScoreDistributions: operation('evals.queryScoreDistributions'),
	},
	dashboard: { getScoresOverTime: operation('dashboard.getScoresOverTime') },
	customer: {
		getUsage: operation('customer.getUsage'),
		list: operation('customer.list'),
	},
	credits: {
		getBalance: operation('credits.getBalance'),
		listTokenUsagePayments: operation('credits.listTokenUsagePayments'),
		getTotalSpend: operation('credits.getTotalSpend'),
		getSpendBreakdown: operation('credits.getSpendBreakdown'),
		listInvoices: operation('credits.listInvoices'),
		getDiscounts: operation('credits.getDiscounts'),
	},
	analytics: {
		schema: operation('analytics.schema'),
		listSaved: operation('analytics.listSaved'),
		getSaved: operation('analytics.getSaved'),
		query: operation('analytics.query'),
		download: operation('analytics.download'),
	},
};
