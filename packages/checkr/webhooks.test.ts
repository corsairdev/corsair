// Checkr webhooks (docs.checkr.com/apis/webhooks): `X-Checkr-Signature` is the hex HMAC-SHA256 of the
// raw body keyed by the account's oldest secret API key. The body is the reference's payload shape.
import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { checkr } from './index';
import {
	matchCheckrTenantWebhook,
	matchCheckrWebhook,
	verifyCheckrSignature,
} from './webhooks';

const KEY = 'checkr-secret-key-oldest';
const BODY = JSON.stringify({
	id: '1002d6bca6acdfcbb8442178',
	object: 'event',
	type: 'report.completed',
	created_at: '2018-08-17T01:12:43Z',
	webhook_url: 'https://notify.company.com/checkr',
	data: {
		object: {
			id: '4722c07dd9a10c3985ae432a',
			object: 'report',
			status: 'clear',
		},
	},
	account_id: '5d78dfa52ea938723b2f2ba3',
});

function signed(key = KEY) {
	return {
		'content-type': 'application/json',
		'x-checkr-signature': createHmac('sha256', key).update(BODY).digest('hex'),
	};
}

describe('Checkr webhooks', () => {
	it('accepts an event signed with the signing key', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [checkr({ webhookSecret: KEY })] }),
			signed(),
			BODY,
		);
		expect(result).toMatchObject({
			plugin: 'checkr',
			action: 'events.received',
			response: { success: true },
		});
	});

	it('refuses an event signed with another key (401)', async () => {
		const result = await processWebhook(
			createCorsair({ plugins: [checkr({ webhookSecret: KEY })] }),
			signed('someone-elses-key'),
			BODY,
		);
		expect(result).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it("refuses Checkr's placeholder text for accounts without a key", () => {
		const request = {
			headers: {
				'x-checkr-signature':
					'Please create an API key to check the authenticity of our webhooks.',
			},
			rawBody: BODY,
		};
		expect(verifyCheckrSignature(request, KEY)).toBe(false);
	});

	it('matches by body and routes by account_id', () => {
		const request = {
			headers: { 'content-type': 'application/json' },
			body: BODY,
		};
		expect(matchCheckrWebhook(request)).toBe(true);
		expect(matchCheckrTenantWebhook(request)).toEqual({
			linkType: 'account_id',
			externalId: '5d78dfa52ea938723b2f2ba3',
		});
	});
});
