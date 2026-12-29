import type { z } from 'zod';
import { prospeoInputSchemas, prospeoOutputSchemas } from './openapi-schema';
import type {
	ProspeoOperationInputs,
	ProspeoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ProspeoEndpointInputs = ProspeoOperationInputs;
export type ProspeoEndpointOutputs = ProspeoOperationOutputs;

export type {
	ProspeoJsonValue,
	ProspeoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ProspeoEndpointInputSchemas =
	prospeoInputSchemas as unknown as Readonly<
		Record<keyof ProspeoEndpointInputs, z.ZodType>
	>;

export const ProspeoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	prospeoOutputSchemas as unknown as Readonly<
		Record<keyof ProspeoEndpointOutputs, z.ZodType>
	>;
