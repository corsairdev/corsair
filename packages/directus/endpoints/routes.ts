import type { Route } from '../transport';

// https://directus.io/docs/api
export const routes = {
	'account.getMe': {
		method: 'GET',
		path: '/users/me',
		riskLevel: 'read',
		description:
			'Shows the user the token belongs to, with the role, and whether it may use the app and is an administrator.',
	},
	'items.list': {
		method: 'GET',
		path: '/items/{collection}',
		query: ['search', 'sort', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists or searches the items of a collection, with how many match in all.',
	},
	'items.aggregate': {
		method: 'GET',
		path: '/items/{collection}',
		query: ['search', 'limit'],
		riskLevel: 'read',
		description:
			'Counts items, or adds up, averages or compares their numbers, for all or for each group.',
	},
	'singletons.get': {
		method: 'GET',
		path: '/items/{collection}',
		riskLevel: 'read',
		description:
			'Reads a collection that holds a single item, such as the settings of a site.',
	},
	'items.create': {
		method: 'POST',
		path: '/items/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Adds an item. In a collection with a status field only drafts are saved this way, so Directus has to know a value of it for drafts, which is unarchive_value in collections.get. That value is sent along, so a policy cannot fill in another one. Where visitors may read the collection, it needs such a field, and the token has to see the rules for visitors. A site that reads Directus with its own token can show drafts too, and has to leave them out itself. items.createLive takes the rest. Automations set up in Directus can run on this and send emails. The reply is null where the token may not read what it saved, and notInReply names fields that did not come back: they do not exist, or the token may not use them.',
	},
	'items.createMany': {
		method: 'POST',
		path: '/items/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Adds up to 100 items, all or none. In a collection with a status field only drafts are saved this way, so Directus has to know a value of it for drafts, which is unarchive_value in collections.get. That value is sent along, so a policy cannot fill in another one. Where visitors may read the collection, it needs such a field, and the token has to see the rules for visitors. A site that reads Directus with its own token can show drafts too, and has to leave them out itself. items.createLive takes the rest. Automations set up in Directus can run on this and send emails. The reply is null where the token may not read what it saved, and notInReply names fields that did not come back: they do not exist, or the token may not use them.',
	},
	'items.createLive': {
		method: 'POST',
		path: '/items/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Adds one or more items, up to 100, all or none, also where visitors can see them at once. The reply is null where the token may not read what it saved, and notInReply names fields that did not come back: they do not exist, or the token may not use them.',
	},
	'items.updateMany': {
		method: 'PATCH',
		path: '/items/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes up to 100 items in the same way, all or none. Visitors see it at once where they may read the collection. Fields you leave out stay. JSON and a list of plain values are replaced whole; a list of linked records only takes additions.',
	},
	'singletons.update': {
		method: 'PATCH',
		path: '/items/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes a collection that holds a single item, such as the settings of a site. The whole site can show it at once. Fields you leave out stay. JSON and a list of plain values are replaced whole; a list of linked records only takes additions.',
	},
	'items.deleteMany': {
		method: 'DELETE',
		path: '/items/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes up to 100 items for good, all or none. Records that point to them lose the link or are deleted with them, as each relation is set up.',
	},
	'items.get': {
		method: 'GET',
		path: '/items/{collection}/{id}',
		riskLevel: 'read',
		description: 'Reads one item.',
	},
	'items.update': {
		method: 'PATCH',
		path: '/items/{collection}/{id}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Changes an item. Fields you leave out stay. JSON and a list of plain values are replaced whole; a list of linked records only takes additions. In a collection with a status field only drafts are saved this way, so Directus has to know a value of it for drafts, which is unarchive_value in collections.get. That value is sent along, so a policy cannot fill in another one. Where visitors may read the collection, it needs such a field, and the token has to see the rules for visitors. A site that reads Directus with its own token can show drafts too, and has to leave them out itself. An item that somebody publishes at the same moment is a draft again afterwards. items.updateLive changes and publishes the rest. Automations set up in Directus can run on this and send emails.',
	},
	'items.updateLive': {
		method: 'PATCH',
		path: '/items/{collection}/{id}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes an item also where visitors see the change at once, and publishes one by its status field. Fields you leave out stay. JSON and a list of plain values are replaced whole; a list of linked records only takes additions.',
	},
	'items.delete': {
		method: 'DELETE',
		path: '/items/{collection}/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an item for good. Records that point to it lose the link or are deleted with it, as each relation is set up.',
	},
	'versions.list': {
		method: 'GET',
		path: '/versions',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the versions of an item: changes kept beside it that are not on the site yet.',
	},
	'versions.create': {
		method: 'POST',
		path: '/versions',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Starts a version of an item, to prepare changes that are not on the site until versions.promote. Only in a collection with content versioning.',
	},
	'versions.compare': {
		method: 'GET',
		path: '/versions/{id}/compare',
		riskLevel: 'read',
		description:
			'Shows what a version changes: changes holds its fields, main the item as it is now. mainHash is needed for versions.promote.',
	},
	'versions.save': {
		method: 'POST',
		path: '/versions/{id}/save',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Keeps changes in a version, beside the ones it has. The item itself stays as it is.',
	},
	'versions.promote': {
		method: 'POST',
		path: '/versions/{id}/promote',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Puts the changes of a version into the item, where visitors can see them at once. The version stays.',
	},
	'versions.delete': {
		method: 'DELETE',
		path: '/versions/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a version and the changes in it for good. The item stays.',
	},
	'revisions.list': {
		method: 'GET',
		path: '/revisions',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the saved states of an item, newest first, with who saved each and when.',
	},
	'revisions.get': {
		method: 'GET',
		path: '/revisions/{id}',
		riskLevel: 'read',
		description:
			'Reads one saved state of an item: data is all that was kept, delta what changed then.',
	},
	'revisions.restore': {
		method: 'POST',
		path: '/utils/revert/{id}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Puts the values of a saved state back into its item, where visitors can see them at once. Fields the saved state does not hold, records linked in lists and hidden values stay as they are now. restored names the fields that changed.',
	},
	'files.list': {
		method: 'GET',
		path: '/files',
		query: ['search', 'sort', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists or searches the files, with title, type, size in bytes and folder.',
	},
	'files.upload': {
		method: 'POST',
		path: '/files',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'write',
		description:
			'Uploads a file. It gets the address /assets/<id>, which everyone can open where visitors may read files. A page that lists this folder shows it at once. Automations set up in Directus can run on this and send emails.',
	},
	'files.get': {
		method: 'GET',
		path: '/files/{id}',
		riskLevel: 'read',
		description:
			'Shows what is known about a file. files.download gives its content.',
	},
	'files.update': {
		method: 'PATCH',
		path: '/files/{id}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes the title, description, tags, download name or folder of a file. Sites that show these show the change at once.',
	},
	'files.replace': {
		method: 'PATCH',
		path: '/files/{id}',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Puts another content in place of the one a file has. Its address stays, so every page that shows it shows the new one. The old content is gone.',
	},
	'files.delete': {
		method: 'DELETE',
		path: '/files/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a file for good. Its address stops working, and items that point to it lose it.',
	},
	'files.download': {
		method: 'GET',
		path: '/assets/{id}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Downloads a file, up to 50 MB.',
	},
	'folders.list': {
		method: 'GET',
		path: '/folders',
		query: ['search', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the folders of the file library with the folder each is in.',
	},
	'folders.create': {
		method: 'POST',
		path: '/folders',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description: 'Adds a folder for files.',
	},
	'folders.update': {
		method: 'PATCH',
		path: '/folders/{id}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Renames a folder or moves it with all that is in it. The addresses of files stay.',
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/folders/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an empty folder. One with files or folders in it is refused.',
	},
	'collections.list': {
		method: 'GET',
		path: '/collections',
		riskLevel: 'read',
		description:
			'Lists the collections with their notes. singleton marks one that holds a single item, folder one that only groups others. Needs a token that may use the app or is an administrator.',
	},
	'collections.create': {
		method: 'POST',
		path: '/collections',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Makes a new, empty collection with its fields. Only administrators can see it until permissions are given in Directus. Needs an administrator.',
	},
	'collections.get': {
		method: 'GET',
		path: '/collections/{collection}',
		riskLevel: 'read',
		description:
			'Shows how a collection is built: its fields with type and allowed values, its links to other collections, and whether visitors may read it. Read this before adding or changing items. Its status field is archive_field, and unarchive_value is the value of a draft.',
	},
	'collections.delete': {
		method: 'DELETE',
		path: '/collections/{collection}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a collection with all its items, their history and its permissions for good. Fields in other collections that point to it or list its items are deleted too, and it is refused when a rule of a policy uses one of them. Needs an administrator.',
	},
	'fields.create': {
		method: 'POST',
		path: '/fields/{collection}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Adds a field to a collection. Items that are there get the default or no value. Needs an administrator.',
	},
	'fields.createLink': {
		method: 'POST',
		path: '/relations',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Adds a field that points to one record of another collection, such as the author of an article. When that record is deleted, the field becomes empty. This takes two steps. When it stops in between, collections.get shows whether the link is there, and if not, the same call again adds it. Needs an administrator.',
	},
	'fields.update': {
		method: 'PATCH',
		path: '/fields/{collection}/{field}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes how a field works for everybody: its hint, whether it is required, hidden or read-only, and the values to choose from. The stored values stay. Needs an administrator.',
	},
	'fields.delete': {
		method: 'DELETE',
		path: '/fields/{collection}/{field}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a field with its values in every item for good. A list in another collection that shows this link goes too. The status field is refused, and so is a field that a rule of a policy uses. Needs an administrator.',
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['search', 'sort', 'limit', 'page'],
		riskLevel: 'read',
		description: 'Lists or searches the users with email, status and role.',
	},
	'users.create': {
		method: 'POST',
		path: '/users',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Adds a user who can sign in at once with the password. Nobody is emailed; users.invite lets people choose their own password.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{id}',
		riskLevel: 'read',
		description: 'Shows one user with email, status and role.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/users/{id}',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes a user: email, password, role, status or details. suspended stops the person from signing in, and a new password or email signs them out everywhere. The user of this connection is refused.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/users/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user for good. Items that name the person lose the name. users.update with suspended keeps both. The user of this connection is refused.',
	},
	'users.invite': {
		method: 'POST',
		path: '/users/invite',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Emails someone an invitation to Directus with a role. Somebody who was invited before gets the new role, and Directus sends the email again. The role is looked up afterwards; that the email went out is not confirmed. Somebody who has an account is refused.',
	},
	'roles.list': {
		method: 'GET',
		path: '/roles',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the roles with their policies and which of them make an administrator. admin_access is left out where the token may not see every policy.',
	},
	'comments.list': {
		method: 'GET',
		path: '/comments',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'Lists the comments people wrote on an item, newest first.',
	},
	'comments.create': {
		method: 'POST',
		path: '/comments',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Writes a comment on an item, for people who work in Directus. Nobody is emailed: a mention with @ and an id is refused, use notifications.send.',
	},
	'notifications.send': {
		method: 'POST',
		path: '/notifications',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Sends a user a notification in Directus, and by email unless they switched that off.',
	},
	'activity.list': {
		method: 'GET',
		path: '/activity',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists who did what in Directus, newest first: create, update and delete with the item, and sign-ins.',
	},
	'flows.list': {
		method: 'GET',
		path: '/flows',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'Lists the automations with what starts them. One with trigger event runs by itself: scope names what sets it off, such as items.create, and collections where. flows.run starts the ones with trigger webhook or manual.',
	},
	'flows.run': {
		method: 'POST',
		path: '/flows/trigger/{id}',
		body: 'json',
		whole: true,
		empty: true,
		reply: 'text',
		riskLevel: 'destructive',
		description:
			'Starts an automation, which can send emails, call other services or change data. Look it up with flows.list first. result is what it answers, without the token, the headers of the request and the settings of the server. It can hold whatever the automation reads, so start only one you trust.',
	},
} as const satisfies Record<string, Route>;
