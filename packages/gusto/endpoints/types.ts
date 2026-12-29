import type { z } from 'zod';
import { gustoInputSchemas, gustoOutputSchemas } from './openapi-schema';
import type {
	GustoOperationInputs,
	GustoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`admins.list`, `benefits.get`).

export type GustoEndpointInputs = GustoOperationInputs;
export type GustoEndpointOutputs = GustoOperationOutputs;

export type {
	GustoJsonValue,
	GustoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GustoEndpointInputSchemas =
	gustoInputSchemas as unknown as Readonly<
		Record<keyof GustoEndpointInputs, z.ZodType>
	>;

export const GustoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	gustoOutputSchemas as unknown as Readonly<
		Record<keyof GustoEndpointOutputs, z.ZodType>
	>;
