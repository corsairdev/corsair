import type { z } from 'zod';
import { salesmsgInputSchemas, salesmsgOutputSchemas } from './openapi-schema';
import type {
	SalesmsgOperationInputs,
	SalesmsgOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`attachments.createByAttachment.create`, `invoices.list`).

export type SalesmsgEndpointInputs = SalesmsgOperationInputs;
export type SalesmsgEndpointOutputs = SalesmsgOperationOutputs;

export type {
	SalesmsgJsonValue,
	SalesmsgOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SalesmsgEndpointInputSchemas =
	salesmsgInputSchemas as unknown as Readonly<
		Record<keyof SalesmsgEndpointInputs, z.ZodType>
	>;

export const SalesmsgEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	salesmsgOutputSchemas as unknown as Readonly<
		Record<keyof SalesmsgEndpointOutputs, z.ZodType>
	>;
