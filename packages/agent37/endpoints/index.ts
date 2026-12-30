import type { CorsairEndpoint, RequiredPluginEndpointMeta } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { Agent37Context } from '../index';
import { execSandbox } from './exec';
import { readFile, writeFile } from './files';
import { operationKey, operations } from './operations';
import { publishPort } from './ports';
import {
	createSandbox,
	deleteSandbox,
	forkSandbox,
	getSandbox,
	listSandboxes,
	restartSandbox,
	sleepSandbox,
	startSandbox,
	stopSandbox,
} from './sandboxes';
import type { Agent37Operation } from './shared';
import { parseAnswer } from './shared';
import { createTemplate } from './templates';
import {
	Agent37EndpointInputSchemas,
	Agent37EndpointOutputSchemas,
} from './types';

function endpoint<I extends z.ZodType, O extends z.ZodType>(
	operation: Agent37Operation<I, O>,
): CorsairEndpoint<Agent37Context, z.input<I>, z.output<O>> {
	const key = operationKey(operation);
	return async (ctx, input) => {
		const parsed = operation.input.parse(input ?? {});
		if (!ctx.key?.trim()) throw new AuthMissingError('agent37', 'api_key');
		const output = parseAnswer(
			operation.output,
			await operation.run(ctx.key, parsed),
		);
		// Only the operation is logged: an input can hold a command, env values
		// or a file.
		await logEventFromContext(
			ctx,
			`agent37.${key}`,
			{ operation: key },
			'completed',
		);
		return output;
	};
}

export const agent37EndpointsNested = {
	sandboxes: {
		list: endpoint(listSandboxes),
		get: endpoint(getSandbox),
		create: endpoint(createSandbox),
		start: endpoint(startSandbox),
		stop: endpoint(stopSandbox),
		sleep: endpoint(sleepSandbox),
		restart: endpoint(restartSandbox),
		fork: endpoint(forkSandbox),
		delete: endpoint(deleteSandbox),
		exec: endpoint(execSandbox),
	},
	files: {
		write: endpoint(writeFile),
		read: endpoint(readFile),
	},
	templates: { create: endpoint(createTemplate) },
	ports: { publish: endpoint(publishPort) },
} as const;

// Object.fromEntries widens the keys; endpoints.test.ts checks that they match
// the tree above.
export const agent37EndpointMeta = Object.fromEntries(
	operations.map((operation) => [
		operationKey(operation),
		{
			riskLevel: operation.riskLevel,
			irreversible: operation.irreversible,
			description: operation.description,
		},
	]),
) as RequiredPluginEndpointMeta<typeof agent37EndpointsNested>;

export const agent37EndpointSchemas = Object.fromEntries(
	operations.map(operationKey).map((key) => [
		key,
		{
			input: Agent37EndpointInputSchemas[key],
			output: Agent37EndpointOutputSchemas[key],
		},
	]),
);
