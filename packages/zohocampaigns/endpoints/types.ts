import type { z } from 'zod';
import {
	zohocampaignsInputSchemas,
	zohocampaignsOutputSchemas,
} from './openapi-schema';
import type {
	ZohoCampaignsOperationInputs,
	ZohoCampaignsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoCampaignsEndpointInputs = ZohoCampaignsOperationInputs;
export type ZohoCampaignsEndpointOutputs = ZohoCampaignsOperationOutputs;

export type {
	ZohoCampaignsJsonValue,
	ZohoCampaignsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoCampaignsEndpointInputSchemas =
	zohocampaignsInputSchemas as unknown as Readonly<
		Record<keyof ZohoCampaignsEndpointInputs, z.ZodType>
	>;

export const ZohoCampaignsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohocampaignsOutputSchemas as unknown as Readonly<
		Record<keyof ZohoCampaignsEndpointOutputs, z.ZodType>
	>;
