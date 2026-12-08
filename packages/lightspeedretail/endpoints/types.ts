import type { z } from 'zod';
import {
	lightspeedretailInputSchemas,
	lightspeedretailOutputSchemas,
} from './openapi-schema';
import type {
	LightspeedRetailOperationInputs,
	LightspeedRetailOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type LightspeedRetailEndpointInputs = LightspeedRetailOperationInputs;
export type LightspeedRetailEndpointOutputs = LightspeedRetailOperationOutputs;

export type {
	LightspeedRetailJsonValue,
	LightspeedRetailOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LightspeedRetailEndpointInputSchemas =
	lightspeedretailInputSchemas as unknown as Readonly<
		Record<keyof LightspeedRetailEndpointInputs, z.ZodType>
	>;

export const LightspeedRetailEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	lightspeedretailOutputSchemas as unknown as Readonly<
		Record<keyof LightspeedRetailEndpointOutputs, z.ZodType>
	>;
