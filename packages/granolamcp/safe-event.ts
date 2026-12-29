// Event history must not contain caller-provided content (meeting IDs, search
// text, notes). The event type identifies the operation; only numeric
// pagination fields are kept.
export function safeEventPayload(
	input: Record<string, unknown>,
): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(
			([key, value]) =>
				(key === 'limit' || key === 'offset') &&
				typeof value === 'number' &&
				Number.isFinite(value),
		),
	);
}
