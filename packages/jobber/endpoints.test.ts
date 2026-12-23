import { jobberOperations } from './endpoints/manifest';
import type { JobberContext, JobberOperationId } from './index';
import { createJobberOperation } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const context = {
	key: 'jobber-test-token',
	options: { authType: 'api_key' },
	$getAccountId: async () => 'jobber-test',
} as JobberContext;

afterEach(() => jest.restoreAllMocks());

it.each(
	jobberOperations.map(
		(operation) => [operation.id, operation.path.slice(1)] as const,
	),
)(
	'%s sends validated variables and the named GraphQL operation',
	async (id, field) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ data: { [field]: {} } }));
		const args = (docs as { apiExamples: Record<string, { args: object }> })
			.apiExamples[id]?.args;
		expect(args).toBeDefined();
		await expect(
			createJobberOperation(id as JobberOperationId)(context, args || {}),
		).resolves.toEqual({});
		expect(fetch).toHaveBeenCalledTimes(1);
		const [url, request] = fetch.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://api.getjobber.com/api/graphql');
		expect(request?.method).toBe('POST');
		const headers = new Headers(request?.headers);
		expect(headers.get('authorization')).toBe('Bearer jobber-test-token');
		expect(headers.get('x-jobber-graphql-version')).toBe('2025-04-16');
		const body = JSON.parse(String(request?.body)) as {
			query: string;
			variables: object;
		};
		expect(body.query).toMatch(new RegExp(`\\{ ${field}(?:\\(| \\{)`));
		expect(body.variables).toEqual(args);
	},
);
