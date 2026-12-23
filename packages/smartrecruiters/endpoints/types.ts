import type { z } from 'zod';
import {
	smartrecruitersInputSchemas,
	smartrecruitersOutputSchemas,
} from './openapi-schema';
import type {
	SmartRecruitersOperationInputs,
	SmartRecruitersOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accessGroups.create`, `accessGroups.delete`).

export type SmartRecruitersEndpointInputs = SmartRecruitersOperationInputs;
export type SmartRecruitersEndpointOutputs = SmartRecruitersOperationOutputs;

export type {
	SmartRecruitersJsonValue,
	SmartRecruitersOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SmartRecruitersEndpointInputSchemas =
	smartrecruitersInputSchemas as unknown as Readonly<
		Record<keyof SmartRecruitersEndpointInputs, z.ZodType>
	>;

export const SmartRecruitersEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	smartrecruitersOutputSchemas as unknown as Readonly<
		Record<keyof SmartRecruitersEndpointOutputs, z.ZodType>
	>;
