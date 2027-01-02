/**
 * No local tables. An answer describes the present (what resolves, which
 * certificate is served, days until it expires), so a stored copy would soon
 * be wrong. OTI Labs caches each part itself, for as long as it stays useful.
 */
export const OtiLabsSchema = {
	version: '1.0.0',
	entities: {},
} as const;
