const alphanumeric = /[\p{L}\p{N}]/u;
const secretField =
	/^(?:authorization|password|(?:api|access|secret|client)[_-]?(?:key|token|secret)|refresh[_-]?token|client[_-]?id|share[_-]?key|signing[_-]?secret|signature|headers|webhook[_-]?url|auth[_-]?token|push[_-]?token|email[_-]?hash|gcm[_-]?id|private[_-]?key|priv|ip[_-]?address|ip|username|email|latitude|longitude)$/i;
const email = /(?<![\w.+-])[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
const phone =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
const vendor =
	/(?<![\w@.-])(?:(?:support)@aimtell\.com|(?:[a-z0-9-]+\.)*aimtell\.com)(?![\w-]|\.[\w-])/gi;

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
				/^(status|type|load|include|device_type|browser|max_type|autoPrompt|auto_hide)$/i.test(
					name,
				)
			)
				return;
			if (secretField.test(name) || value.length >= 3) add(value);
			if (value.length < 65_536 && /^[{[]/.test(value)) {
				let decoded: unknown;
				try {
					decoded = JSON.parse(value);
				} catch {
					return;
				}
				if (decoded && typeof decoded === 'object') visit(decoded, name);
			}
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
			if (!alphanumeric.test(credential)) continue;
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

export function maskAimtellOutput(
	value: unknown,
	credentials: readonly string[],
): unknown {
	if (Array.isArray(value))
		return value.map((item) => maskAimtellOutput(item, credentials));
	if (value !== null && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !secretField.test(key))
				.map(([key, item]) => [key, maskAimtellOutput(item, credentials)]),
		);
	}
	if (typeof value !== 'string') return value;
	if (value.length < 65_536 && /^[{[]/.test(value)) {
		let decoded: unknown;
		try {
			decoded = JSON.parse(value);
		} catch {
			decoded = undefined;
		}
		if (decoded && typeof decoded === 'object')
			return JSON.stringify(maskAimtellOutput(decoded, credentials));
	}
	let clean = value.replace(
		/([?&](?:access_token|client_id|api_key|share_key|token|signature|sig|x-goog-[\w-]+|x-amz-[\w-]+)=)[^&\s"'<>]+/gi,
		'$1[REDACTED]',
	);
	for (const credential of credentials)
		if (credential) clean = clean.replaceAll(credential, '[REDACTED]');
	return clean;
}
