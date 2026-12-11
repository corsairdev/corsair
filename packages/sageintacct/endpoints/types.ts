import type { z } from 'zod';
import {
	sageintacctInputSchemas,
	sageintacctOutputSchemas,
} from './openapi-schema';
import type {
	SageIntacctOperationInputs,
	SageIntacctOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`group.action`).

export type SageIntacctEndpointInputs = SageIntacctOperationInputs;
export type SageIntacctEndpointOutputs = SageIntacctOperationOutputs;

export type {
	SageIntacctJsonValue,
	SageIntacctOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SageIntacctEndpointInputSchemas =
	sageintacctInputSchemas as unknown as Readonly<
		Record<keyof SageIntacctEndpointInputs, z.ZodType>
	>;

export const SageIntacctEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sageintacctOutputSchemas as unknown as Readonly<
		Record<keyof SageIntacctEndpointOutputs, z.ZodType>
	>;
