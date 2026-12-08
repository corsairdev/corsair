import type { z } from 'zod';
import { grainInputSchemas, grainOutputSchemas } from './openapi-schema';
import type {
	GrainOperationInputs,
	GrainOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type GrainEndpointInputs = GrainOperationInputs;
export type GrainEndpointOutputs = GrainOperationOutputs;

export type {
	GrainJsonValue,
	GrainOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GrainEndpointInputSchemas =
	grainInputSchemas as unknown as Readonly<
		Record<keyof GrainEndpointInputs, z.ZodType>
	>;

export const GrainEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	grainOutputSchemas as unknown as Readonly<
		Record<keyof GrainEndpointOutputs, z.ZodType>
	>;
