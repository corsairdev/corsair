import type { z } from 'zod';
import { circlesoInputSchemas, circlesoOutputSchemas } from './openapi-schema';
import type {
	CirclesoOperationInputs,
	CirclesoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accessGroupMembers.add.create`, `invoices.list`).

export type CirclesoEndpointInputs = CirclesoOperationInputs;
export type CirclesoEndpointOutputs = CirclesoOperationOutputs;

export type {
	CirclesoJsonValue,
	CirclesoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CirclesoEndpointInputSchemas =
	circlesoInputSchemas as unknown as Readonly<
		Record<keyof CirclesoEndpointInputs, z.ZodType>
	>;

export const CirclesoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	circlesoOutputSchemas as unknown as Readonly<
		Record<keyof CirclesoEndpointOutputs, z.ZodType>
	>;
