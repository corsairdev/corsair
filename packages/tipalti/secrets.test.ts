// Y27: every field name an answer can carry (every union member, nested object, list item and
// map value of every output schema) is checked against the secret-name pattern, the Y27
// addendum's words included (otp, pin, passcode, signature, names ending in key/token/secret).
// Each match is a reviewed decision, listed here; a new one fails until someone looks at it.
import { tipaltiDefinitions, tipaltiOperations } from './endpoints/manifest';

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
			tipaltiDefinitions[node.$ref],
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
		for (const operation of tipaltiOperations) {
			walk(operation.output, operation.id, new Set(), found);
		}
		// No answer field has a secret-looking name; bank and card numbers in payment
		// methods are masked by name in mask.ts (rule 15).
		expect([...found.keys()]).toEqual([]);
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
