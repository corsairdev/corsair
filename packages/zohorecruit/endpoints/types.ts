import type { z } from 'zod';
import {
	zohorecruitInputSchemas,
	zohorecruitOutputSchemas,
} from './openapi-schema';
import type {
	ZohoRecruitOperationInputs,
	ZohoRecruitOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoRecruitEndpointInputs = ZohoRecruitOperationInputs;
export type ZohoRecruitEndpointOutputs = ZohoRecruitOperationOutputs;

export type {
	ZohoRecruitJsonValue,
	ZohoRecruitOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoRecruitEndpointInputSchemas =
	zohorecruitInputSchemas as unknown as Readonly<
		Record<keyof ZohoRecruitEndpointInputs, z.ZodType>
	>;

export const ZohoRecruitEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohorecruitOutputSchemas as unknown as Readonly<
		Record<keyof ZohoRecruitEndpointOutputs, z.ZodType>
	>;
