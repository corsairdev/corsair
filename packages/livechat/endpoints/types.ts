import type { z } from 'zod';
import { liveChatInputSchemas, liveChatOutputSchemas } from './openapi-schema';
import type {
	LiveChatOperationInputs,
	LiveChatOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type LiveChatEndpointInputs = LiveChatOperationInputs;
export type LiveChatEndpointOutputs = LiveChatOperationOutputs;

export type {
	LiveChatJsonValue,
	LiveChatOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LiveChatEndpointInputSchemas =
	liveChatInputSchemas as unknown as Readonly<
		Record<keyof LiveChatEndpointInputs, z.ZodType>
	>;

export const LiveChatEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	liveChatOutputSchemas as unknown as Readonly<
		Record<keyof LiveChatEndpointOutputs, z.ZodType>
	>;
