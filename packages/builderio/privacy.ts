const credentialName =
	/^(?:api[-_]?key|private[-_]?key|access[-_]?token|refresh[-_]?token|token|secret|password|authorization)$/i;
const keyedLink =
	/[?&](?:x-amz-[\w-]+|token|apiKey|key|password|signature|secret|sig|code)=/i;

export function filterBuilderioOutput(value: unknown, depth = 0): unknown {
	if (depth > 40) return undefined;
	if (typeof value === 'string')
		return keyedLink.test(value) ? undefined : value;
	if (Array.isArray(value))
		return value.map((item) => filterBuilderioOutput(item, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, child]) => {
			if (credentialName.test(name)) return [];
			const filtered = filterBuilderioOutput(child, depth + 1);
			return filtered === undefined ? [] : [[name, filtered]];
		}),
	);
}
