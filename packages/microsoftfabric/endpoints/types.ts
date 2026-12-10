import type { z } from 'zod';
import {
	microsoftfabricInputSchemas,
	microsoftfabricOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftFabricOperationInputs,
	MicrosoftFabricOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`group.action`).

export type MicrosoftFabricEndpointInputs = MicrosoftFabricOperationInputs;
export type MicrosoftFabricEndpointOutputs = MicrosoftFabricOperationOutputs;

export type {
	MicrosoftFabricJsonValue,
	MicrosoftFabricOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftFabricEndpointInputSchemas =
	microsoftfabricInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftFabricEndpointInputs, z.ZodType>
	>;

export const MicrosoftFabricEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftfabricOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftFabricEndpointOutputs, z.ZodType>
	>;
