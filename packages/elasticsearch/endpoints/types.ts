import type { z } from 'zod';
import {
	elasticsearchInputSchemas,
	elasticsearchOutputSchemas,
} from './openapi-schema';
import type {
	ElasticsearchOperationInputs,
	ElasticsearchOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ElasticsearchEndpointInputs = ElasticsearchOperationInputs;
export type ElasticsearchEndpointOutputs = ElasticsearchOperationOutputs;

export type {
	ElasticsearchJsonValue,
	ElasticsearchOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ElasticsearchEndpointInputSchemas =
	elasticsearchInputSchemas as unknown as Readonly<
		Record<keyof ElasticsearchEndpointInputs, z.ZodType>
	>;

export const ElasticsearchEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	elasticsearchOutputSchemas as unknown as Readonly<
		Record<keyof ElasticsearchEndpointOutputs, z.ZodType>
	>;
