import type { z } from 'zod';
import { jibbleInputSchemas, jibbleOutputSchemas } from './openapi-schema';
import type {
	JibbleOperationInputs,
	JibbleOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Jibble operation name.

export type JibbleEndpointInputs = JibbleOperationInputs;
export type JibbleEndpointOutputs = JibbleOperationOutputs;

export type {
	JibbleJsonValue,
	JibbleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JibbleEndpointInputSchemas =
	jibbleInputSchemas as unknown as Readonly<
		Record<keyof JibbleEndpointInputs, z.ZodType>
	>;

export const JibbleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jibbleOutputSchemas as unknown as Readonly<
		Record<keyof JibbleEndpointOutputs, z.ZodType>
	>;
