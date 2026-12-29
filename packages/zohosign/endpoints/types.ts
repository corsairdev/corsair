import type { z } from 'zod';
import { zohosignInputSchemas, zohosignOutputSchemas } from './openapi-schema';
import type {
	ZohoSignOperationInputs,
	ZohoSignOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoSignEndpointInputs = ZohoSignOperationInputs;
export type ZohoSignEndpointOutputs = ZohoSignOperationOutputs;

export type {
	ZohoSignJsonValue,
	ZohoSignOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoSignEndpointInputSchemas =
	zohosignInputSchemas as unknown as Readonly<
		Record<keyof ZohoSignEndpointInputs, z.ZodType>
	>;

export const ZohoSignEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohosignOutputSchemas as unknown as Readonly<
		Record<keyof ZohoSignEndpointOutputs, z.ZodType>
	>;
