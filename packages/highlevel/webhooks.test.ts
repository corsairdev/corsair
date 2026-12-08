import { generateKeyPairSync, sign } from 'node:crypto';
import type { HighLevelContext } from './index';
import {
	highLevelOAuthTenant,
	highLevelWebhookSchemas,
	highLevelWebhooks,
	matchHighLevelTenant,
	verifyHighLevelSignature,
} from './webhooks';

const contact = {
	type: 'ContactCreate' as const,
	locationId: 've9EPM428h8vShlRW1KT',
	id: 'nmFmQEsNgz6AVpgLVUJ0',
	firstName: 'John',
	lastName: 'Deo',
	customFields: [{ id: 'BcdmQEsNgz6AVpgLVUJ0', value: 'XYZ Corp' }],
};

it('verifies a Base64 Ed25519 signature over the exact raw delivery bytes', () => {
	const { privateKey, publicKey } = generateKeyPairSync('ed25519');
	const raw = JSON.stringify(contact, null, 2);
	const signature = sign(null, Buffer.from(raw), privateKey).toString('base64');
	expect(verifyHighLevelSignature(raw, signature, [publicKey])).toBe(true);
	expect(
		verifyHighLevelSignature(JSON.stringify(contact), signature, [publicKey]),
	).toBe(false);
	expect(verifyHighLevelSignature(raw, 'N/A', [publicKey])).toBe(false);
});

it('refuses a delivery without a valid HighLevel signature', async () => {
	await expect(
		highLevelWebhooks.ContactCreate.handler({} as HighLevelContext, {
			rawBody: JSON.stringify(contact),
			headers: { 'x-ghl-signature': 'invalid' },
			payload: contact,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('retains the entire verified payload and routes location and agency deliveries separately', async () => {
	const payload = { ...contact, extension: { channel: 'website' } };
	await expect(
		highLevelWebhooks.ContactCreate.handler({} as HighLevelContext, {
			payload,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
	expect(matchHighLevelTenant({ headers: {}, body: payload })).toEqual({
		linkType: 'location_id',
		externalId: 've9EPM428h8vShlRW1KT',
	});
	expect(
		matchHighLevelTenant({
			headers: {},
			body: { type: 'INSTALL', companyId: 'otg8dTQqGLh3Q6iQI55w' },
		}),
	).toEqual({ linkType: 'company_id', externalId: 'otg8dTQqGLh3Q6iQI55w' });
	expect(
		highLevelOAuthTenant({
			locationId: 'l1C08ntBrFjLS0elLIYU',
			companyId: 'agency-id',
		}),
	).toEqual({ linkType: 'location_id', externalId: 'l1C08ntBrFjLS0elLIYU' });
});

it.each(Object.entries(highLevelWebhookSchemas))(
	'matches and validates %s without dropping unknown fields',
	(type, schema) => {
		const payload = {
			type,
			locationId: 've9EPM428h8vShlRW1KT',
			futureField: null,
		};
		expect(schema.payload.parse(payload)).toEqual(payload);
		expect(
			schema.payload.safeParse({ ...payload, type: 'UnknownEvent' }).success,
		).toBe(false);
	},
);
