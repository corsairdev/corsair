import type { z } from 'zod';
import {
	motherduckInputSchemas,
	motherduckOutputSchemas,
} from './openapi-schema';
import type {
	MotherDuckOperationInputs,
	MotherDuckOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`dives.createEmbedSession.create`, `invoices.list`).

export type MotherDuckEndpointInputs = MotherDuckOperationInputs;
export type MotherDuckEndpointOutputs = MotherDuckOperationOutputs;

export type {
	MotherDuckJsonValue,
	MotherDuckOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MotherDuckEndpointInputSchemas =
	motherduckInputSchemas as unknown as Readonly<
		Record<keyof MotherDuckEndpointInputs, z.ZodType>
	>;

export const MotherDuckEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	motherduckOutputSchemas as unknown as Readonly<
		Record<keyof MotherDuckEndpointOutputs, z.ZodType>
	>;
