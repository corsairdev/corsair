import type { z } from 'zod';
import { vimeoInputSchemas, vimeoOutputSchemas } from './openapi-schema';
import type {
	VimeoOperationInputs,
	VimeoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type VimeoEndpointInputs = VimeoOperationInputs;
export type VimeoEndpointOutputs = VimeoOperationOutputs;

export type {
	VimeoJsonValue,
	VimeoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const VimeoEndpointInputSchemas =
	vimeoInputSchemas as unknown as Readonly<
		Record<keyof VimeoEndpointInputs, z.ZodType>
	>;

export const VimeoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	vimeoOutputSchemas as unknown as Readonly<
		Record<keyof VimeoEndpointOutputs, z.ZodType>
	>;
