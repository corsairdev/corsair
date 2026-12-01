import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Users = {
	getMuralUsers: createMuralEndpoint(
		'getMuralUsers',
		MuralEndpointInputSchemas.getMuralUsers,
		MuralEndpointOutputSchemas.getMuralUsers,
	),
	updateMuralMemberPermissions: createMuralEndpoint(
		'updateMuralMemberPermissions',
		MuralEndpointInputSchemas.updateMuralMemberPermissions,
		MuralEndpointOutputSchemas.updateMuralMemberPermissions,
	),
	inviteUsersToMural: createMuralEndpoint(
		'inviteUsersToMural',
		MuralEndpointInputSchemas.inviteUsersToMural,
		MuralEndpointOutputSchemas.inviteUsersToMural,
	),
	removeMuralUsers: createMuralEndpoint(
		'removeMuralUsers',
		MuralEndpointInputSchemas.removeMuralUsers,
		MuralEndpointOutputSchemas.removeMuralUsers,
	),
	getRoomMembers: createMuralEndpoint(
		'getRoomMembers',
		MuralEndpointInputSchemas.getRoomMembers,
		MuralEndpointOutputSchemas.getRoomMembers,
	),
	updateRoomMemberPermissions: createMuralEndpoint(
		'updateRoomMemberPermissions',
		MuralEndpointInputSchemas.updateRoomMemberPermissions,
		MuralEndpointOutputSchemas.updateRoomMemberPermissions,
	),
	inviteUsersToRoom: createMuralEndpoint(
		'inviteUsersToRoom',
		MuralEndpointInputSchemas.inviteUsersToRoom,
		MuralEndpointOutputSchemas.inviteUsersToRoom,
	),
	removeRoomUsers: createMuralEndpoint(
		'removeRoomUsers',
		MuralEndpointInputSchemas.removeRoomUsers,
		MuralEndpointOutputSchemas.removeRoomUsers,
	),
	getCurrentMember: createMuralEndpoint(
		'getCurrentMember',
		MuralEndpointInputSchemas.getCurrentMember,
		MuralEndpointOutputSchemas.getCurrentMember,
	),
	inviteUsersToWorkspace: createMuralEndpoint(
		'inviteUsersToWorkspace',
		MuralEndpointInputSchemas.inviteUsersToWorkspace,
		MuralEndpointOutputSchemas.inviteUsersToWorkspace,
	),
} as const;
