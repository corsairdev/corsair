import type { z } from 'zod';
import { aweberInputSchemas, aweberOutputSchemas } from './openapi-schema';
import type {
	AWeberOperationInputs,
	AWeberOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.get`, `accounts.list`).

export type AWeberEndpointInputs = AWeberOperationInputs;
export type AWeberEndpointOutputs = AWeberOperationOutputs;

export type {
	AWeberJsonValue,
	AWeberOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AWeberEndpointInputSchemas =
	aweberInputSchemas as unknown as Readonly<
		Record<keyof AWeberEndpointInputs, z.ZodType>
	>;

export const AWeberEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	aweberOutputSchemas as unknown as Readonly<
		Record<keyof AWeberEndpointOutputs, z.ZodType>
	>;
