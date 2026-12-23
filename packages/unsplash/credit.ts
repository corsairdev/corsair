// The credit Unsplash asks for wherever a photo is shown.
// https://help.unsplash.com/en/articles/2511315-guideline-attribution
const site = 'https://unsplash.com/';
// unknown: this walks the response before its schema has checked it, and
// photos sit at different depths in each operation's response.
type Fields = Record<string, unknown>;

const isFields = (value: unknown): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const text = (value: unknown) =>
	typeof value === 'string' && value ? value : undefined;

function tagged(address: string, appName?: string) {
	const url = new URL(address);
	if (appName) {
		url.searchParams.set('utm_source', appName);
		url.searchParams.set('utm_medium', 'referral');
	}
	return url.href;
}

function pageOf(item: Fields) {
	const html = isFields(item.links) ? text(item.links.html) : undefined;
	return html && URL.canParse(html) ? html : undefined;
}

function creditFor(photo: Fields, user: Fields, appName?: string) {
	const username = text(user.username);
	const photographer = text(user.name) ?? username;
	const profile =
		pageOf(user) ??
		(username && `${site}@${encodeURIComponent(username.toWellFormed())}`);
	if (!photographer || !profile) return;
	const page = pageOf(photo);
	return {
		photographer,
		photographer_url: tagged(profile, appName),
		...(page ? { photo_url: tagged(page, appName) } : {}),
		unsplash_url: tagged(site, appName),
	};
}

/**
 * Adds `credit` to every photo in a response, cover photos included, and
 * changes nothing else: the queries on photo.urls and links.download_location
 * are how Unsplash counts views and downloads.
 */
export function addCredits(value: unknown, appName?: string): unknown {
	if (Array.isArray(value))
		return value.map((item) => addCredits(item, appName));
	if (!isFields(value)) return value;
	const out: Fields = Object.fromEntries(
		Object.entries(value).map(([key, item]) => [
			key,
			addCredits(item, appName),
		]),
	);
	const credit =
		isFields(value.urls) && isFields(value.user)
			? creditFor(value, value.user, appName)
			: undefined;
	return credit ? { ...out, credit } : out;
}
