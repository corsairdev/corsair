import type { z } from 'zod';
import {
	amazonsellingpartnerInputSchemas,
	amazonsellingpartnerOutputSchemas,
} from './openapi-schema';
import type {
	AmazonSellingPartnerOperationInputs,
	AmazonSellingPartnerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`actionItems.dismissActionItem`, `actionItems.getActionItem`).

export type AmazonSellingPartnerEndpointInputs =
	AmazonSellingPartnerOperationInputs;
export type AmazonSellingPartnerEndpointOutputs =
	AmazonSellingPartnerOperationOutputs;

export type {
	AmazonSellingPartnerJsonValue,
	AmazonSellingPartnerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AmazonSellingPartnerEndpointInputSchemas =
	amazonsellingpartnerInputSchemas as unknown as Readonly<
		Record<keyof AmazonSellingPartnerEndpointInputs, z.ZodType>
	>;

export const AmazonSellingPartnerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	amazonsellingpartnerOutputSchemas as unknown as Readonly<
		Record<keyof AmazonSellingPartnerEndpointOutputs, z.ZodType>
	>;
