import type { z } from 'zod';
import { dattormmInputSchemas, dattormmOutputSchemas } from './openapi-schema';
import type {
	DattoRmmOperationInputs,
	DattoRmmOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type DattoRmmEndpointInputs = DattoRmmOperationInputs;
export type DattoRmmEndpointOutputs = DattoRmmOperationOutputs;

export type {
	DattoRmmJsonValue,
	DattoRmmOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DattoRmmEndpointInputSchemas =
	dattormmInputSchemas as unknown as Readonly<
		Record<keyof DattoRmmEndpointInputs, z.ZodType>
	>;

export const DattoRmmEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dattormmOutputSchemas as unknown as Readonly<
		Record<keyof DattoRmmEndpointOutputs, z.ZodType>
	>;
