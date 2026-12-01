import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Murals = {
	createMural: createMuralEndpoint(
		'createMural',
		MuralEndpointInputSchemas.createMural,
		MuralEndpointOutputSchemas.createMural,
	),
	getMuralById: createMuralEndpoint(
		'getMuralById',
		MuralEndpointInputSchemas.getMuralById,
		MuralEndpointOutputSchemas.getMuralById,
	),
	deleteMuralById: createMuralEndpoint(
		'deleteMuralById',
		MuralEndpointInputSchemas.deleteMuralById,
		MuralEndpointOutputSchemas.deleteMuralById,
	),
	updateMuralById: createMuralEndpoint(
		'updateMuralById',
		MuralEndpointInputSchemas.updateMuralById,
		MuralEndpointOutputSchemas.updateMuralById,
	),
	muralAccessInfo: createMuralEndpoint(
		'muralAccessInfo',
		MuralEndpointInputSchemas.muralAccessInfo,
		MuralEndpointOutputSchemas.muralAccessInfo,
	),
	duplicateMural: createMuralEndpoint(
		'duplicateMural',
		MuralEndpointInputSchemas.duplicateMural,
		MuralEndpointOutputSchemas.duplicateMural,
	),
	exportMural: createMuralEndpoint(
		'exportMural',
		MuralEndpointInputSchemas.exportMural,
		MuralEndpointOutputSchemas.exportMural,
	),
	exportURLMural: createMuralEndpoint(
		'exportURLMural',
		MuralEndpointInputSchemas.exportURLMural,
		MuralEndpointOutputSchemas.exportURLMural,
	),
	getWorkspaceMurals: createMuralEndpoint(
		'getWorkspaceMurals',
		MuralEndpointInputSchemas.getWorkspaceMurals,
		MuralEndpointOutputSchemas.getWorkspaceMurals,
	),
	sendRequestAccessToMural: createMuralEndpoint(
		'sendRequestAccessToMural',
		MuralEndpointInputSchemas.sendRequestAccessToMural,
		MuralEndpointOutputSchemas.sendRequestAccessToMural,
	),
	getWorkspaceRecentMurals: createMuralEndpoint(
		'getWorkspaceRecentMurals',
		MuralEndpointInputSchemas.getWorkspaceRecentMurals,
		MuralEndpointOutputSchemas.getWorkspaceRecentMurals,
	),
	getRoomMurals: createMuralEndpoint(
		'getRoomMurals',
		MuralEndpointInputSchemas.getRoomMurals,
		MuralEndpointOutputSchemas.getRoomMurals,
	),
	updateMuralVisitorSettings: createMuralEndpoint(
		'updateMuralVisitorSettings',
		MuralEndpointInputSchemas.updateMuralVisitorSettings,
		MuralEndpointOutputSchemas.updateMuralVisitorSettings,
	),
	resetVisitorLink: createMuralEndpoint(
		'resetVisitorLink',
		MuralEndpointInputSchemas.resetVisitorLink,
		MuralEndpointOutputSchemas.resetVisitorLink,
	),
} as const;
