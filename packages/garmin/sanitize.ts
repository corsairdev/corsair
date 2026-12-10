/**
 * What the plugin changes in a Garmin answer before it is parsed. The data
 * is the user's own, but some activity fields are not theirs to hand on:
 * - other Garmin users' names and photos on likes and comments
 *   (`activityLikeFullNames`, `activityLikeDisplayNames`,
 *   `activityLikeProfileImageUrls`, and each comment's author and like
 *   fields) are dropped (Y100);
 * - a sensor's `serialNumber`, a device identifier, is dropped (Y42);
 * - an activity image whose link expires (`expirationTimestamp` set: "Image
 *   url will not be accessible after the expiration time") loses `url`,
 *   `smallUrl` and `mediumUrl`, keeping the timestamp; signing parameters
 *   in a `videoUrl` are masked (Y50, Y62).
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeGarminResponse(
	id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	return id.startsWith('activities.') ? withoutOthersAndLinks(body, 0) : body;
}

// `unknown` because the answer is untrusted provider JSON.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Fields that name or picture another Garmin user. */
const OTHER_PEOPLE = new Set([
	'activityLikeFullNames',
	'activityLikeDisplayNames',
	'activityLikeProfileImageUrls',
	'authorFullName',
	'authorDisplayName',
	'authorImageUrl',
	'authorProfileImageUrl',
	'activityCommentLikeFullNames',
	'activityCommentLikeDisplayNames',
	'activityCommentLikeProfileImageUrls',
]);

/** Query parameters that sign a link (S3, CloudFront, generic). */
const SIGNING_PARAM =
	/^(x-amz-|signature$|sig$|expires$|key-pair-id$|policy$|token$)/i;

/** A link with its signing parameters replaced by `***`. */
// `unknown` because the URL comes from the answer.
export function maskedSignedUrl(url: unknown): unknown {
	if (typeof url !== 'string') return url;
	try {
		const parsed = new URL(url);
		let changed = false;
		for (const name of [...parsed.searchParams.keys()]) {
			if (SIGNING_PARAM.test(name)) {
				parsed.searchParams.set(name, '***');
				changed = true;
			}
		}
		return changed ? parsed.toString() : url;
	} catch {
		return url;
	}
}

// `unknown` because each value is copied as it came, minus the fields above.
function withoutOthersAndLinks(value: unknown, depth: number): unknown {
	if (depth > 12) return value;
	if (Array.isArray(value))
		return value.map((item) => withoutOthersAndLinks(item, depth + 1));
	if (!isRecord(value)) return value;
	const expiring =
		value.expirationTimestamp !== undefined &&
		value.expirationTimestamp !== null;
	// `unknown` because each kept field keeps its own type.
	const result: Record<string, unknown> = {};
	for (const [key, inner] of Object.entries(value)) {
		if (OTHER_PEOPLE.has(key) || key === 'serialNumber') continue;
		if (
			expiring &&
			(key === 'url' || key === 'smallUrl' || key === 'mediumUrl')
		)
			continue;
		result[key] =
			key === 'videoUrl'
				? maskedSignedUrl(inner)
				: withoutOthersAndLinks(inner, depth + 1);
	}
	return result;
}
