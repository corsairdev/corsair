import type { z } from 'zod';
import { zohofsmInputSchemas, zohofsmOutputSchemas } from './openapi-schema';
import type {
	ZohoFSMOperationInputs,
	ZohoFSMOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoFSMEndpointInputs = ZohoFSMOperationInputs;
export type ZohoFSMEndpointOutputs = ZohoFSMOperationOutputs;

export type {
	ZohoFSMJsonValue,
	ZohoFSMOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoFSMEndpointInputSchemas =
	zohofsmInputSchemas as unknown as Readonly<
		Record<keyof ZohoFSMEndpointInputs, z.ZodType>
	>;

export const ZohoFSMEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohofsmOutputSchemas as unknown as Readonly<
		Record<keyof ZohoFSMEndpointOutputs, z.ZodType>
	>;
