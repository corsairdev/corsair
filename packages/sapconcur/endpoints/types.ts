import type { z } from 'zod';
import {
	sapconcurInputSchemas,
	sapconcurOutputSchemas,
} from './openapi-schema';
import type {
	SapConcurOperationInputs,
	SapConcurOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounting.addErpPackage.create`, `invoices.list`).

export type SapConcurEndpointInputs = SapConcurOperationInputs;
export type SapConcurEndpointOutputs = SapConcurOperationOutputs;

export type {
	SapConcurJsonValue,
	SapConcurOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SapConcurEndpointInputSchemas =
	sapconcurInputSchemas as unknown as Readonly<
		Record<keyof SapConcurEndpointInputs, z.ZodType>
	>;

export const SapConcurEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sapconcurOutputSchemas as unknown as Readonly<
		Record<keyof SapConcurEndpointOutputs, z.ZodType>
	>;
