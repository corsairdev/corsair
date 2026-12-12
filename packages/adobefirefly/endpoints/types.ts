import type { z } from 'zod';
import {
	adobefireflyInputSchemas,
	adobefireflyOutputSchemas,
} from './openapi-schema';
import type {
	AdobeFireflyOperationInputs,
	AdobeFireflyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`jobs.cancel.create`, `invoices.list`).

export type AdobeFireflyEndpointInputs = AdobeFireflyOperationInputs;
export type AdobeFireflyEndpointOutputs = AdobeFireflyOperationOutputs;

export type {
	AdobeFireflyJsonValue,
	AdobeFireflyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AdobeFireflyEndpointInputSchemas =
	adobefireflyInputSchemas as unknown as Readonly<
		Record<keyof AdobeFireflyEndpointInputs, z.ZodType>
	>;

export const AdobeFireflyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	adobefireflyOutputSchemas as unknown as Readonly<
		Record<keyof AdobeFireflyEndpointOutputs, z.ZodType>
	>;
