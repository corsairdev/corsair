type Failure = { code?: string; message?: string; details?: string };

function parse(body: string): Failure {
	try {
		return JSON.parse(body).error ?? {};
	} catch {
		return {};
	}
}

export const isBadKey = (body: string) =>
	parse(body).code === 'API_KEY_INVALID';
export function isNoMatch(status: number, body: string) {
	const { code, message = '' } = parse(body);
	return (
		status === 404 && code === 'NOT_FOUND' && /^No matches found/.test(message)
	);
}

/** Goes into every empty reply, because openFDA answers a mistake in the search in the same way. */
export const noMatch =
	'openFDA found nothing. It gives the same answer when a field name in the search does not exist, when a value for a field with .exact has other capitals, and when skip is past the last match. Before saying that there are none, check the field with the count operation, which refuses unknown fields.';

/** openFDA's own reasons, in words that say what to change. The search text itself is never repeated. */
export function explain(status: number, body: string) {
	const { code, message = '', details = '' } = parse(body);
	if (code === 'API_KEY_INVALID')
		return 'The API key is not valid. Check it, or connect without one.';
	if (code === 'API_KEY_MISSING')
		return 'openFDA wants a key for this call. Connect a free one from open.fda.gov, or ask for less.';
	if (status === 429)
		return 'The limit is reached: 240 calls a minute, and 1,000 a day for each IP address without a key or 120,000 a day with one. A free key from open.fda.gov raises the daily limit.';
	if (/^Nothing to count/.test(message))
		return 'This dataset has nothing to count under that field. Check the field name, and try it with and without .exact at the end.';
	if (
		/Text fields are not optimised|^Sorting allowed by/.test(details + message)
	)
		return 'That field holds split text, so it cannot be counted or sorted as it is. Add .exact to the field name, or use a date field.';
	if (/parse_exception|Failed to parse/i.test(details))
		return 'The search could not be read. Write field:term, put phrases in double quotes, close every bracket, and write ranges as field:[20240101 TO 20241231].';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the search, count and sort fields.';
}
