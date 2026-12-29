import type { z } from 'zod';
import { paycorInputSchemas, paycorOutputSchemas } from './openapi-schema';
import type {
	PaycorOperationInputs,
	PaycorOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Paycor operation name.

export type PaycorEndpointInputs = PaycorOperationInputs;
export type PaycorEndpointOutputs = PaycorOperationOutputs;

export type {
	PaycorJsonValue,
	PaycorOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PaycorEndpointInputSchemas =
	paycorInputSchemas as unknown as Readonly<
		Record<keyof PaycorEndpointInputs, z.ZodType>
	>;

export const PaycorEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	paycorOutputSchemas as unknown as Readonly<
		Record<keyof PaycorEndpointOutputs, z.ZodType>
	>;
