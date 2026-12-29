import type { z } from 'zod';
import { floatInputSchemas, floatOutputSchemas } from './openapi-schema';
import type {
	FloatOperationInputs,
	FloatOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FloatEndpointInputs = FloatOperationInputs;
export type FloatEndpointOutputs = FloatOperationOutputs;

export type {
	FloatJsonValue,
	FloatOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FloatEndpointInputSchemas =
	floatInputSchemas as unknown as Readonly<
		Record<keyof FloatEndpointInputs, z.ZodType>
	>;

export const FloatEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	floatOutputSchemas as unknown as Readonly<
		Record<keyof FloatEndpointOutputs, z.ZodType>
	>;
