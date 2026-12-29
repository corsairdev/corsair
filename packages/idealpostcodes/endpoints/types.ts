import type { z } from 'zod';
import {
	idealpostcodesInputSchemas,
	idealpostcodesOutputSchemas,
} from './openapi-schema';
import type {
	IdealPostcodesOperationInputs,
	IdealPostcodesOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type IdealPostcodesEndpointInputs = IdealPostcodesOperationInputs;
export type IdealPostcodesEndpointOutputs = IdealPostcodesOperationOutputs;

export type {
	IdealPostcodesJsonValue,
	IdealPostcodesOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IdealPostcodesEndpointInputSchemas =
	idealpostcodesInputSchemas as unknown as Readonly<
		Record<keyof IdealPostcodesEndpointInputs, z.ZodType>
	>;

export const IdealPostcodesEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	idealpostcodesOutputSchemas as unknown as Readonly<
		Record<keyof IdealPostcodesEndpointOutputs, z.ZodType>
	>;
