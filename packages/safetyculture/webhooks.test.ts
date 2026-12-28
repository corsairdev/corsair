import { createHash, createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { safetyculture } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

const secret = 'organisation-secret';
const rawBody =
	'{"webhook_id":"1","event":{"event_types":["TRIGGER_EVENT_ACTION_CREATED"]}}';
// Made outside this package with Python's hmac module and the secret above.
const signature =
	'1cf2922c71464c307615705daa1aafb8a483d2efbada2dd4743de45c473e94ab';
const headersFor = (body: string, value?: string) => ({
	'Webhook-Id': 'delivery-1',
	'X-SafetyCulture-Signature':
		value ?? createHmac('sha256', secret).update(body).digest('hex'),
});
const request = (body = rawBody, value = signature) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: headersFor(body, value),
});
// The inspection delivery in Mitti's webhook guide.
const sample = (type: string, data: object = {}) => ({
	webhook_id: '5378baaa-a470-48cc-8f11-ae2893551234',
	version: '3.0.0',
	event: {
		date_triggered: '2023-07-11T23:04:24Z',
		event_types: [
			'TRIGGER_EVENT_INSPECTION',
			'TRIGGER_EVENT_INSPECTION_METADATA',
			type,
		],
		triggered_by: { user: 'user_1', organization: 'org_1' },
	},
	resource: { id: 'audit_047', type: 'INSPECTION' },
	data: {
		details: { note: 'private' },
		media_url: 'https://private.example.org',
		...data,
	},
});

it('accepts a signature made elsewhere and refuses anything else', () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.eventName(request())).toBe('actions.created');
	expect(webhookContract.verify(request(rawBody + ' '), secret)).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	for (const bad of ['', 'abc', signature.slice(2)])
		expect(webhookContract.verify(request(rawBody, bad), secret)).toBe(false);
});
const cases: [string, string][] = [
	['inspections.started', 'TRIGGER_EVENT_INSPECTION_HAS_STARTED'],
	[
		'inspections.completionChanged',
		'TRIGGER_EVENT_INSPECTION_COMPLETED_STATUS',
	],
	[
		'inspections.approvalRequested',
		'TRIGGER_EVENT_INSPECTION_APPROVAL_REQUESTED',
	],
	['inspections.approved', 'TRIGGER_EVENT_INSPECTION_APPROVED'],
	['inspections.archiveChanged', 'TRIGGER_EVENT_INSPECTION_ARCHIVED_STATUS'],
	['inspections.deleted', 'TRIGGER_EVENT_INSPECTION_DELETED_STATUS'],
	['inspections.ownerChanged', 'TRIGGER_EVENT_INSPECTION_OWNER'],
	['actions.created', 'TRIGGER_EVENT_ACTION_CREATED'],
	['actions.statusChanged', 'TRIGGER_EVENT_ACTION_STATUS_UPDATED'],
	['actions.assigneesChanged', 'TRIGGER_EVENT_ACTION_COLLABORATORS_UPDATED'],
	['actions.dueDateChanged', 'TRIGGER_EVENT_ACTION_DATE_DUE_UPDATED'],
	['actions.priorityChanged', 'TRIGGER_EVENT_ACTION_PRIORITY_UPDATED'],
	['actions.deleted', 'TRIGGER_EVENT_ACTION_DELETED'],
	['issues.created', 'TRIGGER_EVENT_INCIDENT_CREATED'],
	['issues.statusChanged', 'TRIGGER_EVENT_INCIDENT_STATUS_UPDATED'],
	['issues.assigneesChanged', 'TRIGGER_EVENT_INCIDENT_COLLABORATORS_UPDATED'],
	['issues.priorityChanged', 'TRIGGER_EVENT_INCIDENT_PRIORITY_UPDATED'],
	['issues.categoryChanged', 'TRIGGER_EVENT_INCIDENT_CATEGORY_UPDATED'],
	['issues.deleted', 'TRIGGER_EVENT_INCIDENT_DELETED'],
	['training.courseEnrolled', 'TRIGGER_EVENT_TRAINING_COURSE_ENROLLED'],
	['training.courseCompleted', 'TRIGGER_EVENT_TRAINING_COURSE_COMPLETED'],
];
it.each(cases)('gives %s its ID and no content', async (name, type) => {
	const [group, action] = name.split('.') as [string, string];
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			safetyculture({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { before, after } } },
			}),
		],
	});
	const delivery = sample(type, { user_id: 'user_2' });
	const body = JSON.stringify(delivery);
	const { response } = await processWebhook(app, headersFor(body), body);
	expect(response).toMatchObject({ success: true });
	expect(after.mock.calls[0][1].data).toEqual({
		event: type,
		deliveryId: 'delivery-1',
		at: '2023-07-11T23:04:24Z',
		id: 'audit_047',
		kind: 'INSPECTION',
		triggeredBy: 'user_1',
		userId: 'user_2',
		organizationId: 'org_1',
		webhookId: '5378baaa-a470-48cc-8f11-ae2893551234',
	});
	const { payload } = before.mock.calls[0]![1];
	expect(
		webhookSchemas[name as keyof typeof webhookSchemas].payload.parse(payload),
	).toEqual(delivery);
	// A forged delivery reaches neither hook.
	await processWebhook(app, headersFor(body + ' '), body);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
it('ignores events it does not know', () => {
	expect(cases.map(([name]) => name).sort()).toEqual(
		Object.keys(webhookSchemas).sort(),
	);
	const other = JSON.stringify(sample('TRIGGER_EVENT_INSPECTION_ITEM_TEXT'));
	expect(webhookContract.eventName(request(other))).toBeNull();
	expect(webhookContract.eventName(request('not json'))).toBeNull();
});

describe('setting itself up', () => {
	const target = 'https://hub.example.org/in/1';
	const mark =
		'@' + createHash('sha256').update(target).digest('hex').slice(0, 16);
	const all = cases.map(([, type]) => type);
	const row = (
		webhook_id: string,
		url = target,
		trigger_events = all,
		enabled = true,
	) => ({
		webhook_id,
		url,
		trigger_events,
		enabled,
	});
	const ctx = { key: 'mock-access' };
	const ask = { target, secret: 'unused', resource: '' };
	const vendor = (
		rows: ReturnType<typeof row>[],
		refuse?: number,
		stuck: string[] = [],
	) => {
		const seen: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			const { pathname } = new URL(String(url));
			if (init?.method !== 'GET') seen.push(init?.method + ' ' + pathname);
			if (refuse) return Response.json({}, { status: refuse });
			if (pathname === '/webhooks/v1/token') {
				// Asking with POST would replace the secret of the whole organization.
				expect(init?.method).toBe('GET');
				return Response.json({ token: secret });
			}
			if (init?.method === 'DELETE') {
				const at = rows.findIndex((r) => pathname.endsWith('/' + r.webhook_id));
				if (at < 0) return Response.json({}, { status: 404 });
				if (stuck.includes(rows[at]!.webhook_id))
					return Response.json({}, { status: 500 });
				rows.splice(at, 1);
				return Response.json({});
			}
			// An organization without webhooks gets {}.
			if (init?.method === 'GET')
				return Response.json(rows.length ? { webhook: rows } : {});
			const { trigger_events, ...sent } = JSON.parse(String(init?.body));
			expect(sent).toEqual({ url: target });
			expect(trigger_events).toEqual(all);
			rows.push(row('new'));
			return Response.json({ webhook: rows.at(-1) });
		});
		return seen;
	};

	it('makes one webhook and gives back the secret of the organization', async () => {
		const seen = vendor([]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: 'new' + mark,
			secret,
		});
		expect(seen).toEqual(['POST /webhooks/v1/webhooks']);
	});
	it('keeps one that works and removes a second one', async () => {
		const seen = vendor([
			row('1'),
			row('2'),
			row('3', 'https://other.example.org'),
		]);
		expect(await webhookContract.subscribe(ctx, ask)).toEqual({
			vendorId: '1' + mark,
			secret,
		});
		expect(seen).toEqual(['DELETE /webhooks/v1/webhooks/2']);
	});
	it('removes later what it could not remove at once', async () => {
		const rows = [row('1'), row('2'), row('3')];
		const stuck = ['2'];
		vendor(rows, undefined, stuck);
		const { vendorId } = await webhookContract.subscribe(ctx, ask);
		expect(rows.map((r) => r.webhook_id)).toEqual(['1', '2']);
		stuck.pop();
		rows.push(row('newer'));
		await webhookContract.unsubscribe(ctx, { vendorId, resource: '' });
		expect(rows.map((r) => r.webhook_id)).toEqual(['newer']);
	});
	it.each([[row('1', target, all, false)], [row('1', target, all.slice(1))]])(
		'replaces one that is off or misses events',
		async (old) => {
			const seen = vendor([old]);
			await webhookContract.subscribe(ctx, ask);
			expect(seen).toEqual([
				'POST /webhooks/v1/webhooks',
				'DELETE /webhooks/v1/webhooks/1',
			]);
		},
	);
	it('says that an administrator is needed', async () => {
		vendor([], 403);
		await expect(webhookContract.subscribe(ctx, ask)).rejects.toMatchObject({
			code: 'needs_admin',
		});
	});
	it('removes only what is on its address, also when it is gone already', async () => {
		const seen = vendor([row('1'), row('2', 'https://other.example.org')]);
		const mine = { vendorId: '1' + mark, resource: '' };
		await webhookContract.unsubscribe(ctx, mine);
		await webhookContract.unsubscribe(ctx, mine);
		expect(seen).toEqual(['DELETE /webhooks/v1/webhooks/1']);
	});
	it('leaves the newer webhook on the same address alone', async () => {
		const seen = vendor([row('2')]);
		await webhookContract.unsubscribe(ctx, {
			vendorId: '1' + mark,
			resource: '',
		});
		expect(seen).toEqual([]);
	});
});
