import type { z } from 'zod';
import { dbtcloudInputSchemas, dbtcloudOutputSchemas } from './openapi-schema';
import type {
	DbtcloudOperationInputs,
	DbtcloudOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`scim.groups.create`, `accounts.get`).

export type DbtcloudEndpointInputs = DbtcloudOperationInputs;
export type DbtcloudEndpointOutputs = DbtcloudOperationOutputs;

export type {
	DbtcloudJsonValue,
	DbtcloudOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DbtcloudEndpointInputSchemas =
	dbtcloudInputSchemas as unknown as Readonly<
		Record<keyof DbtcloudEndpointInputs, z.ZodType>
	>;

export const DbtcloudEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dbtcloudOutputSchemas as unknown as Readonly<
		Record<keyof DbtcloudEndpointOutputs, z.ZodType>
	>;
