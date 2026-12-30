import {
	accountGetAgentBrief,
	accountGetInfo,
	foldersAddNote,
	foldersCreate,
	foldersList,
	foldersRemoveNote,
	foldersUpdate,
	meetingsCreateFromTranscript,
	meetingsGenerateSummary,
	meetingsGet,
	meetingsGetAttachment,
	meetingsGetTranscript,
	meetingsList,
	meetingsQuery,
	meetingsSearch,
	meetingsUpdatePrivateNotes,
	meetingsUpdateSummary,
	meetingsUpdateTitle,
	templatesList,
	transcriptsSearch,
} from './tools';

export const granolaMcpEndpointsNested = {
	meetings: {
		list: meetingsList,
		search: meetingsSearch,
		get: meetingsGet,
		query: meetingsQuery,
		getTranscript: meetingsGetTranscript,
		getAttachment: meetingsGetAttachment,
		generateSummary: meetingsGenerateSummary,
		updateTitle: meetingsUpdateTitle,
		updatePrivateNotes: meetingsUpdatePrivateNotes,
		updateSummary: meetingsUpdateSummary,
		createFromTranscript: meetingsCreateFromTranscript,
	},
	transcripts: {
		search: transcriptsSearch,
	},
	folders: {
		list: foldersList,
		create: foldersCreate,
		update: foldersUpdate,
		addNote: foldersAddNote,
		removeNote: foldersRemoveNote,
	},
	templates: {
		list: templatesList,
	},
	account: {
		getInfo: accountGetInfo,
		getAgentBrief: accountGetAgentBrief,
	},
} as const;

export * from './types';
