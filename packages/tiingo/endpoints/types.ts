import type { z } from 'zod';
import { tiingoInputSchemas, tiingoOutputSchemas } from './openapi-schema';
import type {
	TiingoOperationInputs,
	TiingoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type TiingoEndpointInputs = TiingoOperationInputs;
export type TiingoEndpointOutputs = TiingoOperationOutputs;

export type {
	TiingoJsonValue,
	TiingoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TiingoEndpointInputSchemas =
	tiingoInputSchemas as unknown as Readonly<
		Record<keyof TiingoEndpointInputs, z.ZodType>
	>;

export const TiingoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tiingoOutputSchemas as unknown as Readonly<
		Record<keyof TiingoEndpointOutputs, z.ZodType>
	>;
