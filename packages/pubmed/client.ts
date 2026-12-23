import { ApiError } from 'corsair/http';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { pace } from './pace';
export type Request = {
	tool: string;
	format: 'xml' | 'json' | 'match' | 'text' | 'post' | 'spell';
	params: Record<string, string | number | undefined | string[]>;
};

// XML nodes can be text, nested elements or missing. Only strings support entity decoding.
// Decode only the predefined XML entities, once. Keep DTD processing disabled.
function decodeText(value: unknown) {
	if (typeof value !== 'string') return value;
	const entities: Record<string, string> = {
		amp: '&',
		lt: '<',
		gt: '>',
		quot: '"',
		apos: "'",
	};
	return value.replace(
		/&(amp|lt|gt|quot|apos);/g,
		(match, name: string) => entities[name] ?? match,
	);
}
// The wire format selects JSON, parsed XML or text. Only the operation schema knows the result shape.
function decode(raw: string, format: Request['format']): unknown {
	const invalid = new Error('Invalid PubMed response.');
	if (/^\s*(?:<(!doctype html|html|error)|error\s*:)/i.test(raw)) throw invalid;
	if (format === 'json') {
		const data = JSON.parse(raw);
		if (
			data?.error ||
			data?.ERROR ||
			data?.esearchresult?.error ||
			data?.esearchresult?.ERROR ||
			data?.einforesult?.error ||
			data?.linksets?.some(
				(item: { error?: string; ERROR?: string }) => item.error || item.ERROR,
			)
		)
			throw invalid;
		return data;
	}
	if (format === 'text') return raw;
	if (format === 'match')
		return raw
			.trimEnd()
			.split(/\r?\n/)
			.map((line) => {
				const fields = line.split('|');
				if (fields.length < 7) throw invalid;
				return { key: fields[5], match: fields.slice(6).join('|') };
			});
	if (XMLValidator.validate(raw) !== true || /<ERROR>\s*[^<\s]/i.test(raw))
		throw invalid;
	if (format === 'xml') {
		if (!/<PubmedArticleSet(?:\s|\/?>)/.test(raw)) throw invalid;
		return raw;
	}
	const xml = new XMLParser({
		parseTagValue: false,
		processEntities: false,
	}).parse(raw);
	if (format === 'post') return xml.ePostResult;
	const result = xml.eSpellResult;
	return {
		Query: decodeText(result?.Query),
		CorrectedQuery: decodeText(result?.CorrectedQuery),
	};
}
// A successful HTTP response can still contain an invalid payload. Keep it untyped until endpoint validation.
export async function request(
	{ tool, format, params }: Request,
	changing: boolean,
): Promise<unknown> {
	const body = new URLSearchParams({
		db: 'pubmed',
		tool: 'corsair_pubmed',
		email: 'team@corsair.dev',
	});
	for (const [key, value] of Object.entries(params)) {
		if (Array.isArray(value)) {
			for (const id of value) body.append(key, id);
		} else if (value !== undefined) body.set(key, String(value));
	}
	const hint = changing ? ' Check the outcome before retrying.' : '';
	const method = 'POST';
	try {
		await pace();
		const res = await fetch(
			'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/' + tool + '.fcgi',
			{
				method,
				body: body.toString(),
				headers: {
					'User-Agent':
						'Corsair-PubMed/0.1.0 (+https://corsair.dev; mailto:team@corsair.dev)',
					'Content-Type': 'application/x-www-form-urlencoded',
					Accept:
						format === 'json'
							? 'application/json'
							: format === 'match' || format === 'text'
								? 'text/plain'
								: 'application/xml, text/xml',
				},
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			},
		);
		if (!res.ok) {
			void res.body?.cancel().catch(() => {});
			const retry = res.headers.get('retry-after');
			const retryAfter = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Math.max(0, Date.parse(retry) - Date.now())
				: undefined;
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					body: undefined,
				},
				'PubMed request failed (' +
					res.status +
					').' +
					(res.status >= 500 || res.status === 408 ? hint : ''),
				{ retryAfter: Number.isFinite(retryAfter) ? retryAfter : undefined },
			);
		}
		const reader = res.body?.getReader(),
			chunks: Uint8Array[] = [];
		let size = 0;
		while (reader) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 64 * 1024 * 1024) {
				await reader.cancel();
				throw new RangeError('PubMed response too large (64 MiB).' + hint);
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		return decode(bytes.toString('utf8'), format);
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		throw new Error('No valid response from PubMed.' + hint);
	}
}
