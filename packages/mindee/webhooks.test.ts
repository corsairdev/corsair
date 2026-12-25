import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { mindee } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

// The secret, body and signature that Mindee's own SDK is tested with:
// https://github.com/mindee/mindee-api-nodejs/blob/main/tests/v2/parsing/localResponse.spec.ts
const secret = 'ogNjY44MhvKPGTtVsI8zG82JqWQa68woYQH';
const signature =
	'e51bdf80f1a08ed44ee161100fc30a25cb35b4ede671b0a575dc9064a3f5dbf1';
const { signed, failed } = JSON.parse(
	readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
);
const sign = (body: string) =>
	createHmac('sha256', secret).update(body).digest('hex');
const request = (rawBody: string, given = sign(rawBody)) => ({
	headers: { 'X-Signature': given },
	rawBody,
	query: {},
	url: 'https://example.org',
});
const { inference } = JSON.parse(signed);
const deliveries: [string, string, object][] = [
	[
		'documents.processed',
		signed,
		{
			event: 'processed',
			inferenceId: '12345678-1234-1234-1234-123456789abc',
			jobId: '12345678-1234-1234-1234-jobid1234567',
			modelId: 'test-model-id',
			files: [{ name: 'test-file-name.jpg', alias: null }],
			result: inference.result,
		},
	],
	[
		'documents.processed',
		JSON.stringify({
			inference: {
				...inference,
				file: undefined,
				files: [{ name: 'front.jpg' }, { name: 'back.jpg' }],
				result: { checks: [], extractions: [], is_accepted: false },
			},
		}),
		{
			files: [{ name: 'front.jpg' }, { name: 'back.jpg' }],
			result: undefined,
		},
	],
	[
		'documents.failed',
		JSON.stringify(failed),
		{
			event: 'failed',
			inferenceId: '12345678-1234-1234-1234-123456789ABC',
			modelId: '87654321-4321-4321-4321-CBA987654321',
			files: [{ name: 'default_sample.jpg', alias: 'dummy-alias.jpg' }],
			error: {
				code: '500-012',
				title: 'Inference failed',
				detail: 'The inference failed due to an internal error.',
			},
		},
	],
];

it('accepts the signature Mindee publishes for its test body', async () => {
	expect(await contract.verify(request(signed, signature), secret)).toBe(true);
	expect(
		await contract.verify(request(signed, signature.toUpperCase()), secret),
	).toBe(true);
});

it.each(deliveries)('verifies and reads %s', async (name, rawBody, data) => {
	const [group = '', action = ''] = name.split('.');
	const before = jest.fn((ctx, args) => ({ ctx, args, continue: true }));
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mindee({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { before, after } } },
			}),
		],
	});
	const good = request(rawBody);
	expect(contract.eventName(good)).toBe(name);
	expect(await contract.verify(good, secret)).toBe(true);
	expect(await contract.verify(good, 'other')).toBe(false);
	expect(await contract.verify(good, ' ')).toBe(false);
	for (const headers of [{}, { 'X-Signature': 'e51bdf80' }])
		expect(await contract.verify({ ...good, headers }, secret)).toBe(false);
	expect(
		await contract.verify({ ...good, rawBody: `${rawBody} ` }, secret),
	).toBe(false);
	const result = await processWebhook(app, good.headers, rawBody);
	const got = before.mock.calls[0]?.[1].payload;
	expect(webhookSchemas[name]?.payload.strict().parse(got)).toEqual(got);
	expect(result.response).toMatchObject({ success: true });
	const { result: kept, ...rest } = Object(data);
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: kept === undefined ? rest : data,
	});
	expect('result' in got).toBe(kept !== undefined);
});

it('runs no hook for a delivery with a wrong signature', async () => {
	const after = jest.fn();
	const before = jest.fn();
	const app = createCorsair({
		plugins: [
			mindee({
				webhookSecret: secret,
				webhookHooks: { documents: { processed: { before, after } } },
			}),
		],
	});
	const { headers } = request(signed, sign('other'));
	const result = await processWebhook(app, headers, signed);
	expect(result.response).toMatchObject({ success: false });
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
});

it.each([
	{},
	[],
	{ inference: { id: 'a' } },
	{ job: { id: 'a', status: 'Processed' } },
])('leaves out a body it does not know: %j', (body) => {
	expect(contract.eventName(request(JSON.stringify(body)))).toBeNull();
});
