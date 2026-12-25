/** What to do next, by status. The reply of the API itself holds nothing more than the status. */
export function explain(status: number, _body: string) {
	if (status === 404)
		return 'Nothing has that name or ID. Names are lower case with hyphens, such as mr-mime. The list operation of the same group shows them all. A Pokémon whose forms differ is only found with its form, such as deoxys-normal: species.get lists them as varieties.';
	if (status === 429) return 'Too many requests. Wait before the next one.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
