// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { facebookleadads } from './index';

const appSecret = randomBytes(32).toString('hex');
const verifyToken = randomBytes(32).toString('hex');
const pageId = '153125381133';
const secret = JSON.stringify({ appSecret, verifyToken, pageId });
const contract = facebookleadads().webhookContract!;
const url = 'https://example.com/hooks/leadgen';
// Page webhook from Meta's Webhooks for Leads guide, with consistent Page IDs.
const values = [123123123123, '123123123124'].map((leadgen_id) => ({
	field: 'leadgen',
	value: {
		leadgen_id,
		page_id: 153125381133,
		form_id: '12312312312',
		adgroup_id: '12312312312',
		ad_id: '12312312312',
		created_time: 1440120384,
	},
}));
const event = {
	object: 'page',
	entry: [{ id: pageId, time: 1438292065, changes: values }],
};
function sign(body: unknown) {
	const rawBody = JSON.stringify(body, null, 2);
	const signature = createHmac('sha256', appSecret)
		.update(rawBody)
		.digest('hex');
	return {
		url,
		rawBody,
		headers: { 'x-hub-signature-256': 'sha256=' + signature },
		query: {},
	};
}
it('checks exact signed bytes and delivers only the identifiers and timestamps of both leads', async () => {
	const request = sign({
		...event,
		extra: 'private',
		entry: event.entry.map((e) => ({
			...e,
			changes: e.changes.map((c) => ({
				...c,
				value: { ...c.value, field_data: ['private'], access_token: 'private' },
			})),
		})),
	});
	expect(await contract.verify(request, secret)).toBe(true);
	expect(
		facebookleadads().pluginWebhookMatcher?.({
			headers: request.headers,
			body: JSON.parse(request.rawBody),
		}),
	).toBe(true);
	expect(contract.eventName(request)).toBe('leads.created');
	const after = jest.fn();
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const webhookHooks = { leads: { created: { before, after } } };
	const app = createCorsair({
		plugins: [facebookleadads({ webhookSecret: secret, webhookHooks })],
	});
	const delivery = await processWebhook(
		app,
		{ 'X-Hub-Signature-256': request.headers['x-hub-signature-256'] },
		request.rawBody,
		undefined,
		{ plugin: 'facebookleadads' },
	);
	expect(delivery).toMatchObject({
		plugin: 'facebookleadads',
		action: 'leads.created',
		response: { success: true },
	});
	expect(before.mock.calls[0]?.[1]?.payload).toEqual(event);
	expect(JSON.stringify(before.mock.calls[0]?.[1])).not.toContain('private');
	expect(after.mock.calls[0]?.[1]?.data).toEqual(event);
	const forwarded = await processWebhook(
		createCorsair({ plugins: [facebookleadads({ webhookHooks })] }),
		{},
		request.rawBody,
		undefined,
		{ plugin: 'facebookleadads', hubVerified: true },
	);
	expect(forwarded.response?.success).toBe(true);
	expect(after.mock.calls[1]?.[1]?.data).toEqual(event);
});
it('rejects changed bytes, invalid and duplicate signatures, wrong Page, mixed batches and unknown fields', async () => {
	const request = sign(event);
	const other = {
		id: '123',
		changes: [
			{ field: 'leadgen', value: { leadgen_id: 1, page_id: 123, form_id: 2 } },
		],
	};
	for (const bad of [
		{ ...request, rawBody: request.rawBody + ' ' },
		{ ...request, rawBody: '{' },
		{ ...request, headers: {} },
		{
			...request,
			headers: { 'x-hub-signature-256': 'sha256=' + '0'.repeat(63) },
		},
		{
			...request,
			headers: {
				...request.headers,
				'X-Hub-Signature-256': request.headers['x-hub-signature-256'],
			},
		},
		sign({ ...event, entry: [other] }),
		sign({ ...event, entry: [...event.entry, other] }),
		sign({ ...event, entry: [{ ...other, id: pageId }] }),
		sign({ ...event, entry: [] }),
		sign({ ...event, object: 'user' }),
		sign({ ...event, entry: [{ id: pageId, changes: [{ field: 'feed' }] }] }),
	])
		expect(await contract.verify(bad, secret)).toBe(false);
	for (const wrong of [
		'',
		appSecret,
		JSON.stringify({ appSecret, verifyToken: appSecret, pageId }),
		JSON.stringify({ appSecret: verifyToken, verifyToken: appSecret, pageId }),
	])
		expect(await contract.verify(request, wrong)).toBe(false);
	expect(contract.eventName(sign({ ...event, entry: [] }))).toBeNull();
});
it('does not run hooks for an invalid delivery even with a spoofed Hub header', async () => {
	const request = sign(event);
	const before = jest.fn(),
		after = jest.fn();
	const app = createCorsair({
		plugins: [
			facebookleadads({
				webhookSecret: secret,
				webhookHooks: { leads: { created: { before, after } } },
			}),
		],
	});
	const result = await processWebhook(
		app,
		{ ...request.headers, 'x-corsair-signature': 'forged' },
		request.rawBody + ' ',
		undefined,
		{ plugin: 'facebookleadads' },
	);
	expect(result.response).toMatchObject({ success: false, statusCode: 401 });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
});
it('answers a GET verification only with a matching, separate verify token', () => {
	const base = { url, headers: {}, rawBody: '', query: {} };
	const query = {
		'hub.mode': 'subscribe',
		'hub.verify_token': verifyToken,
		'hub.challenge': '1158201444',
	};
	expect(contract.handshake?.(base, secret)).toBeNull();
	expect(contract.handshake?.({ ...base, query }, secret)).toMatchObject({
		status: 200,
		body: '1158201444',
		headers: { 'Content-Type': 'text/plain' },
	});
	for (const over of [
		{ 'hub.mode': 'unsubscribe' },
		{ 'hub.verify_token': appSecret },
		{ 'hub.verify_token': [verifyToken] },
		{ 'hub.challenge': '<html>' },
		{ 'hub.challenge': undefined },
	])
		expect(
			contract.handshake?.({ ...base, query: { ...query, ...over } }, secret),
		).toEqual({ status: 403 });
});
