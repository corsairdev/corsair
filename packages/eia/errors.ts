/** EIA's own errors are a text. Those of the gateway in front of it are an object with a code. */
type Failure = { error?: string | { code?: string } };

function parse(body: string) {
	try {
		const { error }: Failure = JSON.parse(body);
		return typeof error === 'string'
			? { reason: error }
			: { code: error?.code, reason: '' };
	} catch {
		return { reason: '' };
	}
}

export const isBadKey = (body: string) =>
	/^API_KEY_/.test(parse(body).code ?? '');

/** The reasons EIA gives, in words that say what to change. What was asked is never repeated. */
export function explain(status: number, body: string) {
	const { code, reason } = parse(body);
	if (code?.startsWith('API_KEY_'))
		return 'EIA did not accept the API key. Check it, or register for a free one at eia.gov/opendata.';
	if (status === 429)
		return 'The limit of EIA is reached: 5 requests a second and about 9,000 an hour. Wait a moment.';
	if (/frequency/i.test(reason))
		return 'The data set does not have this frequency. datasets.browse lists the ones it has.';
	if (/facet/i.test(reason))
		return 'The data set does not have this filter. datasets.browse lists the ones it has.';
	if (/data|column/i.test(reason))
		return 'The data set does not have one of these columns. datasets.browse lists the ones it has.';
	if (status === 404)
		return 'There is no such route or series. datasets.browse lists the routes.';
	if (status >= 500)
		return 'The service has a problem, or the request asks for too much. Add filters, or try again later.';
	return 'The request was refused. Check the columns, filters and dates.';
}
