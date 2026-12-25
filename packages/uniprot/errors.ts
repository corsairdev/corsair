function reasons(body: string): string {
	try {
		const { messages } = JSON.parse(body);
		return Array.isArray(messages) ? messages.join(' ') : '';
	} catch {
		return '';
	}
}

/** UniProt names what is wrong. The known reasons become advice, and the search text itself is never repeated. */
const known: [RegExp, string][] = [
	[
		/not a valid search field|invalid (?:value|type|format) .*(?:query|filter)/i,
		'The query uses a field that does not exist here. fields.listSearch gives the names for each collection.',
	],
	[
		/query parameter has an invalid syntax/i,
		'The query could not be read. Close every bracket and quote, and join terms with AND, OR and NOT in capitals.',
	],
	[
		/Invalid fields parameter|Invalid sort field/i,
		'A name in fields or sort does not exist. fields.listReturn gives the names for each collection.',
	],
	[
		/combination of 'from=|parameter '(?:from|to)' has an invalid/i,
		'UniProt cannot map between those two databases. idMapping.listDatabases gives the names and which pairs work.',
	],
	[
		/invalid format/i,
		'The ID does not have the right form for this operation.',
	],
];

export function explain(status: number, body: string) {
	const text = reasons(body);
	const match = known.find(([pattern]) => pattern.test(text));
	if (match) return match[1];
	if (status === 404)
		return 'Nothing was found under that ID. Results of an ID mapping appear when idMapping.status says FINISHED.';
	if (status === 429) return 'Too many requests. Wait before the next one.';
	if (status >= 500)
		return 'The service has a problem. If you sent a cursor, take next_cursor from the last reply and keep the other inputs the same.';
	return 'The request was refused. Check the inputs.';
}
