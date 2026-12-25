import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { sendblue } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'fixture-secret';
// Deliveries printed in https://docs.sendblue.com/getting-started/webhooks/ and its sister pages.
const examples: Record<string, object> = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
);
const deliveries: [string, string, object][] = [
	[
		'receive',
		'messages.received',
		{
			deliveryId: '99DCC379-DD76-4712-BA65-11EFB33B8CD6',
			number: '+19998887777',
			sendblueNumber: '+15122164639',
			message: {
				handle: '99DCC379-DD76-4712-BA65-11EFB33B8CD6',
				text: 'Hello!',
				from: '+19998887777',
				replyToHandle: '2F172CD8-C082-4A54-B9B3-D5B78CF4D0C3',
				groupId: undefined,
			},
		},
	],
	[
		'location',
		'messages.received',
		{ message: { type: 'location', location: { latitude: 37.331413 } } },
	],
	[
		'outbound',
		'messages.statusChanged',
		{
			deliveryId: '5a17319e-cbcf-443e-897e-d8b0c04b1b09:SENT',
			status: 'SENT',
			number: '+19998887777',
			sendblueNumber: '+18649820355',
		},
	],
	[
		'typing',
		'typing.changed',
		{ typing: true, number: '+14155551234', sendblueNumber: '+19175551234' },
	],
	[
		'call_log',
		'calls.logged',
		{
			deliveryId: 'cs_abc123def456',
			number: '+15559876543',
			call: { disposition: 'connected', duration: 120 },
		},
	],
	[
		'voicemail',
		'calls.received',
		{
			deliveryId: 'inbound-call-CA0123456789abcdef0123456789abcdef',
			number: '+15551234567',
			sendblueNumber: '+15559876543',
			call: {
				answered: false,
				voicemail: {
					duration: 14,
					transcript: 'Hi, this is Dana, please call me back about the quote.',
				},
			},
		},
	],
	[
		'profile',
		'profiles.updated',
		{
			sendblueNumber: '+14155551234',
			profile: { displayName: 'Ada Lovelace' },
		},
	],
	['profileFailed', 'profiles.updateFailed', { errorCode: 'photo_rejected' }],
];
const now = () => Math.floor(Date.now() / 1000);
// The vendor's sample: HMAC-SHA256 of "timestamp.body", as hex.
const headersFor = (rawBody: string, time = now()) => ({
	'x-sendblue-signature':
		`t=${time},v1=` +
		createHmac('sha256', secret).update(`${time}.${rawBody}`).digest('hex'),
});

it.each(deliveries)('verifies and reads %s', async (example, name, data) => {
	const [group, action] = name.split('.');
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			sendblue({
				webhookSecret: secret,
				webhookHooks: { [group!]: { [action!]: { before, after } } },
			}),
		],
	});
	const rawBody = JSON.stringify(examples[example]);
	const headers = headersFor(rawBody);
	const request = { headers, rawBody, query: {}, url: 'https://example.org' };
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	expect(
		await contract.verify({ ...request, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(request, 'other')).toBe(false);
	const stale = headersFor(rawBody, now() - 301);
	expect(await contract.verify({ ...request, headers: stale }, secret)).toBe(
		false,
	);
	const result = await processWebhook(app, headers, rawBody);
	// The published schema describes exactly what a before hook gets.
	const { payload: got } = before.mock.calls[0]![1];
	expect(webhookSchemas[name!]!.payload.strict().parse(got)).toEqual(got);
	expect(result.response).toMatchObject({ success: true });
	expect(after.mock.calls[0]?.[1]).toMatchObject({ data });
});

it('leaves out events it does not know', () => {
	for (const body of [{ event_type: 'line_blocked' }, { phone: '+1' }, []])
		expect(
			contract.eventName({
				headers: {},
				rawBody: JSON.stringify(body),
				query: {},
				url: '',
			}),
		).toBeNull();
});

describe('webhook setup', () => {
	const key = JSON.stringify({ keyId: 'id', key: 'secret' });
	const target = 'https://example.org/receiver';
	const types = [
		'receive',
		'outbound',
		'typing_indicator',
		'call_log',
		'inbound_call',
		'contact_profile',
	];
	const request = { target, secret: 'proposed', resource: '' };
	const mock = jest.spyOn(globalThis, 'fetch');
	// A small copy of the account's webhook settings.
	let signingMode: string;
	let stored: Record<
		string,
		(string | { url: string; secret?: string; sendblue_numbers?: string[] })[]
	>;
	const urlOf = (item: string | { url: string }) =>
		typeof item === 'string' ? item : item.url;
	beforeEach(() => {
		stored = {};
		signingMode = 'raw_body_sha256';
		mock.mockReset().mockImplementation(async (_, init) => {
			if (init?.method !== 'GET') {
				const { type, webhooks } = JSON.parse(String(init?.body));
				const list = stored[type] ?? [];
				stored[type] =
					init?.method === 'POST'
						? [...list, ...webhooks]
						: list.filter((item) => !webhooks.includes(urlOf(item)));
			}
			return Response.json({
				status: 'OK',
				webhooks: { ...stored, globalSecret: 'theirs', signingMode },
			});
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const changes = () =>
		mock.mock.calls.filter(([, init]) => init?.method !== 'GET').length;

	it('adds its address to each event type and leaves the others alone', async () => {
		stored.receive = ['https://crm.example/hook'];
		expect(await contract.subscribe!({ key }, request)).toEqual({
			vendorId: target,
		});
		expect(stored.receive).toEqual([
			'https://crm.example/hook',
			{ url: target, secret: 'proposed' },
		]);
		expect(Object.keys(stored).sort()).toEqual([...types].sort());
	});

	it('sets up an account in either signing mode, because both get the signature header', async () => {
		signingMode = 'legacy';
		await contract.subscribe!({ key }, request);
		expect(Object.keys(stored).sort()).toEqual([...types].sort());
		const rawBody = JSON.stringify(examples.receive);
		const query = {};
		const url = target;
		// The older header alone is no proof, because it does not cover the body.
		const old = { 'sb-signing-secret': secret };
		const both = { ...old, ...headersFor(rawBody) };
		expect(
			await contract.verify({ headers: both, rawBody, query, url }, secret),
		).toBe(true);
		expect(
			await contract.verify({ headers: old, rawBody, query, url }, secret),
		).toBe(false);
	});

	it('finishes a setup that stopped halfway without touching what already works', async () => {
		stored.receive = [{ url: target, secret: 'proposed' }];
		stored.outbound = [target];
		stored.call_log = [{ url: target, secret: 'old' }];
		stored.inbound_call = [
			{ url: target, secret: 'proposed', sendblue_numbers: ['+14155550100'] },
		];
		expect(await contract.subscribe!({ key }, request)).toEqual({
			vendorId: target,
		});
		for (const type of types)
			expect(stored[type]).toEqual([{ url: target, secret: 'proposed' }]);
		const removed = mock.mock.calls.flatMap(([, init]) =>
			init?.method === 'DELETE' ? [JSON.parse(String(init.body)).type] : [],
		);
		expect(removed).toEqual(['outbound', 'call_log', 'inbound_call']);
		const before = changes();
		await contract.subscribe!({ key }, request);
		expect(changes()).toBe(before);
	});

	it('removes a replaced address after the new one works, and only that', async () => {
		const old = 'https://example.org/old';
		stored.receive = ['https://crm.example/hook', { url: old, secret: 'x' }];
		await contract.subscribe!(
			{ key },
			{ ...request, current: { vendorId: old } },
		);
		expect(stored.receive).toEqual([
			'https://crm.example/hook',
			{ url: target, secret: 'proposed' },
		]);
		await contract.unsubscribe!({ key }, { vendorId: target, resource: '' });
		expect(stored.receive).toEqual(['https://crm.example/hook']);
		expect(stored.outbound).toEqual([]);
	});
});
