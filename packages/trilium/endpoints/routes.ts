import type { Route } from '../transport';

// https://docs.triliumnotes.org/user-guide/advanced-usage/etapi
export const routes = {
	'notes.create': {
		method: 'POST',
		path: '/create-note',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a note under another one. The text of a text note is HTML. Notes that Trilium runs as scripts are refused, and so is a place that is public or protected.',
	},
	'notes.createFile': {
		method: 'POST',
		path: '/create-note',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Upload a file or picture as a note of its own. To add one to an existing note, use attachments.create. Script and web page files are refused, because Trilium can run such notes.',
	},
	'notes.search': {
		method: 'GET',
		path: '/notes',
		query: [
			'search',
			'ancestorNoteId',
			'ancestorDepth',
			'fastSearch',
			'includeArchivedNotes',
			'orderBy',
			'orderDirection',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Find notes by words or by Trilium\'s search language, such as note.title *=* "budget", #project=garden or ~author.title="Tolkien". Give words first and conditions after them. A search Trilium could not fully read is refused here, because Trilium would leave that part out and find too much. Protected notes and notes hidden from AI are not found. Plain words also match the values of labels.',
	},
	'sharing.list': {
		method: 'GET',
		path: '/notes',
		query: ['limit'],
		riskLevel: 'read',
		description:
			'List the notes that are shared directly. Everything below them is public too.',
	},
	'notes.get': {
		method: 'GET',
		path: '/notes/{noteId}',
		riskLevel: 'read',
		description:
			'Read one note: title, type, labels and relations, and where it is in the tree. Its text comes from notes.getContent.',
	},
	'notes.update': {
		method: 'PATCH',
		path: '/notes/{noteId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the title of a note, the language of a code note, or the day it counts as made. On a shared note the new title is public at once.',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/notes/{noteId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete a note everywhere it appears, with everything below it that is nowhere else. notes.restore brings it back until Trilium erases it, after seven days unless that was changed. It is refused when a note below it is hidden from AI.',
	},
	'notes.getContent': {
		method: 'GET',
		path: '/notes/{noteId}/content',
		query: ['from', 'maxLength'],
		riskLevel: 'read',
		description:
			'Read the text of a note: HTML for a text note, the source for a code note, JSON for a canvas or a mind map. A long one comes in parts.',
	},
	'notes.download': {
		method: 'GET',
		path: '/notes/{noteId}/content',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a file or picture that is a note of its own.',
	},
	'notes.setContent': {
		method: 'PUT',
		path: '/notes/{noteId}/content',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Replace the whole text of a note. The old text is saved as a revision first; when Trilium is set to keep none, this is refused. revisions.restore brings back one of up to 25 MB, but no drawing, and no text that links to a file the note no longer has. On a shared note the new text is public at once.',
	},
	'notes.appendContent': {
		method: 'PUT',
		path: '/notes/{noteId}/content',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Add text at the end or the start of a text, code or Mermaid note. The text that is there stays as it is, so no revision is saved. On a shared note it is public at once.',
	},
	'notes.replaceFile': {
		method: 'PUT',
		path: '/notes/{noteId}/content',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'write',
		description:
			'Put another file in the place of the one in a file or picture note. The old file is saved as a revision first. One over 25 MB can only be brought back in Trilium itself.',
	},
	'revisions.restore': {
		method: 'PUT',
		path: '/notes/{noteId}/content',
		empty: true,
		riskLevel: 'write',
		description:
			'Put the content of an older version back into its note. The present content is saved as a revision first. The title stays as it is now. A drawing, and a version that links to a file the note no longer has, can only be brought back in Trilium itself.',
	},
	'notes.export': {
		method: 'GET',
		path: '/notes/{noteId}/export',
		query: ['format'],
		reply: 'file',
		accept: 'application/zip',
		riskLevel: 'read',
		description:
			'Download a note and everything below it as a ZIP file. Protected notes are left out. It is refused when a note in it is hidden from AI or holds the password of a shared note. At most 25 MB.',
	},
	'revisions.create': {
		method: 'POST',
		path: '/notes/{noteId}/revision',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Save the note as it is now as a revision, to be able to come back to it.',
	},
	'revisions.list': {
		method: 'GET',
		path: '/notes/{noteId}/revisions',
		riskLevel: 'read',
		description: 'List the saved older versions of a note, newest first.',
	},
	'attachments.list': {
		method: 'GET',
		path: '/notes/{noteId}/attachments',
		riskLevel: 'read',
		description: 'List the files and pictures attached to a note.',
	},
	'notes.restore': {
		method: 'POST',
		path: '/notes/{noteId}/undelete',
		riskLevel: 'destructive',
		description:
			'Bring back a deleted note with everything that was deleted with it, to where it was. A note that was shared is PUBLIC AGAIN, and the answer says so.',
	},
	'notes.listChanges': {
		method: 'GET',
		path: '/notes/history',
		query: ['ancestorNoteId', 'limit'],
		riskLevel: 'read',
		description:
			'List the newest changes: notes that were made, edited or deleted, with the ones notes.restore can bring back. The server keeps to the last 500. A note that was hidden from AI shows here once it is deleted.',
	},
	'revisions.get': {
		method: 'GET',
		path: '/revisions/{revisionId}',
		riskLevel: 'read',
		description: 'Read when an older version was saved, and of which note.',
	},
	'revisions.getContent': {
		method: 'GET',
		path: '/revisions/{revisionId}/content',
		query: ['from', 'maxLength'],
		riskLevel: 'read',
		description:
			'Read the text of an older version of a note. A long one comes in parts.',
	},
	'notes.move': {
		method: 'POST',
		path: '/branches',
		body: 'json',
		riskLevel: 'write',
		description:
			'Move a note, with everything below it, under another note. A note that is in several places moves out of one of them only. It is refused when a public note would lose the password it has from a note above.',
	},
	'branches.create': {
		method: 'POST',
		path: '/branches',
		body: 'json',
		riskLevel: 'write',
		description:
			'Show a note in a second place in the tree. It stays one note, so a change shows in both. A public or protected place is refused.',
	},
	'sharing.publish': {
		method: 'POST',
		path: '/branches',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a note public: everyone with the address can read it and everything below it, also what is added there later, without signing in. It stays public while it is in any shared place, also through a note above it. sharing.unpublish ends only its own sharing, and branches.delete takes it out from under one shared note.',
	},
	'branches.get': {
		method: 'GET',
		path: '/branches/{branchId}',
		riskLevel: 'read',
		description:
			'Read one place of a note in the tree: its parent, its prefix and its position.',
	},
	'branches.update': {
		method: 'PATCH',
		path: '/branches/{branchId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the prefix or the position of a note in one place, or open and close it in the tree.',
	},
	'branches.delete': {
		method: 'DELETE',
		path: '/branches/{branchId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take a note out of one of its places. The last place is refused, because Trilium would delete the note: use notes.delete for that. It is also refused when a public note would lose the password it has from a note above.',
	},
	'sharing.unpublish': {
		method: 'DELETE',
		path: '/branches/{branchId}',
		riskLevel: 'write',
		description:
			'Stop sharing a note. The answer says whether it is still public because of another place it is in.',
	},
	'attachments.create': {
		method: 'POST',
		path: '/attachments',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Attach a file or picture to a note. On a shared note it is public at once. The answer has the HTML that shows it in the text of the note. Trilium removes a picture some time after no text uses it.',
	},
	'attachments.get': {
		method: 'GET',
		path: '/attachments/{attachmentId}',
		riskLevel: 'read',
		description: 'Read the name, kind and size of an attachment.',
	},
	'attachments.update': {
		method: 'PATCH',
		path: '/attachments/{attachmentId}',
		body: 'json',
		riskLevel: 'write',
		description: 'Rename an attachment or change its position.',
	},
	'attachments.delete': {
		method: 'DELETE',
		path: '/attachments/{attachmentId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete an attached file or picture. A text that shows it then shows a gap.',
	},
	'attachments.download': {
		method: 'GET',
		path: '/attachments/{attachmentId}/content',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download an attached file or picture.',
	},
	'attachments.replaceFile': {
		method: 'PUT',
		path: '/attachments/{attachmentId}/content',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Put another file in the place of an attached one. The old file is gone: attachments have no revisions.',
	},
	'attributes.create': {
		method: 'POST',
		path: '/attributes',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a label such as #project=garden to a note, or a relation such as ~author to another note. A label named reminder or due makes Trilium remind its user. Names that make Trilium run a script are refused, and so are shareIndex, which lists all shared notes to visitors, and the password of a shared note.',
	},
	'attributes.get': {
		method: 'GET',
		path: '/attributes/{attributeId}',
		riskLevel: 'read',
		description: 'Read one label or relation.',
	},
	'attributes.update': {
		method: 'PATCH',
		path: '/attributes/{attributeId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the value of a label, or the position of a label or relation. To point a relation to another note, delete it and add a new one.',
	},
	'attributes.delete': {
		method: 'DELETE',
		path: '/attributes/{attributeId}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Take a label or relation off its note.',
	},
	'calendar.openInbox': {
		method: 'GET',
		path: '/inbox/{date}',
		riskLevel: 'write',
		description:
			'Give the note under which new notes belong: the one labelled inbox, or else the note of this day in the journal, which is made if there is none yet. Without a journal it is root, the top of the tree.',
	},
	'calendar.openDay': {
		method: 'GET',
		path: '/calendar/days/{date}',
		riskLevel: 'write',
		description:
			'Give the note of a day, for a journal or for what is planned. It is made if there is none yet.',
	},
	'calendar.openWeek': {
		method: 'GET',
		path: '/calendar/weeks/{week}',
		riskLevel: 'write',
		description:
			'Give the note of a week. It is made if there is none yet. Week notes have to be switched on in Trilium.',
	},
	'calendar.openMonth': {
		method: 'GET',
		path: '/calendar/months/{month}',
		riskLevel: 'write',
		description: 'Give the note of a month. It is made if there is none yet.',
	},
	'calendar.openYear': {
		method: 'GET',
		path: '/calendar/years/{year}',
		riskLevel: 'write',
		description: 'Give the note of a year. It is made if there is none yet.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/notifications',
		query: ['tag', 'category', 'state', 'limit'],
		riskLevel: 'read',
		description:
			'List what the bell in Trilium shows, newest first. A reminder that waits for an answer has a handler that starts with trilium:reminders.',
	},
	'notifications.create': {
		method: 'POST',
		path: '/notifications',
		body: 'json',
		riskLevel: 'write',
		description:
			'Show a notification in Trilium. A high one is also passed on to the phone or mailbox the user set up. One with the same id takes the place of the old one.',
	},
	'notifications.markMany': {
		method: 'PATCH',
		path: '/notifications',
		query: ['tag', 'category', 'state', 'all'],
		body: 'json',
		riskLevel: 'write',
		description:
			"Mark all notifications of a tag, category or state as seen or read. Reminders and Trilium's own ones are left alone.",
	},
	'notifications.deleteMany': {
		method: 'DELETE',
		path: '/notifications',
		query: ['tag', 'category', 'state', 'all'],
		riskLevel: 'destructive',
		description:
			"Remove all notifications of a tag, category or state for good. Persistent ones and Trilium's own ones stay.",
	},
	'notifications.get': {
		method: 'GET',
		path: '/notifications/{id}',
		riskLevel: 'read',
		description: 'Read one notification.',
	},
	'notifications.update': {
		method: 'PATCH',
		path: '/notifications/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			"Mark a notification as seen or read, or change the text or progress of one this token raised. A mark can't be taken back.",
	},
	'notifications.delete': {
		method: 'DELETE',
		path: '/notifications/{id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			"Remove a notification for good. Trilium's own ones and reminders can't be removed.",
	},
	'notifications.getReminder': {
		method: 'GET',
		path: '/notifications/{id}/reminder',
		riskLevel: 'read',
		description:
			'Read what a reminder in the bell is about and whether it still waits for an answer.',
	},
	'notifications.snoozeReminder': {
		method: 'POST',
		path: '/notifications/{id}/snooze',
		body: 'json',
		riskLevel: 'write',
		description:
			'Let a reminder come back later. It is refused if the reminder was answered or changed since it was read.',
	},
	'notifications.dismissReminder': {
		method: 'POST',
		path: '/notifications/{id}/dismiss',
		body: 'json',
		riskLevel: 'write',
		description:
			'Dismiss a reminder, or move it to a new day. It is refused if the reminder was answered or changed since it was read.',
	},
	'reminders.list': {
		method: 'GET',
		path: '/reminders',
		query: [
			'range',
			'class',
			'includeDismissed',
			'includeAdvanceNotification',
			'startsAfter',
			'ancestorNoteId',
			'ancestorDepth',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the reminders and due dates that fall in a range of days.',
	},
	'server.getInfo': {
		method: 'GET',
		path: '/app-info',
		riskLevel: 'read',
		description: 'Read which version of Trilium the server runs.',
	},
	'backups.create': {
		method: 'PUT',
		path: '/backup/{backupName}',
		riskLevel: 'write',
		description:
			'Save a copy of the whole database on the server, next to the automatic ones. The time is added to the name, so an older backup is never replaced. Trilium never removes these by itself. Only the server itself can restore it.',
	},
	'server.getMetrics': {
		method: 'GET',
		path: '/metrics',
		riskLevel: 'read',
		description:
			'Count the notes, attachments, revisions and note types on the server, with the size of the database.',
	},
} as const satisfies Record<string, Route>;
