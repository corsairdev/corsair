import {
	createDialMyCallsEndpoint,
	encodePathId,
	paginationHeader,
} from './shared';
import {
	DialMyCallsEndpointInputSchemas as inputs,
	DialMyCallsEndpointOutputSchemas as outputs,
} from './types';

export const get = createDialMyCallsEndpoint(
	'dialmycalls.keywords.get',
	inputs.getKeyword,
	outputs.getKeyword,
	(input) => ({
		method: 'GET',
		path: `/keyword/${encodePathId(input.keywordId)}`,
	}),
);
export const remove = createDialMyCallsEndpoint(
	'dialmycalls.keywords.delete',
	inputs.deleteKeyword,
	outputs.deleteKeyword,
	(input) => ({
		method: 'DELETE',
		path: `/keyword/${encodePathId(input.keywordId)}`,
	}),
);
export const list = createDialMyCallsEndpoint(
	'dialmycalls.keywords.list',
	inputs.listKeywords,
	outputs.listKeywords,
	(input) => ({
		method: 'GET',
		path: '/keywords',
		headers: paginationHeader(input.range),
	}),
);

export const Keywords = { get, delete: remove, list };
