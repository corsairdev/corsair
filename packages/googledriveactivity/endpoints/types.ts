// Generated from Google Discovery documents.
export type In_driveactivity_ConsolidationStrategy = {
	none?: In_driveactivity_NoConsolidation;
	legacy?: In_driveactivity_Legacy;
};
export type In_driveactivity_Legacy = {};
export type In_driveactivity_NoConsolidation = {};

export type GoogleDriveActivityEndpointInputs = {
	'activity.query': {
		body?: {
			pageSize?: number;
			consolidationStrategy?: In_driveactivity_ConsolidationStrategy;
			ancestorName?: string;
			filter?: string;
			itemName?: string;
			pageToken?: string;
		};
	};
};

export type Out_driveactivity_Action = {
	detail?: Out_driveactivity_ActionDetail | null;
	timeRange?: Out_driveactivity_TimeRange | null;
	target?: Out_driveactivity_Target | null;
	timestamp?: string | null;
	actor?: Out_driveactivity_Actor | null;
	[key: string]: unknown;
};
export type Out_driveactivity_ActionDetail = {
	create?: Out_driveactivity_Create | null;
	reference?: Out_driveactivity_ApplicationReference | null;
	delete?: Out_driveactivity_Delete | null;
	move?: Out_driveactivity_Move | null;
	comment?: Out_driveactivity_Comment | null;
	rename?: Out_driveactivity_Rename | null;
	restore?: Out_driveactivity_Restore | null;
	dlpChange?: Out_driveactivity_DataLeakPreventionChange | null;
	permissionChange?: Out_driveactivity_PermissionChange | null;
	appliedLabelChange?: Out_driveactivity_AppliedLabelChange | null;
	settingsChange?: Out_driveactivity_SettingsChange | null;
	edit?: Out_driveactivity_Edit | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Actor = {
	user?: Out_driveactivity_User | null;
	anonymous?: Out_driveactivity_AnonymousUser | null;
	impersonation?: Out_driveactivity_Impersonation | null;
	administrator?: Out_driveactivity_Administrator | null;
	system?: Out_driveactivity_SystemEvent | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Administrator = { [key: string]: unknown };
export type Out_driveactivity_AnonymousUser = { [key: string]: unknown };
export type Out_driveactivity_Anyone = { [key: string]: unknown };
export type Out_driveactivity_ApplicationReference = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_AppliedLabelChange = {
	changes?: Array<Out_driveactivity_AppliedLabelChangeDetail | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_AppliedLabelChangeDetail = {
	label?: string | null;
	types?: Array<string | null> | null;
	title?: string | null;
	fieldChanges?: Array<Out_driveactivity_FieldValueChange | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Assignment = {
	subtype?: string | null;
	assignedUser?: Out_driveactivity_User | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Comment = {
	post?: Out_driveactivity_Post | null;
	suggestion?: Out_driveactivity_Suggestion | null;
	mentionedUsers?: Array<Out_driveactivity_User | null> | null;
	assignment?: Out_driveactivity_Assignment | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Copy = {
	originalObject?: Out_driveactivity_TargetReference | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Create = {
	upload?: Out_driveactivity_Upload | null;
	new?: Out_driveactivity_New | null;
	copy?: Out_driveactivity_Copy | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DataLeakPreventionChange = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Date = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Delete = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DeletedUser = { [key: string]: unknown };
export type Out_driveactivity_Domain = {
	name?: string | null;
	legacyId?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Drive = {
	name?: string | null;
	root?: Out_driveactivity_DriveItem | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DriveActivity = {
	actions?: Array<Out_driveactivity_Action | null> | null;
	primaryActionDetail?: Out_driveactivity_ActionDetail | null;
	timeRange?: Out_driveactivity_TimeRange | null;
	targets?: Array<Out_driveactivity_Target | null> | null;
	actors?: Array<Out_driveactivity_Actor | null> | null;
	timestamp?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DriveFile = { [key: string]: unknown };
export type Out_driveactivity_DriveFolder = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DriveItem = {
	file?: Out_driveactivity_File | null;
	owner?: Out_driveactivity_Owner | null;
	driveFile?: Out_driveactivity_DriveFile | null;
	folder?: Out_driveactivity_Folder | null;
	title?: string | null;
	mimeType?: string | null;
	name?: string | null;
	driveFolder?: Out_driveactivity_DriveFolder | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DriveItemReference = {
	name?: string | null;
	folder?: Out_driveactivity_Folder | null;
	driveFolder?: Out_driveactivity_DriveFolder | null;
	driveFile?: Out_driveactivity_DriveFile | null;
	title?: string | null;
	file?: Out_driveactivity_File | null;
	[key: string]: unknown;
};
export type Out_driveactivity_DriveReference = {
	name?: string | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Edit = { [key: string]: unknown };
export type Out_driveactivity_FieldValue = {
	integer?: Out_driveactivity_Integer | null;
	date?: Out_driveactivity_Date | null;
	selection?: Out_driveactivity_Selection | null;
	text?: Out_driveactivity_Text | null;
	userList?: Out_driveactivity_UserList | null;
	textList?: Out_driveactivity_TextList | null;
	user?: Out_driveactivity_SingleUser | null;
	selectionList?: Out_driveactivity_SelectionList | null;
	[key: string]: unknown;
};
export type Out_driveactivity_FieldValueChange = {
	oldValue?: Out_driveactivity_FieldValue | null;
	fieldId?: string | null;
	newValue?: Out_driveactivity_FieldValue | null;
	displayName?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_File = { [key: string]: unknown };
export type Out_driveactivity_FileComment = {
	parent?: Out_driveactivity_DriveItem | null;
	legacyDiscussionId?: string | null;
	legacyCommentId?: string | null;
	linkToDiscussion?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Folder = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Group = {
	email?: string | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Impersonation = {
	impersonatedUser?: Out_driveactivity_User | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Integer = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_KnownUser = {
	isCurrentUser?: boolean | null;
	personName?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Move = {
	addedParents?: Array<Out_driveactivity_TargetReference | null> | null;
	removedParents?: Array<Out_driveactivity_TargetReference | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_New = { [key: string]: unknown };
export type Out_driveactivity_Owner = {
	drive?: Out_driveactivity_DriveReference | null;
	domain?: Out_driveactivity_Domain | null;
	teamDrive?: Out_driveactivity_TeamDriveReference | null;
	user?: Out_driveactivity_User | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Permission = {
	role?: string | null;
	user?: Out_driveactivity_User | null;
	allowDiscovery?: boolean | null;
	domain?: Out_driveactivity_Domain | null;
	group?: Out_driveactivity_Group | null;
	anyone?: Out_driveactivity_Anyone | null;
	[key: string]: unknown;
};
export type Out_driveactivity_PermissionChange = {
	removedPermissions?: Array<Out_driveactivity_Permission | null> | null;
	addedPermissions?: Array<Out_driveactivity_Permission | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Post = {
	subtype?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_QueryDriveActivityResponse = {
	nextPageToken?: string | null;
	activities?: Array<Out_driveactivity_DriveActivity | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Rename = {
	newTitle?: string | null;
	oldTitle?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Restore = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_RestrictionChange = {
	feature?: string | null;
	newRestriction?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Selection = {
	value?: string | null;
	displayName?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_SelectionList = {
	values?: Array<Out_driveactivity_Selection | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_SettingsChange = {
	restrictionChanges?: Array<Out_driveactivity_RestrictionChange | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_SingleUser = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Suggestion = {
	subtype?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_SystemEvent = {
	type?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Target = {
	driveItem?: Out_driveactivity_DriveItem | null;
	drive?: Out_driveactivity_Drive | null;
	teamDrive?: Out_driveactivity_TeamDrive | null;
	fileComment?: Out_driveactivity_FileComment | null;
	[key: string]: unknown;
};
export type Out_driveactivity_TargetReference = {
	driveItem?: Out_driveactivity_DriveItemReference | null;
	drive?: Out_driveactivity_DriveReference | null;
	teamDrive?: Out_driveactivity_TeamDriveReference | null;
	[key: string]: unknown;
};
export type Out_driveactivity_TeamDrive = {
	title?: string | null;
	name?: string | null;
	root?: Out_driveactivity_DriveItem | null;
	[key: string]: unknown;
};
export type Out_driveactivity_TeamDriveReference = {
	name?: string | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_Text = {
	value?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_TextList = {
	values?: Array<Out_driveactivity_Text | null> | null;
	[key: string]: unknown;
};
export type Out_driveactivity_TimeRange = {
	endTime?: string | null;
	startTime?: string | null;
	[key: string]: unknown;
};
export type Out_driveactivity_UnknownUser = { [key: string]: unknown };
export type Out_driveactivity_Upload = { [key: string]: unknown };
export type Out_driveactivity_User = {
	knownUser?: Out_driveactivity_KnownUser | null;
	deletedUser?: Out_driveactivity_DeletedUser | null;
	unknownUser?: Out_driveactivity_UnknownUser | null;
	[key: string]: unknown;
};
export type Out_driveactivity_UserList = {
	values?: Array<Out_driveactivity_SingleUser | null> | null;
	[key: string]: unknown;
};

export type GoogleDriveActivityEndpointOutputs = {
	'activity.query': Out_driveactivity_QueryDriveActivityResponse | null;
};

export type OperationId = keyof GoogleDriveActivityEndpointInputs;
export {
	inputSchemas as GoogleDriveActivityEndpointInputSchemas,
	outputSchemas as GoogleDriveActivityEndpointOutputSchemas,
} from './schemas';
