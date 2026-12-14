import type { z } from 'zod';
import {
	meistertaskInputSchemas,
	meistertaskOutputSchemas,
} from './openapi-schema';
import type {
	MeisterTaskOperationInputs,
	MeisterTaskOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`attachments.delete.create`, `invoices.list`).

export type MeisterTaskEndpointInputs = MeisterTaskOperationInputs;
export type MeisterTaskEndpointOutputs = MeisterTaskOperationOutputs;

export type {
	MeisterTaskJsonValue,
	MeisterTaskOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MeisterTaskEndpointInputSchemas =
	meistertaskInputSchemas as unknown as Readonly<
		Record<keyof MeisterTaskEndpointInputs, z.ZodType>
	>;

export const MeisterTaskEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	meistertaskOutputSchemas as unknown as Readonly<
		Record<keyof MeisterTaskEndpointOutputs, z.ZodType>
	>;
