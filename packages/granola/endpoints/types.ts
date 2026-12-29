import type { z } from 'zod';
import {
	FoldersListInput,
	LegalHoldsAddCustodiansInput,
	LegalHoldsCreateInput,
	LegalHoldsGetInput,
	LegalHoldsListCustodiansInput,
	LegalHoldsListInput,
	LegalHoldsReleaseInput,
	LegalHoldsRemoveCustodianInput,
	LegalHoldsUpdateInput,
	NotesDeleteInput,
	NotesGetInput,
	NotesListInput,
	NotesSearchInput,
	SpacesListInput,
	TranscriptsDeleteInput,
	TranscriptsGetInput,
	TranscriptsSearchInput,
	WebhookEndpointsCreateInput,
	WebhookEndpointsDeleteInput,
	WebhookEndpointsListInput,
	WebhookEndpointsUpdateInput,
	WorkspaceAnalyticsInput,
	WorkspaceAuditEventsInput,
} from './inputs';
import {
	AddLegalHoldCustodiansOutputSchema,
	CreateWebhookEndpointOutputSchema,
	DeleteNoteOutputSchema,
	DeleteNoteTranscriptOutputSchema,
	DeleteWebhookEndpointOutputSchema,
	GetTranscriptOutputSchema,
	LegalHoldSchema,
	ListFoldersOutputSchema,
	ListLegalHoldCustodiansOutputSchema,
	ListLegalHoldsOutputSchema,
	ListNotesOutputSchema,
	ListSpacesOutputSchema,
	ListWebhookEndpointsOutputSchema,
	NoteSchema,
	NotesSearchOutputSchema,
	ReleaseLegalHoldOutputSchema,
	RemoveLegalHoldCustodianOutputSchema,
	TranscriptsSearchOutputSchema,
	WebhookEndpointSchema,
	WorkspaceAnalyticsSchema,
	WorkspaceAuditEventsOutputSchema,
} from './outputs';

export * from './inputs';
export * from './outputs';

export const EndpointInputSchemas = {
	'workspace.analytics': WorkspaceAnalyticsInput,
	'notes.list': NotesListInput,
	'notes.get': NotesGetInput,
	'notes.delete': NotesDeleteInput,
	'transcripts.get': TranscriptsGetInput,
	'transcripts.delete': TranscriptsDeleteInput,
	'folders.list': FoldersListInput,
	'spaces.list': SpacesListInput,
	'workspace.auditEvents': WorkspaceAuditEventsInput,
	'webhookEndpoints.create': WebhookEndpointsCreateInput,
	'webhookEndpoints.list': WebhookEndpointsListInput,
	'webhookEndpoints.update': WebhookEndpointsUpdateInput,
	'webhookEndpoints.delete': WebhookEndpointsDeleteInput,
	'legalHolds.create': LegalHoldsCreateInput,
	'legalHolds.list': LegalHoldsListInput,
	'legalHolds.get': LegalHoldsGetInput,
	'legalHolds.update': LegalHoldsUpdateInput,
	'legalHolds.release': LegalHoldsReleaseInput,
	'legalHolds.addCustodians': LegalHoldsAddCustodiansInput,
	'legalHolds.listCustodians': LegalHoldsListCustodiansInput,
	'legalHolds.removeCustodian': LegalHoldsRemoveCustodianInput,
	'notes.search': NotesSearchInput,
	'transcripts.search': TranscriptsSearchInput,
} as const;

export const EndpointOutputSchemas = {
	'workspace.analytics': WorkspaceAnalyticsSchema,
	'notes.list': ListNotesOutputSchema,
	'notes.get': NoteSchema,
	'notes.delete': DeleteNoteOutputSchema,
	'transcripts.get': GetTranscriptOutputSchema,
	'transcripts.delete': DeleteNoteTranscriptOutputSchema,
	'folders.list': ListFoldersOutputSchema,
	'spaces.list': ListSpacesOutputSchema,
	'workspace.auditEvents': WorkspaceAuditEventsOutputSchema,
	'webhookEndpoints.create': CreateWebhookEndpointOutputSchema,
	'webhookEndpoints.list': ListWebhookEndpointsOutputSchema,
	'webhookEndpoints.update': WebhookEndpointSchema,
	'webhookEndpoints.delete': DeleteWebhookEndpointOutputSchema,
	'legalHolds.create': LegalHoldSchema,
	'legalHolds.list': ListLegalHoldsOutputSchema,
	'legalHolds.get': LegalHoldSchema,
	'legalHolds.update': LegalHoldSchema,
	'legalHolds.release': ReleaseLegalHoldOutputSchema,
	'legalHolds.addCustodians': AddLegalHoldCustodiansOutputSchema,
	'legalHolds.listCustodians': ListLegalHoldCustodiansOutputSchema,
	'legalHolds.removeCustodian': RemoveLegalHoldCustodianOutputSchema,
	'notes.search': NotesSearchOutputSchema,
	'transcripts.search': TranscriptsSearchOutputSchema,
} as const;

export type GranolaOperationId = keyof typeof EndpointInputSchemas;

export type GranolaEndpointInputs = {
	[K in GranolaOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};

export type GranolaEndpointOutputs = {
	[K in GranolaOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
