/** Europe PMC reports some refusals inside a 200. Known texts become advice, and what people searched for is never repeated. */
const known: [RegExp, string][] = [
	[/page ?size/i, 'The page size is not allowed for this operation.'],
	[/No search criteria/i, 'The query is empty or longer than 1500 characters.'],
	[
		/not either Open Access/i,
		'The full text is not open access, or the ID is not one of a book.',
	],
];

export function explain(status: number, body: string) {
	const match = known.find(([pattern]) => pattern.test(body.slice(0, 2000)));
	if (match) return match[1];
	if (status === 404)
		return 'Nothing was found under that ID. Check the source and the ID, both come from articles.search.';
	if (status === 429)
		return 'Too many calls came from this address. Europe PMC allows about 10 a second, so wait before the next one.';
	if (status === 503)
		return 'The search did not run. Check the cursor and the sort field first, because Europe PMC gives the same answer for a wrong one as when it is down.';
	if (status >= 500)
		return 'The service has a problem, or there is no file under this ID. Open access papers have one.';
	return 'The request was refused. Check the inputs.';
}
