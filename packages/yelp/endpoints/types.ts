import type { z } from 'zod';
import { yelpInputSchemas, yelpOutputSchemas } from './openapi-schema';
import type {
	YelpOperationInputs,
	YelpOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type YelpEndpointInputs = YelpOperationInputs;
export type YelpEndpointOutputs = YelpOperationOutputs;

export type {
	YelpJsonValue,
	YelpOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const YelpEndpointInputSchemas = yelpInputSchemas as unknown as Readonly<
	Record<keyof YelpEndpointInputs, z.ZodType>
>;

export const YelpEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	yelpOutputSchemas as unknown as Readonly<
		Record<keyof YelpEndpointOutputs, z.ZodType>
	>;
