// https://docs.strapi.io/cms/api/rest
export const routes = {
	'collections.list': {
		path: '/{contentType}',
		method: 'GET',
		description:
			'List documents with nested filters, sorting, fields and population.',
		riskLevel: 'read',
		empty: false,
	},
	'collections.get': {
		path: '/{contentType}/{documentId}',
		method: 'GET',
		description: 'Fetch one document by API ID and document ID.',
		riskLevel: 'read',
		empty: false,
	},
	'collections.delete': {
		path: '/{contentType}/{documentId}',
		method: 'DELETE',
		description:
			'Delete the selected document. Setting locale to * deletes every translation.',
		riskLevel: 'destructive',
		empty: true,
	},
	'collections.create': {
		path: '/{contentType}',
		method: 'POST',
		description:
			'Create a document. Publishes unless draft status is supported and requested. Replacing lists removes omitted entries.',
		riskLevel: 'destructive',
		empty: false,
	},
	'collections.update': {
		path: '/{contentType}/{documentId}',
		method: 'PUT',
		description:
			'Update a document. Publishes unless draft status is supported and requested. Replacing lists removes omitted entries.',
		riskLevel: 'destructive',
		empty: false,
	},
	'singles.get': {
		path: '/{contentType}',
		method: 'GET',
		description: 'Fetch one document by API ID.',
		riskLevel: 'read',
		empty: false,
	},
	'singles.delete': {
		path: '/{contentType}',
		method: 'DELETE',
		description:
			'Delete the selected document. Setting locale to * deletes every translation.',
		riskLevel: 'destructive',
		empty: true,
	},
	'singles.upsert': {
		path: '/{contentType}',
		method: 'PUT',
		description:
			'Upsert a document. Publishes unless draft status is supported and requested. Replacing lists removes omitted entries.',
		riskLevel: 'destructive',
		empty: false,
	},
	'media.list': {
		path: '/upload/files',
		method: 'GET',
		description: 'List all media files without pagination.',
		riskLevel: 'read',
		empty: false,
	},
	'media.listPage': {
		path: '/upload/files/page',
		method: 'GET',
		description:
			'List a page of files on Strapi 5.49 or later. Use media.list on older sites.',
		riskLevel: 'read',
		empty: false,
	},
	'media.get': {
		path: '/upload/files/{id}',
		method: 'GET',
		description: 'Read file details.',
		riskLevel: 'read',
		empty: false,
	},
	'folders.listPage': {
		path: '/upload/folders',
		method: 'GET',
		description: 'List a page of folders. Requires Strapi 5.63 or later.',
		riskLevel: 'read',
		empty: false,
	},
	'folders.get': {
		path: '/upload/folders/{id}',
		method: 'GET',
		description: 'Read folder details. Requires Strapi 5.63 or later.',
		riskLevel: 'read',
		empty: false,
	},
	'media.delete': {
		path: '/upload/files/{id}',
		method: 'DELETE',
		description: 'Permanently delete the selected media file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'media.updateInfo': {
		path: '/upload',
		method: 'POST',
		description:
			'Edit a file name, alternative text or caption. Send an empty string to clear a caption or alternative text.',
		riskLevel: 'write',
		empty: false,
	},
	'media.upload': {
		path: '/upload',
		method: 'POST',
		description:
			'Upload a media file. Set folder to a folder ID or null for the library root. Omit it for API Uploads. Older versions may ignore folder. Use 5.68 or later for folder placement.',
		riskLevel: 'write',
		empty: false,
	},
	'media.replace': {
		path: '/upload',
		method: 'POST',
		description:
			'Replace the bytes of the selected file everywhere it is used.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contentTypes.list': {
		method: 'GET',
		path: '/content-type-builder/content-types',
		description: 'List content types and inspect their fields and UIDs.',
		riskLevel: 'read',
		empty: false,
	},
	'contentTypes.get': {
		method: 'GET',
		path: '/content-type-builder/content-types/{uid}',
		description: 'Inspect fields and relations by UID from contentTypes.list.',
		riskLevel: 'read',
		empty: false,
	},
	'components.list': {
		method: 'GET',
		path: '/content-type-builder/components',
		description: 'List components and inspect their fields and UIDs.',
		riskLevel: 'read',
		empty: false,
	},
	'components.get': {
		method: 'GET',
		path: '/content-type-builder/components/{uid}',
		description: 'Inspect fields and relations by UID from components.list.',
		riskLevel: 'read',
		empty: false,
	},
	'collections.createDraft': {
		path: '/{contentType}',
		method: 'POST',
		description:
			'Save a draft after confirming Draft & Publish is enabled. Check publicationWarning if the setting changes during the write.',
		riskLevel: 'write',
		empty: false,
	},
	'collections.saveDraft': {
		path: '/{contentType}/{documentId}',
		method: 'PUT',
		description:
			'Save a draft after confirming Draft & Publish is enabled. Check publicationWarning if the setting changes during the write.',
		riskLevel: 'write',
		empty: false,
	},
} as const;
