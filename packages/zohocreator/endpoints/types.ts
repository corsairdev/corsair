import type { z } from 'zod';
import {
	zohocreatorInputSchemas,
	zohocreatorOutputSchemas,
} from './openapi-schema';
import type {
	ZohoCreatorOperationInputs,
	ZohoCreatorOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoCreatorEndpointInputs = ZohoCreatorOperationInputs;
export type ZohoCreatorEndpointOutputs = ZohoCreatorOperationOutputs;

export type {
	ZohoCreatorJsonValue,
	ZohoCreatorOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoCreatorEndpointInputSchemas =
	zohocreatorInputSchemas as unknown as Readonly<
		Record<keyof ZohoCreatorEndpointInputs, z.ZodType>
	>;

export const ZohoCreatorEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohocreatorOutputSchemas as unknown as Readonly<
		Record<keyof ZohoCreatorEndpointOutputs, z.ZodType>
	>;
