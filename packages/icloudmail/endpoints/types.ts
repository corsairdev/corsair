import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// ── Shared pieces ───────────────────────────────────────────────────────────

const AddressSchema = z.object({
	name: z.string().optional(),
	email: z.string(),
});

const messageId = z
	.string()
	.min(1)
	.describe(
		'The message id, from messages.list or messages.search. It changes when the message moves to another mailbox.',
	);
const messageIds = z
	.array(z.string().min(1))
	.min(1)
	.max(100)
	.describe('Up to 100 message ids. They may be in different mailboxes.');

const mailbox = z
	.string()
	.min(1)
	.max(500)
	.describe(
		'inbox, sent, drafts, trash, junk or archive, or a path from mailboxes.list.',
	);

const SummarySchema = z.object({
	id: z.string().describe('Pass it as messageId to the other operations.'),
	mailbox: z.string(),
	from: AddressSchema.optional(),
	to: z.array(AddressSchema),
	cc: z.array(AddressSchema).optional(),
	subject: z.string(),
	date: z.string().optional().describe('When it arrived.'),
	unread: z.boolean(),
	flagged: z.boolean(),
	answered: z.boolean(),
	attachments: z.number().describe('How many files are attached.'),
	preview: z.string().optional().describe('The first words of the message.'),
});

const limit = (most: number, usual: number) =>
	z
		.number()
		.int()
		.min(1)
		.max(most)
		.optional()
		.describe(`Most messages to return (default ${usual}, at most ${most}).`);

const recipients = z
	.union([z.string().min(1).max(10_000), z.array(z.string().min(1)).max(200)])
	.describe(
		'One address or a list: "ana@example.com" or "Ana Silva <ana@example.com>".',
	);

const words = {
	text: z
		.string()
		.max(2_000_000)
		.optional()
		.describe('The message as plain text.'),
	html: z
		.string()
		.max(2_000_000)
		.optional()
		.describe(
			'The message as HTML. Without text, a plain text version is made from it.',
		),
};
const sender = {
	from: z
		.string()
		.min(3)
		.max(320)
		.optional()
		.describe(
			"Send from another of the account's own addresses: an iCloud alias or a custom email domain. By default the connected address, and for an answer the address the message came to when the owner has sent from it before.",
		),
	fromName: z
		.string()
		.max(200)
		.optional()
		.describe(
			'The name recipients see (default: the one on the last mail sent).',
		),
};
const attachments = z
	.array(FileInputSchema)
	.max(50)
	.optional()
	.describe('Files to attach, 19 MB together: a fileId or a link each.');

const letter = {
	cc: recipients.optional(),
	bcc: recipients.optional(),
	...words,
	attachments,
	...sender,
	replyTo: recipients
		.optional()
		.describe('Where answers should go, when not to the sender.'),
};

const needsWords = (value: { text?: string; html?: string }) =>
	Boolean(value.text?.trim() || value.html?.trim());
const NEEDS_WORDS = { message: 'Give text or html.', path: ['text'] };

const SentSchema = z.object({
	messageId: z
		.string()
		.optional()
		.describe('The copy in the Sent mailbox, when it was saved.'),
	internetMessageId: z
		.string()
		.describe('The Message-ID header, the same for every recipient.'),
	to: z
		.array(z.string())
		.describe('Every address it was sent to, cc and bcc included.'),
	rejected: z
		.array(z.string())
		.optional()
		.describe('Addresses iCloud refused. The others still got it.'),
	savedToSent: z
		.boolean()
		.describe(
			'Whether the copy in Sent is confirmed. The message went out either way.',
		),
});

const BatchSchema = z.object({
	done: z.number().describe('How many messages were changed.'),
	missing: z
		.array(z.string())
		.optional()
		.describe('Ids of messages that are no longer there.'),
});
const MovedSchema = BatchSchema.extend({
	mailbox: z.string().describe('Where they are now.'),
	moved: z
		.array(z.object({ messageId: z.string(), newMessageId: z.string() }))
		.describe('The id each message has now, as far as iCloud says.'),
});

const MailboxSchema = z.object({
	path: z.string().describe('Pass it as mailbox to the other operations.'),
	name: z.string(),
	role: z
		.enum(['inbox', 'sent', 'drafts', 'trash', 'junk', 'archive'])
		.optional(),
	messages: z.number().optional(),
	unread: z.number().optional(),
});

const DraftSchema = z.object({
	messageId: z
		.string()
		.describe('The draft, for drafts.update, drafts.send and messages.get.'),
});

const none = z.object({});

// ── Operations ──────────────────────────────────────────────────────────────

export const schemas = {
	accountGet: {
		input: none,
		output: z.object({
			email: z.string(),
			name: z
				.string()
				.optional()
				.describe('The name on the last mail the owner sent.'),
			messages: z.number().describe('Messages in the inbox.'),
			unread: z.number().describe('Unread messages in the inbox.'),
		}),
	},
	mailboxesList: {
		input: none,
		output: z.object({ mailboxes: z.array(MailboxSchema) }),
	},
	mailboxesCreate: {
		input: z.object({
			path: z
				.string()
				.min(1)
				.max(500)
				.describe('The name, or "Parent/Name" to put it inside another.'),
		}),
		output: z.object({ path: z.string() }),
	},
	mailboxesRename: {
		input: z.object({
			mailbox: z.string().min(1).max(500).describe('Its path now.'),
			newPath: z
				.string()
				.min(1)
				.max(500)
				.describe('The new path. Another parent moves it there.'),
		}),
		output: z.object({ path: z.string() }),
	},
	mailboxesDelete: {
		input: z.object({
			mailbox: z
				.string()
				.min(1)
				.max(500)
				.describe('Its path, from mailboxes.list.'),
		}),
		output: z.object({ deleted: z.literal(true) }),
	},
	messagesList: {
		input: z.object({
			mailbox: mailbox.optional(),
			unread: z
				.boolean()
				.optional()
				.describe('true for unread only, false for read only.'),
			flagged: z.boolean().optional().describe('true for flagged only.'),
			limit: limit(100, 25),
			cursor: z.string().optional().describe('nextCursor from the last page.'),
		}),
		output: z.object({
			messages: z.array(SummarySchema).describe('Newest in the mailbox first.'),
			nextCursor: z.string().optional(),
		}),
	},
	messagesSearch: {
		input: z.object({
			mailbox: mailbox
				.optional()
				.describe(
					'Search only here: inbox, sent, archive and so on, or a path from mailboxes.list (default: everywhere but trash and junk).',
				),
			text: z
				.string()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Words the message has, all of them, in any order. iCloud matches whole words only ("invoice" does not find "invoices"), and skips words like "the" and numbers of one or two digits.',
				),
			from: z
				.string()
				.min(1)
				.max(320)
				.optional()
				.describe("Part of the sender's name or address."),
			to: z
				.string()
				.min(1)
				.max(320)
				.optional()
				.describe("Part of a recipient's name or address."),
			subject: z
				.string()
				.min(1)
				.max(500)
				.optional()
				.describe('Words of the subject, or parts of them.'),
			since: z
				.string()
				.date()
				.optional()
				.describe('Received on this day or later, as YYYY-MM-DD.'),
			before: z
				.string()
				.date()
				.optional()
				.describe('Received before this day, as YYYY-MM-DD.'),
			unread: z.boolean().optional(),
			flagged: z.boolean().optional(),
			limit: limit(100, 25),
		}),
		output: z.object({
			messages: z.array(SummarySchema).describe('Newest first.'),
			total: z
				.number()
				.describe(
					'How many matched. When it is more than returned, narrow the search or set before to go further back.',
				),
			notSearched: z
				.array(z.string())
				.optional()
				.describe('Mailboxes left out, because the account has too many.'),
		}),
	},
	messagesGet: {
		input: z.object({
			messageId,
			html: z
				.boolean()
				.optional()
				.describe('Also return the HTML version (default false).'),
		}),
		output: SummarySchema.omit({ attachments: true, preview: true }).extend({
			bcc: z.array(AddressSchema).optional(),
			replyTo: z.array(AddressSchema).optional(),
			internetMessageId: z.string().optional(),
			text: z.string().describe('The whole message as plain text.'),
			textCut: z
				.boolean()
				.optional()
				.describe(
					'The message is longer than this. messages.export has all of it.',
				),
			html: z.string().optional(),
			attachments: z.array(
				z.object({
					attachmentId: z.string().describe('For messages.getAttachment.'),
					filename: z.string(),
					contentType: z.string(),
					size: z.number().describe('Bytes, roughly.'),
					inline: z
						.boolean()
						.optional()
						.describe('A picture shown inside the message.'),
				}),
			),
		}),
	},
	messagesGetThread: {
		input: z.object({ messageId }),
		output: z.object({
			messages: z
				.array(SummarySchema)
				.describe(
					'The conversation, oldest first: from the inbox, sent mail, the archive and the mailbox the message is in.',
				),
		}),
	},
	messagesGetAttachment: {
		input: z.object({
			messageId,
			attachmentId: z
				.string()
				.regex(/^\d{1,4}(\.\d{1,4}){0,30}$/)
				.describe('From messages.get.'),
		}),
		output: z.object({ file: FileOutputSchema }),
	},
	messagesExport: {
		input: z.object({ messageId }),
		output: z.object({ file: FileOutputSchema }),
	},
	messagesSend: {
		input: z
			.object({ to: recipients, subject: z.string().max(2_000), ...letter })
			.refine(needsWords, NEEDS_WORDS),
		output: SentSchema,
	},
	messagesReply: {
		input: z
			.object({
				messageId,
				...words,
				replyAll: z
					.boolean()
					.optional()
					.describe('Answer everyone on the message (default false).'),
				quote: z
					.boolean()
					.optional()
					.describe(
						'Put the message answered below the answer (default true).',
					),
				cc: recipients.optional().describe('More people to copy.'),
				bcc: recipients.optional(),
				attachments,
				...sender,
			})
			.refine(needsWords, NEEDS_WORDS),
		output: SentSchema,
	},
	messagesForward: {
		input: z.object({
			messageId,
			to: recipients,
			cc: recipients.optional(),
			bcc: recipients.optional(),
			...words,
			withAttachments: z
				.boolean()
				.optional()
				.describe("Send the message's files along (default true)."),
			attachments: attachments.describe('More files to attach.'),
			...sender,
		}),
		output: SentSchema,
	},
	messagesUpdate: {
		input: z
			.object({
				messageIds,
				unread: z.boolean().optional().describe('false marks them as read.'),
				flagged: z.boolean().optional(),
			})
			.refine((v) => v.unread !== undefined || v.flagged !== undefined, {
				message: 'Give unread or flagged.',
				path: ['unread'],
			}),
		output: BatchSchema,
	},
	messagesMove: {
		input: z.object({
			messageIds,
			mailbox: mailbox.describe(
				'Where to: inbox, archive, junk and so on, or a path from mailboxes.list.',
			),
		}),
		output: MovedSchema,
	},
	messagesTrash: { input: z.object({ messageIds }), output: MovedSchema },
	messagesDelete: { input: z.object({ messageIds }), output: BatchSchema },
	draftsCreate: {
		input: z.object({
			to: recipients.optional(),
			subject: z.string().max(2_000).optional(),
			...letter,
			replyToMessageId: messageId
				.optional()
				.describe(
					'Make it an answer to this message. The quoted text comes from it, and so do to and subject unless you give your own. Your cc is added.',
				),
			replyAll: z
				.boolean()
				.optional()
				.describe('With replyToMessageId: answer everyone on the message.'),
		}),
		output: DraftSchema,
	},
	draftsUpdate: {
		input: z.object({
			messageId: messageId.describe('The draft.'),
			to: recipients.optional(),
			subject: z.string().max(2_000).optional(),
			...letter,
			attachments: attachments.describe(
				'The files the draft should have from now on, instead of those it has. Leave out to keep them.',
			),
		}),
		output: DraftSchema.extend({
			oldDraftKept: z
				.boolean()
				.optional()
				.describe('The draft from before the change is still there too.'),
		}).describe('The draft has a new id after every change.'),
	},
	draftsSend: {
		input: z.object({ messageId: messageId.describe('The draft.') }),
		output: SentSchema.extend({
			draftKept: z
				.boolean()
				.optional()
				.describe(
					'It was sent, but is still in Drafts. With savedToSent false it is the only copy, so keep it. Otherwise delete it. It can not be sent again. When this is missing, the draft is gone or could not be checked.',
				),
		}),
	},
	draftsDelete: {
		input: z.object({ messageId: messageId.describe('The draft.') }),
		output: z.object({ deleted: z.literal(true) }),
	},
};

type Schemas = typeof schemas;
// Object.fromEntries forgets which schema has which name; each entry keeps its own.
const pick = <F extends 'input' | 'output'>(field: F) =>
	Object.fromEntries(
		Object.entries(schemas).map(([name, pair]) => [name, pair[field]]),
	) as { [K in keyof Schemas]: Schemas[K][F] };
export const iCloudMailEndpointInputSchemas = pick('input');
export const iCloudMailEndpointOutputSchemas = pick('output');
