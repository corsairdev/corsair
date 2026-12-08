import { createHmac } from 'node:crypto';
import type { CallRailContext } from './index';
import fixture from './signed-fixture.json';
import {
	callrailWebhooksNested,
	matchCallRailTenant,
	verifyCallRailSignature,
} from './webhooks';

const context = { key: fixture.testKey, options: {} } as CallRailContext;

it('verifies the published CallRail Signature-256 vector', () => {
	expect(
		verifyCallRailSignature(
			fixture.body,
			fixture.signature256,
			fixture.testKey,
		),
	).toBe(true);
	expect(
		verifyCallRailSignature(
			fixture.body + '\n',
			fixture.signature256,
			fixture.testKey,
		),
	).toBe(false);
});

function delivery(body: Record<string, unknown>) {
	const rawBody = JSON.stringify(body);
	const headers = {
		'signature-256': createHmac('sha256', fixture.testKey)
			.update(rawBody)
			.digest('base64'),
	};
	return { body, payload: body, rawBody, headers };
}
const company = { company_id: 155920786 };
it.each([
	[
		callrailWebhooksNested.calls.received,
		{ ...company, id: 'CAL123', call_type: 'inbound' },
	],
	[
		callrailWebhooksNested.calls.modified,
		{ ...company, id: 'CAL123', changes: ['note'] },
	],
	[
		callrailWebhooksNested.messages.received,
		{ ...company, message_type: 'sms', content: 'Hello' },
	],
	[
		callrailWebhooksNested.messages.sent,
		{ ...company, message_type: 'sms', content: 'Hello', agent: null },
	],
	[
		callrailWebhooksNested.forms.submitted,
		{ ...company, form_data: [], form_url: 'https://example.com' },
	],
	[
		callrailWebhooksNested.assist.completed,
		{ ...company, last_interaction_type: 'Call', answers: [] },
	],
] as const)(
	'verifies a delivery and omits recording and transcript details',
	async (handler, body) => {
		const request = delivery({
			...body,
			recording: 'https://example.com/audio',
			transcription: 'private speech',
			details: { call_summary: 'private details', kept: 'detail' },
		});
		expect(handler.match(request)).toBe(true);
		expect(matchCallRailTenant(request)).toEqual({
			linkType: 'company_id',
			externalId: '155920786',
		});
		await expect(handler.handler(context, request)).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: { ...body, details: { kept: 'detail' } },
		});
		await expect(
			handler.handler(context, { ...request, rawBody: '{}' }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('honors Hub verification and rejects stale direct delivery timestamps', async () => {
	const body = {
		...company,
		call_type: 'inbound',
		timestamp: '2018-02-19 18:41:00',
	};
	const request = delivery(body);
	await expect(
		callrailWebhooksNested.calls.received.handler(context, request),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await expect(
		callrailWebhooksNested.calls.received.handler(
			{ ...context, key: '' },
			{ ...request, headers: {}, hubVerified: true },
		),
	).resolves.toMatchObject({ success: true, data: body });
});

it('routes a text callback using the COM-prefixed company resource identifier', () => {
	const resource = 'COM8154748ae6bd4e278a7cddd38a662f4f';
	const request = delivery({
		company_resource_id: resource,
		message_type: 'sms',
	});
	expect(matchCallRailTenant(request)).toEqual({
		linkType: 'company_resource_id',
		externalId: resource,
	});
});

it('accepts signed modifications to an older call', async () => {
	const body = {
		...company,
		id: 'CAL123',
		timestamp: '2018-02-19 18:41:00',
		changes: ['note'],
	};
	await expect(
		callrailWebhooksNested.calls.modified.handler(context, delivery(body)),
	).resolves.toMatchObject({ success: true, statusCode: 200, data: body });
});
