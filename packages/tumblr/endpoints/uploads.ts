import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';

/** For a whole post, since every file is held in memory until it is sent. Tumblr itself takes videos up to 500 MB. */
const UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

type Media = { type?: string; width?: number; height?: number } & (
	| { url: string }
	| { file: FileInput }
);
type Block = { type: string; media?: Media | Media[] };
/** Media as Tumblr reads it: a link, or the name of the form part with the bytes. */
type SentMedia =
	| Extract<Media, { url: string }>
	| { type: string; identifier: string; width?: number; height?: number };
type SentBlock = { type: string; media?: SentMedia | SentMedia[] };

/**
 * Moves the files in a post's content into a multipart form: Tumblr reads the
 * post from a `json` part, where each uploaded block names the part holding its
 * bytes. Undefined when the content only has links, which go out as plain JSON.
 *
 * unknown: the body is a post's other fields, which differ between a new post,
 * an edit and a reblog. They are validated already and only passed through.
 */
export async function postForm(
	body: Record<string, unknown>,
): Promise<{ content: SentBlock[]; form: FormData } | undefined> {
	const files: File[] = [];
	let left = UPLOAD_MAX_BYTES;
	const take = async (item: Media, kind: string): Promise<SentMedia> => {
		if (!('file' in item)) return item;
		const { file: input, type, ...size } = item;
		const { file, contentType } = await resolveFileInput(input, {
			maxBytes: left,
			fallbackName: kind,
		}).catch((error: Error) => {
			// Core's message names what was left, which says nothing by itself.
			if (error.message.startsWith('The file is larger than'))
				throw new Error('The files in one post can be 100 MB together.');
			throw error;
		});
		left -= file.size;
		const mime = (type ?? contentType).split(';')[0]?.trim() ?? '';
		if (!mime.startsWith(`${kind}/`))
			throw new Error(
				`The ${kind} file has the media type ${mime || 'unknown'}. Set type on its media to the right one, for example ${kind === 'video' ? 'video/mp4' : 'image/jpeg'}.`,
			);
		const identifier = `file-${files.length}`;
		files.push(new File([file], file.name, { type: mime }));
		return { type: mime, identifier, ...size };
	};
	const content: SentBlock[] = [];
	// Validated by the operation's input schema before it gets here.
	for (const block of (body.content ?? []) as Block[]) {
		const { media, ...rest } = block;
		if (Array.isArray(media)) {
			const sent: SentMedia[] = [];
			for (const item of media) sent.push(await take(item, block.type));
			content.push({ ...rest, media: sent });
		} else if (media) {
			content.push({ ...rest, media: await take(media, block.type) });
		} else content.push(rest);
	}
	if (files.length === 0) return undefined;
	const form = new FormData();
	// A plain field: a Blob would get a filename, and Tumblr then reads the
	// post itself as media and refuses it (checked live).
	form.set('json', JSON.stringify({ ...body, content }));
	for (const [index, file] of files.entries()) form.set(`file-${index}`, file);
	return { content, form };
}
