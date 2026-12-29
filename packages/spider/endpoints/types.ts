import type { z } from 'zod';
import { spiderInputSchemas, spiderOutputSchemas } from './openapi-schema';
import type {
	SpiderOperationInputs,
	SpiderOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`ai.browse`, `web.search`).

export type SpiderEndpointInputs = SpiderOperationInputs;
export type SpiderEndpointOutputs = SpiderOperationOutputs;

export type {
	SpiderJsonValue,
	SpiderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SpiderEndpointInputSchemas =
	spiderInputSchemas as unknown as Readonly<
		Record<keyof SpiderEndpointInputs, z.ZodType>
	>;

export const SpiderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	spiderOutputSchemas as unknown as Readonly<
		Record<keyof SpiderEndpointOutputs, z.ZodType>
	>;
