const SECRET =
	/^(?:access[_-]?key|api[_-]?key|password|secret|token|cookie|authorization|credentials)$/i;
const PRIVATE_LINK =
	/https?:\/\/[^\s"<>]+[?&](?:opointdata|key|token|sig(?:nature)?|x-amz-[\w-]+)=/i;

export function protectOpointOutput(
	value: unknown,
	key: string,
	depth = 0,
): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		if (PRIVATE_LINK.test(value)) return '[REDACTED]';
		return key && (key.length >= 12 || value === key)
			? value.replaceAll(key, '[REDACTED]')
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => protectOpointOutput(item, key, depth + 1));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !SECRET.test(name) && name !== key)
			.map(([name, item]) => [name, protectOpointOutput(item, key, depth + 1)]),
	);
}
