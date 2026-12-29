import type { z } from 'zod';
import { tripoInputSchemas, tripoOutputSchemas } from './openapi-schema';
import type {
	TripoOperationInputs,
	TripoOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Tripo operation name.

export type TripoEndpointInputs = TripoOperationInputs;
export type TripoEndpointOutputs = TripoOperationOutputs;

export type {
	TripoJsonValue,
	TripoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TripoEndpointInputSchemas =
	tripoInputSchemas as unknown as Readonly<
		Record<keyof TripoEndpointInputs, z.ZodType>
	>;

export const TripoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tripoOutputSchemas as unknown as Readonly<
		Record<keyof TripoEndpointOutputs, z.ZodType>
	>;
