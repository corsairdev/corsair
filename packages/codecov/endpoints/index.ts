import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { CodecovContext } from '../index';
import { routes } from './routes';
import {
	codecovEndpointInputSchemas as inputs,
	codecovEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Record keys can contain caller data. Only expose names declared by
// the schema, treating the remaining path as unknown.
function inputPath(schema: z.ZodType, path: PropertyKey[]) {
	let current: unknown = schema;
	return (
		path
			.map((part) => {
				while (
					current instanceof z.ZodOptional ||
					current instanceof z.ZodNullable
				)
					current = current.unwrap();
				if (current instanceof z.ZodArray && typeof part === 'number') {
					current = current.element;
					return String(part);
				}
				if (
					current instanceof z.ZodObject &&
					typeof part === 'string' &&
					Object.hasOwn(current.shape, part)
				) {
					current = current.shape[part];
					return part;
				}
				current = undefined;
				return 'field';
			})
			.join('.') || 'request'
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CodecovContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Codecov ' +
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
	owners: { list: operation('owners.list'), get: operation('owners.get') },
	repositories: {
		list: operation('repositories.list'),
		get: operation('repositories.get'),
	},
	branches: {
		list: operation('branches.list'),
		get: operation('branches.get'),
	},
	commits: {
		list: operation('commits.list'),
		get: operation('commits.get'),
		uploadsList: operation('commits.uploadsList'),
	},
	compare: {
		get: operation('compare.get'),
		componentsGet: operation('compare.componentsGet'),
		fileGet: operation('compare.fileGet'),
		flagsGet: operation('compare.flagsGet'),
		impactedFilesGet: operation('compare.impactedFilesGet'),
		segmentsGet: operation('compare.segmentsGet'),
	},
	components: { list: operation('components.list') },
	coverage: { list: operation('coverage.list') },
	file: {
		reportGet: operation('file.reportGet'),
		downloadReport: operation('file.downloadReport'),
	},
	flags: {
		list: operation('flags.list'),
		coverageList: operation('flags.coverageList'),
	},
	pulls: { list: operation('pulls.list'), get: operation('pulls.get') },
	report: {
		get: operation('report.get'),
		treeGet: operation('report.treeGet'),
	},
	test: {
		analyticsList: operation('test.analyticsList'),
		resultsList: operation('test.resultsList'),
		resultsGet: operation('test.resultsGet'),
	},
	totals: { get: operation('totals.get') },
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		setActivation: operation('users.setActivation'),
	},
};
