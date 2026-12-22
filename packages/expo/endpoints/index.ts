import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ExpoContext } from '../index';
import { routes } from './routes';
import {
	expoEndpointInputSchemas as inputs,
	expoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ExpoContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path =
				issue?.path
					.map((part, index) =>
						typeof part === 'number'
							? String(part)
							: index > 0
								? 'field'
								: /^[a-zA-Z0-9_.-]{1,80}$/.test(String(part))
									? String(part)
									: 'field',
					)
					.join('.') || 'request';
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Expo ' +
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
	account: { current: operation('account.current') },
	projects: {
		get: operation('projects.get'),
		list: operation('projects.list'),
	},
	builds: {
		get: operation('builds.get'),
		list: operation('builds.list'),
		cancel: operation('builds.cancel'),
	},
	push: { send: operation('push.send'), receipts: operation('push.receipts') },
	workflows: {
		dispatch: operation('workflows.dispatch'),
		get: operation('workflows.get'),
		listRuns: operation('workflows.listRuns'),
		cancel: operation('workflows.cancel'),
	},
	simulators: {
		create: operation('simulators.create'),
		get: operation('simulators.get'),
		list: operation('simulators.list'),
		stop: operation('simulators.stop'),
	},
	channels: { list: operation('channels.list') },
	submissions: { list: operation('submissions.list') },
};
