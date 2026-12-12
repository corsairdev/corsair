import type { z } from 'zod';
import {
	botpenguinInputSchemas,
	botpenguinOutputSchemas,
} from './openapi-schema';
import type {
	BotpenguinOperationInputs,
	BotpenguinOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`chats.list.create`, `invoices.list`).

export type BotpenguinEndpointInputs = BotpenguinOperationInputs;
export type BotpenguinEndpointOutputs = BotpenguinOperationOutputs;

export type {
	BotpenguinJsonValue,
	BotpenguinOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BotpenguinEndpointInputSchemas =
	botpenguinInputSchemas as unknown as Readonly<
		Record<keyof BotpenguinEndpointInputs, z.ZodType>
	>;

export const BotpenguinEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	botpenguinOutputSchemas as unknown as Readonly<
		Record<keyof BotpenguinEndpointOutputs, z.ZodType>
	>;
