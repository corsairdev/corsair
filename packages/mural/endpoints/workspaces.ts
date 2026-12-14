import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Workspaces = {
	getWorkspaces: createMuralEndpoint(
		'getWorkspaces',
		MuralEndpointInputSchemas.getWorkspaces,
		MuralEndpointOutputSchemas.getWorkspaces,
	),
	getWorkspace: createMuralEndpoint(
		'getWorkspace',
		MuralEndpointInputSchemas.getWorkspace,
		MuralEndpointOutputSchemas.getWorkspace,
	),
} as const;
