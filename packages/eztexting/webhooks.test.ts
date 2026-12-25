import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { eztexting } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = 'a-long-random-string';
// Two payloads from https://developers.eztexting.com/docs/webhooks and a contact with the fields it lists.
const examples: Record<string, object> = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
);
const deliveries: [string, string, object][] = [
	[
		'inbound',
		'messages.received',
		{
			deliveryId: '15551234567:2026-11-05T19:02:11.408+00:00',
			contactNumber: '15551234567',
			userNumber: '18885550199',
			message: {
				text: 'Hi, I never received my order',
				replyToId: '128461504003',
				optOut: false,
			},
		},
	],
	[
		'optIn',
		'keywords.optedIn',
		{ contactNumber: '15551234567', userNumber: '313131', keyword: 'JOIN' },
	],
	[
		'contact',
		'contacts.created',
		{
			contactNumber: '15551234567',
			contact: { firstName: 'Jane', source: '4', groups: [{ name: 'VIP' }] },
		},
	],
];
const sign = (rawBody: string) => ({
	'x-signature-256': createHmac('sha256', secret)
		.update(rawBody)
		.digest('base64'),
});
const asRequest = (rawBody: string, headers: Record<string, string>) => ({
	headers,
	rawBody,
	query: {},
	url: 'https://example.org',
});

it("accepts the vendor's own test vector", async () => {
	const rawBody =
		'{"id":"128461504003","type":"inbound_text.received","fromNumber":"15551234567","toNumber":"18885550199","message":"Thanks, got it!","received":"2026-11-05T18:26:42.117Z","optIn":false,"optOut":false}';
	const headers = {
		'x-signature-256': 'mMwnBtaKRt9Ufa3/WSqCAsjqx84zdB1iS3aLou4Wqbg=',
	};
	expect(await contract.verify(asRequest(rawBody, headers), secret)).toBe(true);
});

it.each(deliveries)('verifies and reads %s', async (example, name, data) => {
	const [group, action] = name.split('.');
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			eztexting({
				webhookSecret: secret,
				webhookHooks: { [group!]: { [action!]: { before, after } } },
			}),
		],
	});
	const rawBody = JSON.stringify(examples[example]);
	const headers = sign(rawBody);
	const request = asRequest(rawBody, headers);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(name);
	expect(
		await contract.verify({ ...request, rawBody: rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(request, 'other')).toBe(false);
	expect(await contract.verify({ ...request, headers: {} }, secret)).toBe(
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
	for (const body of [{ type: 'message.sent' }, { phoneNumber: '1' }, []])
		expect(contract.eventName(asRequest(JSON.stringify(body), {}))).toBeNull();
});

describe('webhook setup', () => {
	const key = JSON.stringify({ keyId: 'id', key: 'secret' });
	const target = 'https://example.org/receiver';
	const types = ['inbound_text.received', 'keyword.opt_in', 'contact.created'];
	const request = { target, secret: 'proposed', resource: '' };
	const mock = jest.spyOn(globalThis, 'fetch');
	type Hook = {
		id: string;
		type: string;
		callbackUrl: string;
		secret?: string;
	};
	// A small copy of the account's webhooks.
	let stored: Hook[];
	let calls: string[];
	let next: number;
	const theirs = {
		id: '1',
		type: 'inbound_text.received',
		callbackUrl: 'https://crm.example/hook',
		secret: 'theirs',
	};
	beforeEach(() => {
		stored = [theirs];
		calls = [];
		next = 10;
		mock.mockReset().mockImplementation(async (input, init) => {
			const url = new URL(String(input));
			if (init?.method === 'POST') {
				const id = String(next++);
				stored.push({ id, ...JSON.parse(String(init.body)) });
				calls.push('add ' + id);
				return Response.json({ id }, { status: 201 });
			}
			if (init?.method === 'DELETE') {
				const id = url.pathname.split('/').pop();
				stored = stored.filter((item) => item.id !== id);
				calls.push('drop ' + id);
				return Response.json({});
			}
			return Response.json({
				content: url.searchParams.get('page') === '0' ? stored : [],
			});
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const ours = () => stored.filter((item) => item.callbackUrl === target);

	it('adds one webhook for each event and does nothing the second time', async () => {
		expect(await contract.subscribe!({ key }, request)).toEqual({
			vendorId: target,
		});
		expect(ours().map((item) => [item.type, item.secret])).toEqual(
			types.map((type) => [type, 'proposed']),
		);
		calls = [];
		await contract.subscribe!({ key }, request);
		expect(calls).toEqual([]);
		expect(stored).toContain(theirs);
	});

	it('adds the new webhook before it removes one with another secret', async () => {
		const old = { type: types[0]!, callbackUrl: target, secret: 'old' };
		stored.push({ id: '5', ...old });
		await contract.subscribe!({ key }, request);
		expect(calls).toEqual(['add 10', 'add 11', 'add 12', 'drop 5']);
	});

	it('removes only its own webhooks', async () => {
		const old = 'https://example.org/old';
		stored.push({ id: '5', type: types[0]!, callbackUrl: old });
		await contract.subscribe!(
			{ key },
			{ ...request, current: { vendorId: old } },
		);
		expect(stored.some((item) => item.id === '5')).toBe(false);
		await contract.unsubscribe!({ key }, { vendorId: target, resource: '' });
		expect(stored).toEqual([theirs]);
	});

	it('changes nothing when the old address cannot be read', async () => {
		const answer = mock.getMockImplementation()!;
		let reads = 0;
		mock.mockImplementation(async (input, init) =>
			init?.method === 'GET' && ++reads > 2
				? Response.json({}, { status: 500 })
				: answer(input, init),
		);
		await expect(
			contract.subscribe!(
				{ key },
				{ ...request, current: { vendorId: 'https://example.org/old' } },
			),
		).rejects.toThrow();
		expect(calls).toEqual([]);
	});

	it('says which scope the key needs', async () => {
		mock.mockResolvedValue(Response.json({}, { status: 403 }));
		await expect(contract.subscribe!({ key }, request)).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'webhooks:read',
		});
		mock.mockImplementation(async (_, init) =>
			init?.method === 'GET'
				? Response.json({ content: [] })
				: Response.json({}, { status: 403 }),
		);
		await expect(contract.subscribe!({ key }, request)).rejects.toMatchObject({
			code: 'missing_scope',
			scope: 'webhooks:write',
		});
	});

	it('never calls a removal done when the list is too long to check', async () => {
		mock.mockImplementation(async () => Response.json({ content: [theirs] }));
		await expect(
			contract.unsubscribe!({ key }, { vendorId: target, resource: '' }),
		).rejects.toThrow('more webhooks');
	});
});
