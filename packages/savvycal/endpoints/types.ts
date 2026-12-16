import type { z } from 'zod';
import { savvycalInputSchemas, savvycalOutputSchemas } from './openapi-schema';
import type {
	SavvycalOperationInputs,
	SavvycalOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SavvycalEndpointInputs = SavvycalOperationInputs;
export type SavvycalEndpointOutputs = SavvycalOperationOutputs;

export type {
	SavvycalJsonValue,
	SavvycalOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SavvycalEndpointInputSchemas =
	savvycalInputSchemas as unknown as Readonly<
		Record<keyof SavvycalEndpointInputs, z.ZodType>
	>;

export const SavvycalEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	savvycalOutputSchemas as unknown as Readonly<
		Record<keyof SavvycalEndpointOutputs, z.ZodType>
	>;
