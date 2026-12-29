const alphanumeric = /[\p{L}\p{N}]/u;
const secretField =
	/^(?:authorization|password|secret|signatures|access_code|otp|user_password|(?:api|access|secret|client|idempotency)[_-]?(?:key|token|secret)|refresh[_-]?token|client[_-]?id|share[_-]?key|signing[_-]?secret|signature|headers|webhook[_-]?url|email|latitude|longitude)$/i;
const email = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
const phone =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
const vendor =
	/(?<![\w@.-])(?:(?:support)@heyzine\.com|(?:[a-z0-9-]+\.)*heyzine\.com)(?![\w-]|\.[\w-])/gi;

export function explicitSecrets(value: unknown): string[] {
	if (Array.isArray(value)) return value.flatMap(explicitSecrets);
	if (!value || typeof value !== 'object') return [];
	return Object.entries(value).flatMap(([name, item]) =>
		/^(?:password|secret|access_code|otp|api_key)$/i.test(name) &&
		typeof item === 'string' &&
		item
			? [item]
			: explicitSecrets(item),
	);
}

export function errorRedactor(
	credentials: readonly string[],
	values: Record<string, unknown>,
) {
	const sent = new Set<string>();
	const add = (value: string) => {
		if (!alphanumeric.test(value)) return;
		sent.add(value);
		sent.add(encodeURIComponent(value.toWellFormed()));
		sent.add(JSON.stringify(value).slice(1, -1));
	};
	function visit(value: unknown, name: string) {
		if (typeof value === 'string') {
			if (
				/^(status|sortBy|sortOrder|type|channel|privacyStatus|privacyLevel|topics|duration|role|action|mimetype)$/i.test(
					name,
				)
			)
				return;
			if (secretField.test(name) || value.length >= 3) add(value);
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, name);
		} else if (typeof value === 'object' && value !== null) {
			for (const [key, item] of Object.entries(value)) visit(item, key);
		}
	}
	for (const [name, value] of Object.entries(values)) visit(value, name);
	const privateValues = [...sent].sort((a, b) => b.length - a.length);
	return (source: string) => {
		let result = source;
		for (const credential of credentials) {
			if (!credential) continue;
			result = result
				.replaceAll(credential, '[REDACTED]')
				.replaceAll(
					encodeURIComponent(credential.toWellFormed()),
					'[REDACTED]',
				);
		}
		const protectedParts = [...result.matchAll(vendor)].map(
			(match) => [match.index, match.index + match[0].length] as const,
		);
		const mask = new Uint8Array(result.length);
		const protect = new Uint8Array(result.length);
		for (const [from, to] of protectedParts) protect.fill(1, from, to);
		for (const value of privateValues) {
			if (!alphanumeric.test(value)) continue;
			for (
				let at = result.indexOf(value);
				at >= 0;
				at = result.indexOf(value, at + value.length)
			) {
				const end = at + value.length;
				if (
					alphanumeric.test(result.charAt(at - 1)) ||
					alphanumeric.test(result.charAt(end))
				)
					continue;
				mask.fill(1, at, end);
			}
		}
		for (const pattern of [email, phone]) {
			for (const match of result.matchAll(pattern))
				mask.fill(1, match.index, match.index + match[0].length);
		}
		let output = '';
		let redacting = false;
		for (let i = 0; i < result.length; i++) {
			const privateCharacter = mask[i] === 1 && protect[i] !== 1;
			if (!privateCharacter) output += result[i];
			else if (!redacting) output += '[REDACTED]';
			redacting = privateCharacter;
		}
		return output;
	};
}

export function maskHeyzineOutput(
	value: unknown,
	credentials: readonly string[],
): unknown {
	if (Array.isArray(value))
		return value.map((item) => maskHeyzineOutput(item, credentials));
	if (value !== null && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !secretField.test(key))
				.map(([key, item]) => [key, maskHeyzineOutput(item, credentials)]),
		);
	}
	if (typeof value !== 'string') return value;
	let clean = value.replace(
		/([?&](?:access_token|client_id|api_key|share_key|token|secret|signature|sig|x-goog-[\w-]+|x-amz-[\w-]+)=)[^&\s"'<>]+/gi,
		'$1[REDACTED]',
	);
	for (const credential of credentials) {
		if (!credential) continue;
		clean = clean
			.replaceAll(credential, '[REDACTED]')
			.replaceAll(encodeURIComponent(credential.toWellFormed()), '[REDACTED]');
	}
	return clean;
}
