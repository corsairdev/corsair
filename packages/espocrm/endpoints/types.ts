import type { z } from 'zod';
import { espocrmInputSchemas, espocrmOutputSchemas } from './openapi-schema';
import type {
	EspoCrmOperationInputs,
	EspoCrmOperationOutputs,
} from './operation-types';

// Input and output types keyed by operation name.

export type EspoCrmEndpointInputs = EspoCrmOperationInputs;
export type EspoCrmEndpointOutputs = EspoCrmOperationOutputs;

export type {
	EspoCrmJsonValue,
	EspoCrmOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EspoCrmEndpointInputSchemas =
	espocrmInputSchemas as unknown as Readonly<
		Record<keyof EspoCrmEndpointInputs, z.ZodType>
	>;

export const EspoCrmEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	espocrmOutputSchemas as unknown as Readonly<
		Record<keyof EspoCrmEndpointOutputs, z.ZodType>
	>;
