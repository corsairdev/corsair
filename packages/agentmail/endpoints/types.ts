import type { z } from 'zod';
import type { AgentMailOperationId } from './generated/operation-types';
import { agentMailOperationIds } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type {
	AgentMailEventPayloads,
	AgentMailOperationId,
	AgentMailOperationInputs,
	AgentMailOperationOutputs,
} from './generated/operation-types';

/** Each operation's schema, built the first time it is read. */
function schemas(
	build: (id: string) => z.ZodType,
): Readonly<Record<AgentMailOperationId, z.ZodType>> {
	return Object.defineProperties(
		{},
		Object.fromEntries(
			agentMailOperationIds.map((id) => [
				id,
				{ enumerable: true, get: () => build(id) },
			]),
		),
	) as Record<AgentMailOperationId, z.ZodType>;
}

export const AgentMailEndpointInputSchemas = schemas(inputSchema);
export const AgentMailEndpointOutputSchemas = schemas(outputSchema);
