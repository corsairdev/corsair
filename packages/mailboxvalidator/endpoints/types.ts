import type { z } from 'zod';
import {
	mailboxvalidatorInputSchemas,
	mailboxvalidatorOutputSchemas,
} from './openapi-schema';
import type {
	MailboxvalidatorOperationInputs,
	MailboxvalidatorOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MailboxvalidatorEndpointInputs = MailboxvalidatorOperationInputs;
export type MailboxvalidatorEndpointOutputs = MailboxvalidatorOperationOutputs;

export type {
	MailboxvalidatorJsonValue,
	MailboxvalidatorOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MailboxvalidatorEndpointInputSchemas =
	mailboxvalidatorInputSchemas as unknown as Readonly<
		Record<keyof MailboxvalidatorEndpointInputs, z.ZodType>
	>;

export const MailboxvalidatorEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mailboxvalidatorOutputSchemas as unknown as Readonly<
		Record<keyof MailboxvalidatorEndpointOutputs, z.ZodType>
	>;
