import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import {
	MAX_REPLY,
	reach,
	readBody,
	refuse,
	send,
	signIn,
	USER_AGENT,
} from '../client';
import type { InternetarchiveContext } from '../index';
import type { Route } from './routes';
import { fieldValue, fileName, identifier, metadataName } from './types';

const S3 = 'https://s3.us.archive.org/';
const MAX_UPLOAD = 100 * 1024 * 1024;
const encoded = (name: string) =>
	name.split('/').map(encodeURIComponent).join('/');

const target = {
	identifier,
	name: fileName.describe(
		'Name of the file inside the item, such as report.pdf or scans/page-1.jpg.',
	),
};
const file = FileInputSchema;
const receipt = z.strictObject({
	identifier: z.string(),
	name: z.string(),
	details_url: z.string(),
	download_url: z.string(),
	http_status: z
		.number()
		.describe(
			'What the Archive answered. It sends no text with a finished upload.',
		),
});
const inputs = {
	'files.download': z.strictObject(target),
	'items.create': z.strictObject({
		...target,
		identifier: z
			.string()
			.regex(/^[A-Za-z0-9][A-Za-z0-9._-]{4,99}$/)
			.describe(
				'New and unique, 5 to 100 letters, digits, dots, dashes and underscores. It becomes the address of the item.',
			),
		file,
		title: z.string().min(1),
		mediatype: z.enum([
			'texts',
			'movies',
			'audio',
			'image',
			'software',
			'data',
		]),
		collection: z
			.string()
			.regex(/^[A-Za-z0-9._-]+$/)
			.describe(
				'opensource (texts), opensource_movies, opensource_audio, opensource_image, opensource_media (data) or open_source_software. test_collection is for trying out: its items are removed after about 30 days.',
			),
		metadata: z
			.record(metadataName, fieldValue)
			.optional()
			.describe(
				'More fields, such as creator, date, description, subject (a list), language or licenseurl.',
			),
		derive: z
			.boolean()
			.optional()
			.describe(
				'false skips making other formats, such as searchable text. true when left out.',
			),
	}),
	'files.upload': z.strictObject({
		...target,
		file,
		keep_old_version: z
			.boolean()
			.optional()
			.describe(
				'A file with this name is replaced. true, also when left out, keeps the old one in public under history/files.',
			),
		derive: z
			.boolean()
			.optional()
			.describe('false skips making other formats. true when left out.'),
	}),
	'files.delete': z.strictObject({
		...target,
		keep_old_version: z
			.boolean()
			.describe(
				'true keeps a copy that everyone can still open under history/files. false removes the file for good.',
			),
		with_related: z
			.boolean()
			.optional()
			.describe(
				'true also deletes every file made from this one, and the original it was made from.',
			),
	}),
};
type Id = keyof typeof inputs;
const outputs = {
	'files.download': FileOutputSchema,
	'items.create': receipt,
	'files.upload': receipt,
	'files.delete': z.null(),
};
const route = (
	method: Route['method'],
	path: string,
	riskLevel: Route['riskLevel'],
	description: string,
): Route => ({ method, path, query: [], riskLevel, description });
export const fileRoutes: Record<Id, Route> = {
	'files.download': route(
		'GET',
		'/download/{identifier}/{name}',
		'read',
		'Download one file of an item, up to 50 MB. files.list has the names. The full text of a scanned book is in the file that ends in _djvu.txt. Files of a restricted item, such as a book to borrow, are refused. For a larger file, give the person https://archive.org/download/identifier/name.',
	),
	'items.create': route(
		'PUT',
		'/{identifier}/{name}',
		'destructive',
		'Create an item and upload its first file, up to 100 MB. Everyone can see and download it at once. The identifier is checked just before the upload, and nothing is sent when it is not free. The page can take some minutes to appear. A large file can take longer than a call may last: then look with files.list before you send it again.',
	),
	'files.upload': route(
		'PUT',
		'/{identifier}/{name}',
		'destructive',
		'Add a file, up to 100 MB, to an item of your own. Everyone can download it. A file with the same name is replaced. The change can take some minutes to show. A large file can take longer than a call may last: then look with files.list before you send it again.',
	),
	'files.delete': route(
		'DELETE',
		'/{identifier}/{name}',
		'destructive',
		'Delete one file of an item of your own. There is no way back when keep_old_version is false. Copies that others downloaded stay. After an unclear answer, look with files.list first: a new file that someone uploaded under this name since then would be deleted too.',
	),
};

function check<K extends Id>(
	id: K,
	args: Unchecked,
): z.output<(typeof inputs)[K]> {
	const input = inputs[id].safeParse(args);
	if (!input.success)
		throw new Error(
			'Invalid Internet Archive ' +
				id +
				' input at ' +
				(input.error.issues[0]?.path
					// Someone chose the names in metadata, so they are not repeated.
					.map((part, i, all) =>
						all[i - 1] === 'metadata' ? '*' : String(part),
					)
					.join('.') || 'request') +
				'.',
		);
	// The schema chosen by this ID checked it. Indexing by it widened the type.
	return input.data as z.output<(typeof inputs)[K]>;
}

/** The result of an operation, checked like its input. */
function result<K extends Id>(
	id: K,
	value: Unchecked,
): z.output<(typeof outputs)[K]> {
	const output = outputs[id].safeParse(value);
	if (!output.success)
		throw new Error(
			fileRoutes[id].riskLevel === 'read'
				? 'Invalid Internet Archive ' + id + ' response.'
				: 'Internet Archive accepted ' +
						id +
						', but its result was unexpected. Check the outcome before retrying.',
		);
	// The schema chosen by this ID checked it. Indexing by it widened the type.
	return output.data as z.output<(typeof outputs)[K]>;
}

async function transfer(
	id: Id,
	url: URL,
	init: Parameters<typeof reach>[1],
	hops: number,
) {
	const { [id]: route } = fileRoutes;
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	init.headers.set('User-Agent', USER_AGENT);
	const failed = () =>
		new Error('Internet Archive ' + id + ' connection failed.' + warning);
	const answer = await reach(url, init, hops).catch(() => {
		throw failed();
	});
	const { ok } = answer.response;
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(answer.response);
	} catch {
		if (ok) throw failed();
	}
	// A refusal keeps its status and its wait, even when its text can't be read.
	if (!bytes && !ok) bytes = Buffer.alloc(0);
	if (!bytes && route.riskLevel !== 'read')
		throw new Error(
			'Internet Archive accepted ' +
				id +
				', but its reply is too long to be the documented one.' +
				warning,
		);
	if (!bytes)
		throw new Error(
			'Internet Archive ' +
				id +
				' found a file over 50 MB, which is more than this can read. Open ' +
				url.href,
		);
	return { ...answer, bytes, route };
}

/** A finished upload or deletion is answered without a text. Anything else can be a refusal. */
function blank(id: Id, said: string) {
	if (!said.trim()) return;
	const code = /<Code>(\w{1,60})<\/Code>/.exec(said)?.[1];
	throw new Error(
		'Internet Archive answered ' +
			id +
			' in a way it does not document' +
			(code ? ' (' + code + ')' : '') +
			'. Check the outcome before retrying.',
	);
}

type Endpoint<K extends Id> = CorsairEndpoint<
	InternetarchiveContext,
	z.input<(typeof inputs)[K]>,
	z.output<(typeof outputs)[K]>
>;

export const download: Endpoint<'files.download'> = async (_ctx, args) => {
	const id = 'files.download';
	const { identifier, name } = check(id, args);
	// The Archive answers with the address of the node that has the file.
	const { response, bytes, route } = await transfer(
		id,
		new URL('https://archive.org/download/' + identifier + '/' + encoded(name)),
		{ method: 'GET', headers: new Headers() },
		4,
	);
	if (!response.ok)
		throw refuse(id, route, response.status, null, '', response.headers);
	return result(
		id,
		toFileOutput(bytes, response.headers.get('content-type'), {
			filename: name.split('/').pop(),
			// Without a host that stores files, the default leaves out the content of
			// a file over 700 kB.
			maxBytes: MAX_REPLY,
		}),
	);
};

const on = (value: boolean) => (value ? '1' : '0');
/** Headers hold ASCII only, so other text goes in the form the Archive decodes. */
const headerValue = (value: string) =>
	/^[ -~]*$/.test(value) && !/^\s|\s$|^uri\(/.test(value)
		? value
		: 'uri(' + encodeURIComponent(value) + ')';
export function metadataHeaders(
	fields: Record<string, string | string[]>,
	headers: Headers,
) {
	for (const [name, value] of Object.entries(fields)) {
		// Two hyphens stand for an underscore, which a header name can't have.
		const field = name.replaceAll('_', '--');
		if (typeof value === 'string')
			headers.set('x-archive-meta-' + field, headerValue(value));
		else
			value.forEach((item, i) => {
				const number = String(i + 1).padStart(2, '0');
				headers.set('x-archive-meta' + number + '-' + field, headerValue(item));
			});
	}
}

async function put(
	ctx: { key: string },
	id: 'items.create' | 'files.upload',
	input: { identifier: string; name: string; file: z.output<typeof file> },
	headers: Headers,
) {
	headers.set('Authorization', signIn(ctx.key).header);
	const { bytes, contentType } = await resolveFileInput(input.file, {
		maxBytes: MAX_UPLOAD,
		httpsOnly: true,
	});
	headers.set('Content-Type', contentType);
	const path = input.identifier + '/' + encoded(input.name);
	const {
		response,
		bytes: said,
		route,
	} = await transfer(
		id,
		new URL(S3 + path),
		// A plain copy, because the type of a request body wants its own buffer.
		{ method: 'PUT', headers, body: new Uint8Array(bytes) },
		3,
	);
	if (!response.ok)
		throw refuse(
			id,
			route,
			response.status,
			null,
			said.toString('utf8'),
			response.headers,
		);
	blank(id, said.toString('utf8'));
	return result(id, {
		identifier: input.identifier,
		name: input.name,
		details_url: 'https://archive.org/details/' + input.identifier,
		download_url: 'https://archive.org/download/' + path,
		http_status: response.status,
	});
}

export const create: Endpoint<'items.create'> = async (ctx, args) => {
	const id = 'items.create';
	const input = check(id, args);
	signIn(ctx.key);
	const free = await send(
		'',
		id,
		{ identifier: input.identifier },
		{
			method: 'GET',
			path: '/services/check_identifier.php?output=json',
			query: ['identifier'],
			riskLevel: 'read',
			description: '',
		},
	);
	if (
		!free ||
		typeof free !== 'object' ||
		!('code' in free) ||
		free.code !== 'available'
	)
		throw new Error(
			'Internet Archive ' +
				id +
				' stopped before the upload: this identifier is not free. Choose another one, or use files.upload if the item is yours.',
		);
	const headers = new Headers({
		'x-archive-auto-make-bucket': '1',
		// Should another call have made the item since the check, its file is kept.
		'x-archive-keep-old-version': '1',
		'x-archive-queue-derive': on(input.derive ?? true),
	});
	metadataHeaders(
		{
			...input.metadata,
			title: input.title,
			mediatype: input.mediatype,
			collection: input.collection,
		},
		headers,
	);
	return put(ctx, id, input, headers);
};

export const upload: Endpoint<'files.upload'> = async (ctx, args) => {
	const id = 'files.upload';
	const input = check(id, args);
	return put(
		ctx,
		id,
		input,
		new Headers({
			'x-archive-keep-old-version': on(input.keep_old_version ?? true),
			'x-archive-queue-derive': on(input.derive ?? true),
		}),
	);
};

export const remove: Endpoint<'files.delete'> = async (ctx, args) => {
	const id = 'files.delete';
	const input = check(id, args);
	const { response, bytes, route } = await transfer(
		id,
		new URL(S3 + input.identifier + '/' + encoded(input.name)),
		{
			method: 'DELETE',
			headers: new Headers({
				Authorization: signIn(ctx.key).header,
				'x-archive-keep-old-version': on(input.keep_old_version),
				'x-archive-cascade-delete': on(input.with_related ?? false),
			}),
		},
		3,
	);
	const said = bytes.toString('utf8');
	if (!response.ok)
		throw refuse(id, route, response.status, null, said, response.headers);
	blank(id, said);
	return result(id, null);
};

export const fileSchemas = {
	'files.download': pair('files.download'),
	'items.create': pair('items.create'),
	'files.upload': pair('files.upload'),
	'files.delete': pair('files.delete'),
};
function pair<K extends Id>(id: K) {
	return { input: inputs[id], output: outputs[id] };
}
const meta = ({ riskLevel, description }: Route) => ({
	riskLevel,
	description,
});
export const fileMeta = {
	'files.download': meta(fileRoutes['files.download']),
	'items.create': meta(fileRoutes['items.create']),
	'files.upload': meta(fileRoutes['files.upload']),
	'files.delete': meta(fileRoutes['files.delete']),
};
