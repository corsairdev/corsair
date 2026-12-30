import { triplewhaleEndpointOutputSchemas as outputs } from './endpoints';

// Triple Whale v2 OpenAPI (triplewhale.readme.io).
// Keep each response shape and scalar type, replacing identifying values.
// The JSON-encoded empty object is decoded before validation.
const examples = require('./response-examples.json') as {
	id: keyof typeof outputs;
	response: unknown;
}[];
it.each(examples)('parses vendor example $# for $id', ({ id, response }) => {
	expect(outputs[id].parse(response)).toBeDefined();
});

it('allows a journey report without an earliest order date', () => {
	const report = {
		totalForRange: 0,
		count: 0,
		startDate: '2026-01-01',
		endDate: '2026-01-02',
		ordersWithJourneys: [],
		earliestDate: null,
	};
	expect(outputs['reports.customerJourneys'].parse(report)).toEqual(report);
});
