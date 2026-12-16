import { z } from 'zod';

export const id = z.int().positive();
export const page = z.int().positive().optional();
export const perPage = z.int().min(1).max(100).optional();
export const text = z.string();
export const requiredText = text.min(1);
export const flag = z.boolean();
const fileOptions = { filename: text.optional(), contentType: text.optional() };
const publicUrl = z.url({ protocol: /^https?$/ });
export const files = z.union([
	publicUrl,
	z.strictObject({ url: publicUrl, ...fileOptions }),
	z.strictObject({ base64: requiredText, ...fileOptions }),
]);
export const timestamp = z.iso.datetime({ offset: true });
export const tags = z.array(requiredText).max(12);
export const user = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	login: z.string().nullish(),
	can_upload_shot: z.boolean().nullish(),
});
export const shot = z.looseObject({
	id: z.number().nullish(),
	title: text.nullish(),
	description: text.nullish(),
	images: z.record(z.string(), text.nullish()).nullish(),
	attachments: z
		.array(z.looseObject({ id: z.number().nullish(), url: text.nullish() }))
		.nullish(),
});
export const project = z.looseObject({
	id: z.number().nullish(),
	name: text.nullish(),
	description: text.nullish(),
	shots_count: z.number().nullish(),
});
export const job = z.looseObject({
	id: z.number().nullish(),
	title: text.nullish(),
	active: flag.nullish(),
	url: text.nullish(),
});
export const acknowledgment = z.looseObject({
	location: text.nullish(),
	shotId: z.number().nullish(),
});
