import type { z } from 'zod';
import { boxdOperations } from './operations';
import { operationKey } from './shared';

type Operations = (typeof boxdOperations)[number];

type KeyOf<O> = O extends {
	group: infer G extends string;
	name: infer N extends string;
}
	? `${G}.${N}`
	: never;

/** Input schema per operation, keyed "group.name". */
export const BoxdEndpointInputSchemas = Object.fromEntries(
	boxdOperations.map((operation) => [operationKey(operation), operation.input]),
) as Record<string, z.ZodType>;

/** Output schema per operation, keyed "group.name". */
export const BoxdEndpointOutputSchemas = Object.fromEntries(
	boxdOperations.map((operation) => [
		operationKey(operation),
		operation.output,
	]),
) as Record<string, z.ZodType>;

export type BoxdOperationKey = KeyOf<Operations>;

export type BoxdEndpointInputs = {
	[O in Operations as KeyOf<O>]: z.input<O['input']>;
};

export type BoxdEndpointOutputs = {
	[O in Operations as KeyOf<O>]: z.output<O['output']>;
};

export type BoxdEndpointInput<K extends BoxdOperationKey> =
	BoxdEndpointInputs[K];
export type BoxdEndpointOutput<K extends BoxdOperationKey> =
	BoxdEndpointOutputs[K];
