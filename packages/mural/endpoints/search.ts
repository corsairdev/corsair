import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Search = {
	searchMurals: createMuralEndpoint(
		'searchMurals',
		MuralEndpointInputSchemas.searchMurals,
		MuralEndpointOutputSchemas.searchMurals,
	),
	searchRooms: createMuralEndpoint(
		'searchRooms',
		MuralEndpointInputSchemas.searchRooms,
		MuralEndpointOutputSchemas.searchRooms,
	),
	searchTemplates: createMuralEndpoint(
		'searchTemplates',
		MuralEndpointInputSchemas.searchTemplates,
		MuralEndpointOutputSchemas.searchTemplates,
	),
} as const;
