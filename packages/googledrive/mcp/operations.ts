import { NotCoveredError } from 'corsair/core';
import type { McpCaller } from 'corsair/http';
import { callMcpToolAs, resolveFileInput, toFileOutput } from 'corsair/http';
import { GoogleDriveAPIError } from '../client';
import {
	assertDownloadable,
	cutText,
	exportName,
	exportTypeFor,
	GOOGLE_DOC_MIME_TYPE,
	GOOGLE_TYPE_PREFIX,
} from '../endpoints/files';
import type {
	GoogleDriveEndpointInputs,
	GoogleDriveEndpointOutputs,
} from '../endpoints/types';
import { textMediaType, UPLOAD_MAX_BYTES } from '../endpoints/upload';
import type { Permission, SharedDrive } from '../types';
import { googleTypeOf } from './coverage';
import type { ToolFile, ToolPermission, Wanted } from './fields';
import { toFile, wantedOf, wantedOfList } from './fields';
import { toolOrder, toolQuery } from './query';

export const DRIVE_MCP_URL = 'https://drivemcp.googleapis.com/mcp/v1';

type Inputs = GoogleDriveEndpointInputs;
type Operation<K extends keyof Inputs> = (
	ctx: McpCaller,
	input: Inputs[K],
) => Promise<GoogleDriveEndpointOutputs[K]>;

// unknown: each tool's own arguments, checked by Google against its schema.
type ToolArgs = Record<string, unknown>;

/** A file's bytes take a while in either direction. */
const TIMEOUT_MS = 120_000;
const FOLDER = 'application/vnd.google-apps.folder';

const tool = <T>(ctx: McpCaller, name: string, args: ToolArgs) =>
	callMcpToolAs<T>(ctx, {
		url: DRIVE_MCP_URL,
		tool: name,
		args: Object.fromEntries(
			Object.entries(args).filter(([, v]) => v !== undefined),
		),
		timeoutMs: TIMEOUT_MS,
	});

/** For an input `covers` let through; one that reached here past it is refused the same way. */
function wanted(operation: string, found: Wanted | string): Wanted {
	if (typeof found === 'string')
		throw new NotCoveredError(operation, `Google's tools don't give ${found}.`);
	return found;
}

// ── Finding ──────────────────────────────────────────────────────────────────

const PAGE_MAX = 100;

type Search = Partial<Inputs['filesList']>;

async function search(ctx: McpCaller, operation: string, input: Search) {
	const { fields, rich } = wanted(operation, wantedOfList(input.fields));
	const terms = input.q ? toolQuery(input.q) : undefined;
	if (terms === null)
		throw new NotCoveredError(
			operation,
			"this query has a term Google's search doesn't take.",
		);
	// A shared drive is the folder at its own top.
	const drive = input.driveId ?? input.teamDriveId;
	const within = drive && `'${drive}' in ancestors`;
	const page = await tool<{ files?: ToolFile[]; nextPageToken?: string }>(
		ctx,
		'search_files',
		{
			query:
				terms && within
					? `(${terms}) and ${within}`
					: terms || within || undefined,
			pageSize: input.pageSize && Math.min(input.pageSize, PAGE_MAX),
			pageToken: input.pageToken?.slice('mcp.'.length),
			orderBy: input.orderBy && toolOrder(input.orderBy),
			excludeContentSnippets: true,
			includeRichMetadata: rich || undefined,
		},
	);
	// The normal API leaves shared drives out unless they are asked for.
	const shared = drive || input.includeItemsFromAllDrives;
	return {
		files: (page.files ?? [])
			.filter((f) => shared || !f.sharedDriveId)
			.map((f) => toFile(f, fields)),
		...(page.nextPageToken
			? { nextPageToken: `mcp.${page.nextPageToken}` }
			: {}),
	};
}

export const filesList: Operation<'filesList'> = (ctx, input) =>
	search(ctx, 'files.list', input);

export const searchFilesAndFolders: Operation<'searchFilesAndFolders'> = (
	ctx,
	input,
) => search(ctx, 'search.filesAndFolders', input);

export const foldersList: Operation<'foldersList'> = (ctx, input) =>
	search(ctx, 'folders.list', {
		...input,
		q: `mimeType = '${FOLDER}'${input.q ? ` and (${input.q})` : ''}`,
	});

const metadata = (ctx: McpCaller, fileId: string, rich = false) =>
	tool<ToolFile>(ctx, 'get_file_metadata', {
		fileId,
		excludeContentSnippets: true,
		includeRichMetadata: rich || undefined,
	});

const permissionsOf = async (ctx: McpCaller, fileId: string) =>
	(
		(
			await tool<{ permissions?: ToolPermission[] }>(
				ctx,
				'get_file_permissions',
				{ fileId },
			)
		).permissions ?? []
	).map(({ chatSpaceId: _space, view: _view, ...p }): Permission => p);

export const filesGet: Operation<'filesGet'> = async (ctx, input) => {
	const { fields, permissions, rich } = wanted(
		'files.get',
		wantedOf(input.fields),
	);
	const file = toFile(await metadata(ctx, input.fileId, rich), fields);
	return permissions
		? { ...file, permissions: await permissionsOf(ctx, input.fileId) }
		: file;
};

export const foldersGet: Operation<'foldersGet'> = async (ctx, input) =>
	toFile(await metadata(ctx, input.folderId));

// ── Creating and changing ────────────────────────────────────────────────────

const isGoogleType = (type: string | undefined) =>
	type?.startsWith(GOOGLE_TYPE_PREFIX) ?? false;

export const filesCreateFromText: Operation<'filesCreateFromText'> = async (
	ctx,
	input,
) =>
	toFile(
		await tool<ToolFile>(ctx, 'create_file', {
			title: input.name,
			parentId: input.parents?.[0],
			textContent: input.content,
			contentMimeType: textMediaType(input.mimeType, input.contentType),
			// Google turns text into a Doc or a Sheet unless it is told not to.
			disableConversionToGoogleType: !isGoogleType(input.mimeType),
		}),
	);

export const filesUpload: Operation<'filesUpload'> = async (ctx, input) => {
	const file = await resolveFileInput(input.file, {
		maxBytes: UPLOAD_MAX_BYTES,
		fallbackName: input.name ?? 'file',
	});
	const converts = isGoogleType(input.mimeType);
	if (converts && googleTypeOf(file.contentType) !== input.mimeType) {
		throw new NotCoveredError(
			'files.upload',
			`Google doesn't make a ${input.mimeType} from ${file.contentType}.`,
		);
	}
	return toFile(
		await tool<ToolFile>(ctx, 'create_file', {
			title: input.name ?? file.filename,
			parentId: input.parents?.[0],
			base64Content: Buffer.from(file.bytes).toString('base64'),
			contentMimeType: converts
				? file.contentType
				: (input.mimeType ?? file.contentType),
			disableConversionToGoogleType: !converts,
		}),
	);
};

export const foldersCreate: Operation<'foldersCreate'> = async (ctx, input) =>
	toFile(
		await tool<ToolFile>(ctx, 'create_file', {
			title: input.name,
			parentId: input.parents?.[0],
			contentMimeType: FOLDER,
		}),
	);

export const filesCopy: Operation<'filesCopy'> = async (ctx, input) =>
	toFile(
		await tool<ToolFile>(ctx, 'copy_file', {
			fileId: input.fileId,
			title: input.name,
			parentId: input.parents?.[0],
		}),
	);

export const filesMove: Operation<'filesMove'> = async (ctx, input) =>
	toFile(
		await tool<ToolFile>(ctx, 'update_file', {
			fileId: input.fileId,
			parentId: input.addParents,
		}),
	);

export const filesUpdate: Operation<'filesUpdate'> = async (ctx, input) => {
	const { fileId } = input;
	if (input.trashed) {
		await tool(ctx, 'trash_file', { fileId });
		return { id: fileId };
	}
	if (input.content !== undefined || input.file !== undefined)
		return replaceContent(ctx, input);
	const set = [
		...Object.entries(input.properties ?? {}).map(([name, value]) => ({
			name,
			value,
			isPublic: true,
		})),
		...Object.entries(input.appProperties ?? {}).map(([name, value]) => ({
			name,
			value,
			isPublic: false,
		})),
	];
	return toFile(
		await tool<ToolFile>(ctx, 'update_file', {
			fileId,
			title: input.name,
			description: input.description,
			starred: input.starred,
			parentId: input.addParents ?? input.parents?.[0],
			upsertAppProperties: set.length > 0 ? set : undefined,
		}),
	);
};

async function replaceContent(ctx: McpCaller, input: Inputs['filesUpdate']) {
	if (input.file !== undefined && input.content !== undefined) {
		throw new Error(
			'Pass the new content as content (text) or as file, not both.',
		);
	}
	const now = await metadata(ctx, input.fileId);
	if (isGoogleType(now.mimeType)) {
		throw new NotCoveredError(
			'files.update',
			"Google's tool replaces the content of ordinary files only, not of Docs, Sheets or Slides.",
		);
	}
	const file =
		input.file === undefined
			? undefined
			: await resolveFileInput(input.file, { maxBytes: UPLOAD_MAX_BYTES });
	await tool(ctx, 'upload_file_revision', {
		fileId: input.fileId,
		textContent: input.content,
		base64Content: file && Buffer.from(file.bytes).toString('base64'),
		contentMimeType:
			file?.contentType ??
			input.contentType ??
			textMediaType(now.mimeType, undefined),
	});
	return toFile(now);
}

// ── Content ──────────────────────────────────────────────────────────────────

type ToolContent = { title?: string; mimeType?: string; content?: string };

const bytesOf = ({ content }: ToolContent) =>
	Buffer.from(content ?? '', 'base64');

export const filesDownload: Operation<'filesDownload'> = async (ctx, input) => {
	const { title, mimeType } = await metadata(ctx, input.fileId);
	assertDownloadable(mimeType);
	const file = await tool<ToolContent>(ctx, 'download_file_content', {
		fileId: input.fileId,
	});
	return toFileOutput(
		bytesOf(file),
		file.mimeType ?? mimeType,
		title ? { filename: title } : {},
	);
};

export const filesExport: Operation<'filesExport'> = async (ctx, input) => {
	const { title, mimeType } = await metadata(ctx, input.fileId);
	const exportMimeType = exportTypeFor(mimeType ?? '', input.mimeType);
	const file = await tool<ToolContent>(ctx, 'download_file_content', {
		fileId: input.fileId,
		exportMimeType,
	});
	return toFileOutput(
		bytesOf(file),
		exportMimeType,
		title ? { filename: exportName(title, exportMimeType) } : {},
	);
};

export const filesExportText: Operation<'filesExportText'> = async (
	ctx,
	input,
) => {
	const meta = await metadata(ctx, input.fileId);
	if (meta.mimeType !== GOOGLE_DOC_MIME_TYPE)
		throw new GoogleDriveAPIError('exportText supports Google Docs only', 400);
	const { fileContent } = await tool<{ fileContent?: string }>(
		ctx,
		'read_file_content',
		{ fileId: input.fileId },
	);
	const { id, ...about } = toFile(meta, [
		'id',
		'name',
		'mimeType',
		'createdTime',
		'modifiedTime',
		'webViewLink',
	]);
	return { id: id ?? input.fileId, ...about, text: cutText(fileContent ?? '') };
};

// ── Sharing ──────────────────────────────────────────────────────────────────

const ANYONE = 'anyoneWithLink';

async function share(
	ctx: McpCaller,
	fileId: string,
	input: Omit<Inputs['filesShare'], 'fileId'>,
): Promise<Permission> {
	const anyone = input.type === 'anyone';
	await tool(ctx, 'share_file', {
		fileId,
		role: input.role,
		emailAddress: anyone ? undefined : input.emailAddress,
		permissionId: anyone ? ANYONE : undefined,
		expirationTime: input.expirationTime,
	});
	const who = input.emailAddress?.toLowerCase();
	// The file is shared by now. Whatever goes wrong with this read, the call must
	// not look as if it failed: a repeat would tell the person a second time.
	const now = await permissionsOf(ctx, fileId).catch(() => []);
	return (
		now.find((p) =>
			anyone ? p.type === 'anyone' : p.emailAddress?.toLowerCase() === who,
		) ?? {
			type: input.type ?? 'user',
			role: input.role,
			...(anyone ? { id: ANYONE } : { emailAddress: input.emailAddress }),
		}
	);
}

export const filesShare: Operation<'filesShare'> = (
	ctx,
	{ fileId, ...input },
) => share(ctx, fileId, input);

export const foldersShare: Operation<'foldersShare'> = (
	ctx,
	{ folderId, ...input },
) => share(ctx, folderId, input);

// ── Shared drives ────────────────────────────────────────────────────────────

type ToolDrive = {
	id?: string;
	name?: string;
	createTime?: string;
	hidden?: boolean;
};

const toDrive = (d: ToolDrive): SharedDrive => ({
	id: d.id,
	name: d.name,
	...(d.createTime ? { createdTime: d.createTime } : {}),
	...(d.hidden === undefined ? {} : { hidden: d.hidden }),
});

export const sharedDrivesGet: Operation<'sharedDrivesGet'> = async (
	ctx,
	input,
) =>
	toDrive(
		await tool<ToolDrive>(ctx, 'get_shared_drive_metadata', {
			sharedDriveId: input.driveId,
		}),
	);

export const sharedDrivesList: Operation<'sharedDrivesList'> = async (
	ctx,
	input,
) => {
	const page = await tool<{
		sharedDrives?: ToolDrive[];
		nextPageToken?: string;
	}>(ctx, 'list_shared_drives', {
		query: input.q,
		pageSize: input.pageSize && Math.min(input.pageSize, PAGE_MAX),
		pageToken: input.pageToken?.slice('mcp.'.length),
	});
	return {
		drives: (page.sharedDrives ?? []).map(toDrive),
		...(page.nextPageToken
			? { nextPageToken: `mcp.${page.nextPageToken}` }
			: {}),
	};
};
