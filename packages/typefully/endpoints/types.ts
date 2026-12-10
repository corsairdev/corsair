import type { z } from 'zod';
import {
	typefullyInputSchemas,
	typefullyOutputSchemas,
} from './openapi-schema';
import type {
	TypefullyOperationInputs,
	TypefullyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`drafts.create`, `drafts.list`).

export type TypefullyEndpointInputs = TypefullyOperationInputs;
export type TypefullyEndpointOutputs = TypefullyOperationOutputs;

export type {
	TypefullyJsonValue,
	TypefullyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TypefullyEndpointInputSchemas =
	typefullyInputSchemas as unknown as Readonly<
		Record<keyof TypefullyEndpointInputs, z.ZodType>
	>;

export const TypefullyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	typefullyOutputSchemas as unknown as Readonly<
		Record<keyof TypefullyEndpointOutputs, z.ZodType>
	>;
