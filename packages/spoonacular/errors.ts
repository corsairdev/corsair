/** spoonacular writes {"status":"failure"} when it refuses or finds nothing. */
export const isFailure = (reply: unknown) =>
	typeof reply === 'object' &&
	reply !== null &&
	'status' in reply &&
	reply.status === 'failure';

/** What to change. The message of spoonacular can repeat what was asked, so it is not shown. */
export function explain(status: number) {
	if (status === 401)
		return 'The API key was not accepted. Copy it again from your profile at spoonacular.com/food-api/console.';
	if (status === 402)
		return 'The points of your plan for today are used up. They are filled up again at midnight UTC.';
	if (status === 403) return 'Your plan does not include this.';
	if (status === 404)
		return 'Nothing was found. Check the ID or name with a search first.';
	if (status === 429)
		return 'Too many requests at once. The free plan allows 60 a minute.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
