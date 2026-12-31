import { createHmac, timingSafeEqual } from 'node:crypto';
import type { WebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';

/** How far a delivery's time may be from this server's clock. */
const TOLERANCE_SECONDS = 5 * 60;

/** Standard base64 of a SHA-256 digest. */
const SIGNATURE = /^v1,([A-Za-z0-9+/]{43}=)$/;

/**
 * Checks a delivery the way Rizamo signs it (Standard Webhooks): the HMAC-SHA256
 * of `<webhook-id>.<webhook-timestamp>.<raw body>`, keyed with the base64 after
 * `whsec_`. For 24 hours after a secret is rotated the header holds two
 * signatures, one per secret, separated by a space.
 * https://docs.rizamo.com/webhooks#verify-the-signature
 */
export function verifyRizamoSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
	now = Date.now(),
): boolean {
	const id = getHeader(request.headers, 'webhook-id');
	const timestamp = getHeader(request.headers, 'webhook-timestamp');
	const signatures = getHeader(request.headers, 'webhook-signature');
	if (!id || !timestamp || !signatures || !request.rawBody) return false;
	if (!/^\d{1,12}$/.test(timestamp)) return false;
	if (Math.abs(now / 1000 - Number(timestamp)) > TOLERANCE_SECONDS) {
		return false;
	}
	const key = Buffer.from(secret.trim().replace(/^whsec_/, ''), 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(/\s+/).some((part) => {
		const given = SIGNATURE.exec(part)?.[1];
		return (
			given !== undefined &&
			timingSafeEqual(Buffer.from(given, 'base64'), expected)
		);
	});
}
