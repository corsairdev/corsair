import type { z } from 'zod';
import { kickInputSchemas, kickOutputSchemas } from './openapi-schema';
import type {
	KickOperationInputs,
	KickOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type KickEndpointInputs = KickOperationInputs;
export type KickEndpointOutputs = KickOperationOutputs;

export type {
	KickJsonValue,
	KickOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const KickEndpointInputSchemas = kickInputSchemas as unknown as Readonly<
	Record<keyof KickEndpointInputs, z.ZodType>
>;

export const KickEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	kickOutputSchemas as unknown as Readonly<
		Record<keyof KickEndpointOutputs, z.ZodType>
	>;
