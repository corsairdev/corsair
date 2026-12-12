import type { z } from 'zod';
import { modmedInputSchemas, modmedOutputSchemas } from './openapi-schema';
import type {
	ModMedOperationInputs,
	ModMedOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their ModMed operation name.

export type ModMedEndpointInputs = ModMedOperationInputs;
export type ModMedEndpointOutputs = ModMedOperationOutputs;

export type {
	ModMedJsonValue,
	ModMedOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ModMedEndpointInputSchemas =
	modmedInputSchemas as unknown as Readonly<
		Record<keyof ModMedEndpointInputs, z.ZodType>
	>;

export const ModMedEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	modmedOutputSchemas as unknown as Readonly<
		Record<keyof ModMedEndpointOutputs, z.ZodType>
	>;
