import type { z } from 'zod';
import { quireInputSchemas, quireOutputSchemas } from './openapi-schema';
import type {
	QuireOperationInputs,
	QuireOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`attachments.download.create`, `invoices.list`).

export type QuireEndpointInputs = QuireOperationInputs;
export type QuireEndpointOutputs = QuireOperationOutputs;

export type {
	QuireJsonValue,
	QuireOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const QuireEndpointInputSchemas =
	quireInputSchemas as unknown as Readonly<
		Record<keyof QuireEndpointInputs, z.ZodType>
	>;

export const QuireEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	quireOutputSchemas as unknown as Readonly<
		Record<keyof QuireEndpointOutputs, z.ZodType>
	>;
