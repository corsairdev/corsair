import { knowbe4EndpointOutputSchemas as outputs } from './endpoints';

// Source URLs are recorded with the fixtures. Sensitive values are masked.
// "fields" assembles vendor property examples following the referenced response schema.
// The Reporting spec provides field examples only. Keep its documented single-record and array shapes.
const examples: Array<{
	id: keyof typeof outputs;
	kind: 'response' | 'fields';
	status: number;
	// Treat vendor JSON as untrusted until the matching schema validates it.
	body: unknown;
}> = require('./fixtures/responses.json');

it.each(examples)('$id $status $kind example $#', ({ id, body }) => {
	const parsed = outputs[id].parse(body);
	expect(parsed).toBeDefined();
	if (id === 'users.list')
		expect(parsed).toEqual([
			expect.objectContaining({ current_risk_score: expect.any(Number) }),
		]);
});
