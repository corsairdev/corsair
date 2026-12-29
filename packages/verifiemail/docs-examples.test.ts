import { verifiemailEndpointSchemas } from './index';

type Operation = keyof typeof verifiemailEndpointSchemas;
type Example = { args: Record<string, unknown> };
const docs = require('./plugin-docs.yaml') as {
	examples: { write: Example & { path: Operation } };
	apiExamples: Record<Operation, Example>;
};

describe('VerifiEmail API documentation examples', () => {
	it('covers every registered operation with inputs that parse', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(verifiemailEndpointSchemas).sort(),
		);
		for (const id of Object.keys(docs.apiExamples) as Operation[]) {
			expect(
				verifiemailEndpointSchemas[id].input.safeParse(
					docs.apiExamples[id].args,
				).success,
			).toBe(true);
		}
	});
});

it('uses a nonempty email list in the bulk overview example', () => {
	const example = docs.examples.write;
	expect(example.path).toBe('email.verifyBulk');
	expect(
		verifiemailEndpointSchemas['email.verifyBulk'].input.safeParse(example.args)
			.success,
	).toBe(true);
});
