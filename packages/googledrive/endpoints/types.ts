import type { FileOutput } from 'corsair/http';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type {
	File,
	FileContents,
	FileList,
	Permission,
	SharedDrive,
	SharedDriveList,
	StorageQuota,
} from '../types';

const FilesListInputSchema = z.object({
	q: z
		.string()
		.optional()
		.describe(
			"Drive query, e.g. name contains 'budget' and mimeType = 'application/pdf' and trashed = false. Strings go in single quotes; escape ' and \\ with a backslash. Folders are mimeType 'application/vnd.google-apps.folder'.",
		),
	pageSize: z.number().optional().describe('Max 1000.'),
	pageToken: z.string().optional(),
	spaces: z.string().optional(),
	corpora: z
		.string()
		.optional()
		.describe(
			'Defaults to "user". For shared drives use "allDrives" with includeItemsFromAllDrives and supportsAllDrives true.',
		),
	driveId: z.string().optional(),
	includeItemsFromAllDrives: z.boolean().optional(),
	includePermissionsForView: z.string().optional(),
	orderBy: z
		.string()
		.optional()
		.describe(
			'Comma-separated keys, each optionally followed by desc: "modifiedTime desc,name".',
		),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	teamDriveId: z.string().optional(),
	fields: z
		.string()
		.optional()
		.describe(
			'Response mask, e.g. "nextPageToken,files(id,name,mimeType,modifiedTime,owners(emailAddress),webViewLink,size)".',
		),
});

const FilesGetInputSchema = z.object({
	fileId: z.string(),
	acknowledgeAbuse: z.boolean().optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	includePermissionsForView: z.string().optional(),
	fields: z
		.string()
		.optional()
		.describe(
			'Response mask, e.g. "id,name,modifiedTime,owners(emailAddress),webViewLink,size".',
		),
});

const FilesCreateFromTextInputSchema = z.object({
	name: z.string(),
	content: z
		.string()
		.describe(
			'The text the file holds: CSV for a Google Sheet, plain text, Markdown or HTML for a Google Doc, or any text for a regular file.',
		),
	mimeType: z
		.string()
		.optional()
		.describe(
			'The type of the file in Drive. application/vnd.google-apps.spreadsheet makes a Google Sheet from CSV content; application/vnd.google-apps.document makes a Google Doc. Any other type (text/csv, application/json, text/markdown) makes a regular file of that type. Defaults to text/plain.',
		),
	contentType: z
		.string()
		.optional()
		.describe(
			'The type of the text itself, when it differs from the default: text/markdown or text/html for a Google Doc, text/tab-separated-values for a Sheet. Defaults to text/csv for a Sheet, text/plain for a Doc, else mimeType.',
		),
	parents: z
		.array(z.string())
		.optional()
		.describe('The folder to create it in, as a one-item list of its id.'),
	description: z.string().optional(),
});

const FilesUploadInputSchema = z.object({
	file: FileInputSchema.describe(
		'The file to upload, up to 25 MB: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}. On Corsair, a Files id or repo path passes too.',
	),
	name: z
		.string()
		.optional()
		.describe("The name in Drive. Defaults to the file's own name."),
	mimeType: z
		.string()
		.optional()
		.describe(
			"The type in Drive. A Google type converts on upload: application/vnd.google-apps.spreadsheet for an .xlsx or CSV, application/vnd.google-apps.document for a .docx, application/vnd.google-apps.presentation for a .pptx. Defaults to the file's own type.",
		),
	parents: z
		.array(z.string())
		.optional()
		.describe('The folder to upload into, as a one-item list of its id.'),
	description: z.string().optional(),
});

const FilesUpdateInputSchema = z.object({
	fileId: z.string(),
	content: z
		.string()
		.optional()
		.describe(
			"Replaces the file's content with this text: CSV for a Google Sheet, plain text for a Google Doc. Leave out to change metadata only.",
		),
	contentType: z
		.string()
		.optional()
		.describe(
			"The type of content, e.g. text/markdown or text/html for a Google Doc. Defaults to text/csv for a Sheet, text/plain for a Doc, else the file's current type.",
		),
	file: FileInputSchema.optional().describe(
		"Replaces the file's content with this file, up to 25 MB: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}. Not together with content.",
	),
	name: z.string().optional(),
	description: z.string().optional(),
	starred: z.boolean().optional(),
	trashed: z.boolean().optional(),
	parents: z.array(z.string()).optional(),
	addParents: z.string().optional(),
	removeParents: z.string().optional(),
	properties: z.record(z.string(), z.string()).optional(),
	appProperties: z.record(z.string(), z.string()).optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
});

const FilesDeleteInputSchema = z.object({
	fileId: z.string(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
});

const FilesCopyInputSchema = z.object({
	fileId: z.string(),
	name: z.string().optional(),
	parents: z.array(z.string()).optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
});

const FilesMoveInputSchema = z.object({
	fileId: z.string(),
	addParents: z.string().optional(),
	removeParents: z.string().optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
});

const FilesDownloadInputSchema = z.object({
	fileId: z.string(),
	acknowledgeAbuse: z.boolean().optional(),
});

const FilesExportInputSchema = z.object({
	fileId: z
		.string()
		.describe('The Google Docs, Sheets, Slides or Drawings file.'),
	mimeType: z
		.string()
		.optional()
		.describe(
			'The format to export to, for example application/pdf or application/vnd.openxmlformats-officedocument.wordprocessingml.document. Defaults to Markdown for Docs, CSV (first sheet only) for Sheets, PDF for Slides and PNG for Drawings.',
		),
});

const FilesExportTextInputSchema = z.object({
	fileId: z.string(),
});

const FilesShareInputSchema = z.object({
	fileId: z.string(),
	type: z.enum(['user', 'group', 'domain', 'anyone']).optional(),
	role: z
		.enum([
			'owner',
			'organizer',
			'fileOrganizer',
			'writer',
			'commenter',
			'reader',
		])
		.optional(),
	emailAddress: z.string().optional(),
	domain: z.string().optional(),
	allowFileDiscovery: z.boolean().optional(),
	expirationTime: z.string().optional(),
	sendNotificationEmail: z.boolean().optional(),
	emailMessage: z.string().optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	moveToNewOwnersRoot: z.boolean().optional(),
	transferOwnership: z.boolean().optional(),
});

const FoldersCreateInputSchema = z.object({
	name: z.string(),
	parents: z.array(z.string()).optional(),
	description: z.string().optional(),
});

const FoldersGetInputSchema = z.object({
	folderId: z.string(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	includePermissionsForView: z.string().optional(),
});

const FoldersListInputSchema = z.object({
	q: z.string().optional(),
	pageSize: z.number().optional(),
	pageToken: z.string().optional(),
	spaces: z.string().optional(),
	corpora: z.string().optional(),
	driveId: z.string().optional(),
	includeItemsFromAllDrives: z.boolean().optional(),
	includePermissionsForView: z.string().optional(),
	orderBy: z.string().optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	teamDriveId: z.string().optional(),
});

const FoldersDeleteInputSchema = z.object({
	folderId: z.string(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
});

const FoldersShareInputSchema = z.object({
	folderId: z.string(),
	type: z.enum(['user', 'group', 'domain', 'anyone']).optional(),
	role: z
		.enum([
			'owner',
			'organizer',
			'fileOrganizer',
			'writer',
			'commenter',
			'reader',
		])
		.optional(),
	emailAddress: z.string().optional(),
	domain: z.string().optional(),
	allowFileDiscovery: z.boolean().optional(),
	expirationTime: z.string().optional(),
	sendNotificationEmail: z.boolean().optional(),
	emailMessage: z.string().optional(),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	moveToNewOwnersRoot: z.boolean().optional(),
	transferOwnership: z.boolean().optional(),
});

const SharedDrivesCreateInputSchema = z.object({
	name: z.string(),
	requestId: z.string().optional(),
	themeId: z.string().optional(),
	colorRgb: z.string().optional(),
	restrictions: z
		.object({
			adminManagedRestrictions: z.boolean().optional(),
			copyRequiresWriterPermission: z.boolean().optional(),
			domainUsersOnly: z.boolean().optional(),
			driveMembersOnly: z.boolean().optional(),
		})
		.optional(),
});

const SharedDrivesGetInputSchema = z.object({
	driveId: z.string(),
	useDomainAdminAccess: z.boolean().optional(),
});

const SharedDrivesListInputSchema = z.object({
	pageSize: z.number().optional(),
	pageToken: z.string().optional(),
	q: z.string().optional(),
	useDomainAdminAccess: z
		.boolean()
		.optional()
		.describe(
			'Needs domain administrator rights; true returns every shared drive in the domain.',
		),
});

const SharedDrivesUpdateInputSchema = z.object({
	driveId: z.string(),
	name: z.string().optional(),
	themeId: z.string().optional(),
	colorRgb: z.string().optional(),
	restrictions: z
		.object({
			adminManagedRestrictions: z.boolean().optional(),
			copyRequiresWriterPermission: z.boolean().optional(),
			domainUsersOnly: z.boolean().optional(),
			driveMembersOnly: z.boolean().optional(),
		})
		.optional(),
	useDomainAdminAccess: z.boolean().optional(),
});

const SharedDrivesDeleteInputSchema = z.object({
	driveId: z.string(),
});

const SearchFilesAndFoldersInputSchema = z.object({
	q: z
		.string()
		.describe(
			"Drive query, e.g. name contains 'budget' and mimeType = 'application/pdf' and trashed = false. Strings go in single quotes; escape ' and \\ with a backslash. Folders are mimeType 'application/vnd.google-apps.folder'.",
		),
	pageSize: z.number().optional().describe('Max 1000.'),
	pageToken: z.string().optional(),
	spaces: z.string().optional(),
	corpora: z
		.string()
		.optional()
		.describe(
			'Defaults to "user". For shared drives use "allDrives" with includeItemsFromAllDrives and supportsAllDrives true.',
		),
	driveId: z.string().optional(),
	includeItemsFromAllDrives: z.boolean().optional(),
	includePermissionsForView: z.string().optional(),
	orderBy: z
		.string()
		.optional()
		.describe(
			'Comma-separated keys, each optionally followed by desc: "modifiedTime desc,name".',
		),
	supportsAllDrives: z.boolean().optional(),
	supportsTeamDrives: z.boolean().optional(),
	teamDriveId: z.string().optional(),
	fields: z
		.string()
		.optional()
		.describe(
			'Response mask, e.g. "nextPageToken,files(id,name,mimeType,modifiedTime,owners(emailAddress),webViewLink,size)".',
		),
});

const StorageGetQuotaInputSchema = z.object({});

export const GoogleDriveEndpointInputSchemas = {
	filesList: FilesListInputSchema,
	filesGet: FilesGetInputSchema,
	filesCreateFromText: FilesCreateFromTextInputSchema,
	filesUpload: FilesUploadInputSchema,
	filesUpdate: FilesUpdateInputSchema,
	filesDelete: FilesDeleteInputSchema,
	filesCopy: FilesCopyInputSchema,
	filesMove: FilesMoveInputSchema,
	filesDownload: FilesDownloadInputSchema,
	filesExport: FilesExportInputSchema,
	filesShare: FilesShareInputSchema,
	filesExportText: FilesExportTextInputSchema,
	foldersCreate: FoldersCreateInputSchema,
	foldersGet: FoldersGetInputSchema,
	foldersList: FoldersListInputSchema,
	foldersDelete: FoldersDeleteInputSchema,
	foldersShare: FoldersShareInputSchema,
	sharedDrivesCreate: SharedDrivesCreateInputSchema,
	sharedDrivesGet: SharedDrivesGetInputSchema,
	sharedDrivesList: SharedDrivesListInputSchema,
	sharedDrivesUpdate: SharedDrivesUpdateInputSchema,
	sharedDrivesDelete: SharedDrivesDeleteInputSchema,
	searchFilesAndFolders: SearchFilesAndFoldersInputSchema,
	storageGetQuota: StorageGetQuotaInputSchema,
} as const;

export type GoogleDriveEndpointInputs = {
	[K in keyof typeof GoogleDriveEndpointInputSchemas]: z.infer<
		(typeof GoogleDriveEndpointInputSchemas)[K]
	>;
};

const UserSchema = z.object({
	kind: z.string().optional(),
	displayName: z.string().optional(),
	photoLink: z.string().optional(),
	me: z.boolean().optional(),
	permissionId: z.string().optional(),
	emailAddress: z.string().optional(),
});

const FileSchema = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	mimeType: z.string().optional(),
	description: z.string().optional(),
	starred: z.boolean().optional(),
	trashed: z.boolean().optional(),
	explicitlyTrashed: z.boolean().optional(),
	parents: z.array(z.string()).optional(),
	properties: z.record(z.string(), z.string()).optional(),
	appProperties: z.record(z.string(), z.string()).optional(),
	spaces: z.array(z.string()).optional(),
	version: z.string().optional(),
	webViewLink: z.string().optional(),
	webContentLink: z.string().optional(),
	iconLink: z.string().optional(),
	hasThumbnail: z.boolean().optional(),
	thumbnailLink: z.string().optional(),
	thumbnailVersion: z.string().optional(),
	viewedByMe: z.boolean().optional(),
	viewedByMeTime: z.string().optional(),
	createdTime: z.string().optional(),
	modifiedTime: z.string().optional(),
	modifiedByMeTime: z.string().optional(),
	modifiedByMe: z.boolean().optional(),
	shared: z.boolean().optional(),
	ownedByMe: z.boolean().optional(),
	owners: z.array(UserSchema).optional(),
	permissionIds: z.array(z.string()).optional(),
	hasAugmentedPermissions: z.boolean().optional(),
	folderColorRgb: z.string().optional(),
	originalFilename: z.string().optional(),
	fullFileExtension: z.string().optional(),
	fileExtension: z.string().optional(),
	md5Checksum: z.string().optional(),
	size: z.string().optional(),
	quotaBytesUsed: z.string().optional(),
	headRevisionId: z.string().optional(),
	isAppAuthorized: z.boolean().optional(),
	resourceKey: z.string().optional(),
	sha1Checksum: z.string().optional(),
	sha256Checksum: z.string().optional(),
});

const FileContentsSchema = z.object({
	id: z.string(),
	name: z.string().optional(),
	mimeType: z.string().optional(),
	createdTime: z.string().optional(),
	modifiedTime: z.string().optional(),
	webViewLink: z.string().optional(),
	text: z.string(),
});

const FileListSchema = z.object({
	kind: z.string().optional(),
	nextPageToken: z.string().optional(),
	incompleteSearch: z.boolean().optional(),
	files: z.array(FileSchema).optional(),
});

const PermissionSchema = z.object({
	id: z.string().optional(),
	type: z.enum(['user', 'group', 'domain', 'anyone']).optional(),
	emailAddress: z.string().optional(),
	domain: z.string().optional(),
	role: z
		.enum([
			'owner',
			'organizer',
			'fileOrganizer',
			'writer',
			'commenter',
			'reader',
		])
		.optional(),
	allowFileDiscovery: z.boolean().optional(),
	displayName: z.string().optional(),
	photoLink: z.string().optional(),
	expirationTime: z.string().optional(),
	deleted: z.boolean().optional(),
	view: z.enum(['user', 'domain']).optional(),
	pendingOwner: z.boolean().optional(),
});

const SharedDriveSchema = z.object({
	kind: z.string().optional(),
	id: z.string().optional(),
	name: z.string().optional(),
	themeId: z.string().optional(),
	colorRgb: z.string().optional(),
	createdTime: z.string().optional(),
	hidden: z.boolean().optional(),
});

const SharedDriveListSchema = z.object({
	kind: z.string().optional(),
	nextPageToken: z.string().optional(),
	drives: z.array(SharedDriveSchema).optional(),
});

const StorageQuotaSchema = z.object({
	limit: z.string().optional(),
	usage: z.string(),
	usageInDrive: z.string(),
	usageInDriveTrash: z.string(),
});

export const GoogleDriveEndpointOutputSchemas = {
	filesList: FileListSchema,
	filesGet: FileSchema,
	filesCreateFromText: FileSchema,
	filesUpload: FileSchema,
	filesUpdate: FileSchema,
	filesDelete: z.void(),
	filesCopy: FileSchema,
	filesMove: FileSchema,
	filesDownload: FileOutputSchema,
	filesExport: FileOutputSchema,
	filesShare: PermissionSchema,
	filesExportText: FileContentsSchema,
	foldersCreate: FileSchema,
	foldersGet: FileSchema,
	foldersList: FileListSchema,
	foldersDelete: z.void(),
	foldersShare: PermissionSchema,
	sharedDrivesCreate: SharedDriveSchema,
	sharedDrivesGet: SharedDriveSchema,
	sharedDrivesList: SharedDriveListSchema,
	sharedDrivesUpdate: SharedDriveSchema,
	sharedDrivesDelete: z.void(),
	searchFilesAndFolders: FileListSchema,
	storageGetQuota: StorageQuotaSchema,
} as const;

export type GoogleDriveEndpointOutputs = {
	filesList: FileList;
	filesGet: File;
	filesCreateFromText: File;
	filesUpload: File;
	filesUpdate: File;
	filesDelete: void;
	filesCopy: File;
	filesMove: File;
	filesDownload: FileOutput;
	filesExport: FileOutput;
	filesShare: Permission;
	filesExportText: FileContents;
	foldersCreate: File;
	foldersGet: File;
	foldersList: FileList;
	foldersDelete: void;
	foldersShare: Permission;
	sharedDrivesCreate: SharedDrive;
	sharedDrivesGet: SharedDrive;
	sharedDrivesList: SharedDriveList;
	sharedDrivesUpdate: SharedDrive;
	sharedDrivesDelete: void;
	searchFilesAndFolders: FileList;
	storageGetQuota: StorageQuota;
};
