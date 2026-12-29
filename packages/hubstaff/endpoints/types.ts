import type { z } from 'zod';
import { hubstaffInputSchemas, hubstaffOutputSchemas } from './openapi-schema';
import type {
	HubstaffOperationInputs,
	HubstaffOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Hubstaff operation name.

export type HubstaffEndpointInputs = HubstaffOperationInputs;
export type HubstaffEndpointOutputs = HubstaffOperationOutputs;

export type {
	HubstaffJsonValue,
	HubstaffOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HubstaffEndpointInputSchemas =
	hubstaffInputSchemas as unknown as Readonly<
		Record<keyof HubstaffEndpointInputs, z.ZodType>
	>;

export const HubstaffEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	hubstaffOutputSchemas as unknown as Readonly<
		Record<keyof HubstaffEndpointOutputs, z.ZodType>
	>;
