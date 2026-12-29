import type { z } from 'zod';
import { agilecrmInputSchemas, agilecrmOutputSchemas } from './openapi-schema';
import type {
	AgileCRMOperationInputs,
	AgileCRMOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`campaigns.addContact`, `campaigns.list`).

export type AgileCRMEndpointInputs = AgileCRMOperationInputs;
export type AgileCRMEndpointOutputs = AgileCRMOperationOutputs;

export type {
	AgileCRMJsonValue,
	AgileCRMOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AgileCRMEndpointInputSchemas =
	agilecrmInputSchemas as unknown as Readonly<
		Record<keyof AgileCRMEndpointInputs, z.ZodType>
	>;

export const AgileCRMEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	agilecrmOutputSchemas as unknown as Readonly<
		Record<keyof AgileCRMEndpointOutputs, z.ZodType>
	>;
