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

it.each(['training.campaigns', 'training.campaign'] as const)(
	'%s omits policy links and retains nested reporting fields',
	(id) => {
		const body = examples.find((example) => example.id === id)?.body;
		expect(JSON.stringify(body)).toContain('"policy_url"');
		const parsed = outputs[id].parse(body);
		expect(JSON.stringify(parsed)).not.toContain('"policy_url"');
		const campaign = Array.isArray(parsed) ? parsed[0] : parsed;
		expect(campaign).toMatchObject({
			content: [[{ store_purchase_id: 7 }, { policy_id: 142 }]],
		});
	},
);

it('omits policy links from flat content in a campaign list', () => {
	const result = outputs['training.campaigns'].parse([
		{
			campaign_id: 1,
			name: 'Training',
			content: [{ policy_id: 2, policy_url: 'https://example.org/policy' }],
		},
	]);
	expect(result).toEqual([
		{ campaign_id: 1, name: 'Training', content: [{ policy_id: 2 }] },
	]);
});
