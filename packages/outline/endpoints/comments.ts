import { createOutlineEndpoint } from './runtime';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './types';

export const comments = {
	create: createOutlineEndpoint({
		key: 'comments.create',
		path: '/comments.create',
		inputSchema: OutlineEndpointInputSchemas.commentsCreate,
		outputSchema: OutlineEndpointOutputSchemas.commentsCreate,
		hasRequestBody: true,
	}),
	info: createOutlineEndpoint({
		key: 'comments.info',
		path: '/comments.info',
		inputSchema: OutlineEndpointInputSchemas.commentsInfo,
		outputSchema: OutlineEndpointOutputSchemas.commentsInfo,
		hasRequestBody: true,
	}),
	update: createOutlineEndpoint({
		key: 'comments.update',
		path: '/comments.update',
		inputSchema: OutlineEndpointInputSchemas.commentsUpdate,
		outputSchema: OutlineEndpointOutputSchemas.commentsUpdate,
		hasRequestBody: true,
	}),
	delete: createOutlineEndpoint({
		key: 'comments.delete',
		path: '/comments.delete',
		inputSchema: OutlineEndpointInputSchemas.commentsDelete,
		outputSchema: OutlineEndpointOutputSchemas.commentsDelete,
		hasRequestBody: true,
	}),
	list: createOutlineEndpoint({
		key: 'comments.list',
		path: '/comments.list',
		inputSchema: OutlineEndpointInputSchemas.commentsList,
		outputSchema: OutlineEndpointOutputSchemas.commentsList,
		hasRequestBody: true,
	}),
	resolve: createOutlineEndpoint({
		key: 'comments.resolve',
		path: '/comments.resolve',
		inputSchema: OutlineEndpointInputSchemas.commentsResolve,
		outputSchema: OutlineEndpointOutputSchemas.commentsResolve,
		hasRequestBody: true,
	}),
	unresolve: createOutlineEndpoint({
		key: 'comments.unresolve',
		path: '/comments.unresolve',
		inputSchema: OutlineEndpointInputSchemas.commentsUnresolve,
		outputSchema: OutlineEndpointOutputSchemas.commentsUnresolve,
		hasRequestBody: true,
	}),
	add_reaction: createOutlineEndpoint({
		key: 'comments.add_reaction',
		path: '/comments.add_reaction',
		inputSchema: OutlineEndpointInputSchemas.commentsAddReaction,
		outputSchema: OutlineEndpointOutputSchemas.commentsAddReaction,
		hasRequestBody: true,
	}),
	remove_reaction: createOutlineEndpoint({
		key: 'comments.remove_reaction',
		path: '/comments.remove_reaction',
		inputSchema: OutlineEndpointInputSchemas.commentsRemoveReaction,
		outputSchema: OutlineEndpointOutputSchemas.commentsRemoveReaction,
		hasRequestBody: true,
	}),
} as const;
