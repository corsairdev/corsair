import type { z } from 'zod';
import {
	quickenrichInputSchemas,
	quickenrichOutputSchemas,
} from './openapi-schema';
import type {
	QuickenrichOperationInputs,
	QuickenrichOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`employees.getBulkVerification.create`, `invoices.list`).

export type QuickenrichEndpointInputs = QuickenrichOperationInputs;
export type QuickenrichEndpointOutputs = QuickenrichOperationOutputs;

export type {
	QuickenrichJsonValue,
	QuickenrichOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const QuickenrichEndpointInputSchemas =
	quickenrichInputSchemas as unknown as Readonly<
		Record<keyof QuickenrichEndpointInputs, z.ZodType>
	>;

export const QuickenrichEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	quickenrichOutputSchemas as unknown as Readonly<
		Record<keyof QuickenrichEndpointOutputs, z.ZodType>
	>;
