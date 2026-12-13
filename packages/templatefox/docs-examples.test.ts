import { templatefoxEndpointSchemas } from './index';

type Operation = keyof typeof templatefoxEndpointSchemas;
type Example = { args: Record<string, unknown> };
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<Operation, Example>;
};

describe('TemplateFox API documentation examples', () => {
	it('covers every registered operation with inputs that parse', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(templatefoxEndpointSchemas).sort(),
		);
		for (const id of Object.keys(docs.apiExamples) as Operation[]) {
			expect(
				templatefoxEndpointSchemas[id].input.safeParse(
					docs.apiExamples[id].args,
				).success,
			).toBe(true);
		}
	});
});
