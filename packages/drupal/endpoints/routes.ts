export const routes = {
	'site.discover': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'site',
		description: 'List resource links and verify the signed-in Drupal user.',
	},
	'resources.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Filter, sort and page through a resource collection.',
	},
	'resources.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description:
			'Fetch a resource by UUID, optionally including related entities or a revision.',
	},
	'resources.create': {
		method: 'POST',
		riskLevel: 'destructive',
		mode: 'create',
		description: 'Create a resource. This can publish content or grant access.',
	},
	'resources.update': {
		method: 'PATCH',
		riskLevel: 'destructive',
		mode: 'update',
		description:
			'Update fields or replace relationships. This can publish content or grant access.',
	},
	'resources.delete': {
		method: 'DELETE',
		riskLevel: 'destructive',
		mode: 'delete',
		description: 'Delete an entity and all its translations.',
	},
	'nodes.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Browse nodes with filters, includes and pagination.',
	},
	'nodes.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description: 'Get one node by UUID.',
	},
	'terms.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Browse terms with filters, includes and pagination.',
	},
	'terms.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description: 'Get one taxonomy term by UUID.',
	},
	'media.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Browse media with filters, includes and pagination.',
	},
	'media.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description: 'Get one media by UUID.',
	},
	'comments.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Browse comments with filters, includes and pagination.',
	},
	'comments.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description: 'Get one comment by UUID.',
	},
	'users.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Browse users with filters, includes and pagination.',
	},
	'users.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description: 'Get one user by UUID.',
	},
	'files.list': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'list',
		description: 'Browse files with filters, includes and pagination.',
	},
	'files.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'get',
		description: 'Get one file by UUID.',
	},
	'nodes.createDraft': {
		method: 'POST',
		riskLevel: 'write',
		mode: 'draft',
		description:
			'Create an unpublished node without changing access or existing content.',
	},
	'nodes.publish': {
		method: 'PATCH',
		riskLevel: 'destructive',
		mode: 'publish',
		description: 'Publish a node by UUID.',
	},
	'nodes.unpublish': {
		method: 'PATCH',
		riskLevel: 'destructive',
		mode: 'unpublish',
		description:
			'Take the default revision offline. Use an unpublished default state such as archived for Editorial. A draft leaves the published page live. Check livePublished after the update.',
	},
	'relationships.get': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'relation',
		description: 'Read linkage identifiers.',
	},
	'relationships.related': {
		method: 'GET',
		riskLevel: 'read',
		mode: 'related',
		description: 'Read the related entities themselves.',
	},
	'relationships.add': {
		method: 'POST',
		riskLevel: 'destructive',
		mode: 'relation',
		description: 'Append links to a to-many field.',
	},
	'relationships.replace': {
		method: 'PATCH',
		riskLevel: 'destructive',
		mode: 'relation',
		description:
			'Replace a relationship, or clear a to-one relationship with null.',
	},
	'relationships.remove': {
		method: 'DELETE',
		riskLevel: 'destructive',
		mode: 'relation',
		description:
			'Remove links from a to-many relationship without deleting the linked entities.',
	},
	'files.upload': {
		method: 'POST',
		riskLevel: 'write',
		mode: 'upload',
		description:
			'Upload a file for later use in a new resource, without editing an existing entity.',
	},
	'files.uploadToEntity': {
		method: 'POST',
		riskLevel: 'destructive',
		mode: 'upload',
		description: 'Upload a file and update the live entity field.',
	},
} as const;
