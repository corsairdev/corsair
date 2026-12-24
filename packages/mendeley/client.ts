import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { Call } from './endpoints/operation';
import { media } from './media';
import {
	authorized,
	failure,
	fileResponse,
	limit,
	pageUrl,
	read,
	segment,
	storageFile,
} from './transport';

const origin = 'https://api.mendeley.com';
function readUrl(c: Call, original: URL, args: Call['args']) {
	const url =
		typeof args.next_url === 'string'
			? pageUrl(original, args.next_url)
			: original;
	const q = url.searchParams;
	if (url === original) {
		for (const [name, value] of Object.entries(args)) {
			if (value === undefined) continue;
			if (name === 'fields' && Array.isArray(value))
				q.set(
					name,
					[
						...new Set([
							'results.id',
							...value.map((field) =>
								field.startsWith('results.') ? field : 'results.' + field,
							),
						]),
					].join(','),
				);
			else q.set(name, Array.isArray(value) ? value.join(',') : String(value));
		}
	}
	if (c.id === 'datasets.list' && !q.get('fields'))
		q.set(
			'fields',
			'results.id,results.name,results.description,results.version',
		);
	if (c.mode === 'bibPage' || c.mode === 'bib') q.set('view', 'bib');
	if (c.id.endsWith('.search') && !q.get('query'))
		throw new Error('Provide a search query or next_url');
	if (
		c.id.endsWith('.advancedSearch') &&
		!['title', 'author', 'source', 'abstract'].some((k) => q.get(k))
	)
		throw new Error('Provide a title, author, source or abstract');
	if (c.id === 'locations.suggest' && !q.get('prefix'))
		throw new Error('Provide a location prefix');
	if (
		['catalog.lookup', 'catalog.match'].includes(c.id) &&
		![...q.keys()].some((k) => k !== 'view')
	)
		throw new Error('Provide a catalog identifier or metadata');
	return url;
}

function pageInfo(response: Response, url: URL) {
	const link = response.headers.get('link') ?? '';
	const next = /<([^>]+)>\s*;\s*rel\s*=\s*"?next\b/i.exec(link)?.[1];
	const count = response.headers.get('mendeley-count');
	return {
		next_url: next ? pageUrl(url, next).href : null,
		total: count && /^\d+$/.test(count) ? Number(count) : null,
	};
}

function disposition(filename: string) {
	if (
		!filename ||
		filename === '.' ||
		filename === '..' ||
		/["\\/\u0000-\u001f\u007f]/.test(filename)
	)
		throw new Error('Invalid attachment filename');
	const safe = filename.replace(/[^\x20-\x7e]/g, '_');
	const encoded = encodeURIComponent(filename).replace(/'/g, '%27');
	return (
		'attachment; filename="' +
		safe +
		'"' +
		(safe === filename ? '' : "; filename*=UTF-8''" + encoded)
	);
}

// The header takes an HTTP date, and servers ignore any other form. Reads return
// ISO timestamps, so convert them. HTTP dates have no milliseconds: rounding up
// keeps a record that hasn't changed from being refused. An edit less than
// a second after that time can therefore still pass, as the operations say.
function httpDate(value: string) {
	const known =
		/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(
			value,
		) ||
		/^[A-Z][a-z]{2}, \d\d [A-Z][a-z]{2} \d{4} \d\d:\d\d:\d\d GMT$/.test(value);
	const time = known ? Date.parse(value) : Number.NaN;
	if (Number.isNaN(time))
		throw new Error(
			'Invalid if_unmodified_since. Pass the last_modified value from a read.',
		);
	return new Date(Math.ceil(time / 1000) * 1000).toUTCString();
}

async function writeBody(c: Call, args: Call['args'], headers: Headers) {
	if (typeof args.if_unmodified_since === 'string') {
		headers.set('if-unmodified-since', httpDate(args.if_unmodified_since));
	}
	if (c.mode === 'receipt') {
		headers.set(
			'link',
			'<' +
				origin +
				'/documents/' +
				segment(String(args.document_id)) +
				'>; rel="document"',
		);
	}
	if (args.file) {
		// FileInputSchema validates the file on each binary upload operation.
		const upload = await resolveFileInput(args.file as FileInput, {
			maxBytes: limit,
			httpsOnly: true,
		});
		if (c.id !== 'files.uploadContent')
			headers.set('content-disposition', disposition(upload.filename));
		if (
			!/^[\w.+-]+\/[\w.+-]+$/.test(upload.contentType.split(';')[0]!.trim()) ||
			/^application\/vnd\.mendeley-/i.test(upload.contentType)
		)
			throw new Error('Invalid binary file type');
		headers.set('content-type', upload.contentType);
		return upload.file;
	}
	if (c.id === 'files.link') {
		headers.set('content-disposition', disposition(String(args.filename)));
		return JSON.stringify({ file_content_ticket: args.file_content_ticket });
	}
	if (c.id === 'folders.addDocument')
		return JSON.stringify({ id: args.document_id });
	if (headers.has('content-type')) return JSON.stringify(args.data ?? args);
	return undefined;
}

// Only the documented dataset and file fields contain temporary access capabilities.
// The same response may also have user-supplied metadata, which is preserved verbatim.
function datasetRecord(value: unknown) {
	if (!value || typeof value !== 'object') return value;
	Reflect.deleteProperty(value, 'access_code');
	Reflect.deleteProperty(value, 'view_token');
	if ('files' in value && Array.isArray(value.files))
		for (const file of value.files) {
			const details = file?.content_details;
			if (details && typeof details === 'object') {
				Reflect.deleteProperty(details, 'download_url');
				Reflect.deleteProperty(details, 'view_url');
			}
		}
	return value;
}

function createdFile(response: Response) {
	const location = response.headers.get('location');
	if (location)
		try {
			const url = new URL(location, origin);
			const id = /^\/files\/([^/]+)\/?$/.exec(url.pathname)?.[1];
			if (id && url.origin === origin) return { id: decodeURIComponent(id) };
		} catch {
			/* A successful upload can omit the file ID. */
		}
	return { id: null };
}

export async function request(
	key: string,
	c: Call,
	refresh?: () => Promise<string>,
) {
	const args = { ...c.args };
	const path = c.path.replace(/:(\w+)/g, (_, name: string) => {
		const value = String(args[name]);
		Reflect.deleteProperty(args, name);
		return segment(value);
	});
	const original = new URL(origin + path);
	if (c.mode === 'datasetFile') Reflect.deleteProperty(args, 'content_id');
	const url = c.write ? original : readUrl(c, original, args);
	const headers = new Headers();
	const format = media[c.id];
	if (format?.accept) headers.set('accept', format.accept);
	if (format?.contentType) headers.set('content-type', format.contentType);
	const body = c.write ? await writeBody(c, args, headers) : undefined;
	const response = await authorized(c, url, headers, body, key, refresh);
	if (c.mode === 'file') return fileResponse(c, response, 'attachment');
	const raw = String(await read(c, response));
	if (c.mode === 'bib') return raw;
	if (c.mode === 'bibPage') return { bibtex: raw, ...pageInfo(response, url) };
	if (!raw.trim()) return c.mode === 'receipt' ? createdFile(response) : null;
	// JSON is untrusted until the operation's response schema runs.
	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		throw failure(c, response);
	}
	if (c.mode === 'datasetFile') {
		if (
			!data ||
			typeof data !== 'object' ||
			!('files' in data) ||
			!Array.isArray(data.files)
		)
			throw new Error('Dataset has no downloadable files');
		const file = data.files.find(
			(entry) =>
				entry?.content_details?.id != null &&
				String(entry.content_details.id) === String(c.args.content_id),
		);
		const location = file?.content_details?.download_url;
		if (typeof location !== 'string' || !location)
			throw new Error('No download for that content_id');
		const name =
			typeof file.filename === 'string'
				? file.filename.split(/[\\\\/]/).at(-1)
				: undefined;
		return storageFile(location, name || 'dataset-file');
	}
	const dataset = c.id.startsWith('datasets.') || c.id.startsWith('drafts.');
	if (c.mode === 'page') {
		if (
			c.id === 'datasets.list' &&
			data &&
			typeof data === 'object' &&
			'results' in data
		)
			data = data.results;
		if (
			c.id === 'annotations.list' &&
			data &&
			typeof data === 'object' &&
			'id' in data
		)
			data = [data];
		return {
			items: dataset && Array.isArray(data) ? data.map(datasetRecord) : data,
			...pageInfo(response, url),
		};
	}
	return dataset ? datasetRecord(data) : data;
}
