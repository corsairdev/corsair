import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const id = '[^/]+';
export const noteName = z.string().regex(new RegExp(`^notes/${id}$`));
const attachmentName = z
	.string()
	.regex(new RegExp(`^notes/${id}/attachments/${id}$`));
const permissionName = z
	.string()
	.regex(new RegExp(`^notes/${id}/permissions/${id}$`));
const mimeType = z.string().regex(/^[\w!#$&^_.+-]+\/[\w!#$&^_.+-]+$/);

const text = z.strictObject({ text: z.string().max(19_999) });
const leaf = z.strictObject({
	text: z.strictObject({ text: z.string().max(999) }),
	checked: z.boolean().optional(),
});
const listItem = leaf.extend({
	childListItems: leaf.array().max(999).optional(),
});
const section = z.union([
	z.strictObject({ text }),
	z.strictObject({
		list: z.strictObject({ listItems: listItem.array().max(999) }),
	}),
]);
const permissionTarget = z.strictObject({ email: z.email() });
const permission = z
	.strictObject({
		role: z.literal('WRITER'),
		email: z.email().optional(),
		user: permissionTarget.optional(),
		group: permissionTarget.optional(),
	})
	.superRefine(({ email, user, group }, ctx) => {
		if ((!email && !user && !group) || (user && group)) {
			ctx.addIssue({
				code: 'custom',
				message: 'Supply an email, a user email, or a group email',
			});
		}
		if (
			email &&
			((user && user.email !== email) || (group && group.email !== email))
		) {
			ctx.addIssue({
				code: 'custom',
				message: 'The permission email must match the user or group email',
			});
		}
	});

const attachment = z.object({
	name: z.string().nullish(),
	mimeType: z.string().array().nullish(),
});
const permissionOutput = z.object({
	name: z.string().nullish(),
	role: z.string().nullish(),
	deleted: z.boolean().nullish(),
	user: z.object({}).nullish(),
	group: z.object({}).nullish(),
	family: z.object({}).nullish(),
});
const outputText = z.object({ text: z.string().nullish() });
const outputLeaf = z.object({
	text: outputText.nullish(),
	checked: z.boolean().nullish(),
});
const outputItem = outputLeaf.extend({
	childListItems: outputLeaf.array().nullish(),
});
const note = z.object({
	name: z.string().nullish(),
	title: z.string().nullish(),
	body: z
		.object({
			text: outputText.nullish(),
			list: z.object({ listItems: outputItem.array().nullish() }).nullish(),
		})
		.nullish(),
	attachments: attachment.array().nullish(),
	permissions: permissionOutput.array().nullish(),
	createTime: z.string().nullish(),
	updateTime: z.string().nullish(),
	trashTime: z.string().nullish(),
	trashed: z.boolean().nullish(),
});

export const acknowledgment = z.strictObject({
	success: z.literal(true),
	status: z.number().int(),
	body: z.unknown().optional(),
});
const listResponse = z.object({
	notes: note.array().nullish(),
	nextPageToken: z.string().nullish(),
});
const permissionResponse = z.object({
	permissions: permissionOutput.array().nullish(),
});
const confirm = <S extends z.ZodType>(schema: S) =>
	z.union([acknowledgment, schema]);

export const googlekeepEndpointSchemas = {
	'notes.list': {
		input: z.strictObject({
			pageSize: z.number().int().min(0).max(2_147_483_647).optional(),
			pageToken: z.string().optional(),
			filter: z.string().optional(),
		}),
		output: confirm(listResponse),
	},
	'notes.get': {
		input: z.strictObject({ name: noteName }),
		output: confirm(note),
	},
	'notes.create': {
		input: z.strictObject({
			title: z.string().max(999).optional(),
			body: section.optional(),
		}),
		output: confirm(note),
	},
	'notes.delete': {
		input: z.strictObject({ name: noteName }),
		output: acknowledgment,
	},
	'permissions.createMany': {
		input: z
			.strictObject({
				parent: noteName,
				requests: z
					.strictObject({ parent: noteName.optional(), permission })
					.array()
					.min(1),
			})
			.refine(
				(input) =>
					input.requests.every(
						(item) => !item.parent || item.parent === input.parent,
					),
				{
					path: ['requests'],
					message: 'Every request parent must match the note in the path',
				},
			),
		output: confirm(permissionResponse),
	},
	'permissions.deleteMany': {
		input: z
			.strictObject({ parent: noteName, names: permissionName.array().min(1) })
			.refine(
				(input) =>
					input.names.every((name) =>
						name.startsWith(`${input.parent}/permissions/`),
					),
				{
					path: ['names'],
					message: 'Every permission must belong to the note in the path',
				},
			),
		output: acknowledgment,
	},
	'attachments.get': {
		input: z.strictObject({ name: attachmentName }),
		output: confirm(attachment),
	},
	'attachments.download': {
		input: z.strictObject({ name: attachmentName, mimeType }),
		output: FileOutputSchema,
	},
} as const;
export type GoogleKeepEndpointId = keyof typeof googlekeepEndpointSchemas;
export type GoogleKeepEndpointInputs = {
	[K in GoogleKeepEndpointId]: z.input<
		(typeof googlekeepEndpointSchemas)[K]['input']
	>;
};
export type GoogleKeepEndpointOutputs = {
	[K in GoogleKeepEndpointId]: z.output<
		(typeof googlekeepEndpointSchemas)[K]['output']
	>;
};

export const GoogleKeepEndpointInputSchemas = Object.fromEntries(
	Object.entries(googlekeepEndpointSchemas).map(([id, value]) => [
		id,
		value.input,
	]),
) as {
	[K in GoogleKeepEndpointId]: (typeof googlekeepEndpointSchemas)[K]['input'];
};

export const GoogleKeepEndpointOutputSchemas = Object.fromEntries(
	Object.entries(googlekeepEndpointSchemas).map(([id, value]) => [
		id,
		value.output,
	]),
) as {
	[K in GoogleKeepEndpointId]: (typeof googlekeepEndpointSchemas)[K]['output'];
};
