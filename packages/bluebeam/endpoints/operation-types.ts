// Generated from Bluebeam's OpenAPI spec (https://developers.bluebeam.com/docs,
// fetched 2026-12-12); bluebeam-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BluebeamJsonValue =
	| null
	| boolean
	| number
	| string
	| BluebeamJsonValue[]
	| { [key: string]: BluebeamJsonValue | undefined };

export const BLUEBEAM_OPERATION_IDS = [
	'folderPermissions.get',
	'folderPermissions.update',
	'jobs.cancel',
	'jobs.checkin',
	'jobs.countPages',
	'jobs.deletePages',
	'jobs.documentReport',
	'jobs.exportSessionMarkups',
	'jobs.exportStatusStateModels',
	'jobs.extractPages',
	'jobs.fileProperties',
	'jobs.fileProperty',
	'jobs.filePropertyValue',
	'jobs.flatten',
	'jobs.get',
	'jobs.getStatus',
	'jobs.importStatusStateModels',
	'jobs.insertPages',
	'jobs.markupList',
	'jobs.reduceFileSize',
	'jobs.snapshot',
	'jobs.unflatten',
	'markups.list',
	'markups.listDetails',
	'markups.listStatuses',
	'markups.updateStatus',
	'meta.getHealth',
	'meta.getVersion',
	'projectFiles.checkout',
	'projectFiles.checkoutToSession',
	'projectFiles.copy',
	'projectFiles.delete',
	'projectFiles.get',
	'projectFiles.getByPath',
	'projectFiles.list',
	'projectFiles.undoCheckout',
	'projectFiles.update',
	'projectFolders.create',
	'projectFolders.delete',
	'projectFolders.get',
	'projectFolders.getItems',
	'projectFolders.list',
	'projectFolders.update',
	'projectMemberPermissions.get',
	'projectMemberPermissions.update',
	'projectMembers.create',
	'projectMembers.delete',
	'projectMembers.get',
	'projectMembers.invite',
	'projectMembers.list',
	'projectMembers.update',
	'projectPermissions.get',
	'projectPermissions.update',
	'projectRevisions.get',
	'projectRevisions.list',
	'projectRevisions.restore',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'sessionActivities.create',
	'sessionActivities.get',
	'sessionActivities.list',
	'sessionFiles.checkin',
	'sessionFiles.delete',
	'sessionFiles.get',
	'sessionFiles.getSnapshot',
	'sessionFiles.list',
	'sessionFiles.startSnapshot',
	'sessionMemberPermissions.get',
	'sessionMemberPermissions.update',
	'sessionMembers.add',
	'sessionMembers.get',
	'sessionMembers.invite',
	'sessionMembers.list',
	'sessionMembers.update',
	'sessionPermissions.get',
	'sessionPermissions.update',
	'sessions.create',
	'sessions.delete',
	'sessions.get',
	'sessions.list',
	'sessions.update',
	'sharedLinks.delete',
	'sharedLinks.get',
	'sharedLinks.list',
	'sharedLinks.update',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.update',
	'users.getCurrent',
	'users.updateDisplayName',
] as const;

export type BluebeamOperationId = (typeof BLUEBEAM_OPERATION_IDS)[number];

export type BluebeamJobsV2DeletePagesParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** PageRange is the pages to delete: a comma-separated list of pages and page ranges. Required; -1 (all pages) is rejected, since a PDF cannot have every page deleted. */
	pageRange: string;
};

export type BluebeamJobsV2EmptyJobParametersInput = Record<
	string,
	BluebeamJsonValue
>;

export type BluebeamJobsV2ExportStatusStateModelsParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
};

export type BluebeamJobsV2ExtractPagesOptionsInput = {
	/** OutputFileName names the extracted file. It ends in .pdf and contains no characters invalid in a file name. Blank or absent uses the default name. */
	outputFileName?: string;
};

export type BluebeamJobsV2ExtractPagesParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options controls the extracted file. */
	options?: BluebeamJobsV2ExtractPagesOptionsInput;
	/** PageRange is the pages to extract: a comma-separated list of pages and page ranges, or -1 for all pages. Required. */
	pageRange: string;
};

export type BluebeamJobsV2FilePropertiesParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
};

export type BluebeamJobsV2FilePropertyOptionsInput = {
	/** Name is the custom document property to set: non-blank, at most 127 UTF-8 bytes. Required. */
	name: string;
	/** Value is the property's new value, at most 32767 characters. Required; may be empty. */
	value: string;
};

export type BluebeamJobsV2FilePropertyParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options names the property and its new value. Required. */
	options: BluebeamJobsV2FilePropertyOptionsInput;
};

export type BluebeamJobsV2FilePropertyValueOptionsInput = {
	/** Name is the custom document property to read: non-blank, at most 127 UTF-8 bytes. Required. */
	name: string;
};

export type BluebeamJobsV2FilePropertyValueParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options names the property to read. Required. */
	options: BluebeamJobsV2FilePropertyValueOptionsInput;
};

export type BluebeamJobsV2FlattenOptionsInput = {
	/** LayerName puts the flattened markups on a PDF layer with this name. Blank or absent flattens them into the page with no layer. */
	layerName?: string;
	/** MarkupFlags selects which markups to flatten: a MarkupFlags name such as Rectangle or Notes, or a flags number. The number may be sent as a JSON number (5) or a string ("5"). Defaults to Default (0x1FFF). */
	markupFlags?: string | number;
	/** Recoverable keeps the flattened markups so an unflatten job can restore them. Defaults to true. */
	recoverable?: boolean;
};

export type BluebeamJobsV2FlattenParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options controls what is flattened and how. */
	options?: BluebeamJobsV2FlattenOptionsInput;
	/** PageRange is the pages to flatten: a comma-separated list of pages and page ranges, or -1 for all pages. Defaults to all pages. */
	pageRange?: string;
};

export type BluebeamJobsV2ImportStatusStateModelsOptionsInput = {
	/** StateModels is the state model document, in the format the exportstatusstatemodels job writes. Required. Fields not listed here, such as additionalStateProperties and documentSettings, are accepted and passed to the worker unchecked. */
	stateModels: BluebeamJobsV2StatusStateModelsInput;
};

export type BluebeamJobsV2ImportStatusStateModelsParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options carries the state models to import. Required. */
	options: BluebeamJobsV2ImportStatusStateModelsOptionsInput;
};

export type BluebeamJobsV2InsertPagesOptionsInput = {
	/** InsertAttachments copies the source file's attachments. Defaults to true. */
	insertAttachments?: boolean;
	/** InsertBookmarks copies the source file's bookmarks. Defaults to true. */
	insertBookmarks?: boolean;
	/** InsertLayers copies the source file's layers. Defaults to true. */
	insertLayers?: boolean;
	/** InsertProperties copies the source file's document properties. Defaults to true. */
	insertProperties?: boolean;
	/** PageIndex is the zero-based page of the target file the pages are inserted before. Defaults to 0. */
	pageIndex?: number;
	/** SourceFileID is the Studio file, in the same project, whose pages are inserted: a positive integer sent as a JSON number, not a string. Required; it must not be the path's fileId. The caller must be able to read it. */
	sourceFileId: number;
	/** UseFileNameAsLabel labels the inserted pages with the source file's name. Defaults to true. */
	useFileNameAsLabel?: boolean;
};

export type BluebeamJobsV2InsertPagesParametersInput = {
	/** CurrentPassword is the password of a protected target file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options names the source file and how its pages are inserted. Required. */
	options: BluebeamJobsV2InsertPagesOptionsInput;
};

export type BluebeamJobsV2MarkupListParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** PageRange is the pages whose markups are listed: a comma-separated list of pages and page ranges, or -1 for all pages. Defaults to all pages. */
	pageRange?: string;
};

export type BluebeamJobsV2PageCountParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
};

export type BluebeamJobsV2ReduceFileSizeOptionsInput = {
	/** CompressAllStreams compresses every stream in the file. Defaults to true. */
	compressAllStreams?: boolean;
	/** DropFonts removes embedded fonts. Defaults to true. */
	dropFonts?: boolean;
	/** DropMiscellaneous removes miscellaneous non-essential data. Defaults to true. */
	dropMiscellaneous?: boolean;
	/** ImageDPI is the resolution images are downsampled to, from 1 to 2400. Defaults to 150. */
	imageDPI?: number;
	/** ReduceImageLevel is how much images are compressed. Defaults to low. */
	reduceImageLevel?: 'low' | 'medium' | 'high';
};

export type BluebeamJobsV2ReduceFileSizeParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** Options controls how the file is reduced. */
	options?: BluebeamJobsV2ReduceFileSizeOptionsInput;
};

export type BluebeamJobsV2SessionDocumentReportOptionsInput = {
	/** TimeZone is the IANA time zone the report's dates are shown in. Defaults to UTC. */
	timeZone?: string;
	/** Title is the report title, usually the session name: non-blank, at most 255 characters, no control characters. Required. */
	title: string;
};

export type BluebeamJobsV2SessionDocumentReportParametersInput = {
	/** Options sets the report's title and time zone. Required. */
	options: BluebeamJobsV2SessionDocumentReportOptionsInput;
};

export type BluebeamJobsV2StatusStateInput = {
	/** Color is the state's colour as #RRGGBB. */
	color?: string;
	/** Comment is the state's comment. */
	comment?: string;
	/** Key identifies the state within its model: non-blank, unique and free of control characters once trimmed. Required. */
	key: string;
	/** Name is the state's display name. Defaults to Key; when given, non-blank once trimmed. Ignored for a built-in model. */
	name?: string;
};

export type BluebeamJobsV2StatusStateModelInput = {
	/** BuiltIn marks Revu's built-in Review or MigrationStatus model, of which only the state colours and comments are imported. Absent means false. */
	builtIn?: boolean;
	/** DefaultState is the key of a custom model's default state. When non-empty once trimmed, it names one of the model's states. Ignored for a built-in model. */
	defaultState?: string;
	/** Key identifies the model. A built-in model's key is Review or MigrationStatus. A custom model's key, when given, starts with BSI_ and has no surrounding whitespace or control characters. Keys are unique. */
	key?: string;
	/** Name is a custom model's display name: required, non-blank, unique and free of control characters once trimmed. Ignored for a built-in model. */
	name?: string;
	/** States are the model's states. A custom model has at least one; a built-in model lists only its own built-in state keys. */
	states?: Array<BluebeamJobsV2StatusStateInput>;
};

export type BluebeamJobsV2StatusStateModelsInput = {
	/** Models are the state models to import. Required; an empty array clears all custom models. */
	models: Array<BluebeamJobsV2StatusStateModelInput>;
	/** SchemaVersion is the document format version: absent or 1. */
	schemaVersion?: 1;
	[key: string]: unknown;
};

export type BluebeamJobsV2UnflattenParametersInput = {
	/** CurrentPassword is the password of a protected source file. It is a secret: it is redacted from logs and never echoed in a response. */
	currentPassword?: string;
	/** PageRange is the pages to unflatten: a comma-separated list of pages and page ranges, or -1 for all pages. Defaults to all pages. */
	pageRange?: string;
};

export type BluebeamSessionPermissionDtoInput = {
	Allow: string;
	Type: string;
};

export type BluebeamDocumentStatusResponseDto =
	Array<BluebeamUpdateMarkupStatusDto>;

export type BluebeamJobsV2CancelJobResponse = {
	jobId?: string | null;
	status?: BluebeamJobsV2JobStatus | null;
};

export type BluebeamJobsV2CreateJobResponse = {
	/** JobID is the job identifier. */
	jobId?: string | null;
	status?: BluebeamJobsV2JobStatus | null;
};

export type BluebeamJobsV2JobError = {
	category?: string | null;
	code?: number | null;
	errormessage?: string | null;
};

export type BluebeamJobsV2JobResponse = {
	/** CreatedAt is when the job was created. */
	createdAt?: string | null;
	/** Error holds a client-safe structured failure reason, present only once the job has failed. */
	error?: BluebeamJobsV2JobError | null;
	/** JobID is the job identifier. */
	jobId?: string | null;
	/** JobType is the kind of work the job performs. */
	jobType?: BluebeamJobsV2JobType | null;
	/** Result holds the worker's output, present only once the job has completed successfully. Mutually exclusive with Error. */
	result?: BluebeamJobsV2JobWorkflowOutput | null;
	/** Status is the job's current lifecycle state. */
	status?: BluebeamJobsV2JobStatus | null;
	/** UpdatedAt is when the job last changed state. */
	updatedAt?: string | null;
};

export type BluebeamJobsV2JobStatus = string;

export type BluebeamJobsV2JobStatusResponse = {
	jobId?: string | null;
	status?: BluebeamJobsV2JobStatus | null;
};

export type BluebeamJobsV2JobType = string;

export type BluebeamJobsV2JobWorkflowOutput = {
	/** Data is a small job-specific result object, such as {"summaryPageCount": 2} from a session document report. It is always a JSON object; other results are written as the job's result file. */
	data?: Record<string, BluebeamJsonValue> | null;
	error?: BluebeamJobsV2JobError | null;
	/** OutputFileID is the Studio file the job's output applies to, when the job reports one. */
	outputFileId?: number | null;
	/** OutputFileName is the name of the job's result file, when it has one. Download it from GET /publicapi/v2/jobs/{jobId}/results. */
	outputFileName?: string | null;
	/** OutputSizeBytes is the size of the job's result file, in bytes. */
	outputSizeBytes?: number | null;
	success?: boolean | null;
};

export type BluebeamObject = Record<string, BluebeamJsonValue>;

export type BluebeamProjectCreateResponseDto = {
	Id?: string | null;
};

export type BluebeamProjectDto = {
	Created?: string | null;
	Guid?: string | null;
	Id?: string | null;
	InviteUrl?: string | null;
	Name?: string | null;
	OwnerEmail?: string | null;
	OwnerNameIdentifier?: string | null;
	PrimeId?: number | null;
	Restricted?: boolean | null;
};

export type BluebeamProjectFileCheckoutToSessionResponseDto = {
	Id?: number | null;
	SessionId?: string | null;
};

export type BluebeamProjectFileCopyResponseDto = {
	Id?: number | null;
};

export type BluebeamProjectFileDetailDto = {
	CRC?: string | null;
	Created?: string | null;
	DownloadUrl?: string | null;
	Id?: number | null;
	InSession?: boolean | null;
	IsLocked?: boolean | null;
	LockOwnerEmail?: string | null;
	LockOwnerName?: string | null;
	Name?: string | null;
	ParentFolderId?: number | null;
	Path?: string | null;
	Permission?: string | null;
	RevisionID?: number | null;
	SessionId?: string | null;
	SessionName?: string | null;
	Size?: number | null;
};

export type BluebeamProjectFileDto = {
	CRC?: string | null;
	Created?: string | null;
	Id?: number | null;
	InSession?: boolean | null;
	IsLocked?: boolean | null;
	LockOwnerEmail?: string | null;
	LockOwnerName?: string | null;
	Name?: string | null;
	ParentFolderId?: number | null;
	Path?: string | null;
	Permission?: string | null;
	RevisionID?: number | null;
	SessionId?: string | null;
	SessionName?: string | null;
	Size?: number | null;
};

export type BluebeamProjectFileRevisionDetailDto = {
	CRC?: string | null;
	Comment?: string | null;
	DownloadUrl?: string | null;
	Id?: number | null;
	OperationType?: string | null;
	RevisionNumber?: number | null;
	RevisionRestorable?: boolean | null;
	Size?: number | null;
	Timestamp?: string | null;
	UserEmail?: string | null;
	UserName?: string | null;
};

export type BluebeamProjectFileRevisionDto = {
	CRC?: string | null;
	Comment?: string | null;
	Id?: number | null;
	OperationType?: string | null;
	RevisionNumber?: number | null;
	RevisionRestorable?: boolean | null;
	Size?: number | null;
	Timestamp?: string | null;
	UserEmail?: string | null;
	UserName?: string | null;
};

export type BluebeamProjectFileRevisionsDto = {
	ProjectFileRevisions?: Array<BluebeamProjectFileRevisionDto> | null;
};

export type BluebeamProjectFilesDto = {
	ProjectFiles?: Array<BluebeamProjectFileDto> | null;
	TotalCount?: number | null;
};

export type BluebeamProjectFolderContentsDto = {
	ProjectFiles?: Array<BluebeamProjectFileDto> | null;
	ProjectFolders?: Array<BluebeamProjectFolderDto> | null;
	TotalCount?: number | null;
};

export type BluebeamProjectFolderCreateResponseDto = {
	Id?: number | null;
};

export type BluebeamProjectFolderDetailDto = {
	Created?: string | null;
	Id?: number | null;
	IdPath?: string | null;
	Name?: string | null;
	ParentFolderId?: number | null;
	Path?: string | null;
	Permission?: string | null;
};

export type BluebeamProjectFolderDto = {
	Created?: string | null;
	Id?: number | null;
	Name?: string | null;
	ParentFolderId?: number | null;
	Path?: string | null;
	Permission?: string | null;
};

export type BluebeamProjectFolderPermissionDto = {
	FolderId?: number | null;
	Permission?: string | null;
	ProjectId?: string | null;
};

export type BluebeamProjectFoldersDto = {
	ProjectFolders?: Array<BluebeamProjectFolderDto> | null;
	TotalCount?: number | null;
};

export type BluebeamProjectPermissionDto = {
	Allow?: string | null;
	Type?: string | null;
};

export type BluebeamProjectPermissionsDto = {
	ProjectPermissions?: Array<BluebeamProjectPermissionDto> | null;
};

export type BluebeamProjectUserDto = {
	Email?: string | null;
	Id?: number | null;
	IsProjectOwner?: boolean | null;
	Name?: string | null;
	RestrictedStatus?: string | null;
};

export type BluebeamProjectUsersDto = {
	ProjectUsers?: Array<BluebeamProjectUserDto> | null;
	TotalCount?: number | null;
};

export type BluebeamProjectsDto = {
	Projects?: Array<BluebeamProjectDto> | null;
	TotalCount?: number | null;
};

export type BluebeamSessionActivitiesDto = {
	SessionActivities?: Array<BluebeamSessionActivityDto> | null;
	TotalCount?: number | null;
};

export type BluebeamSessionActivityCreateResponseDto = {
	Id?: number | null;
};

export type BluebeamSessionActivityDto = {
	Created?: string | null;
	DocumentId?: number | null;
	Id?: number | null;
	Message?: string | null;
	UserId?: number | null;
};

export type BluebeamSessionCreateResponseDto = {
	Id?: string | null;
};

export type BluebeamSessionDocumentSnapshotResponseDto = {
	DownloadUrl?: string | null;
	LastSnapshotTime?: string | null;
	Status?: string | null;
	StatusTime?: string | null;
};

export type BluebeamSessionDto = {
	Created?: string | null;
	ExpirationDate?: string | null;
	Id?: string | null;
	InviteUrl?: string | null;
	Name?: string | null;
	OwnerEmail?: string | null;
	Restricted?: boolean | null;
	SessionEndDate?: string | null;
	Status?: string | null;
	Version?: number | null;
};

export type BluebeamSessionFileDetailDto = {
	CRC?: string | null;
	Created?: string | null;
	DownloadUrl?: string | null;
	Id?: number | null;
	Name?: string | null;
	Size?: number | null;
	SnapshotCreated?: string | null;
	SnapshotDownloadUrl?: string | null;
	SnapshotModified?: string | null;
	Source?: string | null;
	Status?: string | null;
};

export type BluebeamSessionFileDto = {
	CRC?: string | null;
	Created?: string | null;
	Id?: number | null;
	Name?: string | null;
	Size?: number | null;
	Source?: string | null;
	Status?: string | null;
};

export type BluebeamSessionFilesDto = {
	Files?: Array<BluebeamSessionFileDto> | null;
	TotalCount?: number | null;
};

export type BluebeamSessionMarkupDetailDto = {
	alignOnSegment?: boolean | null;
	alignment?: number | null;
	angle1?: number | null;
	angle2?: number | null;
	ap?: string | null;
	arrowBegin?: string | null;
	arrowBeginScale?: number | null;
	arrowEnd?: string | null;
	arrowEndScale?: number | null;
	attachIcon?: string | null;
	attachments?: Array<string> | null;
	author?: string | null;
	autosize?: boolean | null;
	blendMode?: string | null;
	borderEffectIntensity?: number | null;
	borderEffectInvert?: boolean | null;
	borderEffectStyle?: string | null;
	callout?: Array<number> | null;
	calloutMulti?: Array<number> | null;
	captionOffset?: Array<number> | null;
	captionRotation?: number | null;
	caretSymbol?: string | null;
	contents?: string | null;
	creationDate?: string | null;
	cutouts?: Array<Array<Array<number>>> | null;
	cutoutsPaths?: Array<Array<Array<number>>> | null;
	dash?: Array<number> | null;
	doCaption?: boolean | null;
	doCaptionLeader?: boolean | null;
	doSegments?: boolean | null;
	file?: string | null;
	fillColor?: Array<Record<string, BluebeamJsonValue>> | null;
	fillOpacity?: number | null;
	flag?: BluebeamObject | null;
	flipCaption?: boolean | null;
	gestures?: Array<Array<number>> | null;
	hidden?: boolean | null;
	image?: string | null;
	intent?: string | null;
	leaderExtend?: number | null;
	leaderLength?: number | null;
	lineEnding?: string | null;
	lineEndingFillColor?: Array<Record<string, BluebeamJsonValue>> | null;
	lineEndingScale?: number | null;
	lineStyle?: BluebeamObject | null;
	lock?: boolean | null;
	mask?: Array<number> | null;
	maskTolerance?: number | null;
	measure?: BluebeamObject | null;
	mirrorHorizontal?: boolean | null;
	mirrorVertical?: boolean | null;
	modDate?: string | null;
	name?: string | null;
	noRotate?: boolean | null;
	noView?: boolean | null;
	noZoom?: boolean | null;
	noteIcon?: string | null;
	opacity?: number | null;
	parentName?: string | null;
	path?: Array<Array<number>> | null;
	pattern?: BluebeamObject | null;
	point?: Array<number> | null;
	points?: Array<Array<number>> | null;
	popupOpen?: boolean | null;
	popupRect?: Array<number> | null;
	pressureLevels?: number | null;
	pressureList?: Array<Array<number>> | null;
	print?: boolean | null;
	quads?: Array<number> | null;
	readOnly?: boolean | null;
	rect?: Array<number> | null;
	rectDiff?: Array<number> | null;
	richContents?: Array<BluebeamObject> | null;
	richDefaults?: BluebeamObject | null;
	rotate?: number | null;
	rotation?: number | null;
	rotationBox?: Array<number> | null;
	shape?: string | null;
	showFileName?: boolean | null;
	snapshot?: BluebeamObject | null;
	state?: string | null;
	stateModel?: string | null;
	strokeColor?: Array<Record<string, BluebeamJsonValue>> | null;
	style?: string | null;
	subject?: string | null;
	textFont?: string | null;
	textSize?: string | null;
	toggleNoView?: boolean | null;
	type?: string | null;
	vertices?: Array<Array<number>> | null;
	width?: number | null;
};

export type BluebeamSessionMarkupDetailListResponseDto =
	Array<BluebeamSessionMarkupDetailDto>;

export type BluebeamSessionMarkupDto = {
	comments?: string | null;
	conversionFactor?: number | null;
	created?: string | null;
	displayName?: string | null;
	documentHeight?: number | null;
	documentId?: number | null;
	documentWidth?: number | null;
	email?: string | null;
	label?: string | null;
	layer?: string | null;
	length?: string | null;
	lock?: boolean | null;
	markupId?: number | null;
	modified?: string | null;
	name?: string | null;
	pageNumber?: number | null;
	parentName?: string | null;
	precision?: number | null;
	scaleRatio?: string | null;
	sessionId?: string | null;
	status?: string | null;
	subject?: string | null;
	type?: string | null;
	unit?: string | null;
	x?: number | null;
	y?: number | null;
};

export type BluebeamSessionMarkupListResponseDto =
	Array<BluebeamSessionMarkupDto>;

export type BluebeamSessionPermissionDto = {
	Allow?: string | null;
	Type?: string | null;
};

export type BluebeamSessionPermissionsDto = {
	SessionPermissions?: Array<BluebeamSessionPermissionDto> | null;
};

export type BluebeamSessionUserDto = {
	Email?: string | null;
	Id?: number | null;
	IsSessionOwner?: boolean | null;
	Name?: string | null;
	RestrictedStatus?: string | null;
	Status?: string | null;
	StatusMessage?: string | null;
};

export type BluebeamSessionUsersDto = {
	SessionUsers?: Array<BluebeamSessionUserDto> | null;
	TotalCount?: number | null;
};

export type BluebeamSessionsDto = {
	Sessions?: Array<BluebeamSessionDto> | null;
	TotalCount?: number | null;
};

export type BluebeamSharedLinkDto = {
	ClickCount?: number | null;
	Created?: string | null;
	DownloadCount?: number | null;
	Enabled?: boolean | null;
	Expired?: boolean | null;
	Expires?: string | null;
	Filename?: string | null;
	FlattenPending?: boolean | null;
	Flattened?: boolean | null;
	Hidden?: boolean | null;
	Id?: number | null;
	LastClicked?: string | null;
	LastDownloaded?: string | null;
	PasswordProtected?: boolean | null;
	ProjectItemId?: number | null;
	PublicProjectId?: string | null;
	ShareLink?: string | null;
	SharingUserId?: number | null;
	SharingUserName?: string | null;
};

export type BluebeamSharedLinksDto = {
	SharedLinks?: Array<BluebeamSharedLinkDto> | null;
	TotalCount?: number | null;
};

export type BluebeamSubscriptionDto = {
	callbackURI?: string | null;
	clientId?: string | null;
	created?: string | null;
	creatorEmail?: string | null;
	resourceId?: string | null;
	sourceType?: string | null;
	subscriptionId?: string | null;
	subscriptionStatus?: string | null;
	updated?: string | null;
};

export type BluebeamSubscriptionListResponseDto = {
	subscriptions?: Array<BluebeamSubscriptionDto> | null;
};

export type BluebeamUpdateMarkupStatusDto = {
	Model?: string | null;
	State?: string | null;
};

export type BluebeamUserDto = {
	DisplayName?: string | null;
	Email?: string | null;
	PrimeMemberRole?: string | null;
	UserId?: number | null;
	UserRole?: Array<string> | null;
};

export type BluebeamOperationInputs = {
	'folderPermissions.get': {
		projectId: string;
		folderId: number;
		userId?: number;
	};
	'folderPermissions.update': {
		projectId: string;
		folderId: number;
		Permission?: string;
		UserId?: number;
	};
	'jobs.cancel': {
		/** Job identifier (UUID) */
		jobId: string;
	};
	'jobs.checkin': {
		/** Studio session ID: three groups of three digits (NNN-NNN-NNN) */
		sessionId: string;
		/** Studio file ID of the session file */
		fileId: number;
		/** Comment is the revision comment. */
		comment?: string;
		/** IsMajor marks the revision as a major revision. */
		isMajor?: boolean;
		/** ProjectItemID is the project file the session file is checked in to, as a new revision. Required. */
		projectItemId: number;
	};
	'jobs.countPages': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2PageCountParametersInput;
	};
	'jobs.deletePages': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters: BluebeamJobsV2DeletePagesParametersInput;
	};
	'jobs.documentReport': {
		/** Studio session ID: three groups of three digits (NNN-NNN-NNN) */
		sessionId: string;
		/** Studio file ID of the session file */
		fileId: number;
		parameters: BluebeamJobsV2SessionDocumentReportParametersInput;
	};
	'jobs.exportSessionMarkups': {
		/** Studio session ID: three groups of three digits (NNN-NNN-NNN) */
		sessionId: string;
		/** Studio file ID of the session file */
		fileId: number;
		parameters?: BluebeamJobsV2EmptyJobParametersInput;
	};
	'jobs.exportStatusStateModels': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2ExportStatusStateModelsParametersInput;
	};
	'jobs.extractPages': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters: BluebeamJobsV2ExtractPagesParametersInput;
	};
	'jobs.fileProperties': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2FilePropertiesParametersInput;
	};
	'jobs.fileProperty': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters: BluebeamJobsV2FilePropertyParametersInput;
	};
	'jobs.filePropertyValue': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters: BluebeamJobsV2FilePropertyValueParametersInput;
	};
	'jobs.flatten': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2FlattenParametersInput;
	};
	'jobs.get': {
		/** Job identifier (UUID) */
		jobId: string;
	};
	'jobs.getStatus': {
		/** Job identifier (UUID) */
		jobId: string;
	};
	'jobs.importStatusStateModels': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters: BluebeamJobsV2ImportStatusStateModelsParametersInput;
	};
	'jobs.insertPages': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters: BluebeamJobsV2InsertPagesParametersInput;
	};
	'jobs.markupList': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2MarkupListParametersInput;
	};
	'jobs.reduceFileSize': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2ReduceFileSizeParametersInput;
	};
	'jobs.snapshot': {
		/** Studio session ID: three groups of three digits (NNN-NNN-NNN) */
		sessionId: string;
		/** Studio file ID of the session file */
		fileId: number;
		parameters?: BluebeamJobsV2EmptyJobParametersInput;
	};
	'jobs.unflatten': {
		/** Studio project ID: three groups of three digits (NNN-NNN-NNN) */
		projectId: string;
		/** Studio file ID */
		fileId: number;
		parameters?: BluebeamJobsV2UnflattenParametersInput;
	};
	'markups.list': {
		sessionId: string;
		fileId: string;
	};
	'markups.listDetails': {
		sessionId: string;
		fileId: string;
		offset?: number;
		limit?: number;
	};
	'markups.listStatuses': {
		sessionId: string;
		fileId: string;
	};
	'markups.updateStatus': {
		sessionId: string;
		fileId: string;
		markupId: string;
		Model?: string;
		State?: string;
	};
	'meta.getHealth': Record<string, never>;
	'meta.getVersion': Record<string, never>;
	'projectFiles.checkout': {
		projectId: string;
		id: number;
	};
	'projectFiles.checkoutToSession': {
		projectId: string;
		id: number;
		SessionId: string;
	};
	'projectFiles.copy': {
		projectId: string;
		id: number;
		Name?: string;
		ParentFolderId?: number;
	};
	'projectFiles.delete': {
		projectId: string;
		id: number;
	};
	'projectFiles.get': {
		projectId: string;
		id: number;
	};
	'projectFiles.getByPath': {
		projectId: string;
		path: string;
	};
	'projectFiles.list': {
		projectId: string;
		offset?: number;
		limit?: number;
	};
	'projectFiles.undoCheckout': {
		projectId: string;
		id: number;
	};
	'projectFiles.update': {
		projectId: string;
		id: number;
		Name?: string;
		ParentFolderId?: number;
	};
	'projectFolders.create': {
		projectId: string;
		Comment?: string;
		Name: string;
		ParentFolderId?: number;
	};
	'projectFolders.delete': {
		projectId: string;
		id: number;
	};
	'projectFolders.get': {
		projectId: string;
		id: number;
	};
	'projectFolders.getItems': {
		projectId: string;
		id: number;
		offset?: number;
		limit?: number;
	};
	'projectFolders.list': {
		projectId: string;
		offset?: number;
		limit?: number;
	};
	'projectFolders.update': {
		projectId: string;
		id: number;
		Name?: string;
		ParentFolderId?: number;
	};
	'projectMemberPermissions.get': {
		projectId: string;
		userId: number;
	};
	'projectMemberPermissions.update': {
		projectId: string;
		userId: number;
		Allow: string;
		Type: string;
	};
	'projectMembers.create': {
		projectId: string;
		Email: string;
		SendEmail?: boolean;
	};
	'projectMembers.delete': {
		projectId: string;
		id: number;
	};
	'projectMembers.get': {
		projectId: string;
		id: number;
	};
	'projectMembers.invite': {
		projectId: string;
		Email?: string;
	};
	'projectMembers.list': {
		projectId: string;
		offset?: number;
		limit?: number;
		showPendingInvite?: boolean;
	};
	'projectMembers.update': {
		projectId: string;
		id: number;
		RestrictedStatus?: string;
	};
	'projectPermissions.get': {
		projectId: string;
	};
	'projectPermissions.update': {
		projectId: string;
		Allow: string;
		Type: string;
	};
	'projectRevisions.get': {
		projectId: string;
		fileId: number;
		id: number;
	};
	'projectRevisions.list': {
		projectId: string;
		fileId: number;
	};
	'projectRevisions.restore': {
		projectId: string;
		fileId: number;
		id: number;
	};
	'projects.create': {
		Name: string;
		Notification?: boolean;
		Restricted?: boolean;
	};
	'projects.delete': {
		id: string;
	};
	'projects.get': {
		id: string;
	};
	'projects.list': {
		orderby?: string;
		offset?: number;
		limit?: number;
		ownedOrAttending?: string;
		searchTerm?: string;
	};
	'projects.update': {
		id: string;
		Name?: string;
		Notification?: boolean;
		OwnerEmailOrId?: string;
		Restricted?: boolean;
	};
	'sessionActivities.create': {
		sessionId: string;
		Message: string;
	};
	'sessionActivities.get': {
		sessionId: string;
		id: number;
	};
	'sessionActivities.list': {
		sessionId: string;
		offset?: number;
		limit?: number;
		reverse?: boolean;
		afterId?: number;
	};
	'sessionFiles.checkin': {
		sessionId: string;
		id: number;
		Comment?: string;
	};
	'sessionFiles.delete': {
		sessionId: string;
		id: number;
	};
	'sessionFiles.get': {
		sessionId: string;
		id: number;
		includeFinalized?: boolean;
	};
	'sessionFiles.getSnapshot': {
		sessionId: string;
		id: number;
	};
	'sessionFiles.list': {
		sessionId: string;
		offset?: number;
		limit?: number;
		includeDeleted?: boolean;
	};
	'sessionFiles.startSnapshot': {
		sessionId: string;
		id: number;
	};
	'sessionMemberPermissions.get': {
		sessionId: string;
		userId: number;
	};
	'sessionMemberPermissions.update': {
		sessionId: string;
		userId: number;
		Allow: string;
		Type: string;
	};
	'sessionMembers.add': {
		sessionId: string;
		Email: string;
		SendEmail?: boolean;
	};
	'sessionMembers.get': {
		sessionId: string;
		id: number;
	};
	'sessionMembers.invite': {
		sessionId: string;
		Email?: string;
	};
	'sessionMembers.list': {
		sessionId: string;
		offset?: number;
		limit?: number;
	};
	'sessionMembers.update': {
		sessionId: string;
		/** To update current user, specify id 0 */
		id: number;
		RestrictedStatus?: string;
		StatusMessage?: string;
	};
	'sessionPermissions.get': {
		sessionId: string;
	};
	'sessionPermissions.update': {
		sessionId: string;
		Allow: string;
		Type: string;
	};
	'sessions.create': {
		DefaultPermissions?: Array<BluebeamSessionPermissionDtoInput>;
		Name: string;
		Notification?: boolean;
		Restricted?: boolean;
		SessionEndDate?: string;
	};
	'sessions.delete': {
		id: string;
	};
	'sessions.get': {
		id: string;
	};
	'sessions.list': {
		orderby?: string;
		offset?: number;
		limit?: number;
		includeDeleted?: boolean;
		ownedOrAttending?: string;
	};
	'sessions.update': {
		id: string | { success: true };
		Name?: string;
		Notification?: boolean;
		OwnerEmailOrId?: string;
		Restricted?: boolean;
		SessionEndDate?: string;
		Status?: string;
	};
	'sharedLinks.delete': {
		projectId: string;
		id: number;
	};
	'sharedLinks.get': {
		projectId: string;
		id: number;
	};
	'sharedLinks.list': {
		projectId: string;
		offset?: number;
		limit?: number;
	};
	'sharedLinks.update': {
		projectId: string;
		id: number;
		Enabled?: boolean;
		Hidden?: boolean;
	};
	'subscriptions.create': {
		callbackURI: string;
		resourceId: string;
		sourceType: 'project' | 'session';
	};
	'subscriptions.delete': {
		subscriptionId: string;
	};
	'subscriptions.get': {
		subscriptionId: string;
	};
	'subscriptions.list': Record<string, never>;
	'subscriptions.update': {
		callbackURI: string;
		subscriptionId: string;
	};
	'users.getCurrent': Record<string, never>;
	'users.updateDisplayName': {
		DisplayName: string;
	};
};

export type BluebeamOperationOutputs = {
	'folderPermissions.get': BluebeamProjectFolderPermissionDto;
	'folderPermissions.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.cancel': BluebeamJobsV2CancelJobResponse;
	'jobs.checkin': BluebeamJobsV2CreateJobResponse;
	'jobs.countPages': BluebeamJobsV2CreateJobResponse;
	'jobs.deletePages': BluebeamJobsV2CreateJobResponse;
	'jobs.documentReport': BluebeamJobsV2CreateJobResponse;
	'jobs.exportSessionMarkups': BluebeamJobsV2CreateJobResponse;
	'jobs.exportStatusStateModels': BluebeamJobsV2CreateJobResponse;
	'jobs.extractPages': BluebeamJobsV2CreateJobResponse;
	'jobs.fileProperties': BluebeamJobsV2CreateJobResponse;
	'jobs.fileProperty': BluebeamJobsV2CreateJobResponse;
	'jobs.filePropertyValue': BluebeamJobsV2CreateJobResponse;
	'jobs.flatten': BluebeamJobsV2CreateJobResponse;
	'jobs.get': BluebeamJobsV2JobResponse;
	'jobs.getStatus': BluebeamJobsV2JobStatusResponse;
	'jobs.importStatusStateModels': BluebeamJobsV2CreateJobResponse;
	'jobs.insertPages': BluebeamJobsV2CreateJobResponse;
	'jobs.markupList': BluebeamJobsV2CreateJobResponse;
	'jobs.reduceFileSize': BluebeamJobsV2CreateJobResponse;
	'jobs.snapshot': BluebeamJobsV2CreateJobResponse;
	'jobs.unflatten': BluebeamJobsV2CreateJobResponse;
	'markups.list': BluebeamSessionMarkupListResponseDto;
	'markups.listDetails': BluebeamSessionMarkupDetailListResponseDto;
	'markups.listStatuses': BluebeamDocumentStatusResponseDto;
	'markups.updateStatus': BluebeamUpdateMarkupStatusDto;
	'meta.getHealth': BluebeamObject;
	'meta.getVersion': BluebeamObject;
	'projectFiles.checkout': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectFiles.checkoutToSession':
		| BluebeamProjectFileCheckoutToSessionResponseDto
		| {
				/** Bluebeam accepted the call; it answered with no body. */ success: true;
		  };
	'projectFiles.copy': BluebeamProjectFileCopyResponseDto;
	'projectFiles.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectFiles.get': BluebeamProjectFileDetailDto;
	'projectFiles.getByPath': BluebeamProjectFileDetailDto;
	'projectFiles.list': BluebeamProjectFilesDto;
	'projectFiles.undoCheckout': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectFiles.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectFolders.create': BluebeamProjectFolderCreateResponseDto;
	'projectFolders.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectFolders.get': BluebeamProjectFolderDetailDto;
	'projectFolders.getItems': BluebeamProjectFolderContentsDto;
	'projectFolders.list': BluebeamProjectFoldersDto;
	'projectFolders.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectMemberPermissions.get': BluebeamProjectPermissionsDto;
	'projectMemberPermissions.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.create': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.get': BluebeamProjectUserDto;
	'projectMembers.invite': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectMembers.list': BluebeamProjectUsersDto;
	'projectMembers.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectPermissions.get': BluebeamProjectPermissionsDto;
	'projectPermissions.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projectRevisions.get': BluebeamProjectFileRevisionDetailDto;
	'projectRevisions.list': BluebeamProjectFileRevisionsDto;
	'projectRevisions.restore': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projects.create': BluebeamProjectCreateResponseDto;
	'projects.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': BluebeamProjectDto;
	'projects.list': BluebeamProjectsDto;
	'projects.update':
		| BluebeamProjectDto
		| {
				/** Bluebeam accepted the call; it answered with no body. */ success: true;
		  };
	'sessionActivities.create':
		| BluebeamSessionActivityCreateResponseDto
		| {
				/** Bluebeam accepted the call; it answered with no body. */ success: true;
		  };
	'sessionActivities.get': BluebeamSessionActivityDto;
	'sessionActivities.list': BluebeamSessionActivitiesDto;
	'sessionFiles.checkin': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionFiles.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionFiles.get': BluebeamSessionFileDetailDto;
	'sessionFiles.getSnapshot': BluebeamSessionDocumentSnapshotResponseDto;
	'sessionFiles.list': BluebeamSessionFilesDto;
	'sessionFiles.startSnapshot': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionMemberPermissions.get': BluebeamSessionPermissionsDto;
	'sessionMemberPermissions.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionMembers.add': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionMembers.get': BluebeamSessionUserDto;
	'sessionMembers.invite': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionMembers.list': BluebeamSessionUsersDto;
	'sessionMembers.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessionPermissions.get': BluebeamSessionPermissionsDto;
	'sessionPermissions.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessions.create': BluebeamSessionCreateResponseDto;
	'sessions.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sessions.get': BluebeamSessionDto;
	'sessions.list': BluebeamSessionsDto;
	'sessions.update': BluebeamSessionDto | { success: true };
	'sharedLinks.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'sharedLinks.get': BluebeamSharedLinkDto;
	'sharedLinks.list': BluebeamSharedLinksDto;
	'sharedLinks.update': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.create': BluebeamSubscriptionDto;
	'subscriptions.delete': {
		/** Bluebeam accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': BluebeamSubscriptionDto;
	'subscriptions.list': BluebeamSubscriptionListResponseDto;
	'subscriptions.update': BluebeamSubscriptionDto;
	'users.getCurrent': BluebeamUserDto;
	'users.updateDisplayName': BluebeamUserDto;
};
