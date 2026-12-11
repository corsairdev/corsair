// Every operation's answer, populated (review 5 #7, BATCH-Y Y13/Y74): reference-answers.json holds
// one answer per operation built from the per-field `example` values of Salesloft's API reference
// (kit answers.py). Each goes through the real client and output schema, so a field typed
// differently from what Salesloft documents fails here; `{data: {}}` stubs can't catch that.
import { salesloftEndpointsNested } from './endpoints/catalog';
import { salesloftOperations } from './endpoints/manifest';
import type { SalesloftContext } from './index';

// `unknown` because each answer is the JSON Salesloft documents for its route.
const answers = require('./reference-answers.json') as Record<string, unknown>;

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'salesloft-test-key-5d81c0';

function ctx(): SalesloftContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		tenantId: 'default',
		options: { webhookSecret: 'whsec-salesloft-test-81f2' },
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve('whsec-salesloft-test-81f2'),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SalesloftContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: SalesloftContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = salesloftEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

afterEach(() => {
	jest.restoreAllMocks();
});

it('has a reference answer for every operation that answers with a body', () => {
	const without = salesloftOperations
		.filter((operation) => !(operation.id in answers))
		.map((operation) => `${operation.id} (${operation.response})`);
	expect(without.sort()).toEqual(
		salesloftOperations
			.filter((operation) => operation.response === 'empty')
			.map((operation) => `${operation.id} (empty)`)
			.sort(),
	);
	expect(Object.keys(answers).length).toBeGreaterThan(180);
});

// signals.create's answer is the sending-signals guide's (prepare.py), which has no per-field
// examples; calendarEvents.create/update and meetings.update document none either, and the
// external id routes answer a record of any shape.
describe.each(Object.entries(answers))('%s', (id, answer) => {
	it('parses its populated reference answer', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify(answer), {
					status: 200,
					headers: { 'content-type': 'application/json' },
				}),
		);
		const result = await endpointFor(id)(
			ctx(),
			docs.apiExamples[id]?.args ?? {},
		);
		// Every answer comes back under `data`, as Salesloft sends it.
		expect(result).toHaveProperty('data');
	});
});
