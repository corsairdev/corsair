import type { z } from 'zod';
import {
	dynatraceInputSchemas,
	dynatraceOutputSchemas,
} from './openapi-schema';
import type {
	DynatraceOperationInputs,
	DynatraceOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type DynatraceEndpointInputs = DynatraceOperationInputs;
export type DynatraceEndpointOutputs = DynatraceOperationOutputs;

export type {
	DynatraceJsonValue,
	DynatraceOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DynatraceEndpointInputSchemas =
	dynatraceInputSchemas as unknown as Readonly<
		Record<keyof DynatraceEndpointInputs, z.ZodType>
	>;

export const DynatraceEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dynatraceOutputSchemas as unknown as Readonly<
		Record<keyof DynatraceEndpointOutputs, z.ZodType>
	>;
