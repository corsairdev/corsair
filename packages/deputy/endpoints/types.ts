import type { z } from 'zod';
import { deputyInputSchemas, deputyOutputSchemas } from './openapi-schema';
import type {
	DeputyOperationInputs,
	DeputyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`leave.absences.validate`, `accessRoles.create`).

export type DeputyEndpointInputs = DeputyOperationInputs;
export type DeputyEndpointOutputs = DeputyOperationOutputs;

export type {
	DeputyJsonValue,
	DeputyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DeputyEndpointInputSchemas =
	deputyInputSchemas as unknown as Readonly<
		Record<keyof DeputyEndpointInputs, z.ZodType>
	>;

export const DeputyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	deputyOutputSchemas as unknown as Readonly<
		Record<keyof DeputyEndpointOutputs, z.ZodType>
	>;
