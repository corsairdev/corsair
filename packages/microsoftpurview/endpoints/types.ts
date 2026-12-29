import type { z } from 'zod';
import {
	microsoftpurviewInputSchemas,
	microsoftpurviewOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftPurviewOperationInputs,
	MicrosoftPurviewOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`auditQueries.get.create`, `invoices.list`).

export type MicrosoftPurviewEndpointInputs = MicrosoftPurviewOperationInputs;
export type MicrosoftPurviewEndpointOutputs = MicrosoftPurviewOperationOutputs;

export type {
	MicrosoftPurviewJsonValue,
	MicrosoftPurviewOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftPurviewEndpointInputSchemas =
	microsoftpurviewInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftPurviewEndpointInputs, z.ZodType>
	>;

export const MicrosoftPurviewEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftpurviewOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftPurviewEndpointOutputs, z.ZodType>
	>;
