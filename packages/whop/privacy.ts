const alphanumeric = /[\p{L}\p{N}]/u;
const secretField =
	/^(?:authorization|password|token|secret|(?:api|access|secret|client)[_-]?(?:key|token|secret)|refresh[_-]?token|client[_-]?id|(?:[a-z0-9]+[_-])*(?:key|secret|token|password|credential)|(?:(?:customer|buyer|recipient|signer)[_-]?)?(?:emails?|phones?)(?:[_-]?(?:address|number))?|(?:shipping|billing|mailing|ip)[_-]?address|recovery[_-]?url|manage[_-]?url|pdf[_-]?download[_-]?url|token[_-]?secret|latitude|longitude)$/i;
const email = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
const phone =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
const vendor =
	/(?<![\w@.-])(?:(?:support|api)@whop\.com|(?:[a-z0-9-]+\.)*whop\.com)(?![\w-]|\.[\w-])/gi;

export function errorRedactor(
	credentials: readonly string[],
	values: Record<string, unknown>,
) {
	const sent = new Set<string>();
	const sentCredentials = new Set<string>();
	let overBudget = false;
	const add = (values: Set<string>, value: string) => {
		if (value.length > 4096 || sent.size + sentCredentials.size >= 512) {
			overBudget = true;
			return;
		}
		if (!alphanumeric.test(value)) return;
		values.add(value);
		values.add(encodeURIComponent(value.toWellFormed()));
		values.add(new URLSearchParams({ v: value }).toString().slice(2));
		values.add(JSON.stringify(value).slice(1, -1));
	};
	function visit(value: unknown, name: string, privateParent = false) {
		if (overBudget) return;
		const sensitive = privateParent || secretField.test(name);
		if (typeof value === 'string') {
			if (
				!sensitive &&
				/^(limit|offset|sort|mode|state|filter|type|post_format)$/i.test(name)
			)
				return;
			if (sensitive) add(sentCredentials, value);
			else if (value.length >= 3) add(sent, value);
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, name, sensitive);
		} else if (typeof value === 'object' && value !== null) {
			for (const [key, item] of Object.entries(value))
				visit(item, key, sensitive);
		}
	}
	for (const [name, value] of Object.entries(values)) visit(value, name);
	const privateValues = [...sent].sort((a, b) => b.length - a.length);
	for (const credential of credentials) add(sentCredentials, credential);
	const privateCredentials = [...sentCredentials].sort(
		(a, b) => b.length - a.length,
	);
	return (result: string) => {
		if (overBudget || result.length > 4096) return '';
		const protectedParts = [...result.matchAll(vendor)].map(
			(match) => [match.index, match.index + match[0].length] as const,
		);
		const mask = new Uint8Array(result.length);
		const credentialMask = new Uint8Array(result.length);
		const protect = new Uint8Array(result.length);
		for (const [from, to] of protectedParts) protect.fill(1, from, to);
		for (const credential of privateCredentials) {
			for (
				let at = result.indexOf(credential);
				at >= 0;
				at = result.indexOf(credential, at + credential.length)
			)
				credentialMask.fill(1, at, at + credential.length);
		}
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
			const privateCharacter =
				credentialMask[i] === 1 || (mask[i] === 1 && protect[i] !== 1);
			if (!privateCharacter) output += result[i];
			else if (!redacting) output += '[REDACTED]';
			redacting = privateCharacter;
		}
		return output;
	};
}

export function cleanWhopOutput(
	value: unknown,
	credentials: readonly string[],
): unknown {
	if (Array.isArray(value))
		return value.map((item) => cleanWhopOutput(item, credentials));
	if (value !== null && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !secretField.test(key))
				.map(([key, item]) => [key, cleanWhopOutput(item, credentials)]),
		);
	}
	if (typeof value !== 'string') return value;
	const trimmed = value.trimStart();
	if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
		try {
			return JSON.stringify(cleanWhopOutput(JSON.parse(value), credentials));
		} catch {
			/* The field contains ordinary text. */
		}
	}
	let clean = value.replace(
		/([?&](?:access_token|client_id|api_key|share_key|token|sig|signature|code|client_secret|x-amz-[\w-]+)=)[^&\s"'<>]+/gi,
		'$1[REDACTED]',
	);
	for (const credential of credentials)
		if (credential)
			clean = clean
				.replaceAll(credential, '[REDACTED]')
				.replaceAll(
					encodeURIComponent(credential.toWellFormed()),
					'[REDACTED]',
				);
	return clean;
}
