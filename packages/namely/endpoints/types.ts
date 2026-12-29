import type { z } from 'zod';
import { namelyInputSchemas, namelyOutputSchemas } from './openapi-schema';
import type {
	NamelyOperationInputs,
	NamelyOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Namely operation name.

export type NamelyEndpointInputs = NamelyOperationInputs;
export type NamelyEndpointOutputs = NamelyOperationOutputs;

export type {
	NamelyJsonValue,
	NamelyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const NamelyEndpointInputSchemas =
	namelyInputSchemas as unknown as Readonly<
		Record<keyof NamelyEndpointInputs, z.ZodType>
	>;

export const NamelyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	namelyOutputSchemas as unknown as Readonly<
		Record<keyof NamelyEndpointOutputs, z.ZodType>
	>;
