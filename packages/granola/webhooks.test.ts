import { createHmac } from 'node:crypto';
import type { GranolaContext } from './context';
import {
	granolaWebhooksNested,
	granolaWebhookTopic,
	matchGranolaWebhook,
	verifyGranolaSignature,
} from './webhooks';

// The Standard Webhooks reference test vector (github.com/standard-webhooks).
const VECTOR = {
	secret: 'whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw',
	id: 'msg_p5jXN8AQM9LWM0D4loKWxJek',
	timestamp: '1614265330',
	body: '{"test": 2432232314}',
	signature: 'v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=',
};

const SECRET = VECTOR.secret;
const NOW = 1_800_000_000_000;
const TS = String(NOW / 1000);

function sign(id: string, timestamp: string, body: string, secret = SECRET) {
	const key = Buffer.from(secret.slice('whsec_'.length), 'base64');
	return `v1,${createHmac('sha256', key).update(`${id}.${timestamp}.${body}`).digest('base64')}`;
}

const GENERATED = JSON.stringify({
	event_id: '8f1c2a4e-6b3d-4e8f-9a2b-1c5d7e9f0a3b',
	event_type: 'note.generated',
	note_id: 'not_1d3tmYTlCICgjy',
	occurred_at: '2026-01-27T15:30:00Z',
});
const EDITED = JSON.stringify({
	event_id: 'e2',
	event_type: 'note.edited',
	note_id: 'not_1d3tmYTlCICgjy',
	occurred_at: '2026-01-27T15:31:00Z',
	data: { changed_fields: ['summary'] },
});

function delivery(
	body: string,
	options: { id?: string; timestamp?: string; signature?: string } = {},
) {
	const id = options.id ?? 'evt_1';
	const timestamp = options.timestamp ?? String(Math.floor(Date.now() / 1000));
	return {
		headers: {
			'content-type': 'application/json',
			'webhook-id': id,
			'webhook-timestamp': timestamp,
			'webhook-signature': options.signature ?? sign(id, timestamp, body),
		},
		body,
		rawBody: body,
		payload: JSON.parse(body) as never,
	};
}

// The handlers read only `key` from their context, so a stub with the
// signing secret stands in for the full plugin context.
const ctx = { key: SECRET } as unknown as GranolaContext;

describe('granola webhook signatures', () => {
	it('accepts the Standard Webhooks reference vector', () => {
		const headers = {
			'Webhook-Id': VECTOR.id,
			'Webhook-Timestamp': VECTOR.timestamp,
			'Webhook-Signature': VECTOR.signature,
		};
		expect(
			verifyGranolaSignature(
				{ headers, rawBody: VECTOR.body },
				VECTOR.secret,
				Number(VECTOR.timestamp) * 1000,
			),
		).toBe(true);
	});

	it('accepts any v1 entry of a rotated signature list', () => {
		const good = sign('evt_1', TS, GENERATED);
		const headers = {
			'webhook-id': 'evt_1',
			'webhook-timestamp': TS,
			'webhook-signature': `v1,AAAA ${good}`,
		};
		expect(
			verifyGranolaSignature({ headers, rawBody: GENERATED }, SECRET, NOW),
		).toBe(true);
	});

	it('refuses a changed body, a wrong secret, an old timestamp or no signature', () => {
		const headers = {
			'webhook-id': 'evt_1',
			'webhook-timestamp': TS,
			'webhook-signature': sign('evt_1', TS, GENERATED),
		};
		expect(
			verifyGranolaSignature(
				{ headers, rawBody: GENERATED.replace('generated', 'edited') },
				SECRET,
				NOW,
			),
		).toBe(false);
		expect(
			verifyGranolaSignature(
				{ headers, rawBody: GENERATED },
				'whsec_c2VjcmV0LWJ1dC1ub3QtdGhpcy1vbmU=',
				NOW,
			),
		).toBe(false);
		expect(
			verifyGranolaSignature(
				{ headers, rawBody: GENERATED },
				SECRET,
				NOW + 6 * 60 * 1000,
			),
		).toBe(false);
		expect(
			verifyGranolaSignature(
				{
					headers: { ...headers, 'webhook-signature': 'v2,abc' },
					rawBody: GENERATED,
				},
				SECRET,
				NOW,
			),
		).toBe(false);
		expect(
			verifyGranolaSignature({ headers: {}, rawBody: GENERATED }, SECRET, NOW),
		).toBe(false);
	});
});

describe('granola webhooks', () => {
	it('matches Granola note events only', () => {
		expect(granolaWebhookTopic(delivery(GENERATED))).toBe('note.generated');
		expect(granolaWebhookTopic(delivery(EDITED))).toBe('note.edited');
		// Another Standard Webhooks sender (no note_id, other event names).
		expect(
			matchGranolaWebhook(
				delivery(JSON.stringify({ type: 'functions.builds.failed', id: 'x' })),
			),
		).toBe(false);
		// Unsigned.
		expect(matchGranolaWebhook({ headers: {}, body: GENERATED } as never)).toBe(
			false,
		);
	});

	it('returns the verified event', async () => {
		const handler = granolaWebhooksNested.notes.edited.handler;
		const result = await handler(ctx, delivery(EDITED) as never);
		expect(result).toEqual({
			success: true,
			data: JSON.parse(EDITED),
		});
		expect(granolaWebhooksNested.notes.edited.match(delivery(EDITED))).toBe(
			true,
		);
		expect(granolaWebhooksNested.notes.generated.match(delivery(EDITED))).toBe(
			false,
		);
	});

	it('refuses a bad signature with 401 and a malformed body with 400', async () => {
		const bad = await granolaWebhooksNested.notes.generated.handler(
			ctx,
			delivery(GENERATED, { signature: 'v1,AAAA' }) as never,
		);
		expect(bad).toMatchObject({ success: false, statusCode: 401 });
		const noNote = JSON.stringify({ event_type: 'note.generated' });
		const malformed = await granolaWebhooksNested.notes.generated.handler(
			ctx,
			delivery(noNote) as never,
		);
		expect(malformed).toMatchObject({ success: false, statusCode: 400 });
	});

	it('trusts a delivery Hub already verified', async () => {
		const result = await granolaWebhooksNested.notes.accessGranted.handler(
			ctx,
			{
				...delivery(
					GENERATED.replace('note.generated', 'note.access_granted'),
					{ signature: 'v1,AAAA' },
				),
				hubVerified: true,
			} as never,
		);
		expect(result).toMatchObject({ success: true });
	});
});
