type Failure = { error?: string; detail?: string };

function parse(body: string): Failure {
	try {
		const failure: Failure | null = JSON.parse(body);
		return failure ?? {};
	} catch {
		return {};
	}
}

/** The museum also uses 403 for a page that is too large, which has nothing to do with access. */
export const isBadPage = (body: string) =>
	/^Invalid (number|limit)/.test(parse(body).error ?? '');

/** The reasons the museum gives, in words that say what to change. What was asked is never repeated. */
export function explain(status: number, body: string) {
	if (isBadPage(body))
		return 'A page has 100 results at most, and a search shows its first 1000 only. Add filters.';
	if (status === 404)
		return 'Nothing was found under that ID. Search for it first.';
	if (status === 429)
		return 'The limit of 60 requests a minute is reached. Wait a moment.';
	if (status === 403)
		return 'The museum did not accept the call. Check the project name and contact address of this connection, or try again later.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
