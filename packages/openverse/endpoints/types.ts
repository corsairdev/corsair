import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const text = z.string(),
	num = z.number(),
	count = num.int().nonnegative();
const id = z.uuid();
const record = z.looseObject({
	id,
	title: text.nullish(),
	url: text,
	foreign_landing_url: text.nullish(),
	license: text,
	license_url: text.nullish(),
	license_version: text.nullish(),
	creator: text.nullish(),
	creator_url: text.nullish(),
	attribution: text.nullish(),
	source: text,
	provider: text,
	category: text.nullish(),
	tags: z.array(z.looseObject({ name: text })).nullish(),
	thumbnail: text.nullish(),
	mature: z.boolean().optional(),
	filesize: count.nullish(),
	filetype: text.nullish(),
});
const image = record.extend({
	height: count.nullish(),
	width: count.nullish(),
});
const audio = record.extend({
	duration: count.nullish(),
	bit_rate: count.nullish(),
	sample_rate: count.nullish(),
	genres: z.array(text).nullish(),
	waveform: text.nullish(),
});
const page = <T extends z.ZodType>(type: T) =>
	z.looseObject({
		result_count: count,
		page_count: count,
		page: count,
		page_size: count,
		results: z.array(type),
	});
const stats = z.array(
	z.looseObject({
		source_name: text,
		display_name: text,
		source_url: text.nullish(),
		logo_url: text.nullish(),
		media_count: count,
	}),
);
const term = text.trim().min(1).max(500);
const search = {
	q: term.optional(),
	title: term.optional(),
	creator: term.optional(),
	tags: term.optional(),
	license: term.optional(),
	license_type: term.optional(),
	filter_dead: z.boolean().optional(),
	extension: term.optional(),
	source: term.optional(),
	excluded_source: term.optional(),
	category: term.optional(),
	page: count.min(1).optional(),
	page_size: count.min(1).max(50).optional(),
};

const thumbnailInput = z.strictObject({
	id,
	full_size: z
		.boolean()
		.optional()
		.describe('Return the image at its full size instead of a 600 px preview'),
});

const reason = z.enum(['mature', 'dmca', 'other']);
const reportInput = z.strictObject({
	id,
	reason,
	description: z.string().trim().min(1).max(500),
});
const receipt = z.object({
	identifier: id,
	reason,
	description: z.string().nullish(),
});
export const OpenverseEndpointInputSchemas = {
	'images.report': reportInput,
	'audio.report': reportInput,
	'images.search': z.strictObject({
		...search,
		aspect_ratio: term.optional(),
		size: term.optional(),
	}),
	'images.get': z.strictObject({ id }),
	'images.related': z.strictObject({ id }),
	'images.sources': z.strictObject({}),
	'images.oembed': z.strictObject({ id }),
	'images.thumbnail': thumbnailInput,
	'audio.search': z.strictObject({
		...search,
		length: term.optional(),
		peaks: z.boolean().optional(),
	}),
	'audio.get': z.strictObject({ id }),
	'audio.related': z.strictObject({ id }),
	'audio.sources': z.strictObject({}),
	'audio.waveform': z.strictObject({ id }),
	'audio.thumbnail': thumbnailInput,
	'account.rateLimit': z.strictObject({}),
} as const;
export const OpenverseEndpointOutputSchemas = {
	'images.report': receipt,
	'audio.report': receipt,
	'images.search': page(image),
	'images.get': image,
	'images.related': page(image),
	'images.sources': stats,
	'images.oembed': z.looseObject({
		type: text,
		version: text,
		width: count.nullish(),
		height: count.nullish(),
		title: text.nullish(),
		license_url: text.nullish(),
	}),
	'images.thumbnail': FileOutputSchema,
	'audio.search': page(audio),
	'audio.get': audio,
	'audio.related': page(audio),
	'audio.sources': stats,
	'audio.waveform': z.looseObject({ len: count, points: z.array(num) }),
	'audio.thumbnail': FileOutputSchema,
	'account.rateLimit': z.object({
		requests_this_minute: count.nullable(),
		requests_today: count.nullable(),
		rate_limit_model: text,
		verified: z.boolean(),
	}),
} as const;
export type OpenverseOperation = keyof typeof OpenverseEndpointInputSchemas;
export type OpenverseEndpointInputs = {
	[K in OpenverseOperation]: z.input<(typeof OpenverseEndpointInputSchemas)[K]>;
};
export type OpenverseEndpointOutputs = {
	[K in OpenverseOperation]: z.output<
		(typeof OpenverseEndpointOutputSchemas)[K]
	>;
};
