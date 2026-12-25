/** The API reports its reasons as {"Message": "..."}, also inside a 200. */
export function messageOf(body: string): string {
	try {
		const { Message: text } = JSON.parse(body);
		return typeof text === 'string' ? text : '';
	} catch {
		return '';
	}
}

export const isBadKey = (message: string) =>
	/(?:invalid|missing) .*api key/i.test(message);
export const isNothing = (message: string) =>
	/^no .*(?:data|results?|found)/i.test(message);

/** What to change. The message itself can repeat what was asked, so it is not shown. */
export function explain(status: number, message: string) {
	if (isBadKey(message))
		return 'The API key was not accepted. Use the Premium key of your profile page at thesportsdb.com. The free test key works only for the league table, events by day and highlights.';
	if (status === 429)
		return 'The limit of requests a minute is reached. Wait a minute.';
	if (status === 401 || status === 403)
		return 'This key may not read that. Check your plan at thesportsdb.com.';
	if (status === 404)
		return 'Nothing was found under that ID or name. Search for it first.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the IDs, names and dates.';
}
