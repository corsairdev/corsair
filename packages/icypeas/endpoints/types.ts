import type { z } from 'zod';
import { icypeasInputSchemas, icypeasOutputSchemas } from './openapi-schema';
import type {
	IcypeasOperationInputs,
	IcypeasOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type IcypeasEndpointInputs = IcypeasOperationInputs;
export type IcypeasEndpointOutputs = IcypeasOperationOutputs;

export type {
	IcypeasJsonValue,
	IcypeasOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IcypeasEndpointInputSchemas =
	icypeasInputSchemas as unknown as Readonly<
		Record<keyof IcypeasEndpointInputs, z.ZodType>
	>;

export const IcypeasEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	icypeasOutputSchemas as unknown as Readonly<
		Record<keyof IcypeasEndpointOutputs, z.ZodType>
	>;
