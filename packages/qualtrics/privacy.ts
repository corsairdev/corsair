const alphanumeric = /[\p{L}\p{N}]/u;
const secretField =
	/^(?:authorization|sharedKey|x-api-token|api[_-]?key|(?:access|refresh|preview|delivery|management)[_-]?token|client[_-]?secret|webhook[_-]?secret|(?:block)?password|headers|requestHeaders|mailingListId|recipientEmail|recipientPhone|recipientFirstName|recipientLastName|ipAddress|locationLatitude|locationLongitude)$/i;
const email = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
const phone =
	/(?:\+\d{7,15}|(?:\+\d{1,3}[-. ]?)?(?:\(\d{3}\)[-. ]?|\d{3}[-. ])\d{3}[-. ]\d{4})\b/g;
const vendor =
	/(?<![\w@.-])(?:support@qualtrics\.com|(?:[a-z0-9-]+\.)*qualtrics\.com)(?![\w-]|\.[\w-])/gi;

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
	function visit(value: unknown, name: string, userFields = false) {
		if (typeof value === 'string') {
			if (
				!userFields &&
				/^(form|offset|pageSize|QuestionType|Selector|SubSelector|format|Language|ProjectCategory|SurveyStatus)$/i.test(
					name,
				)
			)
				return;
			if (secretField.test(name) || value.length >= 3) add(value);
		} else if (Array.isArray(value)) {
			for (const item of value) visit(item, name, userFields);
		} else if (typeof value === 'object' && value !== null) {
			for (const [key, item] of Object.entries(value))
				visit(item, key, userFields || name === 'embeddedData');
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

export function cleanQualtricsOutput(
	value: unknown,
	credentials: readonly string[],
	section?: 'sso-options' | 'sso-token',
): unknown {
	if (Array.isArray(value))
		return value.map((item) =>
			cleanQualtricsOutput(item, credentials, section),
		);
	if (value !== null && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						!secretField.test(key) &&
						!(section === 'sso-token' && /^key$/i.test(key)),
				)
				.map(([key, item]) => {
					// Qualtrics exposes the token encryption key at SSOOptions.token.Key.
					const child = /^ssooptions$/i.test(key)
						? 'sso-options'
						: section === 'sso-options' && /^token$/i.test(key)
							? 'sso-token'
							: undefined;
					return [key, cleanQualtricsOutput(item, credentials, child)];
				}),
		);
	}
	if (typeof value !== 'string') return value;
	let clean = value.replace(
		/([?&](?:access_token|authtoken|api_key|token|signature|x-amz-[\w-]+)=)[^&\s"'<>]+/gi,
		'$1[REDACTED]',
	);
	for (const credential of credentials)
		if (credential) clean = clean.replaceAll(credential, '[REDACTED]');
	return clean;
}
