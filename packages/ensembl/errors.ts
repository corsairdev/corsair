/** Ensembl explains a refusal in one line. Known lines become advice, and what people asked for is never repeated. */
const known: [RegExp, string][] = [
	[
		/species/i,
		'The species was not recognised. species.list has the names, such as homo_sapiens. With assembly GRCh37 only human works.',
	],
	[
		/greater than the maximum|maximum (?:allowed|length)|too (?:large|long|many)/i,
		'The region or the list is too long. Ask for a smaller one.',
	],
	[
		/HGVS|does not match reference allele/i,
		'The HGVS name could not be read, or its reference base is not the one in the genome. Check the transcript version and the position.',
	],
	[
		/not found|no valid lookup|cannot find|can not find|no \w+ found/i,
		'Nothing was found under that name or ID. Check the spelling and the species, leave out the version at the end of an ID, and use genes.findByReference for a synonym.',
	],
];

export function explain(status: number, body: string) {
	if (status === 429)
		return 'More than 55,000 requests in an hour came from this address. Wait before the next call.';
	const match = known.find(([pattern]) => pattern.test(body.slice(0, 1000)));
	if (match) return match[1];
	if (status === 404) return 'Nothing was found under that name or ID.';
	if (status >= 500)
		return 'The service has a problem, or the request takes too long. Try a smaller one.';
	return 'The request was refused. Check the inputs.';
}
