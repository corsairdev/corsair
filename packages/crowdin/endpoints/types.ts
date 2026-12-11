import type { z } from 'zod';
import { crowdinInputSchemas, crowdinOutputSchemas } from './openapi-schema';
import type {
	CrowdinOperationInputs,
	CrowdinOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CrowdinEndpointInputs = CrowdinOperationInputs;
export type CrowdinEndpointOutputs = CrowdinOperationOutputs;

export type {
	CrowdinJsonValue,
	CrowdinOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CrowdinEndpointInputSchemas =
	crowdinInputSchemas as unknown as Readonly<
		Record<keyof CrowdinEndpointInputs, z.ZodType>
	>;

export const CrowdinEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	crowdinOutputSchemas as unknown as Readonly<
		Record<keyof CrowdinEndpointOutputs, z.ZodType>
	>;
