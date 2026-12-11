import type { z } from 'zod';
import { phraseInputSchemas, phraseOutputSchemas } from './openapi-schema';
import type {
	PhraseOperationInputs,
	PhraseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`keys.create`, `keys.list`).

export type PhraseEndpointInputs = PhraseOperationInputs;
export type PhraseEndpointOutputs = PhraseOperationOutputs;

export type {
	PhraseJsonValue,
	PhraseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PhraseEndpointInputSchemas =
	phraseInputSchemas as unknown as Readonly<
		Record<keyof PhraseEndpointInputs, z.ZodType>
	>;

export const PhraseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	phraseOutputSchemas as unknown as Readonly<
		Record<keyof PhraseEndpointOutputs, z.ZodType>
	>;
