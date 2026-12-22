import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';

/** Held in memory while it is sent. Tumblr itself takes videos up to 500 MB. */
const UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

type Media = { type?: string; width?: number; height?: number } & (
	| { url: string }
	| { file: FileInput }
);
type Block = { type: string; media?: Media | Media[] };

/**
 * Moves the files in a post's content into a multipart form: Tumblr reads the
 * post from a `json` part, where each uploaded block names the part holding its
 * bytes. Undefined when the content only has links, which go out as plain JSON.
 */
export async function postForm(
	body: Record<string, unknown>,
): Promise<
	| { json: { content: unknown[] } & Record<string, unknown>; form: FormData }
	| undefined
> {
	const files: File[] = [];
	const take = async (item: Media, kind: string) => {
		if (!('file' in item)) return item;
		const { file: input, type, ...size } = item;
		const { file, contentType } = await resolveFileInput(input, {
			maxBytes: UPLOAD_MAX_BYTES,
			fallbackName: kind,
		});
		const mime = (type ?? contentType).split(';')[0]?.trim() ?? '';
		if (!mime.startsWith(`${kind}/`))
			throw new Error(
				`The ${kind} file has the media type ${mime || 'unknown'}. Set type on its media to the right one, for example ${kind === 'video' ? 'video/mp4' : 'image/jpeg'}.`,
			);
		const identifier = `file-${files.length}`;
		files.push(new File([file], file.name, { type: mime }));
		return { type: mime, identifier, ...size };
	};
	const content: unknown[] = [];
	// Validated by the operation's input schema before it gets here.
	for (const block of (body.content ?? []) as Block[]) {
		if ((block.type !== 'image' && block.type !== 'video') || !block.media) {
			content.push(block);
			continue;
		}
		const media: unknown[] = [];
		for (const item of [block.media].flat())
			media.push(await take(item, block.type));
		content.push({
			...block,
			media: Array.isArray(block.media) ? media : media[0],
		});
	}
	if (files.length === 0) return undefined;
	const json = { ...body, content };
	const form = new FormData();
	// A plain field: a Blob would get a filename, and Tumblr then reads the
	// post itself as media and refuses it (checked live).
	form.set('json', JSON.stringify(json));
	for (const [index, file] of files.entries()) form.set(`file-${index}`, file);
	return { json, form };
}
