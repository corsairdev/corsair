import type { z } from 'zod';
import { stepfunInputSchemas, stepfunOutputSchemas } from './openapi-schema';
import type {
	StepfunOperationInputs,
	StepfunOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Stepfun operation name.

export type StepfunEndpointInputs = StepfunOperationInputs;
export type StepfunEndpointOutputs = StepfunOperationOutputs;

export type {
	StepfunJsonValue,
	StepfunOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const StepfunEndpointInputSchemas =
	stepfunInputSchemas as unknown as Readonly<
		Record<keyof StepfunEndpointInputs, z.ZodType>
	>;

export const StepfunEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	stepfunOutputSchemas as unknown as Readonly<
		Record<keyof StepfunEndpointOutputs, z.ZodType>
	>;
