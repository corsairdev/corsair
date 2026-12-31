import type { z } from 'zod';
import { operationKey, operations } from './operations';

type Operations = (typeof operations)[number];

type KeyOf<O> = O extends {
	group: infer G extends string;
	name: infer N extends string;
}
	? `${G}.${N}`
	: never;

export type Agent37EndpointInputs = {
	[O in Operations as KeyOf<O>]: z.input<O['input']>;
};

export type Agent37EndpointOutputs = {
	[O in Operations as KeyOf<O>]: z.output<O['output']>;
};

/** Input schema per operation, keyed "group.name". */
export const Agent37EndpointInputSchemas = Object.fromEntries(
	operations.map((operation) => [operationKey(operation), operation.input]),
) as Record<string, z.ZodType>;

/** Output schema per operation, keyed "group.name". */
export const Agent37EndpointOutputSchemas = Object.fromEntries(
	operations.map((operation) => [operationKey(operation), operation.output]),
) as Record<string, z.ZodType>;
