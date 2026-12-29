import { easypostEndpointOutputSchemas as outputs } from './endpoints';

// docs.easypost.com and EasyPost SDK v2 test cassettes.
// Keep each response shape and scalar type, replacing identifying values.
const examples = [
	...require('./shipments-response-examples.json'),
	...require('./metadata-response-examples.json'),
	...require('./response-examples.json'),
] as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});
