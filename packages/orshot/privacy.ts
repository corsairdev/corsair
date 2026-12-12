const secretUrlSegment =
	/([?&](?:access_token|client_id|api_key|share_key|token|secret|password|code|signature|sig|x-goog-[\w-]+|x-amz-[\w-]+)=)[^&\s"'<>]+/gi;
const alphanumeric = /[\p{L}\p{N}]/u;
const secretField =
	/^(?:authorization|password|pin|passcode|secret|token|signatures|(?:x[_-]?)?(?:api|access|secret|client|idempotency)[_-]?(?:key|token|secret)|refresh[_-]?token|client[_-]?id|share[_-]?key|signing[_-]?secret|signature|headers|request[_-]?headers|response[_-]?headers|request[_-]?body|response[_-]?body|connect[_-]?url|upload[_-]?url|signed[_-]?url|ip(?:Address)?|email|phone|latitude|longitude|webhook[_-]?url)$/i;
const keyPattern = /\b(?:orsk_|ors_|osr_|ost_|whsec_)[a-z0-9_-]{8,}\b/gi;
const email = /(?<![\w.+-])[\w.+-]{1,64}@[\w.-]{1,253}\.[A-Za-z]{2,63}/g;
const phone =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
const vendor =
	/(?<![\w@.-])(?:support@orshot\.com|(?:[a-z0-9-]+\.)*orshot\.com)(?![\w-]|\.[\w-])/gi;

export function errorRedactor(
	credentials: readonly string[],
	values: Record<string, unknown>,
) {
	const sent = new Set<string>();
	const secrets = new Set(credentials);
	const add = (value: string) => {
		if (!alphanumeric.test(value)) return;
		sent.add(value);
		sent.add(encodeURIComponent(value.toWellFormed()));
		sent.add(JSON.stringify(value).slice(1, -1));
	};
	function visit(
		value: unknown,
		name: string,
		secret = secretField.test(name),
	) {
		if (secret && (typeof value === 'number' || typeof value === 'string')) {
			secrets.add(String(value));
			return;
		}
		if (typeof value === 'string') {
			if (
				/^(model|style|type|method|image_format|mode|fit|material|blending_mode|decoration_method|aspect_ratio|location|source)$/.test(
					name,
				)
			)
				return;
			if (value.length >= 3) add(value);
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, name, secret);
		} else if (typeof value === 'object' && value !== null) {
			for (const [key, item] of Object.entries(value))
				visit(item, key, secret || secretField.test(key));
		}
	}
	for (const [name, value] of Object.entries(values)) visit(value, name);
	const privateValues = [...sent].sort((a, b) => b.length - a.length);
	return (source: string) => {
		const result = source;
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
		for (let index = 0; index < result.length; index++) {
			if (protect[index]) mask[index] = 0;
		}
		for (const match of result.matchAll(secretUrlSegment)) {
			const prefix = match[1];
			if (prefix)
				mask.fill(
					1,
					match.index + prefix.length,
					match.index + match[0].length,
				);
		}
		const normalizeEscapes = (value: string) =>
			value.replace(/%[a-f0-9]{2}/gi, (code) => code.toLowerCase());
		const encodedSource = normalizeEscapes(result);
		for (const credential of secrets) {
			if (!credential) continue;
			// Cloud APIs may percent-encode all bytes, including unreserved punctuation.
			const fullyEncoded = Buffer.from(credential)
				.toString('hex')
				.replace(/../g, '%$&');
			const variants = [
				[result, credential],
				[result, JSON.stringify(credential).slice(1, -1)],
				[
					encodedSource,
					normalizeEscapes(encodeURIComponent(credential.toWellFormed())),
				],
				[encodedSource, fullyEncoded],
			] as const;
			for (const [source, value] of variants) {
				for (
					let at = source.indexOf(value);
					at !== -1;
					at = source.indexOf(value, at + value.length)
				)
					mask.fill(1, at, at + value.length);
			}
		}
		let output = '';
		let redacting = false;
		for (let i = 0; i < result.length; i++) {
			const privateCharacter = mask[i] === 1;
			if (!privateCharacter) output += result[i];
			else if (!redacting) output += '[REDACTED]';
			redacting = privateCharacter;
		}
		return maskUrlSecrets(output).replace(keyPattern, '[REDACTED]');
	};
}

export function cleanVendorOutput(
	value: unknown,
	credentials: readonly string[],
	field = '',
): unknown {
	if (Array.isArray(value))
		return value.map((item) => cleanVendorOutput(item, credentials, field));
	if (value !== null && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						!secretField.test(key) ||
						(/^(?:mapping|mappings|modifications)$/.test(field) &&
							/^email$/i.test(key)),
				)
				.map(([key, item]) => [key, cleanVendorOutput(item, credentials, key)]),
		);
	}
	if (typeof value === 'number' && credentials.includes(String(value)))
		return '[REDACTED]';
	if (typeof value !== 'string') return value;
	if (/^data:[a-z0-9.+/-]+;base64,[a-z0-9+/]+=*$/i.test(value)) return value;
	let clean = maskUrlSecrets(value).replace(keyPattern, '[REDACTED]');
	if (!/^(?:uuid|task_id|request_id|id)$/.test(field)) {
		clean = clean.replace(email, '[REDACTED]');
		const renderCorrelation =
			field === 'metadata' && /^[a-z][a-z0-9._-]{0,63}\+\d{1,15}$/i.test(clean);
		if (!renderCorrelation) clean = clean.replace(phone, '[REDACTED]');
		if (field === 'metadata' && /^\d{7,15}$/.test(clean.trim()))
			clean = '[REDACTED]';
	}
	for (const credential of credentials) {
		if (!credential) continue;
		clean = clean.replaceAll(credential, '[REDACTED]');
		clean = clean.replaceAll(
			encodeURIComponent(credential.toWellFormed()),
			'[REDACTED]',
		);
	}
	return clean;
}

function maskUrlSecrets(value: string) {
	return value.replace(secretUrlSegment, '$1[REDACTED]');
}
