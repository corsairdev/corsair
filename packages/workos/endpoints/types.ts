import type { z } from 'zod';
import { workosInputSchemas, workosOutputSchemas } from './openapi-schema';
import type {
	WorkOSOperationInputs,
	WorkOSOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type WorkOSEndpointInputs = WorkOSOperationInputs;
export type WorkOSEndpointOutputs = WorkOSOperationOutputs;

export type {
	WorkOSJsonValue,
	WorkOSOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WorkOSEndpointInputSchemas =
	workosInputSchemas as unknown as Readonly<
		Record<keyof WorkOSEndpointInputs, z.ZodType>
	>;

export const WorkOSEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	workosOutputSchemas as unknown as Readonly<
		Record<keyof WorkOSEndpointOutputs, z.ZodType>
	>;
