import { zerodhaEndpointSchemas } from './index';

// unknown: the YAML file, whose arguments the schemas check.
type Args = Record<string, unknown>;
// jest-yaml-transform turns the file into a plain object.
const { examples, apiExamples } = require('./plugin-docs.yaml') as {
	examples: Record<string, { path: string; args: Args }>;
	apiExamples: Record<string, { args: Args }>;
};

it.each([
	...Object.values(examples).map(({ path, args }) => [path, args] as const),
	...Object.entries(apiExamples).map(
		([path, { args }]) => [path, args] as const,
	),
])('the example of %s is valid', (path, args) => {
	const { input } =
		zerodhaEndpointSchemas[path as keyof typeof zerodhaEndpointSchemas];
	expect(input.safeParse(args).error).toBeUndefined();
});
