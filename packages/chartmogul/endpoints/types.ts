import type { z } from 'zod';
import {
	chartmogulInputSchemas,
	chartmogulOutputSchemas,
} from './openapi-schema';
import type {
	ChartMogulOperationInputs,
	ChartMogulOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ChartMogulEndpointInputs = ChartMogulOperationInputs;
export type ChartMogulEndpointOutputs = ChartMogulOperationOutputs;

export type {
	ChartMogulJsonValue,
	ChartMogulOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ChartMogulEndpointInputSchemas =
	chartmogulInputSchemas as unknown as Readonly<
		Record<keyof ChartMogulEndpointInputs, z.ZodType>
	>;

export const ChartMogulEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	chartmogulOutputSchemas as unknown as Readonly<
		Record<keyof ChartMogulEndpointOutputs, z.ZodType>
	>;
