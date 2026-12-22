/**
 * The `shutDownOn` date of a parsed plugin-docs.yaml: the day the vendor's
 * service closed. The docs warning (scripts/plugin-deprecation-docs.ts) and the
 * npm message (scripts/deprecate-packages.mjs) both read it here, so they can't
 * disagree about whether calls still work.
 *
 * Returns undefined when it isn't set. Throws when it is set to anything but a
 * real YYYY-MM-DD date that has passed, or on a plugin that isn't deprecated.
 *
 * The fields are `unknown` because they come straight from a YAML file a person
 * wrote: a stricter type would claim a check that only happens here.
 *
 * @param {{ deprecated?: unknown, shutDownOn?: unknown } | null | undefined} docs
 * @returns {string | undefined}
 */
export function readShutDownOn(docs) {
	const value = docs?.shutDownOn;
	// An empty `shutDownOn:` parses as null. That is a mistake, not an omission.
	if (value === undefined) return undefined;
	const date =
		typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
			? new Date(`${value}T00:00:00Z`)
			: undefined;
	// 2026-02-31 parses as 3 March, so compare it with what was written.
	if (
		!date ||
		Number.isNaN(date.getTime()) ||
		date.toISOString().slice(0, 10) !== value
	) {
		throw new Error(
			`shutDownOn must be a real YYYY-MM-DD date, got ${JSON.stringify(value)}`,
		);
	}
	if (docs?.deprecated !== true) {
		throw new Error('shutDownOn needs `deprecated: true`');
	}
	// Both notices say the service has already shut down.
	if (date > new Date()) {
		throw new Error(`shutDownOn can't be in the future, got "${value}"`);
	}
	return value;
}
