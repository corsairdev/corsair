import type { DynatraceContext } from './index';
import { dynatraceWebhooks, matchDynatraceWebhook } from './webhooks';

// Dynatrace's published problem notification test payload.
const notification = {
	ImpactedEntities: [
		{ type: 'HOST', name: 'MyHost1', entity: 'HOST-XXXXXXXXXXXXX' },
		{ type: 'SERVICE', name: 'MyService1', entity: 'SERVICE-XXXXXXXXXXXXX' },
	],
	ImpactedEntity: 'MyHost1, MyService1',
	PID: '99999',
	ProblemDetailsHTML:
		'<h1>Dynatrace problem notification test run details</h1>',
	ProblemDetailsJSON: { ID: '99999' },
	ProblemID: '999',
	ProblemImpact: 'INFRASTRUCTURE',
	ProblemTitle: 'Dynatrace problem notification test run',
	'Problem URL': 'https://example.com',
	State: 'OPEN',
	Tags: 'testtag1, testtag2',
};

it('authenticates the documented problem test notification and returns every field', async () => {
	const headers = { authorization: 'Bearer test-alert-token' };
	const delivery = { headers, body: notification };
	const context = { key: 'test-alert-token' } as DynatraceContext;
	expect(matchDynatraceWebhook(delivery)).toBe(true);
	await expect(
		dynatraceWebhooks.problems.changed.handler(context, {
			headers,
			payload: notification,
		}),
	).resolves.toEqual({ success: true, data: notification });
	await expect(
		dynatraceWebhooks.problems.changed.handler(
			{ ...context, key: 'another-tenant-token' },
			{ headers, payload: notification },
		),
	).resolves.toMatchObject({ statusCode: 401 });
	const verified = await dynatraceWebhooks.problems.changed.handler(
		{} as DynatraceContext,
		{
			headers: {},
			payload: notification,
			hubVerified: true,
		},
	);
	expect(verified).toMatchObject({ success: true, data: notification });
	expect(verified.statusCode ?? 200).toBe(200);
});
