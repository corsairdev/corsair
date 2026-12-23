import type { z } from 'zod';

/**
 * Rules Meta documents across fields, which the operations' JSON Schema
 * doesn't carry. Each is checked with the input schema, before anything is
 * sent, and returns what is wrong (never a sent value) or undefined.
 */
// `unknown` because each operation's validated input has its own fields.
type InputRule = (input: Record<string, unknown>) => string | undefined;

// `unknown` because the field's value was already validated by its schema.
function given(input: Record<string, unknown>, name: string): boolean {
	return input[name] !== undefined && input[name] !== null;
}

/**
 * What each container type needs (developers.facebook.com/documentation/threads/reference/publishing):
 * `text` "Required for text-only posts", `image_url` "Required if
 * media_type=IMAGE", `video_url` "Required if media_type=VIDEO", `children`
 * "Required if media_type=CAROUSEL".
 */
const CONTAINER_PAYLOAD: Record<string, string> = {
	TEXT: 'text',
	IMAGE: 'image_url',
	VIDEO: 'video_url',
	CAROUSEL: 'children',
};

/** Reply management: "You cannot pass both `before` and `after` in the same request." */
const oneReplyCursor: InputRule = (input) =>
	given(input, 'before') && given(input, 'after')
		? 'send `before` or `after`, not both'
		: undefined;

const INPUT_RULES: Record<string, InputRule> = {
	'containers.create': (input) => {
		const type = input.media_type;
		const field =
			typeof type === 'string' ? CONTAINER_PAYLOAD[type] : undefined;
		return field && !given(input, field)
			? `media_type ${type} needs \`${field}\``
			: undefined;
	},
	// "Provide `q`, both `latitude` and `longitude`, or all three parameters."
	'locations.search': (input) => {
		const latitude = given(input, 'latitude');
		if (latitude !== given(input, 'longitude')) {
			return 'send `latitude` and `longitude` together';
		}
		return latitude || given(input, 'q')
			? undefined
			: 'send `q`, or `latitude` and `longitude`';
	},
	'replies.list': oneReplyCursor,
	'replies.listConversation': oneReplyCursor,
	'replies.listPending': oneReplyCursor,
};

/** The operation's input schema with its cross-field rule, if it has one. */
export function withInputRules(id: string, schema: z.ZodType): z.ZodType {
	const rule = INPUT_RULES[id];
	if (!rule) return schema;
	return schema.superRefine((input, ctx) => {
		// `unknown` because each operation's input has its own fields.
		const problem = rule(input as Record<string, unknown>);
		if (problem) ctx.addIssue({ code: 'custom', message: problem });
	});
}
