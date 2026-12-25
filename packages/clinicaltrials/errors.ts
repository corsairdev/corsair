/** The API answers in one line of plain text. Known lines become advice, and the text people searched for is never repeated. */
const known: [RegExp, string][] = [
	[
		/^Error parsing query/,
		'The search could not be read. Close every bracket and quote, and write AND, OR and NOT in capitals.',
	],
	[
		/invalid field name|Unknown piece name|Unknown sort field/,
		'A field name does not exist. model.fields lists the names, such as BriefTitle or OverallStatus.',
	],
	[/^NCT number/, 'No study has that NCT number.'],
	[
		/pageToken/,
		'The page_token does not belong to this search. Take nextPageToken from the last reply and keep the other inputs the same.',
	],
	[
		/aggregation-filter/,
		'A filter in agg_filters does not exist. Examples are phase:3, results:with and sex:f.',
	],
	[
		/not allowed for sorting|sort/i,
		'The sort is not accepted. Only date and number fields can be sorted.',
	],
];

export function explain(status: number, body: string) {
	const line = body.slice(0, 500);
	const match = known.find(([pattern]) => pattern.test(line));
	if (match) return match[1];
	if (status === 404) return 'Nothing was found under that name or number.';
	if (status === 429) return 'Too many requests. Wait before the next one.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
