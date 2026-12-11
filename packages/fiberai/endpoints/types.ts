import type { z } from 'zod';
import { fiberaiInputSchemas, fiberaiOutputSchemas } from './openapi-schema';
import type {
	FiberAiOperationInputs,
	FiberAiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.buyCredits`, `account.buyCredits`).

export type FiberAiEndpointInputs = FiberAiOperationInputs;
export type FiberAiEndpointOutputs = FiberAiOperationOutputs;

export type {
	FiberAiJsonValue,
	FiberAiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FiberAiEndpointInputSchemas =
	fiberaiInputSchemas as unknown as Readonly<
		Record<keyof FiberAiEndpointInputs, z.ZodType>
	>;

export const FiberAiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fiberaiOutputSchemas as unknown as Readonly<
		Record<keyof FiberAiEndpointOutputs, z.ZodType>
	>;
