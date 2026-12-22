import type { z } from 'zod';
import { pylonInputSchemas, pylonOutputSchemas } from './openapi-schema';
import type {
	PylonOperationInputs,
	PylonOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accountActivities.create`, `accountActivities.list`).

export type PylonEndpointInputs = PylonOperationInputs;
export type PylonEndpointOutputs = PylonOperationOutputs;

export type {
	PylonJsonValue,
	PylonOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PylonEndpointInputSchemas =
	pylonInputSchemas as unknown as Readonly<
		Record<keyof PylonEndpointInputs, z.ZodType>
	>;

export const PylonEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pylonOutputSchemas as unknown as Readonly<
		Record<keyof PylonEndpointOutputs, z.ZodType>
	>;
