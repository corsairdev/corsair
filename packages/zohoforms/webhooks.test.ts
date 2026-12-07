import type { ZohoFormsContext } from './index';
import { zohoforms } from './index';
import { submitted } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'fixture-secret';
const ctx = { key } as ZohoFormsContext;
const headers = {
	'content-type': 'application/json',
	'x-corsair-zoho-forms-secret': key,
};
const payload = { feedback: 'Helpful', choices: ['one', 'two'] };

it('authenticates and parses a submission with the configured header', async () => {
	expect(zohoforms().pluginWebhookMatcher?.({ headers, body: payload })).toBe(
		true,
	);
	await expect(submitted.handler(ctx, { headers, payload })).resolves.toEqual({
		success: true,
		data: payload,
	});
});

it('fails authentication for the wrong custom header', async () => {
	await expect(
		submitted.handler(ctx, {
			headers: { ...headers, 'x-corsair-zoho-forms-secret': 'wrong' },
			payload,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('rejects an authenticated array where Zoho sends a JSON object', async () => {
	await expect(
		submitted.handler(ctx, {
			headers,
			payload: [] as unknown as typeof payload,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 400 });
});

it('routes by the form ID configured in the webhook', () => {
	const matcher = zohoforms().pluginTenantWebhookMatcher;
	expect(
		matcher?.({
			headers: { ...headers, 'x-corsair-zoho-forms-id': '4000000012001' },
			body: payload,
		}),
	).toEqual({ linkType: 'form_id', externalId: '4000000012001' });
	expect(matcher?.({ headers, body: payload })).toBeNull();
});

it('accepts an already verified Hub delivery without requesting a local key', async () => {
	await expect(
		submitted.handler({ key: undefined } as unknown as ZohoFormsContext, {
			headers: { 'content-type': 'application/json' },
			payload,
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});
