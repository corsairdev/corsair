import type { z } from 'zod';
import { emarsysInputSchemas, emarsysOutputSchemas } from './openapi-schema';
import type {
	EmarsysOperationInputs,
	EmarsysOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.getAdministrator.create`, `invoices.list`).

export type EmarsysEndpointInputs = EmarsysOperationInputs;
export type EmarsysEndpointOutputs = EmarsysOperationOutputs;

export type {
	EmarsysJsonValue,
	EmarsysOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EmarsysEndpointInputSchemas =
	emarsysInputSchemas as unknown as Readonly<
		Record<keyof EmarsysEndpointInputs, z.ZodType>
	>;

export const EmarsysEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	emarsysOutputSchemas as unknown as Readonly<
		Record<keyof EmarsysEndpointOutputs, z.ZodType>
	>;
