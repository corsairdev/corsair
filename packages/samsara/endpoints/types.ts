import type { z } from 'zod';
import { samsaraInputSchemas, samsaraOutputSchemas } from './openapi-schema';
import type {
	SamsaraOperationInputs,
	SamsaraOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`addresses.create`, `addresses.delete`).

export type SamsaraEndpointInputs = SamsaraOperationInputs;
export type SamsaraEndpointOutputs = SamsaraOperationOutputs;

export type {
	SamsaraJsonValue,
	SamsaraOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SamsaraEndpointInputSchemas =
	samsaraInputSchemas as unknown as Readonly<
		Record<keyof SamsaraEndpointInputs, z.ZodType>
	>;

export const SamsaraEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	samsaraOutputSchemas as unknown as Readonly<
		Record<keyof SamsaraEndpointOutputs, z.ZodType>
	>;
