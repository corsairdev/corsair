import type { z } from 'zod';
import {
	acuityschedulingInputSchemas,
	acuityschedulingOutputSchemas,
} from './openapi-schema';
import type {
	AcuitySchedulingOperationInputs,
	AcuitySchedulingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`appointmentAddons.list`, `appointmentTypes.list`).

export type AcuitySchedulingEndpointInputs = AcuitySchedulingOperationInputs;
export type AcuitySchedulingEndpointOutputs = AcuitySchedulingOperationOutputs;

export type {
	AcuitySchedulingJsonValue,
	AcuitySchedulingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AcuitySchedulingEndpointInputSchemas =
	acuityschedulingInputSchemas as unknown as Readonly<
		Record<keyof AcuitySchedulingEndpointInputs, z.ZodType>
	>;

export const AcuitySchedulingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	acuityschedulingOutputSchemas as unknown as Readonly<
		Record<keyof AcuitySchedulingEndpointOutputs, z.ZodType>
	>;
