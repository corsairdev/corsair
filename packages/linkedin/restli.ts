// Rest.li 2.0 query encoding, which LinkedIn's versioned /rest APIs expect when
// X-Restli-Protocol-Version: 2.0.0 is sent.
//
// In Rest.li 2.0, structured values are written inline: objects as
// (key:value,key:value), arrays as List(a,b). The structural characters
// ( ) , : stay as they are, while every key and leaf value is percent-encoded,
// so a URN like urn:li:organization:123 is sent as urn%3Ali%3Aorganization%3A123.
// Example from LinkedIn's Audience Counts docs:
//   targetingCriteria=(include:(and:List((or:(urn%3Ali%3AadTargetingFacet%3Alocations:List(urn%3Ali%3Ageo%3A102221843))))))
// Core's query serializer runs encodeURIComponent over the whole value, which
// would also encode the structural : and , characters, so these values are
// built here and passed to the client as pre-encoded Rest.li expressions.

/** A query value that is already a Rest.li 2.0 expression; sent unchanged. */
export type RestliExpression = { readonly restli: string };

export type RestliQueryValue =
	| string
	| number
	| boolean
	| RestliExpression
	| undefined;

export type RestliQuery = Record<string, RestliQueryValue>;

/**
 * Percent-encodes one Rest.li key or leaf value. encodeURIComponent leaves
 * ( ) ' unescaped, but Rest.li 2.0 reserves them, so they are escaped too.
 */
export function encodeRestliValue(value: string | number | boolean): string {
	return encodeURIComponent(String(value))
		.replace(/\(/g, '%28')
		.replace(/\)/g, '%29')
		.replace(/'/g, '%27');
}

/** Serializes a JSON-like value to Rest.li 2.0 syntax (objects, arrays, scalars). */
export function toRestli(value: unknown): string {
	if (Array.isArray(value)) {
		return `List(${value.map(toRestli).join(',')})`;
	}
	if (value !== null && typeof value === 'object') {
		const parts = Object.entries(value as Record<string, unknown>)
			.filter(([, v]) => v !== undefined)
			.map(([k, v]) => `${toRestli(k)}:${toRestli(v)}`);
		return `(${parts.join(',')})`;
	}
	// Rest.li 2.0 writes an empty string as '', so List('') isn't List().
	if (value === '') return "''";
	if (
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean'
	) {
		return encodeRestliValue(value);
	}
	// null and undefined have no Rest.li 2.0 form; send an empty string.
	return "''";
}

/** Wraps a serialized Rest.li value so the client sends it unencoded. */
export function restli(value: unknown): RestliExpression {
	return { restli: toRestli(value) };
}

/** `List(a,b)` with each item percent-encoded, as Rest.li 2.0 expects. */
export function restliList(values: ReadonlyArray<string>): RestliExpression {
	return restli([...values]);
}

/**
 * Builds a query string. Plain values are percent-encoded; Rest.li
 * expressions are appended as they are. Undefined values are skipped.
 */
export function buildRestliQueryString(query: RestliQuery | undefined): string {
	if (!query) return '';
	const parts: string[] = [];
	for (const [key, value] of Object.entries(query)) {
		if (value === undefined) continue;
		const encoded =
			typeof value === 'object' ? value.restli : encodeRestliValue(value);
		parts.push(`${encodeURIComponent(key)}=${encoded}`);
	}
	return parts.length > 0 ? `?${parts.join('&')}` : '';
}

/** Path segment for a URN key, e.g. /rest/posts/urn%3Ali%3Ashare%3A123. */
export function encodeUrnPath(urn: string): string {
	return encodeURIComponent(urn);
}

// Rest.li projection syntax: field names, ( ) , and the ~ decoration marker.
const PROJECTION_PATTERN = /^[A-Za-z0-9_(),~:.*$-]+$/;

/**
 * A projection such as (id,localizedFirstName) is Rest.li syntax and is sent
 * unencoded. Anything outside the projection character set is percent-encoded
 * instead, so caller input can never add query parameters.
 */
export function projectionParam(
	projection: string | undefined,
): RestliQueryValue {
	if (!projection) return undefined;
	return PROJECTION_PATTERN.test(projection)
		? { restli: projection }
		: projection;
}
