import { debounceEndpointSchemas } from './index';

type Operation = keyof typeof debounceEndpointSchemas;
type Example = { args: Record<string, unknown> };
const docs = require('./plugin-docs.yaml') as {
	examples: { write: Example & { path: Operation } };
	apiExamples: Record<Operation, Example>;
};

describe('DeBounce API documentation examples', () => {
	it('covers every registered operation with inputs that parse', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(debounceEndpointSchemas).sort(),
		);
		for (const id of Object.keys(docs.apiExamples) as Operation[]) {
			expect(
				debounceEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
					.success,
			).toBe(true);
		}
	});
});

it('provides valid arguments for the overview write example', () => {
	const example = docs.examples.write;
	expect(example.path).toBe('lists.upload');
	expect(
		debounceEndpointSchemas['lists.upload'].input.safeParse(example.args)
			.success,
	).toBe(true);
});
