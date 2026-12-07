// Generated from the Google REST reference.
export type In_datastudio_MemberSet = { members: Array<string> };
export type In_datastudio_Permissions = {
	permissions: { [key: string]: In_datastudio_MemberSet };
	etag?: string;
};

export type LookerStudioEndpointInputs = {
	'assets.delete': { assetName: string };
	'assets.previewPurge': { body: { filter: string } };
	'assets.purge': { body: { filter: string; force: boolean } };
	'assets.search': {
		assetTypes: Array<'REPORT' | 'DATA_SOURCE'>;
		title?: string;
		includeTrashed?: boolean;
		owner?: string;
		orderBy?: string;
		pageSize?: number;
		pageToken?: string;
	};
	'assets.undelete': { assetName: string };
	'permissions.addMembers': {
		assetName: string;
		body: {
			role: 'VIEWER' | 'EDITOR' | 'LINK_VIEWER' | 'LINK_EDITOR';
			members: Array<string>;
		};
	};
	'permissions.get': { assetName: string };
	'permissions.patch': {
		assetName: string;
		body: { permissions: In_datastudio_Permissions };
	};
	'permissions.revokeMembers': {
		assetName: string;
		body: { members: Array<string> };
	};
};

export type Out_datastudio_Asset = {
	name?: string | null;
	title?: string | null;
	description?: string | null;
	owner?: string | null;
	creator?: string | null;
	updateTime?: string | null;
	updateByMeTime?: string | null;
	createTime?: string | null;
	lastViewByMeTime?: string | null;
	lastAccessTime?: string | null;
	folder?: string | null;
	workspace?: string | null;
	assetType?: string | null;
	trashed?: boolean | null;
	[key: string]: unknown;
};
export type Out_datastudio_AssetSearch = {
	assets?: Array<Out_datastudio_Asset | null> | null;
	nextPageToken?: string | null;
	previousPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_datastudio_MemberSet = {
	members?: Array<string | null> | null;
	[key: string]: unknown;
};
export type Out_datastudio_Permissions = {
	permissions?: { [key: string]: Out_datastudio_MemberSet | null } | null;
	[key: string]: unknown;
};
export type Out_datastudio_PurgeOperation = {
	name?: string | null;
	done?: boolean | null;
	metadata?: { [key: string]: unknown } | null;
	error?: { [key: string]: unknown } | null;
	response?: Out_datastudio_PurgeResult | null;
	[key: string]: unknown;
};
export type Out_datastudio_PurgeResult = {
	purgeCount?: number | null;
	purgeSample?: Array<string | null> | null;
	'@type'?: string | null;
	[key: string]: unknown;
};

export type LookerStudioEndpointOutputs = {
	'assets.delete': Out_datastudio_Asset | null;
	'assets.previewPurge': Out_datastudio_PurgeOperation | null;
	'assets.purge': Out_datastudio_PurgeOperation | null;
	'assets.search': Out_datastudio_AssetSearch | null;
	'assets.undelete': Out_datastudio_Asset | null;
	'permissions.addMembers': Out_datastudio_Permissions | null;
	'permissions.get': Out_datastudio_Permissions | null;
	'permissions.patch': Out_datastudio_Permissions | null;
	'permissions.revokeMembers': Out_datastudio_Permissions | null;
};

export type OperationId = keyof LookerStudioEndpointInputs;
export {
	inputSchemas as LookerStudioEndpointInputSchemas,
	outputSchemas as LookerStudioEndpointOutputSchemas,
} from './schemas';
