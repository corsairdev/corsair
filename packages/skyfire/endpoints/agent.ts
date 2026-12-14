import type { SkyfireEndpoints } from '../index';
import { createSkyfireEndpoint } from './helpers';
import {
	SkyfireEndpointInputSchemas,
	SkyfireEndpointOutputSchemas,
} from './types';

export const getBalance: SkyfireEndpoints['agentGetBalance'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agent.getBalance',
		method: 'GET',
		path: '/api/v1/agents/balance',
		inputSchema: SkyfireEndpointInputSchemas.agentGetBalance,
		outputSchema: SkyfireEndpointOutputSchemas.agentGetBalance,
	});

export const getSourceIps: SkyfireEndpoints['agentGetSourceIps'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agent.getSourceIps',
		method: 'GET',
		path: '/api/v1/agents/source-ips',
		inputSchema: SkyfireEndpointInputSchemas.agentGetSourceIps,
		outputSchema: SkyfireEndpointOutputSchemas.agentGetSourceIps,
	});

export const setSourceIps: SkyfireEndpoints['agentSetSourceIps'] =
	createSkyfireEndpoint({
		operation: 'skyfire.agent.setSourceIps',
		method: 'PUT',
		path: '/api/v1/agents/source-ips',
		inputSchema: SkyfireEndpointInputSchemas.agentSetSourceIps,
		outputSchema: SkyfireEndpointOutputSchemas.agentSetSourceIps,
		body: (parsed) => parsed.sourceIps,
	});
