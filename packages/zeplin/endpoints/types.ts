import type { z } from 'zod';
import { zeplinInputSchemas, zeplinOutputSchemas } from './openapi-schema';
import type {
	ZeplinOperationInputs,
	ZeplinOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`aliens.list.create`, `invoices.list`).

export type ZeplinEndpointInputs = ZeplinOperationInputs;
export type ZeplinEndpointOutputs = ZeplinOperationOutputs;

export type {
	ZeplinJsonValue,
	ZeplinOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZeplinEndpointInputSchemas =
	zeplinInputSchemas as unknown as Readonly<
		Record<keyof ZeplinEndpointInputs, z.ZodType>
	>;

export const ZeplinEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zeplinOutputSchemas as unknown as Readonly<
		Record<keyof ZeplinEndpointOutputs, z.ZodType>
	>;
