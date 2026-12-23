import type { z } from 'zod';
import {
	cloudflareInputSchemas,
	cloudflareOutputSchemas,
} from './openapi-schema';
import type {
	CloudflareOperationInputs,
	CloudflareOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CloudflareEndpointInputs = CloudflareOperationInputs;
export type CloudflareEndpointOutputs = CloudflareOperationOutputs;

export type {
	CloudflareJsonValue,
	CloudflareOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CloudflareEndpointInputSchemas =
	cloudflareInputSchemas as unknown as Readonly<
		Record<keyof CloudflareEndpointInputs, z.ZodType>
	>;

export const CloudflareEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cloudflareOutputSchemas as unknown as Readonly<
		Record<keyof CloudflareEndpointOutputs, z.ZodType>
	>;
