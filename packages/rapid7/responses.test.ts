import { rapid7EndpointOutputSchemas as outputs } from './endpoints';

// Source URLs are recorded with the fixtures. Sensitive values are masked.
// "fields" assembles vendor property examples following the referenced response schema.
// InsightVM provides complete JSON examples. InsightIDR provides field examples.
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
	if (
		[
			'assets.list',
			'sites.list',
			'scans.list',
			'engines.list',
			'vulnerabilities.list',
		].includes(id)
	)
		expect(parsed).toMatchObject({
			data: expect.arrayContaining([
				expect.objectContaining({
					[id === 'sites.list' ? 'name' : 'id']: expect.anything(),
				}),
			]),
		});
});
