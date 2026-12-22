import type { z } from 'zod';
import { oktaInputSchemas, oktaOutputSchemas } from './openapi-schema';
import type {
	OktaOperationInputs,
	OktaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type OktaEndpointInputs = OktaOperationInputs;
export type OktaEndpointOutputs = OktaOperationOutputs;

export type {
	OktaJsonValue,
	OktaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OktaEndpointInputSchemas = oktaInputSchemas as unknown as Readonly<
	Record<keyof OktaEndpointInputs, z.ZodType>
>;

export const OktaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	oktaOutputSchemas as unknown as Readonly<
		Record<keyof OktaEndpointOutputs, z.ZodType>
	>;
