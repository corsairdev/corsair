const confidentialField =
	/(?:password|secret|credential|(?:access|refresh|session|auth)[-_]?token|private[-_]?key|connection[-_]?string|authorization|password|emailaddress|userprincipalname|userid|clientip|ipaddress)/i;
const secretLink =
	/[?&](?:x-amz-[\w-]+|token|apiKey|key|signature|secret|sig)=/i;

/** Reduce sensitive identity and authentication data in potentially open Graph audit records. */
export function filterPurviewOutput(value: unknown, depth = 0): unknown {
	if (depth > 35) return undefined;
	if (typeof value === 'string') {
		const trimmed = value.trimStart();
		if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
			try {
				return JSON.stringify(
					filterPurviewOutput(JSON.parse(value), depth + 1),
				);
			} catch {
				// Ordinary non-JSON text can also start with a bracket.
			}
		}
		return secretLink.test(value) || /AccountKey=|SharedAccessKey=/i.test(value)
			? undefined
			: value;
	}
	if (Array.isArray(value))
		return value.map((item) => filterPurviewOutput(item, depth + 1));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, child]) => {
			if (confidentialField.test(name)) return [];
			const filtered = filterPurviewOutput(child, depth + 1);
			return filtered === undefined ? [] : [[name, filtered]];
		}),
	);
}
