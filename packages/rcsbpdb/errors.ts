/** RCSB answers with a sentence. The known ones become advice, and the search text is never repeated. */
export function explain(status: number, body: string) {
	const attribute = body.match(/not enabled on \[ ([\w.]{1,120}) \] attribute/);
	if (attribute)
		return `${attribute[1]} cannot be searched. search.attributes lists the names that can.`;
	if (/Invalid sequence/.test(body))
		return 'The sequence is not accepted. Use at least 10 one-letter codes, without spaces, and the right sequence type.';
	if (/JSON schema validation failed/.test(body))
		return 'The query does not follow the search API. Check the names, operators and return type.';
	if (/Invalid request to the \[ text/.test(body))
		return 'The operator or value does not fit that attribute. search.attributes says which operators it takes.';
	if (status === 404)
		return 'Nothing was found under that ID. An entry may have been replaced or not be released yet: holdings.getStatus tells, and holdings.getRemoved names the entries that replaced it, if any. Parts are numbered per entry. entries.get lists its entities and assemblies under rcsb_entry_container_identifiers, and proteins.get lists the chains of a protein as asym_ids.';
	if (status === 429) return 'Too many requests. Wait before the next one.';
	if (status >= 500)
		return 'The service has a problem, or one of the IDs is not known to it. Check the IDs, then try again later.';
	return 'The request was refused. Check the inputs.';
}
