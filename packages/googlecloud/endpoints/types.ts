import type { z } from 'zod';
import {
	googlecloudInputSchemas,
	googlecloudOutputSchemas,
} from './openapi-schema';
import type {
	GoogleCloudOperationInputs,
	GoogleCloudOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`pulls.reviews.create`, `issues.list`).

export type GoogleCloudEndpointInputs = GoogleCloudOperationInputs;
export type GoogleCloudEndpointOutputs = GoogleCloudOperationOutputs;

export type {
	GoogleCloudJsonValue,
	GoogleCloudOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GoogleCloudEndpointInputSchemas =
	googlecloudInputSchemas as unknown as Readonly<
		Record<keyof GoogleCloudEndpointInputs, z.ZodType>
	>;

export const GoogleCloudEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	googlecloudOutputSchemas as unknown as Readonly<
		Record<keyof GoogleCloudEndpointOutputs, z.ZodType>
	>;
