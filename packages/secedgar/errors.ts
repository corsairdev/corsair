/** The SEC sends whole web pages as errors. Only what they are about is read from them. */
export const isUndeclared = (body: string) =>
	/undeclared automated tool/i.test(body);
export const isTooFast = (body: string) =>
	/request rate threshold exceeded/i.test(body);

export function explain(status: number) {
	if (status === 401)
		return 'The SEC did not accept the contact in this connection. It wants a real company or name and an email address, in the form: Example Research admin@example.com, with your own name and address.';
	if (status === 429)
		return 'More than 10 requests in a second came from this IP address. The SEC then blocks it for about 10 minutes, so wait before the next call.';
	if (status === 403)
		return 'The SEC refused the caller. The usual reasons are the contact in this connection or too many calls.';
	if (status === 404)
		return 'There is nothing at this address. Check the CIK, the accession number and the names. A company can report a figure under another concept, which facts.listConcepts shows, and one without XBRL reports has no facts. In facts.compare, a balance such as Assets needs a period with I at the end, such as CY2023Q1I, and the unit has to fit.';
	if (status === 400)
		return 'The search was refused. Check the dates, and stay within the first 10,000 results.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
