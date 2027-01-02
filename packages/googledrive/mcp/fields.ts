import type { File, Permission, User } from '../types';

/** A file as Google's Drive MCP server describes it. */
export type ToolFile = {
	id?: string;
	title?: string;
	mimeType?: string;
	description?: string;
	starred?: boolean;
	trashed?: boolean;
	parentId?: string;
	createdTime?: string;
	modifiedTime?: string;
	viewedByMeTime?: string;
	sharedWithMeTime?: string;
	viewUrl?: string;
	fileSize?: string;
	fileExtension?: string;
	sharedDriveId?: string;
	owner?: string;
	ownerName?: string;
	lastModifyingUserEmail?: string;
	lastModifyingUserName?: string;
	writersCanShare?: boolean;
	appProperties?: { isPublic?: boolean; name?: string; value?: string }[];
};
export type ToolPermission = Omit<Permission, 'view'> & {
	view?: string;
	chatSpaceId?: string;
};

/** The Drive API also returns these, though the plugin's File type has no place for them. */
type DriveFile = File & {
	kind?: string;
	driveId?: string;
	sharedWithMeTime?: string;
	lastModifyingUser?: User;
};

const properties = (f: ToolFile, isPublic: boolean) => {
	const list = f.appProperties?.filter((p) => Boolean(p.isPublic) === isPublic);
	return list?.length
		? Object.fromEntries(list.map((p) => [p.name, p.value ?? '']))
		: undefined;
};
const person = (emailAddress?: string, displayName?: string) =>
	emailAddress || displayName
		? {
				...(displayName ? { displayName } : {}),
				...(emailAddress ? { emailAddress } : {}),
			}
		: undefined;

/** The Drive API's fields that Google's tools give, and where each comes from. */
const SOURCES: {
	[K in keyof DriveFile]?: (f: ToolFile) => DriveFile[K] | undefined;
} = {
	kind: () => 'drive#file',
	id: (f) => f.id,
	name: (f) => f.title,
	mimeType: (f) => f.mimeType,
	description: (f) => f.description,
	starred: (f) => f.starred ?? false,
	trashed: (f) => f.trashed ?? false,
	parents: (f) => (f.parentId ? [f.parentId] : undefined),
	createdTime: (f) => f.createdTime,
	modifiedTime: (f) => f.modifiedTime,
	viewedByMeTime: (f) => f.viewedByMeTime,
	sharedWithMeTime: (f) => f.sharedWithMeTime,
	webViewLink: (f) => f.viewUrl,
	size: (f) => f.fileSize,
	fileExtension: (f) => f.fileExtension,
	driveId: (f) => f.sharedDriveId,
	writersCanShare: (f) => f.writersCanShare,
	properties: (f) => properties(f, true),
	appProperties: (f) => properties(f, false),
	owners: (f) => {
		const owner = person(f.owner, f.ownerName);
		return owner && [owner];
	},
	lastModifyingUser: (f) =>
		person(f.lastModifyingUserEmail, f.lastModifyingUserName),
};

/** What the Drive API returns when nobody asks for fields. */
const DEFAULT_FIELDS = ['kind', 'id', 'name', 'mimeType'];
/** Asked of Google with a call of its own. */
const PERMISSIONS = 'permissions';
const PEOPLE = new Set(['emailAddress', 'displayName']);
const PERMISSION = new Set([
	...PEOPLE,
	'id',
	'type',
	'role',
	'expirationTime',
	'pendingOwner',
]);

/** `a,b(c,d/e),f/g` as [name, what is inside]. Null when its brackets don't match. */
function splitMask(mask: string): [string, string][] | null {
	const out: [string, string][] = [];
	let depth = 0;
	let from = 0;
	const add = (to: number) => {
		const part = mask.slice(from, to).trim();
		if (!part) return;
		const match = /^([^/(]+)(?:\/(.*)|\((.*)\))?$/s.exec(part);
		if (match)
			out.push([(match[1] as string).trim(), match[2] ?? match[3] ?? '']);
		else depth = Number.NaN;
	};
	for (let i = 0; i < mask.length; i++) {
		if (mask[i] === '(') depth++;
		else if (mask[i] === ')') depth--;
		else if (mask[i] === ',' && depth === 0) {
			add(i);
			from = i + 1;
		}
	}
	add(mask.length);
	return depth === 0 ? out : null;
}

export type Wanted = { fields: string[]; permissions: boolean; rich: boolean };

/** What a response mask asks of one file, or the first thing in it Google's tools don't give. */
export function wantedOf(mask: string | undefined): Wanted | string {
	const parts = mask === undefined ? [] : splitMask(mask);
	if (!parts) return `fields has a bracket too many or too few`;
	const names = mask === undefined ? DEFAULT_FIELDS : parts.map(([n]) => n);
	for (const [name, inside] of parts) {
		if (name !== PERMISSIONS && !Object.hasOwn(SOURCES, name)) return name;
		if (!inside) continue;
		const known =
			name === PERMISSIONS
				? PERMISSION
				: name === 'owners' || name === 'lastModifyingUser'
					? PEOPLE
					: undefined;
		const wrong = splitMask(inside)?.find(([n]) => !known?.has(n));
		if (wrong) return `${name}(${wrong[0]})`;
	}
	return {
		fields: names.filter((n) => n !== PERMISSIONS),
		permissions: names.includes(PERMISSIONS),
		rich: names.includes('owners') || names.includes('lastModifyingUser'),
	};
}

/** The same for a list, whose mask names the fields inside `files(…)`. */
export function wantedOfList(mask: string | undefined): Wanted | string {
	if (mask === undefined) return wantedOf(undefined);
	const parts = splitMask(mask);
	if (!parts) return `fields has a bracket too many or too few`;
	const files = parts.filter(([name]) => name === 'files');
	const other = parts.find(
		([name]) => name !== 'files' && name !== 'nextPageToken',
	);
	if (other) return other[0];
	if (files.length === 0) return wantedOf('');
	if (files.some(([, inside]) => !inside)) return 'files without a list';
	const wanted = wantedOf(files.map(([, inside]) => inside).join(','));
	return typeof wanted !== 'string' && wanted.permissions
		? PERMISSIONS
		: wanted;
}

export function toFile(f: ToolFile, fields = DEFAULT_FIELDS): File {
	return Object.fromEntries(
		fields.flatMap((name) => {
			const value = SOURCES[name as keyof DriveFile]?.(f);
			return value === undefined ? [] : [[name, value]];
		}),
	);
}
