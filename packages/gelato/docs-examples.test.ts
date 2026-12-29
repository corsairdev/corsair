import { gelatoEndpointSchemas } from './index';

type Operation = keyof typeof gelatoEndpointSchemas;
type Example = { args: Record<string, unknown> };
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<Operation, Example>;
};

describe('Gelato API documentation examples', () => {
	it('covers every registered operation with inputs that parse', () => {
		expect(Object.keys(docs.apiExamples).sort()).toEqual(
			Object.keys(gelatoEndpointSchemas).sort(),
		);
		for (const id of Object.keys(docs.apiExamples) as Operation[]) {
			expect(
				gelatoEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
					.success,
			).toBe(true);
		}
	});
});
