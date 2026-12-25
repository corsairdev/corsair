type Failure = { code?: string; description?: string };

function parse(body: string): Failure {
	try {
		const { error, ...rest } = JSON.parse(body);
		return error ?? rest;
	} catch {
		return {};
	}
}

export const isBadKey = (body: string) =>
	parse(body).code === 'API_KEY_INVALID';

/** The reasons USGS gives, in words that say what to change. What was asked is never repeated. */
export function explain(status: number, body: string) {
	const { code, description = '' } = parse(body);
	if (code === 'API_KEY_INVALID')
		return 'The API key is not valid. Check it, or connect without one.';
	if (status === 429)
		return 'The hourly limit is reached. Wait, or connect a free key from api.waterdata.usgs.gov/signup, which raises it.';
	if (status === 404)
		return 'There is no such station. Find its ID with locations.search.';
	if (/datetime/i.test(description))
		return 'USGS cannot read the time. Write 2024-05-01, 2024-05-01/2024-05-31, 2024-05-01/.. or P7D.';
	if (status >= 500)
		return 'The service has a problem or the request asks for too much. Ask for fewer stations or a shorter time, or try again later.';
	return 'The request was refused. Check the filters.';
}
