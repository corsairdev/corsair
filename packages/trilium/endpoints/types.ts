import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const whole = z.number().int().min(1);
/** The id of a note, a place in the tree, a label or an attachment. */
const entity = z
	.string()
	.regex(/^[A-Za-z0-9_]{1,128}$/, 'Give the id of one record');
/** The id or the tag of a notification. */
const mark = z
	.string()
	.regex(
		/^(?!\.{1,2}$)[A-Za-z0-9_.:-]{1,100}$/,
		'Use letters, digits and _ . : -',
	);
/** How deep below the note a search goes. The server leaves out one it cannot read. */
const depth = z
	.string()
	.regex(/^(eq|lt|gt)[1-9]\d?$/, 'Give a depth such as eq1, lt3 or gt2');
/** Trilium leaves out an order it does not know, so only what it knows passes. */
const order = z
	.string()
	.regex(
		/^(#[\p{L}\p{N}_:]+|title|isProtected|isArchived|dateCreated|dateModified|utcDateCreated|utcDateModified|parentCount|childrenCount|attributeCount|labelCount|ownedLabelCount|relationCount|ownedRelationCount|targetRelationCount|contentSize|contentAndAttachmentsSize|contentAndAttachmentsAndRevisionsSize|revisionCount)$/u,
		'Give title, dateModified, contentSize or a label such as #priority',
	);
/** The server puts a line in the place of every other sign. */
const labelName = z
	.string()
	.max(200)
	.regex(
		/^[\p{L}\p{N}_:]+$/u,
		'A name has letters, digits, _ and : only, without # or ~ before it',
	);
/** The time a notification was raised. The server compares it letter by letter. */
const raised = z
	.string()
	.regex(
		/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}\.\d{3}Z$/,
		'Give raisedAt as the reminder has it',
	);

export const triliumEndpointInputSchemas = {
	'notes.create': z.strictObject({
		parentNoteId: entity.describe(
			'Note it goes under. root is the top of the tree, and calendar.openInbox gives the note for new ones',
		),
		title: z.string().min(1).describe('Title'),
		type: z
			.enum(['text', 'code', 'book', 'mermaid', 'canvas', 'mindMap'])
			.describe(
				'Kind of note: text is written text in HTML, code is source text or Markdown, book is a folder that shows what is in it, mermaid a diagram, canvas a drawing, mindMap a mind map',
			),
		content: z
			.string()
			.optional()
			.describe(
				'HTML for text, source for code and mermaid, JSON for canvas and mindMap. Empty if left out',
			),
		mime: z
			.string()
			.regex(/^[\w.+-]+\/[\w.+;=-]+$/, 'Give a type such as text/x-python')
			.optional()
			.describe(
				'Language of a code note, such as text/x-python, text/x-markdown or application/json. Plain text if left out',
			),
		notePosition: z
			.number()
			.int()
			.min(-1000000000)
			.max(1000000000)
			.optional()
			.describe(
				'Place among the notes next to it. Trilium counts 10, 20, 30, so 15 goes second and 1000000 last',
			),
		prefix: z
			.string()
			.optional()
			.describe('Text shown before the title in this place only'),
		createdAt: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When the note counts as made, now if left out'),
	}),
	'notes.createFile': z.strictObject({
		parentNoteId: entity.describe(
			'Note it goes under, such as root or one from notes.search',
		),
		file: FileInputSchema.describe('The file or picture'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title, the name of the file if left out'),
		notePosition: z
			.number()
			.int()
			.min(-1000000000)
			.max(1000000000)
			.optional()
			.describe(
				'Place among the notes next to it. Trilium counts 10, 20, 30, so 15 goes second and 1000000 last',
			),
	}),
	'notes.search': z.strictObject({
		search: z
			.string()
			.trim()
			.min(1)
			.max(4000)
			.describe(
				'Words, conditions or both, words first: budget #project=garden AND note.dateModified >= MONTH-1. "in quotes" looks for the exact words. A comparison is = != *=* (contains) =* (starts with) *= (ends with) > >= < <= or %= (regular expression). #!done means without it. AND, OR and not(…) go between and before conditions only: a search that starts with not needs a # first, such as # not(#done). AND and OR need brackets when mixed',
			),
		ancestorNoteId: entity.optional().describe('Only below this note'),
		ancestorDepth: depth
			.optional()
			.describe(
				'How far below that note, or below the top of the tree: eq1 is directly below it, lt3 less than 3 steps, gt2 more than 2',
			),
		fastSearch: z
			.boolean()
			.optional()
			.describe(
				'true looks for the words in titles and labels only, not in the texts',
			),
		includeArchivedNotes: z
			.boolean()
			.optional()
			.describe(
				'true also finds archived notes, and shared notes that are nowhere else',
			),
		orderBy: order
			.optional()
			.describe(
				'Order of the notes: a property such as title, dateModified or contentSize, or a label such as #priority. Left out, the best match comes first',
			),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('asc is the default'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most notes to give, 50 if left out'),
	}),
	'sharing.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most notes to give, 50 if left out'),
	}),
	'notes.get': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'notes.update': z
		.strictObject({
			noteId: entity.describe('Id of the note. root is the top of the tree'),
			title: z.string().min(1).optional().describe('New title'),
			mime: z
				.string()
				.regex(/^[\w.+-]+\/[\w.+;=-]+$/, 'Give a type such as text/x-python')
				.optional()
				.describe('Language of a code note, such as text/x-python'),
			createdAt: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When the note counts as made'),
		})
		.refine(
			({ noteId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'notes.delete': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'notes.getContent': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'First character to give, 0 if left out. Add the characters read so far to go on',
			),
		maxLength: z
			.number()
			.int()
			.min(1)
			.max(200000)
			.optional()
			.describe('Most characters to give, 50000 if left out'),
	}),
	'notes.download': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'notes.setContent': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
		content: z
			.string()
			.describe(
				'The whole new text: HTML for a text note, source for a code note, JSON for a canvas or a mind map. An empty one clears the note',
			),
	}),
	'notes.appendContent': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
		content: z
			.string()
			.min(1)
			.describe('What to add: HTML for a text note, source for a code note'),
		position: z
			.enum(['end', 'start'])
			.optional()
			.describe('Where it goes, end if left out'),
	}),
	'notes.replaceFile': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
		file: FileInputSchema.describe(
			'The new file. A picture note takes a picture only',
		),
	}),
	'revisions.restore': z.strictObject({
		revisionId: entity.describe('Id of the revision, from revisions.list'),
	}),
	'notes.export': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'html is the default, and the one Trilium imports without losing anything',
			),
	}),
	'revisions.create': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('What to remember it by'),
	}),
	'revisions.list': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'attachments.list': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'notes.restore': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'notes.listChanges': z.strictObject({
		ancestorNoteId: entity
			.optional()
			.describe('Only this note and everything below it'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Most changes to give, 50 if left out'),
	}),
	'revisions.get': z.strictObject({
		revisionId: entity.describe('Id of the revision, from revisions.list'),
	}),
	'revisions.getContent': z.strictObject({
		revisionId: entity.describe('Id of the revision, from revisions.list'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'First character to give, 0 if left out. Add the characters read so far to go on',
			),
		maxLength: z
			.number()
			.int()
			.min(1)
			.max(200000)
			.optional()
			.describe('Most characters to give, 50000 if left out'),
	}),
	'notes.move': z.strictObject({
		noteId: entity.describe('Note to move'),
		parentNoteId: entity.describe('Note it goes under'),
		fromParentNoteId: entity
			.optional()
			.describe('Note it leaves. Needed when it is in several places'),
		notePosition: z
			.number()
			.int()
			.min(-1000000000)
			.max(1000000000)
			.optional()
			.describe(
				'Place among the notes next to it. Trilium counts 10, 20, 30, so 15 goes second and 1000000 last',
			),
	}),
	'branches.create': z.strictObject({
		noteId: entity.describe('Note to show in a second place'),
		parentNoteId: entity.describe('Note it goes under as well'),
		prefix: z
			.string()
			.optional()
			.describe('Text shown before the title in this place only'),
		notePosition: z
			.number()
			.int()
			.min(-1000000000)
			.max(1000000000)
			.optional()
			.describe(
				'Place among the notes next to it. Trilium counts 10, 20, 30, so 15 goes second and 1000000 last',
			),
		isExpanded: z
			.boolean()
			.optional()
			.describe('true opens it in the tree, so that the notes below it show'),
	}),
	'sharing.publish': z.strictObject({
		noteId: entity.describe('Note to make public, with everything below it'),
		parentNoteId: entity
			.optional()
			.describe(
				'Note that is shared already, to show this one under it. Left out, the note is shared by itself',
			),
	}),
	'branches.get': z.strictObject({
		branchId: entity.describe(
			'Id of the place in the tree, from parentBranchIds or childBranchIds of notes.get',
		),
	}),
	'branches.update': z
		.strictObject({
			branchId: entity.describe(
				'Id of the place in the tree, from parentBranchIds or childBranchIds of notes.get',
			),
			prefix: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Text shown before the title in this place only. null takes it away',
				),
			notePosition: z
				.number()
				.int()
				.min(-1000000000)
				.max(1000000000)
				.optional()
				.describe(
					'Place among the notes next to it. Trilium counts 10, 20, 30, so 15 goes second and 1000000 last',
				),
			isExpanded: z
				.boolean()
				.optional()
				.describe('true opens it in the tree, false closes it'),
		})
		.refine(
			({ branchId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'branches.delete': z.strictObject({
		branchId: entity.describe(
			'Id of the place in the tree, from parentBranchIds or childBranchIds of notes.get',
		),
	}),
	'sharing.unpublish': z.strictObject({
		noteId: entity.describe('Id of the note. root is the top of the tree'),
	}),
	'attachments.create': z.strictObject({
		noteId: entity.describe('Note that gets it'),
		file: FileInputSchema.describe('The file or picture'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Name, the name of the file if left out'),
		position: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Place among the attachments'),
	}),
	'attachments.get': z.strictObject({
		attachmentId: entity.describe(
			'Id of the attachment, from attachments.list',
		),
	}),
	'attachments.update': z
		.strictObject({
			attachmentId: entity.describe(
				'Id of the attachment, from attachments.list',
			),
			title: z.string().min(1).optional().describe('New name'),
			position: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('New place among the attachments'),
		})
		.refine(
			({ attachmentId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'attachments.delete': z.strictObject({
		attachmentId: entity.describe(
			'Id of the attachment, from attachments.list',
		),
	}),
	'attachments.download': z.strictObject({
		attachmentId: entity.describe(
			'Id of the attachment, from attachments.list',
		),
	}),
	'attachments.replaceFile': z.strictObject({
		attachmentId: entity.describe(
			'Id of the attachment, from attachments.list',
		),
		file: FileInputSchema.describe('The new file'),
	}),
	'attributes.create': z
		.strictObject({
			noteId: entity.describe('Note that gets it'),
			type: z
				.enum(['label', 'relation'])
				.describe('label holds a text, relation points to another note'),
			name: labelName.describe(
				'Name without # or ~, such as project, archived, inbox, reminder, due or author',
			),
			value: z
				.string()
				.optional()
				.describe(
					'Text of a label, empty if left out, or the id of the note a relation points to. A reminder is written as 2027-03-16 14:30 notifyBeforeStart=30m | Dentist',
				),
			isInheritable: z
				.boolean()
				.optional()
				.describe('true also gives it to every note below this one'),
			position: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Place among the labels and relations of the note'),
		})
		.refine(
			(v) => v.type === 'label' || Boolean(v.value),
			'A relation needs the id of a note in value',
		),
	'attributes.get': z.strictObject({
		attributeId: entity.describe('Id of the label or relation, from notes.get'),
	}),
	'attributes.update': z
		.strictObject({
			attributeId: entity.describe(
				'Id of the label or relation, from notes.get',
			),
			value: z.string().optional().describe('New text of a label'),
			position: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('New place among the labels and relations of the note'),
		})
		.refine(
			({ attributeId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'attributes.delete': z.strictObject({
		attributeId: entity.describe('Id of the label or relation, from notes.get'),
	}),
	'calendar.openInbox': z.strictObject({ date: z.iso.date().describe('Day') }),
	'calendar.openDay': z.strictObject({ date: z.iso.date().describe('Day') }),
	'calendar.openWeek': z.strictObject({
		week: z
			.string()
			.regex(/^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$/, 'Give a week such as 2027-W01')
			.describe('Week, as the year, W and its number'),
	}),
	'calendar.openMonth': z.strictObject({
		month: z
			.string()
			.regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Give a month such as 2027-01')
			.describe('Month'),
	}),
	'calendar.openYear': z.strictObject({
		year: z
			.string()
			.regex(/^\d{4}$/, 'Give a year such as 2027')
			.describe('Year'),
	}),
	'notifications.list': z.strictObject({
		tag: mark.optional().describe('Only those with this tag'),
		category: z
			.enum(['general', 'reminder', 'security'])
			.optional()
			.describe('Only this kind'),
		state: z
			.enum(['pending', 'seen', 'read'])
			.optional()
			.describe('Only those in this state'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most notifications to give, 50 if left out'),
	}),
	'notifications.create': z
		.strictObject({
			id: mark
				.optional()
				.describe(
					'Your own id for it, to change or remove it later. One that is there already is replaced. Made by Trilium if left out',
				),
			title: z
				.string()
				.optional()
				.describe(
					'One line of plain text. Without it the title of the note is shown',
				),
			description: z.string().optional().describe('Plain text under the title'),
			icon: z
				.string()
				.regex(
					/^bx[a-z]* bx[a-z]*-[a-z0-9-]+$/,
					'Give an icon such as bx bx-calendar',
				)
				.optional()
				.describe('Icon of the Boxicons set'),
			progress: z
				.number()
				.min(-1)
				.max(1)
				.optional()
				.describe(
					'How far something is, from 0 to 1. A negative number shows a moving bar',
				),
			progressLabel: z
				.string()
				.optional()
				.describe('Text next to the progress'),
			noteId: entity.optional().describe('Note it is about. A click opens it'),
			tag: mark.optional().describe('Name shared by a group of notifications'),
			category: z
				.enum(['general', 'reminder', 'security'])
				.optional()
				.describe('Kind, general if left out'),
			type: z
				.enum(['standard', 'persistent'])
				.optional()
				.describe(
					'persistent stays until it is removed by its id. standard is the default',
				),
			attentionLevel: z
				.enum(['low', 'medium', 'high'])
				.optional()
				.describe(
					'low only counts on the bell, medium also shows and sounds, high stays on the screen and goes to the phone or mailbox the user set up. medium is the default',
				),
		})
		.refine((v) => Boolean(v.title || v.noteId), 'Give a title or a noteId'),
	'notifications.markMany': z
		.strictObject({
			tag: mark.optional().describe('Only those with this tag'),
			category: z
				.enum(['general', 'reminder', 'security'])
				.optional()
				.describe('Only this kind'),
			state: z
				.enum(['pending', 'seen', 'read'])
				.optional()
				.describe('Only those in this state'),
			all: z
				.literal(true)
				.optional()
				.describe(
					'true takes every notification. Needed when no tag, category or state is given',
				),
			markAs: z.enum(['seen', 'read']).describe('The mark they all get'),
		})
		.refine(
			(v) => Boolean(v.tag ?? v.category ?? v.state ?? v.all),
			'Give a tag, category or state, or all: true for every notification',
		),
	'notifications.deleteMany': z
		.strictObject({
			tag: mark.optional().describe('Only those with this tag'),
			category: z
				.enum(['general', 'reminder', 'security'])
				.optional()
				.describe('Only this kind'),
			state: z
				.enum(['pending', 'seen', 'read'])
				.optional()
				.describe('Only those in this state'),
			all: z
				.literal(true)
				.optional()
				.describe(
					'true takes every notification. Needed when no tag, category or state is given',
				),
		})
		.refine(
			(v) => Boolean(v.tag ?? v.category ?? v.state ?? v.all),
			'Give a tag, category or state, or all: true for every notification',
		),
	'notifications.get': z.strictObject({
		id: mark.describe('Id of the notification, from notifications.list'),
	}),
	'notifications.update': z
		.strictObject({
			id: mark.describe('Id of the notification, from notifications.list'),
			state: z
				.enum(['seen', 'read'])
				.optional()
				.describe('Mark it as seen or read'),
			title: z
				.string()
				.optional()
				.describe('One line of plain text. An empty text clears it'),
			description: z.string().optional().describe('Plain text under the title'),
			icon: z
				.string()
				.regex(
					/^bx[a-z]* bx[a-z]*-[a-z0-9-]+$/,
					'Give an icon such as bx bx-calendar',
				)
				.optional()
				.describe('Icon of the Boxicons set'),
			progress: z
				.number()
				.min(-1)
				.max(1)
				.optional()
				.describe(
					'How far something is, from 0 to 1. A negative number shows a moving bar',
				),
			progressLabel: z
				.string()
				.optional()
				.describe('Text next to the progress'),
		})
		.refine(
			({ id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'notifications.delete': z.strictObject({
		id: mark.describe('Id of the notification, from notifications.list'),
	}),
	'notifications.getReminder': z.strictObject({
		id: mark.describe('Id of the notification, from notifications.list'),
	}),
	'notifications.snoozeReminder': z.strictObject({
		id: mark.describe('Id of the notification, from notifications.list'),
		raisedAt: raised.describe(
			'raisedAt of the notification, as notifications.getReminder gives it. It makes sure that this very reminder is answered',
		),
		duration: z
			.string()
			.regex(
				/^(?=\d)(\d{1,3}d)?(\d{1,4}h)?(\d{1,6}m)?$/,
				'Give a time such as 45m, 1h30m or 2d',
			)
			.optional()
			.describe(
				'How long, up to 366d. Left out, it is the time of the reminder itself, or 10 minutes',
			),
	}),
	'notifications.dismissReminder': z.strictObject({
		id: mark.describe('Id of the notification, from notifications.list'),
		raisedAt: raised.describe(
			'raisedAt of the notification, as notifications.getReminder gives it. It makes sure that this very reminder is answered',
		),
		start: z
			.string()
			.regex(
				/^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/,
				'Give a day such as 2027-06-30, or 2027-06-30 09:00',
			)
			.optional()
			.describe(
				'New day or time, in the time zone of the server. Only for a reminder with asksForReschedule true',
			),
	}),
	'reminders.list': z.strictObject({
		range: z
			.string()
			.min(1)
			.describe(
				'Days to look at: 2027-03-16, 2027-03, TODAY, TODAY+6 or two of these with an arrow between them, in the time of the server',
			),
		class: z
			.enum(['due', 'reminder'])
			.optional()
			.describe('due gives only due dates, reminder only the others'),
		includeDismissed: z
			.boolean()
			.optional()
			.describe('true also gives the ones that were dismissed'),
		includeAdvanceNotification: z
			.boolean()
			.optional()
			.describe(
				'true also finds a reminder on the day its notification comes, when that is earlier',
			),
		startsAfter: z
			.string()
			.min(1)
			.optional()
			.describe('Only what starts after this, such as NOW'),
		ancestorNoteId: entity.optional().describe('Only below this note'),
		ancestorDepth: depth
			.optional()
			.describe('How far below that note: eq1 is directly below it'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most reminders to give, 50 if left out'),
	}),
	'server.getInfo': z.strictObject({}),
	'backups.create': z.strictObject({
		backupName: z
			.string()
			.regex(/^[A-Za-z0-9_-]{1,60}$/, 'Use letters, digits, _ and -')
			.describe('What to remember it by. The time is added to it'),
	}),
	'server.getMetrics': z.strictObject({}),
};

export const triliumEndpointOutputSchemas = {
	'notes.create': z.looseObject({
		note: z.looseObject({
			noteId: text.nullish(),
			isProtected: flag.nullish(),
			title: text.nullish(),
			type: text.nullish(),
			mime: text.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			parentNoteIds: z.array(text).nullish(),
			childNoteIds: z.array(open).nullish(),
			parentBranchIds: z.array(text).nullish(),
			childBranchIds: z.array(open).nullish(),
			attributes: z
				.array(
					z.looseObject({
						attributeId: text.nullish(),
						noteId: text.nullish(),
						type: text.nullish(),
						name: text.nullish(),
						position: count.nullish(),
						isInheritable: flag.nullish(),
						hidden: flag.nullish(),
					}),
				)
				.nullish(),
		}),
		branch: z.looseObject({
			branchId: text.nullish(),
			noteId: text.nullish(),
			parentNoteId: text.nullish(),
			notePosition: count.nullish(),
			isExpanded: flag.nullish(),
			prefix: text.nullish(),
		}),
	}),
	'notes.createFile': z.looseObject({
		note: z.looseObject({
			noteId: text.nullish(),
			isProtected: flag.nullish(),
			title: text.nullish(),
			type: text.nullish(),
			mime: text.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
			parentNoteIds: z.array(text).nullish(),
			childNoteIds: z.array(open).nullish(),
			parentBranchIds: z.array(text).nullish(),
			childBranchIds: z.array(open).nullish(),
			attributes: z.array(open).nullish(),
		}),
		branch: z.looseObject({
			branchId: text.nullish(),
			noteId: text.nullish(),
			parentNoteId: text.nullish(),
			notePosition: count.nullish(),
			isExpanded: flag.nullish(),
		}),
	}),
	'notes.search': z.looseObject({
		more: flag,
		results: z.array(
			z.looseObject({
				noteId: text.nullish(),
				isProtected: flag.nullish(),
				title: text.nullish(),
				type: text.nullish(),
				mime: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				parentNoteIds: z.array(text).nullish(),
				childNoteIds: z.array(text).nullish(),
				parentBranchIds: z.array(text).nullish(),
				childBranchIds: z.array(text).nullish(),
				attributes: z
					.array(
						z.looseObject({
							attributeId: text.nullish(),
							noteId: text.nullish(),
							type: text.nullish(),
							name: text.nullish(),
							value: text.nullish(),
							position: count.nullish(),
							isInheritable: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'sharing.list': z.looseObject({
		total: count,
		results: z.array(
			z.looseObject({
				noteId: text.nullish(),
				isProtected: flag.nullish(),
				title: text.nullish(),
				type: text.nullish(),
				mime: text.nullish(),
				dateCreated: text.nullish(),
				dateModified: text.nullish(),
				parentNoteIds: z.array(text).nullish(),
				childNoteIds: z.array(text).nullish(),
				parentBranchIds: z.array(text).nullish(),
				childBranchIds: z.array(text).nullish(),
				attributes: z.array(open).nullish(),
				url: text.nullish(),
			}),
		),
	}),
	'notes.get': z.looseObject({
		noteId: text.nullish(),
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(text).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(text).nullish(),
		attributes: z
			.array(
				z.looseObject({
					attributeId: text.nullish(),
					noteId: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					position: count.nullish(),
					isInheritable: flag.nullish(),
					hidden: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'notes.update': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(open).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(open).nullish(),
		attributes: z.array(open).nullish(),
	}),
	'notes.delete': z.null(),
	'notes.getContent': z.looseObject({
		noteId: text.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		length: count.nullish(),
		from: count.nullish(),
		more: flag.nullish(),
		content: text,
	}),
	'notes.download': FileOutputSchema,
	'notes.setContent': z.null(),
	'notes.appendContent': z.null(),
	'notes.replaceFile': z.null(),
	'revisions.restore': z.null(),
	'notes.export': FileOutputSchema,
	'revisions.create': z.null(),
	'revisions.list': z.array(
		z.looseObject({
			revisionId: text.nullish(),
			noteId: text.nullish(),
			type: text.nullish(),
			mime: text.nullish(),
			isProtected: flag.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			source: text.nullish(),
			dateLastEdited: text.nullish(),
			dateCreated: text.nullish(),
			contentLength: count.nullish(),
		}),
	),
	'attachments.list': z.array(
		z.looseObject({
			attachmentId: text.nullish(),
			ownerId: text.nullish(),
			role: text.nullish(),
			mime: text.nullish(),
			title: text.nullish(),
			position: count.nullish(),
			dateModified: text.nullish(),
			contentLength: count.nullish(),
		}),
	),
	'notes.restore': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(open).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(open).nullish(),
		attributes: z.array(open).nullish(),
		isPublic: flag,
	}),
	'notes.listChanges': z.array(
		z.looseObject({
			noteId: text.nullish(),
			title: text.nullish(),
			date: text.nullish(),
			isDeleted: flag.nullish(),
			canBeRestored: flag.nullish(),
			titleThen: text.nullish(),
		}),
	),
	'revisions.get': z.looseObject({
		revisionId: text.nullish(),
		noteId: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		isProtected: flag.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		source: text.nullish(),
		dateLastEdited: text.nullish(),
		dateCreated: text.nullish(),
	}),
	'revisions.getContent': z.looseObject({
		noteId: text.nullish(),
		revisionId: text.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		length: count.nullish(),
		from: count.nullish(),
		more: flag.nullish(),
		content: text,
	}),
	'notes.move': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(open).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(open).nullish(),
		attributes: z.array(open).nullish(),
	}),
	'branches.create': z.looseObject({
		branchId: text,
		noteId: text.nullish(),
		parentNoteId: text.nullish(),
		notePosition: count.nullish(),
		isExpanded: flag.nullish(),
		prefix: text.nullish(),
	}),
	'sharing.publish': z.looseObject({
		branchId: text,
		noteId: text.nullish(),
		parentNoteId: text.nullish(),
		notePosition: count.nullish(),
		isExpanded: flag.nullish(),
		url: text,
	}),
	'branches.get': z.looseObject({
		branchId: text.nullish(),
		noteId: text.nullish(),
		parentNoteId: text.nullish(),
		prefix: text.nullish(),
		notePosition: count.nullish(),
		isExpanded: flag.nullish(),
	}),
	'branches.update': z.looseObject({
		branchId: text,
		noteId: text.nullish(),
		parentNoteId: text.nullish(),
		notePosition: count.nullish(),
		isExpanded: flag.nullish(),
		prefix: text.nullish(),
	}),
	'branches.delete': z.null(),
	'sharing.unpublish': z.looseObject({ noteId: text, isPublic: flag }),
	'attachments.create': z.looseObject({
		attachmentId: text,
		ownerId: text.nullish(),
		role: text.nullish(),
		mime: text.nullish(),
		title: text.nullish(),
		position: count.nullish(),
		dateModified: text.nullish(),
		html: text,
	}),
	'attachments.get': z.looseObject({
		attachmentId: text.nullish(),
		ownerId: text.nullish(),
		role: text.nullish(),
		mime: text.nullish(),
		title: text.nullish(),
		position: count.nullish(),
		dateModified: text.nullish(),
		contentLength: count.nullish(),
	}),
	'attachments.update': z.looseObject({
		attachmentId: text,
		ownerId: text.nullish(),
		role: text.nullish(),
		mime: text.nullish(),
		title: text.nullish(),
		position: count.nullish(),
		dateModified: text.nullish(),
		contentLength: count.nullish(),
	}),
	'attachments.delete': z.null(),
	'attachments.download': FileOutputSchema,
	'attachments.replaceFile': z.null(),
	'attributes.create': z.looseObject({
		attributeId: text,
		noteId: text.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		value: text.nullish(),
		position: count.nullish(),
		isInheritable: flag.nullish(),
	}),
	'attributes.get': z.looseObject({
		attributeId: text.nullish(),
		noteId: text.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		position: count.nullish(),
		isInheritable: flag.nullish(),
		value: text.nullish(),
		hidden: flag.nullish(),
	}),
	'attributes.update': z.looseObject({
		attributeId: text,
		noteId: text.nullish(),
		type: text.nullish(),
		name: text.nullish(),
		value: text.nullish(),
		position: count.nullish(),
		isInheritable: flag.nullish(),
	}),
	'attributes.delete': z.null(),
	'calendar.openInbox': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(text).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(text).nullish(),
		attributes: z
			.array(
				z.looseObject({
					attributeId: text.nullish(),
					noteId: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					position: count.nullish(),
					isInheritable: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'calendar.openDay': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(open).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(open).nullish(),
		attributes: z
			.array(
				z.looseObject({
					attributeId: text.nullish(),
					noteId: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					position: count.nullish(),
					isInheritable: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'calendar.openWeek': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(open).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(open).nullish(),
		attributes: z
			.array(
				z.looseObject({
					attributeId: text.nullish(),
					noteId: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					position: count.nullish(),
					isInheritable: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'calendar.openMonth': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(text).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(text).nullish(),
		attributes: z
			.array(
				z.looseObject({
					attributeId: text.nullish(),
					noteId: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					position: count.nullish(),
					isInheritable: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'calendar.openYear': z.looseObject({
		noteId: text,
		isProtected: flag.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		mime: text.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
		parentNoteIds: z.array(text).nullish(),
		childNoteIds: z.array(text).nullish(),
		parentBranchIds: z.array(text).nullish(),
		childBranchIds: z.array(text).nullish(),
		attributes: z
			.array(
				z.looseObject({
					attributeId: text.nullish(),
					noteId: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					position: count.nullish(),
					isInheritable: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'notifications.list': z.looseObject({
		notifications: z.array(
			z.looseObject({
				id: text.nullish(),
				raisedAt: text.nullish(),
				updatedAt: text.nullish(),
				state: text.nullish(),
				type: text.nullish(),
				category: text.nullish(),
				attentionLevel: text.nullish(),
				producer: text.nullish(),
				noteId: text.nullish(),
				tag: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				icon: text.nullish(),
				progress: count.nullish(),
				progressLabel: text.nullish(),
			}),
		),
	}),
	'notifications.create': z.looseObject({
		id: text,
		raisedAt: text.nullish(),
		updatedAt: text.nullish(),
		state: text.nullish(),
		type: text.nullish(),
		category: text.nullish(),
		attentionLevel: text.nullish(),
		producer: text.nullish(),
		tag: text.nullish(),
		noteId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		progress: count.nullish(),
		progressLabel: text.nullish(),
	}),
	'notifications.markMany': z.looseObject({ marked: count }),
	'notifications.deleteMany': z.looseObject({ dismissed: count, kept: count }),
	'notifications.get': z.looseObject({
		id: text,
		raisedAt: text.nullish(),
		updatedAt: text.nullish(),
		state: text.nullish(),
		type: text.nullish(),
		category: text.nullish(),
		attentionLevel: text.nullish(),
		producer: text.nullish(),
		tag: text.nullish(),
		noteId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		progress: count.nullish(),
		progressLabel: text.nullish(),
	}),
	'notifications.update': z.looseObject({
		id: text,
		raisedAt: text.nullish(),
		updatedAt: text.nullish(),
		state: text.nullish(),
		type: text.nullish(),
		category: text.nullish(),
		attentionLevel: text.nullish(),
		producer: text.nullish(),
		tag: text.nullish(),
		noteId: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		progress: count.nullish(),
		progressLabel: text.nullish(),
	}),
	'notifications.delete': z.null(),
	'notifications.getReminder': z.looseObject({
		id: text,
		raisedAt: text.nullish(),
		noteId: text.nullish(),
		occurrence: text.nullish(),
		isWaiting: flag.nullish(),
		isHeld: flag.nullish(),
		class: text.nullish(),
		snooze: text.nullish(),
		asksForReschedule: flag.nullish(),
		isEntryDate: flag.nullish(),
		start: text.nullish(),
		notifyBefore: text.nullish(),
		zone: text.nullish(),
	}),
	'notifications.snoozeReminder': z.looseObject({
		answer: text,
		occurrence: text.nullish(),
		until: text.nullish(),
	}),
	'notifications.dismissReminder': z.looseObject({
		answer: text,
		occurrence: text.nullish(),
		start: text.nullish(),
	}),
	'reminders.list': z.looseObject({
		results: z.array(
			z.looseObject({
				noteId: text.nullish(),
				definition: text.nullish(),
				notifyBefore: text.nullish(),
				startDate: text.nullish(),
				occurrence: z
					.looseObject({
						date: text.nullish(),
						notifyDate: text.nullish(),
						notifyTime: text.nullish(),
						isDismissed: flag.nullish(),
						time: text.nullish(),
					})
					.nullish(),
				class: text.nullish(),
				startTime: text.nullish(),
				description: text.nullish(),
				notifyBeforeStartMinutes: open.nullish(),
			}),
		),
	}),
	'server.getInfo': z.looseObject({
		appVersion: text.nullish(),
		dbVersion: count.nullish(),
		syncVersion: count.nullish(),
		buildDate: text.nullish(),
		buildRevision: text.nullish(),
		clipperProtocolVersion: text.nullish(),
		nodeVersion: text.nullish(),
	}),
	'backups.create': z.looseObject({ name: text }),
	'server.getMetrics': z.looseObject({
		version: z
			.looseObject({
				app: text.nullish(),
				db: count.nullish(),
				node: text.nullish(),
				sync: count.nullish(),
				buildDate: text.nullish(),
				buildRevision: text.nullish(),
			})
			.nullish(),
		database: z
			.looseObject({
				totalNotes: count.nullish(),
				deletedNotes: count.nullish(),
				activeNotes: count.nullish(),
				protectedNotes: count.nullish(),
				totalAttachments: count.nullish(),
				deletedAttachments: count.nullish(),
				activeAttachments: count.nullish(),
				totalRevisions: count.nullish(),
				totalBranches: count.nullish(),
				totalAttributes: count.nullish(),
				totalBlobs: count.nullish(),
				totalEtapiTokens: count.nullish(),
				totalRecentNotes: count.nullish(),
			})
			.nullish(),
		noteTypes: map.nullish(),
		attachmentTypes: map.nullish(),
		statistics: z
			.looseObject({
				oldestNote: text.nullish(),
				newestNote: text.nullish(),
				lastModified: text.nullish(),
				databaseSizeBytes: count.nullish(),
			})
			.nullish(),
		timestamp: text.nullish(),
	}),
};
