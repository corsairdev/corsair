const privateFields = new Set([
	'email',
	'first_name',
	'last_name',
	'token',
	'access_token',
	'refresh_token',
	'api_key',
	'password',
	'secret',
	'session',
	'session_token',
	'token_secret',
]);

/**
 * Redact bearer credentials except the explicit top-level credential on an
 * approved mint operation. The cursor on users.list is pagination metadata.
 */
export function filterMotherDuckOutput(
	value: unknown,
	operation: string,
	depth = 0,
): unknown {
	if (depth > 40) return undefined;
	if (Array.isArray(value))
		return value.map((child) =>
			filterMotherDuckOutput(child, operation, depth + 1),
		);
	if (typeof value !== 'object' || value === null) return value;
	const minted =
		depth === 0 &&
		(operation === 'tokens.create' || operation === 'tokens.createShortLived'
			? 'token'
			: operation === 'dives.createEmbedSession'
				? 'session'
				: undefined);
	return Object.fromEntries(
		Object.entries(value).flatMap(([name, child]) => {
			if (name !== minted && privateFields.has(name.toLowerCase())) return [];
			return [[name, filterMotherDuckOutput(child, operation, depth + 1)]];
		}),
	);
}
