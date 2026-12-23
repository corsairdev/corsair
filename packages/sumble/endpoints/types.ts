import type { z } from 'zod';
import { sumbleInputSchemas, sumbleOutputSchemas } from './openapi-schema';
import type {
	SumbleOperationInputs,
	SumbleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`contactLists.addPeople`, `contactLists.addPeople`).

export type SumbleEndpointInputs = SumbleOperationInputs;
export type SumbleEndpointOutputs = SumbleOperationOutputs;

export type {
	SumbleJsonValue,
	SumbleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SumbleEndpointInputSchemas =
	sumbleInputSchemas as unknown as Readonly<
		Record<keyof SumbleEndpointInputs, z.ZodType>
	>;

export const SumbleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sumbleOutputSchemas as unknown as Readonly<
		Record<keyof SumbleEndpointOutputs, z.ZodType>
	>;
