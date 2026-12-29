import type { z } from 'zod';
import { onenoteInputSchemas, onenoteOutputSchemas } from './openapi-schema';
import type {
	OneNoteOperationInputs,
	OneNoteOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type OneNoteEndpointInputs = OneNoteOperationInputs;
export type OneNoteEndpointOutputs = OneNoteOperationOutputs;

export type {
	OneNoteJsonValue,
	OneNoteOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OneNoteEndpointInputSchemas =
	onenoteInputSchemas as unknown as Readonly<
		Record<keyof OneNoteEndpointInputs, z.ZodType>
	>;

export const OneNoteEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	onenoteOutputSchemas as unknown as Readonly<
		Record<keyof OneNoteEndpointOutputs, z.ZodType>
	>;
