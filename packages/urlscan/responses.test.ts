import { urlscanEndpointOutputSchemas as outputs } from './endpoints';

// Source URLs are recorded with the fixtures. Sensitive values are masked.
// "fields" assembles vendor property examples following the referenced response schema.
// Saved searches and subscriptions use component field examples. No example for the malicious lookups or history.
const examples: Array<{
	id: keyof typeof outputs;
	kind: 'response' | 'fields';
	status: number;
	// Treat vendor JSON as untrusted until the matching schema validates it.
	body: unknown;
}> = require('./fixtures/responses.json');

it.each(examples)('$id $status $kind example %#', ({ id, body }) => {
	const parsed = outputs[id].parse(body);
	expect(parsed).toBeDefined();
	if (id === 'results.get') expect(parsed).not.toHaveProperty('data');
});
