import type { z } from 'zod';
import { payfitInputSchemas, payfitOutputSchemas } from './openapi-schema';
import type {
	PayfitOperationInputs,
	PayfitOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Payfit operation name.

export type PayfitEndpointInputs = PayfitOperationInputs;
export type PayfitEndpointOutputs = PayfitOperationOutputs;

export type {
	PayfitJsonValue,
	PayfitOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PayfitEndpointInputSchemas =
	payfitInputSchemas as unknown as Readonly<
		Record<keyof PayfitEndpointInputs, z.ZodType>
	>;

export const PayfitEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	payfitOutputSchemas as unknown as Readonly<
		Record<keyof PayfitEndpointOutputs, z.ZodType>
	>;
