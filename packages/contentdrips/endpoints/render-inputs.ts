import { z } from 'zod';

const url = z.url({ protocol: /^https?$/ });
const size = z.union([z.string(), z.number()]);
const contentFields = {
	label: z.string().min(1),
	opacity: size.optional(),
};
const contentUpdate = z.discriminatedUnion('type', [
	z.strictObject({
		...contentFields,
		type: z.literal('textbox'),
		value: z.string(),
		fontSize: size.optional(),
		fontColor: z.string().optional(),
		textboxMaxHeight: size.optional(),
	}),
	z.strictObject({ ...contentFields, type: z.literal('image'), value: url }),
	z.strictObject({
		...contentFields,
		type: z.literal('shape'),
		value: z.string().optional(),
		fill: z.string().optional(),
	}),
]);

const branding = z.strictObject({
	name: z.string().optional(),
	handle: z.string().optional(),
	bio: z.string().optional(),
	website_url: url.optional(),
	avatar_image_url: url.optional(),
});

const renderFields = {
	template_id: z.string().min(1),
	output: z.enum(['png', 'pdf']),
	canvas_background: z
		.strictObject({ type: z.literal('fill'), color: z.string().optional() })
		.optional(),
	content_update: z.array(contentUpdate).optional(),
	branding: branding.optional(),
};

const templateElement = z.discriminatedUnion('type', [
	z.strictObject({ type: z.literal('text'), value: z.string() }),
	z.strictObject({ type: z.literal('image'), value: url }),
]);
const namedSlide = z.strictObject({
	elements: z.record(z.string(), templateElement).optional(),
});
const legacyText = z.union([
	z.string(),
	z.strictObject({
		text: z.string().optional(),
		fontSize: size.optional(),
		fontColor: z.string().optional(),
	}),
]);
const legacyImage = z.union([
	z.string(),
	z.strictObject({
		url: url.optional(),
		opacity: z.number().min(0).max(1).optional(),
	}),
]);
const legacySlide = z.strictObject({
	heading: legacyText.optional(),
	description: legacyText.optional(),
	image: legacyImage.optional(),
	backgroundColor: z.string().optional(),
});
const slides = <T extends z.ZodType>(slide: T) =>
	z.strictObject({
		intro_slide: slide.optional(),
		slides: z.array(slide).optional(),
		ending_slide: slide.optional(),
	});
const aiInput = z.discriminatedUnion('method', [
	z.strictObject({ method: z.literal('topic'), input: z.string().min(1) }),
	z.strictObject({
		method: z.enum(['blog', 'youtube', 'tiktok_reel']),
		input: z.url({ protocol: /^https$/ }),
	}),
]);

export const graphicBody = z.strictObject(renderFields);
export const carouselBody = z.strictObject({
	...renderFields,
	carousel_content: slides(namedSlide).optional(),
	carousel: slides(legacySlide).optional(),
	ai_carousel: aiInput.optional(),
});
