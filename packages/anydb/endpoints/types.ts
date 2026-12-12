import type { z } from 'zod';
import { anydbInputSchemas, anydbOutputSchemas } from './openapi-schema';
import type {
	AnyDBOperationInputs,
	AnyDBOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`shares.remove.create`, `invoices.list`).

export type AnyDBEndpointInputs = AnyDBOperationInputs;
export type AnyDBEndpointOutputs = AnyDBOperationOutputs;

export type {
	AnyDBJsonValue,
	AnyDBOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AnyDBEndpointInputSchemas =
	anydbInputSchemas as unknown as Readonly<
		Record<keyof AnyDBEndpointInputs, z.ZodType>
	>;

export const AnyDBEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	anydbOutputSchemas as unknown as Readonly<
		Record<keyof AnyDBEndpointOutputs, z.ZodType>
	>;
