import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import type { MathpixContext } from '../index';
import { mathpix } from '../index';
import {
	mathpixWebhookContract as contract,
	matchesMathpix,
	mathpixWebhooks,
	verifiedHooks,
} from './index';

// Vendor file and job examples 14–17. Python hmac.digest over t + "." + raw body,
// as in https://docs.mathpix.com/guides/webhooks. The published signatures are redacted.
const digests = [
	'066880dbe45ca2955ade0f529ca0617e0648a821639feb14cd765f2906d71be4',
	'61b62eec327987fc22d294c3ef000f55125f1feb5d80dd91669e3b4a6361d831',
	'117add45910769e1369682db17a4f3277ea0dff50cec70a6ff28dba5adc6eeda',
	'7a09acc11ddc82e9cb9e591531cf1748212f1f2635691a7b99866cff6b32a3f1',
];
const samples = require('../samples.json');
const secret = 'whsec_example';
const ctx = { key: secret } as MathpixContext;
beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(1721760000000));
for (const [i, digest] of digests.entries()) {
	const payload = samples['files-v1-webhooks' + (i + 14)];
	const rawBody = JSON.stringify(payload);
	const headers = {
		'Mathpix-Signature': 't=1721760000,v1=' + '0'.repeat(64) + ',v1=' + digest,
	};
	const req = {
		rawBody,
		headers,
		payload,
		query: {},
		url: 'https://example.com/hook',
	};
	it(
		'accepts signed example ' + i + ' during rotation and rejects tampering',
		async () => {
			expect(matchesMathpix({ body: payload, headers })).toBe(true);
			expect(matchesMathpix({ body: payload, headers: {} })).toBe(false);
			expect(await contract.verify(req, secret)).toBe(true);
			expect(contract.eventName(req)).toBe(payload.event);
			// Each event types its own payload, and the samples are untyped JSON.
			const handle = (request: typeof req) =>
				i === 3
					? mathpixWebhooks.job.completed.handler(ctx, request)
					: i === 2
						? mathpixWebhooks.file.error.handler(ctx, request)
						: mathpixWebhooks.file.completed.handler(ctx, request);
			const client = createCorsair({
				plugins: [mathpix({ webhookSecret: secret })],
			});
			expect(await processWebhook(client, headers, rawBody)).toMatchObject({
				plugin: 'mathpix',
				action: payload.event,
				response: { success: true },
			});
			const result = await handle(req);
			expect(result).toMatchObject({
				success: true,
				data: { event: payload.event },
			});
			expect(JSON.stringify(result)).not.toContain('destination_uri');
			expect(
				await contract.verify({ ...req, rawBody: rawBody + ' ' }, secret),
			).toBe(false);
			expect(await contract.verify(req, 'wrong')).toBe(false);
			expect(await handle({ ...req, rawBody: rawBody + ' ' })).toMatchObject({
				success: false,
				statusCode: 401,
			});
			jest.spyOn(Date, 'now').mockReturnValue(1721760301000);
			expect(await contract.verify(req, secret)).toBe(false);
		},
	);
}
it('never runs a before hook for a forged delivery', async () => {
	const before = jest.fn();
	const hooks = verifiedHooks({ file: { completed: { before } } });
	await hooks?.file?.completed?.before?.(ctx, {
		payload: samples['files-v1-webhooks14'],
		headers: {},
		rawBody: '{}',
	});
	expect(before).not.toHaveBeenCalled();
});

it('gives a before hook the documented fields of its event', async () => {
	// This also has to compile: the hook reads fields only this event has.
	const seen: unknown[] = [];
	const client = createCorsair({
		plugins: [
			mathpix({
				webhookSecret: secret,
				webhookHooks: {
					file: {
						completed: {
							before(ctx, args) {
								const { formats, num_pages } = args.payload;
								seen.push(formats, num_pages);
								return { ctx, args, continue: true };
							},
						},
					},
				},
			}),
		],
	});
	const sample = samples['files-v1-webhooks14'];
	await processWebhook(
		client,
		{ 'mathpix-signature': 't=1721760000,v1=' + digests[0] },
		JSON.stringify(sample),
	);
	expect(seen).toEqual([sample.formats, sample.num_pages]);
	expect(sample.formats).toBeDefined();
});
it('runs a registered before hook only for the original signed body', async () => {
	const before = jest.fn();
	const client = createCorsair({
		plugins: [
			mathpix({
				webhookSecret: secret,
				webhookHooks: {
					file: {
						completed: {
							before(ctx, args) {
								before();
								return { ctx, args, continue: true };
							},
						},
					},
				},
			}),
		],
	});
	const headers = { 'mathpix-signature': 't=1721760000,v1=' + digests[0] };
	const body = JSON.stringify(samples['files-v1-webhooks14']);
	await processWebhook(client, headers, body + ' ');
	expect(before).not.toHaveBeenCalled();
	await processWebhook(client, headers, body);
	expect(before).toHaveBeenCalledTimes(1);
});
