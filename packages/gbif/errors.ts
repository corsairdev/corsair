/** GBIF answers in one line, or in JSON with a message. Known lines become advice, and the text people searched for is never repeated. */
const known: [RegExp, string][] = [
	[
		/into a known (\w+)/,
		'A value is not in the list for its filter. Countries take two letters such as DK, and reference.listValues gives the other lists.',
	],
	[
		/WKT|geometry/i,
		'The area could not be read. Write POLYGON((lon lat, ...)), counter-clockwise, and repeat the first point at the end.',
	],
	[
		/Max offset/,
		'A search goes no further than 100,000 records. Narrow it by year, country or dataset.',
	],
	[
		/Invalid UUID/,
		'The key does not have the right form. Dataset, publisher and collection keys are UUIDs.',
	],
];

export function explain(status: number, body: string) {
	const match = known.find(([pattern]) => pattern.test(body.slice(0, 1000)));
	if (match) return match[1];
	if (status === 404)
		return 'Nothing was found under that key. A taxon key only works with the checklist_key of its list, and a number such as 2435099 is from the older GBIF backbone. Keys of records can change when a publisher sends the data again, so search for the record again.';
	if (status === 429)
		return 'GBIF limits how fast it answers when it is busy. Wait before the next call and make fewer of them.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
