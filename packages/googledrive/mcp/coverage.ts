import type { OperationCoverage, RemoteToolCoverage } from 'corsair/core';
import { GOOGLE_TYPE_PREFIX } from '../endpoints/files';
import type { GoogleDriveEndpointInputs } from '../endpoints/types';
import { textMediaType } from '../endpoints/upload';
import { wantedOf, wantedOfList } from './fields';
import { namesOnly, toolOrder, toolQuery } from './query';

const ASKS_WHEN_SHARED =
	'Google asks the person to approve it when others can see the file.';
const SEARCH_DIFFERS =
	'Files in the trash come back only when the query asks for them. A page is at most 100 files. Without orderBy the best match comes first. The list has no kind or incompleteSearch.';
const OWNERS = 'An owner has only a name and an email.';
const SEARCH_TERMS =
	'query terms other than name, fullText, mimeType, times, parents, owners, writers, readers, visibility, properties, trashed, starred and sharedWithMe; orderBy other than one of modifiedTime and viewedByMeTime; the domain corpus; spaces other than drive; includePermissionsForView; a page token from the googledrive plugin';
const FIELDS =
	'fields other than id, name, mimeType, kind, description, starred, trashed, parents, createdTime, modifiedTime, viewedByMeTime, sharedWithMeTime, webViewLink, size, fileExtension, driveId, writersCanShare, properties, appProperties, and the name and email of owners and lastModifyingUser; *';
const SEARCH_REFUSES = `${FIELDS}; ${SEARCH_TERMS}`;

const TEXT =
	/^(text\/(?!csv|tab-separated)|application\/(rtf|pdf$|msword|vnd\.openxmlformats-officedocument\.word|vnd\.oasis\.opendocument\.text))/;
const TABLE =
	/^(text\/(csv|tab-separated)|application\/(vnd\.ms-excel|vnd\.openxmlformats-officedocument\.spreadsheet|vnd\.oasis\.opendocument\.spreadsheet))/;
const SLIDES =
	/^application\/(vnd\.ms-powerpoint|vnd\.openxmlformats-officedocument\.presentation|vnd\.oasis\.opendocument\.presentation)/;

/** The Google type Google makes of content of this type. It can't be told another. */
export const googleTypeOf = (contentType: string) => {
	const kind = TABLE.test(contentType)
		? 'spreadsheet'
		: SLIDES.test(contentType)
			? 'presentation'
			: TEXT.test(contentType)
				? 'document'
				: undefined;
	return kind && `${GOOGLE_TYPE_PREFIX}${kind}`;
};

/** Every operation of the googledrive plugin, and what it becomes here. The README's table is printed from this. */
export const operations: Record<string, OperationCoverage> = {
	'files.list': {
		tool: 'search_files',
		differs: `${SEARCH_DIFFERS} ${OWNERS}`,
		refuses: SEARCH_REFUSES,
	},
	'files.get': {
		tool: 'get_file_metadata, get_file_permissions',
		differs:
			'An owner has only a name and an email. A permission has only id, type, role, name, email, expirationTime and pendingOwner.',
		refuses: `permissions fields other than those; ${FIELDS}; acknowledgeAbuse; includePermissionsForView`,
	},
	'files.createFromText': {
		tool: 'create_file',
		refuses:
			'description; more than one folder; a Google type the text does not turn into',
	},
	'files.upload': {
		tool: 'create_file',
		refuses:
			'description; more than one folder; a Google type the file does not turn into †',
	},
	'files.update': {
		tool: 'update_file, get_file_metadata, upload_file_revision, trash_file',
		differs: `${ASKS_WHEN_SHARED} Moving to the trash is asked every time, and the answer then has only the id. A new folder takes the place of the old one. After new content the answer has the type the file had before.`,
		refuses:
			'new content for a Google Doc, Sheet or Slides file †; more than one of details, content and trash in one call; taking a file out of the trash; removeParents without addParents; more than one folder',
	},
	'files.delete': { tool: null },
	'files.copy': { tool: 'copy_file', refuses: 'more than one folder' },
	'files.move': {
		tool: 'update_file',
		differs: `${ASKS_WHEN_SHARED} The new folder takes the place of the old one, whatever removeParents says.`,
		refuses: 'a move without addParents, or to more than one folder',
	},
	'files.download': {
		tool: 'get_file_metadata, download_file_content',
		refuses: 'acknowledgeAbuse',
	},
	'files.export': { tool: 'get_file_metadata, download_file_content' },
	'files.exportText': {
		tool: 'get_file_metadata, read_file_content',
		differs:
			'The text is laid out by Google’s own reader, not as one heading for each tab. Google says a very large file may be incomplete.',
	},
	'files.share': {
		tool: 'share_file, get_file_permissions',
		differs:
			'Google asks the person to approve it. Someone who has access already gets a higher role, never a lower one.',
		refuses:
			'a whole domain; the owner role; no role; a person or group without an email; allowFileDiscovery; an email message; sharing with someone without a notice to them',
	},
	'folders.create': {
		tool: 'create_file',
		refuses: 'description; more than one folder',
	},
	'folders.get': {
		tool: 'get_file_metadata',
		refuses: 'includePermissionsForView',
	},
	'folders.list': {
		tool: 'search_files',
		differs: SEARCH_DIFFERS,
		refuses: SEARCH_TERMS,
	},
	'folders.delete': { tool: null },
	'folders.share': {
		tool: 'share_file, get_file_permissions',
		differs: 'As files.share.',
		refuses: 'the same as files.share',
	},
	'sharedDrives.create': { tool: null },
	'sharedDrives.get': {
		tool: 'get_shared_drive_metadata',
		differs: 'No kind, theme or colour.',
		refuses: 'useDomainAdminAccess',
	},
	'sharedDrives.list': {
		tool: 'list_shared_drives',
		differs: 'No kind, theme or colour.',
		refuses:
			'useDomainAdminAccess; a query on anything but the name; a page token from the googledrive plugin',
	},
	'sharedDrives.update': { tool: null },
	'sharedDrives.delete': { tool: null },
	'search.filesAndFolders': {
		tool: 'search_files',
		differs: `${SEARCH_DIFFERS} ${OWNERS}`,
		refuses: SEARCH_REFUSES,
	},
	'storage.getQuota': { tool: null },
};

type Inputs = GoogleDriveEndpointInputs;

const ONE_FOLDER = 'Google puts a file in one folder.';
const OTHER_PAGE =
	'this pageToken is from the normal Drive API. Start again without it.';

const several = (ids: string | string[] | undefined) =>
	(Array.isArray(ids) ? ids : (ids?.split(',') ?? [])).length > 1;

const fieldsProblem = (wanted: unknown) =>
	typeof wanted === 'string' ? `Google's tools don't give ${wanted}.` : null;

const search = (i: Partial<Inputs['filesList']>) => {
	if (i.pageToken && !i.pageToken.startsWith('mcp.')) return OTHER_PAGE;
	if (i.spaces && i.spaces !== 'drive')
		return 'Google searches only the drive space.';
	if (i.corpora && !['user', 'drive', 'allDrives'].includes(i.corpora))
		return `Google can't search the ${i.corpora} corpus.`;
	if (i.includePermissionsForView)
		return "Google's tools don't give permissions by view.";
	if (i.orderBy && !toolOrder(i.orderBy))
		return 'Google sorts by modifiedTime or viewedByMeTime only.';
	if (i.q && toolQuery(i.q) === null)
		return "this query has a term Google's search doesn't take.";
	return fieldsProblem(wantedOfList(i.fields));
};

const share = (i: Partial<Inputs['filesShare']>) => {
	if (i.type === 'domain') return "Google can't share with a whole domain.";
	if (i.role === 'owner' || i.transferOwnership)
		return "Google's tool can't make someone the owner.";
	if (!i.role) return 'Google needs a role.';
	if (i.type !== 'anyone' && !i.emailAddress)
		return 'Google needs the email address to share with.';
	if (i.allowFileDiscovery)
		return "Google's tool shares by link, not so that search finds it.";
	if (i.emailMessage) return "Google's tool takes no email message.";
	return i.sendNotificationEmail === false && i.type !== 'anyone'
		? "Google's tool has no way to share without telling the person."
		: null;
};

const describes = (i: { description?: string }) =>
	i.description ? "Google's tool creates files without a description." : null;

const checks: { [operation: string]: (input: never) => string | null } = {
	'files.list': search,
	'folders.list': search,
	'search.filesAndFolders': search,
	'files.get': (i: Inputs['filesGet']) =>
		i.includePermissionsForView || i.acknowledgeAbuse
			? "Google's tool has no such option."
			: fieldsProblem(wantedOf(i.fields)),
	'folders.get': (i: Inputs['foldersGet']) =>
		i.includePermissionsForView ? "Google's tool has no such option." : null,
	'files.createFromText': (i: Inputs['filesCreateFromText']) => {
		if (several(i.parents)) return ONE_FOLDER;
		// Google picks the type from the text's own: CSV makes a Sheet, any other text a Doc.
		const wants = i.mimeType?.startsWith(GOOGLE_TYPE_PREFIX) && i.mimeType;
		if (!wants) return describes(i);
		let source: string;
		try {
			source = textMediaType(i.mimeType, i.contentType);
		} catch {
			// The operation says what is wrong with it.
			return null;
		}
		return googleTypeOf(source) === wants
			? describes(i)
			: `Google doesn't make a ${wants} from ${source}.`;
	},
	'files.upload': (i: Inputs['filesUpload']) =>
		several(i.parents) ? ONE_FOLDER : describes(i),
	'folders.create': (i: Inputs['foldersCreate']) =>
		several(i.parents) ? ONE_FOLDER : describes(i),
	'files.copy': (i: Inputs['filesCopy']) =>
		several(i.parents) ? ONE_FOLDER : null,
	'files.move': (i: Inputs['filesMove']) =>
		!i.addParents
			? "Google's tool needs the folder to move to."
			: several(i.addParents)
				? ONE_FOLDER
				: null,
	'files.update': (i: Inputs['filesUpdate']) => {
		const details = [
			i.name,
			i.description,
			i.starred,
			i.parents,
			i.addParents,
			i.properties,
			i.appProperties,
		].some((v) => v !== undefined);
		const content = i.content !== undefined || i.file !== undefined;
		if (several(i.parents) || several(i.addParents)) return ONE_FOLDER;
		if (i.removeParents && !i.addParents)
			return "Google's tool needs the folder to move to.";
		if (i.trashed === false)
			return 'Google has no tool that takes a file out of the trash.';
		// Each is a tool of its own that Google may hold for approval, so together they could never finish.
		return [details, content, i.trashed === true].filter(Boolean).length > 1
			? 'Google changes details, content and trash apart. Make one call for each.'
			: null;
	},
	'files.download': (i: Inputs['filesDownload']) =>
		i.acknowledgeAbuse ? "Google's tool has no such option." : null,
	'files.share': share,
	'folders.share': share,
	'sharedDrives.get': (i: Inputs['sharedDrivesGet']) =>
		i.useDomainAdminAccess ? "Google's tools have no admin access." : null,
	'sharedDrives.list': (i: Inputs['sharedDrivesList']) =>
		i.useDomainAdminAccess
			? "Google's tools have no admin access."
			: i.pageToken && !i.pageToken.startsWith('mcp.')
				? OTHER_PAGE
				: i.q && !namesOnly(i.q)
					? 'Google finds shared drives by name only.'
					: null,
};

export const remoteTools: RemoteToolCoverage = {
	operations,
	covers(operation, input) {
		if (!operations[operation]?.tool) return 'Google has no tool for it.';
		return checks[operation]?.((input ?? {}) as never) ?? null;
	},
};
