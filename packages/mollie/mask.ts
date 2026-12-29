/**
 * What leaves Mollie answers and webhook events before anyone sees them, the
 * same on every operation and event (Y44):
 * - bank account numbers, IBANs and VAT numbers are cut to their last 4
 *   characters (Y42, Y100);
 * - `webhookSecret` (it signs a subscription's events) is dropped;
 * - a checkout session's `clientAccessToken` is dropped, except on
 *   checkoutSessions.create, whose caller needs it to start Mollie Components;
 * - a terminal pairing code (`code`, `details.qrCode`) is dropped, except on
 *   terminals.requestPairingCode, which exists to hand one out;
 * - a dispute evidence item's single-use download link is dropped.
 */

/** Keys whose value is a bank account number, an IBAN or a VAT number. */
const LAST_FOUR = new Set([
	'iban',
	'debtorIban',
	'consumerAccount',
	'bankAccount',
	'accountNumber',
	'vatNumber',
]);

/** How deep an answer is walked; anything deeper is left out, never unchecked. */
const MAX_DEPTH = 24;

export const MOLLIE_TOO_DEEP = '[left out: nested too deep to check]';

/** `NL55INGB0000000000` -> `**************0000`. Short values are masked whole. */
export function lastFour(value: string): string {
	const compact = value.replace(/\s+/g, '');
	if (compact.length <= 4) return '*'.repeat(compact.length);
	return `${'*'.repeat(compact.length - 4)}${compact.slice(-4)}`;
}

export type MollieMaskOptions = {
	/** The operation the answer came from; undefined for a webhook event. */
	operationId?: string;
};

// `unknown` because answers and events are untrusted JSON.
export function maskMollie(
	value: unknown,
	options: MollieMaskOptions = {},
	depth = 0,
): unknown {
	if (typeof value !== 'object' || value === null) return value;
	if (depth > MAX_DEPTH) return MOLLIE_TOO_DEEP;
	if (Array.isArray(value)) {
		return value.map((item) => maskMollie(item, options, depth + 1));
	}
	if (value instanceof Uint8Array) return value;
	const record = value as Record<string, unknown>;
	const out: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(record)) {
		if (key === 'webhookSecret') continue;
		if (
			key === 'clientAccessToken' &&
			options.operationId !== 'checkoutSessions.create'
		) {
			continue;
		}
		if (LAST_FOUR.has(key) && typeof inner === 'string') {
			out[key] = lastFour(inner);
			continue;
		}
		if (LAST_FOUR.has(key) && typeof inner === 'number') {
			out[key] = lastFour(String(inner));
			continue;
		}
		out[key] = maskMollie(inner, options, depth + 1);
	}
	if (
		out.resource === 'terminal-pairing-code' &&
		options.operationId !== 'terminals.requestPairingCode'
	) {
		const { code: _code, details, ...kept } = out;
		const shown: Record<string, unknown> = { ...kept };
		if (typeof details === 'object' && details !== null) {
			const { qrCode: _qrCode, ...rest } = details as Record<string, unknown>;
			shown.details = rest;
		} else if (details !== undefined) {
			shown.details = details;
		}
		return shown;
	}
	if (out.resource === 'evidence') {
		const links = out._links;
		if (typeof links === 'object' && links !== null) {
			const { download: _download, ...rest } = links as Record<string, unknown>;
			const { _links: _dropped, ...kept } = out;
			return Object.keys(rest).length > 0 ? { ...kept, _links: rest } : kept;
		}
	}
	return out;
}
