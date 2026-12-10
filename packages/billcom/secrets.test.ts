// Y27: every field name an answer can carry (every union member, nested object, list item and
// map value of every output schema) is checked against the secret-name pattern, the Y27
// addendum's words included (otp, pin, passcode, signature, names ending in key/token/secret).
// Each match is a reviewed decision, listed here; a new one fails until someone looks at it.
import { billcomEndpointMeta } from './endpoints/catalog';
import { billcomDefinitions, billcomOperations } from './endpoints/manifest';

const WORDS = new Set([
	'otp',
	'pin',
	'passcode',
	'password',
	'signature',
	'secret',
	'token',
	'apikey',
]);

function looksSecret(name: string): boolean {
	const words = name.match(/[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\d+/g) ?? [];
	return (
		words.some((word) => WORDS.has(word.toLowerCase())) ||
		/(key|token|secret)$/i.test(name)
	);
}

// `unknown` because the schemas are raw JSON Schema from the manifest.
function walk(
	schema: unknown,
	where: string,
	seen: ReadonlySet<string>,
	found: Map<string, Set<string>>,
) {
	if (typeof schema !== 'object' || schema === null) return;
	const node = schema as Record<string, unknown>;
	if (typeof node.$ref === 'string') {
		if (seen.has(node.$ref)) return;
		walk(
			billcomDefinitions[node.$ref],
			where,
			new Set([...seen, node.$ref]),
			found,
		);
		return;
	}
	for (const key of ['allOf', 'anyOf', 'oneOf']) {
		const members = node[key];
		if (Array.isArray(members)) {
			for (const member of members) walk(member, where, seen, found);
		}
	}
	walk(node.items, `${where}[]`, seen, found);
	walk(node.additionalProperties, `${where}{}`, seen, found);
	const properties = node.properties;
	if (typeof properties === 'object' && properties !== null) {
		for (const [name, inner] of Object.entries(properties)) {
			if (looksSecret(name)) {
				const places = found.get(name) ?? new Set<string>();
				places.add(where);
				found.set(name, places);
			}
			walk(inner, `${where}.${name}`, seen, found);
		}
	}
}

describe('secret-looking fields in answers (Y27)', () => {
	it('finds only the reviewed names', () => {
		const found = new Map<string, Set<string>>();
		for (const operation of billcomOperations) {
			walk(operation.output, operation.id, new Set(), found);
		}
		expect([...found.keys()].sort()).toEqual([
			// Y70: the X-Idempotent-Key the call sent, returned so a retry can reuse it. It only
			// replays that one create; it opens nothing.
			'idempotencyKey',
			// An approval rule's condition: "Rule key. Currently, only `BILL_AMOUNT` is supported".
			'key',
			// A bank branch record's key ("Bank branch info for a Bank account"), not a credential.
			'primaryKey',
			// The PAN token: the gated read below.
			'token',
		]);
		expect([...(found.get('token') ?? [])]).toEqual([
			'spend.cards.getPanToken',
		]);
		expect([...(found.get('idempotencyKey') ?? [])].sort()).toEqual([
			'webhookSubscriptions.create',
			'webhookSubscriptions.rotateSecurityKey',
		]);
	});

	it('gates the one answer that carries a credential', () => {
		// "The token reveals the full card number and CVV in BILL's card display."
		expect(billcomEndpointMeta['spend.cards.getPanToken'].riskLevel).toBe(
			'destructive',
		);
	});

	it('matches the addendum words', () => {
		for (const name of [
			'otp',
			'otpDetails',
			'cardPin',
			'passcode',
			'signature',
			'apiKey',
			'refreshToken',
			'clientSecret',
		]) {
			expect([name, looksSecret(name)]).toEqual([name, true]);
		}
		for (const name of [
			'shipping',
			'spinner',
			'securityKeyStored',
			'opinion',
		]) {
			expect([name, looksSecret(name)]).toEqual([name, false]);
		}
	});
});
