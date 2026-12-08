import type { z } from 'zod';
import { avomaInputSchemas, avomaOutputSchemas } from './openapi-schema';
import type {
	AvomaOperationInputs,
	AvomaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AvomaEndpointInputs = AvomaOperationInputs;
export type AvomaEndpointOutputs = AvomaOperationOutputs;

export type {
	AvomaJsonValue,
	AvomaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AvomaEndpointInputSchemas =
	avomaInputSchemas as unknown as Readonly<
		Record<keyof AvomaEndpointInputs, z.ZodType>
	>;

export const AvomaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	avomaOutputSchemas as unknown as Readonly<
		Record<keyof AvomaEndpointOutputs, z.ZodType>
	>;
