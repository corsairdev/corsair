import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { refusePublicFolder, send, withReconnect } from '../client';
import type { InstapaperContext } from '../index';
import type { Route } from './routes';
import { instapaperEndpointOutputSchemas as outputs } from './types';

const MAX_BYTES = 5 * 1024 * 1024;
const input = z.strictObject({
	file: FileInputSchema,
	folder_id: z
		.union([z.number().int(), z.string().regex(/^\d+$/)])
		.optional()
		.describe('Save it in this folder. A public folder is refused.'),
	archived: z
		.boolean()
		.optional()
		.describe('Save it straight to the archive. Ignored with a folder_id.'),
	tags: z
		.array(z.string().trim().min(1))
		.optional()
		.describe('Tag names. New ones are created.'),
});
const output = outputs['bookmarks.save'];
const name = 'bookmarks.uploadFile';
const route: Route = {
	method: 'POST',
	path: '/bookmarks/upload',
	query: [],
	riskLevel: 'write',
	description:
		'Save a plain text or Markdown file of up to 5 MB to read later. It needs Instapaper Premium. A file that is already saved moves to the folder you name instead of being saved twice. It refuses a public folder: bookmarks.publish does that. Automations the person set up, such as in IFTTT, can run on it.',
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'write' as const },
};
export const fileSchemas = { [name]: { input, output } };

// Instapaper goes by the type first and by the name when there is none.
function textType(filename: string, contentType: string) {
	if (/\.(md|markdown)$/i.test(filename)) return 'text/markdown';
	if (/\.txt$/i.test(filename)) return 'text/plain';
	const type = contentType.split(';')[0]?.trim().toLowerCase();
	if (type === 'text/x-markdown') return 'text/markdown';
	if (type === 'text/plain' || type === 'text/markdown') return type;
	throw new Error(
		'Instapaper takes plain text and Markdown files only: .txt, .md or .markdown.',
	);
}

export const uploadFile: CorsairEndpoint<
	InstapaperContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid Instapaper ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { folder_id, archived, tags } = parsed.data;
	await withReconnect(ctx, 'write', () =>
		refusePublicFolder(ctx.key, name, folder_id),
	);
	const { file, filename } = await resolveFileInput(parsed.data.file, {
		maxBytes: MAX_BYTES,
		httpsOnly: true,
	});
	const type = textType(filename, file.type);
	const body = new FormData();
	body.append('file', new Blob([file], { type }), filename);
	if (folder_id !== undefined) body.append('folder_id', String(folder_id));
	if (archived !== undefined) body.append('archived', archived ? '1' : '0');
	if (tags)
		body.append('tags', JSON.stringify(tags.map((tag) => ({ name: tag }))));
	const reply = output.safeParse(
		await withReconnect(ctx, 'write', () =>
			send(ctx.key, name, { body }, route),
		),
	);
	if (!reply.success)
		throw new Error(
			'Instapaper accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return reply.data;
};
