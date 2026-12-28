import type { Route } from '../transport';

// https://payloadcms.com/docs/rest-api/overview
export const routes = {
	'account.getMe': {
		method: 'GET',
		path: '/users/me',
		riskLevel: 'read',
		description:
			'Shows the user the key belongs to, with its roles. It also tells whether the key works: Payload treats a wrong key like a visitor who is not signed in.',
	},
	'site.listCollections': {
		method: 'GET',
		path: '/access',
		riskLevel: 'read',
		description:
			'Lists the collections and globals of the site, with what this key may do in each. some means only with certain records. A global is a single record, such as a header.',
	},
	'site.getCollection': {
		method: 'GET',
		path: '/{collection}/count',
		riskLevel: 'read',
		description:
			'Tells how a collection works: how many documents it has, and whether it keeps drafts, has a trash, holds files or holds people who sign in. This decides which operations change it. Payload has no list of fields: read one document with documents.find to see them.',
	},
	'documents.count': {
		method: 'GET',
		path: '/{collection}/count',
		query: ['trash', 'locale'],
		riskLevel: 'read',
		description: 'Counts the documents that match a filter.',
	},
	'documents.find': {
		method: 'GET',
		path: '/{collection}',
		query: ['sort', 'limit', 'page', 'depth', 'draft', 'trash', 'locale'],
		riskLevel: 'read',
		description:
			'Finds documents in a collection, also people in a collection of users. Without a filter, all of them, page by page.',
	},
	'documents.createDraft': {
		method: 'POST',
		path: '/{collection}',
		query: ['locale'],
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Writes a new draft in a collection that keeps drafts. Required fields may stay open until documents.publish. In other collections there are no drafts, so use documents.create.',
	},
	'documents.create': {
		method: 'POST',
		path: '/{collection}',
		query: ['locale'],
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds a document to a collection without drafts, where the site can show it at once. Where there are drafts, use documents.createDraft and documents.publish. People are added with users.create, files with files.upload.',
	},
	'files.upload': {
		method: 'POST',
		path: '/{collection}',
		query: ['locale'],
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Uploads a file to a collection of files. Its address is open to everyone who may read the collection, so on most sites to the public, and a page that lists this collection shows it at once. A name that is taken gets a number.',
	},
	'users.create': {
		method: 'POST',
		path: '/{collection}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds someone who can sign in. Where the site asks people to confirm their address, Payload emails them.',
	},
	'documents.updateMany': {
		method: 'PATCH',
		path: '/{collection}',
		query: ['locale'],
		body: 'json',
		whole: true,
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes up to 100 documents in the same way. In a collection that keeps drafts it changes only their drafts. If publishing is planned for one in the admin panel, its new text goes live at that time. In others the site can show it at once. Documents in the trash are left alone. failed lists the ones that were refused, and notFound the ids that are not there.',
	},
	'documents.deleteMany': {
		method: 'DELETE',
		path: '/{collection}',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes up to 100 documents for good, with all versions and files, also where the collection has a trash. Documents in the trash are left alone. failed lists the ones that were refused, and notFound the ids that are not there.',
	},
	'documents.get': {
		method: 'GET',
		path: '/{collection}/{id}',
		query: ['depth', 'draft', 'trash', 'locale'],
		riskLevel: 'read',
		description: 'Reads one document.',
	},
	'files.download': {
		method: 'GET',
		path: '/{collection}/{id}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Downloads the file of a document in a collection of files, up to 50 MB. It works when Payload itself hands out the file; otherwise url in documents.get is its address.',
	},
	'documents.updateDraft': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		query: ['locale'],
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Changes the newest draft of a document and leaves the published text as it is. If publishing is planned for it in the admin panel, this text goes live at that time. Only in a collection that keeps drafts.',
	},
	'documents.update': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		query: ['locale'],
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a document in a collection without drafts, where the site can show it at once. Where there are drafts, use documents.updateDraft and documents.publish.',
	},
	'documents.publish': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Publishes the newest draft of a document in all its languages, so everyone who can see the site can read it. Read it first with documents.get and draft: true.',
	},
	'documents.unpublish': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Takes a published document off the site. It stays as a draft, with the text of the newest draft.',
	},
	'documents.moveToTrash': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Puts a document in the trash, which takes it off the site. Only in a collection with a trash. When there is a draft newer than the published text, that draft is what goes into the trash.',
	},
	'documents.restoreFromTrash': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Takes a document out of the trash. In a collection that keeps drafts it comes back as a draft, in others the site can show it at once.',
	},
	'files.replace': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'destructive',
		description:
			'Puts another file in place of the one a document has. The old file is deleted and the new one gets another address, even under the same name, so links to the old address break. Records that point to the document show the new file.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/{collection}/{id}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes someone who can sign in: address, password, name or roles. A new password also ends their old sign-ins from Payload 3.90 on. In older versions, and on sites without sessions, those last until they run out. The user of this connection is refused.',
	},
	'documents.delete': {
		method: 'DELETE',
		path: '/{collection}/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a document for good, with all its versions and, in a collection of files, the file. It works for one in the trash as well. documents.moveToTrash can be undone.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/{collection}/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes someone who can sign in, for good. The user of this connection is refused, and so is the only one in a collection: Payload lets any visitor make the first account of an empty one. Deletes sent here run one after the other, but another program that deletes someone at the same moment can still leave it empty.',
	},
	'documents.duplicate': {
		method: 'POST',
		path: '/{collection}/{id}/duplicate',
		riskLevel: 'write',
		description:
			'Copies a document as a new draft. Only in a collection that keeps drafts.',
	},
	'versions.list': {
		method: 'GET',
		path: '/{collection}/versions',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the saved versions of a document, newest first, without their text.',
	},
	'versions.get': {
		method: 'GET',
		path: '/{collection}/versions/{versionId}',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Reads one saved version, with its text in version.',
	},
	'versions.restoreAsDraft': {
		method: 'POST',
		path: '/{collection}/versions/{versionId}',
		own: true,
		riskLevel: 'write',
		description:
			'Makes a new draft from an older version and leaves the published text as it is (on Payload before 3.65 the site shows it at once). The draft has all languages as they were then, so a translation added since is missing in it. If publishing is planned for it in the admin panel, this text goes live at that time. Only in a collection that keeps drafts; publish it with documents.publish.',
	},
	'versions.restore': {
		method: 'POST',
		path: '/{collection}/versions/{versionId}',
		own: true,
		riskLevel: 'destructive',
		description:
			'Brings back an older version in a collection that keeps versions but no drafts, in all languages: a translation added since is gone from the document. The site can show it at once.',
	},
	'globals.get': {
		method: 'GET',
		path: '/globals/{global}',
		query: ['depth', 'draft', 'locale'],
		own: true,
		riskLevel: 'read',
		description:
			'Reads a global, which is a single record such as a header or the settings of the site.',
	},
	'globals.updateDraft': {
		method: 'POST',
		path: '/globals/{global}',
		query: ['locale'],
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Changes the draft of a global and leaves the published one as it is. If publishing is planned for it in the admin panel, this text goes live at that time. Only for a global that keeps drafts.',
	},
	'globals.update': {
		method: 'POST',
		path: '/globals/{global}',
		query: ['locale'],
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes a global without drafts, such as a menu or the settings, so the whole site can show it at once. Where there are drafts, use globals.updateDraft and globals.publish.',
	},
	'globals.publish': {
		method: 'POST',
		path: '/globals/{global}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Publishes the newest draft of a global in all its languages, for the whole site. Read it first with globals.get and draft: true.',
	},
	'globals.listVersions': {
		method: 'GET',
		path: '/globals/{global}/versions',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the saved versions of a global, newest first, without their text.',
	},
	'globals.getVersion': {
		method: 'GET',
		path: '/globals/{global}/versions/{versionId}',
		query: ['locale'],
		riskLevel: 'read',
		description:
			'Reads one saved version of a global, with its text in version.',
	},
	'globals.restoreVersion': {
		method: 'POST',
		path: '/globals/{global}/versions/{versionId}',
		riskLevel: 'destructive',
		description:
			'Brings back an older version of a global, in all languages: a translation added since is gone from it. The whole site can show it at once, also where the global keeps drafts, because Payload saves no draft here. A version that was only a draft is refused.',
	},
} as const satisfies Record<string, Route>;
