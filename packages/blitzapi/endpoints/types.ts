import type { z } from 'zod';
import { blitzapiInputSchemas, blitzapiOutputSchemas } from './openapi-schema';
import type {
	BlitzApiOperationInputs,
	BlitzApiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getKeyInfo`, `account.getKeyInfo`).

export type BlitzApiEndpointInputs = BlitzApiOperationInputs;
export type BlitzApiEndpointOutputs = BlitzApiOperationOutputs;

export type {
	BlitzApiJsonValue,
	BlitzApiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BlitzApiEndpointInputSchemas =
	blitzapiInputSchemas as unknown as Readonly<
		Record<keyof BlitzApiEndpointInputs, z.ZodType>
	>;

export const BlitzApiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	blitzapiOutputSchemas as unknown as Readonly<
		Record<keyof BlitzApiEndpointOutputs, z.ZodType>
	>;
