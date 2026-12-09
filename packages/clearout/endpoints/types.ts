import type { z } from 'zod';
import { clearoutInputSchemas, clearoutOutputSchemas } from './openapi-schema';
import type {
	ClearoutOperationInputs,
	ClearoutOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getCredits`, `account.getCredits`).

export type ClearoutEndpointInputs = ClearoutOperationInputs;
export type ClearoutEndpointOutputs = ClearoutOperationOutputs;

export type {
	ClearoutJsonValue,
	ClearoutOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ClearoutEndpointInputSchemas =
	clearoutInputSchemas as unknown as Readonly<
		Record<keyof ClearoutEndpointInputs, z.ZodType>
	>;

export const ClearoutEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	clearoutOutputSchemas as unknown as Readonly<
		Record<keyof ClearoutEndpointOutputs, z.ZodType>
	>;
