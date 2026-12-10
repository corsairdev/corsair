import type { z } from 'zod';
import {
	btcpayInputSchemas,
	btcpayOutputSchemas,
} from './openapi-schema';
import type {
	BtcpayOperationInputs,
	BtcpayOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type BtcpayEndpointInputs = BtcpayOperationInputs;
export type BtcpayEndpointOutputs = BtcpayOperationOutputs;

export type {
	BtcpayJsonValue,
	BtcpayOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BtcpayEndpointInputSchemas =
	btcpayInputSchemas as unknown as Readonly<
		Record<keyof BtcpayEndpointInputs, z.ZodType>
	>;

export const BtcpayEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	btcpayOutputSchemas as unknown as Readonly<
		Record<keyof BtcpayEndpointOutputs, z.ZodType>
	>;
