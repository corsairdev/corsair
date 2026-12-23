import type { z } from 'zod';
import { neo4jInputSchemas, neo4jOutputSchemas } from './openapi-schema';
import type {
	Neo4jOperationInputs,
	Neo4jOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`graphAnalytics.sessions.create`, `customerManagedKeys.create`).

export type Neo4jEndpointInputs = Neo4jOperationInputs;
export type Neo4jEndpointOutputs = Neo4jOperationOutputs;

export type {
	Neo4jJsonValue,
	Neo4jOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const Neo4jEndpointInputSchemas =
	neo4jInputSchemas as unknown as Readonly<
		Record<keyof Neo4jEndpointInputs, z.ZodType>
	>;

export const Neo4jEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	neo4jOutputSchemas as unknown as Readonly<
		Record<keyof Neo4jEndpointOutputs, z.ZodType>
	>;
