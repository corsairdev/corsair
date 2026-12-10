import type { z } from 'zod';
import { documintInputSchemas, documintOutputSchemas } from './openapi-schema';
import type {
	DocumintOperationInputs,
	DocumintOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`documents.create.create`, `invoices.list`).

export type DocumintEndpointInputs = DocumintOperationInputs;
export type DocumintEndpointOutputs = DocumintOperationOutputs;

export type {
	DocumintJsonValue,
	DocumintOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DocumintEndpointInputSchemas =
	documintInputSchemas as unknown as Readonly<
		Record<keyof DocumintEndpointInputs, z.ZodType>
	>;

export const DocumintEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	documintOutputSchemas as unknown as Readonly<
		Record<keyof DocumintEndpointOutputs, z.ZodType>
	>;
