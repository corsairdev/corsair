/**
 * Whether a search domain is complete. Odoo reads a domain as a prefix
 * expression (ORM docs, "Search domains"): `&` and `|` take the next two
 * expressions, `!` the next one, and terms with no operator between them are
 * joined by "and". `["&"]` or `["|", term]` miss an operand, so Odoo can't
 * read them; those are refused before sending. An `any` or `not any` term's
 * value is a domain on the linked model and is checked the same way.
 */
// `unknown` because a domain is validated only as a list of operators and terms.
export function isCompleteDomain(domain: unknown): boolean {
	if (!Array.isArray(domain)) return true;
	// How many expressions are still needed to finish the current one.
	let needed = 0;
	for (const item of domain) {
		// A new top-level expression, joined to the previous ones by "and".
		if (needed === 0) needed = 1;
		if (item === '&' || item === '|') {
			needed += 1;
		} else if (item === '!') {
			// Takes one expression and is one: nothing changes.
		} else {
			if (
				Array.isArray(item) &&
				(item[1] === 'any' || item[1] === 'not any') &&
				Array.isArray(item[2]) &&
				!isCompleteDomain(item[2])
			) {
				return false;
			}
			needed -= 1;
		}
	}
	return needed === 0;
}
