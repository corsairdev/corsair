import { tenableEndpointOutputSchemas as outputs } from './endpoints';

// Source URLs are recorded with the fixtures. Sensitive values are masked.
// "fields" assembles vendor property examples following the referenced response schema.
// Includes every success example for the supported Vulnerability Management paths.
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
	if (id.toLowerCase().endsWith('remediation'))
		expect(parsed).toMatchObject({ info: { solution: expect.any(String) } });
});

it('keeps new remediation fields and accepts empty info', () => {
	for (const info of [{}, { newField: 'value' }])
		expect(outputs['findings.remediation'].parse({ info })).toEqual({ info });
});
