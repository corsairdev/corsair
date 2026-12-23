import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

export const blog = z
	.string()
	.min(1)
	.regex(/^(?:t:)?[\w.-]+$/)
	.refine(
		(x) => x !== '.' && x !== '..',
		'Provide a Tumblr blog name or UUID.',
	);
export const postId = z.union([z.int().min(0), z.string().regex(/^\d+$/)]);
export const pathText = z
	.string()
	.min(1)
	.refine((x) => x !== '.' && x !== '..', 'Provide a named resource.');
export const limit = z.int().min(1).max(20).optional();
export const offset = z.int().min(0).optional();
export const text = z.string();
export const required = text.min(1);
export const url = z.url({ protocol: /^https?$/ });
export const dateTime = z.iso.datetime({ offset: true });
export const flag = z.boolean();
export const pos = z.int().min(0);
export const postType = z.enum([
	'text',
	'quote',
	'link',
	'answer',
	'video',
	'audio',
	'photo',
	'chat',
]);
export const filter = z.enum(['text', 'raw']).optional();
export const state = z.enum(['published', 'queue', 'draft', 'private']);
const mediaInfo = {
	type: text.optional(),
	width: z.int().positive().optional(),
	height: z.int().positive().optional(),
};
export const media = z.strictObject({ url, ...mediaInfo });
/** An image or video: a link Tumblr copies, or a file sent with the post. */
const uploadable = z.union([
	media,
	z.strictObject({
		file: z
			.union([FileInputSchema, z.instanceof(Blob)])
			.describe(
				'A file to upload: a public URL to it, or {base64, filename, contentType}. Videos must be sent this way.',
			),
		...mediaInfo,
	}),
]);
const style = z.strictObject({
	start: pos,
	end: pos,
	type: z.enum([
		'bold',
		'italic',
		'strikethrough',
		'small',
		'link',
		'mention',
		'color',
	]),
	url: url.optional(),
	blog: z
		.strictObject({
			name: blog.optional(),
			uuid: text.optional(),
			url: url.optional(),
		})
		.optional(),
	hex: text.regex(/^#[a-f0-9]{6}$/i).optional(),
});
export const content = z.array(
	z.discriminatedUnion('type', [
		z.strictObject({
			type: z.literal('text'),
			text,
			subtype: z
				.enum([
					'heading1',
					'heading2',
					'quirky',
					'quote',
					'indented',
					'chat',
					'ordered-list-item',
					'unordered-list-item',
				])
				.optional(),
			indent_level: pos.optional(),
			formatting: z.array(style).optional(),
		}),
		z.strictObject({
			type: z.literal('image'),
			media: z.array(uploadable).min(1),
			alt_text: text.optional(),
			caption: text.optional(),
			colors: z.record(z.string(), text).optional(),
		}),
		z.strictObject({
			type: z.literal('link'),
			url,
			title: text.optional(),
			description: text.optional(),
			author: text.optional(),
			site_name: text.optional(),
			poster: z.array(media).optional(),
		}),
		z.strictObject({
			type: z.literal('video'),
			media: uploadable.optional(),
			url: url.optional(),
			provider: text.optional(),
			poster: z.array(media).optional(),
			alt_text: text.optional(),
		}),
		z.strictObject({
			type: z.literal('audio'),
			media: media.optional(),
			url: url.optional(),
			provider: text.optional(),
			title: text.optional(),
			artist: text.optional(),
			album: text.optional(),
			poster: z.array(media).optional(),
		}),
		z.strictObject({ type: z.literal('paywall') }),
	]),
);
export const rows = z.array(
	z.strictObject({
		type: z.literal('rows'),
		display: z.array(
			z.strictObject({
				blocks: z.array(pos).min(1),
				mode: z
					.strictObject({ type: z.enum(['weighted', 'carousel']) })
					.optional(),
			}),
		),
		truncate_after: z.int().min(-1).optional(),
	}),
);
export const obj = z.looseObject({});
const anyPost = z.looseObject({
	id: z.union([z.number(), text]).nullish(),
	id_string: text.nullish(),
	summary: text.nullish(),
	post_url: text.nullish(),
});
export const postList = z.looseObject({
	posts: z.array(anyPost).nullish(),
	total_posts: z.number().nullish(),
	_links: obj.nullish(),
});
const meta = z.looseObject({
	status: z.number().nullish(),
	msg: text.nullish(),
});
export const envelope = <T extends z.ZodType>(value: T) =>
	z.looseObject({ meta: meta.nullish(), response: value.nullish() });
export const requireFollowTarget = (values: Record<string, unknown>) =>
	!values.url && !values.email ? 'Provide the blog URL or email.' : undefined;
export const requireBlockTarget = (values: Record<string, unknown>) =>
	!values.blocked_tumblelog && !values.post_id
		? 'Provide blocked_tumblelog or post_id.'
		: undefined;
export const requireUnblockTarget = (values: Record<string, unknown>) =>
	!values.blocked_tumblelog && values.anonymous_only !== true
		? 'Provide blocked_tumblelog or set anonymous_only.'
		: undefined;

export const exclusivePagination = (values: Record<string, unknown>) =>
	values.before !== undefined && values.offset !== undefined
		? 'Use before or offset, not both.'
		: undefined;
export const requireRemovalNote = (values: Record<string, unknown>) =>
	values.reason === 'other' && !values.note
		? 'Provide a note when the reason is other.'
		: undefined;
export const requireReaction = (values: Record<string, unknown>) =>
	!values.slug && !values.grapheme ? 'Provide slug or grapheme.' : undefined;
