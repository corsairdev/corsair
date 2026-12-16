import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { quicknode } from './index';

// Hub stores a delivery's headers for retries and replays without these
// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER), so the retry has to
// route without them.
const HUB_UNSTORED_HEADER = /authorization|cookie|signature|secret|token|key/i;

const retry = (original: Record<string, string>) =>
	Object.fromEntries(
		Object.entries(original).filter(
			([name]) => !HUB_UNSTORED_HEADER.test(name),
		),
	);

it.each([
	[
		'a Streams batch',
		{
			'content-type': 'application/json',
			'x-qn-nonce': '6c1f3b2a9e8d4c7f',
			'x-qn-timestamp': '1796660000',
			'x-qn-signature': 'a'.repeat(64),
			'stream-id': 'f6ad6459-b5ad-4183-b370-1c1388e47e83',
			'batch-start-range': '19271200',
			'batch-end-range': '19271200',
		},
		{
			data: [{ number: '0x12609a0' }],
			metadata: { stream_id: 'f6ad6459-b5ad-4183-b370-1c1388e47e83' },
		},
	],
	[
		'a Webhooks template match',
		{
			'content-type': 'application/json',
			'x-qn-nonce': '6c1f3b2a9e8d4c7f',
			'x-qn-timestamp': '1796660000',
			'x-qn-signature': 'a'.repeat(64),
		},
		[{ hash: '0x9a1f', from: '0xd8da6bf26964af9d7eed9e03e53415d37aa96045' }],
	],
])(
	'routes a Hub retry of %s that carries no signature header',
	async (_, headers, body) => {
		const result = await processWebhook(
			createCorsair({ plugins: [quicknode()] }),
			retry(headers),
			JSON.stringify(body),
			undefined,
			{ plugin: 'quicknode', hubVerified: true },
		);
		expect(result).toMatchObject({
			plugin: 'quicknode',
			action: 'deliveries.received',
			response: { success: true },
		});
	},
);
