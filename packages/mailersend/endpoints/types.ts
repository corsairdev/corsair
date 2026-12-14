import type { z } from 'zod';
import {
	mailersendInputSchemas,
	mailersendOutputSchemas,
} from './openapi-schema';
import type {
	MailerSendOperationInputs,
	MailerSendOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`blocklistMonitors.create`, `activity.list`).

export type MailerSendEndpointInputs = MailerSendOperationInputs;
export type MailerSendEndpointOutputs = MailerSendOperationOutputs;

export type {
	MailerSendJsonValue,
	MailerSendOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MailerSendEndpointInputSchemas =
	mailersendInputSchemas as unknown as Readonly<
		Record<keyof MailerSendEndpointInputs, z.ZodType>
	>;

export const MailerSendEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mailersendOutputSchemas as unknown as Readonly<
		Record<keyof MailerSendEndpointOutputs, z.ZodType>
	>;
