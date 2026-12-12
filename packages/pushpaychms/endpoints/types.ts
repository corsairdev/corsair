import type { z } from 'zod';
import {
	pushpaychmsInputSchemas,
	pushpaychmsOutputSchemas,
} from './openapi-schema';
import type {
	PushpayChmsOperationInputs,
	PushpayChmsOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their PushpayChms operation name.

export type PushpayChmsEndpointInputs = PushpayChmsOperationInputs;
export type PushpayChmsEndpointOutputs = PushpayChmsOperationOutputs;

export type {
	PushpayChmsJsonValue,
	PushpayChmsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PushpayChmsEndpointInputSchemas =
	pushpaychmsInputSchemas as unknown as Readonly<
		Record<keyof PushpayChmsEndpointInputs, z.ZodType>
	>;

export const PushpayChmsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pushpaychmsOutputSchemas as unknown as Readonly<
		Record<keyof PushpayChmsEndpointOutputs, z.ZodType>
	>;
