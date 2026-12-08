import type { z } from 'zod';
import { mailgunInputSchemas, mailgunOutputSchemas } from './openapi-schema';
import type {
	MailgunOperationInputs,
	MailgunOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MailgunEndpointInputs = MailgunOperationInputs;
export type MailgunEndpointOutputs = MailgunOperationOutputs;

export type {
	MailgunJsonValue,
	MailgunOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MailgunEndpointInputSchemas =
	mailgunInputSchemas as unknown as Readonly<
		Record<keyof MailgunEndpointInputs, z.ZodType>
	>;

export const MailgunEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mailgunOutputSchemas as unknown as Readonly<
		Record<keyof MailgunEndpointOutputs, z.ZodType>
	>;
