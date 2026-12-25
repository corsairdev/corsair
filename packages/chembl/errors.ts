/** ChEMBL answers with one line and a stack trace, or with a web page. Known lines become advice, and what people asked for is never repeated. */
const known: [RegExp, string][] = [
	[
		/Similarity Score/i,
		'The similarity has to be between 40 and 100 percent.',
	],
	[
		/too short/i,
		'The structure is too short. Give a SMILES of at least 5 characters.',
	],
	[
		/standardizing|SanitizeMol|SMILES|InChI/i,
		'The structure could not be read. Check the SMILES, or give a ChEMBL ID.',
	],
	[
		/get_related_resource|filter expression|lookup/i,
		'A filter is not allowed for its field. Check the name after the two underscores.',
	],
	[
		/for ordering|Cannot resolve keyword/i,
		'The field name is not known here, or it cannot be used to sort.',
	],
];

const reason = (body: string) =>
	/"error_message":\s*"(.{0,500})/.exec(body)?.[1] ?? '';

export const isEmptyList = (status: number, body: string) =>
	status === 404 && /^Couldn't find an instance of/.test(reason(body));

export function explain(status: number, body: string) {
	const line = reason(body);
	const match = known.find(([pattern]) => pattern.test(line));
	if (match) return match[1];
	if (status === 404)
		return 'Nothing was found under that ID. reference.lookupId says what an ID stands for, and whether ChEMBL still shows it.';
	if (status === 429)
		return 'Too many calls came from this address. Wait before the next one.';
	if (status >= 500)
		return 'The service has a problem, or the search is too broad. Add a filter and try again.';
	return 'The request was refused. Check the inputs.';
}
