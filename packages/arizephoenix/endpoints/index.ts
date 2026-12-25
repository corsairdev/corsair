import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ArizephoenixContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	arizephoenixEndpointInputSchemas as inputs,
	arizephoenixEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ArizephoenixContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Arize Phoenix ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Arize Phoenix ${id} answered in a shape this operation does not know, at ${place}.`
					: `Arize Phoenix accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	annotationConfigs: {
		list: operation('annotationConfigs.list'),
		create: operation('annotationConfigs.create'),
		get: operation('annotationConfigs.get'),
		update: operation('annotationConfigs.update'),
		delete: operation('annotationConfigs.delete'),
		listOfProject: operation('annotationConfigs.listOfProject'),
		addToProject: operation('annotationConfigs.addToProject'),
		removeFromProject: operation('annotationConfigs.removeFromProject'),
	},
	annotations: {
		listOfSpans: operation('annotations.listOfSpans'),
		deleteOfSpans: operation('annotations.deleteOfSpans'),
		listOfTraces: operation('annotations.listOfTraces'),
		deleteOfTraces: operation('annotations.deleteOfTraces'),
		listOfSessions: operation('annotations.listOfSessions'),
		deleteOfSessions: operation('annotations.deleteOfSessions'),
		addToTraces: operation('annotations.addToTraces'),
		addToSpans: operation('annotations.addToSpans'),
		addToSessions: operation('annotations.addToSessions'),
		addToDocuments: operation('annotations.addToDocuments'),
	},
	datasetLabels: {
		list: operation('datasetLabels.list'),
		create: operation('datasetLabels.create'),
		update: operation('datasetLabels.update'),
		delete: operation('datasetLabels.delete'),
		listOfDataset: operation('datasetLabels.listOfDataset'),
		addToDataset: operation('datasetLabels.addToDataset'),
		removeFromDataset: operation('datasetLabels.removeFromDataset'),
	},
	datasets: {
		list: operation('datasets.list'),
		get: operation('datasets.get'),
		delete: operation('datasets.delete'),
		listVersions: operation('datasets.listVersions'),
		create: operation('datasets.create'),
		addExamples: operation('datasets.addExamples'),
		listExamples: operation('datasets.listExamples'),
		deleteExamples: operation('datasets.deleteExamples'),
		exportCsv: operation('datasets.exportCsv'),
		exportJsonl: operation('datasets.exportJsonl'),
		exportFineTuning: operation('datasets.exportFineTuning'),
	},
	datasetSplits: {
		list: operation('datasetSplits.list'),
		create: operation('datasetSplits.create'),
		update: operation('datasetSplits.update'),
		delete: operation('datasetSplits.delete'),
	},
	evaluators: {
		list: operation('evaluators.list'),
		createLlm: operation('evaluators.createLlm'),
		get: operation('evaluators.get'),
		updateLlm: operation('evaluators.updateLlm'),
		delete: operation('evaluators.delete'),
		listVersions: operation('evaluators.listVersions'),
	},
	projectEvaluators: {
		list: operation('projectEvaluators.list'),
		create: operation('projectEvaluators.create'),
		get: operation('projectEvaluators.get'),
		update: operation('projectEvaluators.update'),
		delete: operation('projectEvaluators.delete'),
	},
	datasetEvaluators: {
		list: operation('datasetEvaluators.list'),
		create: operation('datasetEvaluators.create'),
		get: operation('datasetEvaluators.get'),
		update: operation('datasetEvaluators.update'),
		delete: operation('datasetEvaluators.delete'),
	},
	experiments: {
		list: operation('experiments.list'),
		create: operation('experiments.create'),
		get: operation('experiments.get'),
		update: operation('experiments.update'),
		delete: operation('experiments.delete'),
		getResults: operation('experiments.getResults'),
		exportCsv: operation('experiments.exportCsv'),
		listTags: operation('experiments.listTags'),
		setTag: operation('experiments.setTag'),
		removeTag: operation('experiments.removeTag'),
	},
	experimentRuns: {
		listMissing: operation('experimentRuns.listMissing'),
		list: operation('experimentRuns.list'),
		create: operation('experimentRuns.create'),
		listUnjudged: operation('experimentRuns.listUnjudged'),
		evaluate: operation('experimentRuns.evaluate'),
	},
	traces: {
		list: operation('traces.list'),
		deleteRange: operation('traces.deleteRange'),
		transfer: operation('traces.transfer'),
		delete: operation('traces.delete'),
	},
	notes: {
		addToTrace: operation('notes.addToTrace'),
		addToSpan: operation('notes.addToSpan'),
		addToSession: operation('notes.addToSession'),
	},
	spans: {
		list: operation('spans.list'),
		get: operation('spans.get'),
		delete: operation('spans.delete'),
	},
	prompts: {
		list: operation('prompts.list'),
		create: operation('prompts.create'),
		listVersions: operation('prompts.listVersions'),
		createVersion: operation('prompts.createVersion'),
		getVersion: operation('prompts.getVersion'),
		getByTag: operation('prompts.getByTag'),
		getLatest: operation('prompts.getLatest'),
		listTags: operation('prompts.listTags'),
		setTag: operation('prompts.setTag'),
		removeTag: operation('prompts.removeTag'),
		clone: operation('prompts.clone'),
		update: operation('prompts.update'),
		delete: operation('prompts.delete'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
	},
	modelProviders: {
		list: operation('modelProviders.list'),
		listCustom: operation('modelProviders.listCustom'),
	},
	sessions: {
		get: operation('sessions.get'),
		delete: operation('sessions.delete'),
		deleteMany: operation('sessions.deleteMany'),
		list: operation('sessions.list'),
	},
	account: { get: operation('account.get') },
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		delete: operation('users.delete'),
	},
};
