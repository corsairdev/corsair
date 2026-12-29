import type { z } from 'zod';
import { walmartInputSchemas, walmartOutputSchemas } from './openapi-schema';
import type {
	WalmartOperationInputs,
	WalmartOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`feeds.downloadFitmentErrors.create`, `invoices.list`).

export type WalmartEndpointInputs = WalmartOperationInputs;
export type WalmartEndpointOutputs = WalmartOperationOutputs;

export type {
	WalmartJsonValue,
	WalmartOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WalmartEndpointInputSchemas =
	walmartInputSchemas as unknown as Readonly<
		Record<keyof WalmartEndpointInputs, z.ZodType>
	>;

export const WalmartEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	walmartOutputSchemas as unknown as Readonly<
		Record<keyof WalmartEndpointOutputs, z.ZodType>
	>;
