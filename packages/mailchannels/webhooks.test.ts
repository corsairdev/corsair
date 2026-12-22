import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import { mailchannelsWebhookSchemas, webhookContract } from './webhooks';

it('checks Ed25519 signatures, body integrity, age and account ownership', () => {
	const { publicKey, privateKey } = generateKeyPairSync('ed25519');
	const key = JSON.stringify({
		keyId: 'fixture',
		publicKey: publicKey.export({ format: 'pem', type: 'spki' }),
		customerHandle: 'test',
	});
	const receipt = { event: 'processed', timestamp: 1680000000 };
	function request(customer_handle: string, age: number) {
		const rawBody = JSON.stringify([
			{ ...receipt, email: 'private', customer_handle },
		]);
		const digest =
			'sha-256=:' + createHash('sha256').update(rawBody).digest('base64') + ':';
		const params =
			'("content-digest");created=' +
			(Math.floor(Date.now() / 1000) - age) +
			';alg="ed25519";keyid="fixture"';
		const signature = sign(
			null,
			Buffer.from(
				'"content-digest": ' + digest + '\n"@signature-params": ' + params,
			),
			privateKey,
		).toString('base64');
		return {
			headers: {
				Signature: 'sig_test=:' + signature + ':',
				'Signature-Input': 'sig_test=' + params,
				'Content-Digest': digest,
			},
			url: 'https://example.com',
			rawBody,
			query: {},
		};
	}
	const req = request('test', 0);
	expect(webhookContract.verify(req, key)).toBe(true);
	expect(webhookContract.verify(request('other', 0), key)).toBe(false);
	expect(webhookContract.verify(request('test', 360), key)).toBe(false);
	expect(
		webhookContract.verify({ ...req, rawBody: req.rawBody + ' ' }, key),
	).toBe(false);
	expect(
		webhookContract.verify(
			{
				...req,
				headers: {
					...req.headers,
					Signature: 'sig_test=:' + 'A'.repeat(86) + '==:',
				},
			},
			key,
		),
	).toBe(false);
	expect(webhookContract.eventName(req)).toBe('events.received');
	expect(
		mailchannelsWebhookSchemas['events.received'].payload.parse(
			JSON.parse(req.rawBody),
		),
	).toEqual([receipt]);
});
