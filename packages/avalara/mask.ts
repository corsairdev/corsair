/**
 * Rule 15: answers keep AvaTax's records but not values that work on their
 * own. The same mask runs on every operation's answer (Y44).
 *
 * - Tax ID numbers come back as `****` plus the last 4 characters, under
 *   every name AvaTax gives them (Y100): a company's, customer's or vendor's
 *   taxpayer ID (EIN, or a sole proprietor's SSN), the customer tax number on
 *   an exemption certificate or a transaction line (`exemptionNumber`,
 *   `exemptNo`, `exemptionNo`, `idNo`, ...), VAT and business registration
 *   numbers.
 * - A funding request's `methodReturn.javaScript` (the funding setup widget:
 *   whoever loads it can submit the company's bank funding details) is left
 *   out of every answer except `fundingRequests.getWidget`, which needs
 *   approval for it; `javaScriptReady` stays.
 * - A CertExpress invitation's `requestLink` lets whoever opens it file
 *   exemption certificates for that customer: left out of every answer,
 *   `certExpressInvites.create` included (AvaTax emails it to the customer).
 * - Links lose their credentials in links.ts (Y50), on every answer.
 * - Audit records (`accounts.audit`) lose `referenceAuthorization` ("reserved
 *   for Avalara internal usage"), and calls to routes that carry passwords or
 *   keys lose their request and response bodies.
 * - Y66: every other audited `requestBody` / `responseBody` is the call's JSON
 *   as a string, so it is parsed, given the same masks and link cleanup, and
 *   written back: a customer's taxpayer ID or a CertExpress `requestLink`
 *   inside it doesn't come back whole.
 * - An object nested deeper than the mask reads is left out (fails closed).
 */
import { withoutAnyLinkCredentials } from './links';

/**
 * Fields that hold a full tax ID number, found by AvaTax's own descriptions
 * ("Taxpayer ID number", "The customer Tax Id Number (tax_number) associated
 * with a certificate", "Indicates the tax number passed in for the
 * certificate", "VAT number for the customer/supplier", ...).
 */
const TAX_ID_KEYS = new Set([
	'taxpayerIdNumber',
	'taxPayerIdNumber',
	'tin',
	'employerIdentificationNumber',
	'businessIdentificationNo',
	'taxId',
	'exemptNo',
	'exemptionNo',
	'exemptionNumber',
	'exemptionCode',
	'idNo',
	'taxNumber',
	'actualTaxNumber',
	'expectedTaxNumber',
	'vatNumber',
	'vatRegistrationId',
]);

/** The one operation whose answer is the funding widget's script. */
const WIDGET_OPERATION = 'fundingRequests.getWidget';

/** What an object nested deeper than MAX_DEPTH becomes. */
export const AVALARA_TOO_DEEP = '[left out: nested too deep to mask]';

/** Audited routes whose bodies carry passwords, license keys or tokens. */
const SECRET_ROUTE =
	/password|licensekey|ecommercetoken|registrar|provisioning|firmclientlinkage/i;

/** Fields that carry another call's body as a string (AuditModel). */
const JSON_STRING_KEYS = new Set(['requestBody', 'responseBody']);

/** What a body that looks like JSON but doesn't parse (cut short) becomes. */
export const AVALARA_UNPARSED_BODY =
	'[left out: not complete JSON, so it could not be masked]';

/** How deep an answer is walked; AvaTax nests a few levels at most. */
const MAX_DEPTH = 12;

/** `12-3456789` → `****6789`. Values of 4 characters or fewer become `****`. */
export function maskAvalaraTaxId(value: string): string {
	const compact = value.replace(/[\s-]/g, '');
	return compact.length > 4 ? `****${compact.slice(-4)}` : '****';
}

/**
 * A body kept as a string: "This value is returned as a string regardless of
 * whether it's JSON". Text that isn't JSON stays as it is.
 */
function maskJsonString(text: string, depth: number, widget: boolean): string {
	const start = text.trimStart()[0];
	if (start !== '{' && start !== '[') return text;
	// `unknown` because the body is another call's untrusted JSON.
	let parsed: unknown;
	try {
		parsed = JSON.parse(text);
	} catch {
		return AVALARA_UNPARSED_BODY;
	}
	return JSON.stringify(
		withoutAnyLinkCredentials(walk(parsed, depth + 1, widget)),
	);
}

// `unknown` because answers are untrusted provider JSON until the output schema parses them.
function walk(value: unknown, depth: number, widget: boolean): unknown {
	if (typeof value !== 'object' || value === null) return value;
	// Fails closed: what the walk can't read isn't handed back unmasked.
	if (depth > MAX_DEPTH) return AVALARA_TOO_DEEP;
	if (Array.isArray(value)) {
		return value.map((item) => walk(item, depth + 1, widget));
	}
	// `unknown` because each field keeps its own type.
	const record = value as Record<string, unknown>;
	const secretCall =
		typeof record.requestUrl === 'string' &&
		SECRET_ROUTE.test(record.requestUrl);
	// `unknown` because each field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, field] of Object.entries(record)) {
		if (key === 'requestLink' || key === 'referenceAuthorization') continue;
		if (key === 'javaScript' && !widget) continue;
		if (secretCall && (key === 'requestBody' || key === 'responseBody')) {
			continue;
		}
		if (JSON_STRING_KEYS.has(key) && typeof field === 'string') {
			result[key] = maskJsonString(field, depth, widget);
			continue;
		}
		result[key] =
			TAX_ID_KEYS.has(key) &&
			(typeof field === 'string' || typeof field === 'number') &&
			String(field).length > 0
				? maskAvalaraTaxId(String(field))
				: walk(field, depth + 1, widget);
	}
	return result;
}

/** The answer of any operation with the masks above applied. */
// `unknown` because answers are untrusted provider JSON until the output schema parses them.
export function maskAvalaraAnswer(id: string, answer: unknown): unknown {
	return walk(answer, 0, id === WIDGET_OPERATION);
}
