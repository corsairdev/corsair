import type { z } from 'zod';
import { deeplInputSchemas, deeplOutputSchemas } from './openapi-schema';
import type {
	DeepLOperationInputs,
	DeepLOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type DeepLEndpointInputs = DeepLOperationInputs;
export type DeepLEndpointOutputs = DeepLOperationOutputs;

export type {
	DeepLJsonValue,
	DeepLOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DeepLEndpointInputSchemas =
	deeplInputSchemas as unknown as Readonly<
		Record<keyof DeepLEndpointInputs, z.ZodType>
	>;

export const DeepLEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	deeplOutputSchemas as unknown as Readonly<
		Record<keyof DeepLEndpointOutputs, z.ZodType>
	>;
