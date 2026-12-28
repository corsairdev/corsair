import { createHash } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import { unreadable } from './query';
import type { Loose } from './shapes';
import { bare, CREDENTIALS, change, list, part, record, tidy } from './shapes';
import type { Problem, Raw, Route, Target } from './transport';
import { fault, run, TriliumAPIError } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/(etapi|api|login|setup|share)(\/.*)?$/, '')
			.replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;

// What the code of a refusal means here. The sentence of the server can repeat a text of the note, so it stays out.
const SAYS: Record<string, string> = {
	NOTE_NOT_FOUND: 'there is no note with this id',
	NOTE_IS_PROTECTED:
		'the note is protected, and only Trilium itself opens or changes a protected note',
	ATTACHMENT_IS_PROTECTED:
		'the attachment belongs to a protected note, which only Trilium itself opens or changes',
	REVISION_IS_PROTECTED:
		'the revision belongs to a protected note, which only Trilium itself opens',
	NOTE_NOT_DELETED: 'the note is not deleted',
	CANNOT_UNDELETE: 'the note it was under is gone too. Restore that one first',
	WEEK_NOT_FOUND:
		'week notes are switched off. In Trilium, put the label enableWeekNote on the calendar note',
	PERMISSION_DENIED: 'the token does not allow this',
	ATTRIBUTE_RESERVED_NAME: 'Trilium keeps this label for itself',
	REMINDER_RANGE_INVALID:
		'the range cannot be read. Write 2027-03, 2027-03-16 or TODAY -> TODAY+6',
	REMINDER_NOT_FOUND: 'no reminder in the bell has this id',
	REMINDER_NOT_WAITING:
		'the reminder was answered already or it changed. Read it again',
	REMINDER_NO_RESCHEDULE:
		'this reminder takes no new date, or it changed a moment ago. Read it again',
	REMINDER_DATE_PASSED: 'the new date has passed',
	REMINDER_DATE_UNWRITABLE: 'the reminder cannot be moved to this date',
	NOTIFICATION_NOT_FOUND: 'there is no notification with this id',
	NOTIFICATION_NOT_OWNER: 'another program raised this notification',
	NOTIFICATION_RESERVED_NAME:
		'this is one of the notifications of Trilium itself, which programs cannot raise, change, mark or remove. Reminders are answered with snoozeReminder and dismissReminder',
	NOTIFICATION_CATEGORY_OFF:
		'the user switched this category of notifications off, so nothing was shown',
	NOTIFICATION_TOO_LARGE: 'the notification is too long',
	NOTIFICATION_READ_ONLY: 'the database of the server is read-only',
};

// The body of a failed reply can be anything.
function problem(status: number, body: Raw): Problem {
	const { code, message } = record(body);
	const said = typeof message === 'string' ? message : '';
	return {
		code,
		text:
			(typeof code === 'string' && Object.hasOwn(SAYS, code)
				? SAYS[code]
				: undefined) ??
			(status === 401
				? 'the credentials were refused. Check the ETAPI token'
				: said.startsWith('Invalid regular expression')
					? 'the search has a regular expression that cannot be read'
					: said.includes('would create cycle')
						? 'a note cannot go below itself'
						: undefined),
		fields: [
			/^(?:Validation failed on property|Property) '(\w+)'/.exec(said)?.[1],
		],
	};
}

const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
const strings = (value: Raw) => (Array.isArray(value) ? value.map(String) : []);
const MB = 1024 * 1024;
const LIMIT = 50;

/** Where notes are public, and a place that only marks a note. Neither keeps a note from being deleted. */
const SHARED = '_share';
const WEAK = new Set([SHARED, '_lbBookmarks']);
const FILES = new Set(['file', 'image']);
/** These keep their content as JSON. */
const JSON_TYPES = new Set([
	'canvas',
	'mindMap',
	'relationMap',
	'spreadsheet',
	'llmChat',
	'noteMap',
]);
/** These are parts of Trilium itself, or show a page or run a program. */
const RUN_TYPES = new Set([
	'render',
	'launcher',
	'webView',
	'plugin',
	'contentWidget',
	'doc',
]);

/** Whether Trilium could run a note of this kind, on the server or in the browser of its user. */
const runs = (type: Raw, mime: Raw) => {
	const kind = String(mime).toLowerCase();
	return (
		RUN_TYPES.has(String(type)) ||
		((type === 'code' || type === 'file') &&
			(/html|jsx/.test(kind) ||
				(/javascript|ecmascript/.test(kind) &&
					(type === 'file' || kind.includes('env=')))))
	);
};

/** Labels and relations that make Trilium run a script, load a page or fill in a program text. */
const RUNS = new Set(
	`run customRequestHandler customResourceProvider notificationChannel widget shareRaw titleTemplate template:titleTemplate webViewSrc iconPack docName docUrl scriptInLauncherContent
	runOnNoteCreation runOnNoteTitleChange runOnNoteChange runOnNoteContentChange runOnNoteDeletion runOnBranchCreation runOnBranchChange runOnBranchDeletion runOnChildNoteCreation runOnAttributeCreation runOnAttributeChange renderNote searchScript script configWidget shareJs shareHtml shareTemplate`
		.toLowerCase()
		.split(/\s+/),
);
/** Through these a note takes over the labels and the content of another one. */
const LENDS = new Set(['template', 'inherit']);

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const base = server(baseUrl);
	const target: Target = {
		base: `${base}/etapi`,
		headers: { Authorization: key },
		secrets: [key],
	};
	const tools = new Tools(id, base, (route, sent) =>
		run(id, route, target, sent, problem),
	);
	const names = routes[id].riskLevel === 'read' ? [] : await about(args, tools);
	const turn = (name: string) => JSON.stringify([base, name]);
	// No note is put into a place while that place, or one above it, is being shared.
	if (id === 'sharing.publish') names.push('places');
	return inTurn(
		names.map(turn),
		async () => tidy(await perform(id, args, tools)),
		PLACING.has(id) ? [turn('places')] : [],
	);
}

/** These make sure that a place is private, and then put a note there. */
const PLACING = new Set<Id>([
	'notes.create',
	'notes.createFile',
	'notes.move',
	'branches.create',
]);

/** Calls of one operation, and the checks that several of them need. */
class Tools {
	/** Whether something was changed already. From then on, a refusal must not look as if nothing was. */
	private changed = false;
	constructor(
		readonly id: Id,
		readonly base: string,
		private readonly send: (route: Route, sent: Loose) => Promise<Raw>,
	) {}

	/** Refuses, or says what is in the way when a part of the change was made already. */
	stop(why: string): never {
		if (this.changed)
			this.unsure(
				`something was changed already, but ${why}. Check the outcome before retrying`,
			);
		const { method, riskLevel } = routes[this.id];
		throw fault(
			this.id,
			method,
			400,
			`${why}.${riskLevel === 'read' ? '' : ' Nothing was changed.'}`,
		);
	}

	/** The change went out, and it did not end as it should, or nobody knows how it ended. */
	unsure(why: string): never {
		throw new TriliumAPIError(this.id, `${why}.`);
	}

	private async guarded(route: Route, sent: Loose) {
		try {
			const reply = await this.send(route, sent);
			if (route.riskLevel !== 'read') this.changed = true;
			return reply;
		} catch (error) {
			if (this.changed && error instanceof ApiError)
				this.unsure(
					`something was changed already, and then the rest failed: ${String(record(error.body).message).replace(/\.$/, '')}. Check the outcome before retrying`,
				);
			throw error;
		}
	}

	/** Sends the operation itself. The reply is checked by the output schema after `send`. */
	call = (sent: Loose, route: Partial<Route> = {}) =>
		this.guarded({ ...routes[this.id], ...route }, sent);

	/** Sends another operation, to look something up. */
	read = (from: Id, sent: Loose, route: Partial<Route> = {}) =>
		this.guarded({ ...routes[from], riskLevel: 'read', ...route }, sent);

	/** Reads a record that a change depends on, and makes sure that it is the right one. */
	async record(from: Id, key: string, id: Raw) {
		const found = record(await this.read(from, { [key]: id }));
		if (found[key] !== id) this.stop('the current values could not be read');
		return found;
	}

	/** Reads a note that is about to be changed. The ids of what belongs to Trilium itself start with a line. */
	async note(noteId: Raw) {
		this.own(noteId);
		const note = await this.record('notes.get', 'noteId', noteId);
		if (typeof note.type !== 'string' || !Array.isArray(note.parentNoteIds))
			this.stop('the note could not be read');
		if (note.isProtected) this.stop(SAYS.NOTE_IS_PROTECTED!);
		return note;
	}

	own(id: Raw) {
		if (String(id).startsWith('_'))
			this.stop('this is a part of Trilium itself, not a note of its user');
	}

	/** Sends a change that has no answer, or for which nothing or an empty object means that it is done. */
	async done(sent: Loose, route: Partial<Route> = {}) {
		const reply = await this.call(sent, { empty: true, ...route });
		if (
			reply !== null &&
			!(typeof reply === 'object' && !Object.keys(reply).length)
		)
			this.unsure(
				'this was accepted, but its reply could not be read. Check the outcome before retrying',
			);
	}

	/** Deletes, and reads again: the server answers the same whether it deleted something or not. */
	async gone(from: Id, sent: Loose, route: Partial<Route> = {}) {
		await this.done(sent, route);
		try {
			await this.send({ ...routes[from], riskLevel: 'read' }, sent);
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) return null;
			return this.unsure(
				'this was accepted, but it could not be read whether it is gone. Check the outcome before retrying',
			);
		}
		return this.unsure(
			'this was accepted, but it is still there. Check the outcome before retrying',
		);
	}

	/** Whether everyone with the address can read the note, because it or a note above it is shared. */
	async isPublic(noteId: Raw) {
		if (noteId === SHARED) return true;
		const { results } = record(
			await this.read('notes.search', {
				search: `note.noteId = "${noteId}"`,
				ancestorNoteId: SHARED,
				includeArchivedNotes: true,
				fastSearch: true,
			}),
		);
		if (!Array.isArray(results))
			return this.stop('it could not be read whether the note is shared');
		return results.some((one) => record(one).noteId === noteId);
	}

	/** A place where a note can go without becoming public or losing its protection. */
	async place(noteId: Raw) {
		if (noteId === SHARED)
			this.stop('this place is public. Use sharing.publish to share a note');
		this.own(noteId);
		const parent = await this.record('notes.get', 'noteId', noteId);
		if (parent.isProtected)
			this.stop(
				'the note above is protected, and the one placed there would not be',
			);
		if (await this.isPublic(noteId))
			this.stop(
				'the note above is shared, so the one placed there would be public at once. Put it somewhere else, and use sharing.publish to share it',
			);
	}

	/** Keeps the present content, so that it can be brought back. */
	revision(noteId: Raw, description: string) {
		return this.done(
			{ noteId, description },
			{ method: 'POST', path: routes['revisions.create'].path, body: 'json' },
		);
	}

	/** Puts the content of a note or an attachment. The server takes text and bytes the same way. */
	put(
		sent: Loose,
		bytes: Uint8Array,
		path: string = routes['notes.setContent'].path,
	) {
		return this.done(
			{ ...sent, body: bytes },
			{ method: 'PUT', path, body: 'raw', whole: true },
		);
	}

	// The input schema for this field is FileInputSchema.
	async file(value: Raw) {
		try {
			return await resolveFileInput(value as FileInput, {
				maxBytes: 25 * MB,
				httpsOnly: true,
			});
		} catch (error) {
			return this.stop(
				error instanceof Error
					? error.message.replace(/\.$/, '')
					: 'the file could not be read',
			);
		}
	}
}

/** The records a change is about. Changes of the same one wait for each other, and no others do. */
async function about(args: Loose, tools: Tools) {
	const { noteId, branchId, revisionId, attributeId, attachmentId, ownerId } =
		args;
	if (noteId !== undefined && !tools.id.startsWith('notifications.'))
		return [`note ${noteId}`];
	if (branchId !== undefined)
		return [
			`note ${(await tools.record('branches.get', 'branchId', branchId)).noteId}`,
		];
	if (revisionId !== undefined)
		return [
			`note ${(await tools.record('revisions.get', 'revisionId', revisionId)).noteId}`,
		];
	if (ownerId !== undefined) return [`note ${ownerId}`];
	return [attributeId ?? attachmentId]
		.filter((one) => one !== undefined)
		.map((one) => `part ${one}`);
}

/** One moment as the server keeps it: where it happened, and in UTC. */
function stamps(moment: Raw): Loose {
	if (moment === undefined) return {};
	const text = String(moment);
	const at = Date.parse(text);
	const [, sign = '+', hours = '00', minutes = '00'] =
		/([+-])(\d\d):(\d\d)$/.exec(text) ?? [];
	const away =
		(Number(hours) * 60 + Number(minutes)) * (sign === '-' ? -1 : 1) * 60_000;
	const plain = (ms: number) =>
		new Date(ms).toISOString().replace('T', ' ').slice(0, 23);
	return {
		dateCreated: `${plain(at + away)}${sign}${hours}${minutes}`,
		utcDateCreated: `${plain(at)}Z`,
	};
}

/** Refuses text that would break the note it goes into. */
function fitting(type: Raw, content: Raw, tools: Tools) {
	if (!JSON_TYPES.has(String(type)) || content === '') return;
	let read: Raw;
	try {
		read = JSON.parse(String(content));
	} catch {}
	if (!read || typeof read !== 'object')
		tools.stop(
			`a note of the type ${type} keeps its content as JSON, and this is not JSON`,
		);
}

const SCRIPT =
	'Trilium can run this kind of note as a script or a page. Do that in Trilium itself';

/** Reads a note whose text is about to be changed. */
async function writable(noteId: Raw, tools: Tools) {
	const note = await tools.note(noteId);
	if (FILES.has(String(note.type)))
		tools.stop('this note is a file. Use notes.replaceFile');
	if (runs(note.type, note.mime)) tools.stop(SCRIPT);
	return note;
}

const TEXT = { reply: 'text', accept: '*/*' } as const;

/** Reads a part of a text, and says what it belongs to. */
async function text(about: Loose, sent: Loose, args: Loose, tools: Tools) {
	if (FILES.has(String(about.type)))
		tools.stop(
			tools.id === 'notes.getContent'
				? 'this note is a file. Use notes.download'
				: 'this version is a file. Bring it back with revisions.restore to open it',
		);
	const content = String(await tools.call(sent, TEXT));
	const { noteId, revisionId, title, type, mime } = about;
	return {
		...given({ noteId, revisionId, title, type, mime }),
		...part(content, args.from, args.maxLength),
	};
}

async function perform(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { call, read } = tools;
	const { noteId, parentNoteId } = args;
	switch (id) {
		case 'server.getMetrics':
			return call({ format: 'json' }, { query: ['format'] });
		case 'backups.create': {
			const backupName = `${args.backupName}-${new Date(Date.now()).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-')}`;
			await tools.done({ backupName });
			return { name: `backup-${backupName}` };
		}
		case 'notes.search':
			return search(args, tools);
		case 'notes.getContent':
			return text(
				await tools.record('notes.get', 'noteId', noteId),
				{ noteId },
				args,
				tools,
			);
		case 'revisions.getContent': {
			const { revisionId } = args;
			return text(
				await tools.record('revisions.get', 'revisionId', revisionId),
				{ revisionId },
				args,
				tools,
			);
		}
		case 'notes.listChanges': {
			const { limit, ...rest } = args;
			const found = await call(rest);
			return Array.isArray(found)
				? found
						.slice(0, Number(limit ?? LIMIT))
						.map((row) => change(record(row)))
				: found;
		}
		case 'notes.create': {
			const { createdAt, content = '', ...note } = given(args);
			if (runs(note.type, note.mime)) tools.stop(SCRIPT);
			if (note.mime !== undefined && note.type !== 'code')
				tools.stop('mime is only for code notes');
			fitting(note.type, content, tools);
			await tools.place(parentNoteId);
			return call({ ...note, content, ...stamps(createdAt) });
		}
		case 'notes.createFile':
			return createFile(args, tools);
		case 'notes.update': {
			const { createdAt, ...changes } = given(args);
			const note = await tools.note(noteId);
			if (changes.mime !== undefined) {
				if (note.type !== 'code') tools.stop('mime is only for code notes');
				if (runs(note.type, note.mime) || runs(note.type, changes.mime))
					tools.stop(SCRIPT);
			}
			return call({ ...changes, ...stamps(createdAt) });
		}
		case 'notes.setContent': {
			const note = await writable(noteId, tools);
			fitting(note.type, args.content, tools);
			await tools.revision(noteId, 'Before a change through Corsair');
			await tools.put({ noteId }, Buffer.from(String(args.content)));
			return null;
		}
		case 'notes.appendContent': {
			const note = await writable(noteId, tools);
			if (JSON_TYPES.has(String(note.type)))
				tools.stop(
					`nothing can be added to a note of the type ${note.type}. Use notes.setContent`,
				);
			const old = String(await read('notes.getContent', { noteId }, TEXT));
			const parts =
				args.position === 'start'
					? [String(args.content), old]
					: [old, String(args.content)];
			const line =
				note.type !== 'text' &&
				parts.every(Boolean) &&
				!parts[0]!.endsWith('\n');
			await tools.put({ noteId }, Buffer.from(parts.join(line ? '\n' : '')));
			return null;
		}
		case 'notes.replaceFile':
			return replaceFile(args, tools);
		case 'notes.move':
			return move(args, tools);
		case 'notes.delete':
			if (noteId === 'root') tools.stop('this is the top of the whole tree');
			tools.own(noteId);
			await tools.record('notes.get', 'noteId', noteId);
			return tools.gone('notes.get', { noteId });
		case 'notes.restore': {
			const { success } = record(await call({ noteId }));
			if (success !== true)
				tools.unsure(
					'the answer does not say that the note is back. Check the outcome before retrying',
				);
			return read('notes.get', { noteId });
		}
		case 'revisions.create':
			await tools.note(noteId);
			await tools.done({ description: '', ...given(args) });
			return null;
		case 'revisions.restore':
			return restore(args, tools);
		case 'branches.create': {
			const note = await tools.note(noteId);
			if (strings(note.parentNoteIds).includes(String(parentNoteId)))
				tools.stop(
					'the note is in this place already. Use branches.update to change its prefix or position',
				);
			await tools.place(parentNoteId);
			return placed(await call(args), args, tools);
		}
		case 'branches.update': {
			const { branchId } = args;
			tools.own(branchId);
			const old = await tools.record('branches.get', 'branchId', branchId);
			const reply = await call(args);
			// Open windows only see the new order after this.
			if (args.notePosition !== undefined)
				await tools.done(
					{ parentNoteId: old.parentNoteId },
					{
						method: 'POST',
						path: '/refresh-note-ordering/{parentNoteId}',
						body: undefined,
					},
				);
			return reply;
		}
		case 'branches.delete': {
			const { branchId } = args;
			tools.own(branchId);
			const branch = await tools.record('branches.get', 'branchId', branchId);
			const note = await tools.note(branch.noteId);
			if (
				!strings(note.parentNoteIds).some(
					(one) => one !== branch.parentNoteId && !WEAK.has(one),
				)
			)
				tools.stop(
					'this is the last place of the note, and Trilium would delete it. Use notes.delete to do that, or notes.move to put it elsewhere',
				);
			return tools.gone('branches.get', { branchId });
		}
		case 'sharing.list': {
			const { limit = LIMIT } = args;
			const { results } = record(
				await call(
					{
						search: `note.parents.noteId = "${SHARED}"`,
						includeArchivedNotes: true,
					},
					{ query: ['search', 'includeArchivedNotes'] },
				),
			);
			if (!Array.isArray(results)) return { results };
			return {
				total: results.length,
				results: results.slice(0, Number(limit)).map((one) => ({
					...record(one),
					url: address(record(one).noteId, tools),
				})),
			};
		}
		case 'sharing.publish': {
			const { parentNoteId: under = SHARED } = args;
			const note = await tools.note(noteId);
			if (noteId === 'root')
				tools.stop(
					'this would make everything public. Share the notes that are meant to be read',
				);
			if (under !== SHARED) {
				tools.own(under);
				if (!(await tools.isPublic(under)))
					tools.stop(
						'the note given as the place is not shared. Leave parentNoteId out to share the note by itself',
					);
			}
			if (strings(note.parentNoteIds).includes(String(under)))
				tools.stop('the note is in this public place already');
			const sent = { noteId, parentNoteId: under };
			const reply = record(placed(await call(sent), sent, tools));
			return { ...reply, url: address(noteId, tools) };
		}
		case 'sharing.unpublish': {
			const note = await tools.note(noteId);
			const places = strings(note.parentNoteIds);
			if (!places.includes(SHARED))
				tools.stop(
					(await tools.isPublic(noteId))
						? 'the note is public because one above it is shared. Take it out of that place with branches.delete or notes.move, or unpublish the one above'
						: 'the note is not shared',
				);
			if (!places.some((one) => !WEAK.has(one)))
				tools.stop(
					'the note is nowhere else in the tree, and Trilium would delete it. Give it another place with branches.create first',
				);
			await tools.gone('branches.get', {
				branchId: branchOf(note, SHARED, tools),
			});
			return { noteId, isPublic: await tools.isPublic(noteId) };
		}
		case 'attributes.create':
			return label(args, tools);
		case 'attributes.update': {
			const old = await tools.record(
				'attributes.get',
				'attributeId',
				args.attributeId,
			);
			tools.own(old.noteId);
			allowed(old, tools);
			if (args.value !== undefined) {
				if (old.type !== 'label')
					tools.stop(
						'a relation cannot be pointed to another note. Delete it and add a new one',
					);
				dated(old.name, args.value, tools);
			}
			return call(args);
		}
		case 'attributes.delete': {
			const old = await tools.record(
				'attributes.get',
				'attributeId',
				args.attributeId,
			);
			tools.own(old.noteId);
			if (bare(old.name) === CREDENTIALS) tools.stop(PASSWORD);
			return tools.gone('attributes.get', args);
		}
		case 'attachments.create':
			return attach(args, tools);
		case 'attachments.replaceFile': {
			const { attachmentId, file } = args;
			const old = await tools.record(
				'attachments.get',
				'attachmentId',
				attachmentId,
			);
			tools.own(old.ownerId);
			const { bytes } = await tools.file(file);
			await tools.put({ attachmentId }, bytes, routes[id].path);
			return null;
		}
		case 'attachments.update':
		case 'attachments.delete': {
			const old = await tools.record(
				'attachments.get',
				'attachmentId',
				args.attachmentId,
			);
			tools.own(old.ownerId);
			return id === 'attachments.update'
				? call(args)
				: tools.gone('attachments.get', args);
		}
		case 'notifications.list': {
			const { limit, ...filter } = args;
			const reply = record(await call(filter));
			return {
				...reply,
				...(Array.isArray(reply.notifications) && {
					notifications: reply.notifications.slice(0, Number(limit ?? LIMIT)),
				}),
			};
		}
		case 'notifications.markMany': {
			const { markAs, ...filter } = args;
			// The name of the mark is also the name of a filter, so the body goes by itself.
			return call({ ...filter, body: { state: markAs } }, { whole: true });
		}
		case 'notifications.snoozeReminder':
		case 'notifications.dismissReminder':
			return call({
				...args,
				raisedAt: String(args.raisedAt).replace('T', ' '),
			});
		case 'notifications.delete':
			await tools.record('notifications.get', 'id', args.id);
			return tools.gone('notifications.get', args);
	}
	return call(args);
}

const address = (noteId: Raw, { base }: Tools) => `${base}/share/${noteId}`;
const PASSWORD =
	'this label holds the password of a shared note. Change it in Trilium itself';

async function search(args: Loose, tools: Tools) {
	const { search, ancestorNoteId } = args;
	const limit = Number(args.limit ?? LIMIT);
	const why = unreadable(String(search));
	if (why)
		tools.stop(`${why}. Trilium would not say so and find the wrong notes`);
	// One more than asked for shows whether there are more.
	const { results } = record(await tools.call({ ...args, limit: limit + 1 }));
	if (!Array.isArray(results)) return { results };
	// The server finds nothing below a note that does not exist, and does not say why.
	if (!results.length && ancestorNoteId !== undefined)
		await tools.read('notes.get', { noteId: ancestorNoteId });
	return { more: results.length > limit, results: results.slice(0, limit) };
}

/** The answer has to be about the place that was asked for. */
function placed(reply: Raw, sent: Loose, tools: Tools) {
	const { noteId, parentNoteId } = record(reply);
	if (noteId !== sent.noteId || parentNoteId !== sent.parentNoteId)
		tools.unsure(
			'this was accepted, but its reply does not show the note in its new place. Check the outcome before retrying',
		);
	return reply;
}

function branchOf(note: Loose, parentNoteId: string, tools: Tools) {
	const at = strings(note.parentNoteIds).indexOf(parentNoteId);
	return (
		strings(note.parentBranchIds)[at] ??
		tools.stop('the place of the note could not be read')
	);
}

async function move(args: Loose, tools: Tools) {
	const { noteId, parentNoteId, notePosition } = args;
	const { read } = tools;
	const note = await tools.note(noteId);
	const places = strings(note.parentNoteIds);
	const kept = places.filter((one) => !WEAK.has(one));
	const from =
		args.fromParentNoteId ?? (kept.length === 1 ? kept[0] : undefined);
	if (from === undefined)
		return tools.stop(
			`the note is in several places. Say which one it leaves with fromParentNoteId: ${kept.join(', ')}`,
		);
	if (WEAK.has(String(from)))
		tools.stop(
			'the note is shared or bookmarked there. Use sharing.unpublish to stop sharing it',
		);
	if (!places.includes(String(from)))
		tools.stop('the note is not under the one in fromParentNoteId');
	if (from === parentNoteId)
		tools.stop(
			'the note is in this place already. Use branches.update to change its position',
		);
	await tools.place(parentNoteId);
	const branchId = branchOf(note, String(from), tools);
	if (!places.includes(String(parentNoteId))) {
		const { prefix } = await tools.record('branches.get', 'branchId', branchId);
		const sent = {
			noteId,
			parentNoteId,
			...(typeof prefix === 'string' && prefix && { prefix }),
			...given({ notePosition }),
		};
		placed(await tools.call(sent), sent, tools);
	}
	// It has its new place by now, so this does not delete the note.
	try {
		await tools.done(
			{ branchId },
			{
				method: 'DELETE',
				path: routes['branches.delete'].path,
				body: undefined,
			},
		);
	} catch {
		tools.unsure(
			'the note has its new place, but it could not be taken out of the old one. It may be in both now. Check with notes.get before retrying',
		);
	}
	const now = record(await read('notes.get', { noteId }));
	const parents = strings(now.parentNoteIds);
	if (!parents.includes(String(parentNoteId)) || parents.includes(String(from)))
		tools.unsure(
			'this was accepted, but the note is not where it should be. Check with notes.get before retrying',
		);
	return now;
}

async function createFile(args: Loose, tools: Tools) {
	const { parentNoteId, title } = args;
	const { bytes, contentType, file } = await tools.file(args.file);
	const mime = contentType.split(';')[0]!.trim();
	const type = mime.startsWith('image/') ? 'image' : 'file';
	if (runs(type, mime) || /\.(m?js|jsx|html?)$/i.test(file.name))
		tools.stop(
			`${SCRIPT}, or attach the file to a note with attachments.create`,
		);
	await tools.place(parentNoteId);
	const made = record(
		await tools.call(
			{
				parentNoteId,
				title: title ?? file.name,
				type,
				mime,
				content: '',
				...given({ notePosition: args.notePosition }),
			},
			{ body: 'json' },
		),
	);
	const { noteId } = record(made.note);
	if (typeof noteId !== 'string') return made;
	try {
		await tools.put({ noteId }, bytes);
	} catch {
		tools.unsure(
			`the note ${noteId} was made, but the file may not be in it. Send it again with notes.replaceFile`,
		);
	}
	return made;
}

async function replaceFile(args: Loose, tools: Tools) {
	const { noteId } = args;
	const note = await tools.note(noteId);
	if (!FILES.has(String(note.type)))
		tools.stop('this note is not a file. Use notes.setContent');
	const { bytes, contentType, file } = await tools.file(args.file);
	const mime = contentType.split(';')[0]!.trim();
	if (runs(note.type, mime) || /\.(m?js|jsx|html?)$/i.test(file.name))
		tools.stop(SCRIPT);
	if (mime.startsWith('image/') !== (note.type === 'image'))
		tools.stop(
			note.type === 'image'
				? 'this note is a picture, and the file is not one'
				: 'this note is a file, and a picture needs a picture note',
		);
	await tools.revision(noteId, 'Before a change through Corsair');
	await tools.put({ noteId }, bytes);
	return kind(note, mime, tools);
}

/** Says what kind of file is in a note now. */
async function kind({ noteId, mime: old }: Loose, mime: Raw, tools: Tools) {
	if (mime === old) return null;
	const { mime: now } = record(
		await tools.call(
			{ noteId, mime },
			{
				method: 'PATCH',
				path: routes['notes.update'].path,
				body: 'json',
				whole: false,
			},
		),
	);
	return now === mime
		? null
		: tools.unsure(
				`the file is in the note, but its kind (${mime}) could not be set. Check it in Trilium`,
			);
}

async function restore(args: Loose, tools: Tools) {
	const { revisionId } = args;
	const old = await tools.record('revisions.get', 'revisionId', revisionId);
	const { noteId } = old;
	const note = await tools.note(noteId);
	// A file can have been replaced by one of another kind, such as a PDF by a text.
	if (
		old.type !== note.type ||
		(old.mime !== note.mime && !FILES.has(String(note.type)))
	)
		tools.stop('the note was of another kind then');
	if (runs(note.type, note.mime) || runs(old.type, old.mime))
		tools.stop(SCRIPT);
	const bytes = await tools.read(
		'revisions.getContent',
		{ revisionId },
		{ reply: 'bytes', accept: '*/*' },
	);
	if (!(bytes instanceof Uint8Array))
		return tools.stop('the old version could not be read');
	await tools.revision(
		noteId,
		'Before an older version was put back through Corsair',
	);
	await tools.put({ noteId }, bytes);
	return kind(note, old.mime, tools);
}

/** Refuses what would make Trilium run something, or change who can read a shared note. */
function allowed(attribute: Loose, tools: Tools) {
	const name = bare(attribute.name);
	if (name === CREDENTIALS) tools.stop(PASSWORD);
	if (RUNS.has(name))
		tools.stop(
			`${attribute.name} makes Trilium run a script or load a page. Set it in Trilium itself`,
		);
}

/** The server takes any text for a date, and then never reminds anyone. */
function dated(name: Raw, value: Raw, tools: Tools) {
	if (
		/^(reminder|due)$/.test(bare(name)) &&
		!/^\s*\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])(?!\d)/.test(String(value))
	)
		tools.stop(
			`the value of ${name} starts with a day, such as 2027-03-16 14:30 notifyBeforeStart=30m | Dentist`,
		);
}

async function label(args: Loose, tools: Tools) {
	const { noteId, type, name, value = '' } = args;
	allowed(args, tools);
	if (type === 'label') dated(name, value, tools);
	else if (!value) tools.stop('a relation needs the id of a note in value');
	const note = await tools.note(noteId);
	const same = list(note.attributes).find(
		(one) =>
			one.noteId === noteId &&
			one.type === type &&
			one.name === name &&
			one.value === value,
	);
	if (same) return same;
	if (type === 'relation') {
		const other = await tools.record('notes.get', 'noteId', value);
		if (
			LENDS.has(bare(name)) &&
			(list(other.attributes).some((one) => RUNS.has(bare(one.name))) ||
				runs(other.type, other.mime))
		)
			tools.stop(
				`the note would take over a script from ${value}. Set this relation in Trilium itself`,
			);
	}
	// The same label gets the same id, so a repeated request does not add it twice.
	const attributeId = createHash('sha256')
		.update(JSON.stringify([noteId, type, name, value]))
		.digest('hex')
		.slice(0, 16);
	return tools.call({ ...given(args), value, attributeId });
}

async function attach(args: Loose, tools: Tools) {
	const { noteId, title } = args;
	await tools.note(noteId);
	const { bytes, contentType, file } = await tools.file(args.file);
	const mime = contentType.split(';')[0]!.trim();
	const role = mime.startsWith('image/') ? 'image' : 'file';
	const made = record(
		await tools.call(
			{
				ownerId: noteId,
				role,
				mime,
				title: title ?? file.name,
				...given({ position: args.position }),
			},
			{ body: 'json' },
		),
	);
	const { attachmentId } = made;
	if (typeof attachmentId !== 'string') return made;
	try {
		await tools.put(
			{ attachmentId },
			bytes,
			routes['attachments.replaceFile'].path,
		);
	} catch {
		tools.unsure(
			`the attachment ${attachmentId} was made, but the file may not be in it. Send it again with attachments.replaceFile`,
		);
	}
	const plain = String(made.title).replace(
		/[&<>"]/g,
		(sign) => `&#${sign.charCodeAt(0)};`,
	);
	return {
		...made,
		html:
			role === 'image'
				? `<img src="api/attachments/${attachmentId}/image/${encodeURIComponent(String(made.title))}">`
				: `<a class="reference-link" href="#root/${noteId}?viewMode=attachments&amp;attachmentId=${attachmentId}">${plain}</a>`,
	};
}
