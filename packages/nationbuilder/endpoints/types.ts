import type { z } from 'zod';
import {
	nationbuilderInputSchemas,
	nationbuilderOutputSchemas,
} from './openapi-schema';
import type {
	NationBuilderOperationInputs,
	NationBuilderOperationOutputs,
} from './operation-types';

// Input and output types keyed by operation name.

export type NationBuilderEndpointInputs = NationBuilderOperationInputs;
export type NationBuilderEndpointOutputs = NationBuilderOperationOutputs;

export type {
	NationBuilderJsonValue,
	NationBuilderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const NationBuilderEndpointInputSchemas =
	nationbuilderInputSchemas as unknown as Readonly<
		Record<keyof NationBuilderEndpointInputs, z.ZodType>
	>;

export const NationBuilderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	nationbuilderOutputSchemas as unknown as Readonly<
		Record<keyof NationBuilderEndpointOutputs, z.ZodType>
	>;
