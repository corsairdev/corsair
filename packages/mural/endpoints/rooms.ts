import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Rooms = {
	createRoom: createMuralEndpoint(
		'createRoom',
		MuralEndpointInputSchemas.createRoom,
		MuralEndpointOutputSchemas.createRoom,
	),
	getRoomInfoById: createMuralEndpoint(
		'getRoomInfoById',
		MuralEndpointInputSchemas.getRoomInfoById,
		MuralEndpointOutputSchemas.getRoomInfoById,
	),
	deleteRoomById: createMuralEndpoint(
		'deleteRoomById',
		MuralEndpointInputSchemas.deleteRoomById,
		MuralEndpointOutputSchemas.deleteRoomById,
	),
	updateRoomById: createMuralEndpoint(
		'updateRoomById',
		MuralEndpointInputSchemas.updateRoomById,
		MuralEndpointOutputSchemas.updateRoomById,
	),
	createRoomFolder: createMuralEndpoint(
		'createRoomFolder',
		MuralEndpointInputSchemas.createRoomFolder,
		MuralEndpointOutputSchemas.createRoomFolder,
	),
	getRoomFolders: createMuralEndpoint(
		'getRoomFolders',
		MuralEndpointInputSchemas.getRoomFolders,
		MuralEndpointOutputSchemas.getRoomFolders,
	),
	deleteFolderById: createMuralEndpoint(
		'deleteFolderById',
		MuralEndpointInputSchemas.deleteFolderById,
		MuralEndpointOutputSchemas.deleteFolderById,
	),
	getWorkspaceRooms: createMuralEndpoint(
		'getWorkspaceRooms',
		MuralEndpointInputSchemas.getWorkspaceRooms,
		MuralEndpointOutputSchemas.getWorkspaceRooms,
	),
	getWorkspaceOpenRooms: createMuralEndpoint(
		'getWorkspaceOpenRooms',
		MuralEndpointInputSchemas.getWorkspaceOpenRooms,
		MuralEndpointOutputSchemas.getWorkspaceOpenRooms,
	),
} as const;
