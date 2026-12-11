import type { z } from 'zod';
import {
	microsoftadvertisingInputSchemas,
	microsoftadvertisingOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftAdvertisingOperationInputs,
	MicrosoftAdvertisingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`sharedEntities.list`).

export type MicrosoftAdvertisingEndpointInputs =
	MicrosoftAdvertisingOperationInputs;
export type MicrosoftAdvertisingEndpointOutputs =
	MicrosoftAdvertisingOperationOutputs;

export type {
	MicrosoftAdvertisingJsonValue,
	MicrosoftAdvertisingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftAdvertisingEndpointInputSchemas =
	microsoftadvertisingInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftAdvertisingEndpointInputs, z.ZodType>
	>;

export const MicrosoftAdvertisingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftadvertisingOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftAdvertisingEndpointOutputs, z.ZodType>
	>;
