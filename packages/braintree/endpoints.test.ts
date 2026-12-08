import { createBraintreeOperation } from './endpoints';
import { braintreeManifest } from './endpoints/manifest';
import type { BraintreeOperationId } from './endpoints/types';
import type { BraintreeContext } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const operationContext = {
	key: 'mock-public:mock-private',
	options: { environment: 'sandbox' },
	$getAccountId: async () => 'test-account',
} as BraintreeContext;
const request = jest.spyOn(globalThis, 'fetch');
afterEach(() => request.mockReset());
afterAll(() => request.mockRestore());

function sample(schema: Record<string, unknown>): unknown {
	if (typeof schema.$ref === 'string')
		return sample(braintreeManifest.definitions[schema.$ref] ?? {});
	if (Array.isArray(schema.anyOf) && schema.anyOf.length)
		return sample(schema.anyOf[0] as Record<string, unknown>);
	if (schema.type === 'array') return [];
	if (schema.type === 'string') return 'sandbox';
	if (schema.type === 'number' || schema.type === 'integer') return 1;
	if (schema.type === 'boolean') return true;
	if (schema.type === 'null') return null;
	if (Array.isArray(schema.enum)) return schema.enum[0];
	return {};
}

it.each(braintreeManifest.operations)(
	'calls $id with validated variables and parses its result',
	async (operation) => {
		const input = docs.apiExamples[operation.id]?.args;
		expect(input).toBeDefined();
		const example = operation.connection
			? { edges: [], pageInfo: { hasNextPage: false } }
			: sample(operation.output);
		request.mockResolvedValueOnce(
			new Response(JSON.stringify({ data: { [operation.field]: example } }), {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		const runtime = createBraintreeOperation(
			operation.id as BraintreeOperationId,
		);
		const result = await runtime(
			operationContext,
			input as Parameters<typeof runtime>[1],
		);
		expect(result).toEqual(
			operation.connection
				? { items: [], pageInfo: { hasNextPage: false } }
				: example,
		);
		expect(request).toHaveBeenCalledTimes(1);
		expect(request).toHaveBeenCalledWith(
			'https://payments.sandbox.braintree-api.com/graphql',
			expect.objectContaining({
				method: 'POST',
			}),
		);
		expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual({
			query: operation.document,
			variables: input,
		});
		const headers = new Headers(request.mock.calls[0]?.[1]?.headers);
		expect(headers.get('braintree-version')).toBe('2019-01-01');
		expect(headers.get('authorization')).toBe(
			'Basic ' + Buffer.from('mock-public:mock-private').toString('base64'),
		);
	},
);
