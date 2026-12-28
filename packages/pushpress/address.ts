export const HIDDEN = '(hidden)';

/**
 * The address of a webhook without what can be a key in it: a password, the path and the query.
 * It is judged as it was saved, because reading https://host/key/.. as a URL would lose the path.
 */
export function hidden(raw: string) {
	const found = /^(https?:\/\/)(?:[^/?#\\]*@)?([^/?#\\@]+)(.*)$/is.exec(raw);
	if (!found) return HIDDEN;
	const [, scheme, host, rest] = found;
	return `${scheme}${host}${rest === '' || rest === '/' ? rest : `/${HIDDEN}`}`;
}
