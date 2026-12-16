import type { z } from 'zod';
import { cartaInputSchemas, cartaOutputSchemas } from './openapi-schema';
import type {
	CartaOperationInputs,
	CartaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`group.action`).

export type CartaEndpointInputs = CartaOperationInputs;
export type CartaEndpointOutputs = CartaOperationOutputs;

export type {
	CartaJsonValue,
	CartaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CartaEndpointInputSchemas =
	cartaInputSchemas as unknown as Readonly<
		Record<keyof CartaEndpointInputs, z.ZodType>
	>;

export const CartaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cartaOutputSchemas as unknown as Readonly<
		Record<keyof CartaEndpointOutputs, z.ZodType>
	>;
