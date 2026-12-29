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

/**
 * The API address for the endpoint, booking page or admin address that people copy.
 * The key goes there, so it has to be a place of SimplyBook.me, or the one host the
 * developer named as `enterpriseHost`.
 */
export function api(raw: string, enterpriseHost?: string) {
	const url = parse(raw);
	const host = url?.hostname ?? '';
	const domain = DOMAINS.find((d) => host === d || host.endsWith(`.${d}`));
	const own = Boolean(
		enterpriseHost && host && host === parse(enterpriseHost)?.hostname,
	);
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
			'Invalid SimplyBook.me address. Copy the REST API Endpoint from Custom Features > API, such as https://user-api-v2.simplybook.me. A company with a domain of its own names it in the plugin option enterpriseHost.',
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
