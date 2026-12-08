import type { z } from 'zod';
import {
	leadmagicInputSchemas,
	leadmagicOutputSchemas,
} from './openapi-schema';
import type {
	LeadmagicOperationInputs,
	LeadmagicOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type LeadmagicEndpointInputs = LeadmagicOperationInputs;
export type LeadmagicEndpointOutputs = LeadmagicOperationOutputs;

export type {
	LeadmagicJsonValue,
	LeadmagicOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LeadmagicEndpointInputSchemas =
	leadmagicInputSchemas as unknown as Readonly<
		Record<keyof LeadmagicEndpointInputs, z.ZodType>
	>;

export const LeadmagicEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	leadmagicOutputSchemas as unknown as Readonly<
		Record<keyof LeadmagicEndpointOutputs, z.ZodType>
	>;
