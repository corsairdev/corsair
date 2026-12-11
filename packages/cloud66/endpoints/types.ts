import type { z } from 'zod';
import { cloud66InputSchemas, cloud66OutputSchemas } from './openapi-schema';
import type {
	Cloud66OperationInputs,
	Cloud66OperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.get.create`, `invoices.list`).

export type Cloud66EndpointInputs = Cloud66OperationInputs;
export type Cloud66EndpointOutputs = Cloud66OperationOutputs;

export type {
	Cloud66JsonValue,
	Cloud66OperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const Cloud66EndpointInputSchemas =
	cloud66InputSchemas as unknown as Readonly<
		Record<keyof Cloud66EndpointInputs, z.ZodType>
	>;

export const Cloud66EndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cloud66OutputSchemas as unknown as Readonly<
		Record<keyof Cloud66EndpointOutputs, z.ZodType>
	>;
