import type { z } from 'zod';
import { wistiaInputSchemas, wistiaOutputSchemas } from './openapi-schema';
import type {
	WistiaOperationInputs,
	WistiaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type WistiaEndpointInputs = WistiaOperationInputs;
export type WistiaEndpointOutputs = WistiaOperationOutputs;

export type {
	WistiaJsonValue,
	WistiaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WistiaEndpointInputSchemas =
	wistiaInputSchemas as unknown as Readonly<
		Record<keyof WistiaEndpointInputs, z.ZodType>
	>;

export const WistiaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	wistiaOutputSchemas as unknown as Readonly<
		Record<keyof WistiaEndpointOutputs, z.ZodType>
	>;
