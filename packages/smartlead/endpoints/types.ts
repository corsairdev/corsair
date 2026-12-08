import type { z } from 'zod';
import {
	smartleadInputSchemas,
	smartleadOutputSchemas,
} from './openapi-schema';
import type {
	SmartleadOperationInputs,
	SmartleadOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SmartleadEndpointInputs = SmartleadOperationInputs;
export type SmartleadEndpointOutputs = SmartleadOperationOutputs;

export type {
	SmartleadJsonValue,
	SmartleadOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SmartleadEndpointInputSchemas =
	smartleadInputSchemas as unknown as Readonly<
		Record<keyof SmartleadEndpointInputs, z.ZodType>
	>;

export const SmartleadEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	smartleadOutputSchemas as unknown as Readonly<
		Record<keyof SmartleadEndpointOutputs, z.ZodType>
	>;
