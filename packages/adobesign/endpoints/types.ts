import type { z } from 'zod';
import {
	adobesignInputSchemas,
	adobesignOutputSchemas,
} from './openapi-schema';
import type {
	AdobeSignOperationInputs,
	AdobeSignOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AdobeSignEndpointInputs = AdobeSignOperationInputs;
export type AdobeSignEndpointOutputs = AdobeSignOperationOutputs;

export type {
	AdobeSignJsonValue,
	AdobeSignOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AdobeSignEndpointInputSchemas =
	adobesignInputSchemas as unknown as Readonly<
		Record<keyof AdobeSignEndpointInputs, z.ZodType>
	>;

export const AdobeSignEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	adobesignOutputSchemas as unknown as Readonly<
		Record<keyof AdobeSignEndpointOutputs, z.ZodType>
	>;
