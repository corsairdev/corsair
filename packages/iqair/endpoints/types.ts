import type { z } from 'zod';
import { iqairInputSchemas, iqairOutputSchemas } from './openapi-schema';
import type {
	IqairOperationInputs,
	IqairOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`cities.get.create`, `invoices.list`).

export type IqairEndpointInputs = IqairOperationInputs;
export type IqairEndpointOutputs = IqairOperationOutputs;

export type {
	IqairJsonValue,
	IqairOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IqairEndpointInputSchemas =
	iqairInputSchemas as unknown as Readonly<
		Record<keyof IqairEndpointInputs, z.ZodType>
	>;

export const IqairEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	iqairOutputSchemas as unknown as Readonly<
		Record<keyof IqairEndpointOutputs, z.ZodType>
	>;
