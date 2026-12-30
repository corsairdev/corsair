import type { z } from 'zod';
import { jamfInputSchemas, jamfOutputSchemas } from './openapi-schema';
import type {
	JamfOperationInputs,
	JamfOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (for example, `buildings.list`).

export type JamfEndpointInputs = JamfOperationInputs;
export type JamfEndpointOutputs = JamfOperationOutputs;

export type {
	JamfJsonValue,
	JamfOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JamfEndpointInputSchemas = jamfInputSchemas as unknown as Readonly<
	Record<keyof JamfEndpointInputs, z.ZodType>
>;

export const JamfEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jamfOutputSchemas as unknown as Readonly<
		Record<keyof JamfEndpointOutputs, z.ZodType>
	>;
