import type { z } from 'zod';
import { aiarkInputSchemas, aiarkOutputSchemas } from './openapi-schema';
import type {
	AiarkOperationInputs,
	AiarkOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`emailJobs.getStatus.create`, `invoices.list`).

export type AiarkEndpointInputs = AiarkOperationInputs;
export type AiarkEndpointOutputs = AiarkOperationOutputs;

export type {
	AiarkJsonValue,
	AiarkOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AiarkEndpointInputSchemas =
	aiarkInputSchemas as unknown as Readonly<
		Record<keyof AiarkEndpointInputs, z.ZodType>
	>;

export const AiarkEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	aiarkOutputSchemas as unknown as Readonly<
		Record<keyof AiarkEndpointOutputs, z.ZodType>
	>;
