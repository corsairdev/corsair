import type { z } from 'zod';
import {
	sendsparkInputSchemas,
	sendsparkOutputSchemas,
} from './openapi-schema';
import type {
	SendsparkOperationInputs,
	SendsparkOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`campaigns.create.create`, `invoices.list`).

export type SendsparkEndpointInputs = SendsparkOperationInputs;
export type SendsparkEndpointOutputs = SendsparkOperationOutputs;

export type {
	SendsparkJsonValue,
	SendsparkOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SendsparkEndpointInputSchemas =
	sendsparkInputSchemas as unknown as Readonly<
		Record<keyof SendsparkEndpointInputs, z.ZodType>
	>;

export const SendsparkEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sendsparkOutputSchemas as unknown as Readonly<
		Record<keyof SendsparkEndpointOutputs, z.ZodType>
	>;
