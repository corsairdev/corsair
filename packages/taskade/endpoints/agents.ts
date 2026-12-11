import type { TaskadeEndpoints } from '..';
import { call } from './call';
import {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './types';

// An agent reply can take longer than the default request timeout.
const PROMPT_TIMEOUT_MS = 120_000;

export const list: TaskadeEndpoints['agentsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'agents.list',
			input: TaskadeEndpointInputSchemas.agentsList,
			output: TaskadeEndpointOutputSchemas.agentsList,
		},
		input,
		(parsed) => ({ path: '/listAgents', body: parsed, readOnly: true }),
		(parsed, result) => ({
			spaceId: parsed.spaceId,
			count: result.items.length,
		}),
	);

export const prompt: TaskadeEndpoints['agentsPrompt'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'agents.prompt',
			input: TaskadeEndpointInputSchemas.agentsPrompt,
			output: TaskadeEndpointOutputSchemas.agentsPrompt,
		},
		input,
		(parsed) => ({
			path: '/promptAgent',
			body: parsed,
			readOnly: false,
			timeoutMs: PROMPT_TIMEOUT_MS,
		}),
		// The prompt and the reply can hold user data, so only the ids are logged.
		(parsed) => ({ spaceId: parsed.spaceId, agentId: parsed.agentId }),
	);
