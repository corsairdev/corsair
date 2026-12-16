const SECRET =
	/^(?:secret|signing_secret|api[_-]?key|access[_-]?token|refresh[_-]?token|password|authorization|email|confirmation_url|payment_credentials)$/i;
const KEYED_URL =
	/https?:\/\/[^\s"<>]+[?&](?:key|api[_-]?key|token|sig(?:nature)?|x-amz-[\w-]+)=/i;

export function protectFundmomentumOutput(
	value: unknown,
	key: string,
	depth = 0,
): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		if (KEYED_URL.test(value)) return '[REDACTED]';
		return key && (key.length >= 12 || value === key)
			? value.replaceAll(key, '[REDACTED]')
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => protectFundmomentumOutput(item, key, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !SECRET.test(name) && name !== key)
			.map(([name, item]) => [
				name,
				protectFundmomentumOutput(item, key, depth + 1),
			]),
	);
}
