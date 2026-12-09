import type { z } from 'zod';
import {
	pdfvectorInputSchemas,
	pdfvectorOutputSchemas,
} from './openapi-schema';
import type {
	PdfVectorOperationInputs,
	PdfVectorOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`academic.fetch.create`, `invoices.list`).

export type PdfVectorEndpointInputs = PdfVectorOperationInputs;
export type PdfVectorEndpointOutputs = PdfVectorOperationOutputs;

export type {
	PdfVectorJsonValue,
	PdfVectorOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PdfVectorEndpointInputSchemas =
	pdfvectorInputSchemas as unknown as Readonly<
		Record<keyof PdfVectorEndpointInputs, z.ZodType>
	>;

export const PdfVectorEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pdfvectorOutputSchemas as unknown as Readonly<
		Record<keyof PdfVectorEndpointOutputs, z.ZodType>
	>;
