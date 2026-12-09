import type { z } from 'zod';
import { cometapiInputSchemas, cometapiOutputSchemas } from './openapi-schema';
import type {
	CometApiOperationInputs,
	CometApiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`assetGroups.get.create`, `invoices.list`).

export type CometApiEndpointInputs = CometApiOperationInputs;
export type CometApiEndpointOutputs = CometApiOperationOutputs;

export type {
	CometApiJsonValue,
	CometApiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CometApiEndpointInputSchemas =
	cometapiInputSchemas as unknown as Readonly<
		Record<keyof CometApiEndpointInputs, z.ZodType>
	>;

export const CometApiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cometapiOutputSchemas as unknown as Readonly<
		Record<keyof CometApiEndpointOutputs, z.ZodType>
	>;
