import { ApiError } from 'corsair/http';
import {
	downloadCapped,
	makePowerPointRequest,
	PowerPointAPIError,
	reworded,
} from './client';
import type { PresentationRef } from './endpoints/types';
import { Deck, MAX_PPTX_BYTES, PPTX_MIME } from './pptx';

export type PresentationTarget = {
	itemId?: string;
	path?: string;
	url?: string;
	driveId?: string;
};

type GraphDriveItem = {
	id: string;
	name: string;
	eTag?: string;
	size?: number;
	webUrl?: string;
	lastModifiedDateTime?: string;
	lastModifiedBy?: { user?: { displayName?: string } };
	parentReference?: { driveId?: string };
	file?: { mimeType?: string };
	// unknown: only its presence matters (it marks a folder); its fields are never read.
	folder?: unknown;
};

const ITEM_SELECT =
	'id,name,eTag,size,webUrl,lastModifiedDateTime,lastModifiedBy,parentReference,file,folder';

function encodePath(path: string): string {
	const segments = path.replace(/^\/+|\/+$/g, '').split('/');
	// "." or ".." would climb out of the drive into other Graph paths.
	if (segments.some((s) => s === '.' || s === '..' || s === '')) {
		throw new PowerPointAPIError(
			'That path is not a path in the drive: drop its empty, "." and ".." parts.',
			'invalid',
		);
	}
	return segments.map((segment) => encodeURIComponent(segment)).join('/');
}

/** An id as one URL segment, never "." or "..". */
function encodeId(id: string, what: string): string {
	if (id === '.' || id === '..')
		throw new PowerPointAPIError(`That ${what} is not an id.`, 'invalid');
	return encodeURIComponent(id);
}

function driveBase(driveId?: string): string {
	return driveId ? `drives/${encodeId(driveId, 'driveId')}` : 'me/drive';
}

/** Graph's share id for a link: "u!" and the link in unpadded base64url. */
export function shareId(url: string): string {
	return `u!${Buffer.from(url, 'utf8').toString('base64url')}`;
}

function itemUrl(item: { id: string; driveId?: string }): string {
	return `${driveBase(item.driveId)}/items/${encodeId(item.id, 'itemId')}`;
}

export function toRef(item: GraphDriveItem): PresentationRef {
	return {
		id: item.id,
		...(item.parentReference?.driveId
			? { driveId: item.parentReference.driveId }
			: {}),
		name: item.name,
		...(item.webUrl ? { webUrl: item.webUrl } : {}),
		...(item.eTag ? { eTag: item.eTag } : {}),
		...(item.size !== undefined ? { size: item.size } : {}),
		...(item.lastModifiedDateTime
			? { lastModifiedDateTime: item.lastModifiedDateTime }
			: {}),
		...(item.lastModifiedBy?.user?.displayName
			? { lastModifiedBy: item.lastModifiedBy.user.displayName }
			: {}),
	};
}

/** Finds the presentation a call names, by id, path or link. */
export async function resolvePresentation(
	token: string,
	target: PresentationTarget,
): Promise<PresentationRef> {
	const given = [target.itemId, target.path, target.url].filter(
		(v) => v !== undefined,
	);
	if (given.length !== 1) {
		throw new PowerPointAPIError(
			'Name the presentation with exactly one of itemId, path or url.',
			'no_target',
		);
	}
	if (target.url && target.driveId) {
		throw new PowerPointAPIError(
			'A url already names its drive; leave driveId out.',
			'no_target',
		);
	}
	let endpoint: string;
	if (target.url) endpoint = `shares/${shareId(target.url)}/driveItem`;
	else if (target.itemId) {
		endpoint = `${driveBase(target.driveId)}/items/${encodeId(target.itemId, 'itemId')}`;
	} else if (target.path)
		endpoint = `${driveBase(target.driveId)}/root:/${encodePath(target.path)}`;
	else
		throw new PowerPointAPIError(
			'Name the presentation with itemId, path or url.',
			'no_target',
		);

	const item = await makePowerPointRequest<GraphDriveItem>(endpoint, token, {
		query: { $select: ITEM_SELECT },
	});
	if (item.folder) {
		throw new PowerPointAPIError(
			'That item is a folder, not a PowerPoint presentation.',
			'not_pptx',
		);
	}
	const name = item.name.toLowerCase();
	if (
		name.endsWith('.ppt') ||
		name.endsWith('.pptm') ||
		name.endsWith('.ppsx') ||
		name.endsWith('.potx')
	) {
		throw new PowerPointAPIError(
			'That file is not a .pptx file. Open it in PowerPoint and save it as a PowerPoint Presentation (.pptx) first.',
			'not_pptx',
		);
	}
	if (!name.endsWith('.pptx') && item.file?.mimeType !== PPTX_MIME) {
		throw new PowerPointAPIError(
			'That file is not a PowerPoint presentation (.pptx).',
			'not_pptx',
		);
	}
	return toRef(item);
}

/** Downloads and opens a presentation, after checking it is the version the caller read. */
export async function openPresentation(
	token: string,
	target: PresentationTarget,
	expectedETag?: string,
): Promise<{ ref: PresentationRef; deck: Deck }> {
	const ref = await resolvePresentation(token, target);
	if (expectedETag && ref.eTag && expectedETag !== ref.eTag) {
		throw new PowerPointAPIError(
			'The presentation changed since you read it. Read it again and redo the edit on the new version.',
			'stale',
		);
	}
	if (ref.size !== undefined && ref.size > MAX_PPTX_BYTES) {
		throw new PowerPointAPIError(
			`The presentation is ${ref.size} bytes; this plugin edits presentations up to ${MAX_PPTX_BYTES} bytes.${ref.size <= MAX_DOWNLOAD_BYTES ? ' presentations.download still gets it.' : ''}`,
			'too_large',
		);
	}
	const { bytes } = await downloadCapped(
		`${itemUrl(ref)}/content`,
		token,
		MAX_PPTX_BYTES,
	);
	await confirmVersion(token, ref);
	return { ref, deck: Deck.open(bytes) };
}

/**
 * Checks the presentation still has the eTag it was read at, after its bytes
 * came down in a separate request, so the content returned or copied is the
 * version the caller was told about.
 */
async function confirmVersion(
	token: string,
	ref: PresentationRef,
): Promise<void> {
	if (!ref.eTag) return;
	const now = await makePowerPointRequest<{ eTag?: string }>(
		itemUrl(ref),
		token,
		{
			query: { $select: 'eTag' },
		},
	);
	if (now.eTag && now.eTag !== ref.eTag) {
		throw new PowerPointAPIError(
			'The presentation changed while it was being read. Try again.',
			'stale',
		);
	}
}

/** Largest file presentations.download and presentations.exportPdf fetch: the whole file is held in memory. */
export const MAX_DOWNLOAD_BYTES = 50 * 1024 * 1024;

/**
 * Saves new bytes over the presentation, only if it is still the version that
 * was downloaded. A presentation changed in between is left alone.
 */
export async function savePresentation(
	token: string,
	ref: PresentationRef,
	bytes: Uint8Array,
): Promise<PresentationRef> {
	// Without the version it was read at, a save could overwrite someone else's.
	if (!ref.eTag) {
		throw new PowerPointAPIError(
			'OneDrive gave no version (eTag) for the presentation, so it was not saved.',
			'stale',
		);
	}
	try {
		const item = await makePowerPointRequest<GraphDriveItem>(
			`${itemUrl(ref)}/content`,
			token,
			{
				method: 'PUT',
				body: new Blob([bytes], { type: PPTX_MIME }),
				contentType: PPTX_MIME,
				headers: { 'If-Match': ref.eTag },
			},
		);
		return toRef(item);
	} catch (error) {
		if (error instanceof ApiError && error.status === 412) {
			throw reworded(
				error,
				'The presentation was changed by someone else while this edit ran, so nothing was saved. Read it again and redo the edit.',
			);
		}
		throw error;
	}
}

/** The path of a new file, with its .pptx. */
export function filePath(path: string): string {
	// "Decks/" would otherwise make a file with no name but ".pptx".
	if (/(^|\/)\s*$/.test(path)) {
		throw new PowerPointAPIError(
			'That path names a folder. End it with a file name, such as "Decks/Review.pptx".',
			'invalid',
		);
	}
	return /\.pptx$/i.test(path) ? path : `${path}.pptx`;
}

/** Uploads a new presentation to a path. */
export async function createFile(
	token: string,
	options: {
		path: string;
		driveId?: string;
		conflictBehavior?: 'fail' | 'rename' | 'replace';
	},
	bytes: Uint8Array,
): Promise<PresentationRef> {
	const path = filePath(options.path);
	try {
		const item = await makePowerPointRequest<GraphDriveItem>(
			`${driveBase(options.driveId)}/root:/${encodePath(path)}:/content`,
			token,
			{
				method: 'PUT',
				body: new Blob([bytes], { type: PPTX_MIME }),
				contentType: PPTX_MIME,
				query: {
					'@microsoft.graph.conflictBehavior':
						options.conflictBehavior ?? 'fail',
				},
			},
		);
		return toRef(item);
	} catch (error) {
		if (error instanceof ApiError && error.status === 409) {
			throw reworded(
				error,
				'A file with that name already exists. Pick another path, or set conflictBehavior to rename or replace.',
			);
		}
		throw error;
	}
}

type GraphList = { value: GraphDriveItem[]; '@odata.nextLink'?: string };

/**
 * .pptx files in a folder, read straight from the folder, with its
 * subfolders to go into; or, with search words, from OneDrive search, which
 * only covers files it has indexed.
 */
export async function listPresentations(
	token: string,
	options: {
		query?: string;
		folder?: string;
		driveId?: string;
		top?: number;
		cursor?: string;
	},
): Promise<{
	presentations: PresentationRef[];
	folders?: { name: string; path: string }[];
	nextCursor?: string;
}> {
	const query: Record<string, string> = {
		$top: String(options.top ?? 25),
		$select: ITEM_SELECT,
	};
	if (options.cursor) query.$skiptoken = options.cursor;
	const base = driveBase(options.driveId);
	const folder = options.folder?.replace(/^\/+|\/+$/g, '') ?? '';
	const endpoint = options.query
		? `${base}/root/search(q='${encodeURIComponent(options.query.replace(/'/g, "''"))}')`
		: folder
			? `${base}/root:/${encodePath(folder)}:/children`
			: `${base}/root/children`;
	const page = await makePowerPointRequest<GraphList>(endpoint, token, {
		query,
	});
	const items = page.value ?? [];
	const presentations = items
		.filter((item) => !item.folder && /\.pptx$/i.test(item.name))
		.map(toRef);
	const next = page['@odata.nextLink'];
	// Graph writes $skiptoken for a folder, and its search docs show skipToken.
	const cursor = next
		? [...new URL(next).searchParams].find(([name]) =>
				/^\$?skiptoken$/i.test(name),
			)?.[1]
		: undefined;
	return {
		presentations,
		...(options.query
			? {}
			: {
					folders: items
						.filter((item) => item.folder)
						.map((item) => ({
							name: item.name,
							path: folder ? `${folder}/${item.name}` : item.name,
						})),
				}),
		...(cursor ? { nextCursor: cursor } : {}),
	};
}

export async function downloadPresentation(
	token: string,
	ref: PresentationRef,
	format?: 'pdf',
): Promise<{ bytes: Uint8Array; contentType: string | null }> {
	if (ref.size !== undefined && ref.size > MAX_DOWNLOAD_BYTES) {
		throw new PowerPointAPIError(
			`The presentation is ${ref.size} bytes; download and PDF export take presentations up to ${MAX_DOWNLOAD_BYTES} bytes.`,
			'too_large',
		);
	}
	const got = await downloadCapped(
		`${itemUrl(ref)}/content`,
		token,
		MAX_DOWNLOAD_BYTES,
		format ? { format } : undefined,
	);
	await confirmVersion(token, ref);
	return got;
}

/** The signed-in user's name, for comments. */
export async function displayName(token: string): Promise<string | null> {
	try {
		const me = await makePowerPointRequest<{ displayName?: string }>(
			'me',
			token,
			{
				query: { $select: 'displayName' },
			},
		);
		return me.displayName ?? null;
	} catch {
		return null;
	}
}

/** Replaces an existing item's content, only if it is still at `eTag`. */
export async function replaceItem(
	token: string,
	target: { id: string; driveId?: string; eTag: string },
	bytes: Uint8Array,
): Promise<PresentationRef> {
	try {
		const item = await makePowerPointRequest<GraphDriveItem>(
			`${itemUrl(target)}/content`,
			token,
			{
				method: 'PUT',
				body: new Blob([bytes], { type: PPTX_MIME }),
				contentType: PPTX_MIME,
				headers: { 'If-Match': target.eTag },
			},
		);
		return toRef(item);
	} catch (error) {
		if (error instanceof ApiError && error.status === 412) {
			throw reworded(
				error,
				'The file at that path changed while this ran, so nothing was saved.',
			);
		}
		throw error;
	}
}
