import { z } from 'zod';
export function page<O extends z.ZodType>(result: O) {
	return z.object({
		result,
		nextMaxId: z.string().optional(),
		previousMinId: z.string().optional(),
		previousSinceId: z.string().optional(),
	});
}
export type Page<O extends z.ZodType> = ReturnType<typeof page<O>>;

const str = z.string(),
	id = str.min(1),
	num = z.number(),
	flag = z.boolean(),
	entity = z.looseObject;
export const account = entity({
	id,
	username: str,
	acct: str,
	display_name: str.optional(),
	url: str.nullish(),
	note: str.optional(),
	avatar: str.optional(),
	header: str.optional(),
	locked: flag.optional(),
	bot: flag.optional(),
	created_at: str.optional(),
	last_status_at: str.nullish(),
	followers_count: num.optional(),
	following_count: num.optional(),
	statuses_count: num.optional(),
	fields: z
		.array(entity({ name: str, value: str, verified_at: str.nullish() }))
		.optional(),
});
export const tag = entity({
	name: str,
	url: str,
	following: flag.optional(),
	history: z.array(entity({ day: str, uses: str, accounts: str })).optional(),
});
export const relationship = entity({
	id,
	following: flag,
	followed_by: flag,
	requested: flag.optional(),
	blocking: flag.optional(),
	muting: flag.optional(),
	note: str.optional(),
});
export const poll = entity({
	id,
	expired: flag,
	multiple: flag,
	votes_count: num,
	expires_at: str.nullish(),
	options: z.array(entity({ title: str, votes_count: num.nullable() })),
	voted: flag.optional(),
	own_votes: z.array(num).optional(),
});
const attachment = entity({
	id,
	type: str,
	url: str.nullish(),
	preview_url: str.nullish(),
	description: str.nullish(),
});
const post = {
	id,
	created_at: str,
	content: str,
	account,
	visibility: str,
	url: str.nullish(),
	language: str.nullish(),
	in_reply_to_id: id.nullish(),
	spoiler_text: str.optional(),
	sensitive: flag.optional(),
	media_attachments: attachment.array().optional(),
	tags: tag.array().optional(),
	poll: poll.nullish(),
	favourites_count: num.optional(),
	reblogs_count: num.optional(),
	replies_count: num.optional(),
	edited_at: str.nullish(),
	bookmarked: flag.optional(),
	favourited: flag.optional(),
	reblogged: flag.optional(),
};
export const status = entity({ ...post, reblog: entity(post).nullish() });
export const deletedStatus = status
	.omit({ content: true })
	.extend({ text: str });
export const scheduled = entity({
	id,
	scheduled_at: str,
	params: entity({
		text: str.nullish(),
		visibility: str.nullish(),
		in_reply_to_id: z.union([str, num]).nullish(),
	}),
	media_attachments: attachment.array().optional(),
});
export const revision = entity({
	account,
	content: str,
	created_at: str,
	spoiler_text: str.optional(),
	media_attachments: attachment.array().optional(),
});
export const source = entity({ id, text: str, spoiler_text: str });
export const context = entity({
	ancestors: status.array(),
	descendants: status.array(),
});
export const search = entity({
	accounts: account.array(),
	statuses: status.array(),
	hashtags: tag.array(),
});
export const list = entity({
	id,
	title: str,
	replies_policy: str.optional(),
	exclusive: flag.optional(),
});
export const filter = entity({
	id,
	title: str,
	context: z.array(str),
	filter_action: str,
	expires_at: str.nullish(),
	keywords: z.array(entity({ id, keyword: str, whole_word: flag })).optional(),
	statuses: z.array(entity({ id, status_id: id })).optional(),
});
export const notification = entity({
	id,
	type: str,
	created_at: str,
	account: account.nullish(),
	status: status.nullish(),
});
export const count = entity({ count: num });
export const empty = z.strictObject({});
export const link = entity({
	url: str,
	title: str,
	type: str,
	description: str.optional(),
	image: str.nullish(),
});
export const instance = entity({
	domain: str,
	title: str,
	version: str,
	description: str.optional(),
	languages: z.array(str).optional(),
	configuration: entity({
		statuses: entity({
			max_characters: num,
			max_media_attachments: num,
		}).optional(),
	}).optional(),
});
export const rule = entity({ id, text: str, hint: str.nullish() });
export const emoji = entity({
	shortcode: str,
	url: str,
	static_url: str,
	visible_in_picker: flag,
	category: str.nullish(),
});
