import type { z } from 'zod';
import { twitchInputSchemas, twitchOutputSchemas } from './openapi-schema';
import type {
	TwitchOperationInputs,
	TwitchOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type TwitchEndpointInputs = TwitchOperationInputs;
export type TwitchEndpointOutputs = TwitchOperationOutputs;

export type {
	TwitchJsonValue,
	TwitchOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TwitchEndpointInputSchemas =
	twitchInputSchemas as unknown as Readonly<
		Record<keyof TwitchEndpointInputs, z.ZodType>
	>;

export const TwitchEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	twitchOutputSchemas as unknown as Readonly<
		Record<keyof TwitchEndpointOutputs, z.ZodType>
	>;
