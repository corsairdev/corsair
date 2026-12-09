import type { z } from 'zod';
import { kreaInputSchemas, kreaOutputSchemas } from './openapi-schema';
import type {
	KreaOperationInputs,
	KreaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agent.getSession.create`, `invoices.list`).

export type KreaEndpointInputs = KreaOperationInputs;
export type KreaEndpointOutputs = KreaOperationOutputs;

export type {
	KreaJsonValue,
	KreaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const KreaEndpointInputSchemas = kreaInputSchemas as unknown as Readonly<
	Record<keyof KreaEndpointInputs, z.ZodType>
>;

export const KreaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	kreaOutputSchemas as unknown as Readonly<
		Record<keyof KreaEndpointOutputs, z.ZodType>
	>;
