import type { z } from 'zod';
import {
	adobepdfservicesInputSchemas,
	adobepdfservicesOutputSchemas,
} from './openapi-schema';
import type {
	AdobePdfServicesOperationInputs,
	AdobePdfServicesOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accessibilityChecker.getStatus.create`, `invoices.list`).

export type AdobePdfServicesEndpointInputs = AdobePdfServicesOperationInputs;
export type AdobePdfServicesEndpointOutputs = AdobePdfServicesOperationOutputs;

export type {
	AdobePdfServicesJsonValue,
	AdobePdfServicesOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AdobePdfServicesEndpointInputSchemas =
	adobepdfservicesInputSchemas as unknown as Readonly<
		Record<keyof AdobePdfServicesEndpointInputs, z.ZodType>
	>;

export const AdobePdfServicesEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	adobepdfservicesOutputSchemas as unknown as Readonly<
		Record<keyof AdobePdfServicesEndpointOutputs, z.ZodType>
	>;
