import { generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { fattureincloud } from './index';
import { publicKey } from './public-key';
import { webhookContract, webhookSchemas } from './webhooks';

// The vendor signs with a key only it has, so the tests publish a key of their own.
// The token's parts and claims follow the table in its Notifications page.
const mockPair = generateKeyPairSync('ec', { namedCurve: 'P-256' });
jest.mock('./public-key', () => ({
	get publicKey() {
		return mockPair.publicKey.export({ type: 'spki', format: 'pem' });
	},
}));

const url = 'https://example.com/notifications';
const id = '198:f059b211-24f4-44ab-9859-b1613a9a0712';
const type = 'it.fattureincloud.webhooks.entities.clients.create';
const part = (value: object) =>
	Buffer.from(JSON.stringify(value)).toString('base64url');
function token(changes: object = {}, head: object = {}, key = mockPair) {
	const now = Math.floor(Date.now() / 1000);
	const content =
		part({ typ: 'JWT', alg: 'ES256', ...head }) +
		'.' +
		part({
			jti: id,
			iss: 'https://api-v2.fattureincloud.it',
			exp: now + 3 * 3600,
			sub: 'company:108061',
			aud: [url],
			iat: now,
			aid: 1,
			...changes,
		});
	const signature = sign('sha256', Buffer.from(content), {
		key: key.privateKey,
		dsaEncoding: 'ieee-p1363',
	});
	return content + '.' + signature.toString('base64url');
}
// Both examples come from the vendor's Notifications page.
const binary = (jwt = token()) => ({
	url,
	query: {},
	headers: {
		'user-agent': 'FattureInCloud/API-WEBHOOK',
		'ce-type': type,
		'ce-time': '2023-04-04T12:54:21+02:00',
		'ce-subject': 'company:108061',
		'ce-specversion': '1.0',
		'ce-source': 'https://api-v2.fattureincloud.it',
		'ce-id': id,
		authorization: 'Bearer ' + jwt,
		'content-type': 'application/json',
	},
	rawBody: '{"data":{"ids":[3062300]}}',
});
const structured = (jwt = token()) => ({
	url,
	query: {},
	headers: {
		'user-agent': 'FattureInCloud/API-WEBHOOK',
		authorization: 'Bearer ' + jwt,
		'content-type': 'application/cloudevents+json',
	},
	rawBody: JSON.stringify({
		id,
		source: 'https://api-v2.fattureincloud.it',
		specversion: '1.0',
		type,
		subject: 'company:108061',
		time: '2023-04-04T12:54:21+02:00',
		datacontenttype: 'application/json',
		data: { ids: [3062300] },
	}),
});

it('keeps two tenants that share a path apart', () => {
	const ours = url + '?tenantId=ours';
	const notice = { ...binary(token({ aud: [ours] })), url: '' };
	expect(webhookContract.verify(notice, ours)).toBe(true);
	expect(webhookContract.verify(notice, url + '?tenantId=theirs')).toBe(false);
	expect(webhookContract.verify(notice, url)).toBe(false);
});
it('accepts a signed notice in both layouts', () => {
	expect(webhookContract.verify(binary(), '')).toBe(true);
	expect(webhookContract.verify(structured(), '')).toBe(true);
	expect(webhookContract.eventName(binary())).toBe('entities.clientsCreate');
	expect(webhookContract.eventName(structured())).toBe(
		'entities.clientsCreate',
	);
});
it('refuses a token made for another address, app or time', () => {
	const other = generateKeyPairSync('ec', { namedCurve: 'P-256' });
	for (const jwt of [
		token({ aud: ['https://attacker.example/hook'] }),
		token({ aud: [] }),
		token({ exp: 1 }),
		token({ iss: 'https://example.org' }),
		token({ jti: 'another' }),
		token({ sub: 'company:1' }),
		token({}, { alg: 'none' }),
		token({}, {}, other),
		token().split('.').slice(0, 2).join('.') + '.',
		'',
	])
		expect(webhookContract.verify(binary(jwt), '')).toBe(false);
	expect(
		webhookContract.verify({ ...binary(), url: 'https://other.example' }, ''),
	).toBe(false);
});
it('returns the challenge only for a signed request to this address', () => {
	const ask = (jwt: string) => ({
		url,
		query: {},
		rawBody: '',
		headers: {
			'x-fic-verification-challenge': '292ff90a85ae68be',
			authorization: 'Bearer ' + jwt,
		},
	});
	expect(webhookContract.handshake(ask(token()), '')).toEqual({
		status: 200,
		body: { verification: '292ff90a85ae68be' },
	});
	const { headers, ...rest } = ask(token());
	expect(
		webhookContract.handshake(
			{
				...rest,
				headers: { authorization: headers.authorization },
				query: { 'x-fic-verification-challenge': 'abc' },
			},
			'',
		),
	).toEqual({ status: 200, body: { verification: 'abc' } });
	expect(webhookContract.handshake(ask(token({ aud: 'x' })), '')).toEqual({
		status: 401,
	});
	expect(webhookContract.handshake(binary(), '')).toBeNull();
});
it('ignores an event type it does not know', () => {
	const request = binary();
	expect(
		webhookContract.eventName({
			...request,
			headers: { ...request.headers, 'ce-type': 'it.other.create' },
		}),
	).toBeNull();
});
it('passes IDs to a hook only after the check', async () => {
	const before = jest.fn(async (ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			fattureincloud({
				webhookSecret: url,
				webhookHooks: { entities: { clientsCreate: { before, after } } },
			}),
		],
	});
	const { headers, rawBody } = binary();
	const { response } = await processWebhook(client, headers, rawBody);
	expect(response?.success).toBe(true);
	expect(after.mock.calls[0][1].data).toEqual({
		id,
		companyId: '108061',
		time: '2023-04-04T12:54:21+02:00',
		ids: [3062300],
	});
	const { payload } = before.mock.calls[0]![1];
	expect(payload).toEqual(JSON.parse(rawBody));
	const published = webhookSchemas['entities.clientsCreate'].payload;
	expect(published.parse(payload)).toEqual(payload);
	await processWebhook(
		client,
		{ ...headers, authorization: 'Bearer ' + token({ aud: 'x' }) },
		rawBody,
	);
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
it('publishes a usable key', () => {
	expect(publicKey).toContain('BEGIN PUBLIC KEY');
	const real = jest.requireActual('./public-key').publicKey;
	expect(real).toContain('BEGIN PUBLIC KEY');
	expect(real).not.toBe(publicKey);
});
