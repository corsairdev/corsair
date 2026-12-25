/** Where SimplyBook.me runs. Each account lives in one of these places. */
const DOMAINS = [
	'simplybook.me',
	'simplybook.it',
	'simplybook.asia',
	'simplybook.us',
	'simplybook.vip',
	'simplybook.cc',
	'simplybook.pro',
	'enterpriseappointments.com',
	'simplybook.webnode.page',
	'servicebookings.net',
	'booking.names.uk',
	'booking.lcn.uk',
	'booking.register365.ie',
];
const API = 'user-api-v2.';

function parse(raw: string) {
	const text = raw.trim();
	try {
		return new URL(text.includes('://') ? text : `https://${text}`);
	} catch {
		return undefined;
	}
}

/** The API address for the endpoint, booking page or admin address that people copy. */
export function api(raw: string) {
	const url = parse(raw);
	const host = url?.hostname ?? '';
	const domain = DOMAINS.find((d) => host === d || host.endsWith(`.${d}`));
	// Large customers have a domain of their own, which the REST API Endpoint shows.
	const own =
		host.startsWith(API) && /^([a-z0-9-]+\.){2,}[a-z]{2,}$/.test(host);
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		raw.includes('\\') ||
		(!domain && !own)
	)
		throw new Error(
			'Invalid SimplyBook.me address. Copy the REST API Endpoint from Custom Features > API, such as https://user-api-v2.simplybook.me.',
		);
	return `https://${domain ? API + domain : host}`;
}

/** The company login, also when the whole address of the booking page was copied. */
export function company(raw: string) {
	const text = raw.trim();
	if (!/[./]/.test(text)) return text;
	const host = parse(text)?.hostname ?? '';
	const domain = DOMAINS.find((d) => host.endsWith(`.${d}`));
	const [name = ''] = host.split('.');
	return domain && !['www', 'secure', 'user-api', 'user-api-v2'].includes(name)
		? name
		: text;
}
