import type { z } from 'zod';
import {
	sageaccountingInputSchemas,
	sageaccountingOutputSchemas,
} from './openapi-schema';
import type {
	SageAccountingOperationInputs,
	SageAccountingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`addressRegions.get.create`, `invoices.list`).

export type SageAccountingEndpointInputs = SageAccountingOperationInputs;
export type SageAccountingEndpointOutputs = SageAccountingOperationOutputs;

export type {
	SageAccountingJsonValue,
	SageAccountingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SageAccountingEndpointInputSchemas =
	sageaccountingInputSchemas as unknown as Readonly<
		Record<keyof SageAccountingEndpointInputs, z.ZodType>
	>;

export const SageAccountingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sageaccountingOutputSchemas as unknown as Readonly<
		Record<keyof SageAccountingEndpointOutputs, z.ZodType>
	>;
