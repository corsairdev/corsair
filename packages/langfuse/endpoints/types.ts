import type { z } from 'zod';
import { langfuseInputSchemas, langfuseOutputSchemas } from './openapi-schema';
import type {
	LangfuseOperationInputs,
	LangfuseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type LangfuseEndpointInputs = LangfuseOperationInputs;
export type LangfuseEndpointOutputs = LangfuseOperationOutputs;

export type {
	LangfuseJsonValue,
	LangfuseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LangfuseEndpointInputSchemas =
	langfuseInputSchemas as unknown as Readonly<
		Record<keyof LangfuseEndpointInputs, z.ZodType>
	>;

export const LangfuseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	langfuseOutputSchemas as unknown as Readonly<
		Record<keyof LangfuseEndpointOutputs, z.ZodType>
	>;
