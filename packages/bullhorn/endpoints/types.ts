import type { z } from 'zod';
import { bullhornInputSchemas, bullhornOutputSchemas } from './openapi-schema';
import type {
	BullhornOperationInputs,
	BullhornOperationOutputs,
} from './operation-types';

export type BullhornEndpointInputs = BullhornOperationInputs;
export type BullhornEndpointOutputs = BullhornOperationOutputs;

export type {
	BullhornJsonValue,
	BullhornOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BullhornEndpointInputSchemas =
	bullhornInputSchemas as unknown as Readonly<
		Record<keyof BullhornEndpointInputs, z.ZodType>
	>;

export const BullhornEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	bullhornOutputSchemas as unknown as Readonly<
		Record<keyof BullhornEndpointOutputs, z.ZodType>
	>;
