import type { z } from 'zod';
import { axiomInputSchemas, axiomOutputSchemas } from './openapi-schema';
import type {
	AxiomOperationInputs,
	AxiomOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AxiomEndpointInputs = AxiomOperationInputs;
export type AxiomEndpointOutputs = AxiomOperationOutputs;

export type {
	AxiomJsonValue,
	AxiomOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AxiomEndpointInputSchemas =
	axiomInputSchemas as unknown as Readonly<
		Record<keyof AxiomEndpointInputs, z.ZodType>
	>;

export const AxiomEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	axiomOutputSchemas as unknown as Readonly<
		Record<keyof AxiomEndpointOutputs, z.ZodType>
	>;
