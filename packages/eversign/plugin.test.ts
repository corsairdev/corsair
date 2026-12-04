import { AuthMissingError } from 'corsair/core';
import type { EversignContext } from './context';
import { endpointSchemas, eversign } from './index';
import { EversignSchema } from './schema';
import { DocumentEntity } from './schema/database';
import {
	EVERSIGN_WEBHOOK_EVENTS,
	eversignEventHash,
	eversignWebhooksNested,
	matchEversignWebhook,
	verifyEversignEventHash,
} from './webhooks';

function names(tree: Record<string, unknown>, prefix = ''): string[] {
	return Object.entries(tree).flatMap(([key, value]) => {
		const name = prefix ? `${prefix}.${key}` : key;
		if (typeof value === 'function') return [name];
		if (value && typeof value === 'object' && 'match' in value) return [name];
		return value && typeof value === 'object'
			? names(value as Record<string, unknown>, name)
			: [];
	});
}

describe('eversign plugin', () => {
	const plugin = eversign();
	const ops = names(plugin.endpoints as unknown as Record<string, unknown>);

	it('covers the 29 routes of the Xodo Sign API', () => {
		expect(plugin.id).toBe('eversign');
		expect(ops).toHaveLength(29);
		for (const op of ops) {
			expect(endpointSchemas).toHaveProperty([op]);
			expect(plugin.endpointMeta).toHaveProperty([op]);
		}
	});

	it('marks sending, deleting and bulk jobs destructive', () => {
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		const destructive = ops.filter((o) => meta[o]?.riskLevel === 'destructive');
		expect(destructive.sort()).toEqual(
			[
				'documents.create',
				'documents.useTemplate',
				'documents.sendReminder',
				'documents.reassignSigner',
				'documents.cancel',
				'documents.trash',
				'documents.delete',
				'bulkJobs.create',
				'businessEmails.delete',
				'businessEmails.sendVerification',
			].sort(),
		);
	});

	it('stores no signer details', () => {
		expect(Object.keys(EversignSchema.entities).sort()).toEqual([
			'businesses',
			'documents',
		]);
		expect(
			DocumentEntity.parse({ id: 'h', signers: [{ email: 'a@b.c' }] } as never),
		).toEqual({ id: 'h' });
	});

	it('requires an api key', async () => {
		const buildKey = plugin.keyBuilder;
		if (!buildKey) throw new Error('missing key builder');
		await expect(
			buildKey(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => undefined },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('eversign webhooks', () => {
	const KEY = 'test-key';
	const now = Math.floor(Date.now() / 1000);
	const event = (overrides: Record<string, unknown> = {}) => {
		const time = (overrides.event_time as number | undefined) ?? now;
		const body = {
			event_time: time,
			event_type: 'document_sent',
			event_hash: eversignEventHash(time, 'document_sent', KEY),
			meta: {
				related_document_hash: 'uXIgmUwHpeFqjI',
				related_user_id: '40211',
				related_business_id: '267',
				related_app_id: '',
			},
			signer: {
				id: '1',
				name: 'Paul McSign',
				email: 'paul@example.com',
				role: '',
				order: '1',
			},
			...overrides,
		};
		return { headers: {}, body, payload: body, rawBody: JSON.stringify(body) };
	};
	const ctx = { key: KEY } as unknown as EversignContext;

	it('has one webhook per documented event', () => {
		const hooks = names(
			plugin().webhooks as unknown as Record<string, unknown>,
		);
		expect(hooks.sort()).toEqual(Object.keys(EVERSIGN_WEBHOOK_EVENTS).sort());
	});

	it('hashes event_time + event_type with HMAC-SHA256 and the API key', () => {
		// echo -n "1document_sent" | openssl dgst -sha256 -hmac k
		expect(eversignEventHash(1, 'document_sent', 'k')).toMatch(
			/^[0-9a-f]{64}$/,
		);
		expect(verifyEversignEventHash(event(), KEY)).toBe(true);
		expect(verifyEversignEventHash(event(), 'other')).toBe(false);
		expect(
			verifyEversignEventHash(event({ event_type: 'document_signed' }), KEY),
		).toBe(false);
	});

	it('matches and handles a signed event, refuses a bad hash', async () => {
		expect(matchEversignWebhook(event())).toBe(true);
		expect(
			matchEversignWebhook({ body: { event_type: 'document_sent' } }),
		).toBe(false);
		expect(eversignWebhooksNested.documents.sent.match(event() as never)).toBe(
			true,
		);
		expect(
			eversignWebhooksNested.documents.signed.match(event() as never),
		).toBe(false);
		const ok = await eversignWebhooksNested.documents.sent.handler(
			ctx,
			event() as never,
		);
		expect(ok).toMatchObject({
			success: true,
			data: {
				event_type: 'document_sent',
				document_hash: 'uXIgmUwHpeFqjI',
				signer: { id: '1', role: null, order: '1' },
			},
		});
		// The signer's name and email are not handed on.
		expect(JSON.stringify(ok)).not.toContain('paul@example.com');
		expect(JSON.stringify(ok)).not.toContain('Paul McSign');
		const old = await eversignWebhooksNested.documents.sent.handler(
			ctx,
			event({ event_time: now - 26 * 3600 }) as never,
		);
		expect(old).toMatchObject({ success: false, statusCode: 401 });
		const bad = await eversignWebhooksNested.documents.sent.handler(
			ctx,
			event({ event_hash: '0'.repeat(64) }) as never,
		);
		expect(bad).toMatchObject({ success: false, statusCode: 401 });
	});
});

function plugin() {
	return eversign();
}
