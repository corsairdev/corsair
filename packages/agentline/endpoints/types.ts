import type { z } from 'zod';
import {
	agentlineInputSchemas,
	agentlineOutputSchemas,
} from './openapi-schema';
import type {
	AgentlineOperationInputs,
	AgentlineOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Agentline operation name.

export type AgentlineEndpointInputs = AgentlineOperationInputs;
export type AgentlineEndpointOutputs = AgentlineOperationOutputs;

export type {
	AgentlineJsonValue,
	AgentlineOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AgentlineEndpointInputSchemas =
	agentlineInputSchemas as unknown as Readonly<
		Record<keyof AgentlineEndpointInputs, z.ZodType>
	>;

export const AgentlineEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	agentlineOutputSchemas as unknown as Readonly<
		Record<keyof AgentlineEndpointOutputs, z.ZodType>
	>;
