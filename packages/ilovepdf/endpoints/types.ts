import type { z } from 'zod';
import { ilovepdfInputSchemas, ilovepdfOutputSchemas } from './openapi-schema';
import type {
	IlovepdfOperationInputs,
	IlovepdfOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`files.delete.create`, `invoices.list`).

export type IlovepdfEndpointInputs = IlovepdfOperationInputs;
export type IlovepdfEndpointOutputs = IlovepdfOperationOutputs;

export type {
	IlovepdfJsonValue,
	IlovepdfOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IlovepdfEndpointInputSchemas =
	ilovepdfInputSchemas as unknown as Readonly<
		Record<keyof IlovepdfEndpointInputs, z.ZodType>
	>;

export const IlovepdfEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ilovepdfOutputSchemas as unknown as Readonly<
		Record<keyof IlovepdfEndpointOutputs, z.ZodType>
	>;
