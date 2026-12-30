import { createMuralEndpoint } from './operation';
import { MuralEndpointInputSchemas, MuralEndpointOutputSchemas } from './types';

export const Templates = {
	getDefaultTemplates: createMuralEndpoint(
		'getDefaultTemplates',
		MuralEndpointInputSchemas.getDefaultTemplates,
		MuralEndpointOutputSchemas.getDefaultTemplates,
	),
	createCustomTemplate: createMuralEndpoint(
		'createCustomTemplate',
		MuralEndpointInputSchemas.createCustomTemplate,
		MuralEndpointOutputSchemas.createCustomTemplate,
	),
	deleteTemplateById: createMuralEndpoint(
		'deleteTemplateById',
		MuralEndpointInputSchemas.deleteTemplateById,
		MuralEndpointOutputSchemas.deleteTemplateById,
	),
	createMuralFromTemplate: createMuralEndpoint(
		'createMuralFromTemplate',
		MuralEndpointInputSchemas.createMuralFromTemplate,
		MuralEndpointOutputSchemas.createMuralFromTemplate,
	),
	getTemplatesByWorkspace: createMuralEndpoint(
		'getTemplatesByWorkspace',
		MuralEndpointInputSchemas.getTemplatesByWorkspace,
		MuralEndpointOutputSchemas.getTemplatesByWorkspace,
	),
	getRecentTemplates: createMuralEndpoint(
		'getRecentTemplates',
		MuralEndpointInputSchemas.getRecentTemplates,
		MuralEndpointOutputSchemas.getRecentTemplates,
	),
} as const;
