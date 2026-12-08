import type { z } from 'zod';
import {
	assemblyaiInputSchemas,
	assemblyaiOutputSchemas,
} from './openapi-schema';
import type {
	AssemblyAIOperationInputs,
	AssemblyAIOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AssemblyAIEndpointInputs = AssemblyAIOperationInputs;
export type AssemblyAIEndpointOutputs = AssemblyAIOperationOutputs;

export type {
	AssemblyAIJsonValue,
	AssemblyAIOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AssemblyAIEndpointInputSchemas =
	assemblyaiInputSchemas as unknown as Readonly<
		Record<keyof AssemblyAIEndpointInputs, z.ZodType>
	>;

export const AssemblyAIEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	assemblyaiOutputSchemas as unknown as Readonly<
		Record<keyof AssemblyAIEndpointOutputs, z.ZodType>
	>;
