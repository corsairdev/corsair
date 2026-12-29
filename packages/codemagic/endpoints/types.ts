import type { z } from 'zod';
import {
	codemagicInputSchemas,
	codemagicOutputSchemas,
} from './openapi-schema';
import type {
	CodemagicOperationInputs,
	CodemagicOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`variableGroups.createForApp`, `variableGroups.listForApp`).

export type CodemagicEndpointInputs = CodemagicOperationInputs;
export type CodemagicEndpointOutputs = CodemagicOperationOutputs;

export type {
	CodemagicJsonValue,
	CodemagicOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CodemagicEndpointInputSchemas =
	codemagicInputSchemas as unknown as Readonly<
		Record<keyof CodemagicEndpointInputs, z.ZodType>
	>;

export const CodemagicEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	codemagicOutputSchemas as unknown as Readonly<
		Record<keyof CodemagicEndpointOutputs, z.ZodType>
	>;
