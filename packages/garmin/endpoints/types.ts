import type { z } from 'zod';
import { garminInputSchemas, garminResultSchemas } from './openapi-schema';
import type {
	GarminOperationInputs,
	GarminOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type GarminEndpointInputs = GarminOperationInputs;
export type GarminEndpointOutputs = GarminOperationOutputs;

export type {
	GarminJsonValue,
	GarminOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GarminEndpointInputSchemas =
	garminInputSchemas as unknown as Readonly<
		Record<keyof GarminEndpointInputs, z.ZodType>
	>;

/** What each operation resolves with: the documented answer, no data, or (for a write) a landed write. */
export const GarminEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	garminResultSchemas as unknown as Readonly<
		Record<keyof GarminEndpointOutputs, z.ZodType>
	>;
