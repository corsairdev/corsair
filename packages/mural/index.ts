import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import {
	Contents,
	Murals,
	Rooms,
	Search,
	Templates,
	Users,
	Workspaces,
} from './endpoints';
import { muralEndpointFunctions } from './endpoints/registry';
import type {
	MuralEndpointInputs,
	MuralEndpointOutputs,
	MuralOperationId,
} from './endpoints/types';
import {
	MuralEndpointInputSchemas,
	MuralEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MuralSchema } from './schema';

export type MuralScope =
	| 'rooms:read'
	| 'rooms:write'
	| 'users:read'
	| 'workspaces:read'
	| 'workspaces:write'
	| 'murals:read'
	| 'murals:write'
	| 'identity:read'
	| 'templates:read'
	| 'templates:write';

const MURAL_DEFAULT_SCOPES: readonly MuralScope[] = [
	'rooms:read',
	'rooms:write',
	'users:read',
	'workspaces:read',
	'workspaces:write',
	'murals:read',
	'murals:write',
	'identity:read',
	'templates:read',
	'templates:write',
];

const defaultAuthType: AuthTypes = 'oauth_2';

const muralEndpointsNested = {
	murals: Murals,
	contents: Contents,
	users: Users,
	rooms: Rooms,
	templates: Templates,
	workspaces: Workspaces,
	search: Search,
} as const;

export type MuralEndpoint<K extends MuralOperationId> = CorsairEndpoint<
	MuralContext,
	MuralEndpointInputs[K],
	MuralEndpointOutputs[K]
>;
export type MuralEndpoints = typeof muralEndpointsNested;
export type MuralBoundEndpoints = BindEndpoints<typeof muralEndpointsNested>;

export type MuralPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	key?: string;
	scopes?: MuralScope[];
	hooks?: InternalMuralPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof muralEndpointsNested>;
};

export type MuralContext = CorsairPluginContext<
	typeof MuralSchema,
	MuralPluginOptions
>;
export type MuralKeyBuilderContext = KeyBuilderContext<MuralPluginOptions>;

export const muralAuthConfig = {
	oauth_2: { account: ['tenant_external_id'] as const },
} as const satisfies PluginAuthConfig;

export const muralEndpointSchemas = {
	'murals.createMural': {
		input: MuralEndpointInputSchemas.createMural,
		output: MuralEndpointOutputSchemas.createMural,
	},
	'murals.getMuralById': {
		input: MuralEndpointInputSchemas.getMuralById,
		output: MuralEndpointOutputSchemas.getMuralById,
	},
	'murals.deleteMuralById': {
		input: MuralEndpointInputSchemas.deleteMuralById,
		output: MuralEndpointOutputSchemas.deleteMuralById,
	},
	'murals.updateMuralById': {
		input: MuralEndpointInputSchemas.updateMuralById,
		output: MuralEndpointOutputSchemas.updateMuralById,
	},
	'murals.muralAccessInfo': {
		input: MuralEndpointInputSchemas.muralAccessInfo,
		output: MuralEndpointOutputSchemas.muralAccessInfo,
	},
	'murals.duplicateMural': {
		input: MuralEndpointInputSchemas.duplicateMural,
		output: MuralEndpointOutputSchemas.duplicateMural,
	},
	'murals.exportMural': {
		input: MuralEndpointInputSchemas.exportMural,
		output: MuralEndpointOutputSchemas.exportMural,
	},
	'murals.exportURLMural': {
		input: MuralEndpointInputSchemas.exportURLMural,
		output: MuralEndpointOutputSchemas.exportURLMural,
	},
	'murals.getWorkspaceMurals': {
		input: MuralEndpointInputSchemas.getWorkspaceMurals,
		output: MuralEndpointOutputSchemas.getWorkspaceMurals,
	},
	'murals.sendRequestAccessToMural': {
		input: MuralEndpointInputSchemas.sendRequestAccessToMural,
		output: MuralEndpointOutputSchemas.sendRequestAccessToMural,
	},
	'murals.getWorkspaceRecentMurals': {
		input: MuralEndpointInputSchemas.getWorkspaceRecentMurals,
		output: MuralEndpointOutputSchemas.getWorkspaceRecentMurals,
	},
	'murals.getRoomMurals': {
		input: MuralEndpointInputSchemas.getRoomMurals,
		output: MuralEndpointOutputSchemas.getRoomMurals,
	},
	'murals.updateMuralVisitorSettings': {
		input: MuralEndpointInputSchemas.updateMuralVisitorSettings,
		output: MuralEndpointOutputSchemas.updateMuralVisitorSettings,
	},
	'murals.resetVisitorLink': {
		input: MuralEndpointInputSchemas.resetVisitorLink,
		output: MuralEndpointOutputSchemas.resetVisitorLink,
	},
	'contents.createAsset': {
		input: MuralEndpointInputSchemas.createAsset,
		output: MuralEndpointOutputSchemas.createAsset,
	},
	'contents.getMuralTags': {
		input: MuralEndpointInputSchemas.getMuralTags,
		output: MuralEndpointOutputSchemas.getMuralTags,
	},
	'contents.startPrivateMode': {
		input: MuralEndpointInputSchemas.startPrivateMode,
		output: MuralEndpointOutputSchemas.startPrivateMode,
	},
	'contents.createMuralTag': {
		input: MuralEndpointInputSchemas.createMuralTag,
		output: MuralEndpointOutputSchemas.createMuralTag,
	},
	'contents.getPrivateMode': {
		input: MuralEndpointInputSchemas.getPrivateMode,
		output: MuralEndpointOutputSchemas.getPrivateMode,
	},
	'contents.getTagById': {
		input: MuralEndpointInputSchemas.getTagById,
		output: MuralEndpointOutputSchemas.getTagById,
	},
	'contents.stopPrivateMode': {
		input: MuralEndpointInputSchemas.stopPrivateMode,
		output: MuralEndpointOutputSchemas.stopPrivateMode,
	},
	'contents.updateTagById': {
		input: MuralEndpointInputSchemas.updateTagById,
		output: MuralEndpointOutputSchemas.updateTagById,
	},
	'contents.deleteTagById': {
		input: MuralEndpointInputSchemas.deleteTagById,
		output: MuralEndpointOutputSchemas.deleteTagById,
	},
	'contents.getMuralVotingSessions': {
		input: MuralEndpointInputSchemas.getMuralVotingSessions,
		output: MuralEndpointOutputSchemas.getMuralVotingSessions,
	},
	'contents.getMuralTimer': {
		input: MuralEndpointInputSchemas.getMuralTimer,
		output: MuralEndpointOutputSchemas.getMuralTimer,
	},
	'contents.getMuralVotingSessionById': {
		input: MuralEndpointInputSchemas.getMuralVotingSessionById,
		output: MuralEndpointOutputSchemas.getMuralVotingSessionById,
	},
	'contents.startMuralTimer': {
		input: MuralEndpointInputSchemas.startMuralTimer,
		output: MuralEndpointOutputSchemas.startMuralTimer,
	},
	'contents.getMuralVotingSessionResults': {
		input: MuralEndpointInputSchemas.getMuralVotingSessionResults,
		output: MuralEndpointOutputSchemas.getMuralVotingSessionResults,
	},
	'contents.stopMuralTimer': {
		input: MuralEndpointInputSchemas.stopMuralTimer,
		output: MuralEndpointOutputSchemas.stopMuralTimer,
	},
	'contents.getMuralWidgets': {
		input: MuralEndpointInputSchemas.getMuralWidgets,
		output: MuralEndpointOutputSchemas.getMuralWidgets,
	},
	'contents.updateMuralTimer': {
		input: MuralEndpointInputSchemas.updateMuralTimer,
		output: MuralEndpointOutputSchemas.updateMuralTimer,
	},
	'contents.getMuralFileWidgets': {
		input: MuralEndpointInputSchemas.getMuralFileWidgets,
		output: MuralEndpointOutputSchemas.getMuralFileWidgets,
	},
	'contents.getMuralWidget': {
		input: MuralEndpointInputSchemas.getMuralWidget,
		output: MuralEndpointOutputSchemas.getMuralWidget,
	},
	'contents.deleteWidgetById': {
		input: MuralEndpointInputSchemas.deleteWidgetById,
		output: MuralEndpointOutputSchemas.deleteWidgetById,
	},
	'contents.createArea': {
		input: MuralEndpointInputSchemas.createArea,
		output: MuralEndpointOutputSchemas.createArea,
	},
	'contents.updateArea': {
		input: MuralEndpointInputSchemas.updateArea,
		output: MuralEndpointOutputSchemas.updateArea,
	},
	'contents.createArrow': {
		input: MuralEndpointInputSchemas.createArrow,
		output: MuralEndpointOutputSchemas.createArrow,
	},
	'contents.deleteMuralVotingSessionById': {
		input: MuralEndpointInputSchemas.deleteMuralVotingSessionById,
		output: MuralEndpointOutputSchemas.deleteMuralVotingSessionById,
	},
	'contents.updateArrow': {
		input: MuralEndpointInputSchemas.updateArrow,
		output: MuralEndpointOutputSchemas.updateArrow,
	},
	'contents.voteWidgetMuralVotingSession': {
		input: MuralEndpointInputSchemas.voteWidgetMuralVotingSession,
		output: MuralEndpointOutputSchemas.voteWidgetMuralVotingSession,
	},
	'contents.createFile': {
		input: MuralEndpointInputSchemas.createFile,
		output: MuralEndpointOutputSchemas.createFile,
	},
	'contents.updateFile': {
		input: MuralEndpointInputSchemas.updateFile,
		output: MuralEndpointOutputSchemas.updateFile,
	},
	'contents.startMuralVotingSession': {
		input: MuralEndpointInputSchemas.startMuralVotingSession,
		output: MuralEndpointOutputSchemas.startMuralVotingSession,
	},
	'contents.createImage': {
		input: MuralEndpointInputSchemas.createImage,
		output: MuralEndpointOutputSchemas.createImage,
	},
	'contents.endMuralVotingSession': {
		input: MuralEndpointInputSchemas.endMuralVotingSession,
		output: MuralEndpointOutputSchemas.endMuralVotingSession,
	},
	'contents.updateImage': {
		input: MuralEndpointInputSchemas.updateImage,
		output: MuralEndpointOutputSchemas.updateImage,
	},
	'contents.createShapeWidget': {
		input: MuralEndpointInputSchemas.createShapeWidget,
		output: MuralEndpointOutputSchemas.createShapeWidget,
	},
	'contents.updateShapeWidget': {
		input: MuralEndpointInputSchemas.updateShapeWidget,
		output: MuralEndpointOutputSchemas.updateShapeWidget,
	},
	'contents.createStickyNote': {
		input: MuralEndpointInputSchemas.createStickyNote,
		output: MuralEndpointOutputSchemas.createStickyNote,
	},
	'contents.updateStickyNote': {
		input: MuralEndpointInputSchemas.updateStickyNote,
		output: MuralEndpointOutputSchemas.updateStickyNote,
	},
	'contents.createTable': {
		input: MuralEndpointInputSchemas.createTable,
		output: MuralEndpointOutputSchemas.createTable,
	},
	'contents.createTitle': {
		input: MuralEndpointInputSchemas.createTitle,
		output: MuralEndpointOutputSchemas.createTitle,
	},
	'contents.updateTitle': {
		input: MuralEndpointInputSchemas.updateTitle,
		output: MuralEndpointOutputSchemas.updateTitle,
	},
	'contents.createTextbox': {
		input: MuralEndpointInputSchemas.createTextbox,
		output: MuralEndpointOutputSchemas.createTextbox,
	},
	'contents.updateTextbox': {
		input: MuralEndpointInputSchemas.updateTextbox,
		output: MuralEndpointOutputSchemas.updateTextbox,
	},
	'contents.createComment': {
		input: MuralEndpointInputSchemas.createComment,
		output: MuralEndpointOutputSchemas.createComment,
	},
	'contents.updateComment': {
		input: MuralEndpointInputSchemas.updateComment,
		output: MuralEndpointOutputSchemas.updateComment,
	},
	'users.getMuralUsers': {
		input: MuralEndpointInputSchemas.getMuralUsers,
		output: MuralEndpointOutputSchemas.getMuralUsers,
	},
	'users.updateMuralMemberPermissions': {
		input: MuralEndpointInputSchemas.updateMuralMemberPermissions,
		output: MuralEndpointOutputSchemas.updateMuralMemberPermissions,
	},
	'users.inviteUsersToMural': {
		input: MuralEndpointInputSchemas.inviteUsersToMural,
		output: MuralEndpointOutputSchemas.inviteUsersToMural,
	},
	'users.removeMuralUsers': {
		input: MuralEndpointInputSchemas.removeMuralUsers,
		output: MuralEndpointOutputSchemas.removeMuralUsers,
	},
	'users.getRoomMembers': {
		input: MuralEndpointInputSchemas.getRoomMembers,
		output: MuralEndpointOutputSchemas.getRoomMembers,
	},
	'users.updateRoomMemberPermissions': {
		input: MuralEndpointInputSchemas.updateRoomMemberPermissions,
		output: MuralEndpointOutputSchemas.updateRoomMemberPermissions,
	},
	'users.inviteUsersToRoom': {
		input: MuralEndpointInputSchemas.inviteUsersToRoom,
		output: MuralEndpointOutputSchemas.inviteUsersToRoom,
	},
	'users.removeRoomUsers': {
		input: MuralEndpointInputSchemas.removeRoomUsers,
		output: MuralEndpointOutputSchemas.removeRoomUsers,
	},
	'users.getCurrentMember': {
		input: MuralEndpointInputSchemas.getCurrentMember,
		output: MuralEndpointOutputSchemas.getCurrentMember,
	},
	'users.inviteUsersToWorkspace': {
		input: MuralEndpointInputSchemas.inviteUsersToWorkspace,
		output: MuralEndpointOutputSchemas.inviteUsersToWorkspace,
	},
	'rooms.createRoom': {
		input: MuralEndpointInputSchemas.createRoom,
		output: MuralEndpointOutputSchemas.createRoom,
	},
	'rooms.getRoomInfoById': {
		input: MuralEndpointInputSchemas.getRoomInfoById,
		output: MuralEndpointOutputSchemas.getRoomInfoById,
	},
	'rooms.deleteRoomById': {
		input: MuralEndpointInputSchemas.deleteRoomById,
		output: MuralEndpointOutputSchemas.deleteRoomById,
	},
	'rooms.updateRoomById': {
		input: MuralEndpointInputSchemas.updateRoomById,
		output: MuralEndpointOutputSchemas.updateRoomById,
	},
	'rooms.createRoomFolder': {
		input: MuralEndpointInputSchemas.createRoomFolder,
		output: MuralEndpointOutputSchemas.createRoomFolder,
	},
	'rooms.getRoomFolders': {
		input: MuralEndpointInputSchemas.getRoomFolders,
		output: MuralEndpointOutputSchemas.getRoomFolders,
	},
	'rooms.deleteFolderById': {
		input: MuralEndpointInputSchemas.deleteFolderById,
		output: MuralEndpointOutputSchemas.deleteFolderById,
	},
	'rooms.getWorkspaceRooms': {
		input: MuralEndpointInputSchemas.getWorkspaceRooms,
		output: MuralEndpointOutputSchemas.getWorkspaceRooms,
	},
	'rooms.getWorkspaceOpenRooms': {
		input: MuralEndpointInputSchemas.getWorkspaceOpenRooms,
		output: MuralEndpointOutputSchemas.getWorkspaceOpenRooms,
	},
	'templates.getDefaultTemplates': {
		input: MuralEndpointInputSchemas.getDefaultTemplates,
		output: MuralEndpointOutputSchemas.getDefaultTemplates,
	},
	'templates.createCustomTemplate': {
		input: MuralEndpointInputSchemas.createCustomTemplate,
		output: MuralEndpointOutputSchemas.createCustomTemplate,
	},
	'templates.deleteTemplateById': {
		input: MuralEndpointInputSchemas.deleteTemplateById,
		output: MuralEndpointOutputSchemas.deleteTemplateById,
	},
	'templates.createMuralFromTemplate': {
		input: MuralEndpointInputSchemas.createMuralFromTemplate,
		output: MuralEndpointOutputSchemas.createMuralFromTemplate,
	},
	'templates.getTemplatesByWorkspace': {
		input: MuralEndpointInputSchemas.getTemplatesByWorkspace,
		output: MuralEndpointOutputSchemas.getTemplatesByWorkspace,
	},
	'templates.getRecentTemplates': {
		input: MuralEndpointInputSchemas.getRecentTemplates,
		output: MuralEndpointOutputSchemas.getRecentTemplates,
	},
	'workspaces.getWorkspaces': {
		input: MuralEndpointInputSchemas.getWorkspaces,
		output: MuralEndpointOutputSchemas.getWorkspaces,
	},
	'workspaces.getWorkspace': {
		input: MuralEndpointInputSchemas.getWorkspace,
		output: MuralEndpointOutputSchemas.getWorkspace,
	},
	'search.searchMurals': {
		input: MuralEndpointInputSchemas.searchMurals,
		output: MuralEndpointOutputSchemas.searchMurals,
	},
	'search.searchRooms': {
		input: MuralEndpointInputSchemas.searchRooms,
		output: MuralEndpointOutputSchemas.searchRooms,
	},
	'search.searchTemplates': {
		input: MuralEndpointInputSchemas.searchTemplates,
		output: MuralEndpointOutputSchemas.searchTemplates,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof muralEndpointsNested>;

export const muralEndpointMeta = {
	'murals.createMural': { riskLevel: 'write', description: 'Create a mural' },
	'murals.getMuralById': { riskLevel: 'read', description: 'Get single mural' },
	'murals.deleteMuralById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete single mural',
	},
	'murals.updateMuralById': {
		riskLevel: 'write',
		description: 'Update a mural',
	},
	'murals.muralAccessInfo': {
		riskLevel: 'read',
		description: "Get mural's access information",
	},
	'murals.duplicateMural': {
		riskLevel: 'write',
		description: 'Duplicate a mural',
	},
	'murals.exportMural': {
		riskLevel: 'read',
		description: 'Export mural to file',
	},
	'murals.exportURLMural': { riskLevel: 'read', description: 'Get export URL' },
	'murals.getWorkspaceMurals': {
		riskLevel: 'read',
		description: 'Get murals for a workspace',
	},
	'murals.sendRequestAccessToMural': {
		riskLevel: 'destructive',
		description: 'Request access to a mural',
	},
	'murals.getWorkspaceRecentMurals': {
		riskLevel: 'read',
		description: 'Get recently opened murals for a workspace',
	},
	'murals.getRoomMurals': {
		riskLevel: 'read',
		description: 'Get murals for a room',
	},
	'murals.updateMuralVisitorSettings': {
		riskLevel: 'write',
		description: 'Update mural visitor settings',
	},
	'murals.resetVisitorLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reset the mural visitor link',
	},
	'contents.createAsset': {
		riskLevel: 'write',
		description: 'Create an asset URL',
	},
	'contents.getMuralTags': {
		riskLevel: 'read',
		description: 'Get tags in a mural',
	},
	'contents.startPrivateMode': {
		riskLevel: 'write',
		description: 'Start a private mode session for a mural.',
	},
	'contents.createMuralTag': {
		riskLevel: 'write',
		description: 'Create a tag in a mural',
	},
	'contents.getPrivateMode': {
		riskLevel: 'read',
		description: 'Get a private mode session for a mural.',
	},
	'contents.getTagById': { riskLevel: 'read', description: 'Get a single tag' },
	'contents.stopPrivateMode': {
		riskLevel: 'write',
		description: 'Stops a private mode session for a mural.',
	},
	'contents.updateTagById': {
		riskLevel: 'write',
		description: 'Update a tag on a mural',
	},
	'contents.deleteTagById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a tag from a mural',
	},
	'contents.getMuralVotingSessions': {
		riskLevel: 'read',
		description: 'Get voting sessions in a mural',
	},
	'contents.getMuralTimer': {
		riskLevel: 'read',
		description: 'Get the timer for a mural.',
	},
	'contents.getMuralVotingSessionById': {
		riskLevel: 'read',
		description: 'Get a voting session in a mural',
	},
	'contents.startMuralTimer': {
		riskLevel: 'write',
		description: 'Start the timer for a mural.',
	},
	'contents.getMuralVotingSessionResults': {
		riskLevel: 'read',
		description: 'Get voting session results in a mural',
	},
	'contents.stopMuralTimer': {
		riskLevel: 'write',
		description: 'Stop the timer for a mural.',
	},
	'contents.getMuralWidgets': {
		riskLevel: 'read',
		description: 'Get widgets for a mural',
	},
	'contents.updateMuralTimer': {
		riskLevel: 'write',
		description: 'Pauses/resumes the mural timer.',
	},
	'contents.getMuralFileWidgets': {
		riskLevel: 'read',
		description: 'Get files for a mural',
	},
	'contents.getMuralWidget': {
		riskLevel: 'read',
		description: 'Get single widget',
	},
	'contents.deleteWidgetById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a widget',
	},
	'contents.createArea': {
		riskLevel: 'write',
		description: 'Create an area on a mural',
	},
	'contents.updateArea': {
		riskLevel: 'write',
		description: 'Update an area on a mural',
	},
	'contents.createArrow': {
		riskLevel: 'write',
		description: 'Create an arrow on a mural',
	},
	'contents.deleteMuralVotingSessionById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a voting session in a mural',
	},
	'contents.updateArrow': {
		riskLevel: 'write',
		description: 'Update an arrow on a mural',
	},
	'contents.voteWidgetMuralVotingSession': {
		riskLevel: 'write',
		description: 'Vote for a widget in the active voting session of a mural.',
	},
	'contents.createFile': {
		riskLevel: 'write',
		description: 'Create a file on a mural',
	},
	'contents.updateFile': {
		riskLevel: 'write',
		description: 'Update a file on a mural',
	},
	'contents.startMuralVotingSession': {
		riskLevel: 'write',
		description: 'Start a voting session for a mural.',
	},
	'contents.createImage': {
		riskLevel: 'write',
		description: 'Create an image in a mural',
	},
	'contents.endMuralVotingSession': {
		riskLevel: 'write',
		description: 'End a voting session for a mural.',
	},
	'contents.updateImage': {
		riskLevel: 'write',
		description: 'Update an image in a mural',
	},
	'contents.createShapeWidget': {
		riskLevel: 'write',
		description: 'Create shapes on a mural',
	},
	'contents.updateShapeWidget': {
		riskLevel: 'write',
		description: 'Update a shape widget on a mural',
	},
	'contents.createStickyNote': {
		riskLevel: 'write',
		description: 'Create sticky notes on a mural',
	},
	'contents.updateStickyNote': {
		riskLevel: 'write',
		description: 'Update a sticky note on a mural',
	},
	'contents.createTable': {
		riskLevel: 'write',
		description: 'Create a table on a mural',
	},
	'contents.createTitle': {
		riskLevel: 'write',
		description: 'Create titles on a mural',
	},
	'contents.updateTitle': {
		riskLevel: 'write',
		description: 'Update a title on a mural',
	},
	'contents.createTextbox': {
		riskLevel: 'write',
		description: 'Create text boxes on a mural',
	},
	'contents.updateTextbox': {
		riskLevel: 'write',
		description: 'Update a textbox on a mural',
	},
	'contents.createComment': {
		riskLevel: 'write',
		description: 'Create a comment on a mural',
	},
	'contents.updateComment': {
		riskLevel: 'write',
		description: 'Update a comment on a mural',
	},
	'users.getMuralUsers': {
		riskLevel: 'read',
		description: 'Get users of a mural',
	},
	'users.updateMuralMemberPermissions': {
		riskLevel: 'write',
		description: 'Update mural member permissions',
	},
	'users.inviteUsersToMural': {
		riskLevel: 'destructive',
		description: 'Invite users to a mural',
	},
	'users.removeMuralUsers': {
		riskLevel: 'write',
		description: 'Remove users from a mural',
	},
	'users.getRoomMembers': {
		riskLevel: 'read',
		description: 'Get users for a room',
	},
	'users.updateRoomMemberPermissions': {
		riskLevel: 'write',
		description: "Update room's members' permissions.",
	},
	'users.inviteUsersToRoom': {
		riskLevel: 'destructive',
		description: 'Invite users to a room',
	},
	'users.removeRoomUsers': {
		riskLevel: 'write',
		description: 'Remove users from a room',
	},
	'users.getCurrentMember': {
		riskLevel: 'read',
		description: 'Get current user',
	},
	'users.inviteUsersToWorkspace': {
		riskLevel: 'destructive',
		description: 'Invite users to a workspace',
	},
	'rooms.createRoom': { riskLevel: 'write', description: 'Create a room' },
	'rooms.getRoomInfoById': {
		riskLevel: 'read',
		description: 'Get single room',
	},
	'rooms.deleteRoomById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete single room',
	},
	'rooms.updateRoomById': {
		riskLevel: 'write',
		description: 'Update single room',
	},
	'rooms.createRoomFolder': {
		riskLevel: 'write',
		description: 'Create a folder in a room',
	},
	'rooms.getRoomFolders': {
		riskLevel: 'read',
		description: 'Get folders for a room',
	},
	'rooms.deleteFolderById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a folder from a room',
	},
	'rooms.getWorkspaceRooms': {
		riskLevel: 'read',
		description: 'Get rooms for a workspace',
	},
	'rooms.getWorkspaceOpenRooms': {
		riskLevel: 'read',
		description: 'Get open rooms for a workspace',
	},
	'templates.getDefaultTemplates': {
		riskLevel: 'read',
		description: 'Get default templates',
	},
	'templates.createCustomTemplate': {
		riskLevel: 'write',
		description: 'Create a custom template from a mural',
	},
	'templates.deleteTemplateById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete single template',
	},
	'templates.createMuralFromTemplate': {
		riskLevel: 'write',
		description: 'Create a mural from a template',
	},
	'templates.getTemplatesByWorkspace': {
		riskLevel: 'read',
		description: 'Get default and custom templates for a workspace',
	},
	'templates.getRecentTemplates': {
		riskLevel: 'read',
		description: 'Get the recent templates for a workspace',
	},
	'workspaces.getWorkspaces': {
		riskLevel: 'read',
		description: 'Get workspaces',
	},
	'workspaces.getWorkspace': {
		riskLevel: 'read',
		description: 'Get single workspace',
	},
	'search.searchMurals': { riskLevel: 'read', description: 'Search murals' },
	'search.searchRooms': { riskLevel: 'read', description: 'Search rooms' },
	'search.searchTemplates': {
		riskLevel: 'read',
		description: 'Search templates',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof muralEndpointsNested>;

export type BaseMuralPlugin<T extends MuralPluginOptions> = CorsairPlugin<
	'mural',
	typeof MuralSchema,
	typeof muralEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;
export type InternalMuralPlugin = BaseMuralPlugin<MuralPluginOptions>;
export type ExternalMuralPlugin<T extends MuralPluginOptions> =
	BaseMuralPlugin<T>;

export const MURAL_PUBLIC_OPERATIONS = ['murals.muralAccessInfo'] as const;
const publicOperations = new Set<string>(MURAL_PUBLIC_OPERATIONS);

export function mural<const T extends MuralPluginOptions>(
	incomingOptions: MuralPluginOptions & T = {} as MuralPluginOptions & T,
): ExternalMuralPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtinDefault, ...builtinHandlers } = errorHandlers;
	const { DEFAULT: customDefault, ...customHandlers } =
		options.errorHandlers ?? {};
	return {
		id: 'mural',
		authConfig: muralAuthConfig,
		schema: MuralSchema,
		options,
		hooks: options.hooks,
		endpoints: muralEndpointsNested,
		webhooks: {},
		endpointMeta: muralEndpointMeta,
		endpointSchemas: muralEndpointSchemas,
		webhookSchemas: {},
		oauthConfig: {
			providerName: 'Mural',
			authUrl: 'https://app.mural.co/api/public/v1/authorization/oauth2/',
			tokenUrl: 'https://app.mural.co/api/public/v1/authorization/oauth2/token',
			pkce: true,
			requiresRegisteredRedirect: true,
			scopes: [...(options.scopes ?? MURAL_DEFAULT_SCOPES)],
		},
		errorHandlers: {
			...customHandlers,
			...builtinHandlers,
			...customHandlers,
			DEFAULT: customDefault ?? builtinDefault,
		},
		keyBuilder: async (ctx: MuralKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;
			if (
				ctx.meteredOperationId &&
				publicOperations.has(ctx.meteredOperationId)
			)
				return '';
			if (!ctx.keys) throw new AuthMissingError('mural', 'oauth_2');
			return getOAuthAccessToken(ctx, {
				plugin: 'mural',
				tokenUrl:
					'https://app.mural.co/api/public/v1/authorization/oauth2/token',
			});
		},
	} satisfies InternalMuralPlugin;
}

export { muralEndpointFunctions };
export type {
	MuralEndpointInputs,
	MuralEndpointOutputs,
} from './endpoints/types';
export { MuralSchema } from './schema';
