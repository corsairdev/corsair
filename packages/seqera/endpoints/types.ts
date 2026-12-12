import type { z } from 'zod';
import { seqeraInputSchemas, seqeraOutputSchemas } from './openapi-schema';
import type {
	SeqeraOperationInputs,
	SeqeraOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`datasets.get.create`, `invoices.list`).

export type SeqeraEndpointInputs = SeqeraOperationInputs;
export type SeqeraEndpointOutputs = SeqeraOperationOutputs;

export type {
	SeqeraJsonValue,
	SeqeraOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SeqeraEndpointInputSchemas =
	seqeraInputSchemas as unknown as Readonly<
		Record<keyof SeqeraEndpointInputs, z.ZodType>
	>;

export const SeqeraEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	seqeraOutputSchemas as unknown as Readonly<
		Record<keyof SeqeraEndpointOutputs, z.ZodType>
	>;
