import type { z } from 'zod';
import {
	agentphoneInputSchemas,
	agentphoneOutputSchemas,
} from './openapi-schema';
import type {
	AgentPhoneOperationInputs,
	AgentPhoneOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AgentPhoneEndpointInputs = AgentPhoneOperationInputs;
export type AgentPhoneEndpointOutputs = AgentPhoneOperationOutputs;

export type {
	AgentPhoneJsonValue,
	AgentPhoneOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AgentPhoneEndpointInputSchemas =
	agentphoneInputSchemas as unknown as Readonly<
		Record<keyof AgentPhoneEndpointInputs, z.ZodType>
	>;

export const AgentPhoneEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	agentphoneOutputSchemas as unknown as Readonly<
		Record<keyof AgentPhoneEndpointOutputs, z.ZodType>
	>;
