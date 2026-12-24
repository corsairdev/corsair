import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const contactId = z
	.string()
	.min(1)
	.describe('Contact id from contacts.search or contacts.list, as it is.');
const groupId = z.string().min(1).describe('Group id from groups.list.');
const etag = z
	.string()
	.min(1)
	.optional()
	.describe(
		'The etag you read with it. When it changed since, nothing is saved.',
	);
const text = z.string().max(10_000);
const field = text.nullish();
const label = (examples: string) =>
	z.string().min(1).max(100).nullish().describe(`${examples}, or your own.`);
const DATE = 'Like 1990-04-09, or --04-09 when the year is not known.';

const fields = {
	firstName: field.describe(
		'There is no single name field: send firstName and lastName.',
	),
	lastName: field,
	middleName: field,
	prefix: field.describe('Like Dr.'),
	suffix: field.describe('Like Jr.'),
	nickname: field,
	company: field.describe(
		'With no first or last name, the contact is filed as a company.',
	),
	department: field,
	jobTitle: field,
	emails: z
		.array(
			z.strictObject({
				// Loose on purpose: an odd address already on the card has to go back with the rest.
				email: z
					.string()
					.max(320)
					.regex(/^[^\s@]+@[^\s@]+$/, 'must be an email address'),
				label: label('home, work'),
			}),
		)
		.max(100)
		.optional(),
	phones: z
		.array(
			z.strictObject({
				phone: z
					.string()
					.min(1)
					.max(100)
					.describe('With the country code when you know it.'),
				label: label('mobile, home, work, main, iphone, home fax, work fax'),
			}),
		)
		.max(100)
		.optional(),
	addresses: z
		.array(
			z.strictObject({
				poBox: field,
				street: field,
				city: field,
				state: field,
				postalCode: field,
				country: field,
				label: label('home, work'),
			}),
		)
		.max(50)
		.optional(),
	urls: z
		.array(
			z.strictObject({
				url: z.string().min(1).max(2000),
				label: label('homepage, home, work'),
			}),
		)
		.max(50)
		.optional(),
	relatedNames: z
		.array(
			z.strictObject({
				name: z.string().min(1).max(500),
				label: label(
					'spouse, partner, mother, father, child, friend, manager, assistant',
				),
			}),
		)
		.max(50)
		.optional(),
	dates: z
		.array(
			z.strictObject({
				date: z.string().describe(DATE),
				label: label('anniversary'),
			}),
		)
		.max(50)
		.optional(),
	birthday: z.string().nullish().describe(DATE),
	note: field,
};

const nullable = z.string().nullable();
const Contact = z.object({
	id: z.string(),
	uid: nullable,
	etag: nullable.describe('Version of the contact, for etag.'),
	name: z.string().describe('The name as phones show it.'),
	prefix: nullable,
	firstName: nullable,
	middleName: nullable,
	lastName: nullable,
	suffix: nullable,
	nickname: nullable,
	company: nullable,
	department: nullable,
	jobTitle: nullable,
	isCompany: z.boolean(),
	emails: z.array(z.object({ email: z.string(), label: nullable })),
	phones: z.array(z.object({ phone: z.string(), label: nullable })),
	addresses: z.array(
		z.object({
			poBox: nullable,
			street: nullable,
			city: nullable,
			state: nullable,
			postalCode: nullable,
			country: nullable,
			label: nullable,
		}),
	),
	urls: z.array(z.object({ url: z.string(), label: nullable })),
	relatedNames: z.array(z.object({ name: z.string(), label: nullable })),
	dates: z.array(z.object({ date: z.string(), label: nullable })),
	socialProfiles: z.array(
		z.object({ service: nullable, username: nullable, url: nullable }),
	),
	birthday: nullable.describe('1990-04-09, or --04-09 without a year.'),
	note: nullable,
	hasPhoto: z.boolean(),
	updatedAt: nullable,
});
const unreadable = z
	.array(z.string())
	.describe(
		'Ids of cards that could not be read, so they are not in the result.',
	);
const contact = z.object({ contact: Contact });
const Group = z.object({
	id: z.string(),
	etag: nullable,
	name: z.string(),
	contactCount: z.number(),
});
const group = z.object({ group: Group });
const groupName = z.string().trim().min(1).max(255);
const members = z.strictObject({
	groupId,
	contactIds: z.array(contactId).min(1).max(200),
});

export const schemas = {
	accountGet: {
		input: z.strictObject({}),
		output: z.object({ name: z.string().nullable() }),
	},
	contactsList: {
		input: z.strictObject({
			groupId: groupId.optional().describe('Only the people in this group.'),
			limit: z.int().min(1).max(500).default(100),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('nextCursor from the page before.'),
		}),
		output: z.object({
			contacts: z.array(Contact),
			nextCursor: nullable.describe('null on the last page.'),
			unreadable,
		}),
	},
	contactsSearch: {
		input: z.strictObject({
			query: z
				.string()
				.trim()
				.min(1)
				.describe(
					'A name, email, phone number, company, place or word from the notes. Every word has to match the start of a word on the card.',
				),
			limit: z.int().min(1).max(200).default(20),
		}),
		output: z.object({
			contacts: z.array(Contact).describe('Best match first.'),
			total: z.number().describe('How many matched, beyond limit too.'),
			unreadable,
		}),
	},
	contactsGet: { input: z.strictObject({ contactId }), output: contact },
	contactsCreate: {
		input: z.strictObject({
			...fields,
			uid: z
				.string()
				.regex(/^[\w-]{8,100}$/, 'must be 8 to 100 letters, digits, _ or -')
				.optional()
				.describe(
					'Your own unique id for the contact. Sending the same one twice never makes two contacts.',
				),
		}),
		output: contact,
	},
	contactsUpdate: {
		input: z.strictObject({
			contactId,
			etag,
			...fields,
			emails: fields.emails.describe(
				'All the emails the contact should have. Leave out to keep them, [] to remove them. The same goes for the other lists.',
			),
		}),
		output: contact,
	},
	contactsDelete: {
		input: z.strictObject({ contactId, etag }),
		output: z.object({
			deleted: z.literal(true),
			contactId: z.string(),
			uid: nullable,
			stillInGroups: z
				.array(z.string())
				.nullable()
				.describe(
					'Ids of groups that could not be read or changed, so they may still count this contact. Take it out with groups.removeContacts and its uid in uids. null: iCloud did not say which groups there are.',
				),
		}),
	},
	contactsGetPhoto: {
		input: z.strictObject({ contactId }),
		output: FileOutputSchema,
	},
	contactsUpdatePhoto: {
		input: z.strictObject({
			contactId,
			etag,
			photo: FileInputSchema.describe(
				'A JPEG, PNG or GIF under about 400 KB: a public URL to it, or {base64, filename}.',
			),
		}),
		output: contact,
	},
	contactsDeletePhoto: {
		input: z.strictObject({ contactId, etag }),
		output: contact,
	},
	contactsExport: {
		input: z.strictObject({
			contactIds: z.array(contactId).min(1).max(500),
		}),
		output: FileOutputSchema.extend({
			photosMissing: z
				.array(z.string())
				.describe('Ids of contacts whose photo is not in the file.'),
		}),
	},
	contactsImport: {
		input: z.strictObject({
			file: FileInputSchema.describe(
				'A .vcf file with one or more contacts: a public URL to it, or {base64, filename}.',
			),
		}),
		output: z.object({
			imported: z.array(
				z.object({
					contactId: z.string(),
					name: z.string(),
					leftOut: z
						.array(z.string())
						.describe(
							'What iCloud has no place for, like a logo or a birthday that is not a real date.',
						),
				}),
			),
			failed: z.array(
				z.object({
					name: z.string(),
					reason: z.string(),
					contactId: nullable.describe(
						'Set when iCloud gave no clear answer and may have saved it: look with contacts.get before importing it again.',
					),
				}),
			),
		}),
	},
	groupsList: {
		input: z.strictObject({}),
		output: z.object({ groups: z.array(Group), unreadable }),
	},
	groupsCreate: {
		input: z.strictObject({
			name: groupName,
			contactIds: z
				.array(contactId)
				.max(200)
				.optional()
				.describe('People to start with.'),
		}),
		output: group,
	},
	groupsUpdate: {
		input: z.strictObject({ groupId, name: groupName }),
		output: group,
	},
	groupsDelete: {
		input: z.strictObject({ groupId }),
		output: z.object({ deleted: z.literal(true), groupId: z.string() }),
	},
	groupsAddContacts: { input: members, output: group },
	groupsRemoveContacts: {
		input: z
			.strictObject({
				groupId,
				contactIds: members.shape.contactIds.optional(),
				uids: z
					.array(z.string().min(1))
					.min(1)
					.max(200)
					.optional()
					.describe(
						'People to take out by the uid on their card, for a contact that was deleted. contacts.delete returns it, and it is often the id without .vcf.',
					),
			})
			.refine(
				(input) => Boolean(input.contactIds || input.uids),
				'send contactIds or uids',
			),
		output: group,
	},
} as const;

type Schemas = typeof schemas;
// Object.fromEntries forgets which schema has which name; each entry keeps its own.
const pick = <F extends 'input' | 'output'>(field: F) =>
	Object.fromEntries(
		Object.entries(schemas).map(([name, pair]) => [name, pair[field]]),
	) as { [K in keyof Schemas]: Schemas[K][F] };
export const iCloudContactsEndpointInputSchemas = pick('input');
export const iCloudContactsEndpointOutputSchemas = pick('output');
