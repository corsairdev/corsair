import type { z } from 'zod';
import {
	zohomeetingInputSchemas,
	zohomeetingOutputSchemas,
} from './openapi-schema';
import type {
	ZohoMeetingOperationInputs,
	ZohoMeetingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoMeetingEndpointInputs = ZohoMeetingOperationInputs;
export type ZohoMeetingEndpointOutputs = ZohoMeetingOperationOutputs;

export type {
	ZohoMeetingJsonValue,
	ZohoMeetingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoMeetingEndpointInputSchemas =
	zohomeetingInputSchemas as unknown as Readonly<
		Record<keyof ZohoMeetingEndpointInputs, z.ZodType>
	>;

export const ZohoMeetingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohomeetingOutputSchemas as unknown as Readonly<
		Record<keyof ZohoMeetingEndpointOutputs, z.ZodType>
	>;
