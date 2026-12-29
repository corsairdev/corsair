import { crowdstrikeEndpointOutputSchemas as outputs } from './endpoints';

// Source URLs are recorded with the fixtures. Sensitive values are masked.
// "fields" assembles vendor property examples following the referenced response schema.
// Read examples are bare resource arrays. PerformActionV2 covers both actions.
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
});

it('rejects a failed action even with an affected resource', () => {
	expect(
		outputs['hosts.contain'].safeParse({
			resources: [{ id: 'host' }],
			errors: [{ code: 403 }],
		}).success,
	).toBe(false);
});
