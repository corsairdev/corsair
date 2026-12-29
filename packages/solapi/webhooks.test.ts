import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { solapi } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The three deliveries in SOLAPI's webhook guide.
const samples = {
	'SINGLE-REPORT': [
		{
			messageId: 'M4V202212291118233WFNUDAXMX1A001',
			groupId: 'G4V20221229111823FFGLDPAQEP3FF86',
			type: 'ATA',
			to: '01000000001',
			from: '029302266',
			statusCode: '4000',
			statusMessage: '수신 완료',
			dateProcessed: '2022-12-29T02:18:40.713Z',
			dateReported: '2022-12-29T02:18:45.000Z',
			dateReceived: '2022-12-29T02:18:44.000Z',
			networkCode: '90901',
			customFields: { name: '홍길동' },
		},
	],
	'GROUP-REPORT': [
		{
			groupId: 'G4V20221229111612XSXKODV6QRNJTJ5',
			accountId: '111111111111',
			apiVersion: '4',
			status: 'COMPLETE',
			count: {
				total: 1,
				sentTotal: 1,
				sentFailed: 0,
				sentSuccess: 1,
				sentPending: 0,
				sentReplacement: 0,
				refund: 0,
				registeredFailed: 0,
				registeredSuccess: 1,
			},
			countForCharge: {
				sms: {},
				lms: {},
				mms: {},
				ata: { '82': 1 },
				cta: {},
				cti: {},
				nsa: {},
				rcs_sms: {},
				rcs_lms: {},
				rcs_mms: {},
				rcs_tpl: {},
			},
			balance: { requested: 8, replacement: 0, refund: 0, sum: 8 },
			point: { requested: 0, replacement: 0, refund: 0, sum: 0 },
			dateSent: '2022-12-29T02:16:16.813Z',
			dateCompleted: '2022-12-29T02:16:21.683Z',
		},
	],
	'FAX-RECEIVE': [
		{
			statusCode: '4000',
			fileId: 'ST01FZ230414025210521Z1IazzVahab',
			url: 'https://cool-storage.s3.ap-northeast-2.amazonaws.com/486/ST01FZ230414025210521Z1IazzVabcd',
			from: '020000001',
			to: '030309351234',
			pageCount: 2,
			dateReceived: '2023-04-14T01:22:25.000Z',
		},
	],
};
const secret = 'my-webhook-secret';
// SOLAPI's signing key: the SHA-1 of that secret, in hex.
const signingKey = '1c7b518f7e40f7aca065995f0f1ecb69661b1d39';
// Made outside this package with Python's hmac module, at this time.
const signedAt = 1772000000;
const rawBody = JSON.stringify(samples['SINGLE-REPORT']);
const signature =
	't=1772000000,v1=d6a55fd116d6a953cbb195a3b6731cb2841bca7c503ffe9710531abcc9a4f0e2';
const headers = (event: string, value: string) => ({
	'content-type': 'application/json',
	'x-solapi-event-name': event,
	'x-solapi-signature': value,
});
const sign = (body: string, seconds = Math.floor(Date.now() / 1000)) =>
	't=' +
	seconds +
	',v1=' +
	createHmac('sha256', signingKey)
		.update(seconds + '.' + body)
		.digest('hex');
const request = (
	body = rawBody,
	value = sign(body),
	event = 'SINGLE-REPORT',
) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: headers(event, value),
});
afterEach(() => jest.useRealTimers());

it('accepts a signature made elsewhere, for five minutes', () => {
	const at = (seconds: number) =>
		jest.useFakeTimers({ now: (signedAt + seconds) * 1000 });
	at(10);
	expect(webhookContract.verify(request(rawBody, signature), secret)).toBe(
		true,
	);
	at(301);
	expect(webhookContract.verify(request(rawBody, signature), secret)).toBe(
		false,
	);
	at(-301);
	expect(webhookContract.verify(request(rawBody, signature), secret)).toBe(
		false,
	);
});
it('refuses a changed body, another secret and a missing signature', () => {
	const good = sign(rawBody);
	const changed = rawBody.replace('4000', '3000');
	expect(webhookContract.verify(request(changed, good), secret)).toBe(false);
	expect(webhookContract.verify(request(), 'other')).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	for (const bad of ['', 'v1=abc', good.replace('v1=', 'v0='), 't=,v1='])
		expect(webhookContract.verify(request(rawBody, bad), secret)).toBe(false);
	// The older header is only a hash of the secret, so it proves nothing.
	const legacy = {
		...request(),
		headers: {
			'x-solapi-event-name': 'SINGLE-REPORT',
			'x-solapi-secret': signingKey,
		},
	};
	expect(webhookContract.verify(legacy, secret)).toBe(false);
});
it.each([
	[
		'messages',
		'reported',
		'SINGLE-REPORT',
		{
			messageId: 'M4V202212291118233WFNUDAXMX1A001',
			groupId: 'G4V20221229111823FFGLDPAQEP3FF86',
			messageType: 'ATA',
			statusCode: '4000',
		},
	],
	[
		'groups',
		'reported',
		'GROUP-REPORT',
		{
			groupId: 'G4V20221229111612XSXKODV6QRNJTJ5',
			status: 'COMPLETE',
			total: 1,
			delivered: 1,
			failed: 0,
		},
	],
	[
		'faxes',
		'received',
		'FAX-RECEIVE',
		{ fileId: 'ST01FZ230414025210521Z1IazzVahab', pageCount: 2 },
	],
] as const)(
	'gives %s.%s its IDs and no phone number',
	async (group, action, event, expected) => {
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				solapi({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const body = JSON.stringify(samples[event]);
		const name = (group + '.' + action) as keyof typeof webhookSchemas;
		expect(webhookContract.eventName(request(body, '', event))).toBe(name);
		const { response } = await processWebhook(
			app,
			headers(event, sign(body)),
			body,
		);
		expect(response).toMatchObject({ success: true });
		const { data } = after.mock.calls[0][1];
		expect(data).toMatchObject({ reports: [expected] });
		expect(JSON.stringify(data)).not.toMatch(/"0\d{8,}"|https?:|홍길동/);
		const { payload } = before.mock.calls[0]![1];
		expect(payload).toEqual(samples[event]);
		expect(webhookSchemas[name].payload.parse(payload)).toEqual(payload);
		await processWebhook(app, headers(event, sign(body + ' ')), body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);
it('keeps every report of a delivery and drops what it does not know', () => {
	const two = JSON.stringify([
		...samples['SINGLE-REPORT'],
		{ messageId: 'M2', statusCode: '3040' },
	]);
	expect(webhookContract.eventName(request(two))).toBe('messages.reported');
	expect(webhookContract.eventName(request(two, '', 'NEW-REPORT'))).toBeNull();
	expect(webhookContract.eventName(request('[]'))).toBeNull();
	// The name of the event isn't signed. Rows of another kind don't pass for it.
	for (const event of ['GROUP-REPORT', 'FAX-RECEIVE'])
		expect(webhookContract.eventName(request(two, '', event))).toBeNull();
});
