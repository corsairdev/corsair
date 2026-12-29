const confidentialField =
	/^(?:authorization|cookie|access_token|refresh_token|token|secret|webhook_secret|signature|api_key|password|private_key|client_secret)$/i;
const signedParameters =
	/[?&](?:access[_-]?(?:key|token)|api[_-]?key|key|token|signature|sig|secret|x-amz-[a-z-]+|x-goog-[a-z-]+|key-pair-id|policy)=/i;

function maskText(value: string, key: string): string {
	const text = key ? value.replaceAll(key, '[REDACTED]') : value;
	return text.replace(/https?:\/\/[^\s<>"']+/gi, (url) =>
		signedParameters.test(url) || /^https?:\/\/[^/]+@/i.test(url)
			? '[REDACTED]'
			: url,
	);
}

/** Scrub the parsed response in place, including deep task subtrees. */
// The response may be any Quire JSON value, including free-form storage values.
export function maskQuireOutput(value: unknown, key = ''): unknown {
	if (typeof value === 'string') return maskText(value, key);
	const pending = [value];
	while (pending.length > 0) {
		const node = pending.pop();
		if (node === null || typeof node !== 'object') continue;
		const fields = node as Record<string, unknown>;
		for (const [name, item] of Object.entries(fields)) {
			const field = name
				.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
				.replaceAll('-', '_');
			if (confidentialField.test(field)) {
				delete fields[name];
			} else if (typeof item === 'string') {
				fields[name] = maskText(item, key);
			} else if (item !== null && typeof item === 'object') {
				pending.push(item);
			}
		}
	}
	return value;
}
