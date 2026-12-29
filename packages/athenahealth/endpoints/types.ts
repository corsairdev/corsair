import type { z } from 'zod';
import {
	athenahealthInputSchemas,
	athenahealthOutputSchemas,
} from './openapi-schema';
import type {
	AthenahealthOperationInputs,
	AthenahealthOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Athenahealth operation name.

export type AthenahealthEndpointInputs = AthenahealthOperationInputs;
export type AthenahealthEndpointOutputs = AthenahealthOperationOutputs;

export type {
	AthenahealthJsonValue,
	AthenahealthOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AthenahealthEndpointInputSchemas =
	athenahealthInputSchemas as unknown as Readonly<
		Record<keyof AthenahealthEndpointInputs, z.ZodType>
	>;

export const AthenahealthEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	athenahealthOutputSchemas as unknown as Readonly<
		Record<keyof AthenahealthEndpointOutputs, z.ZodType>
	>;
