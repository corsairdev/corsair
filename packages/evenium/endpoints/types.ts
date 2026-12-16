import type { z } from 'zod';
import { eveniumInputSchemas, eveniumOutputSchemas } from './openapi-schema';
import type {
	EveniumOperationInputs,
	EveniumOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Evenium operation name.

export type EveniumEndpointInputs = EveniumOperationInputs;
export type EveniumEndpointOutputs = EveniumOperationOutputs;

export type {
	EveniumJsonValue,
	EveniumOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EveniumEndpointInputSchemas =
	eveniumInputSchemas as unknown as Readonly<
		Record<keyof EveniumEndpointInputs, z.ZodType>
	>;

export const EveniumEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	eveniumOutputSchemas as unknown as Readonly<
		Record<keyof EveniumEndpointOutputs, z.ZodType>
	>;
