import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const attachments = {
	create: createOutlineEndpoint({
		key: 'attachments.create',
		path: '/attachments.create',
		inputSchema: OutlineEndpointInputSchemas.attachmentsCreate,
		outputSchema: OutlineEndpointOutputSchemas.attachmentsCreate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'attachments.delete',
		path: '/attachments.delete',
		inputSchema: OutlineEndpointInputSchemas.attachmentsDelete,
		outputSchema: OutlineEndpointOutputSchemas.attachmentsDelete,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'attachments.list',
		path: '/attachments.list',
		inputSchema: OutlineEndpointInputSchemas.attachmentsList,
		outputSchema: OutlineEndpointOutputSchemas.attachmentsList,
		hasRequestBody: true,
	}),
	createFromUrl: createOutlineEndpoint({
		key: 'attachments.createFromUrl',
		path: '/attachments.createFromUrl',
		inputSchema: OutlineEndpointInputSchemas.attachmentsCreateFromUrl,
		outputSchema: OutlineEndpointOutputSchemas.attachmentsCreateFromUrl,
		hasRequestBody: true,
	}),
} as const;
