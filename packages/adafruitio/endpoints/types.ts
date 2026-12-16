import type { z } from 'zod';
import {
	adafruitioInputSchemas,
	adafruitioOutputSchemas,
} from './openapi-schema';
import type {
	AdafruitIOOperationInputs,
	AdafruitIOOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`dashboards.delete.create`, `invoices.list`).

export type AdafruitIOEndpointInputs = AdafruitIOOperationInputs;
export type AdafruitIOEndpointOutputs = AdafruitIOOperationOutputs;

export type {
	AdafruitIOJsonValue,
	AdafruitIOOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AdafruitIOEndpointInputSchemas =
	adafruitioInputSchemas as unknown as Readonly<
		Record<keyof AdafruitIOEndpointInputs, z.ZodType>
	>;

export const AdafruitIOEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	adafruitioOutputSchemas as unknown as Readonly<
		Record<keyof AdafruitIOEndpointOutputs, z.ZodType>
	>;
