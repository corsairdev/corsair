import type { z } from 'zod';
import {
	docugenerateInputSchemas,
	docugenerateOutputSchemas,
} from './openapi-schema';
import type {
	DocuGenerateOperationInputs,
	DocuGenerateOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`documents.delete.create`, `invoices.list`).

export type DocuGenerateEndpointInputs = DocuGenerateOperationInputs;
export type DocuGenerateEndpointOutputs = DocuGenerateOperationOutputs;

export type {
	DocuGenerateJsonValue,
	DocuGenerateOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DocuGenerateEndpointInputSchemas =
	docugenerateInputSchemas as unknown as Readonly<
		Record<keyof DocuGenerateEndpointInputs, z.ZodType>
	>;

export const DocuGenerateEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	docugenerateOutputSchemas as unknown as Readonly<
		Record<keyof DocuGenerateEndpointOutputs, z.ZodType>
	>;
