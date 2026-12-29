import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { knock } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const before = jest.fn((ctx, args) => ({ ctx, args }));
const after = jest.fn();
const plugin = knock({
	webhookSecret: secret,
	webhookHooks: {
		events: Object.fromEntries(
			Object.values(events).map((v) => [v.split('.')[1]!, { before, after }]),
		),
	},
});
const contract = plugin.webhookContract!;
const client = createCorsair({ plugins: [plugin] });
it.each(Object.entries(events))(
	'verifies %s and dispatches %s without customer content',
	async (event, action) => {
		const rawBody = JSON.stringify({
			__typename: 'Event',
			type: event,
			created_at: '2026-01-31T17:12:59.958Z',
			data: {
				id: event.startsWith('workflow_recipient_run.') ? 'run_1' : 'msg_1',
				key: 'welcome.01',
				branch: { slug: 'main' },
				source: event.startsWith('message.')
					? { workflow_run_id: 'run_1' }
					: undefined,
			},
			event_data: { commit_id: 'c-1', failure_details: 'sensitive' },
		});
		const t = Date.now();
		const headers = {
			'x-knock-signature':
				't=' +
				t +
				',s=' +
				createHmac('sha256', secret)
					.update(t + '.' + rawBody)
					.digest('base64'),
		};
		expect(
			webhookSchemas[action]!.payload.safeParse(JSON.parse(rawBody)).success,
		).toBe(true);
		const req = {
			headers,
			rawBody,
			url: 'https://example.org/hook',
			query: {},
		};
		expect(await contract.verify(req, secret)).toBe(true);
		expect(
			await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
		).toBe(false);
		expect(await contract.verify(req, secret + 'x')).toBe(false);
		expect(contract.eventName(req)).toBe(action);
		before.mockClear();
		after.mockClear();
		const result = await processWebhook(client, headers, rawBody);
		expect(result).toMatchObject({ action, response: { success: true } });
		expect(after).toHaveBeenCalledTimes(1);
		expect(before.mock.calls[0]?.[1].rawBody).toBeUndefined();
		const delivered = after.mock.calls[0]?.[1].data;
		expect(delivered).toEqual(before.mock.calls[0]?.[1].payload);
		expect(delivered).toMatchObject({
			key: 'welcome.01',
			branch: 'main',
			commitId: 'c-1',
		});
		if (event.startsWith('message.'))
			expect(delivered).toMatchObject({
				messageId: 'msg_1',
				workflowRunId: 'run_1',
			});
		if (event.startsWith('workflow_recipient_run.')) {
			expect(delivered.workflowRunId).toBeUndefined();
			expect(delivered.resourceId).toBe('run_1');
		}
		expect(JSON.stringify(delivered)).not.toContain('sensitive');
	},
);
