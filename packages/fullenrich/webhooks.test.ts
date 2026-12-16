import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { FullEnrichContext } from './index';
import { fullenrich } from './index';
import type { FullEnrichResult } from './webhooks';
import {
	FullEnrichResultSchema,
	fullenrichWebhookSchemas,
	fullenrichWebhooksNested,
	matchFullEnrichWebhook,
	verifyFullEnrichSignature,
} from './webhooks';

// Payloads from docs.fullenrich.com/api/v2/general/webhooks and the GET
// examples in the API reference (2026-12-08), with the contact moved to a
// fullenrich.com address.
const KEY = '7c2f0e9a-4b1d-4e8a-9f3c-2d6b5a1e0c47';

const contact = {
	input: {
		first_name: 'John',
		last_name: 'Snow',
		company_domain: 'fullenrich.com',
		company_name: 'FullEnrich',
	},
	custom: { user_id: '12584' },
	contact_info: {
		most_probable_work_email: {
			email: 'john.snow@fullenrich.com',
			status: 'DELIVERABLE',
		},
		work_emails: [{ email: 'john.snow@fullenrich.com', status: 'DELIVERABLE' }],
		personal_emails: [],
		phones: [],
	},
	profile: {
		id: '746e4816-19c8-54d8-b558-65a5a52cc85c',
		full_name: 'John Snow',
	},
};

const finished = {
	id: '2db5ea61-1752-42cf-8ea1-ab1da060cd0a',
	name: 'Sales Operations in London',
	status: 'FINISHED',
	cost: { credits: 1 },
	data: [contact],
};

const contactFinished = { ...finished, status: 'IN_PROGRESS' };

const reverseLookup = {
	id: '0b9f8d62-5f3e-4c1a-9a7e-3c2d1b0a9f8e',
	name: 'Inbound leads',
	status: 'FINISHED',
	cost: { credits: 1 },
	data: [
		{
			input: { email: 'john.snow@fullenrich.com' },
			custom: {},
			profile: { full_name: 'John Snow' },
		},
	],
};

const ctx = { key: KEY } as FullEnrichContext;

function sign(rawBody: string, key = KEY) {
	return createHmac('sha1', key).update(rawBody, 'utf8').digest('hex');
}

function request(body: FullEnrichResult, signature?: string) {
	const rawBody = JSON.stringify(body);
	return {
		rawBody,
		payload: body,
		headers: {
			'content-type': 'application/json',
			'x-signature-sha1': signature ?? sign(rawBody),
		},
	};
}

describe('signatures', () => {
	it('accepts the HMAC-SHA1 of the raw body keyed with the API key', () => {
		const signed = request(finished);
		expect(verifyFullEnrichSignature(signed, KEY)).toBe(true);
		// Upper-case hex is the same digest.
		expect(
			verifyFullEnrichSignature(
				{
					...signed,
					headers: { 'X-Signature-SHA1': sign(signed.rawBody).toUpperCase() },
				},
				KEY,
			),
		).toBe(true);
	});

	it('refuses another key, a changed body, a missing or malformed header', () => {
		const signed = request(finished);
		expect(verifyFullEnrichSignature(signed, 'another-api-key')).toBe(false);
		expect(
			verifyFullEnrichSignature(
				{ ...signed, rawBody: `${signed.rawBody} ` },
				KEY,
			),
		).toBe(false);
		expect(verifyFullEnrichSignature({ ...signed, headers: {} }, KEY)).toBe(
			false,
		);
		expect(
			verifyFullEnrichSignature(
				{ ...signed, headers: { 'x-signature-sha1': 'not-hex' } },
				KEY,
			),
		).toBe(false);
		expect(verifyFullEnrichSignature({ headers: signed.headers }, KEY)).toBe(
			false,
		);
		expect(verifyFullEnrichSignature(signed, '')).toBe(false);
	});
});

describe('matching', () => {
	it('tells a batch result from a single contact by its status', () => {
		for (const [body, finishedMatch, contactMatch] of [
			[finished, true, false],
			[contactFinished, false, true],
			[reverseLookup, true, false],
			[{ ...finished, status: 'CREDITS_INSUFFICIENT' }, true, false],
			[{ ...finished, status: 'CANCELED', data: [] }, true, false],
		] as const) {
			const raw = { body: JSON.stringify(body), headers: {} };
			expect([
				body.status,
				fullenrichWebhooksNested.enrichments.finished.match(raw),
				fullenrichWebhooksNested.enrichments.contactFinished.match(raw),
			]).toEqual([body.status, finishedMatch, contactMatch]);
			expect(matchFullEnrichWebhook(raw)).toBe(true);
		}
	});

	it('ignores bodies that are not a FullEnrich result', () => {
		for (const body of [
			'not json',
			{ id: 'abc', status: 'FINISHED', data: [] },
			{ id: finished.id, status: 'finished', data: [] },
			{ id: finished.id, status: 'FINISHED' },
			{ id: finished.id, status: 'FINISHED', data: [{ email: 'x' }] },
			{ event: 'crawler_finished', payload: { crawler_uuid: finished.id } },
		]) {
			expect(matchFullEnrichWebhook({ body, headers: {} })).toBe(false);
		}
	});
});

describe('handlers', () => {
	it('returns a signed batch result and a signed single contact', async () => {
		await expect(
			fullenrichWebhooksNested.enrichments.finished.handler(
				ctx,
				request(finished),
			),
		).resolves.toEqual({ success: true, data: finished });
		await expect(
			fullenrichWebhooksNested.enrichments.contactFinished.handler(
				ctx,
				request(contactFinished),
			),
		).resolves.toEqual({ success: true, data: contactFinished });
		await expect(
			fullenrichWebhooksNested.enrichments.finished.handler(
				ctx,
				request(reverseLookup),
			),
		).resolves.toEqual({ success: true, data: reverseLookup });
	});

	it('answers 401 for a bad signature and 400 for the other event', async () => {
		await expect(
			fullenrichWebhooksNested.enrichments.finished.handler(
				ctx,
				request(finished, sign(JSON.stringify(finished), 'another-api-key')),
			),
		).resolves.toEqual({
			success: false,
			statusCode: 401,
			error: 'Invalid X-Signature-SHA1',
		});
		await expect(
			fullenrichWebhooksNested.enrichments.finished.handler(
				ctx,
				request(contactFinished),
			),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('skips the signature for a Hub-verified delivery', async () => {
		await expect(
			fullenrichWebhooksNested.enrichments.finished.handler(
				{} as FullEnrichContext,
				{ ...request(finished, 'f'.repeat(40)), hubVerified: true },
			),
		).resolves.toEqual({ success: true, data: finished });
	});

	it('describes both events with the result schema', () => {
		expect(Object.keys(fullenrichWebhookSchemas)).toEqual([
			'enrichments.finished',
			'enrichments.contactFinished',
		]);
		expect(FullEnrichResultSchema.safeParse(finished).success).toBe(true);
	});
});

describe('processWebhook', () => {
	it('checks the delivery against the API key in plugin options', async () => {
		const corsair = createCorsair({ plugins: [fullenrich({ key: KEY })] });
		const signed = request(finished);
		await expect(
			processWebhook(corsair, signed.headers, signed.rawBody),
		).resolves.toMatchObject({
			plugin: 'fullenrich',
			action: 'enrichments.finished',
			response: { success: true },
		});
		const single = request(contactFinished);
		await expect(
			processWebhook(corsair, single.headers, single.rawBody),
		).resolves.toMatchObject({
			plugin: 'fullenrich',
			action: 'enrichments.contactFinished',
			response: { success: true },
		});
		const forged = request(finished, sign(signed.rawBody, 'another-api-key'));
		await expect(
			processWebhook(corsair, forged.headers, forged.rawBody),
		).resolves.toMatchObject({
			plugin: 'fullenrich',
			response: { success: false, statusCode: 401 },
		});
	});
});
