import { createHmac, timingSafeEqual } from 'node:crypto';

// Plivo's plivo/utils/signature_v3.py sorts Unicode strings by code point.
function compare(a: string, b: string) {
	return Buffer.compare(Buffer.from(a), Buffer.from(b));
}

// Keep signature verification independent of routing until core supports form bodies.
export function verifyV3(
	url: string,
	form: string,
	nonce: string,
	signature: string,
	secret: string,
) {
	if (!nonce || !secret || !signature) return false;
	const parts = /^(https?:\/\/[^/?#]+)([^?#]*)(?:\?([^#]*))?(?:#.*)?$/i.exec(
		url,
	);
	if (!parts) return false;
	const query = new URLSearchParams(parts[3]);
	const post = new URLSearchParams(form);
	const sortedQuery = [...new Set(query.keys())]
		.sort(compare)
		.map((key) => key + '=' + query.get(key))
		.join('&');
	const fields = [...new Set(post.keys())]
		.sort(compare)
		.map((key) =>
			post
				.getAll(key)
				.sort(compare)
				.map((value) => key + value)
				.join(''),
		)
		.join('');
	// The SDK decodes the path, takes the first repeated query value and
	// includes every repeated POST value. Empty query and form omit both separators.
	const path = parts[2]!.replace(/;[^/]*$/, '');
	const decodedPath = new URLSearchParams(
		'p=' + path.replaceAll('+', '%2B').replaceAll('&', '%26'),
	).get('p');
	const base =
		parts[1]! +
		decodedPath! +
		(sortedQuery || post.size ? '?' + sortedQuery : '') +
		(sortedQuery && post.size ? '.' : '') +
		fields;
	const expected = createHmac('sha256', secret)
		.update(base + '.' + nonce)
		.digest('base64');
	return signature
		.split(',')
		.some(
			(value) =>
				value.length === expected.length &&
				/^[A-Za-z0-9+/]+=*$/.test(value) &&
				timingSafeEqual(Buffer.from(value), Buffer.from(expected)),
		);
}
