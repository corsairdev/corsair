const PRIVATE_FIELD =
	/^(?:api[_-]?key|authorization|token|refresh[_-]?token|access[_-]?token|secret|password|signature)$/i;
const PRIVATE_URL =
	/https?:\/\/[^\s"<>]+[?&](?:api[-_]?key|token|sig(?:nature)?|x-amz-[\w-]+)=/i;

export function protectHevyOutput(
	value: unknown,
	key: string,
	depth = 0,
): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		if (PRIVATE_URL.test(value)) return '[REDACTED]';
		return key && (key.length >= 12 || value === key)
			? value.replaceAll(key, '[REDACTED]')
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => protectHevyOutput(item, key, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !PRIVATE_FIELD.test(name) && name !== key)
			.map(([name, item]) => [name, protectHevyOutput(item, key, depth + 1)]),
	);
}
