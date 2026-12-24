import type { Route } from '../transport';

// https://meeting-api-docs.krisp.ai/docs/getting-started
export const routes = {
	'actionItems.list': {
		method: 'GET',
		path: '/action-items',
		query: ['completed', 'assigned_to_me', 'limit', 'cursor', 'fields'],
		riskLevel: 'read',
		description:
			'List action items from meetings this key can see, with who has them and which meeting they came from. Pass next_cursor back as cursor for the next page.',
	},
	'recordings.getImportStatus': {
		method: 'GET',
		path: '/import/{import_id}/status',
		mixed: true,
		riskLevel: 'read',
		description:
			'See how an import is going: uploading, processing, ready or failed. When it is ready, meeting_id opens it with meetings.get.',
	},
	'account.get': {
		method: 'GET',
		path: '/me',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Get the person this API key belongs to, with their team and workspace ids.',
	},
	'meetings.get': {
		method: 'GET',
		path: '/meetings/{id}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Get one meeting. Set fields to "title,transcript,notes" to include the transcript and the AI notes, which are left out by default.',
	},
	'meetings.list': {
		method: 'GET',
		path: '/meetings',
		query: [
			'limit',
			'cursor',
			'ownership',
			'owner',
			'sort_by',
			'order',
			'q',
			'from',
			'to',
			'tags',
			'fields',
		],
		riskLevel: 'read',
		description:
			'Search and list meetings this key can see, newest first. The q text is looked for in titles, notes and participants, not in transcripts. Pass next_cursor back as cursor for the next page.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['q', 'fields'],
		riskLevel: 'read',
		description: 'List up to 100 meeting tags. Their ids filter meetings.list.',
	},
	'recordings.createUpload': {
		method: 'POST',
		path: '/import',
		body: 'json',
		riskLevel: 'write',
		description:
			'Start an import and get a private upload address for one recording of up to 1 GB. Send the file there with an HTTP PUT before it expires, then follow recordings.getImportStatus. Start one import at a time.',
	},
	'recordings.import': {
		method: 'POST',
		path: '/import',
		body: 'json',
		riskLevel: 'write',
		description:
			'Send a recording to Krisp for transcription, from a file or its public address. Follow the import with recordings.getImportStatus until its meeting is ready.',
	},
} as const satisfies Record<string, Route>;
