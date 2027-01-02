type Failure = {
	errors?: {
		message?: { id?: string };
		field?: { id?: string; value?: string };
	}[];
};

function parse(body: string): Failure {
	try {
		return JSON.parse(body) ?? {};
	} catch {
		return {};
	}
}

/** What was used up, and how to go on. Each kind of call has its own limit on the main server. */
function limitOf(path: string) {
	if (path.includes('/product/'))
		return 'It allows 15 product reads a minute for each address. Read several with one products.search and its barcodes, or wait a minute.';
	if (path.includes('/search'))
		return 'It allows 10 searches a minute for each address. Wait a minute before the next one.';
	return 'It allows only some calls a minute for each address. Wait a minute.';
}

/** The reasons of Open Food Facts, in words that say what to change. Your own input is never repeated. */
export function explain(status: number, body: string, path: string) {
	const { message, field } = parse(body).errors?.[0] ?? {};
	switch (message?.id) {
		case 'invalid_code':
			return 'That is not a valid barcode. Send its digits only.';
		case 'product_not_found':
			return 'No food has this barcode. With product_type all it also looks in the sister databases for beauty, pet food and other products. Check the digits too.';
		case 'product_found_with_a_different_product_type':
			return 'This barcode is not a food. Set product_type to all to read it from the sister database for beauty, pet food or other products.';
		case 'unrecognized_value':
			if (field?.id === 'tagtype')
				return 'There is no list with this name. Use one such as categories, labels, ingredients, additives, allergens or countries.';
	}
	if (status === 503)
		return 'It is too busy, for everyone. Try again in a moment.';
	if (status === 429)
		return `${limitOf(path)} Do not repeat calls quickly: it can block the address.`;
	if (status === 403)
		return 'It refused the caller. An IP address that goes over the limits can be blocked. Its team answers at reuse@openfoodfacts.org.';
	if (status === 404) return 'There is nothing at this address.';
	if (status >= 500) return 'The service has a problem. Try again later.';
	return 'The request was refused. Check the inputs.';
}
