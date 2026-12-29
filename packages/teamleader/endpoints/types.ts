import type { z } from 'zod';
import {
	teamleaderInputSchemas,
	teamleaderOutputSchemas,
} from './openapi-schema';
import type {
	TeamleaderOperationInputs,
	TeamleaderOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.getProjectsVersion.create`, `invoices.list`).

export type TeamleaderEndpointInputs = TeamleaderOperationInputs;
export type TeamleaderEndpointOutputs = TeamleaderOperationOutputs;

export type {
	TeamleaderJsonValue,
	TeamleaderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TeamleaderEndpointInputSchemas =
	teamleaderInputSchemas as unknown as Readonly<
		Record<keyof TeamleaderEndpointInputs, z.ZodType>
	>;

export const TeamleaderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	teamleaderOutputSchemas as unknown as Readonly<
		Record<keyof TeamleaderEndpointOutputs, z.ZodType>
	>;
