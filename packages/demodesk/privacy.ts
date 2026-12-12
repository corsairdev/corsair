const secretUrlSegment =
	/([?&](?:access_token|client_id|api_key|share_key|token|secret|password|code|signature|sig|x-goog-[\w-]+|x-amz-[\w-]+)=)[^&\s"'<>]+/gi;
const alphanumeric = /[\p{L}\p{N}]/u;
const secretField =
	/^(?:authorization|password|pin|passcode|secret|token|signatures|(?:x[_-]?)?(?:api|access|secret|client|idempotency)[_-]?(?:key|token|secret)|refresh[_-]?token|client[_-]?id|share[_-]?key|signing[_-]?secret|signature|headers|qr[_-]?code|(?:join|invite|subscribe|subscription)[_-]?url|ip(?:Address)?|email|phone|latitude|longitude|webhook[_-]?url)$/i;
const email = /(?<![\w.+-])[\w.+-]{1,64}@[\w.-]{1,253}\.[A-Za-z]{2,63}/g;
const phone =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
const vendor =
	/(?<![\w@.-])(?:support@demodesk\.com|(?:[a-z0-9-]+\.)*demodesk\.com)(?![\w-]|\.[\w-])/gi;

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
				/^(order|direction|status|type|kind|op|field|format|visibility|recordingAccess|feature|locale)$/.test(
					name,
				)
			)
				return;
			if (value.length >= 3) add(value);
		} else if (
			typeof value === 'number' &&
			/^(?:id|.*_id|phone|target|number)$/.test(name)
		) {
			add(String(value));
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
		return maskUrlSecrets(output);
	};
}

const outputSecretField =
	/^(?:authorization|password|secret|tokens|(?:x[_-]?)?(?:api|access|secret|client|refresh|webhook|signing)[_-]?(?:key|token|secret|url)|signature|headers|temporaryDirectUrl|temporaryVideoUrl|downloadUrl|customerUrl|hostUrl)$/i;
const eventPrivateField =
	/^(?:email|hostEmail|phone|latitude|longitude|link|url|participant(?:FirstName|LastName|Name|Company)|notes)$/i;

export function cleanVendorOutput(
	value: unknown,
	share = false,
	event = false,
): unknown {
	if (Array.isArray(value))
		return value.map((item) => cleanVendorOutput(item, share, event));
	if (value !== null && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						!outputSecretField.test(key) &&
						(share || key !== 'shareUrl') &&
						(event || key !== 'token') &&
						(!event || !eventPrivateField.test(key)),
				)
				.map(([key, item]) => [
					key,
					share && key === 'shareUrl'
						? item
						: cleanVendorOutput(item, share, event),
				]),
		);
	if (typeof value !== 'string') return value;
	const clean = maskUrlSecrets(value);
	return event
		? clean.replace(email, '[REDACTED]').replace(phone, '[REDACTED]')
		: clean;
}

function maskUrlSecrets(value: string) {
	return value.replace(secretUrlSegment, '$1[REDACTED]');
}
