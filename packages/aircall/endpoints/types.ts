import type { z } from 'zod';
import { aircallInputSchemas, aircallOutputSchemas } from './openapi-schema';
import type {
	AircallOperationInputs,
	AircallOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AircallEndpointInputs = AircallOperationInputs;
export type AircallEndpointOutputs = AircallOperationOutputs;

export type {
	AircallJsonValue,
	AircallOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AircallEndpointInputSchemas =
	aircallInputSchemas as unknown as Readonly<
		Record<keyof AircallEndpointInputs, z.ZodType>
	>;

export const AircallEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	aircallOutputSchemas as unknown as Readonly<
		Record<keyof AircallEndpointOutputs, z.ZodType>
	>;
