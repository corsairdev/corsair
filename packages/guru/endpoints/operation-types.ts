// Generated from Guru's OpenAPI spec (https://developer.getguru.com/llms.txt,
// fetched 2026-12-11); guru-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type GuruJsonValue =
	| null
	| boolean
	| number
	| string
	| GuruJsonValue[]
	| { [key: string]: GuruJsonValue | undefined };

export const GURU_OPERATION_IDS = [
	'analytics.list',
	'announcementStats.exportUsers',
	'announcementStats.get',
	'announcementStats.getSummary',
	'announcementStats.listUsers',
	'announcements.create',
	'announcements.delete',
	'announcements.get',
	'announcements.list',
	'announcements.listForTeam',
	'announcements.markRead',
	'announcements.sendReminder',
	'answers.archive',
	'answers.assign',
	'answers.restore',
	'answers.unassign',
	'cardComments.create',
	'cardComments.delete',
	'cardComments.get',
	'cardComments.list',
	'cardComments.listAll',
	'cardComments.reopen',
	'cardComments.resolve',
	'cardComments.update',
	'cardFavoriteLists.list',
	'cardFolders.list',
	'cardManager.search',
	'cardManager.searchByQuery',
	'cardTemplates.create',
	'cardTemplates.delete',
	'cardTemplates.get',
	'cardTemplates.list',
	'cardTemplates.update',
	'cardVerifiers.get',
	'cardVerifiers.list',
	'cardVerifiers.replace',
	'cardVersions.get',
	'cardVersions.list',
	'cards.create',
	'cards.delete',
	'cards.get',
	'cards.listUnverified',
	'cards.search',
	'cards.unverify',
	'cards.update',
	'cards.verify',
	'collectionAccess.create',
	'collectionAccess.delete',
	'collectionAccess.list',
	'collectionAccess.update',
	'collectionAuthors.list',
	'collections.create',
	'collections.delete',
	'collections.get',
	'collections.list',
	'collections.update',
	'commentReplies.create',
	'commentReplies.delete',
	'commentReplies.list',
	'commentReplies.update',
	'documents.search',
	'folderItems.list',
	'folderPermissions.list',
	'folderPermissions.listEffective',
	'folders.create',
	'folders.delete',
	'folders.exportPdf',
	'folders.get',
	'folders.getParent',
	'folders.list',
	'folders.search',
	'folders.update',
	'groupCollections.list',
	'groupMembers.addMany',
	'groupMembers.list',
	'groupMembers.remove',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'knowledgeAgentAccess.create',
	'knowledgeAgentAccess.delete',
	'knowledgeAgentAccess.list',
	'knowledgeAgentAccess.update',
	'knowledgeAgentSources.list',
	'knowledgeAgents.create',
	'knowledgeAgents.get',
	'knowledgeAgents.list',
	'knowledgeAgents.update',
	'mentions.list',
	'people.get',
	'people.listDirectReports',
	'people.update',
	'questions.ask',
	'questions.getResult',
	'tagCategories.create',
	'tagCategories.delete',
	'tagCategories.list',
	'tagCategories.update',
	'tags.create',
	'tags.get',
	'tags.update',
	'teamMembers.list',
	'teams.getStats',
	'teams.list',
	'users.me',
] as const;

export type GuruOperationId = (typeof GURU_OPERATION_IDS)[number];

export type GuruAbsoluteDateExpressionInput = GuruExpressionBaseInput & {
	value?: string;
	field?:
		| 'DATECREATED'
		| 'NEXTVERIFICATION'
		| 'LASTVERIFIED'
		| 'LASTMODIFIED'
		| 'FIRST_COMMENT_CREATED_EVENT'
		| 'LAST_COMMENT_CREATED_EVENT'
		| 'FIRST_CARD_COPIED_EVENT'
		| 'LAST_CARD_COPIED_EVENT'
		| 'LAST_CARD_VIEWED_EVENT'
		| 'FIRST_CARD_VIEWED_EVENT';
	op?: 'GT' | 'GTE' | 'LT' | 'LTE';
	type?: 'absolute-date';
};

export type GuruAnnouncementExtraDetailsInput =
	GuruExtraDetailsModelBaseInput & {
		announcementId?: string;
		type?: 'announcement';
	};

export type GuruApplicationInput = {
	name?: string;
	id?: string;
	source?: GuruSourceInput;
	objectTypes?: Array<GuruObjectTypeInput>;
	relationships?: Array<GuruRelationshipInput>;
};

export type GuruAutoArchivedExpressionInput = GuruExpressionBaseInput & {
	op?:
		| 'WASAUTOARCHIVED'
		| 'WASNOTAUTOARCHIVED'
		| 'ISPENDINGAUTOARCHIVE'
		| 'ISNOTPENDINGAUTOARCHIVE';
	type?: 'auto-archived';
};

export type GuruBoardInput = {
	/** The ID of the Board Group that this Board belongs to */
	boardGroupId?: string;
	/** Boolean flag if this Board has been removed */
	removed?: boolean;
	lastModifiedBy?: GuruUserInput;
	/** An optional short description of the directory */
	description?: string;
	collection?: GuruCollectionModelInput;
	/** The title of the directory */
	title?: string;
};

export type GuruBoardIdExpressionInput = GuruExpressionBaseInput & {
	op?:
		| 'CONTAINS'
		| 'NOTCONTAINS'
		| 'CONTAINSIMMEDIATE'
		| 'NOTCONTAINSIMMEDIATE';
	ids?: Array<string>;
	type?: 'board-ids';
};

/** Information about attachments within a Card. */
export type GuruCardAttachmentInput = {
	/** The ID of the CardAttachment */
	id?: string;
	/** The attached file's size in bytes */
	size?: number;
	/** The attached file's extension */
	extension?: string;
	mimetype?: string;
	/** The file name and extension */
	filename?: string;
	document?: GuruDocumentInput;
	/** Link to where the uploaded file is hosted in Guru's servers */
	link?: string;
	/** Link to where the thumbnail for the uploaded file is hosted in Guru's servers */
	thumbnailLink?: string;
	previewable?: boolean;
};

export type GuruCardAttachmentDocumentInput = GuruDocumentBaseInput & {
	size?: number;
	extension?: string;
	mimetype?: string;
	previewable?: boolean;
	documentType?: 'GURU_ATTACHMENT';
};

export type GuruCardCollaboratorInput =
	| GuruUserCollaboratorInput
	| GuruUserGroupCollaboratorInput;

export type GuruCardCollaboratorBaseInput = {
	/** The ID (email address or group ID) of the collaborator */
	id?: string;
	/** Date the collaborator was created */
	dateCreated?: string;
	removed?: boolean;
	type: 'user' | 'user-group';
};

export type GuruCardCommentReplyInput = {
	/** ID of the comment reply */
	id?: string;
	/** Comment content (max length: 2500 characters) */
	content: string;
	owner?: GuruUserInput;
};

export type GuruCardDocumentInput = GuruDocumentBaseInput & {
	userAllowedToVerify?: boolean;
	/** ID of the Card */
	id?: string;
	/** The Card's HTML or Markdown content */
	content: string;
	/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
	verificationState?:
		| 'TRUSTED'
		| 'STALE'
		| 'NEEDS_VERIFICATION'
		| 'SYNCED_NO_VERIFICATION'
		| 'NONE';
	lastVerifiedBy?: GuruUserInput;
	/** Date the Card was last verified */
	lastVerified?: string;
	permissions?: Array<
		| 'AGENT_DELETE'
		| 'AGENT_MANAGE_ALL_AUTOMATIONS'
		| 'AGENT_MANAGE_OWN_AUTOMATIONS'
		| 'AGENT_MANAGE_PERMISSIONS'
		| 'AGENT_MANAGE_QUESTIONS'
		| 'AGENT_MANAGE_SETTINGS'
		| 'AGENT_VIEW'
		| 'AGENT_VIEW_ANALYTICS'
		| 'AGENT_VERIFY_SOURCES'
		| 'COLLECTION_VIEW'
		| 'COLLECTION_CARD_VERIFY'
		| 'COLLECTION_CREATE_DRAFTS'
		| 'COLLECTION_PUBLISH'
		| 'COLLECTION_CARD_COMMENT'
		| 'COLLECTION_CARD_UNVERIFY'
		| 'COLLECTION_MANAGE_CARD_SETTINGS'
		| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
		| 'COLLECTION_ANNOUNCEMENT'
		| 'COLLECTION_CARD_ARCHIVE'
		| 'COLLECTION_CARD_DELETE'
		| 'COLLECTION_CREATE_DRAFT_EXISTING'
		| 'COLLECTION_CREATE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
		| 'COLLECTION_FOLDER_DELETE'
		| 'COLLECTION_DELETE'
		| 'COLLECTION_MANAGE_CARDS'
		| 'COLLECTION_MANAGE_SETTINGS'
		| 'COLLECTION_MANAGE_PERMISSIONS'
		| 'COLLECTION_VIEW_USER_ANALYTICS'
		| 'COLLECTION_VIEW_CARD_ANALYTICS'
		| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
		| 'COLLECTION_MANAGE_TAGS'
		| 'COLLECTION_MANAGE_TEMPLATES'
		| 'GROUP_DELETE'
		| 'GROUP_MANAGE'
		| 'KT_DELETE'
		| 'KT_EDIT'
		| 'KT_MANAGE_PERMISSIONS'
		| 'KT_VIEW'
		| 'PAGE_DELETE'
		| 'PAGE_EDIT'
		| 'PAGE_MANAGE_PERMISSIONS'
		| 'PAGE_VIEW'
		| 'SOURCE_DELETE'
		| 'SOURCE_MANAGE'
		| 'SOURCE_VIEW'
		| 'WS_CREATE_AGENTS'
		| 'WS_CREATE_COLLECTIONS'
		| 'WS_CREATE_GROUPS'
		| 'WS_CREATE_KTS'
		| 'WS_CREATE_PAGES'
		| 'WS_CREATE_SOURCES'
		| 'WS_CREATE_WORKSPACES'
		| 'WS_MANAGE_ALL_AGENTS'
		| 'WS_MANAGE_ALL_COLLECTIONS'
		| 'WS_MANAGE_ALL_GROUPS'
		| 'WS_MANAGE_ALL_KTS'
		| 'WS_MANAGE_ALL_PAGES'
		| 'WS_MANAGE_ALL_SOURCES'
		| 'WS_MANAGE_APPS_INTS'
		| 'WS_MANAGE_ASSIST'
		| 'WS_MANAGE_BILLING'
		| 'WS_MANAGE_HRIS'
		| 'WS_MANAGE_SSO'
		| 'WS_MANAGE_ROLES'
		| 'WS_MANAGE_USERS'
		| 'WS_MANAGE_SETTINGS'
		| 'WS_VIEW_ANALYTICS'
	>;
	owner?: GuruUserInput;
	lastModifiedBy?: GuruUserInput;
	/** Returns Tag objects associated with this card */
	tags?: Array<GuruTagInput>;
	collection?: GuruCollectionModelInput;
	/** Returns Board objects that this card appears on */
	boards?: Array<GuruBoardInput>;
	/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
	shareStatus?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
	/** Flag for enabling card verification on save */
	suppressVerification?: boolean;
	/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
	verificationInterval?: number;
	/** Users/Groups that are responsible for verifying this card */
	verifiers?: Array<GuruCardVerifierInput>;
	/** Whether the card's verification date is ABSOLUTE or RELATIVE */
	verificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
	/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
	collaborators?: Array<GuruCardCollaboratorInput>;
	publicLinkAllowed?: boolean;
	/** Next date that this Card needs verification dependent on verification interval */
	nextVerificationDate?: string;
	originalOwner?: GuruUserInput;
	/** Attachments to the card */
	attachments?: Array<GuruCardAttachmentInput>;
	verificationReasons?: Array<
		| 'UPDATE'
		| 'NEW_VERIFIER'
		| 'QUESTION'
		| 'REQUESTED'
		| 'EXPIRED'
		| 'AUTOMATION'
	>;
	verificationInitiator?: GuruUserInput;
	cardInfo?: GuruCardInfoInput;
	syncInfo?: GuruCardSyncInfoInput;
	/** Date corresponding to the action that unverified the card */
	verificationInitiationDate?: string;
	answerId?: string;
	/** A flag to indicate if the changes are only updating the settings of the card */
	settingsUpdate?: boolean;
	qualityCheckAllowed?: boolean;
	documentType?: 'GURU';
};

export type GuruCardInfoInput = {
	boards?: Array<GuruBoardInput>;
	analytics?: Record<string, number>;
	membersWithCardView?: number;
	membersWithoutCardView?: number;
};

export type GuruCardSyncInfoInput = {
	contentSyncType?:
		| 'ZENDESK'
		| 'ZENDESK_IMPORT'
		| 'CONFLUENCE'
		| 'MANUAL'
		| 'GOOGLE_DRIVE'
		| 'ZENEFITS'
		| 'BOX'
		| 'KUSTOMER'
		| 'DROPBOX'
		| 'SALESFORCE'
		| 'GURU';
	lastSyncDate?: string;
	externalUrl?: string;
	lastUpdateDate?: string;
};

export type GuruCardTemplateInput = {
	id?: string;
	content?: string;
	lastModified?: string;
	templateTitle?: string;
	cardVerifier?: GuruCardVerifierInput;
	createdBy?: GuruUserInput;
	lastModifiedBy?: GuruUserInput;
	jsonContent?: string;
	description?: string;
	tags?: Array<GuruTagInput>;
	collection?: GuruCollectionModelInput;
	dateCreated?: string;
	boards?: Array<GuruFolderInput>;
	shareStatus?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
	verificationInterval?: number;
	cardTitle?: string;
	contentSchemaVersion?: string;
};

export type GuruCardTemplateExpressionInput = GuruExpressionBaseInput & {
	value?: string;
	op?: 'EQ' | 'NOTEXISTS';
	type?: 'card-template';
};

export type GuruCardVerifierInput =
	| GuruUserGroupVerifierInput
	| GuruUserVerifierInput;

export type GuruCardVerifierBaseInput = {
	/** ID of the verifier */
	id?: string;
	/** Date the verifier was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string;
	type: 'user' | 'user-group';
};

export type GuruCollectionCardCountInput = GuruStatsBaseInput & {
	count?: number;
	type?: 'card-count';
};

export type GuruCollectionFilterInput = {
	filterQuery?: GuruExpressionInput;
};

export type GuruCollectionModelInput = {
	/** Collection Name */
	name?: string;
	readOnly?: boolean;
	permissions?: Array<
		| 'AGENT_DELETE'
		| 'AGENT_MANAGE_ALL_AUTOMATIONS'
		| 'AGENT_MANAGE_OWN_AUTOMATIONS'
		| 'AGENT_MANAGE_PERMISSIONS'
		| 'AGENT_MANAGE_QUESTIONS'
		| 'AGENT_MANAGE_SETTINGS'
		| 'AGENT_VIEW'
		| 'AGENT_VIEW_ANALYTICS'
		| 'AGENT_VERIFY_SOURCES'
		| 'COLLECTION_VIEW'
		| 'COLLECTION_CARD_VERIFY'
		| 'COLLECTION_CREATE_DRAFTS'
		| 'COLLECTION_PUBLISH'
		| 'COLLECTION_CARD_COMMENT'
		| 'COLLECTION_CARD_UNVERIFY'
		| 'COLLECTION_MANAGE_CARD_SETTINGS'
		| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
		| 'COLLECTION_ANNOUNCEMENT'
		| 'COLLECTION_CARD_ARCHIVE'
		| 'COLLECTION_CARD_DELETE'
		| 'COLLECTION_CREATE_DRAFT_EXISTING'
		| 'COLLECTION_CREATE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
		| 'COLLECTION_FOLDER_DELETE'
		| 'COLLECTION_DELETE'
		| 'COLLECTION_MANAGE_CARDS'
		| 'COLLECTION_MANAGE_SETTINGS'
		| 'COLLECTION_MANAGE_PERMISSIONS'
		| 'COLLECTION_VIEW_USER_ANALYTICS'
		| 'COLLECTION_VIEW_CARD_ANALYTICS'
		| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
		| 'COLLECTION_MANAGE_TAGS'
		| 'COLLECTION_MANAGE_TEMPLATES'
		| 'GROUP_DELETE'
		| 'GROUP_MANAGE'
		| 'KT_DELETE'
		| 'KT_EDIT'
		| 'KT_MANAGE_PERMISSIONS'
		| 'KT_VIEW'
		| 'PAGE_DELETE'
		| 'PAGE_EDIT'
		| 'PAGE_MANAGE_PERMISSIONS'
		| 'PAGE_VIEW'
		| 'SOURCE_DELETE'
		| 'SOURCE_MANAGE'
		| 'SOURCE_VIEW'
		| 'WS_CREATE_AGENTS'
		| 'WS_CREATE_COLLECTIONS'
		| 'WS_CREATE_GROUPS'
		| 'WS_CREATE_KTS'
		| 'WS_CREATE_PAGES'
		| 'WS_CREATE_SOURCES'
		| 'WS_CREATE_WORKSPACES'
		| 'WS_MANAGE_ALL_AGENTS'
		| 'WS_MANAGE_ALL_COLLECTIONS'
		| 'WS_MANAGE_ALL_GROUPS'
		| 'WS_MANAGE_ALL_KTS'
		| 'WS_MANAGE_ALL_PAGES'
		| 'WS_MANAGE_ALL_SOURCES'
		| 'WS_MANAGE_APPS_INTS'
		| 'WS_MANAGE_ASSIST'
		| 'WS_MANAGE_BILLING'
		| 'WS_MANAGE_HRIS'
		| 'WS_MANAGE_SSO'
		| 'WS_MANAGE_ROLES'
		| 'WS_MANAGE_USERS'
		| 'WS_MANAGE_SETTINGS'
		| 'WS_VIEW_ANALYTICS'
	>;
	/** ID of the collection */
	id?: string;
	/** A hex value for the color of the Collection */
	color?: string;
	collectionStats?: GuruCollectionStatsInput;
	/** The date that the Collection was last synced from the source */
	lastSyncedDate?: string;
	/** The URL where the content of the Collection is being synced from */
	topLevelSyncLocation?: string;
	publicCards?: number;
	madeByGuru?: boolean;
	homeBoardSlug?: string;
	defaultVerificationInterval?: number;
	defaultVerificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
	/** Flag for whether this Collection has been deleted */
	deleted?: boolean;
	defaultVerifier?: string;
	publicCardsEnabled?: boolean;
	/** Number of cards in this Collection */
	cards?: number;
	/** Collection Description */
	description?: string;
	token?: string;
	/** Returns all Tag objects associated with this collection */
	tags?: number;
	team?: GuruTeamInput;
	/** If this Collection has been synced, this will return the type. Types include: Zendesk, Confluence, Google Drive, and Manual. */
	syncType?:
		| 'ZENDESK'
		| 'ZENDESK_IMPORT'
		| 'CONFLUENCE'
		| 'MANUAL'
		| 'GOOGLE_DRIVE'
		| 'ZENEFITS'
		| 'BOX'
		| 'KUSTOMER'
		| 'DROPBOX'
		| 'SALESFORCE'
		| 'GURU';
	/** Date the collection was created */
	dateCreated?: string;
	/** The slug is the URL to get to this Collection */
	slug?: string;
	/** The type can be either INTERNAL or EXTERNAL. EXTERNAL indicates that the card is from a synced Collection. */
	collectionType?: 'INTERNAL' | 'EXTERNAL';
	syncVerificationEnabled?: boolean;
	/** The type can be FRAMEWORK, ONBOARDING, USER or EXTERNAL. */
	collectionTypeDetail?:
		| 'ONBOARDING'
		| 'FRAMEWORK'
		| 'USER'
		| 'EXTERNAL'
		| 'SOURCE'
		| 'WELCOME'
		| 'ONBOARDING_UNEDITED';
	/** Number of boards in this Collection */
	boards?: number;
	verificationInterval?: number;
	emoji?: string;
};

export type GuruCollectionStatsInput = {
	/** Returns an object that includes the Collection Trust Score, and Card Count of the Collection. */
	stats?: Record<string, GuruStatsInput>;
};

export type GuruCollectionTrustScoreInput = GuruStatsBaseInput & {
	trustedCount?: number;
	needsVerificationCount?: number;
	type?: 'collection-trust-score';
};

export type GuruCommentFromExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	email?: string;
	type?: 'comment-from';
};

export type GuruCountExpressionInput = GuruExpressionBaseInput & {
	value?: number;
	field?:
		| 'VERINTERVAL'
		| 'COMMENTCOUNT'
		| 'FAVORITECOUNT'
		| 'BOARDCOUNT'
		| 'UNVERIFIEDCOPYCOUNT'
		| 'UNVERIFIEDVIEWCOUNT'
		| 'TAGCOUNT'
		| 'CARD_COPIED'
		| 'CARD_VIEWED'
		| 'FOLLOWCOUNT';
	op?: 'EQ' | 'NE' | 'GT' | 'GTE' | 'LT' | 'LTE';
	type?: 'count';
};

export type GuruCustomSourceConfigInput = GuruSourceConfigBaseInput & {
	name?: string;
	description?: string;
	iconUrl?: string;
	iconData?: string;
	iconMediaType?: string;
	specification?: GuruSourceApplicationSpecificationInput;
	type?: 'CUSTOM';
};

export type GuruDataMaskConfigInput = {
	id?: string;
	field?: GuruObjectFieldInput;
	matchPattern?: string;
	matchReplacement?: string;
};

export type GuruDocumentInput =
	| GuruCardAttachmentDocumentInput
	| GuruCardDocumentInput
	| GuruMcpDocumentInput
	| GuruSourceDocumentInput
	| GuruWebDocumentInput;

export type GuruDocumentBaseInput = {
	id?: string;
	content?: string;
	lastModified?: string;
	version?: number;
	deleted?: boolean;
	verificationState?:
		| 'TRUSTED'
		| 'STALE'
		| 'NEEDS_VERIFICATION'
		| 'SYNCED_NO_VERIFICATION'
		| 'NONE';
	lastVerifiedBy?: GuruUserInput;
	url?: string;
	title?: string;
	dateCreated?: string;
	lastVerified?: string;
	inaccessibleToAsker?: boolean;
	inaccessible?: boolean;
	latestVersion?: number;
	includedInPrompt?: boolean;
	lastVerificationModifiedByType?: 'AUTOMATION' | 'USER';
	lastVerificationNotes?: string;
	lastVerificationActionDate?: string;
	lastVerificationConfidenceScore?: number;
	documentType: 'GURU' | 'SOURCE' | 'GURU_ATTACHMENT' | 'WEB' | 'MCP';
};

export type GuruExpressionInput =
	| GuruAbsoluteDateExpressionInput
	| GuruAutoArchivedExpressionInput
	| GuruBoardIdExpressionInput
	| GuruCardTemplateExpressionInput
	| GuruCommentFromExpressionInput
	| GuruCountExpressionInput
	| GuruFileAttachmentExpressionInput
	| GuruFileTypeExpressionInput
	| GuruFolderIdExpressionInput
	| GuruGroupCollaboratorExpressionInput
	| GuruGroupVerifierExpressionInput
	| GuruGroupingExpressionInput
	| GuruLastModifiedByExpressionInput
	| GuruLastVerifiedByExpressionInput
	| GuruMostPopularUnverifiedExpressionInput
	| GuruMyCardsExpressionInput
	| GuruMyFavoriteExpressionInput
	| GuruMyFollowedCardsExpressionInput
	| GuruMyVerifiedCardsExpressionInput
	| GuruObjectTypeIdExpressionInput
	| GuruOriginalOwnerExpressionInput
	| GuruOwnerExpressionInput
	| GuruPinExpressionInput
	| GuruPinUrlContainsExpressionInput
	| GuruPublicCardExpressionInput
	| GuruRecentCardsViewedExpressionInput
	| GuruRelativeDateExpressionInput
	| GuruShareTypeExpressionInput
	| GuruSharedToUserExpressionInput
	| GuruSourceCustomFieldExpressionInput
	| GuruTagCategoryExistsExpressionInput
	| GuruTagExistsExpressionInput
	| GuruTitleExpressionInput
	| GuruTopPerformersExpressionInput
	| GuruTrustStateExpressionInput
	| GuruUnverifiableCardExpressionInput
	| GuruUserCollaboratorExpressionInput
	| GuruUserVerifierExpressionInput
	| GuruVerificationModificationTypeExpressionInput
	| GuruVerificationTypeExpressionInput;

export type GuruExpressionBaseInput = {
	type:
		| 'tagcategory'
		| 'tag'
		| 'absolute-date'
		| 'board-ids'
		| 'folder-ids'
		| 'comment-from'
		| 'count'
		| 'file-attachment'
		| 'file-type'
		| 'grouping'
		| 'group-verifier'
		| 'last-verified-by'
		| 'last-modified-by'
		| 'owner'
		| 'originalOwner'
		| 'pin'
		| 'myfavorite'
		| 'myfollowedcards'
		| 'unverifiable'
		| 'topPerformers'
		| 'mostPopularUnverified'
		| 'mycards'
		| 'pin-url'
		| 'relative-date'
		| 'shared-to-user'
		| 'title'
		| 'trust-state'
		| 'share-type'
		| 'user-verifier'
		| 'recentCardsViewed'
		| 'card-template'
		| 'public-card'
		| 'verification-type'
		| 'user-collaborator'
		| 'group-collaborator'
		| 'auto-archived'
		| 'myverifiedcards'
		| 'sourceCustomField'
		| 'verification-modification-type'
		| 'object-type-id';
};

export type GuruExternalChatMessageContextInput =
	| GuruMsTeamsChatThreadMessageContextInput
	| GuruMsTeamsEmailThreadMessageContextInput
	| GuruMsTeamsWpxThreadMessageContextInput
	| GuruSlackThreadMessageContextInput;

export type GuruExternalChatMessageContextBaseInput = {
	type: 'slack' | 'msteams_chat' | 'msteams_email' | 'msteams_wpx';
};

export type GuruExtraDetailsModelInput = GuruAnnouncementExtraDetailsInput;

export type GuruExtraDetailsModelBaseInput = {
	type: 'announcement';
};

export type GuruFileAttachmentExpressionInput = GuruExpressionBaseInput & {
	op?: 'EXISTS' | 'NOTEXISTS';
	type?: 'file-attachment';
};

export type GuruFileTypeExpressionInput = GuruExpressionBaseInput & {
	value?: string;
	op?: 'EQ' | 'NE';
	type?: 'file-type';
};

export type GuruFileUploadSourceConfigInput = GuruSourceConfigBaseInput & {
	name?: string;
	description?: string;
	type?: 'FILE_UPLOAD';
};

export type GuruFolderInput = {
	lastModifiedBy?: GuruUserInput;
	/** An optional short description of the directory */
	description?: string;
	collection?: GuruCollectionModelInput;
	/** The title of the directory */
	title?: string;
};

export type GuruFolderIdExpressionInput = GuruExpressionBaseInput & {
	op?:
		| 'CONTAINS'
		| 'NOTCONTAINS'
		| 'CONTAINSIMMEDIATE'
		| 'NOTCONTAINSIMMEDIATE';
	ids?: Array<string>;
	type?: 'folder-ids';
};

export type GuruGSheetSourceConfigInput = GuruSourceConfigBaseInput & {
	documentUrl?: string;
	name?: string;
	description?: string;
	iconUrl?: string;
	objectName?: string;
	headerRow?: number;
	idColumn?: string;
	titleColumn?: string;
	urlColumn?: string;
	iconData?: string;
	iconMediaType?: string;
	documentId?: string;
	sheetId?: number;
	type?: 'GSHEET';
};

export type GuruGdDriveInput = {
	id?: string;
	name?: string;
};

export type GuruGdFolderInput = {
	id?: string;
	name?: string;
};

export type GuruGoogleDriveSourceConfigInput = GuruSourceConfigBaseInput & {
	folderId?: string;
	folderName?: string;
	description?: string;
	type?: 'GOOGLE_DRIVE';
};

export type GuruGoogleDriveV2SourceConfigInput = GuruSourceConfigBaseInput & {
	folderId?: string;
	folderName?: string;
	honorAllowFileDiscovery?: boolean;
	description?: string;
	folders?: Array<GuruGdFolderInput>;
	drives?: Array<GuruGdDriveInput>;
	absoluteModifedDateFilter?: string;
	relativeModifiedDateFilterSeconds?: number;
	type?: 'GOOGLE_DRIVE_V2';
};

export type GuruGroupCollaboratorExpressionInput = GuruExpressionBaseInput & {
	id?: string;
	op?: 'EQ';
	type?: 'group-collaborator';
};

export type GuruGroupVerifierExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	groupId?: string;
	type?: 'group-verifier';
};

export type GuruGroupingExpressionInput = GuruExpressionBaseInput & {
	op?: 'AND' | 'OR';
	nestedExpressions?: Array<GuruExpressionInput>;
	type?: 'grouping';
};

export type GuruGuruIPaasSourceConfigInput = GuruSourceConfigBaseInput & {
	name?: string;
	description?: string;
	instanceId?: string;
	integrationId?: string;
	specification?: GuruSourceApplicationSpecificationInput;
	type?: 'GURU_IPAAS';
};

export type GuruInternalProfileSlackDetailInput = {
	slackTeamUrl?: string;
	slackTeamName?: string;
};

export type GuruKnowledgeAgentInput = {
	id?: string;
	name?: string;
	description?: string;
	sources?: Array<GuruSourceInput>;
	collections?: Array<GuruCollectionModelInput>;
	dateCreated?: string;
	createdBy?: GuruUserInput;
	isDefault?: boolean;
	useAllSources?: boolean;
	imageUrl?: string;
	noAnswerMessage?: string;
	urls?: Array<GuruKnowledgeAgentUrlInput>;
	limitSlackResponsesToAllMembersContent?: boolean;
	limitMSTeamsResponsesToAllMembersContent?: boolean;
	slackAutoRespondThreadFollowups?: boolean;
	legacyMode?: boolean;
	allowInSearchBar?: boolean;
	tone?: string;
	defaultSystemTone?: string;
	answerPrompt?: string;
	defaultSystemAnswerPrompt?: string;
	researchAllowed?: boolean;
	chatAllowed?: boolean;
	trackingEnabled?: boolean;
	color?: string;
	webSearchMode?: 'DISABLED' | 'SPECIFIC_SITES' | 'ENTIRE_WEB';
	webSearchSites?: Array<GuruWebSearchSiteInput>;
	permissions?: Array<
		| 'AGENT_DELETE'
		| 'AGENT_MANAGE_ALL_AUTOMATIONS'
		| 'AGENT_MANAGE_OWN_AUTOMATIONS'
		| 'AGENT_MANAGE_PERMISSIONS'
		| 'AGENT_MANAGE_QUESTIONS'
		| 'AGENT_MANAGE_SETTINGS'
		| 'AGENT_VIEW'
		| 'AGENT_VIEW_ANALYTICS'
		| 'AGENT_VERIFY_SOURCES'
		| 'COLLECTION_VIEW'
		| 'COLLECTION_CARD_VERIFY'
		| 'COLLECTION_CREATE_DRAFTS'
		| 'COLLECTION_PUBLISH'
		| 'COLLECTION_CARD_COMMENT'
		| 'COLLECTION_CARD_UNVERIFY'
		| 'COLLECTION_MANAGE_CARD_SETTINGS'
		| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
		| 'COLLECTION_ANNOUNCEMENT'
		| 'COLLECTION_CARD_ARCHIVE'
		| 'COLLECTION_CARD_DELETE'
		| 'COLLECTION_CREATE_DRAFT_EXISTING'
		| 'COLLECTION_CREATE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
		| 'COLLECTION_FOLDER_DELETE'
		| 'COLLECTION_DELETE'
		| 'COLLECTION_MANAGE_CARDS'
		| 'COLLECTION_MANAGE_SETTINGS'
		| 'COLLECTION_MANAGE_PERMISSIONS'
		| 'COLLECTION_VIEW_USER_ANALYTICS'
		| 'COLLECTION_VIEW_CARD_ANALYTICS'
		| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
		| 'COLLECTION_MANAGE_TAGS'
		| 'COLLECTION_MANAGE_TEMPLATES'
		| 'GROUP_DELETE'
		| 'GROUP_MANAGE'
		| 'KT_DELETE'
		| 'KT_EDIT'
		| 'KT_MANAGE_PERMISSIONS'
		| 'KT_VIEW'
		| 'PAGE_DELETE'
		| 'PAGE_EDIT'
		| 'PAGE_MANAGE_PERMISSIONS'
		| 'PAGE_VIEW'
		| 'SOURCE_DELETE'
		| 'SOURCE_MANAGE'
		| 'SOURCE_VIEW'
		| 'WS_CREATE_AGENTS'
		| 'WS_CREATE_COLLECTIONS'
		| 'WS_CREATE_GROUPS'
		| 'WS_CREATE_KTS'
		| 'WS_CREATE_PAGES'
		| 'WS_CREATE_SOURCES'
		| 'WS_CREATE_WORKSPACES'
		| 'WS_MANAGE_ALL_AGENTS'
		| 'WS_MANAGE_ALL_COLLECTIONS'
		| 'WS_MANAGE_ALL_GROUPS'
		| 'WS_MANAGE_ALL_KTS'
		| 'WS_MANAGE_ALL_PAGES'
		| 'WS_MANAGE_ALL_SOURCES'
		| 'WS_MANAGE_APPS_INTS'
		| 'WS_MANAGE_ASSIST'
		| 'WS_MANAGE_BILLING'
		| 'WS_MANAGE_HRIS'
		| 'WS_MANAGE_SSO'
		| 'WS_MANAGE_ROLES'
		| 'WS_MANAGE_USERS'
		| 'WS_MANAGE_SETTINGS'
		| 'WS_VIEW_ANALYTICS'
	>;
	verificationAgentEnabled?: boolean;
	filterConfig?: GuruKnowledgeAgentFilterConfigInput;
	agentType?: 'DEEP_AGENT' | 'LEGACY';
};

export type GuruKnowledgeAgentExtendedInfoInput =
	GuruUserExtendedInfoBaseInput & {
		agent?: GuruKnowledgeAgentInput;
		type?: 'knowledge-agent';
	};

export type GuruKnowledgeAgentFilesSourceConfigInput =
	GuruSourceConfigBaseInput & {
		name?: string;
		iconUrl?: string;
		type?: 'KNOWLEDGE_AGENT_FILES';
	};

export type GuruKnowledgeAgentFilterConfigInput = {
	sourceFilters?: Record<string, Array<GuruSourceFilterInput>>;
	collectionFilters?: Record<string, GuruCollectionFilterInput>;
};

export type GuruKnowledgeAgentUrlInput = {
	id?: string;
	name?: string;
	url?: string;
	assistants?: Array<GuruKnowledgeAgentInput>;
};

export type GuruLastModifiedByExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	email?: string;
	type?: 'last-modified-by';
};

export type GuruLastVerifiedByExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	email?: string;
	type?: 'last-verified-by';
};

export type GuruLinkedAccountIssueInput = {
	id?: string;
	status?: string;
	errorDescription?: string;
	errorDetails?: Array<string>;
	muted?: boolean;
	firstIncidentTime?: string;
	lastIncidentTime?: string;
	userEmail?: string;
	integration?: string;
};

export type GuruMcpDocumentInput = GuruDocumentBaseInput & {
	toolName?: string;
	toolCallId?: string;
	mcpDisplayName?: string;
	mcpIconUrl?: string;
	documentType?: 'MCP';
};

export type GuruMergeCRMSourceConfigInput = GuruSourceConfigBaseInput & {
	tenant?: string;
	description?: string;
	type?: 'MERGE_CRM';
};

export type GuruMergeFileStorageSourceConfigInput =
	GuruSourceConfigBaseInput & {
		folders?: Array<GuruMgFolderInput>;
		drives?: Array<GuruMgDriveInput>;
		description?: string;
		type?: 'MERGE_FILE';
	};

export type GuruMergeTicketingSourceConfigInput = GuruSourceConfigBaseInput & {
	description?: string;
	type?: 'MERGE_TICKET';
};

export type GuruMgDriveInput = {
	id?: string;
	name?: string;
};

export type GuruMgFolderInput = {
	id?: string;
	name?: string;
};

export type GuruMostPopularUnverifiedExpressionInput =
	GuruExpressionBaseInput & {
		type?: 'mostPopularUnverified';
	};

export type GuruMsTeamsChatThreadMessageContextInput =
	GuruExternalChatMessageContextBaseInput & {
		tenantId?: string;
		conversationId?: string;
		type?: 'msteams_chat';
	};

export type GuruMsTeamsEmailThreadMessageContextInput =
	GuruExternalChatMessageContextBaseInput & {
		tenantId?: string;
		conversationId?: string;
		type?: 'msteams_email';
	};

export type GuruMsTeamsWpxThreadMessageContextInput =
	GuruExternalChatMessageContextBaseInput & {
		tenantId?: string;
		documentId?: string;
		parentCommentId?: string;
		type?: 'msteams_wpx';
	};

export type GuruMyCardsExpressionInput = GuruExpressionBaseInput & {
	type?: 'mycards';
};

export type GuruMyFavoriteExpressionInput = GuruExpressionBaseInput & {
	type?: 'myfavorite';
};

export type GuruMyFollowedCardsExpressionInput = GuruExpressionBaseInput & {
	type?: 'myfollowedcards';
};

export type GuruMyVerifiedCardsExpressionInput = GuruExpressionBaseInput & {
	type?: 'myverifiedcards';
};

export type GuruObjectFacetInput = {
	id?: string;
	type?: 'FIELD' | 'TAG' | 'TEMPLATE';
	field?: GuruObjectFieldInput;
	tagConfig?: GuruObjectTagConfigInput;
	name?: string;
	allowMultipleValues?: boolean;
	targetType?: 'CREATED_DATE' | 'MODIFIED_DATE' | 'CUSTOM';
	template?: string;
	overrideDataType?:
		| 'JSON'
		| 'TEXT'
		| 'HTML'
		| 'MARKDOWN'
		| 'MIXED_HTML_MARKDOWN'
		| 'LONG'
		| 'DOUBLE'
		| 'BOOLEAN'
		| 'DATE_TIME';
};

export type GuruObjectFieldInput = {
	name?: string;
	id?: string;
	dataType?:
		| 'JSON'
		| 'TEXT'
		| 'HTML'
		| 'MARKDOWN'
		| 'MIXED_HTML_MARKDOWN'
		| 'LONG'
		| 'DOUBLE'
		| 'BOOLEAN'
		| 'DATE_TIME';
	contentSelector?: string;
	externalId?: string;
};

export type GuruObjectTagConfigInput = {
	id?: string;
	type?: 'HIERARCHICAL' | 'SIMPLE';
	name?: string;
	allowMultipleValues?: boolean;
	dataType?:
		| 'JSON'
		| 'TEXT'
		| 'HTML'
		| 'MARKDOWN'
		| 'MIXED_HTML_MARKDOWN'
		| 'LONG'
		| 'DOUBLE'
		| 'BOOLEAN'
		| 'DATE_TIME';
	externalId?: string;
	currentSyncNumber?: number;
};

export type GuruObjectTypeInput = {
	name?: string;
	fields?: Array<GuruObjectFieldInput>;
	id?: string;
	analyticsEnabled?: boolean;
	facets?: Array<GuruObjectFacetInput>;
	tagConfigs?: Array<GuruObjectTagConfigInput>;
	maskConfigs?: Array<GuruDataMaskConfigInput>;
	application?: GuruApplicationInput;
	dataType?:
		| 'JSON'
		| 'TEXT'
		| 'HTML'
		| 'MARKDOWN'
		| 'MIXED_HTML_MARKDOWN'
		| 'LONG'
		| 'DOUBLE'
		| 'BOOLEAN'
		| 'DATE_TIME';
	sourceDataType?: 'RECORD' | 'STRUCTURED';
	currentSyncNumber?: number;
	templates?: GuruObjectTypeTemplatesInput;
	externalId?: string;
};

export type GuruObjectTypeIdExpressionInput = GuruExpressionBaseInput & {
	id?: string;
	op?: 'EQ';
	type?: 'object-type-id';
};

export type GuruObjectTypeTemplatesInput = {
	externalUrlTemplateType?: 'SIMPLE' | 'FREEMARKER';
	titleTemplateType?: 'SIMPLE' | 'FREEMARKER';
	orderByTemplate?: string;
	orderByTemplateType?: 'SIMPLE' | 'FREEMARKER';
	orderByOrderType?: 'ASC' | 'DESC';
	objectTypeId?: string;
	externalUrlTemplate?: string;
	searchTemplate?: string;
	titleTemplate?: string;
	cardTemplate?: GuruCardTemplateInput;
};

export type GuruOrganizationInput = {
	name?: string;
	id?: string;
	workspaces?: Array<GuruTeamInput>;
};

export type GuruOriginalOwnerExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	email?: string;
	type?: 'originalOwner';
};

export type GuruOwnerExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	email?: string;
	type?: 'owner';
};

export type GuruPermissionedObjectTagInput = {
	objectType?: GuruObjectTypeInput;
	tagConfig?: GuruObjectTagConfigInput;
};

export type GuruPersonInput = {
	displayName?: string;
	manager?: GuruPersonInput;
	deleted?: boolean;
	startDate?: string;
	userId?: string;
	directReports?: Array<GuruPersonInput>;
	pronouns?: string;
	jobTitle?: string;
	workTeamName?: string;
	workTeamId?: string;
	workLocationName?: string;
	workLocationId?: string;
	workingHours?: string;
	workingTimezone?: string;
	phoneNumber?: string;
	linkedInProfile?: string;
	slackProfileDetails?: Array<GuruInternalProfileSlackDetailInput>;
	msTeamsProfileUrl?: string;
	syncedFields?: Array<string>;
	totalNumDirectReports?: number;
	synced?: boolean;
	/** The identifier of this User */
	id?: string;
	/** The user's first name */
	firstName: string;
	/** The user's last name */
	lastName: string;
	/** The status of a User can be ACTIVE or PENDING. The User must verify their email address to be considered ACTIVE. */
	status?: 'ACTIVE' | 'PENDING';
	/** The user's email address */
	email: string;
	userProfile?: GuruUserProfileInput;
	/** The profile picture url for the user */
	profilePicUrl?: string;
	joinedDate?: string;
	extendedInfo?: GuruUserExtendedInfoInput;
	userType?: 'USER' | 'KNOWLEDGE_AGENT';
	custom?: Record<string, Record<string, GuruJsonValue>>;
};

export type GuruPinExpressionInput = GuruExpressionBaseInput & {
	op?: 'EXISTS' | 'NOTEXISTS';
	type?: 'pin';
};

export type GuruPinUrlContainsExpressionInput = GuruExpressionBaseInput & {
	value?: string;
	type?: 'pin-url';
};

export type GuruPublicCardExpressionInput = GuruExpressionBaseInput & {
	op?: 'ISPUBLIC' | 'ISNOTPUBLIC';
	type?: 'public-card';
};

export type GuruRecentCardsViewedExpressionInput = GuruExpressionBaseInput & {
	daysAgo?: number;
	type?: 'recentCardsViewed';
};

export type GuruRelationshipInput = {
	name?: string;
	id?: string;
	type?: 'ONE_TO_ONE' | 'ONE_TO_MANY' | 'MANY_TO_ONE' | 'MANY_TO_MANY';
	sourceObjectType?: GuruObjectTypeInput;
	mappedBy?: 'SOURCE' | 'TARGET';
	sourceField?: GuruObjectFieldInput;
	sourceMetaField?:
		| 'OBJECT_TYPE'
		| 'EXTERNAL_ID'
		| 'EXTERNAL_URL'
		| 'TITLE'
		| 'JSON_CONTENT'
		| 'CONTENT';
	targetObjectType?: GuruObjectTypeInput;
	targetField?: GuruObjectFieldInput;
	targetMetaField?:
		| 'OBJECT_TYPE'
		| 'EXTERNAL_ID'
		| 'EXTERNAL_URL'
		| 'TITLE'
		| 'JSON_CONTENT'
		| 'CONTENT';
};

export type GuruRelativeDateExpressionInput = GuruExpressionBaseInput & {
	daysFromNow?: number;
	daysAgo?: number;
	field?:
		| 'DATECREATED'
		| 'NEXTVERIFICATION'
		| 'LASTVERIFIED'
		| 'LASTMODIFIED'
		| 'FIRST_COMMENT_CREATED_EVENT'
		| 'LAST_COMMENT_CREATED_EVENT'
		| 'FIRST_CARD_COPIED_EVENT'
		| 'LAST_CARD_COPIED_EVENT'
		| 'LAST_CARD_VIEWED_EVENT'
		| 'FIRST_CARD_VIEWED_EVENT';
	op?: 'GT' | 'GTE' | 'LT' | 'LTE';
	type?: 'relative-date';
};

export type GuruRemoteSourceObjectSyncInput = {
	name?: string;
	lastSyncedDate?: string;
	lastSyncAttempt?: string;
	lastSyncCompleted?: string;
	syncStatus?: string;
	lastSyncStatus?: string;
};

export type GuruRoleInput = {
	id?: string;
	name?: string;
	permissions?: Array<
		| 'AGENT_DELETE'
		| 'AGENT_MANAGE_ALL_AUTOMATIONS'
		| 'AGENT_MANAGE_OWN_AUTOMATIONS'
		| 'AGENT_MANAGE_PERMISSIONS'
		| 'AGENT_MANAGE_QUESTIONS'
		| 'AGENT_MANAGE_SETTINGS'
		| 'AGENT_VIEW'
		| 'AGENT_VIEW_ANALYTICS'
		| 'AGENT_VERIFY_SOURCES'
		| 'COLLECTION_VIEW'
		| 'COLLECTION_CARD_VERIFY'
		| 'COLLECTION_CREATE_DRAFTS'
		| 'COLLECTION_PUBLISH'
		| 'COLLECTION_CARD_COMMENT'
		| 'COLLECTION_CARD_UNVERIFY'
		| 'COLLECTION_MANAGE_CARD_SETTINGS'
		| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
		| 'COLLECTION_ANNOUNCEMENT'
		| 'COLLECTION_CARD_ARCHIVE'
		| 'COLLECTION_CARD_DELETE'
		| 'COLLECTION_CREATE_DRAFT_EXISTING'
		| 'COLLECTION_CREATE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
		| 'COLLECTION_FOLDER_DELETE'
		| 'COLLECTION_DELETE'
		| 'COLLECTION_MANAGE_CARDS'
		| 'COLLECTION_MANAGE_SETTINGS'
		| 'COLLECTION_MANAGE_PERMISSIONS'
		| 'COLLECTION_VIEW_USER_ANALYTICS'
		| 'COLLECTION_VIEW_CARD_ANALYTICS'
		| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
		| 'COLLECTION_MANAGE_TAGS'
		| 'COLLECTION_MANAGE_TEMPLATES'
		| 'GROUP_DELETE'
		| 'GROUP_MANAGE'
		| 'KT_DELETE'
		| 'KT_EDIT'
		| 'KT_MANAGE_PERMISSIONS'
		| 'KT_VIEW'
		| 'PAGE_DELETE'
		| 'PAGE_EDIT'
		| 'PAGE_MANAGE_PERMISSIONS'
		| 'PAGE_VIEW'
		| 'SOURCE_DELETE'
		| 'SOURCE_MANAGE'
		| 'SOURCE_VIEW'
		| 'WS_CREATE_AGENTS'
		| 'WS_CREATE_COLLECTIONS'
		| 'WS_CREATE_GROUPS'
		| 'WS_CREATE_KTS'
		| 'WS_CREATE_PAGES'
		| 'WS_CREATE_SOURCES'
		| 'WS_CREATE_WORKSPACES'
		| 'WS_MANAGE_ALL_AGENTS'
		| 'WS_MANAGE_ALL_COLLECTIONS'
		| 'WS_MANAGE_ALL_GROUPS'
		| 'WS_MANAGE_ALL_KTS'
		| 'WS_MANAGE_ALL_PAGES'
		| 'WS_MANAGE_ALL_SOURCES'
		| 'WS_MANAGE_APPS_INTS'
		| 'WS_MANAGE_ASSIST'
		| 'WS_MANAGE_BILLING'
		| 'WS_MANAGE_HRIS'
		| 'WS_MANAGE_SSO'
		| 'WS_MANAGE_ROLES'
		| 'WS_MANAGE_USERS'
		| 'WS_MANAGE_SETTINGS'
		| 'WS_VIEW_ANALYTICS'
	>;
	roleType?: 'USER' | 'SYSTEM';
	systemRole?: 'ADMIN' | 'CREATOR' | 'OWNER' | 'VIEWER' | 'EDITOR';
};

export type GuruSampleSourceConfigInput = GuruSourceConfigBaseInput & {
	name?: string;
	description?: string;
	iconUrl?: string;
	iconData?: string;
	iconMediaType?: string;
	type?: 'SAMPLE';
};

export type GuruShareTypeExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	shareType?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
	type?: 'share-type';
};

export type GuruSharedToUserExpressionInput = GuruExpressionBaseInput & {
	email?: string;
	type?: 'shared-to-user';
};

export type GuruSlackSourceConfigInput = GuruSourceConfigBaseInput & {
	slackTeamName?: string;
	channelId?: string;
	channelName?: string;
	excludeBotMessages?: boolean;
	isPrivateChannel?: boolean;
	useTopMessageAsTitle?: boolean;
	description?: string;
	type?: 'SLACK';
};

export type GuruSlackThreadMessageContextInput =
	GuruExternalChatMessageContextBaseInput & {
		slackTeamId?: string;
		channelId?: string;
		threadTs?: string;
		passiveMode?: boolean;
		messageTs?: string;
		isDM?: boolean;
		type?: 'slack';
	};

export type GuruSortInput = {
	type?:
		| 'lastModified'
		| 'lastModifiedBy'
		| 'boardCount'
		| 'verificationState'
		| 'copyCount'
		| 'viewCount'
		| 'favoriteCount'
		| 'followerCount'
		| 'dateCreated'
		| 'verificationInterval'
		| 'verifier'
		| 'owner'
		| 'originalOwner'
		| 'lastVerifiedBy'
		| 'lastVerified'
		| 'verificationReason'
		| 'popularity'
		| 'unverifiedViewsCopies'
		| 'nextVerificationDate'
		| 'collection'
		| 'title'
		| 'followedDate'
		| 'pendingAutoArchive'
		| 'relevancy'
		| 'verification_state'
		| 'last_ver_action_date'
		| 'last_ver_action_type';
	dir?: 'ASC' | 'DESC';
};

export type GuruSourceInput = {
	name?: string;
	permissions?: Array<
		| 'AGENT_DELETE'
		| 'AGENT_MANAGE_ALL_AUTOMATIONS'
		| 'AGENT_MANAGE_OWN_AUTOMATIONS'
		| 'AGENT_MANAGE_PERMISSIONS'
		| 'AGENT_MANAGE_QUESTIONS'
		| 'AGENT_MANAGE_SETTINGS'
		| 'AGENT_VIEW'
		| 'AGENT_VIEW_ANALYTICS'
		| 'AGENT_VERIFY_SOURCES'
		| 'COLLECTION_VIEW'
		| 'COLLECTION_CARD_VERIFY'
		| 'COLLECTION_CREATE_DRAFTS'
		| 'COLLECTION_PUBLISH'
		| 'COLLECTION_CARD_COMMENT'
		| 'COLLECTION_CARD_UNVERIFY'
		| 'COLLECTION_MANAGE_CARD_SETTINGS'
		| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
		| 'COLLECTION_ANNOUNCEMENT'
		| 'COLLECTION_CARD_ARCHIVE'
		| 'COLLECTION_CARD_DELETE'
		| 'COLLECTION_CREATE_DRAFT_EXISTING'
		| 'COLLECTION_CREATE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDERS'
		| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
		| 'COLLECTION_FOLDER_DELETE'
		| 'COLLECTION_DELETE'
		| 'COLLECTION_MANAGE_CARDS'
		| 'COLLECTION_MANAGE_SETTINGS'
		| 'COLLECTION_MANAGE_PERMISSIONS'
		| 'COLLECTION_VIEW_USER_ANALYTICS'
		| 'COLLECTION_VIEW_CARD_ANALYTICS'
		| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
		| 'COLLECTION_MANAGE_TAGS'
		| 'COLLECTION_MANAGE_TEMPLATES'
		| 'GROUP_DELETE'
		| 'GROUP_MANAGE'
		| 'KT_DELETE'
		| 'KT_EDIT'
		| 'KT_MANAGE_PERMISSIONS'
		| 'KT_VIEW'
		| 'PAGE_DELETE'
		| 'PAGE_EDIT'
		| 'PAGE_MANAGE_PERMISSIONS'
		| 'PAGE_VIEW'
		| 'SOURCE_DELETE'
		| 'SOURCE_MANAGE'
		| 'SOURCE_VIEW'
		| 'WS_CREATE_AGENTS'
		| 'WS_CREATE_COLLECTIONS'
		| 'WS_CREATE_GROUPS'
		| 'WS_CREATE_KTS'
		| 'WS_CREATE_PAGES'
		| 'WS_CREATE_SOURCES'
		| 'WS_CREATE_WORKSPACES'
		| 'WS_MANAGE_ALL_AGENTS'
		| 'WS_MANAGE_ALL_COLLECTIONS'
		| 'WS_MANAGE_ALL_GROUPS'
		| 'WS_MANAGE_ALL_KTS'
		| 'WS_MANAGE_ALL_PAGES'
		| 'WS_MANAGE_ALL_SOURCES'
		| 'WS_MANAGE_APPS_INTS'
		| 'WS_MANAGE_ASSIST'
		| 'WS_MANAGE_BILLING'
		| 'WS_MANAGE_HRIS'
		| 'WS_MANAGE_SSO'
		| 'WS_MANAGE_ROLES'
		| 'WS_MANAGE_USERS'
		| 'WS_MANAGE_SETTINGS'
		| 'WS_VIEW_ANALYTICS'
	>;
	id?: string;
	definition?: GuruSourceDefinitionInput;
	iconUrl?: string;
	lastSyncedDate?: string;
	statusReason?:
		| 'INVALID_AUTHENTICATION'
		| 'UNAUTHORIZED'
		| 'NO_API_ACCESS'
		| 'TARGET_INACCESSIBLE'
		| 'TOO_LARGE'
		| 'TARGET_INSECURE'
		| 'AUTH_EXPIRED'
		| 'MISSING_FEATURE'
		| 'API_ERROR'
		| 'NO_ADMIN'
		| 'API_TIMEOUT'
		| 'API_INTERRUPTED'
		| 'PARSING_ERROR'
		| 'EXTRACTION_ERROR'
		| 'HOMEBOARD_IMPORT_FAILED'
		| 'JOB_TIMEOUT'
		| 'UNKNOWN_ERROR';
	lastSyncAttempt?: string;
	syncStatus?: 'SYNCING' | 'SYNCED' | 'FAILED' | 'INVALID';
	connectionId?: string;
	sourceObjectTypes?: Array<GuruObjectTypeInput>;
	connectionName?: string;
	objectSyncs?: Array<GuruSourceObjectSyncInput>;
	useSourceNativePermissions?: boolean;
	mergeIssues?: Array<GuruLinkedAccountIssueInput>;
	accessInfo?: Array<GuruUserGroupAccessInput>;
	noStatusTracking?: boolean;
	permissionedObjectTags?: Array<GuruPermissionedObjectTagInput>;
	remoteObjectSyncs?: Array<GuruRemoteSourceObjectSyncInput>;
	createdBy?: GuruUserInput;
	description?: string;
	config?: GuruSourceConfigInput;
	team?: GuruTeamInput;
	applicationId?: string;
};

export type GuruSourceApplicationSpecificationInput = {
	application?: GuruApplicationInput;
	permissionedObjectTags?: Array<GuruPermissionedObjectTagInput>;
};

export type GuruSourceConfigInput =
	| GuruCustomSourceConfigInput
	| GuruFileUploadSourceConfigInput
	| GuruGSheetSourceConfigInput
	| GuruGoogleDriveSourceConfigInput
	| GuruGoogleDriveV2SourceConfigInput
	| GuruGuruIPaasSourceConfigInput
	| GuruKnowledgeAgentFilesSourceConfigInput
	| GuruMergeCRMSourceConfigInput
	| GuruMergeFileStorageSourceConfigInput
	| GuruMergeTicketingSourceConfigInput
	| GuruSampleSourceConfigInput
	| GuruSlackSourceConfigInput;

export type GuruSourceConfigBaseInput = {
	type:
		| 'GOOGLE_DRIVE'
		| 'GOOGLE_DRIVE_V2'
		| 'SLACK'
		| 'CUSTOM'
		| 'GURU_IPAAS'
		| 'GSHEET'
		| 'MERGE_FILE'
		| 'MERGE_TICKET'
		| 'MERGE_CRM'
		| 'FILE_UPLOAD'
		| 'KNOWLEDGE_AGENT_FILES'
		| 'SAMPLE';
};

export type GuruSourceCustomFieldExpressionInput = GuruExpressionBaseInput & {
	op?:
		| 'EQUALS'
		| 'NOT_EQUALS'
		| 'LESS_THAN'
		| 'LESS_THAN_OR_EQUAL'
		| 'GREATER_THAN'
		| 'GREATER_THAN_OR_EQUAL'
		| 'IN'
		| 'CONTAINS'
		| 'LT_DAYS_FROM_NOW'
		| 'GT_DAYS_FROM_NOW'
		| 'LTE_DAYS_FROM_NOW'
		| 'GTE_DAYS_FROM_NOW';
	fieldId?: string;
	fieldValue?: string;
	type?: 'sourceCustomField';
};

export type GuruSourceDefinitionInput = {
	name?: string;
	id?: string;
	type?: string;
	iconUrl?: string;
	category?: string;
	configType?:
		| 'GOOGLE_DRIVE'
		| 'GOOGLE_DRIVE_V2'
		| 'SLACK'
		| 'CUSTOM'
		| 'GURU_IPAAS'
		| 'GSHEET'
		| 'MERGE_FILE'
		| 'MERGE_TICKET'
		| 'MERGE_CRM'
		| 'FILE_UPLOAD'
		| 'KNOWLEDGE_AGENT_FILES'
		| 'SAMPLE';
	availability?: 'NONE' | 'GENERAL' | 'TEAM';
	requestAccess?: boolean;
	manualSyncAllowed?: boolean;
	supportsDynamicDisplayProperties?: boolean;
	description?: string;
	config?: GuruSourceDefinitionConfigInput;
};

export type GuruSourceDefinitionConfigInput = {
	discriminatorType?: string;
	mergeDevIntegrationName?: string;
	ipaasIntegrationId?: string;
	useSourceNameForFacet?: boolean;
	modelNames?: Record<string, string>;
	customDataStrategy?: 'REMOTE_DATA' | 'REMOTE_FIELDS';
	supportsSourceNativePermissions?: boolean;
	sourceNativePermissionsRequireAdmin?: boolean;
	enableOcr?: boolean;
};

export type GuruSourceDocumentInput = GuruDocumentBaseInput & {
	source?: GuruSourceInput;
	userAllowedToVerify?: boolean;
	documentType?: 'SOURCE';
};

export type GuruSourceFilterInput = {
	objectTypeId?: string;
	filterQuery?: GuruExpressionInput;
};

export type GuruSourceObjectSyncInput = {
	objectType?: GuruObjectTypeInput;
	lastSyncedDate?: string;
	statusReason?:
		| 'INVALID_AUTHENTICATION'
		| 'UNAUTHORIZED'
		| 'NO_API_ACCESS'
		| 'TARGET_INACCESSIBLE'
		| 'TOO_LARGE'
		| 'TARGET_INSECURE'
		| 'AUTH_EXPIRED'
		| 'MISSING_FEATURE'
		| 'API_ERROR'
		| 'NO_ADMIN'
		| 'API_TIMEOUT'
		| 'API_INTERRUPTED'
		| 'PARSING_ERROR'
		| 'EXTRACTION_ERROR'
		| 'HOMEBOARD_IMPORT_FAILED'
		| 'JOB_TIMEOUT'
		| 'UNKNOWN_ERROR';
	lastSyncAttempt?: string;
	syncStatus?: 'SYNCING' | 'SYNCED' | 'FAILED' | 'INVALID';
	indexedPercentage?: number;
	lastSyncStatus?: 'SYNCING' | 'SYNCED' | 'FAILED' | 'INVALID';
	lastStatusReason?:
		| 'INVALID_AUTHENTICATION'
		| 'UNAUTHORIZED'
		| 'NO_API_ACCESS'
		| 'TARGET_INACCESSIBLE'
		| 'TOO_LARGE'
		| 'TARGET_INSECURE'
		| 'AUTH_EXPIRED'
		| 'MISSING_FEATURE'
		| 'API_ERROR'
		| 'NO_ADMIN'
		| 'API_TIMEOUT'
		| 'API_INTERRUPTED'
		| 'PARSING_ERROR'
		| 'EXTRACTION_ERROR'
		| 'HOMEBOARD_IMPORT_FAILED'
		| 'JOB_TIMEOUT'
		| 'UNKNOWN_ERROR';
	tagConfig?: GuruObjectTagConfigInput;
	lastSyncCompleted?: string;
	objectCount?: number;
	failedObjectCount?: number;
	downloadedObjectCount?: number;
};

export type GuruStatsInput =
	| GuruCollectionCardCountInput
	| GuruCollectionTrustScoreInput
	| GuruTeamCardCountInput
	| GuruTeamTrustScoreInput;

export type GuruStatsBaseInput = {
	type:
		| 'team-card-count'
		| 'team-trust-score'
		| 'collection-trust-score'
		| 'card-count';
};

/** Information about the Tag and its Category */
export type GuruTagInput = {
	/** The name of the Tag */
	value?: string;
	/** The ID of the Tag */
	id?: string;
	/** The number of cards associated with this Tag */
	numberOfCards?: number;
	/** If the tag belongs to a category, this is the ID for the category */
	categoryId?: string;
	/** If the tag belongs to a category, this is the name for the category */
	categoryName?: string;
};

export type GuruTagCategoryExistsExpressionInput = GuruExpressionBaseInput & {
	op?: 'EXISTS' | 'NOTEXISTS';
	ids?: Array<string>;
	type?: 'tagcategory';
};

export type GuruTagExistsExpressionInput = GuruExpressionBaseInput & {
	op?: 'EXISTS' | 'NOTEXISTS';
	ids?: Array<string>;
	type?: 'tag';
};

export type GuruTeamInput = {
	/** Team Name */
	name?: string;
	/** ID of the fact */
	id?: string;
	currentUserIsMember?: boolean;
	billableUsers?: number;
	totalUsers?: number;
	teamDomains?: Array<GuruTeamDomainInput>;
	slackCommandState?: string;
	clearProfilePic?: boolean;
	defaultGroup?: GuruUserGroupInput;
	defaultUserType?: 'FREE_CORE' | 'CORE';
	trialExpirationDate?: string;
	fileSharingDisabled?: boolean;
	collectionCreated?: boolean;
	teamCreationToken?: string;
	cardsCreated?: number;
	topLevelOrganizationId?: string;
	numberOfCollections?: number;
	numberOfOrgSharedCollections?: number;
	allMembersGroupId?: string;
	/** Indicates if the fact has been deleted */
	deleted?: boolean;
	edition?: GuruTeamEditionInput;
	/** Domain */
	domain?: string;
	description?: string;
	status?: 'ACTIVE' | 'DORMANT' | 'LOCKED' | 'EXPIRED' | 'LOCKED_PAY';
	organization?: GuruOrganizationInput;
	/** Date the team was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string;
	profilePicUrl?: string;
	userRole?: string;
	useCase?: string;
	/** Team Company Name */
	companyName?: string;
};

export type GuruTeamCardCountInput = GuruStatsBaseInput & {
	count?: number;
	type?: 'team-card-count';
};

export type GuruTeamDomainInput = {
	verified?: boolean;
	capture?: boolean;
	domain?: string;
	verificationCode?: string;
};

export type GuruTeamEditionInput = {
	adminOverrides?: Record<string, string>;
	name?: string;
	key?: string;
	id?: string;
	usage?: Record<string, number>;
	features?: Record<string, string>;
	code?: string;
};

export type GuruTeamTrustScoreInput = GuruStatsBaseInput & {
	trustedCount?: number;
	needsVerificationCount?: number;
	type?: 'team-trust-score';
};

export type GuruTitleExpressionInput = GuruExpressionBaseInput & {
	value?: string;
	op?: 'IS' | 'CONTAINS' | 'NOTCONTAINS' | 'STARTSWITH' | 'ENDSWITH';
	type?: 'title';
};

export type GuruTopPerformersExpressionInput = GuruExpressionBaseInput & {
	type?: 'topPerformers';
};

export type GuruTrustStateExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	verificationState?:
		| 'TRUSTED'
		| 'STALE'
		| 'NEEDS_VERIFICATION'
		| 'SYNCED_NO_VERIFICATION'
		| 'NONE';
	type?: 'trust-state';
};

export type GuruUnverifiableCardExpressionInput = GuruExpressionBaseInput & {
	type?: 'unverifiable';
};

export type GuruUseCaseInput = {
	/** A description of this use case */
	description?: string;
};

export type GuruUserInput = {
	/** The identifier of this User */
	id?: string;
	/** The user's first name */
	firstName: string;
	/** The user's last name */
	lastName: string;
	/** The status of a User can be ACTIVE or PENDING. The User must verify their email address to be considered ACTIVE. */
	status?: 'ACTIVE' | 'PENDING';
	/** The user's email address */
	email: string;
	userProfile?: GuruUserProfileInput;
	/** The profile picture url for the user */
	profilePicUrl?: string;
	joinedDate?: string;
	extendedInfo?: GuruUserExtendedInfoInput;
	userType?: 'USER' | 'KNOWLEDGE_AGENT';
};

export type GuruUserCollaboratorInput = GuruCardCollaboratorBaseInput & {
	user: GuruUserInput;
	type?: 'user';
};

export type GuruUserCollaboratorExpressionInput = GuruExpressionBaseInput & {
	id?: string;
	op?: 'EQ';
	type?: 'user-collaborator';
};

export type GuruUserExtendedInfoInput = GuruKnowledgeAgentExtendedInfoInput;

export type GuruUserExtendedInfoBaseInput = {
	type: 'knowledge-agent';
};

export type GuruUserGroupInput = {
	/** Group Name */
	name?: string;
	/** ID of the group */
	id?: string;
	members?: Array<GuruUserGroupMemberInput>;
	role?: 'ADMIN' | 'AUTHOR' | 'MEMBER' | 'COLL_ADMIN';
	team?: GuruTeamInput;
	/** Date the group was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string;
	expertIdRank?: number;
	numberOfCardsAsVerifier?: number;
	managedByScim?: boolean;
	groupIdentifier?: string;
	numberOfMembers?: number;
	modifiable?: boolean;
	userModifiable?: boolean;
	singleUser?: boolean;
};

export type GuruUserGroupAccessInput = {
	objectRole?: GuruRoleInput;
	groupId?: string;
	role?: 'AUTHOR' | 'MEMBER' | 'COLL_ADMIN';
	group?: GuruUserGroupInput;
	groupName?: string;
};

export type GuruUserGroupCollaboratorInput = GuruCardCollaboratorBaseInput & {
	userGroup?: GuruUserGroupInput;
	type?: 'user-group';
};

export type GuruUserGroupMemberInput = {
	/** ID of the group member */
	id?: string;
	user: GuruUserInput;
	/** Date the group member was added to the group. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string;
	managedByScim?: boolean;
};

export type GuruUserGroupVerifierInput = GuruCardVerifierBaseInput & {
	userGroup?: GuruUserGroupInput;
	type?: 'user-group';
};

/** Specifies additional information about a Guru User */
export type GuruUserProfileInput = {
	/** The level at which the user operates in their current role */
	roleLevel?: string;
	/** Describes different ways the user intends to use Guru */
	useCaseList?: Array<GuruUseCaseInput>;
	/** The functional role a Guru user performs on their team */
	role?: string;
};

export type GuruUserVerifierInput = GuruCardVerifierBaseInput & {
	user: GuruUserInput;
	type?: 'user';
};

export type GuruUserVerifierExpressionInput = GuruExpressionBaseInput & {
	op?: 'EQ' | 'NE';
	email?: string;
	type?: 'user-verifier';
};

export type GuruVerificationModificationTypeExpressionInput =
	GuruExpressionBaseInput & {
		op?: 'EQ';
		verificationModificationType?: 'AUTOMATION' | 'USER';
		type?: 'verification-modification-type';
	};

export type GuruVerificationTypeExpressionInput = GuruExpressionBaseInput & {
	verificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
	type?: 'verification-type';
};

export type GuruWebDocumentInput = GuruDocumentBaseInput & {
	webSearchIconUrl?: string;
	documentType?: 'WEB';
};

export type GuruWebSearchSiteInput = {
	description?: string;
	site?: string;
};

export type GuruAbsoluteDateExpression = GuruExpressionBase & {
	value?: string | null;
	field?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruAnnouncementExtraDetails = GuruExtraDetailsModelBase & {
	announcementId?: string | null;
	type?: string | null;
};

export type GuruAnnouncementInsightSummary = {
	announcement?: GuruKnowledgeAlert | null;
	readCount?: number | null;
	unreadCount?: number | null;
	currentUserReadDate?: string | null;
	readUsers?: Array<GuruAnnouncementUser> | null;
	currentUserAnnouncementUser?: boolean | null;
	unopenedCount?: number | null;
	openedCount?: number | null;
};

export type GuruAnnouncementUser = {
	announcementViewedAt?: string | null;
	announcementReadAt?: string | null;
	/** The identifier of this User */
	id?: string | null;
	/** The user's first name */
	firstName?: string | null;
	/** The user's last name */
	lastName?: string | null;
	/** The status of a User can be ACTIVE or PENDING. The User must verify their email address to be considered ACTIVE. */
	status?: string | null;
	/** The user's email address */
	email?: string | null;
	userProfile?: GuruUserProfile | null;
	/** The profile picture url for the user */
	profilePicUrl?: string | null;
	joinedDate?: string | null;
	extendedInfo?: GuruUserExtendedInfo | null;
	userType?: string | null;
};

export type GuruAnswer = {
	answer?: string | null;
	answerId?: string | null;
	sources?: Array<GuruDocument> | null;
	latestFeedback?: string | null;
	asker?: GuruUser | null;
	answerDate?: string | null;
	status?: string | null;
	question?: string | null;
	linkedQuestion?: GuruCard | null;
	linkedQuestionAssignee?: GuruCardVerifier | null;
	answered?: boolean | null;
	previewAnswerId?: string | null;
	answerer?: GuruUser | null;
	searchAssistant?: GuruKnowledgeAgent | null;
	canEdit?: boolean | null;
	answerExplanation?: GuruAnswerExplanation | null;
	lastModified?: string | null;
	deleted?: boolean | null;
	chatThreadId?: string | null;
	suggestedQuestions?: GuruSuggestedQuestions | null;
	restrictions?: Array<string> | null;
	externalUrl?: string | null;
	threadType?: string | null;
	classification?: string | null;
	skill?: GuruKnowledgeAgentSkill | null;
	evaluationStatus?: GuruAnswerEvaluationStatus | null;
	effectiveQuestion?: string | null;
};

export type GuruAnswerEvaluationStatus = {
	state?: string | null;
	evaluationId?: string | null;
};

export type GuruAnswerExplanation = {
	searchTerms?: Array<string> | null;
	explanation?: string | null;
	relevantSources?: Array<GuruDocument> | null;
	searchCriteria?: GuruSearchQuerySpec | null;
};

export type GuruApplication = {
	name?: string | null;
	id?: string | null;
	source?: GuruSource | null;
	objectTypes?: Array<GuruObjectType> | null;
	relationships?: Array<GuruRelationship> | null;
};

export type GuruAuthorsFacet = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
};

export type GuruAutoArchivedExpression = GuruExpressionBase & {
	op?: string | null;
	type?: string | null;
};

export type GuruBoard = {
	/** The ID of the Board Group that this Board belongs to */
	boardGroupId?: string | null;
	/** Boolean flag if this Board has been removed */
	removed?: boolean | null;
	/** The ID of the directory */
	id?: string | null;
	/** The date that the directory was last modified */
	lastModified?: string | null;
	lastModifiedBy?: GuruUser | null;
	/** An optional short description of the directory */
	description?: string | null;
	collection?: GuruCollectionModel | null;
	/** The title of the directory */
	title?: string | null;
	/** The slug is the URL address to the directory */
	slug?: string | null;
	/** When this directory has been favorited by the current user */
	favoritedDate?: string | null;
	/** Returns the groups that a directory is shared with */
	groupsSharedWith?: Array<string> | null;
	/** Whether this board has been favorited by the current user */
	favorited?: boolean | null;
	/** The number of cards in the directory */
	numberOfFacts?: number | null;
};

export type GuruBoardIdExpression = GuruExpressionBase & {
	op?: string | null;
	ids?: Array<string> | null;
	type?: string | null;
};

export type GuruBoardPermission = {
	id?: string | null;
	type?: string | null;
	role?: string | null;
	group?: GuruUserGroup | null;
};

export type GuruBoardPermissions = {
	permissions?: Array<GuruBoardPermission> | null;
	boardId?: string | null;
	boardSlug?: string | null;
	boardTitle?: string | null;
};

export type GuruBulkOperationResponse = {
	id?: string | null;
	statusCode?: number | null;
	items?: Array<GuruBulkOperationResponseItem> | null;
	responseMessage?: string | null;
};

export type GuruBulkOperationResponseItem = {
	url?: string | null;
	statusCode?: number | null;
	itemId?: string | null;
	responseMessage?: string | null;
};

/** The Card is the basic unit of knowledge in Guru */
export type GuruCard = {
	permissions?: Array<string> | null;
	/** ID of the Card */
	id?: string | null;
	/** The Card's HTML or Markdown content */
	content?: string | null;
	owner?: GuruUser | null;
	/** Date the Card was last modified */
	lastModified?: string | null;
	/** Current version of the Card. As the card gets updated and revised, the version number will increase. */
	version?: number | null;
	/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
	verificationState?: string | null;
	/** Reason this card needs verification. UPDATE if this card was updated by a user that is not the verifier. NEW_VERIFIER if this card was assigned to a new verifier but has not yet been verified. This value will only be present if the verification state is NEEDS_VERIFICATION */
	verificationReason?: string | null;
	lastModifiedBy?: GuruUser | null;
	lastVerifiedBy?: GuruUser | null;
	/** Returns Tag objects associated with this card */
	tags?: Array<GuruTag> | null;
	collection?: GuruCollectionModel | null;
	/** Date the Card was created */
	dateCreated?: string | null;
	/** Date the Card was last verified */
	lastVerified?: string | null;
	/** The title of the Card */
	preferredPhrase?: string | null;
	/** The slug is the URL address to the card */
	slug?: string | null;
	/** Returns Board objects that this card appears on */
	boards?: Array<GuruBoard> | null;
	/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
	shareStatus?: string | null;
	/** Flag for enabling card verification on save */
	suppressVerification?: boolean | null;
	/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
	verificationInterval?: number | null;
	/** Users/Groups that are responsible for verifying this card */
	verifiers?: Array<GuruCardVerifier> | null;
	/** Whether the card's verification date is ABSOLUTE or RELATIVE */
	verificationType?: string | null;
	/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
	collaborators?: Array<GuruCardCollaborator> | null;
	/** Date when this card has been favorited by the current user */
	favoritedDate?: string | null;
	lastVerificationModifiedByType?: string | null;
	lastVerificationNotes?: string | null;
	lastVerificationActionDate?: string | null;
	lastVerificationConfidenceScore?: number | null;
	publicLinkAllowed?: boolean | null;
	/** Indicates if the Card has been archived */
	archived?: boolean | null;
	/** Next date that this Card needs verification dependent on verification interval */
	nextVerificationDate?: string | null;
	originalOwner?: GuruUser | null;
	/** Last time the card was viewed */
	lastViewed?: string | null;
	/** Whether this card has been favorited by the current user */
	favorited?: boolean | null;
	/** Attachments to the card */
	attachments?: Array<GuruCardAttachment> | null;
	verificationReasons?: Array<string> | null;
	verificationInitiator?: GuruUser | null;
	/** Number of comments on the card */
	commentCount?: number | null;
	cardInfo?: GuruCardInfo | null;
	syncInfo?: GuruCardSyncInfo | null;
	/** Date corresponding to the action that unverified the card */
	verificationInitiationDate?: string | null;
	/** ID of the template from which this card was created if applicable */
	cardTemplateId?: string | null;
	/** The number of folders this card is in */
	folderCount?: number | null;
	answerId?: string | null;
	/** A flag to indicate if comments are allowed on this Card */
	commentsEnabled?: boolean | null;
	/** A flag to indicate if this unverified card is currently in an auto archive queue */
	pendingAutoArchive?: boolean | null;
	/** A flag to indicate if the changes are only updating the settings of the card */
	settingsUpdate?: boolean | null;
	qualityCheckAllowed?: boolean | null;
	cardType?: string | null;
};

/** Information about attachments within a Card. */
export type GuruCardAttachment = {
	/** The ID of the CardAttachment */
	id?: string | null;
	/** The attached file's size in bytes */
	size?: number | null;
	/** The attached file's extension */
	extension?: string | null;
	mimetype?: string | null;
	/** The file name and extension */
	filename?: string | null;
	document?: GuruDocument | null;
	/** Link to where the uploaded file is hosted in Guru's servers */
	link?: string | null;
	/** Link to where the thumbnail for the uploaded file is hosted in Guru's servers */
	thumbnailLink?: string | null;
	previewable?: boolean | null;
};

export type GuruCardAttachmentDocument = GuruDocumentBase & {
	size?: number | null;
	extension?: string | null;
	mimetype?: string | null;
	previewable?: boolean | null;
	documentType?: string | null;
};

export type GuruCardCollaborator =
	| GuruUserCollaborator
	| GuruUserGroupCollaborator;

export type GuruCardCollaboratorBase = {
	/** The ID (email address or group ID) of the collaborator */
	id?: string | null;
	/** Date the collaborator was created */
	dateCreated?: string | null;
	removed?: boolean | null;
	type?: string | null;
};

export type GuruCardComment = {
	/** ID of the comment */
	id?: string | null;
	/** Status of the comment */
	status?: string | null;
	/** Number of total replies on the comment */
	totalReplies?: number | null;
	/** The most recent replies to the comment. If the totalReplies property is greater than the number of replies in this list, additional replies can be found through the Get Replies endpoint. */
	replies?: Array<GuruCardCommentReply> | null;
	extraDetailsModel?: GuruExtraDetailsModel | null;
	/** Comment content (max length: 2500 characters) */
	content?: string | null;
	owner?: GuruUser | null;
	/** Date the comment was last modified. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	lastModified?: string | null;
	/** Indicates if the comment has been deleted */
	deleted?: boolean | null;
	/** Date the comment was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	reactions?: Array<GuruReactionDetail> | null;
};

export type GuruCardCommentReply = {
	/** ID of the comment reply */
	id?: string | null;
	/** Comment content (max length: 2500 characters) */
	content?: string | null;
	owner?: GuruUser | null;
	/** Date the comment was last modified. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	lastModified?: string | null;
	/** Indicates if the comment has been deleted */
	deleted?: boolean | null;
	/** Date the comment was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	reactions?: Array<GuruReactionDetail> | null;
};

export type GuruCardCommentResult = {
	card?: GuruCardReference | null;
	/** ID of the comment */
	id?: string | null;
	/** Status of the comment */
	status?: string | null;
	/** Number of total replies on the comment */
	totalReplies?: number | null;
	/** The most recent replies to the comment. If the totalReplies property is greater than the number of replies in this list, additional replies can be found through the Get Replies endpoint. */
	replies?: Array<GuruCardCommentReply> | null;
	extraDetailsModel?: GuruExtraDetailsModel | null;
	/** Comment content (max length: 2500 characters) */
	content?: string | null;
	owner?: GuruUser | null;
	/** Date the comment was last modified. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	lastModified?: string | null;
	/** Indicates if the comment has been deleted */
	deleted?: boolean | null;
	/** Date the comment was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	reactions?: Array<GuruReactionDetail> | null;
};

export type GuruCardDocument = GuruDocumentBase & {
	userAllowedToVerify?: boolean | null;
	/** ID of the Card */
	id?: string | null;
	/** The Card's HTML or Markdown content */
	content?: string | null;
	/** Date the Card was last modified */
	lastModified?: string | null;
	/** Current version of the Card. As the card gets updated and revised, the version number will increase. */
	version?: number | null;
	/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
	verificationState?: string | null;
	lastVerifiedBy?: GuruUser | null;
	/** Date the Card was created */
	dateCreated?: string | null;
	/** Date the Card was last verified */
	lastVerified?: string | null;
	permissions?: Array<string> | null;
	owner?: GuruUser | null;
	/** Reason this card needs verification. UPDATE if this card was updated by a user that is not the verifier. NEW_VERIFIER if this card was assigned to a new verifier but has not yet been verified. This value will only be present if the verification state is NEEDS_VERIFICATION */
	verificationReason?: string | null;
	lastModifiedBy?: GuruUser | null;
	/** Returns Tag objects associated with this card */
	tags?: Array<GuruTag> | null;
	collection?: GuruCollectionModel | null;
	/** The slug is the URL address to the card */
	slug?: string | null;
	/** Returns Board objects that this card appears on */
	boards?: Array<GuruBoard> | null;
	/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
	shareStatus?: string | null;
	/** Flag for enabling card verification on save */
	suppressVerification?: boolean | null;
	/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
	verificationInterval?: number | null;
	/** Users/Groups that are responsible for verifying this card */
	verifiers?: Array<GuruCardVerifier> | null;
	/** Whether the card's verification date is ABSOLUTE or RELATIVE */
	verificationType?: string | null;
	/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
	collaborators?: Array<GuruCardCollaborator> | null;
	/** Date when this card has been favorited by the current user */
	favoritedDate?: string | null;
	publicLinkAllowed?: boolean | null;
	/** Indicates if the Card has been archived */
	archived?: boolean | null;
	/** Next date that this Card needs verification dependent on verification interval */
	nextVerificationDate?: string | null;
	originalOwner?: GuruUser | null;
	/** Last time the card was viewed */
	lastViewed?: string | null;
	/** Whether this card has been favorited by the current user */
	favorited?: boolean | null;
	/** Attachments to the card */
	attachments?: Array<GuruCardAttachment> | null;
	verificationReasons?: Array<string> | null;
	verificationInitiator?: GuruUser | null;
	/** Number of comments on the card */
	commentCount?: number | null;
	cardInfo?: GuruCardInfo | null;
	syncInfo?: GuruCardSyncInfo | null;
	/** Date corresponding to the action that unverified the card */
	verificationInitiationDate?: string | null;
	/** ID of the template from which this card was created if applicable */
	cardTemplateId?: string | null;
	/** The number of folders this card is in */
	folderCount?: number | null;
	answerId?: string | null;
	/** A flag to indicate if comments are allowed on this Card */
	commentsEnabled?: boolean | null;
	/** A flag to indicate if this unverified card is currently in an auto archive queue */
	pendingAutoArchive?: boolean | null;
	/** A flag to indicate if the changes are only updating the settings of the card */
	settingsUpdate?: boolean | null;
	qualityCheckAllowed?: boolean | null;
	cardType?: string | null;
	documentType?: string | null;
};

export type GuruCardInfo = {
	boards?: Array<GuruBoard> | null;
	analytics?: Record<string, number> | null;
	membersWithCardView?: number | null;
	membersWithoutCardView?: number | null;
};

/** A lightweight reference to a Card, carrying only its identity fields. */
export type GuruCardReference = {
	/** ID of the Card */
	id?: string | null;
	/** The title of the Card */
	preferredPhrase?: string | null;
	/** The slug is the URL address to the card */
	slug?: string | null;
};

export type GuruCardSyncInfo = {
	contentSyncType?: string | null;
	lastSyncDate?: string | null;
	externalUrl?: string | null;
	lastUpdateDate?: string | null;
};

export type GuruCardTemplate = {
	id?: string | null;
	content?: string | null;
	lastModified?: string | null;
	templateTitle?: string | null;
	cardVerifier?: GuruCardVerifier | null;
	createdBy?: GuruUser | null;
	lastModifiedBy?: GuruUser | null;
	jsonContent?: string | null;
	description?: string | null;
	tags?: Array<GuruTag> | null;
	collection?: GuruCollectionModel | null;
	dateCreated?: string | null;
	boards?: Array<GuruFolder> | null;
	shareStatus?: string | null;
	verificationInterval?: number | null;
	cardTitle?: string | null;
	contentSchemaVersion?: string | null;
};

export type GuruCardTemplateExpression = GuruExpressionBase & {
	value?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruCardVerifier = GuruUserGroupVerifier | GuruUserVerifier;

export type GuruCardVerifierBase = {
	/** ID of the verifier */
	id?: string | null;
	/** Date the verifier was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	type?: string | null;
};

export type GuruCardVerifiers = {
	verificationState?: string | null;
	verificationReason?: string | null;
	verifiers?: Array<GuruCardVerifier> | null;
	verificationInitiator?: GuruUser | null;
};

export type GuruChatAskResponse = {
	answer?: string | null;
	chatThreadId?: string | null;
	answerId?: string | null;
	sources?: Array<GuruDocument> | null;
	knowledgeAgent?: GuruKnowledgeAgent | null;
	classification?: string | null;
	turnId?: string | null;
	status?: string | null;
};

export type GuruCollectionCardCount = GuruStatsBase & {
	count?: number | null;
	type?: string | null;
};

export type GuruCollectionFacet = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
	color?: string | null;
};

export type GuruCollectionFilter = {
	filterQuery?: GuruExpression | null;
};

export type GuruCollectionModel = {
	/** Collection Name */
	name?: string | null;
	readOnly?: boolean | null;
	permissions?: Array<string> | null;
	/** ID of the collection */
	id?: string | null;
	/** A hex value for the color of the Collection */
	color?: string | null;
	collectionStats?: GuruCollectionStats | null;
	/** The date that the Collection was last synced from the source */
	lastSyncedDate?: string | null;
	/** The URL where the content of the Collection is being synced from */
	topLevelSyncLocation?: string | null;
	publicCards?: number | null;
	madeByGuru?: boolean | null;
	homeBoardSlug?: string | null;
	defaultVerificationInterval?: number | null;
	defaultVerificationType?: string | null;
	/** Flag for whether this Collection has been deleted */
	deleted?: boolean | null;
	defaultVerifier?: string | null;
	publicCardsEnabled?: boolean | null;
	/** Number of cards in this Collection */
	cards?: number | null;
	/** Collection Description */
	description?: string | null;
	token?: string | null;
	/** Returns all Tag objects associated with this collection */
	tags?: number | null;
	team?: GuruTeam | null;
	/** If this Collection has been synced, this will return the type. Types include: Zendesk, Confluence, Google Drive, and Manual. */
	syncType?: string | null;
	/** Date the collection was created */
	dateCreated?: string | null;
	/** The slug is the URL to get to this Collection */
	slug?: string | null;
	/** The type can be either INTERNAL or EXTERNAL. EXTERNAL indicates that the card is from a synced Collection. */
	collectionType?: string | null;
	syncVerificationEnabled?: boolean | null;
	/** The type can be FRAMEWORK, ONBOARDING, USER or EXTERNAL. */
	collectionTypeDetail?: string | null;
	/** Number of boards in this Collection */
	boards?: number | null;
	verificationInterval?: number | null;
	emoji?: string | null;
};

export type GuruCollectionStats = {
	/** Returns an object that includes the Collection Trust Score, and Card Count of the Collection. */
	stats?: Record<string, GuruStats> | null;
};

export type GuruCollectionTrustScore = GuruStatsBase & {
	trustedCount?: number | null;
	needsVerificationCount?: number | null;
	type?: string | null;
};

export type GuruCommentFromExpression = GuruExpressionBase & {
	op?: string | null;
	email?: string | null;
	type?: string | null;
};

export type GuruCountExpression = GuruExpressionBase & {
	value?: number | null;
	field?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruCustomFieldFacet = {
	id?: string | null;
	fieldName?: string | null;
	hierarchical?: boolean | null;
	values?: Array<GuruCustomFieldValueFacet> | null;
};

export type GuruCustomFieldValueFacet = {
	name?: string | null;
	value?: string | null;
	count?: number | null;
};

export type GuruCustomSourceConfig = GuruSourceConfigBase & {
	name?: string | null;
	description?: string | null;
	iconUrl?: string | null;
	iconData?: string | null;
	iconMediaType?: string | null;
	specification?: GuruSourceApplicationSpecification | null;
	type?: string | null;
};

export type GuruDataMaskConfig = {
	id?: string | null;
	field?: GuruObjectField | null;
	matchPattern?: string | null;
	matchReplacement?: string | null;
};

export type GuruDocument =
	| GuruCardAttachmentDocument
	| GuruCardDocument
	| GuruMcpDocument
	| GuruSourceDocument
	| GuruWebDocument;

export type GuruDocumentBase = {
	id?: string | null;
	content?: string | null;
	lastModified?: string | null;
	version?: number | null;
	deleted?: boolean | null;
	verificationState?: string | null;
	lastVerifiedBy?: GuruUser | null;
	url?: string | null;
	title?: string | null;
	dateCreated?: string | null;
	lastVerified?: string | null;
	inaccessibleToAsker?: boolean | null;
	inaccessible?: boolean | null;
	latestVersion?: number | null;
	includedInPrompt?: boolean | null;
	lastVerificationModifiedByType?: string | null;
	lastVerificationNotes?: string | null;
	lastVerificationActionDate?: string | null;
	lastVerificationConfidenceScore?: number | null;
	documentType?: string | null;
};

export type GuruDocumentSearchResponse = {
	total?: number | null;
	facets?: GuruSearchFacets | null;
	documents?: Array<GuruDocument> | null;
};

export type GuruDraftCommentReplySource = {
	draftId?: string | null;
	draftCommentId?: string | null;
	draftCommentReplyId?: string | null;
};

export type GuruDraftCommentSource = {
	draftId?: string | null;
	draftCommentId?: string | null;
};

export type GuruEffectivePermissions = {
	owner?: GuruUser | null;
	collectionAccess?: Array<GuruUserGroupAccess> | null;
	boardPermissions?: Array<GuruBoardPermissions> | null;
	collectionModel?: GuruCollectionModel | null;
	cardCollaborators?: Array<GuruUserGroupCollaborator> | null;
};

export type GuruEvent = {
	/** Properties related to event */
	properties?: Record<string, Record<string, GuruJsonValue>> | null;
	/** Id of event. IDs are formatted like this: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx */
	id?: string | null;
	type?: string | null;
	/** Timestamp of event. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	eventDate?: string | null;
	/** Event type */
	eventType?: string | null;
	/** Email of user */
	user?: string | null;
};

export type GuruExpression =
	| GuruAbsoluteDateExpression
	| GuruAutoArchivedExpression
	| GuruBoardIdExpression
	| GuruCardTemplateExpression
	| GuruCommentFromExpression
	| GuruCountExpression
	| GuruFileAttachmentExpression
	| GuruFileTypeExpression
	| GuruFolderIdExpression
	| GuruGroupCollaboratorExpression
	| GuruGroupVerifierExpression
	| GuruGroupingExpression
	| GuruLastModifiedByExpression
	| GuruLastVerifiedByExpression
	| GuruMostPopularUnverifiedExpression
	| GuruMyCardsExpression
	| GuruMyFavoriteExpression
	| GuruMyFollowedCardsExpression
	| GuruMyVerifiedCardsExpression
	| GuruObjectTypeIdExpression
	| GuruOriginalOwnerExpression
	| GuruOwnerExpression
	| GuruPinExpression
	| GuruPinUrlContainsExpression
	| GuruPublicCardExpression
	| GuruRecentCardsViewedExpression
	| GuruRelativeDateExpression
	| GuruShareTypeExpression
	| GuruSharedToUserExpression
	| GuruSourceCustomFieldExpression
	| GuruTagCategoryExistsExpression
	| GuruTagExistsExpression
	| GuruTitleExpression
	| GuruTopPerformersExpression
	| GuruTrustStateExpression
	| GuruUnverifiableCardExpression
	| GuruUserCollaboratorExpression
	| GuruUserVerifierExpression
	| GuruVerificationModificationTypeExpression
	| GuruVerificationTypeExpression;

export type GuruExpressionBase = {
	type?: string | null;
};

export type GuruExtraDetailsModel = GuruAnnouncementExtraDetails;

export type GuruExtraDetailsModelBase = {
	type?: string | null;
};

export type GuruFavoriteList = {
	/** The ID of the favorite list */
	id?: string | null;
	/** The date that the favorite list was last modified */
	lastModified?: string | null;
	/** When this favorite list is a user's default list */
	defaultList?: boolean | null;
	/** The cards that are on the favorite list */
	items?: Array<GuruFavoriteListCard> | null;
	/** The title of the favorite list */
	title?: string | null;
};

export type GuruFavoriteListCard = {
	type?: string | null;
	itemId?: string | null;
	permissions?: Array<string> | null;
	/** ID of the Card */
	id?: string | null;
	/** The Card's HTML or Markdown content */
	content?: string | null;
	owner?: GuruUser | null;
	/** Date the Card was last modified */
	lastModified?: string | null;
	/** Current version of the Card. As the card gets updated and revised, the version number will increase. */
	version?: number | null;
	/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
	verificationState?: string | null;
	/** Reason this card needs verification. UPDATE if this card was updated by a user that is not the verifier. NEW_VERIFIER if this card was assigned to a new verifier but has not yet been verified. This value will only be present if the verification state is NEEDS_VERIFICATION */
	verificationReason?: string | null;
	lastModifiedBy?: GuruUser | null;
	lastVerifiedBy?: GuruUser | null;
	/** Returns Tag objects associated with this card */
	tags?: Array<GuruTag> | null;
	collection?: GuruCollectionModel | null;
	/** Date the Card was created */
	dateCreated?: string | null;
	/** Date the Card was last verified */
	lastVerified?: string | null;
	/** The title of the Card */
	preferredPhrase?: string | null;
	/** The slug is the URL address to the card */
	slug?: string | null;
	/** Returns Board objects that this card appears on */
	boards?: Array<GuruBoard> | null;
	/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
	shareStatus?: string | null;
	/** Flag for enabling card verification on save */
	suppressVerification?: boolean | null;
	/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
	verificationInterval?: number | null;
	/** Users/Groups that are responsible for verifying this card */
	verifiers?: Array<GuruCardVerifier> | null;
	/** Whether the card's verification date is ABSOLUTE or RELATIVE */
	verificationType?: string | null;
	/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
	collaborators?: Array<GuruCardCollaborator> | null;
	/** Date when this card has been favorited by the current user */
	favoritedDate?: string | null;
	lastVerificationModifiedByType?: string | null;
	lastVerificationNotes?: string | null;
	lastVerificationActionDate?: string | null;
	lastVerificationConfidenceScore?: number | null;
	publicLinkAllowed?: boolean | null;
	/** Indicates if the Card has been archived */
	archived?: boolean | null;
	/** Next date that this Card needs verification dependent on verification interval */
	nextVerificationDate?: string | null;
	originalOwner?: GuruUser | null;
	/** Last time the card was viewed */
	lastViewed?: string | null;
	/** Whether this card has been favorited by the current user */
	favorited?: boolean | null;
	/** Attachments to the card */
	attachments?: Array<GuruCardAttachment> | null;
	verificationReasons?: Array<string> | null;
	verificationInitiator?: GuruUser | null;
	/** Number of comments on the card */
	commentCount?: number | null;
	cardInfo?: GuruCardInfo | null;
	syncInfo?: GuruCardSyncInfo | null;
	/** Date corresponding to the action that unverified the card */
	verificationInitiationDate?: string | null;
	/** ID of the template from which this card was created if applicable */
	cardTemplateId?: string | null;
	/** The number of folders this card is in */
	folderCount?: number | null;
	answerId?: string | null;
	/** A flag to indicate if comments are allowed on this Card */
	commentsEnabled?: boolean | null;
	/** A flag to indicate if this unverified card is currently in an auto archive queue */
	pendingAutoArchive?: boolean | null;
	/** A flag to indicate if the changes are only updating the settings of the card */
	settingsUpdate?: boolean | null;
	qualityCheckAllowed?: boolean | null;
	cardType?: string | null;
};

export type GuruFeaturedImageCandidateEntry = {
	id?: string | null;
	type?: string | null;
	cropSpec?: GuruImageCropSpec | null;
	signedUrl?: string | null;
	url?: string | null;
	height?: number | null;
	width?: number | null;
};

export type GuruFileAttachmentExpression = GuruExpressionBase & {
	op?: string | null;
	type?: string | null;
};

export type GuruFileTypeExpression = GuruExpressionBase & {
	value?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruFileUploadSourceConfig = GuruSourceConfigBase & {
	name?: string | null;
	description?: string | null;
	type?: string | null;
};

export type GuruFolder = {
	/** Indicates if this folder is the top level folder for the collection */
	home?: boolean | null;
	/** The ID of the directory */
	id?: string | null;
	/** The date that the directory was last modified */
	lastModified?: string | null;
	lastModifiedBy?: GuruUser | null;
	/** An optional short description of the directory */
	description?: string | null;
	collection?: GuruCollectionModel | null;
	/** The title of the directory */
	title?: string | null;
	/** The slug is the URL address to the directory */
	slug?: string | null;
	/** When this directory has been favorited by the current user */
	favoritedDate?: string | null;
	/** Returns the groups that a directory is shared with */
	groupsSharedWith?: Array<string> | null;
	/** Whether this board has been favorited by the current user */
	favorited?: boolean | null;
	/** The number of cards in the directory */
	numberOfFacts?: number | null;
};

export type GuruFolderCard = GuruFolderItemBase & {
	/** ID of the Card */
	id?: string | null;
	permissions?: Array<string> | null;
	/** The Card's HTML or Markdown content */
	content?: string | null;
	owner?: GuruUser | null;
	/** Date the Card was last modified */
	lastModified?: string | null;
	/** Current version of the Card. As the card gets updated and revised, the version number will increase. */
	version?: number | null;
	/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
	verificationState?: string | null;
	/** Reason this card needs verification. UPDATE if this card was updated by a user that is not the verifier. NEW_VERIFIER if this card was assigned to a new verifier but has not yet been verified. This value will only be present if the verification state is NEEDS_VERIFICATION */
	verificationReason?: string | null;
	lastModifiedBy?: GuruUser | null;
	lastVerifiedBy?: GuruUser | null;
	/** Returns Tag objects associated with this card */
	tags?: Array<GuruTag> | null;
	collection?: GuruCollectionModel | null;
	/** Date the Card was created */
	dateCreated?: string | null;
	/** Date the Card was last verified */
	lastVerified?: string | null;
	/** The title of the Card */
	preferredPhrase?: string | null;
	/** The slug is the URL address to the card */
	slug?: string | null;
	/** Returns Board objects that this card appears on */
	boards?: Array<GuruBoard> | null;
	/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
	shareStatus?: string | null;
	/** Flag for enabling card verification on save */
	suppressVerification?: boolean | null;
	/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
	verificationInterval?: number | null;
	/** Users/Groups that are responsible for verifying this card */
	verifiers?: Array<GuruCardVerifier> | null;
	/** Whether the card's verification date is ABSOLUTE or RELATIVE */
	verificationType?: string | null;
	/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
	collaborators?: Array<GuruCardCollaborator> | null;
	/** Date when this card has been favorited by the current user */
	favoritedDate?: string | null;
	lastVerificationModifiedByType?: string | null;
	lastVerificationNotes?: string | null;
	lastVerificationActionDate?: string | null;
	lastVerificationConfidenceScore?: number | null;
	publicLinkAllowed?: boolean | null;
	/** Indicates if the Card has been archived */
	archived?: boolean | null;
	/** Next date that this Card needs verification dependent on verification interval */
	nextVerificationDate?: string | null;
	originalOwner?: GuruUser | null;
	/** Last time the card was viewed */
	lastViewed?: string | null;
	/** Whether this card has been favorited by the current user */
	favorited?: boolean | null;
	/** Attachments to the card */
	attachments?: Array<GuruCardAttachment> | null;
	verificationReasons?: Array<string> | null;
	verificationInitiator?: GuruUser | null;
	/** Number of comments on the card */
	commentCount?: number | null;
	cardInfo?: GuruCardInfo | null;
	syncInfo?: GuruCardSyncInfo | null;
	/** Date corresponding to the action that unverified the card */
	verificationInitiationDate?: string | null;
	/** ID of the template from which this card was created if applicable */
	cardTemplateId?: string | null;
	/** The number of folders this card is in */
	folderCount?: number | null;
	answerId?: string | null;
	/** A flag to indicate if comments are allowed on this Card */
	commentsEnabled?: boolean | null;
	/** A flag to indicate if this unverified card is currently in an auto archive queue */
	pendingAutoArchive?: boolean | null;
	/** A flag to indicate if the changes are only updating the settings of the card */
	settingsUpdate?: boolean | null;
	qualityCheckAllowed?: boolean | null;
	cardType?: string | null;
	type?: string | null;
};

export type GuruFolderIdExpression = GuruExpressionBase & {
	op?: string | null;
	ids?: Array<string> | null;
	type?: string | null;
};

export type GuruFolderItem = GuruFolderCard | GuruSubFolder;

export type GuruFolderItemBase = {
	id?: string | null;
	itemId?: string | null;
	type?: string | null;
};

export type GuruGSheetSourceConfig = GuruSourceConfigBase & {
	documentUrl?: string | null;
	name?: string | null;
	description?: string | null;
	iconUrl?: string | null;
	objectName?: string | null;
	headerRow?: number | null;
	idColumn?: string | null;
	titleColumn?: string | null;
	urlColumn?: string | null;
	iconData?: string | null;
	iconMediaType?: string | null;
	documentId?: string | null;
	sheetId?: number | null;
	type?: string | null;
};

export type GuruGdDrive = {
	id?: string | null;
	name?: string | null;
};

export type GuruGdFolder = {
	id?: string | null;
	name?: string | null;
};

export type GuruGldObjectTypeFacet = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
	customFields?: Array<GuruCustomFieldFacet> | null;
};

export type GuruGoogleDriveSourceConfig = GuruSourceConfigBase & {
	folderId?: string | null;
	folderName?: string | null;
	description?: string | null;
	type?: string | null;
};

export type GuruGoogleDriveV2SourceConfig = GuruSourceConfigBase & {
	folderId?: string | null;
	folderName?: string | null;
	honorAllowFileDiscovery?: boolean | null;
	description?: string | null;
	folders?: Array<GuruGdFolder> | null;
	drives?: Array<GuruGdDrive> | null;
	absoluteModifedDateFilter?: string | null;
	relativeModifiedDateFilterSeconds?: number | null;
	type?: string | null;
};

export type GuruGroupCollaboratorExpression = GuruExpressionBase & {
	id?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruGroupCollectionAccess = {
	objectRole?: GuruRole | null;
	numberOfAuthors?: number | null;
	role?: string | null;
	collection?: GuruCollectionModel | null;
};

export type GuruGroupVerifierExpression = GuruExpressionBase & {
	op?: string | null;
	groupId?: string | null;
	type?: string | null;
};

export type GuruGroupingExpression = GuruExpressionBase & {
	op?: string | null;
	nestedExpressions?: Array<GuruExpression> | null;
	type?: string | null;
};

export type GuruGuruIPaasSourceConfig = GuruSourceConfigBase & {
	name?: string | null;
	description?: string | null;
	instanceId?: string | null;
	integrationId?: string | null;
	specification?: GuruSourceApplicationSpecification | null;
	type?: string | null;
};

export type GuruImageCropSpec = {
	x?: number | null;
	y?: number | null;
	height?: number | null;
	width?: number | null;
};

export type GuruInternalProfileSlackDetail = {
	slackTeamUrl?: string | null;
	slackTeamName?: string | null;
};

export type GuruKnowledgeAgent = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	sources?: Array<GuruSource> | null;
	collections?: Array<GuruCollectionModel> | null;
	dateCreated?: string | null;
	createdBy?: GuruUser | null;
	isDefault?: boolean | null;
	useAllSources?: boolean | null;
	imageUrl?: string | null;
	noAnswerMessage?: string | null;
	urls?: Array<GuruKnowledgeAgentUrl> | null;
	limitSlackResponsesToAllMembersContent?: boolean | null;
	limitMSTeamsResponsesToAllMembersContent?: boolean | null;
	slackAutoRespondThreadFollowups?: boolean | null;
	legacyMode?: boolean | null;
	allowInSearchBar?: boolean | null;
	tone?: string | null;
	defaultSystemTone?: string | null;
	answerPrompt?: string | null;
	defaultSystemAnswerPrompt?: string | null;
	researchAllowed?: boolean | null;
	chatAllowed?: boolean | null;
	trackingEnabled?: boolean | null;
	color?: string | null;
	webSearchMode?: string | null;
	webSearchSites?: Array<GuruWebSearchSite> | null;
	permissions?: Array<string> | null;
	verificationAgentEnabled?: boolean | null;
	filterConfig?: GuruKnowledgeAgentFilterConfig | null;
	agentType?: string | null;
};

export type GuruKnowledgeAgentAccess = {
	group?: GuruUserGroup | null;
	role?: string | null;
	objectRole?: GuruRole | null;
};

export type GuruKnowledgeAgentAccessibleSources = {
	collections?: Array<GuruCollectionModel> | null;
	sources?: Array<GuruSource> | null;
};

export type GuruKnowledgeAgentExtendedInfo = GuruUserExtendedInfoBase & {
	agent?: GuruKnowledgeAgent | null;
	type?: string | null;
};

export type GuruKnowledgeAgentFilesSourceConfig = GuruSourceConfigBase & {
	name?: string | null;
	iconUrl?: string | null;
	type?: string | null;
};

export type GuruKnowledgeAgentFilterConfig = {
	sourceFilters?: Record<string, Array<GuruSourceFilter>> | null;
	collectionFilters?: Record<string, GuruCollectionFilter> | null;
};

export type GuruKnowledgeAgentSkill = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	content?: string | null;
	dateCreated?: string | null;
	dateModified?: string | null;
	disabled?: boolean | null;
	restricted?: boolean | null;
};

export type GuruKnowledgeAgentUrl = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	assistants?: Array<GuruKnowledgeAgent> | null;
};

export type GuruKnowledgeAlert = {
	id?: string | null;
	groups?: Array<GuruUserGroup> | null;
	dateCreated?: string | null;
	creator?: GuruUser | null;
	cardId?: string | null;
	note?: string | null;
	lastManualReminderDate?: string | null;
	lastAutomatedReminderDate?: string | null;
	scheduledSendDate?: string | null;
	suppressNotifications?: boolean | null;
};

export type GuruKnowledgeAlertDelegated = {
	card?: GuruCard | null;
	groups?: Array<GuruUserGroup> | null;
	note?: string | null;
	scheduledSendDate?: string | null;
	percentRead?: number | null;
	sentBy?: GuruUser | null;
	readCount?: number | null;
	unreadCount?: number | null;
	alertId?: string | null;
	cardTitle?: string | null;
	dateSent?: string | null;
	collectionHexColor?: string | null;
};

export type GuruKnowledgeAlertNotification = {
	card?: GuruCard | null;
	groups?: Array<GuruUserGroup> | null;
	creator?: GuruUser | null;
	featuredImage?: GuruFeaturedImageCandidateEntry | null;
	read?: boolean | null;
	alertId?: string | null;
	cardTitle?: string | null;
	dateSent?: string | null;
	alertNote?: string | null;
	viewed?: boolean | null;
	collectionHexColor?: string | null;
};

export type GuruLastModifiedByExpression = GuruExpressionBase & {
	op?: string | null;
	email?: string | null;
	type?: string | null;
};

export type GuruLastVerifiedByExpression = GuruExpressionBase & {
	op?: string | null;
	email?: string | null;
	type?: string | null;
};

export type GuruLinkedAccountIssue = {
	id?: string | null;
	status?: string | null;
	errorDescription?: string | null;
	errorDetails?: Array<string> | null;
	muted?: boolean | null;
	firstIncidentTime?: string | null;
	lastIncidentTime?: string | null;
	userEmail?: string | null;
	integration?: string | null;
};

export type GuruMcpDocument = GuruDocumentBase & {
	toolName?: string | null;
	toolCallId?: string | null;
	mcpDisplayName?: string | null;
	mcpIconUrl?: string | null;
	documentType?: string | null;
};

export type GuruMentionNotification = {
	id?: string | null;
	comment?: GuruCardComment | null;
	mention?: string | null;
	userTaskId?: string | null;
	commentReplyId?: string | null;
	mentionSource?: string | null;
	draftCommentSource?: GuruDraftCommentSource | null;
	draftCommentReplySource?: GuruDraftCommentReplySource | null;
	card?: GuruCard | null;
	title?: string | null;
	creator?: GuruUser | null;
	dateSent?: string | null;
	viewed?: boolean | null;
};

export type GuruMergeCRMSourceConfig = GuruSourceConfigBase & {
	tenant?: string | null;
	description?: string | null;
	type?: string | null;
};

export type GuruMergeFileStorageSourceConfig = GuruSourceConfigBase & {
	folders?: Array<GuruMgFolder> | null;
	drives?: Array<GuruMgDrive> | null;
	description?: string | null;
	type?: string | null;
};

export type GuruMergeTicketingSourceConfig = GuruSourceConfigBase & {
	description?: string | null;
	type?: string | null;
};

export type GuruMgDrive = {
	id?: string | null;
	name?: string | null;
};

export type GuruMgFolder = {
	id?: string | null;
	name?: string | null;
};

export type GuruMostPopularUnverifiedExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruMyCardsExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruMyFavoriteExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruMyFollowedCardsExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruMyVerifiedCardsExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruObjectFacet = {
	id?: string | null;
	type?: string | null;
	field?: GuruObjectField | null;
	tagConfig?: GuruObjectTagConfig | null;
	name?: string | null;
	allowMultipleValues?: boolean | null;
	targetType?: string | null;
	template?: string | null;
	overrideDataType?: string | null;
	hierarchical?: boolean | null;
	dataType?: string | null;
};

export type GuruObjectField = {
	name?: string | null;
	id?: string | null;
	dataType?: string | null;
	contentSelector?: string | null;
	externalId?: string | null;
};

export type GuruObjectTagConfig = {
	id?: string | null;
	type?: string | null;
	name?: string | null;
	allowMultipleValues?: boolean | null;
	dataType?: string | null;
	externalId?: string | null;
	currentSyncNumber?: number | null;
};

export type GuruObjectType = {
	name?: string | null;
	fields?: Array<GuruObjectField> | null;
	id?: string | null;
	analyticsEnabled?: boolean | null;
	facets?: Array<GuruObjectFacet> | null;
	tagConfigs?: Array<GuruObjectTagConfig> | null;
	maskConfigs?: Array<GuruDataMaskConfig> | null;
	application?: GuruApplication | null;
	dataType?: string | null;
	sourceDataType?: string | null;
	currentSyncNumber?: number | null;
	templates?: GuruObjectTypeTemplates | null;
	externalId?: string | null;
};

export type GuruObjectTypeIdExpression = GuruExpressionBase & {
	id?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruObjectTypeTemplates = {
	externalUrlTemplateType?: string | null;
	titleTemplateType?: string | null;
	orderByTemplate?: string | null;
	orderByTemplateType?: string | null;
	orderByOrderType?: string | null;
	objectTypeId?: string | null;
	externalUrlTemplate?: string | null;
	searchTemplate?: string | null;
	titleTemplate?: string | null;
	cardTemplate?: GuruCardTemplate | null;
};

export type GuruOrganization = {
	name?: string | null;
	id?: string | null;
	workspaces?: Array<GuruTeam> | null;
};

export type GuruOriginalOwnerExpression = GuruExpressionBase & {
	op?: string | null;
	email?: string | null;
	type?: string | null;
};

export type GuruOwnerExpression = GuruExpressionBase & {
	op?: string | null;
	email?: string | null;
	type?: string | null;
};

export type GuruPermissionedObjectTag = {
	objectType?: GuruObjectType | null;
	tagConfig?: GuruObjectTagConfig | null;
};

export type GuruPerson = {
	displayName?: string | null;
	manager?: GuruPerson | null;
	deleted?: boolean | null;
	startDate?: string | null;
	userId?: string | null;
	directReports?: Array<GuruPerson> | null;
	pronouns?: string | null;
	jobTitle?: string | null;
	workTeamName?: string | null;
	workTeamId?: string | null;
	workLocationName?: string | null;
	workLocationId?: string | null;
	workingHours?: string | null;
	workingTimezone?: string | null;
	phoneNumber?: string | null;
	linkedInProfile?: string | null;
	slackProfileDetails?: Array<GuruInternalProfileSlackDetail> | null;
	msTeamsProfileUrl?: string | null;
	syncedFields?: Array<string> | null;
	totalNumDirectReports?: number | null;
	synced?: boolean | null;
	/** The identifier of this User */
	id?: string | null;
	/** The user's first name */
	firstName?: string | null;
	/** The user's last name */
	lastName?: string | null;
	/** The status of a User can be ACTIVE or PENDING. The User must verify their email address to be considered ACTIVE. */
	status?: string | null;
	/** The user's email address */
	email?: string | null;
	userProfile?: GuruUserProfile | null;
	/** The profile picture url for the user */
	profilePicUrl?: string | null;
	joinedDate?: string | null;
	extendedInfo?: GuruUserExtendedInfo | null;
	userType?: string | null;
	custom?: Record<string, Record<string, GuruJsonValue>> | null;
};

export type GuruPinExpression = GuruExpressionBase & {
	op?: string | null;
	type?: string | null;
};

export type GuruPinUrlContainsExpression = GuruExpressionBase & {
	value?: string | null;
	type?: string | null;
};

export type GuruPublicCardExpression = GuruExpressionBase & {
	op?: string | null;
	type?: string | null;
};

export type GuruReactionDetail = {
	count?: number | null;
	shortcode?: string | null;
	firstReactionAt?: string | null;
	currentUserReactionId?: string | null;
};

export type GuruRecentCardsViewedExpression = GuruExpressionBase & {
	daysAgo?: number | null;
	type?: string | null;
};

export type GuruRelationship = {
	name?: string | null;
	id?: string | null;
	type?: string | null;
	sourceObjectType?: GuruObjectType | null;
	mappedBy?: string | null;
	sourceField?: GuruObjectField | null;
	sourceMetaField?: string | null;
	targetObjectType?: GuruObjectType | null;
	targetField?: GuruObjectField | null;
	targetMetaField?: string | null;
};

export type GuruRelativeDateExpression = GuruExpressionBase & {
	daysFromNow?: number | null;
	daysAgo?: number | null;
	field?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruRemoteSourceObjectSync = {
	name?: string | null;
	lastSyncedDate?: string | null;
	lastSyncAttempt?: string | null;
	lastSyncCompleted?: string | null;
	syncStatus?: string | null;
	lastSyncStatus?: string | null;
};

export type GuruRole = {
	id?: string | null;
	name?: string | null;
	permissions?: Array<string> | null;
	roleType?: string | null;
	systemRole?: string | null;
};

export type GuruSampleSourceConfig = GuruSourceConfigBase & {
	name?: string | null;
	description?: string | null;
	iconUrl?: string | null;
	iconData?: string | null;
	iconMediaType?: string | null;
	type?: string | null;
};

export type GuruSearchFacets = {
	collections?: Array<GuruCollectionFacet> | null;
	tags?: Array<GuruTagFacet> | null;
	authors?: Array<GuruAuthorsFacet> | null;
	sources?: Array<GuruSourceFacet> | null;
	sourceTypes?: Array<GuruSourceTypeFacet> | null;
};

export type GuruSearchQuerySpec = {
	includeFacets?: boolean | null;
	includeSnippets?: boolean | null;
	includeContent?: boolean | null;
	chunkDocs?: boolean | null;
	sourceTypes?: Array<string> | null;
	agentId?: string | null;
	query?: GuruExpression | null;
	startIndex?: number | null;
	collectionIds?: Array<string> | null;
	sorts?: Array<GuruSort> | null;
	queryType?: string | null;
	searchTerms?: string | null;
	maxResults?: number | null;
	showArchived?: boolean | null;
	collectionUids?: Array<number> | null;
	sourceIds?: Array<string> | null;
	phrase?: string | null;
};

export type GuruShareTypeExpression = GuruExpressionBase & {
	op?: string | null;
	shareType?: string | null;
	type?: string | null;
};

export type GuruSharedToUserExpression = GuruExpressionBase & {
	email?: string | null;
	type?: string | null;
};

export type GuruSlackSourceConfig = GuruSourceConfigBase & {
	slackTeamName?: string | null;
	channelId?: string | null;
	channelName?: string | null;
	excludeBotMessages?: boolean | null;
	isPrivateChannel?: boolean | null;
	useTopMessageAsTitle?: boolean | null;
	description?: string | null;
	type?: string | null;
};

export type GuruSort = {
	type?: string | null;
	dir?: string | null;
};

export type GuruSource = {
	name?: string | null;
	permissions?: Array<string> | null;
	id?: string | null;
	definition?: GuruSourceDefinition | null;
	iconUrl?: string | null;
	lastSyncedDate?: string | null;
	statusReason?: string | null;
	lastSyncAttempt?: string | null;
	syncStatus?: string | null;
	connectionId?: string | null;
	authorizedBy?: string | null;
	sourceObjectTypes?: Array<GuruObjectType> | null;
	connectionName?: string | null;
	objectSyncs?: Array<GuruSourceObjectSync> | null;
	useSourceNativePermissions?: boolean | null;
	mergeIssues?: Array<GuruLinkedAccountIssue> | null;
	accessInfo?: Array<GuruUserGroupAccess> | null;
	noStatusTracking?: boolean | null;
	permissionedObjectTags?: Array<GuruPermissionedObjectTag> | null;
	remoteObjectSyncs?: Array<GuruRemoteSourceObjectSync> | null;
	createdBy?: GuruUser | null;
	description?: string | null;
	config?: GuruSourceConfig | null;
	team?: GuruTeam | null;
	applicationId?: string | null;
};

export type GuruSourceApplicationSpecification = {
	application?: GuruApplication | null;
	permissionedObjectTags?: Array<GuruPermissionedObjectTag> | null;
};

export type GuruSourceConfig =
	| GuruCustomSourceConfig
	| GuruFileUploadSourceConfig
	| GuruGSheetSourceConfig
	| GuruGoogleDriveSourceConfig
	| GuruGoogleDriveV2SourceConfig
	| GuruGuruIPaasSourceConfig
	| GuruKnowledgeAgentFilesSourceConfig
	| GuruMergeCRMSourceConfig
	| GuruMergeFileStorageSourceConfig
	| GuruMergeTicketingSourceConfig
	| GuruSampleSourceConfig
	| GuruSlackSourceConfig;

export type GuruSourceConfigBase = {
	type?: string | null;
};

export type GuruSourceCustomFieldExpression = GuruExpressionBase & {
	op?: string | null;
	fieldId?: string | null;
	fieldValue?: string | null;
	type?: string | null;
};

export type GuruSourceDefinition = {
	name?: string | null;
	id?: string | null;
	type?: string | null;
	iconUrl?: string | null;
	category?: string | null;
	configType?: string | null;
	availability?: string | null;
	requestAccess?: boolean | null;
	manualSyncAllowed?: boolean | null;
	supportsDynamicDisplayProperties?: boolean | null;
	description?: string | null;
	config?: GuruSourceDefinitionConfig | null;
};

export type GuruSourceDefinitionConfig = {
	discriminatorType?: string | null;
	mergeDevIntegrationName?: string | null;
	ipaasIntegrationId?: string | null;
	useSourceNameForFacet?: boolean | null;
	modelNames?: Record<string, string> | null;
	customDataStrategy?: string | null;
	supportsSourceNativePermissions?: boolean | null;
	sourceNativePermissionsRequireAdmin?: boolean | null;
	enableOcr?: boolean | null;
};

export type GuruSourceDocument = GuruDocumentBase & {
	source?: GuruSource | null;
	userAllowedToVerify?: boolean | null;
	documentType?: string | null;
};

export type GuruSourceFacet = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
	gldObjectTypes?: Array<GuruGldObjectTypeFacet> | null;
};

export type GuruSourceFilter = {
	objectTypeId?: string | null;
	filterQuery?: GuruExpression | null;
};

export type GuruSourceObjectSync = {
	objectType?: GuruObjectType | null;
	lastSyncedDate?: string | null;
	statusReason?: string | null;
	lastSyncAttempt?: string | null;
	syncStatus?: string | null;
	indexedPercentage?: number | null;
	lastSyncStatus?: string | null;
	lastStatusReason?: string | null;
	tagConfig?: GuruObjectTagConfig | null;
	lastSyncCompleted?: string | null;
	objectCount?: number | null;
	failedObjectCount?: number | null;
	downloadedObjectCount?: number | null;
};

export type GuruSourceTypeFacet = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	iconUrl?: string | null;
	count?: number | null;
};

export type GuruStats =
	| GuruCollectionCardCount
	| GuruCollectionTrustScore
	| GuruTeamCardCount
	| GuruTeamTrustScore;

export type GuruStatsBase = {
	type?: string | null;
};

export type GuruSubFolder = GuruFolderItemBase & {
	/** The ID of the directory */
	id?: string | null;
	/** Indicates if this folder is the top level folder for the collection */
	home?: boolean | null;
	/** The date that the directory was last modified */
	lastModified?: string | null;
	lastModifiedBy?: GuruUser | null;
	/** An optional short description of the directory */
	description?: string | null;
	collection?: GuruCollectionModel | null;
	/** The title of the directory */
	title?: string | null;
	/** The slug is the URL address to the directory */
	slug?: string | null;
	/** When this directory has been favorited by the current user */
	favoritedDate?: string | null;
	/** Returns the groups that a directory is shared with */
	groupsSharedWith?: Array<string> | null;
	/** Whether this board has been favorited by the current user */
	favorited?: boolean | null;
	/** The number of cards in the directory */
	numberOfFacts?: number | null;
	type?: string | null;
};

export type GuruSuggestedQuestions = {
	questions?: Array<string> | null;
};

/** Information about the Tag and its Category */
export type GuruTag = {
	/** The name of the Tag */
	value?: string | null;
	/** The ID of the Tag */
	id?: string | null;
	/** The number of cards associated with this Tag */
	numberOfCards?: number | null;
	/** If the tag belongs to a category, this is the ID for the category */
	categoryId?: string | null;
	/** If the tag belongs to a category, this is the name for the category */
	categoryName?: string | null;
};

export type GuruTagCategory = {
	name?: string | null;
	id?: string | null;
	defaultCategory?: boolean | null;
	createdBy?: GuruUser | null;
	tags?: Array<GuruTag> | null;
	collection?: GuruCollectionModel | null;
	dateCreated?: string | null;
};

export type GuruTagCategoryExistsExpression = GuruExpressionBase & {
	op?: string | null;
	ids?: Array<string> | null;
	type?: string | null;
};

export type GuruTagExistsExpression = GuruExpressionBase & {
	op?: string | null;
	ids?: Array<string> | null;
	type?: string | null;
};

export type GuruTagFacet = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
};

export type GuruTeam = {
	/** Team Name */
	name?: string | null;
	/** ID of the fact */
	id?: string | null;
	currentUserIsMember?: boolean | null;
	billableUsers?: number | null;
	totalUsers?: number | null;
	teamDomains?: Array<GuruTeamDomain> | null;
	slackCommandState?: string | null;
	clearProfilePic?: boolean | null;
	defaultGroup?: GuruUserGroup | null;
	defaultUserType?: string | null;
	trialExpirationDate?: string | null;
	fileSharingDisabled?: boolean | null;
	collectionCreated?: boolean | null;
	teamCreationToken?: string | null;
	cardsCreated?: number | null;
	topLevelOrganizationId?: string | null;
	numberOfCollections?: number | null;
	numberOfOrgSharedCollections?: number | null;
	allMembersGroupId?: string | null;
	/** Indicates if the fact has been deleted */
	deleted?: boolean | null;
	edition?: GuruTeamEdition | null;
	/** Domain */
	domain?: string | null;
	description?: string | null;
	status?: string | null;
	organization?: GuruOrganization | null;
	/** Date the team was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	profilePicUrl?: string | null;
	userRole?: string | null;
	useCase?: string | null;
	/** Team Company Name */
	companyName?: string | null;
};

export type GuruTeamCardCount = GuruStatsBase & {
	count?: number | null;
	type?: string | null;
};

export type GuruTeamDomain = {
	verified?: boolean | null;
	capture?: boolean | null;
	domain?: string | null;
	verificationCode?: string | null;
};

export type GuruTeamEdition = {
	adminOverrides?: Record<string, string> | null;
	name?: string | null;
	key?: string | null;
	id?: string | null;
	usage?: Record<string, number> | null;
	features?: Record<string, string> | null;
	code?: string | null;
};

export type GuruTeamStats = {
	stats?: Record<string, GuruStats> | null;
};

export type GuruTeamTrustScore = GuruStatsBase & {
	trustedCount?: number | null;
	needsVerificationCount?: number | null;
	type?: string | null;
};

export type GuruTeamUser = {
	/** ID of the team member */
	id?: string | null;
	token?: string | null;
	user?: GuruUser | null;
	groups?: Array<GuruUserGroup> | null;
	dateCreated?: string | null;
	highestRole?: string | null;
	numberOfCardsAsVerifier?: number | null;
	managedByScim?: boolean | null;
	userAttributes?: Record<string, string> | null;
};

export type GuruTitleExpression = GuruExpressionBase & {
	value?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruTopPerformersExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruTrustStateExpression = GuruExpressionBase & {
	op?: string | null;
	verificationState?: string | null;
	type?: string | null;
};

export type GuruUnverifiableCardExpression = GuruExpressionBase & {
	type?: string | null;
};

export type GuruUseCase = {
	/** A description of this use case */
	description?: string | null;
};

export type GuruUser = {
	/** The identifier of this User */
	id?: string | null;
	/** The user's first name */
	firstName?: string | null;
	/** The user's last name */
	lastName?: string | null;
	/** The status of a User can be ACTIVE or PENDING. The User must verify their email address to be considered ACTIVE. */
	status?: string | null;
	/** The user's email address */
	email?: string | null;
	userProfile?: GuruUserProfile | null;
	/** The profile picture url for the user */
	profilePicUrl?: string | null;
	joinedDate?: string | null;
	extendedInfo?: GuruUserExtendedInfo | null;
	userType?: string | null;
};

export type GuruUserCollaborator = GuruCardCollaboratorBase & {
	user?: GuruUser | null;
	type?: string | null;
};

export type GuruUserCollaboratorExpression = GuruExpressionBase & {
	id?: string | null;
	op?: string | null;
	type?: string | null;
};

export type GuruUserExtendedInfo = GuruKnowledgeAgentExtendedInfo;

export type GuruUserExtendedInfoBase = {
	type?: string | null;
};

export type GuruUserGroup = {
	/** Group Name */
	name?: string | null;
	/** ID of the group */
	id?: string | null;
	members?: Array<GuruUserGroupMember> | null;
	role?: string | null;
	team?: GuruTeam | null;
	/** Date the group was created. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	expertIdRank?: number | null;
	numberOfCardsAsVerifier?: number | null;
	managedByScim?: boolean | null;
	groupIdentifier?: string | null;
	numberOfMembers?: number | null;
	modifiable?: boolean | null;
	userModifiable?: boolean | null;
	singleUser?: boolean | null;
};

export type GuruUserGroupAccess = {
	objectRole?: GuruRole | null;
	groupId?: string | null;
	role?: string | null;
	group?: GuruUserGroup | null;
	groupName?: string | null;
};

export type GuruUserGroupCollaborator = GuruCardCollaboratorBase & {
	userGroup?: GuruUserGroup | null;
	type?: string | null;
};

export type GuruUserGroupMember = {
	/** ID of the group member */
	id?: string | null;
	user?: GuruUser | null;
	/** Date the group member was added to the group. Dates are in ISO-8601 format. Example date (January 2nd 2014 12pm UTC): 2014-01-02T12:00:00.000+0000 */
	dateCreated?: string | null;
	managedByScim?: boolean | null;
};

export type GuruUserGroupVerifier = GuruCardVerifierBase & {
	userGroup?: GuruUserGroup | null;
	type?: string | null;
};

/** Specifies additional information about a Guru User */
export type GuruUserProfile = {
	/** The level at which the user operates in their current role */
	roleLevel?: string | null;
	/** Describes different ways the user intends to use Guru */
	useCaseList?: Array<GuruUseCase> | null;
	/** The functional role a Guru user performs on their team */
	role?: string | null;
};

export type GuruUserVerifier = GuruCardVerifierBase & {
	user?: GuruUser | null;
	type?: string | null;
};

export type GuruUserVerifierExpression = GuruExpressionBase & {
	op?: string | null;
	email?: string | null;
	type?: string | null;
};

export type GuruVerificationModificationTypeExpression = GuruExpressionBase & {
	op?: string | null;
	verificationModificationType?: string | null;
	type?: string | null;
};

export type GuruVerificationTypeExpression = GuruExpressionBase & {
	verificationType?: string | null;
	type?: string | null;
};

export type GuruWebDocument = GuruDocumentBase & {
	webSearchIconUrl?: string | null;
	documentType?: string | null;
};

export type GuruWebSearchSite = {
	description?: string | null;
	site?: string | null;
};

/** Basic information about the authenticated user or collection */
export type GuruWhoAmI = {
	user?: GuruUser | null;
	collection?: GuruCollectionModel | null;
	/** The type of token used to authenticate this request */
	tokenType?: string | null;
	team?: GuruTeam | null;
};

export type GuruOperationInputs = {
	'analytics.list': {
		teamId: string;
		/** Continuation token from the previous response. */
		token?: string;
		fromDate?: string;
		toDate?: string;
	};
	'announcementStats.exportUsers': {
		/** The ID of the announcement */
		announcementId: string;
	};
	'announcementStats.get': {
		/** Announcement ID */
		announcementId: string;
	};
	'announcementStats.getSummary': {
		/** Announcement ID */
		announcementId: string;
	};
	'announcementStats.listUsers': {
		/** Announcement ID */
		announcementId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'announcements.create': {
		id?: string;
		groups?: Array<GuruUserGroupInput>;
		creator?: GuruUserInput;
		cardId?: string;
		note?: string;
		lastManualReminderDate?: string;
		lastAutomatedReminderDate?: string;
		scheduledSendDate?: string;
		suppressNotifications?: boolean;
	};
	'announcements.delete': {
		/** The ID of the announcement */
		announcementId: string;
	};
	'announcements.get': {
		/** Announcement ID */
		announcementId: string;
	};
	'announcements.list': {
		/** Continuation token from the previous response. */
		token?: string;
		/** Sort field */
		sortField?:
			| 'cardTitle'
			| 'dateSent'
			| 'percentRead'
			| 'collection'
			| 'sentBy';
		/** Sort order */
		sortOrder?: 'ASC' | 'DESC';
		/** Alerts View */
		view?: 'ALL_SENT' | 'MY_SENT' | 'ALL_SCHEDULED' | 'MY_SCHEDULED';
	};
	'announcements.listForTeam': {
		/** Continuation token from the previous response. */
		token?: string;
	};
	'announcements.markRead': {
		/** The ID of the announcement */
		announcementId: string;
	};
	'announcements.sendReminder': {
		/** The ID of the announcement */
		announcementId: string;
	};
	'answers.archive': {
		/** ID of Answer */
		id: string;
	};
	'answers.assign': {
		/** ID of Answer */
		id: string;
		assignee?: GuruCardVerifierInput;
		note?: string;
	};
	'answers.restore': {
		/** ID of Answer */
		id: string;
	};
	'answers.unassign': {
		/** ID of Answer */
		id: string;
	};
	'cardComments.create': {
		/** The ID of the card */
		cardId: string;
		/** ID of the comment */
		id?: string;
		/** Status of the comment */
		status?: 'OPEN' | 'RESOLVED';
		/** Number of total replies on the comment */
		totalReplies?: number;
		/** The most recent replies to the comment. If the totalReplies property is greater than the number of replies in this list, additional replies can be found through the Get Replies endpoint. */
		replies?: Array<GuruCardCommentReplyInput>;
		extraDetailsModel?: GuruExtraDetailsModelInput;
		/** Comment content (max length: 2500 characters) */
		content: string;
		owner?: GuruUserInput;
	};
	'cardComments.delete': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
	};
	'cardComments.get': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
	};
	'cardComments.list': {
		/** The ID of the card */
		cardId: string;
		/** Continuation token from the previous response. */
		token?: string;
		/** status */
		status?: 'OPEN' | 'RESOLVED';
	};
	'cardComments.listAll': {
		/** Filter by comment status (OPEN or RESOLVED) */
		status?: string;
		/** Filter comments created on or after this ISO-8601 date */
		createdAfter?: string;
		/** Filter comments created on or before this ISO-8601 date */
		createdBefore?: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cardComments.reopen': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
	};
	'cardComments.resolve': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
	};
	'cardComments.update': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
		/** ID of the comment */
		id?: string;
		/** Status of the comment */
		status?: 'OPEN' | 'RESOLVED';
		/** Number of total replies on the comment */
		totalReplies?: number;
		/** The most recent replies to the comment. If the totalReplies property is greater than the number of replies in this list, additional replies can be found through the Get Replies endpoint. */
		replies?: Array<GuruCardCommentReplyInput>;
		extraDetailsModel?: GuruExtraDetailsModelInput;
		/** Comment content (max length: 2500 characters) */
		content: string;
		owner?: GuruUserInput;
	};
	'cardFavoriteLists.list': {
		/** The ID of the card */
		cardId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cardFolders.list': {
		/** The ID of the card */
		cardId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cardManager.search': {
		/** Query String */
		q?: string;
		searchTerms?: string;
		queryType?: 'cards' | 'archived' | 'draft' | 'legacy' | 'search_cards';
		/** Include archived cards */
		showArchived?: boolean;
		/** Maximum results */
		maxResults?: number;
		/** Sort field */
		sortField?:
			| 'lastModified'
			| 'lastModifiedBy'
			| 'boardCount'
			| 'verificationState'
			| 'copyCount'
			| 'viewCount'
			| 'favoriteCount'
			| 'followerCount'
			| 'dateCreated'
			| 'verificationInterval'
			| 'verifier'
			| 'owner'
			| 'originalOwner'
			| 'lastVerifiedBy'
			| 'lastVerified'
			| 'verificationReason'
			| 'popularity'
			| 'unverifiedViewsCopies'
			| 'nextVerificationDate'
			| 'collection'
			| 'title'
			| 'followedDate'
			| 'pendingAutoArchive'
			| 'relevancy';
		/** Sort order */
		sortOrder?: 'ASC' | 'DESC';
		/** Continuation token from the previous response. */
		token?: string;
		activitySubType?: string;
	};
	'cardManager.searchByQuery': {
		/** Continuation token from the previous response. */
		token?: string;
		activitySubType?: string;
		query?: GuruExpressionInput;
		startIndex?: number;
		collectionIds?: Array<string>;
		sorts?: Array<GuruSortInput>;
		queryType?: 'cards' | 'archived' | 'draft' | 'legacy' | 'search_cards';
		searchTerms?: string;
		maxResults?: number;
		showArchived?: boolean;
		collectionUids?: Array<number>;
		sourceIds?: Array<string>;
		phrase?: string;
	};
	'cardTemplates.create': {
		id?: string;
		content?: string;
		templateTitle?: string;
		cardVerifier?: GuruCardVerifierInput;
		jsonContent?: string;
		description?: string;
		tags?: Array<GuruTagInput>;
		collection?: GuruCollectionModelInput;
		boards?: Array<GuruFolderInput>;
		shareStatus?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
		verificationInterval?: number;
		cardTitle?: string;
		contentSchemaVersion?: string;
	};
	'cardTemplates.delete': {
		/** The ID of the card template */
		templateId: string;
	};
	'cardTemplates.get': {
		/** The ID of the card template */
		templateId: string;
	};
	'cardTemplates.list': {
		/** Sort the results based on the value of this field */
		sortField?: 'TITLE' | 'LAST_MODIFIED';
		/** Defines the direction the results should be sorted */
		sortOrder?: 'ASC' | 'DESC';
		/** Continuation token from the previous response. */
		token?: string;
		/** Search string */
		search?: string;
	};
	'cardTemplates.update': {
		/** The ID of the card template */
		templateId: string;
		id?: string;
		content?: string;
		templateTitle?: string;
		cardVerifier?: GuruCardVerifierInput;
		jsonContent?: string;
		description?: string;
		tags?: Array<GuruTagInput>;
		collection?: GuruCollectionModelInput;
		boards?: Array<GuruFolderInput>;
		shareStatus?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
		verificationInterval?: number;
		cardTitle?: string;
		contentSchemaVersion?: string;
	};
	'cardVerifiers.get': {
		/** The ID of the card */
		cardId: string;
		/** The email address of the verifier */
		verifierId: string;
	};
	'cardVerifiers.list': {
		/** The ID of the card */
		cardId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cardVerifiers.replace': {
		/** The ID of the card */
		cardId: string;
		verifiers?: Array<GuruCardVerifierInput>;
	};
	'cardVersions.get': {
		/** The ID of the card */
		cardId: string;
		/** Version */
		version: string;
	};
	'cardVersions.list': {
		/** The ID of the card */
		cardId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cards.create': {
		/** One or more folder IDs to which the new card should be added on creation */
		folderIds?: Array<string>;
		permissions?: Array<
			| 'AGENT_DELETE'
			| 'AGENT_MANAGE_ALL_AUTOMATIONS'
			| 'AGENT_MANAGE_OWN_AUTOMATIONS'
			| 'AGENT_MANAGE_PERMISSIONS'
			| 'AGENT_MANAGE_QUESTIONS'
			| 'AGENT_MANAGE_SETTINGS'
			| 'AGENT_VIEW'
			| 'AGENT_VIEW_ANALYTICS'
			| 'AGENT_VERIFY_SOURCES'
			| 'COLLECTION_VIEW'
			| 'COLLECTION_CARD_VERIFY'
			| 'COLLECTION_CREATE_DRAFTS'
			| 'COLLECTION_PUBLISH'
			| 'COLLECTION_CARD_COMMENT'
			| 'COLLECTION_CARD_UNVERIFY'
			| 'COLLECTION_MANAGE_CARD_SETTINGS'
			| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
			| 'COLLECTION_ANNOUNCEMENT'
			| 'COLLECTION_CARD_ARCHIVE'
			| 'COLLECTION_CARD_DELETE'
			| 'COLLECTION_CREATE_DRAFT_EXISTING'
			| 'COLLECTION_CREATE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
			| 'COLLECTION_FOLDER_DELETE'
			| 'COLLECTION_DELETE'
			| 'COLLECTION_MANAGE_CARDS'
			| 'COLLECTION_MANAGE_SETTINGS'
			| 'COLLECTION_MANAGE_PERMISSIONS'
			| 'COLLECTION_VIEW_USER_ANALYTICS'
			| 'COLLECTION_VIEW_CARD_ANALYTICS'
			| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
			| 'COLLECTION_MANAGE_TAGS'
			| 'COLLECTION_MANAGE_TEMPLATES'
			| 'GROUP_DELETE'
			| 'GROUP_MANAGE'
			| 'KT_DELETE'
			| 'KT_EDIT'
			| 'KT_MANAGE_PERMISSIONS'
			| 'KT_VIEW'
			| 'PAGE_DELETE'
			| 'PAGE_EDIT'
			| 'PAGE_MANAGE_PERMISSIONS'
			| 'PAGE_VIEW'
			| 'SOURCE_DELETE'
			| 'SOURCE_MANAGE'
			| 'SOURCE_VIEW'
			| 'WS_CREATE_AGENTS'
			| 'WS_CREATE_COLLECTIONS'
			| 'WS_CREATE_GROUPS'
			| 'WS_CREATE_KTS'
			| 'WS_CREATE_PAGES'
			| 'WS_CREATE_SOURCES'
			| 'WS_CREATE_WORKSPACES'
			| 'WS_MANAGE_ALL_AGENTS'
			| 'WS_MANAGE_ALL_COLLECTIONS'
			| 'WS_MANAGE_ALL_GROUPS'
			| 'WS_MANAGE_ALL_KTS'
			| 'WS_MANAGE_ALL_PAGES'
			| 'WS_MANAGE_ALL_SOURCES'
			| 'WS_MANAGE_APPS_INTS'
			| 'WS_MANAGE_ASSIST'
			| 'WS_MANAGE_BILLING'
			| 'WS_MANAGE_HRIS'
			| 'WS_MANAGE_SSO'
			| 'WS_MANAGE_ROLES'
			| 'WS_MANAGE_USERS'
			| 'WS_MANAGE_SETTINGS'
			| 'WS_VIEW_ANALYTICS'
		>;
		/** ID of the Card */
		id?: string;
		/** The Card's HTML or Markdown content */
		content: string;
		owner?: GuruUserInput;
		/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
		verificationState?:
			| 'TRUSTED'
			| 'STALE'
			| 'NEEDS_VERIFICATION'
			| 'SYNCED_NO_VERIFICATION'
			| 'NONE';
		lastVerifiedBy?: GuruUserInput;
		/** Returns Tag objects associated with this card */
		tags?: Array<GuruTagInput>;
		collection?: GuruCollectionModelInput;
		/** Date the Card was last verified */
		lastVerified?: string;
		/** The title of the Card */
		preferredPhrase: string;
		/** Returns Board objects that this card appears on */
		boards?: Array<GuruBoardInput>;
		/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
		shareStatus?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
		/** Flag for enabling card verification on save */
		suppressVerification?: boolean;
		/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
		verificationInterval?: number;
		/** Users/Groups that are responsible for verifying this card */
		verifiers?: Array<GuruCardVerifierInput>;
		/** Whether the card's verification date is ABSOLUTE or RELATIVE */
		verificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
		/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
		collaborators?: Array<GuruCardCollaboratorInput>;
		lastVerificationModifiedByType?: 'AUTOMATION' | 'USER';
		lastVerificationNotes?: string;
		lastVerificationActionDate?: string;
		lastVerificationConfidenceScore?: number;
		publicLinkAllowed?: boolean;
		/** Next date that this Card needs verification dependent on verification interval */
		nextVerificationDate?: string;
		originalOwner?: GuruUserInput;
		/** Attachments to the card */
		attachments?: Array<GuruCardAttachmentInput>;
		verificationReasons?: Array<
			| 'UPDATE'
			| 'NEW_VERIFIER'
			| 'QUESTION'
			| 'REQUESTED'
			| 'EXPIRED'
			| 'AUTOMATION'
		>;
		verificationInitiator?: GuruUserInput;
		cardInfo?: GuruCardInfoInput;
		syncInfo?: GuruCardSyncInfoInput;
		/** Date corresponding to the action that unverified the card */
		verificationInitiationDate?: string;
		answerId?: string;
		/** A flag to indicate if the changes are only updating the settings of the card */
		settingsUpdate?: boolean;
		qualityCheckAllowed?: boolean;
	};
	'cards.delete': {
		/** The ID of the card */
		cardId: string;
	};
	'cards.get': {
		/** The ID of the card */
		cardId: string;
		activitySubType?: string;
		application?: string;
		activityId?: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cards.listUnverified': {
		/** Maximum results to return */
		maxResults?: number;
		/** Sort field */
		sortField?:
			| 'lastModified'
			| 'lastModifiedBy'
			| 'boardCount'
			| 'verificationState'
			| 'copyCount'
			| 'viewCount'
			| 'favoriteCount'
			| 'followerCount'
			| 'dateCreated'
			| 'verificationInterval'
			| 'verifier'
			| 'owner'
			| 'originalOwner'
			| 'lastVerifiedBy'
			| 'lastVerified'
			| 'verificationReason'
			| 'popularity'
			| 'unverifiedViewsCopies'
			| 'nextVerificationDate'
			| 'collection'
			| 'title'
			| 'followedDate'
			| 'pendingAutoArchive'
			| 'relevancy';
		/** Sort order */
		sortOrder?: 'ASC' | 'DESC';
		/** Specifies the level of detail included in cards. Default value is FULL */
		fieldDetail?: 'NONE' | 'BASIC' | 'FULL';
		/** Filter the results for cards that are or are not pending auto archive */
		pendingAutoArchive?: boolean;
		/** Continuation token from the previous response. */
		token?: string;
		activitySubType?: string;
	};
	'cards.search': {
		/** Query String */
		q?: string;
		/** Search terms */
		searchTerms?: string;
		/** Query Type field */
		queryType?:
			| 'cards'
			| 'questions'
			| 'archived'
			| 'draft'
			| 'legacy'
			| 'search_cards';
		/** Include archived cards */
		showArchived?: boolean;
		/** Maximum results */
		maxResults?: number;
		/** Sort field */
		sortField?:
			| 'lastModified'
			| 'lastModifiedBy'
			| 'boardCount'
			| 'verificationState'
			| 'copyCount'
			| 'viewCount'
			| 'favoriteCount'
			| 'followerCount'
			| 'dateCreated'
			| 'verificationInterval'
			| 'verifier'
			| 'owner'
			| 'originalOwner'
			| 'lastVerifiedBy'
			| 'lastVerified'
			| 'verificationReason'
			| 'popularity'
			| 'unverifiedViewsCopies'
			| 'nextVerificationDate'
			| 'collection'
			| 'title'
			| 'followedDate'
			| 'pendingAutoArchive'
			| 'relevancy';
		/** Sort order */
		sortOrder?: 'ASC' | 'DESC';
		/** Include card attributes */
		includeCardAttributes?: boolean;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'cards.unverify': {
		/** The ID of the card */
		cardId: string;
	};
	'cards.update': {
		/** The ID of the card */
		cardId: string;
		/** Notify card content followers */
		notify?: boolean;
		permissions?: Array<
			| 'AGENT_DELETE'
			| 'AGENT_MANAGE_ALL_AUTOMATIONS'
			| 'AGENT_MANAGE_OWN_AUTOMATIONS'
			| 'AGENT_MANAGE_PERMISSIONS'
			| 'AGENT_MANAGE_QUESTIONS'
			| 'AGENT_MANAGE_SETTINGS'
			| 'AGENT_VIEW'
			| 'AGENT_VIEW_ANALYTICS'
			| 'AGENT_VERIFY_SOURCES'
			| 'COLLECTION_VIEW'
			| 'COLLECTION_CARD_VERIFY'
			| 'COLLECTION_CREATE_DRAFTS'
			| 'COLLECTION_PUBLISH'
			| 'COLLECTION_CARD_COMMENT'
			| 'COLLECTION_CARD_UNVERIFY'
			| 'COLLECTION_MANAGE_CARD_SETTINGS'
			| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
			| 'COLLECTION_ANNOUNCEMENT'
			| 'COLLECTION_CARD_ARCHIVE'
			| 'COLLECTION_CARD_DELETE'
			| 'COLLECTION_CREATE_DRAFT_EXISTING'
			| 'COLLECTION_CREATE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
			| 'COLLECTION_FOLDER_DELETE'
			| 'COLLECTION_DELETE'
			| 'COLLECTION_MANAGE_CARDS'
			| 'COLLECTION_MANAGE_SETTINGS'
			| 'COLLECTION_MANAGE_PERMISSIONS'
			| 'COLLECTION_VIEW_USER_ANALYTICS'
			| 'COLLECTION_VIEW_CARD_ANALYTICS'
			| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
			| 'COLLECTION_MANAGE_TAGS'
			| 'COLLECTION_MANAGE_TEMPLATES'
			| 'GROUP_DELETE'
			| 'GROUP_MANAGE'
			| 'KT_DELETE'
			| 'KT_EDIT'
			| 'KT_MANAGE_PERMISSIONS'
			| 'KT_VIEW'
			| 'PAGE_DELETE'
			| 'PAGE_EDIT'
			| 'PAGE_MANAGE_PERMISSIONS'
			| 'PAGE_VIEW'
			| 'SOURCE_DELETE'
			| 'SOURCE_MANAGE'
			| 'SOURCE_VIEW'
			| 'WS_CREATE_AGENTS'
			| 'WS_CREATE_COLLECTIONS'
			| 'WS_CREATE_GROUPS'
			| 'WS_CREATE_KTS'
			| 'WS_CREATE_PAGES'
			| 'WS_CREATE_SOURCES'
			| 'WS_CREATE_WORKSPACES'
			| 'WS_MANAGE_ALL_AGENTS'
			| 'WS_MANAGE_ALL_COLLECTIONS'
			| 'WS_MANAGE_ALL_GROUPS'
			| 'WS_MANAGE_ALL_KTS'
			| 'WS_MANAGE_ALL_PAGES'
			| 'WS_MANAGE_ALL_SOURCES'
			| 'WS_MANAGE_APPS_INTS'
			| 'WS_MANAGE_ASSIST'
			| 'WS_MANAGE_BILLING'
			| 'WS_MANAGE_HRIS'
			| 'WS_MANAGE_SSO'
			| 'WS_MANAGE_ROLES'
			| 'WS_MANAGE_USERS'
			| 'WS_MANAGE_SETTINGS'
			| 'WS_VIEW_ANALYTICS'
		>;
		/** ID of the Card */
		id?: string;
		/** The Card's HTML or Markdown content */
		content: string;
		owner?: GuruUserInput;
		/** Whether the card is TRUSTED, STALE, or NEEDS_VERIFICATION */
		verificationState?:
			| 'TRUSTED'
			| 'STALE'
			| 'NEEDS_VERIFICATION'
			| 'SYNCED_NO_VERIFICATION'
			| 'NONE';
		lastVerifiedBy?: GuruUserInput;
		/** Returns Tag objects associated with this card */
		tags?: Array<GuruTagInput>;
		collection?: GuruCollectionModelInput;
		/** Date the Card was last verified */
		lastVerified?: string;
		/** The title of the Card */
		preferredPhrase: string;
		/** Returns Board objects that this card appears on */
		boards?: Array<GuruBoardInput>;
		/** The share status of the Card. TEAM for team shared cards and PRIVATE for privately shared cards */
		shareStatus?: 'PRIVATE' | 'TEAM' | 'PUBLIC';
		/** Flag for enabling card verification on save */
		suppressVerification?: boolean;
		/** Time interval (in days), indicating the frequency that this card needs re-verification. Passing in null will default to 30 days. */
		verificationInterval?: number;
		/** Users/Groups that are responsible for verifying this card */
		verifiers?: Array<GuruCardVerifierInput>;
		/** Whether the card's verification date is ABSOLUTE or RELATIVE */
		verificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
		/** Users/Groups that this card is explicitly shared to. Collaborators of a card are the only ones who have access if the Card's shareStatus is PRIVATE. */
		collaborators?: Array<GuruCardCollaboratorInput>;
		lastVerificationModifiedByType?: 'AUTOMATION' | 'USER';
		lastVerificationNotes?: string;
		lastVerificationActionDate?: string;
		lastVerificationConfidenceScore?: number;
		publicLinkAllowed?: boolean;
		/** Next date that this Card needs verification dependent on verification interval */
		nextVerificationDate?: string;
		originalOwner?: GuruUserInput;
		/** Attachments to the card */
		attachments?: Array<GuruCardAttachmentInput>;
		verificationReasons?: Array<
			| 'UPDATE'
			| 'NEW_VERIFIER'
			| 'QUESTION'
			| 'REQUESTED'
			| 'EXPIRED'
			| 'AUTOMATION'
		>;
		verificationInitiator?: GuruUserInput;
		cardInfo?: GuruCardInfoInput;
		syncInfo?: GuruCardSyncInfoInput;
		/** Date corresponding to the action that unverified the card */
		verificationInitiationDate?: string;
		answerId?: string;
		/** A flag to indicate if the changes are only updating the settings of the card */
		settingsUpdate?: boolean;
		qualityCheckAllowed?: boolean;
	};
	'cards.verify': {
		/** The ID of the card */
		cardId: string;
	};
	'collectionAccess.create': {
		/** The ID of the collection */
		collectionId: string;
		objectRole?: GuruRoleInput;
		groupId?: string;
		role?: 'AUTHOR' | 'MEMBER' | 'COLL_ADMIN';
		group?: GuruUserGroupInput;
		groupName?: string;
	};
	'collectionAccess.delete': {
		/** The ID of the collection */
		collectionId: string;
		/** The ID of the group */
		groupId: string;
	};
	'collectionAccess.list': {
		/** The ID of the collection */
		collectionId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'collectionAccess.update': {
		/** The ID of the collection */
		collectionId: string;
		/** The ID of the group */
		groupId: string;
		objectRole?: GuruRoleInput;
		role?: 'AUTHOR' | 'MEMBER' | 'COLL_ADMIN';
		group?: GuruUserGroupInput;
		groupName?: string;
	};
	'collectionAuthors.list': {
		/** The ID of the collection */
		collectionId: string;
		/** Search by group name */
		search?: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'collections.create': {
		/** Collection Name */
		name?: string;
		readOnly?: boolean;
		permissions?: Array<
			| 'AGENT_DELETE'
			| 'AGENT_MANAGE_ALL_AUTOMATIONS'
			| 'AGENT_MANAGE_OWN_AUTOMATIONS'
			| 'AGENT_MANAGE_PERMISSIONS'
			| 'AGENT_MANAGE_QUESTIONS'
			| 'AGENT_MANAGE_SETTINGS'
			| 'AGENT_VIEW'
			| 'AGENT_VIEW_ANALYTICS'
			| 'AGENT_VERIFY_SOURCES'
			| 'COLLECTION_VIEW'
			| 'COLLECTION_CARD_VERIFY'
			| 'COLLECTION_CREATE_DRAFTS'
			| 'COLLECTION_PUBLISH'
			| 'COLLECTION_CARD_COMMENT'
			| 'COLLECTION_CARD_UNVERIFY'
			| 'COLLECTION_MANAGE_CARD_SETTINGS'
			| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
			| 'COLLECTION_ANNOUNCEMENT'
			| 'COLLECTION_CARD_ARCHIVE'
			| 'COLLECTION_CARD_DELETE'
			| 'COLLECTION_CREATE_DRAFT_EXISTING'
			| 'COLLECTION_CREATE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
			| 'COLLECTION_FOLDER_DELETE'
			| 'COLLECTION_DELETE'
			| 'COLLECTION_MANAGE_CARDS'
			| 'COLLECTION_MANAGE_SETTINGS'
			| 'COLLECTION_MANAGE_PERMISSIONS'
			| 'COLLECTION_VIEW_USER_ANALYTICS'
			| 'COLLECTION_VIEW_CARD_ANALYTICS'
			| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
			| 'COLLECTION_MANAGE_TAGS'
			| 'COLLECTION_MANAGE_TEMPLATES'
			| 'GROUP_DELETE'
			| 'GROUP_MANAGE'
			| 'KT_DELETE'
			| 'KT_EDIT'
			| 'KT_MANAGE_PERMISSIONS'
			| 'KT_VIEW'
			| 'PAGE_DELETE'
			| 'PAGE_EDIT'
			| 'PAGE_MANAGE_PERMISSIONS'
			| 'PAGE_VIEW'
			| 'SOURCE_DELETE'
			| 'SOURCE_MANAGE'
			| 'SOURCE_VIEW'
			| 'WS_CREATE_AGENTS'
			| 'WS_CREATE_COLLECTIONS'
			| 'WS_CREATE_GROUPS'
			| 'WS_CREATE_KTS'
			| 'WS_CREATE_PAGES'
			| 'WS_CREATE_SOURCES'
			| 'WS_CREATE_WORKSPACES'
			| 'WS_MANAGE_ALL_AGENTS'
			| 'WS_MANAGE_ALL_COLLECTIONS'
			| 'WS_MANAGE_ALL_GROUPS'
			| 'WS_MANAGE_ALL_KTS'
			| 'WS_MANAGE_ALL_PAGES'
			| 'WS_MANAGE_ALL_SOURCES'
			| 'WS_MANAGE_APPS_INTS'
			| 'WS_MANAGE_ASSIST'
			| 'WS_MANAGE_BILLING'
			| 'WS_MANAGE_HRIS'
			| 'WS_MANAGE_SSO'
			| 'WS_MANAGE_ROLES'
			| 'WS_MANAGE_USERS'
			| 'WS_MANAGE_SETTINGS'
			| 'WS_VIEW_ANALYTICS'
		>;
		/** ID of the collection */
		id?: string;
		/** A hex value for the color of the Collection */
		color?: string;
		collectionStats?: GuruCollectionStatsInput;
		/** The date that the Collection was last synced from the source */
		lastSyncedDate?: string;
		/** The URL where the content of the Collection is being synced from */
		topLevelSyncLocation?: string;
		publicCards?: number;
		madeByGuru?: boolean;
		homeBoardSlug?: string;
		defaultVerificationInterval?: number;
		defaultVerificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
		/** Flag for whether this Collection has been deleted */
		deleted?: boolean;
		defaultVerifier?: string;
		publicCardsEnabled?: boolean;
		/** Number of cards in this Collection */
		cards?: number;
		/** Collection Description */
		description?: string;
		token?: string;
		/** Returns all Tag objects associated with this collection */
		tags?: number;
		team?: GuruTeamInput;
		/** If this Collection has been synced, this will return the type. Types include: Zendesk, Confluence, Google Drive, and Manual. */
		syncType?:
			| 'ZENDESK'
			| 'ZENDESK_IMPORT'
			| 'CONFLUENCE'
			| 'MANUAL'
			| 'GOOGLE_DRIVE'
			| 'ZENEFITS'
			| 'BOX'
			| 'KUSTOMER'
			| 'DROPBOX'
			| 'SALESFORCE'
			| 'GURU';
		/** The slug is the URL to get to this Collection */
		slug?: string;
		/** The type can be either INTERNAL or EXTERNAL. EXTERNAL indicates that the card is from a synced Collection. */
		collectionType?: 'INTERNAL' | 'EXTERNAL';
		syncVerificationEnabled?: boolean;
		/** The type can be FRAMEWORK, ONBOARDING, USER or EXTERNAL. */
		collectionTypeDetail?:
			| 'ONBOARDING'
			| 'FRAMEWORK'
			| 'USER'
			| 'EXTERNAL'
			| 'SOURCE'
			| 'WELCOME'
			| 'ONBOARDING_UNEDITED';
		/** Number of boards in this Collection */
		boards?: number;
		verificationInterval?: number;
		emoji?: string;
	};
	'collections.delete': {
		/** The ID of the collection */
		collectionId: string;
	};
	'collections.get': {
		/** The ID of the collection */
		collectionId: string;
	};
	'collections.list': {
		/** Search term */
		search?: string;
		/** Sort field */
		sortField?: string;
		/** Sort order */
		sortDir?: string;
		/** Filter */
		filter?: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'collections.update': {
		/** The ID of the collection */
		collectionId: string;
		/** Collection Name */
		name?: string;
		readOnly?: boolean;
		permissions?: Array<
			| 'AGENT_DELETE'
			| 'AGENT_MANAGE_ALL_AUTOMATIONS'
			| 'AGENT_MANAGE_OWN_AUTOMATIONS'
			| 'AGENT_MANAGE_PERMISSIONS'
			| 'AGENT_MANAGE_QUESTIONS'
			| 'AGENT_MANAGE_SETTINGS'
			| 'AGENT_VIEW'
			| 'AGENT_VIEW_ANALYTICS'
			| 'AGENT_VERIFY_SOURCES'
			| 'COLLECTION_VIEW'
			| 'COLLECTION_CARD_VERIFY'
			| 'COLLECTION_CREATE_DRAFTS'
			| 'COLLECTION_PUBLISH'
			| 'COLLECTION_CARD_COMMENT'
			| 'COLLECTION_CARD_UNVERIFY'
			| 'COLLECTION_MANAGE_CARD_SETTINGS'
			| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
			| 'COLLECTION_ANNOUNCEMENT'
			| 'COLLECTION_CARD_ARCHIVE'
			| 'COLLECTION_CARD_DELETE'
			| 'COLLECTION_CREATE_DRAFT_EXISTING'
			| 'COLLECTION_CREATE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
			| 'COLLECTION_FOLDER_DELETE'
			| 'COLLECTION_DELETE'
			| 'COLLECTION_MANAGE_CARDS'
			| 'COLLECTION_MANAGE_SETTINGS'
			| 'COLLECTION_MANAGE_PERMISSIONS'
			| 'COLLECTION_VIEW_USER_ANALYTICS'
			| 'COLLECTION_VIEW_CARD_ANALYTICS'
			| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
			| 'COLLECTION_MANAGE_TAGS'
			| 'COLLECTION_MANAGE_TEMPLATES'
			| 'GROUP_DELETE'
			| 'GROUP_MANAGE'
			| 'KT_DELETE'
			| 'KT_EDIT'
			| 'KT_MANAGE_PERMISSIONS'
			| 'KT_VIEW'
			| 'PAGE_DELETE'
			| 'PAGE_EDIT'
			| 'PAGE_MANAGE_PERMISSIONS'
			| 'PAGE_VIEW'
			| 'SOURCE_DELETE'
			| 'SOURCE_MANAGE'
			| 'SOURCE_VIEW'
			| 'WS_CREATE_AGENTS'
			| 'WS_CREATE_COLLECTIONS'
			| 'WS_CREATE_GROUPS'
			| 'WS_CREATE_KTS'
			| 'WS_CREATE_PAGES'
			| 'WS_CREATE_SOURCES'
			| 'WS_CREATE_WORKSPACES'
			| 'WS_MANAGE_ALL_AGENTS'
			| 'WS_MANAGE_ALL_COLLECTIONS'
			| 'WS_MANAGE_ALL_GROUPS'
			| 'WS_MANAGE_ALL_KTS'
			| 'WS_MANAGE_ALL_PAGES'
			| 'WS_MANAGE_ALL_SOURCES'
			| 'WS_MANAGE_APPS_INTS'
			| 'WS_MANAGE_ASSIST'
			| 'WS_MANAGE_BILLING'
			| 'WS_MANAGE_HRIS'
			| 'WS_MANAGE_SSO'
			| 'WS_MANAGE_ROLES'
			| 'WS_MANAGE_USERS'
			| 'WS_MANAGE_SETTINGS'
			| 'WS_VIEW_ANALYTICS'
		>;
		/** ID of the collection */
		id?: string;
		/** A hex value for the color of the Collection */
		color?: string;
		collectionStats?: GuruCollectionStatsInput;
		/** The date that the Collection was last synced from the source */
		lastSyncedDate?: string;
		/** The URL where the content of the Collection is being synced from */
		topLevelSyncLocation?: string;
		publicCards?: number;
		madeByGuru?: boolean;
		homeBoardSlug?: string;
		defaultVerificationInterval?: number;
		defaultVerificationType?: 'ABSOLUTE' | 'RELATIVE' | 'MANUAL';
		/** Flag for whether this Collection has been deleted */
		deleted?: boolean;
		defaultVerifier?: string;
		publicCardsEnabled?: boolean;
		/** Number of cards in this Collection */
		cards?: number;
		/** Collection Description */
		description?: string;
		token?: string;
		/** Returns all Tag objects associated with this collection */
		tags?: number;
		team?: GuruTeamInput;
		/** If this Collection has been synced, this will return the type. Types include: Zendesk, Confluence, Google Drive, and Manual. */
		syncType?:
			| 'ZENDESK'
			| 'ZENDESK_IMPORT'
			| 'CONFLUENCE'
			| 'MANUAL'
			| 'GOOGLE_DRIVE'
			| 'ZENEFITS'
			| 'BOX'
			| 'KUSTOMER'
			| 'DROPBOX'
			| 'SALESFORCE'
			| 'GURU';
		/** The slug is the URL to get to this Collection */
		slug?: string;
		/** The type can be either INTERNAL or EXTERNAL. EXTERNAL indicates that the card is from a synced Collection. */
		collectionType?: 'INTERNAL' | 'EXTERNAL';
		syncVerificationEnabled?: boolean;
		/** The type can be FRAMEWORK, ONBOARDING, USER or EXTERNAL. */
		collectionTypeDetail?:
			| 'ONBOARDING'
			| 'FRAMEWORK'
			| 'USER'
			| 'EXTERNAL'
			| 'SOURCE'
			| 'WELCOME'
			| 'ONBOARDING_UNEDITED';
		/** Number of boards in this Collection */
		boards?: number;
		verificationInterval?: number;
		emoji?: string;
	};
	'commentReplies.create': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
		/** ID of the comment reply */
		id?: string;
		/** Comment content (max length: 2500 characters) */
		content: string;
		owner?: GuruUserInput;
	};
	'commentReplies.delete': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
		/** The ID of the comment reply */
		commentReplyId: string;
	};
	'commentReplies.list': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'commentReplies.update': {
		/** The ID of the card */
		cardId: string;
		/** The ID of the comment */
		commentId: string;
		/** The ID of the comment reply */
		commentReplyId: string;
		/** ID of the comment reply */
		id?: string;
		/** Comment content (max length: 2500 characters) */
		content: string;
		owner?: GuruUserInput;
	};
	'documents.search': {
		activitySubType?: string;
		/** Continuation token from the previous response. */
		token?: string;
		includeFacets?: boolean;
		includeSnippets?: boolean;
		includeContent?: boolean;
		chunkDocs?: boolean;
		sourceTypes?: Array<string>;
		agentId?: string;
		query?: GuruExpressionInput;
		startIndex?: number;
		collectionIds?: Array<string>;
		sorts?: Array<GuruSortInput>;
		queryType?: 'cards' | 'archived' | 'draft' | 'legacy' | 'search_cards';
		searchTerms?: string;
		maxResults?: number;
		showArchived?: boolean;
		collectionUids?: Array<number>;
		sourceIds?: Array<string>;
		phrase?: string;
	};
	'folderItems.list': {
		/** ID of the Folder */
		folderId: string;
		/** Continuation token from the previous response. */
		token?: string;
		/** Specifies the level of detail included in card items. Default value is BASIC */
		cardDetail?: 'NONE' | 'BASIC' | 'FULL';
	};
	'folderPermissions.list': {
		folderId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'folderPermissions.listEffective': {
		folderId: string;
	};
	'folders.create': {
		/** The item id of the item after which this item should be added. May also be 'first' or 'last' to indicate the first or last position respectively. Defaults to 'last' if unspecified. */
		prevSiblingItemId?: string;
		parentFolderId?: string;
		/** An optional short description of the directory */
		description?: string;
		collection?: GuruCollectionModelInput;
		/** The title of the directory */
		title: string;
	};
	'folders.delete': {
		/** ID of the Folder */
		folderId: string;
		/** The Remove Type: Default is FOLDERS_ONLY */
		removeType?: 'FOLDERS_ONLY' | 'FOLDERS_AND_CARDS' | 'PROMOTE_TO_PARENT';
	};
	'folders.exportPdf': {
		/** The ID of the folder */
		folderId: string;
	};
	'folders.get': {
		/** The ID of the Folder */
		folderId: string;
		/** The ID of the collection */
		collection?: string;
		activitySubType?: string;
		application?: string;
		activityId?: string;
	};
	'folders.getParent': {
		folderId: string;
	};
	'folders.list': {
		/** Continuation token from the previous response. */
		token?: string;
		/** Sort Field */
		sortField?: 'title' | 'lastModified';
		/** Sort Order */
		sortOrder?: 'ASC' | 'DESC';
		/** Query */
		q?: string;
		/** Search Term */
		search?: string;
		/** Collection */
		collection?: string;
		/** A comma-separated list of Folder IDs */
		folderIds?: string;
		/** A comma-separated list of Folder Legacy Types to filter by: BOARD_GROUP, BOARD or SECTION */
		legacyTypes?: string;
	};
	'folders.search': {
		/** Search terms */
		terms: string;
		/** The ID of a collection */
		collectionId?: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'folders.update': {
		/** ID of the Folder */
		folderId: string;
		/** An optional short description of the directory */
		description?: string;
		collection?: GuruCollectionModelInput;
		/** The title of the directory */
		title?: string;
	};
	'groupCollections.list': {
		groupId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'groupMembers.addMany': {
		/** The ID of the group */
		groupId: string;
		/** Continuation token from the previous response. */
		token?: string;
		members?: Array<GuruUserGroupMemberInput>;
	};
	'groupMembers.list': {
		/** The ID of the group */
		groupId: string;
		/** Continuation token from the previous response. */
		token?: string;
		/** Search Term */
		search?: string;
		/** Sort Field */
		sortField?: string;
		/** Sort Order */
		sortDir?: string;
	};
	'groupMembers.remove': {
		groupId: string;
		memberId: string;
	};
	'groups.create': {
		/** Group Name */
		name?: string;
		/** ID of the group */
		id?: string;
		members?: Array<GuruUserGroupMemberInput>;
		role?: 'ADMIN' | 'AUTHOR' | 'MEMBER' | 'COLL_ADMIN';
		team?: GuruTeamInput;
		expertIdRank?: number;
		numberOfCardsAsVerifier?: number;
		managedByScim?: boolean;
		groupIdentifier?: string;
		numberOfMembers?: number;
		modifiable?: boolean;
		userModifiable?: boolean;
		singleUser?: boolean;
	};
	'groups.delete': {
		/** The ID of the group */
		groupId: string;
	};
	'groups.get': {
		/** The ID of the group */
		groupId: string;
	};
	'groups.list': {
		/** Search term */
		search?: string;
		/** Sort field */
		sortField?: string;
		/** Sort direction */
		sortDir?: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'groups.update': {
		/** The ID of the group */
		groupId: string;
		/** Group Name */
		name?: string;
		/** ID of the group */
		id?: string;
		members?: Array<GuruUserGroupMemberInput>;
		role?: 'ADMIN' | 'AUTHOR' | 'MEMBER' | 'COLL_ADMIN';
		team?: GuruTeamInput;
		expertIdRank?: number;
		numberOfCardsAsVerifier?: number;
		managedByScim?: boolean;
		groupIdentifier?: string;
		numberOfMembers?: number;
		modifiable?: boolean;
		userModifiable?: boolean;
		singleUser?: boolean;
	};
	'knowledgeAgentAccess.create': {
		/** Knowledge Agent ID */
		agentId: string;
		group?: GuruUserGroupInput;
		role?: 'ADMIN' | 'EXPERT' | 'VIEWER';
		objectRole?: GuruRoleInput;
	};
	'knowledgeAgentAccess.delete': {
		/** Knowledge Agent ID */
		agentId: string;
		/** Group ID */
		groupId: string;
	};
	'knowledgeAgentAccess.list': {
		/** Knowledge Agent ID */
		agentId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'knowledgeAgentAccess.update': {
		/** Knowledge Agent ID */
		agentId: string;
		/** Group ID */
		groupId: string;
		group?: GuruUserGroupInput;
		role?: 'ADMIN' | 'EXPERT' | 'VIEWER';
		objectRole?: GuruRoleInput;
	};
	'knowledgeAgentSources.list': {
		/** Knowledge Agent ID */
		agentId: string;
	};
	'knowledgeAgents.create': {
		id?: string;
		name?: string;
		description?: string;
		sources?: Array<GuruSourceInput>;
		collections?: Array<GuruCollectionModelInput>;
		isDefault?: boolean;
		useAllSources?: boolean;
		imageUrl?: string;
		noAnswerMessage?: string;
		urls?: Array<GuruKnowledgeAgentUrlInput>;
		limitSlackResponsesToAllMembersContent?: boolean;
		limitMSTeamsResponsesToAllMembersContent?: boolean;
		slackAutoRespondThreadFollowups?: boolean;
		legacyMode?: boolean;
		allowInSearchBar?: boolean;
		tone?: string;
		defaultSystemTone?: string;
		answerPrompt?: string;
		defaultSystemAnswerPrompt?: string;
		researchAllowed?: boolean;
		chatAllowed?: boolean;
		trackingEnabled?: boolean;
		color?: string;
		webSearchMode?: 'DISABLED' | 'SPECIFIC_SITES' | 'ENTIRE_WEB';
		webSearchSites?: Array<GuruWebSearchSiteInput>;
		permissions?: Array<
			| 'AGENT_DELETE'
			| 'AGENT_MANAGE_ALL_AUTOMATIONS'
			| 'AGENT_MANAGE_OWN_AUTOMATIONS'
			| 'AGENT_MANAGE_PERMISSIONS'
			| 'AGENT_MANAGE_QUESTIONS'
			| 'AGENT_MANAGE_SETTINGS'
			| 'AGENT_VIEW'
			| 'AGENT_VIEW_ANALYTICS'
			| 'AGENT_VERIFY_SOURCES'
			| 'COLLECTION_VIEW'
			| 'COLLECTION_CARD_VERIFY'
			| 'COLLECTION_CREATE_DRAFTS'
			| 'COLLECTION_PUBLISH'
			| 'COLLECTION_CARD_COMMENT'
			| 'COLLECTION_CARD_UNVERIFY'
			| 'COLLECTION_MANAGE_CARD_SETTINGS'
			| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
			| 'COLLECTION_ANNOUNCEMENT'
			| 'COLLECTION_CARD_ARCHIVE'
			| 'COLLECTION_CARD_DELETE'
			| 'COLLECTION_CREATE_DRAFT_EXISTING'
			| 'COLLECTION_CREATE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
			| 'COLLECTION_FOLDER_DELETE'
			| 'COLLECTION_DELETE'
			| 'COLLECTION_MANAGE_CARDS'
			| 'COLLECTION_MANAGE_SETTINGS'
			| 'COLLECTION_MANAGE_PERMISSIONS'
			| 'COLLECTION_VIEW_USER_ANALYTICS'
			| 'COLLECTION_VIEW_CARD_ANALYTICS'
			| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
			| 'COLLECTION_MANAGE_TAGS'
			| 'COLLECTION_MANAGE_TEMPLATES'
			| 'GROUP_DELETE'
			| 'GROUP_MANAGE'
			| 'KT_DELETE'
			| 'KT_EDIT'
			| 'KT_MANAGE_PERMISSIONS'
			| 'KT_VIEW'
			| 'PAGE_DELETE'
			| 'PAGE_EDIT'
			| 'PAGE_MANAGE_PERMISSIONS'
			| 'PAGE_VIEW'
			| 'SOURCE_DELETE'
			| 'SOURCE_MANAGE'
			| 'SOURCE_VIEW'
			| 'WS_CREATE_AGENTS'
			| 'WS_CREATE_COLLECTIONS'
			| 'WS_CREATE_GROUPS'
			| 'WS_CREATE_KTS'
			| 'WS_CREATE_PAGES'
			| 'WS_CREATE_SOURCES'
			| 'WS_CREATE_WORKSPACES'
			| 'WS_MANAGE_ALL_AGENTS'
			| 'WS_MANAGE_ALL_COLLECTIONS'
			| 'WS_MANAGE_ALL_GROUPS'
			| 'WS_MANAGE_ALL_KTS'
			| 'WS_MANAGE_ALL_PAGES'
			| 'WS_MANAGE_ALL_SOURCES'
			| 'WS_MANAGE_APPS_INTS'
			| 'WS_MANAGE_ASSIST'
			| 'WS_MANAGE_BILLING'
			| 'WS_MANAGE_HRIS'
			| 'WS_MANAGE_SSO'
			| 'WS_MANAGE_ROLES'
			| 'WS_MANAGE_USERS'
			| 'WS_MANAGE_SETTINGS'
			| 'WS_VIEW_ANALYTICS'
		>;
		verificationAgentEnabled?: boolean;
		filterConfig?: GuruKnowledgeAgentFilterConfigInput;
		agentType?: 'DEEP_AGENT' | 'LEGACY';
	};
	'knowledgeAgents.get': {
		/** Knowledge Agent ID */
		agentId: string;
	};
	'knowledgeAgents.list': {
		/** role */
		role?: Array<'ADMIN' | 'EXPERT' | 'VIEWER'>;
		/** filter on allowInSearchBar value */
		allowInSearchBar?: boolean;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'knowledgeAgents.update': {
		/** Knowledge Agent ID */
		agentId: string;
		id?: string;
		name?: string;
		description?: string;
		sources?: Array<GuruSourceInput>;
		collections?: Array<GuruCollectionModelInput>;
		isDefault?: boolean;
		useAllSources?: boolean;
		imageUrl?: string;
		noAnswerMessage?: string;
		urls?: Array<GuruKnowledgeAgentUrlInput>;
		limitSlackResponsesToAllMembersContent?: boolean;
		limitMSTeamsResponsesToAllMembersContent?: boolean;
		slackAutoRespondThreadFollowups?: boolean;
		legacyMode?: boolean;
		allowInSearchBar?: boolean;
		tone?: string;
		defaultSystemTone?: string;
		answerPrompt?: string;
		defaultSystemAnswerPrompt?: string;
		researchAllowed?: boolean;
		chatAllowed?: boolean;
		trackingEnabled?: boolean;
		color?: string;
		webSearchMode?: 'DISABLED' | 'SPECIFIC_SITES' | 'ENTIRE_WEB';
		webSearchSites?: Array<GuruWebSearchSiteInput>;
		permissions?: Array<
			| 'AGENT_DELETE'
			| 'AGENT_MANAGE_ALL_AUTOMATIONS'
			| 'AGENT_MANAGE_OWN_AUTOMATIONS'
			| 'AGENT_MANAGE_PERMISSIONS'
			| 'AGENT_MANAGE_QUESTIONS'
			| 'AGENT_MANAGE_SETTINGS'
			| 'AGENT_VIEW'
			| 'AGENT_VIEW_ANALYTICS'
			| 'AGENT_VERIFY_SOURCES'
			| 'COLLECTION_VIEW'
			| 'COLLECTION_CARD_VERIFY'
			| 'COLLECTION_CREATE_DRAFTS'
			| 'COLLECTION_PUBLISH'
			| 'COLLECTION_CARD_COMMENT'
			| 'COLLECTION_CARD_UNVERIFY'
			| 'COLLECTION_MANAGE_CARD_SETTINGS'
			| 'COLLECTION_MANAGE_CARD_PERMISSIONS'
			| 'COLLECTION_ANNOUNCEMENT'
			| 'COLLECTION_CARD_ARCHIVE'
			| 'COLLECTION_CARD_DELETE'
			| 'COLLECTION_CREATE_DRAFT_EXISTING'
			| 'COLLECTION_CREATE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDERS'
			| 'COLLECTION_MANAGE_FOLDER_PERMISSIONS'
			| 'COLLECTION_FOLDER_DELETE'
			| 'COLLECTION_DELETE'
			| 'COLLECTION_MANAGE_CARDS'
			| 'COLLECTION_MANAGE_SETTINGS'
			| 'COLLECTION_MANAGE_PERMISSIONS'
			| 'COLLECTION_VIEW_USER_ANALYTICS'
			| 'COLLECTION_VIEW_CARD_ANALYTICS'
			| 'COLLECTION_VIEW_AUTHOR_ANALYTICS'
			| 'COLLECTION_MANAGE_TAGS'
			| 'COLLECTION_MANAGE_TEMPLATES'
			| 'GROUP_DELETE'
			| 'GROUP_MANAGE'
			| 'KT_DELETE'
			| 'KT_EDIT'
			| 'KT_MANAGE_PERMISSIONS'
			| 'KT_VIEW'
			| 'PAGE_DELETE'
			| 'PAGE_EDIT'
			| 'PAGE_MANAGE_PERMISSIONS'
			| 'PAGE_VIEW'
			| 'SOURCE_DELETE'
			| 'SOURCE_MANAGE'
			| 'SOURCE_VIEW'
			| 'WS_CREATE_AGENTS'
			| 'WS_CREATE_COLLECTIONS'
			| 'WS_CREATE_GROUPS'
			| 'WS_CREATE_KTS'
			| 'WS_CREATE_PAGES'
			| 'WS_CREATE_SOURCES'
			| 'WS_CREATE_WORKSPACES'
			| 'WS_MANAGE_ALL_AGENTS'
			| 'WS_MANAGE_ALL_COLLECTIONS'
			| 'WS_MANAGE_ALL_GROUPS'
			| 'WS_MANAGE_ALL_KTS'
			| 'WS_MANAGE_ALL_PAGES'
			| 'WS_MANAGE_ALL_SOURCES'
			| 'WS_MANAGE_APPS_INTS'
			| 'WS_MANAGE_ASSIST'
			| 'WS_MANAGE_BILLING'
			| 'WS_MANAGE_HRIS'
			| 'WS_MANAGE_SSO'
			| 'WS_MANAGE_ROLES'
			| 'WS_MANAGE_USERS'
			| 'WS_MANAGE_SETTINGS'
			| 'WS_VIEW_ANALYTICS'
		>;
		verificationAgentEnabled?: boolean;
		filterConfig?: GuruKnowledgeAgentFilterConfigInput;
		agentType?: 'DEEP_AGENT' | 'LEGACY';
	};
	'mentions.list': {
		/** Continuation token from the previous response. */
		token?: string;
		sortField?: 'cardTitle' | 'creator' | 'dateSent';
		sortOrder?: 'ASC' | 'DESC';
	};
	'people.get': {
		/** ID */
		id: string;
		/** Extended results */
		extended?: boolean;
	};
	'people.listDirectReports': {
		/** User ID */
		userId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'people.update': {
		/** ID */
		id: string;
		displayName?: string;
		manager?: GuruPersonInput;
		deleted?: boolean;
		startDate?: string;
		userId?: string;
		directReports?: Array<GuruPersonInput>;
		pronouns?: string;
		jobTitle?: string;
		workTeamName?: string;
		workTeamId?: string;
		workLocationName?: string;
		workLocationId?: string;
		workingHours?: string;
		workingTimezone?: string;
		phoneNumber?: string;
		linkedInProfile?: string;
		slackProfileDetails?: Array<GuruInternalProfileSlackDetailInput>;
		msTeamsProfileUrl?: string;
		syncedFields?: Array<string>;
		totalNumDirectReports?: number;
		synced?: boolean;
		/** The user's first name */
		firstName: string;
		/** The user's last name */
		lastName: string;
		/** The status of a User can be ACTIVE or PENDING. The User must verify their email address to be considered ACTIVE. */
		status?: 'ACTIVE' | 'PENDING';
		/** The user's email address */
		email: string;
		userProfile?: GuruUserProfileInput;
		/** The profile picture url for the user */
		profilePicUrl?: string;
		joinedDate?: string;
		extendedInfo?: GuruUserExtendedInfoInput;
		userType?: 'USER' | 'KNOWLEDGE_AGENT';
		custom?: Record<string, Record<string, GuruJsonValue>>;
	};
	'questions.ask': {
		question: string;
		agentId?: string;
		minimalAnswerOnly?: boolean;
		bypassQuestionDetection?: boolean;
		context?: GuruExternalChatMessageContextInput;
		chatThreadId?: string;
	};
	'questions.getResult': {
		/** Chat thread ID */
		threadId: string;
		/** Turn ID */
		turnId: string;
	};
	'tagCategories.create': {
		/** The ID of the team */
		teamId: string;
		name?: string;
		id?: string;
		defaultCategory?: boolean;
		tags?: Array<GuruTagInput>;
		collection?: GuruCollectionModelInput;
	};
	'tagCategories.delete': {
		/** The ID of the tag category */
		tagCategoryId: string;
		/** The ID of the team */
		teamId: string;
	};
	'tagCategories.list': {
		/** The ID of the team */
		teamId: string;
		/** Continuation token from the previous response. */
		token?: string;
	};
	'tagCategories.update': {
		/** The ID of the tag category */
		tagCategoryId: string;
		/** The ID of the team */
		teamId: string;
		name?: string;
		id?: string;
		defaultCategory?: boolean;
		tags?: Array<GuruTagInput>;
		collection?: GuruCollectionModelInput;
	};
	'tags.create': {
		/** The ID of the team */
		teamId: string;
		/** The name of the Tag */
		value?: string;
		/** The ID of the Tag */
		id?: string;
		/** The number of cards associated with this Tag */
		numberOfCards?: number;
		/** If the tag belongs to a category, this is the ID for the category */
		categoryId?: string;
		/** If the tag belongs to a category, this is the name for the category */
		categoryName?: string;
	};
	'tags.get': {
		/** The ID of the tag */
		tagId: string;
		/** The ID of the team */
		teamId: string;
	};
	'tags.update': {
		/** The ID of the tag */
		tagId: string;
		/** The ID of the team */
		teamId: string;
		/** The name of the Tag */
		value?: string;
		/** The ID of the Tag */
		id?: string;
		/** The number of cards associated with this Tag */
		numberOfCards?: number;
		/** If the tag belongs to a category, this is the ID for the category */
		categoryId?: string;
		/** If the tag belongs to a category, this is the name for the category */
		categoryName?: string;
	};
	'teamMembers.list': {
		/** Continuation token from the previous response. */
		token?: string;
		/** Search term */
		search?: string;
		/** Sort Field */
		sortField?: string;
		/** Sort Direction */
		sortDir?: string;
		/** User Type Filter */
		userType?: string;
	};
	'teams.getStats': {
		/** The ID of the team */
		teamId: string;
	};
	'teams.list': {
		/** Continuation token from the previous response. */
		token?: string;
	};
	'users.me': Record<string, never>;
};

type GuruDocumentedOutputs = {
	'analytics.list': {
		data?: Array<GuruEvent> | null;
		nextPageToken?: string | null;
	};
	'announcementStats.exportUsers': GuruBulkOperationResponse;
	'announcementStats.get': GuruAnnouncementInsightSummary;
	'announcementStats.getSummary': GuruAnnouncementInsightSummary;
	'announcementStats.listUsers': {
		data?: Array<GuruAnnouncementUser> | null;
		nextPageToken?: string | null;
	};
	'announcements.create': GuruKnowledgeAlertDelegated;
	'announcements.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'announcements.get': GuruKnowledgeAlertNotification;
	'announcements.list': {
		data?: Array<GuruKnowledgeAlertDelegated> | null;
		nextPageToken?: string | null;
	};
	'announcements.listForTeam': {
		data?: Array<GuruKnowledgeAlertNotification> | null;
		nextPageToken?: string | null;
	};
	'announcements.markRead': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'announcements.sendReminder': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'answers.archive': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'answers.assign': GuruAnswer;
	'answers.restore': GuruAnswer;
	'answers.unassign': GuruAnswer;
	'cardComments.create': GuruCardComment;
	'cardComments.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'cardComments.get': GuruCardComment;
	'cardComments.list': {
		data?: Array<GuruCardComment> | null;
		nextPageToken?: string | null;
	};
	'cardComments.listAll': {
		data?: Array<GuruCardCommentResult> | null;
		nextPageToken?: string | null;
	};
	'cardComments.reopen': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'cardComments.resolve': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'cardComments.update': GuruCardComment;
	'cardFavoriteLists.list': {
		data?: Array<GuruFavoriteList> | null;
		nextPageToken?: string | null;
	};
	'cardFolders.list': {
		data?: Array<GuruFolder> | null;
		nextPageToken?: string | null;
	};
	'cardManager.search': {
		data?: Array<GuruCard> | null;
		nextPageToken?: string | null;
	};
	'cardManager.searchByQuery': {
		data?: Array<GuruCard> | null;
		nextPageToken?: string | null;
	};
	'cardTemplates.create': GuruCardTemplate;
	'cardTemplates.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'cardTemplates.get': GuruCardTemplate;
	'cardTemplates.list': {
		data?: Array<GuruCardTemplate> | null;
		nextPageToken?: string | null;
	};
	'cardTemplates.update': GuruCardTemplate;
	'cardVerifiers.get': GuruUserVerifier;
	'cardVerifiers.list': {
		data?: Array<GuruUserVerifier> | null;
		nextPageToken?: string | null;
	};
	'cardVerifiers.replace': GuruCardVerifiers;
	'cardVersions.get': GuruCard;
	'cardVersions.list': {
		data?: Array<GuruCard> | null;
		nextPageToken?: string | null;
	};
	'cards.create': GuruCard;
	'cards.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'cards.get': {
		data?: GuruCard | null;
		nextPageToken?: string | null;
	};
	'cards.listUnverified': {
		data?: Array<GuruCard> | null;
		nextPageToken?: string | null;
	};
	'cards.search': {
		data?: Array<GuruCard> | null;
		nextPageToken?: string | null;
	};
	'cards.unverify': GuruCard;
	'cards.update': GuruCard;
	'cards.verify': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'collectionAccess.create': GuruUserGroupAccess;
	'collectionAccess.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'collectionAccess.list': {
		data?: Array<GuruUserGroupAccess> | null;
		nextPageToken?: string | null;
	};
	'collectionAccess.update': GuruUserGroupAccess;
	'collectionAuthors.list': {
		data?: Array<GuruUserGroupAccess> | null;
		nextPageToken?: string | null;
	};
	'collections.create': GuruCollectionModel;
	'collections.delete': GuruTeam;
	'collections.get': GuruCollectionModel;
	'collections.list': {
		data?: Array<GuruCollectionModel> | null;
		nextPageToken?: string | null;
	};
	'collections.update': GuruTeam;
	'commentReplies.create': GuruCardCommentReply;
	'commentReplies.delete':
		| GuruCardCommentReply
		| {
				/** Guru accepted the call; it answered with no body. */ success: true;
				status: number;
		  };
	'commentReplies.list': {
		data?: Array<GuruCardCommentReply> | null;
		nextPageToken?: string | null;
	};
	'commentReplies.update': GuruCardCommentReply;
	'documents.search': {
		data?: GuruDocumentSearchResponse | null;
		nextPageToken?: string | null;
	};
	'folderItems.list': {
		data?: Array<GuruFolderItem> | null;
		nextPageToken?: string | null;
	};
	'folderPermissions.list': {
		data?: Array<GuruBoardPermission> | null;
		nextPageToken?: string | null;
	};
	'folderPermissions.listEffective': GuruEffectivePermissions;
	'folders.create': GuruSubFolder;
	'folders.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'folders.exportPdf': FileOutput;
	'folders.get': GuruFolder;
	'folders.getParent': GuruFolder;
	'folders.list': {
		data?: Array<GuruFolder> | null;
		nextPageToken?: string | null;
	};
	'folders.search': {
		data?: Array<GuruFolder> | null;
		nextPageToken?: string | null;
	};
	'folders.update': GuruFolder;
	'groupCollections.list': {
		data?: Array<GuruGroupCollectionAccess> | null;
		nextPageToken?: string | null;
	};
	'groupMembers.addMany': {
		data?: Array<GuruUserGroupMember> | null;
		nextPageToken?: string | null;
	};
	'groupMembers.list': {
		data?: Array<GuruUserGroupMember> | null;
		nextPageToken?: string | null;
	};
	'groupMembers.remove': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'groups.create': GuruUserGroup;
	'groups.delete': GuruUserGroup;
	'groups.get': GuruUserGroup;
	'groups.list': {
		data?: Array<GuruUserGroup> | null;
		nextPageToken?: string | null;
	};
	'groups.update': GuruUserGroup;
	'knowledgeAgentAccess.create': GuruKnowledgeAgentAccess;
	'knowledgeAgentAccess.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'knowledgeAgentAccess.list': {
		data?: Array<GuruKnowledgeAgentAccess> | null;
		nextPageToken?: string | null;
	};
	'knowledgeAgentAccess.update': GuruKnowledgeAgentAccess;
	'knowledgeAgentSources.list': GuruKnowledgeAgentAccessibleSources;
	'knowledgeAgents.create': GuruKnowledgeAgent;
	'knowledgeAgents.get': GuruKnowledgeAgent;
	'knowledgeAgents.list': {
		data?: Array<GuruKnowledgeAgent> | null;
		nextPageToken?: string | null;
	};
	'knowledgeAgents.update': GuruKnowledgeAgent;
	'mentions.list': {
		data?: Array<GuruMentionNotification> | null;
		nextPageToken?: string | null;
	};
	'people.get': GuruPerson;
	'people.listDirectReports':
		| {
				data?: Array<GuruPerson> | null;
				nextPageToken?: string | null;
		  }
		| {
				/** Guru accepted the call; it answered with no body. */ success: true;
				status: number;
		  };
	'people.update': GuruPerson;
	'questions.ask':
		| GuruChatAskResponse
		| {
				/** Guru accepted the call; it answered with no body. */ success: true;
				status: number;
		  };
	'questions.getResult':
		| GuruChatAskResponse
		| {
				/** Guru accepted the call; it answered with no body. */ success: true;
				status: number;
		  };
	'tagCategories.create': GuruTagCategory;
	'tagCategories.delete': {
		/** Guru accepted the call; it answered with no body. */
		success: true;
		status: number;
	};
	'tagCategories.list': {
		data?: Array<GuruTagCategory> | null;
		nextPageToken?: string | null;
	};
	'tagCategories.update': GuruTagCategory;
	'tags.create': GuruTag;
	'tags.get': GuruTag;
	'tags.update': GuruTag;
	'teamMembers.list': {
		data?: Array<GuruTeamUser> | null;
		nextPageToken?: string | null;
	};
	'teams.getStats': GuruTeamStats;
	'teams.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			dateCreated?: string | null;
		}> | null;
		nextPageToken?: string | null;
	};
	'users.me': GuruWhoAmI;
};

export type GuruOperationOutputs = {
	[Id in keyof GuruDocumentedOutputs]:
		| GuruDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
