import type { z } from 'zod';
import { zohocliqInputSchemas, zohocliqOutputSchemas } from './openapi-schema';
import type {
	ZohoCliqOperationInputs,
	ZohoCliqOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoCliqEndpointInputs = ZohoCliqOperationInputs;
export type ZohoCliqEndpointOutputs = ZohoCliqOperationOutputs;

export type {
	ZohoCliqJsonValue,
	ZohoCliqOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoCliqEndpointInputSchemas =
	zohocliqInputSchemas as unknown as Readonly<
		Record<keyof ZohoCliqEndpointInputs, z.ZodType>
	>;

export const ZohoCliqEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohocliqOutputSchemas as unknown as Readonly<
		Record<keyof ZohoCliqEndpointOutputs, z.ZodType>
	>;
