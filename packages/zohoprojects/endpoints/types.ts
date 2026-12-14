import type { z } from 'zod';
import {
	zohoprojectsInputSchemas,
	zohoprojectsOutputSchemas,
} from './openapi-schema';
import type {
	ZohoProjectsOperationInputs,
	ZohoProjectsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoProjectsEndpointInputs = ZohoProjectsOperationInputs;
export type ZohoProjectsEndpointOutputs = ZohoProjectsOperationOutputs;

export type {
	ZohoProjectsJsonValue,
	ZohoProjectsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoProjectsEndpointInputSchemas =
	zohoprojectsInputSchemas as unknown as Readonly<
		Record<keyof ZohoProjectsEndpointInputs, z.ZodType>
	>;

export const ZohoProjectsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohoprojectsOutputSchemas as unknown as Readonly<
		Record<keyof ZohoProjectsEndpointOutputs, z.ZodType>
	>;
