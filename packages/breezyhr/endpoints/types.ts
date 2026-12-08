import type { z } from 'zod';
import { breezyhrInputSchemas, breezyhrOutputSchemas } from './openapi-schema';
import type {
	BreezyHROperationInputs,
	BreezyHROperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type BreezyHREndpointInputs = BreezyHROperationInputs;
export type BreezyHREndpointOutputs = BreezyHROperationOutputs;

export type {
	BreezyHRJsonValue,
	BreezyHROperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BreezyHREndpointInputSchemas =
	breezyhrInputSchemas as unknown as Readonly<
		Record<keyof BreezyHREndpointInputs, z.ZodType>
	>;

export const BreezyHREndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	breezyhrOutputSchemas as unknown as Readonly<
		Record<keyof BreezyHREndpointOutputs, z.ZodType>
	>;
