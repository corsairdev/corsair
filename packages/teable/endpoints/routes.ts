export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/auth/user',
		query: [],
		riskLevel: 'read',
		description: 'Read the user this connection acts as.',
	},
	'bases.list': {
		method: 'GET',
		path: '/base/access/all',
		query: ['orderBy'],
		riskLevel: 'read',
		description:
			'List every project (base) the account can open, with its space and role.',
	},
	'bases.listInSpace': {
		method: 'GET',
		path: '/space/{spaceId}/base',
		query: [],
		riskLevel: 'read',
		description: 'List the projects in one space.',
	},
	'bases.get': {
		method: 'GET',
		path: '/base/{baseId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one project.',
	},
	'bases.create': {
		method: 'POST',
		path: '/base',
		query: [],
		riskLevel: 'write',
		description: 'Create an empty project in a space.',
	},
	'bases.update': {
		method: 'PATCH',
		path: '/base/{baseId}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name or icon of a project.',
	},
	'bases.duplicate': {
		method: 'POST',
		path: '/base/duplicate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Copy a project into a space. Everyone in that space can open the copy, with the records if you include them.',
	},
	'bases.delete': {
		method: 'DELETE',
		path: '/base/{baseId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a project and all its tables to the trash. Restoring it is only possible in the Teable app.',
		empty: true,
	},
	'bases.listCollaborators': {
		method: 'GET',
		path: '/base/{baseId}/collaborators',
		query: ['skip', 'take', 'search', 'type', 'includeSystem'],
		riskLevel: 'read',
		description:
			'List the people and departments that can open a project, with their roles.',
	},
	'bases.listUsers': {
		method: 'GET',
		path: '/base/{baseId}/collaborators/users',
		query: ['search', 'skip', 'take'],
		riskLevel: 'read',
		description:
			'List the users of a project with their IDs, for user fields and mentions.',
	},
	'bases.getPermissions': {
		method: 'GET',
		path: '/base/{baseId}/permission',
		query: [],
		riskLevel: 'read',
		description: 'Read what this connection may do in a project.',
	},
	'nodes.list': {
		method: 'GET',
		path: '/base/{baseId}/node/list',
		query: [],
		riskLevel: 'read',
		description:
			'List the tables, dashboards, automations, apps and folders of a project in one flat list.',
	},
	'nodes.get': {
		method: 'GET',
		path: '/base/{baseId}/node/{nodeId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one item of the project tree.',
	},
	'nodes.move': {
		method: 'PUT',
		path: '/base/{baseId}/node/{nodeId}/move',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an item into a folder, or place it before or after another one. In a folder that has a public link, it can become public too.',
	},
	'folders.create': {
		method: 'POST',
		path: '/base/{baseId}/node/folder',
		query: [],
		riskLevel: 'write',
		description: 'Create a folder in a project.',
	},
	'folders.rename': {
		method: 'PATCH',
		path: '/base/{baseId}/node/folder/{folderId}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a folder. The folder ID is resourceId in nodes.list.',
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/base/{baseId}/node/folder/{folderId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a folder. It can move every table, dashboard and automation in it to the trash, also ones you cannot see. The reference of Teable says they move up one level, its server says they go to the trash. Move them out first with nodes.move.',
		empty: true,
	},
	'tables.list': {
		method: 'GET',
		path: '/base/{baseId}/table',
		query: [],
		riskLevel: 'read',
		description: 'List the tables of a project.',
	},
	'tables.get': {
		method: 'GET',
		path: '/base/{baseId}/table/{tableId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one table.',
	},
	'tables.create': {
		method: 'POST',
		path: '/base/{baseId}/table/',
		query: [],
		riskLevel: 'write',
		description:
			'Create a table, with fields, views and first records if you send them. Without fields Teable adds its default ones.',
		hide: ['views.*.shareMeta.password'],
	},
	'tables.rename': {
		method: 'PUT',
		path: '/base/{baseId}/table/{tableId}/name',
		query: [],
		riskLevel: 'write',
		description: 'Change the name of a table.',
		empty: true,
	},
	'tables.setDescription': {
		method: 'PUT',
		path: '/base/{baseId}/table/{tableId}/description',
		query: [],
		riskLevel: 'write',
		description: 'Change the description of a table. null removes it.',
		empty: true,
	},
	'tables.setIcon': {
		method: 'PUT',
		path: '/base/{baseId}/table/{tableId}/icon',
		query: [],
		riskLevel: 'write',
		description: 'Change the icon of a table. null removes it.',
		empty: true,
	},
	'tables.duplicate': {
		method: 'POST',
		path: '/base/{baseId}/table/{tableId}/duplicate',
		query: [],
		riskLevel: 'write',
		description: 'Copy a table, with or without its records.',
	},
	'tables.listDependents': {
		method: 'GET',
		path: '/base/{baseId}/table/{tableId}/delete-references',
		query: [],
		riskLevel: 'read',
		description:
			'List the fields in other tables that would break or change if this table were deleted.',
	},
	'tables.delete': {
		method: 'DELETE',
		path: '/base/{baseId}/table/{tableId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a table with its records to the trash. trash.restore brings it back while Teable keeps it. Fields in other tables that link to it are converted: tables.listDependents names them.',
		empty: true,
	},
	'tables.getPermissions': {
		method: 'GET',
		path: '/base/{baseId}/table/{tableId}/permission',
		query: [],
		riskLevel: 'read',
		description:
			'Read what this connection may do with a table, its views, fields and records.',
	},
	'fields.list': {
		method: 'GET',
		path: '/table/{tableId}/field',
		query: ['viewId', 'filterHidden'],
		riskLevel: 'read',
		description:
			'List the fields of a table with their types, IDs and settings.',
	},
	'fields.get': {
		method: 'GET',
		path: '/table/{tableId}/field/{fieldId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one field.',
	},
	'fields.create': {
		method: 'POST',
		path: '/table/{tableId}/field',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to a table. An aiConfig is not accepted here, because it fills cells with paid AI.',
	},
	'fields.update': {
		method: 'PATCH',
		path: '/table/{tableId}/field/{fieldId}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name or description of a field. A new name breaks requests that use the old one.',
		empty: true,
	},
	'fields.convert': {
		method: 'PUT',
		path: '/table/{tableId}/field/{fieldId}/convert',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the type or settings of a field. Values that do not fit the new type are lost. Send the whole field: settings you leave out go back to their defaults, and a select option that is missing from choices disappears from every record. It takes no aiConfig, so an AI field can lose its AI setup.',
	},
	'fields.duplicate': {
		method: 'POST',
		path: '/table/{tableId}/field/{fieldId}/duplicate',
		query: [],
		riskLevel: 'write',
		description: 'Copy a field with its values.',
	},
	'fields.listDependents': {
		method: 'GET',
		path: '/table/{tableId}/field/delete-references',
		query: ['fieldIds'],
		riskLevel: 'read',
		description:
			'List the fields, views and automations that use the given fields, before you delete them.',
		mayBeEmpty: true,
		lists: 'brackets',
	},
	'fields.delete': {
		method: 'DELETE',
		path: '/table/{tableId}/field/{fieldId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a field and its values from every record.',
		empty: true,
	},
	'fields.fillWithAi': {
		method: 'POST',
		path: '/table/{tableId}/field/{fieldId}/auto-fill',
		query: [],
		riskLevel: 'destructive',
		description:
			'Fill an AI field for the records of a table or view. It uses the AI credits of the space and can replace values. mode emptyOnly leaves filled cells alone.',
	},
	'fields.stopFill': {
		method: 'POST',
		path: '/table/{tableId}/field/{fieldId}/stop-fill',
		query: [],
		riskLevel: 'write',
		description: 'Stop an AI fill that is running on a field.',
		empty: true,
	},
	'views.list': {
		method: 'GET',
		path: '/table/{tableId}/view',
		query: [],
		riskLevel: 'read',
		description: 'List the views of a table.',
		hide: ['*.shareMeta.password'],
	},
	'views.get': {
		method: 'GET',
		path: '/table/{tableId}/view/{viewId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one view with its filter, sort, grouping and columns.',
		hide: ['shareMeta.password'],
	},
	'views.create': {
		method: 'POST',
		path: '/table/{tableId}/view',
		query: [],
		riskLevel: 'write',
		description:
			'Create a view. It starts private to the project: views.share makes a public link.',
		hide: ['shareMeta.password'],
	},
	'views.rename': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/name',
		query: [],
		riskLevel: 'write',
		description: 'Change the name of a view.',
		empty: true,
	},
	'views.setDescription': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/description',
		query: [],
		riskLevel: 'write',
		description: 'Change the description of a view.',
		empty: true,
	},
	'views.setFilter': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/filter',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the filter of a view. null removes it, which shows every record. People who use the view, and a public link to it, see the change at once.',
		empty: true,
	},
	'views.setSort': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/sort',
		query: [],
		riskLevel: 'write',
		description: 'Replace the sort of a view. null removes it.',
		empty: true,
	},
	'views.setGrouping': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/group',
		query: [],
		riskLevel: 'write',
		description: 'Replace the grouping of a view. null removes it.',
		empty: true,
	},
	'views.setColumns': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/column-meta',
		query: [],
		riskLevel: 'destructive',
		description:
			'Show, hide, order or resize fields in a view. A field you make visible also appears on a public link to the view.',
		empty: true,
	},
	'views.setLocked': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/locked',
		query: [],
		riskLevel: 'write',
		description:
			'Lock a view so that others cannot change its setup, or unlock one that someone locked on purpose.',
		empty: true,
	},
	'views.duplicate': {
		method: 'POST',
		path: '/table/{tableId}/view/{viewId}/duplicate',
		query: [],
		riskLevel: 'write',
		description:
			'Copy a view. The copy has no public link, even if the original has one.',
		hide: ['shareMeta.password'],
	},
	'views.share': {
		method: 'POST',
		path: '/table/{tableId}/view/{viewId}/enable-share',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a public link for a view. Anyone with the link can see its records. The page is https://app.teable.ai/share/ followed by the shareId and /view. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'views.updateShare': {
		method: 'PUT',
		path: '/table/{tableId}/view/{viewId}/share-meta',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change what the public link of a view allows. Settings you leave out stay, the password too: the plugin reads them first, because Teable would clear them. Teable can not refuse an outdated change, so two changes at the same moment can undo each other: make one at a time, and look at the result with views.get when others work on the link. includeHiddenField shows hidden fields to anyone with the link. Without a password, anyone with the link can open it. OAuth apps cannot ask for this right, so it needs a personal access token.',
		empty: true,
	},
	'views.refreshShare': {
		method: 'POST',
		path: '/table/{tableId}/view/{viewId}/refresh-share-id',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give the public link of a view a new address. Everyone needs the new link, and the old one should stop working. Check that it does if that is why you change it. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'views.unshare': {
		method: 'POST',
		path: '/table/{tableId}/view/{viewId}/disable-share',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn off the public link of a view. OAuth apps cannot ask for this right, so it needs a personal access token.',
		empty: true,
	},
	'views.delete': {
		method: 'DELETE',
		path: '/table/{tableId}/view/{viewId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a view. The records stay.',
		empty: true,
	},
	'records.list': {
		method: 'GET',
		path: '/table/{tableId}/record',
		query: [
			'projection',
			'cellFormat',
			'fieldKeyType',
			'viewId',
			'filter',
			'filterByTql',
			'search',
			'ignoreViewQuery',
			'orderBy',
			'selectedRecordIds',
			'take',
			'skip',
			'cursor',
		],
		riskLevel: 'read',
		description:
			'List records, filtered, sorted and searched. A filter on a field that does not exist is ignored, so check the field ID before you change or delete what this returns. Page with skip, or with nextCursor from extra. A take of more than 100 is refused for personal access tokens made since September 10, 2026.',
		json: ['filter', 'orderBy'],
		lists: 'brackets',
	},
	'records.get': {
		method: 'GET',
		path: '/table/{tableId}/record/{recordId}',
		query: ['projection', 'cellFormat', 'fieldKeyType'],
		riskLevel: 'read',
		description: 'Read one record.',
		lists: 'brackets',
	},
	'records.create': {
		method: 'POST',
		path: '/table/{tableId}/record',
		query: [],
		riskLevel: 'write',
		description:
			'Add up to 1,000 records. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it.',
	},
	'records.update': {
		method: 'PATCH',
		path: '/table/{tableId}/record/{recordId}',
		query: [],
		riskLevel: 'write',
		description:
			'Change some fields of a record. Fields you leave out keep their values. A list, such as a multiple select or several links, is replaced as a whole. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it.',
	},
	'records.updateMany': {
		method: 'PATCH',
		path: '/table/{tableId}/record',
		query: [],
		riskLevel: 'write',
		description:
			'Change some fields of several records at once. Fields you leave out keep their values. A list, such as a multiple select or several links, is replaced as a whole. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it.',
	},
	'records.upsert': {
		method: 'POST',
		path: '/table/{tableId}/record/upsert',
		query: [],
		riskLevel: 'destructive',
		description:
			'Sync records from another source by a unique field, such as an order number. Records without a match are created. For a match, update overwrites the fields you send, ignore skips it, and error refuses the whole request. If a user field has notifications on, Teable tells each person you put in it, by email too. Automations of the table can run on it.',
	},
	'records.duplicate': {
		method: 'POST',
		path: '/table/{tableId}/record/{recordId}/duplicate',
		query: [],
		riskLevel: 'write',
		description:
			'Copy a record. If a user field has notifications on, Teable tells each person in the copied record, by email too. Automations of the table can run on it.',
	},
	'records.submitForm': {
		method: 'POST',
		path: '/table/{tableId}/record/form-submit',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send in a form view as a person would. It adds a record and runs the automations that wait for the form, which can send messages.',
	},
	'records.clickButton': {
		method: 'POST',
		path: '/table/{tableId}/record/{recordId}/{fieldId}/button-click',
		query: [],
		riskLevel: 'destructive',
		description:
			'Press a button field. It starts the automation behind the button, which can send messages or change data.',
	},
	'records.resetButton': {
		method: 'POST',
		path: '/table/{tableId}/record/{recordId}/{fieldId}/button-reset',
		query: [],
		riskLevel: 'write',
		description:
			'Set the click count of a button field back to zero, so it can be pressed again.',
	},
	'records.fillWithAi': {
		method: 'POST',
		path: '/table/{tableId}/record/{recordId}/{fieldId}/auto-fill',
		query: [],
		riskLevel: 'destructive',
		description:
			'Fill one cell of an AI field. It uses the AI credits of the space and replaces the value.',
	},
	'records.getHistory': {
		method: 'GET',
		path: '/table/{tableId}/record/{recordId}/history',
		query: ['startDate', 'endDate', 'fieldIds', 'createdByIds', 'cursor'],
		riskLevel: 'read',
		description:
			'List the changes of one record with the values before and after. OAuth apps cannot ask for this right, so it needs a personal access token.',
		lists: 'brackets',
	},
	'records.listHistory': {
		method: 'GET',
		path: '/table/{tableId}/record/history',
		query: ['startDate', 'endDate', 'fieldIds', 'createdByIds', 'cursor'],
		riskLevel: 'read',
		description:
			'List the changes of all records in a table with the values before and after. OAuth apps cannot ask for this right, so it needs a personal access token.',
		lists: 'brackets',
	},
	'records.listFieldUsers': {
		method: 'GET',
		path: '/table/{tableId}/record/collaborators',
		query: ['fieldId', 'skip', 'take', 'search'],
		riskLevel: 'read',
		description: 'List the people chosen in a user field across the table.',
	},
	'records.delete': {
		method: 'DELETE',
		path: '/table/{tableId}/record/{recordId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete one record. The Teable reference calls this permanent. trash.listItems shows whether it can still be restored.',
		empty: true,
	},
	'records.deleteMany': {
		method: 'DELETE',
		path: '/table/{tableId}/record',
		query: ['recordIds'],
		riskLevel: 'destructive',
		description:
			'Delete the named records. The Teable reference calls this permanent. trash.listItems shows whether they can still be restored.',
		lists: 'brackets',
		empty: true,
	},
	'totals.get': {
		method: 'GET',
		path: '/table/{tableId}/aggregation',
		query: [
			'viewId',
			'filter',
			'filterByTql',
			'search',
			'ignoreViewQuery',
			'field',
			'groupBy',
		],
		riskLevel: 'read',
		description:
			'Calculate sums, averages, counts and other totals of fields, for the whole table or per group. A filter on a field that does not exist is ignored, and every record counts.',
		json: ['filter', 'groupBy', 'field'],
		lists: 'brackets',
	},
	'totals.countRecords': {
		method: 'GET',
		path: '/table/{tableId}/aggregation/row-count',
		query: ['viewId', 'filter', 'filterByTql', 'search', 'ignoreViewQuery'],
		riskLevel: 'read',
		description:
			'Count the records of a table or view, with a filter if you send one. A filter on a field that does not exist is ignored, and every record counts.',
		json: ['filter'],
		lists: 'brackets',
	},
	'totals.countByGroup': {
		method: 'GET',
		path: '/table/{tableId}/aggregation/group-points',
		query: ['viewId', 'filter', 'search', 'ignoreViewQuery', 'groupBy'],
		riskLevel: 'read',
		description:
			'Count records per group, such as per status. A filter on a field that does not exist is ignored, and every record counts.',
		json: ['filter', 'groupBy'],
		lists: 'brackets',
	},
	'comments.list': {
		method: 'GET',
		path: '/comment/{tableId}/{recordId}/list',
		query: ['take', 'cursor', 'direction'],
		riskLevel: 'read',
		description: 'List the comments on a record.',
	},
	'comments.count': {
		method: 'POST',
		path: '/comment/{tableId}/count',
		query: [],
		riskLevel: 'read',
		description: 'Count the comments on several records.',
	},
	'comments.create': {
		method: 'POST',
		path: '/comment/{tableId}/{recordId}/create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Comment on a record. Teable notifies the people who follow or are mentioned in the comments of the record, by email too if they have that on.',
		empty: true,
	},
	'comments.update': {
		method: 'PATCH',
		path: '/comment/{tableId}/{recordId}/{commentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the text of your own comment. Teable notifies the people who follow or are mentioned in the comments of the record, by email too if they have that on.',
		empty: true,
	},
	'comments.delete': {
		method: 'DELETE',
		path: '/comment/{tableId}/{recordId}/{commentId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete your own comment.',
		empty: true,
	},
	'comments.addReaction': {
		method: 'PATCH',
		path: '/comment/{tableId}/{recordId}/{commentId}/reaction',
		query: [],
		riskLevel: 'destructive',
		description:
			'React to a comment with an emoji. Teable notifies its author.',
		empty: true,
	},
	'comments.removeReaction': {
		method: 'DELETE',
		path: '/comment/{tableId}/{recordId}/{commentId}/reaction',
		query: [],
		riskLevel: 'write',
		description: 'Take back your reaction to a comment.',
		empty: true,
	},
	'comments.follow': {
		method: 'POST',
		path: '/comment/{tableId}/{recordId}/subscribe',
		query: [],
		riskLevel: 'write',
		description: 'Get notified about comments on a record.',
		empty: true,
	},
	'comments.unfollow': {
		method: 'DELETE',
		path: '/comment/{tableId}/{recordId}/subscribe',
		query: [],
		riskLevel: 'write',
		description: 'Stop notifications about comments on a record.',
		empty: true,
	},
	'trash.listItems': {
		method: 'GET',
		path: '/trash/items',
		query: ['resourceId', 'resourceType', 'cursor', 'pageSize'],
		riskLevel: 'read',
		description:
			'List what is in the trash of a project (tables and more) or of a table (records, fields, views).',
	},
	'trash.listRecords': {
		method: 'GET',
		path: '/trash/{trashId}/records',
		query: ['tableId', 'cursor', 'take'],
		riskLevel: 'read',
		description: 'List the deleted records in one trash item.',
	},
	'trash.restore': {
		method: 'POST',
		path: '/trash/restore/{trashId}',
		query: ['tableId'],
		riskLevel: 'destructive',
		description:
			'Put something from the trash back where it was. Restoring brings back its records, links and automations.',
		empty: true,
	},
	'dashboards.list': {
		method: 'GET',
		path: '/base/{baseId}/dashboard',
		query: [],
		riskLevel: 'read',
		description: 'List the dashboards of a project.',
	},
	'dashboards.get': {
		method: 'GET',
		path: '/base/{baseId}/dashboard/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one dashboard with its layout and the charts on it.',
	},
	'dashboards.create': {
		method: 'POST',
		path: '/base/{baseId}/dashboard',
		query: [],
		riskLevel: 'write',
		description: 'Create an empty dashboard.',
	},
	'dashboards.rename': {
		method: 'PATCH',
		path: '/base/{baseId}/dashboard/{dashboardId}/rename',
		query: [],
		riskLevel: 'write',
		description: 'Rename a dashboard.',
	},
	'dashboards.delete': {
		method: 'DELETE',
		path: '/base/{baseId}/dashboard/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a dashboard with its charts. The tables stay.',
		empty: true,
	},
	'automations.list': {
		method: 'GET',
		path: '/base/{baseId}/workflow',
		query: [],
		riskLevel: 'read',
		description:
			'List the automations of a project and whether they are on. The settings of the steps are left out, because they can hold tokens and passwords.',
		hide: ['*.nodes.*.config'],
	},
	'automations.get': {
		method: 'GET',
		path: '/base/{baseId}/workflow/{workflowId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one automation with its steps. The settings of the steps are left out, because they can hold tokens and passwords.',
		hide: ['nodes.*.config'],
	},
	'automations.setActive': {
		method: 'PUT',
		path: '/base/{baseId}/workflow/{workflowId}/active',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn an automation on or off. When it is on it runs by itself and can send messages. Turning it on also publishes its unpublished changes.',
		empty: true,
	},
	'automations.listRuns': {
		method: 'GET',
		path: '/base/{baseId}/workflow/{workflowId}/run',
		query: [
			'status',
			'skip',
			'take',
			'createdTimeStart',
			'createdTimeEnd',
			'cursor',
		],
		riskLevel: 'read',
		description: 'List the runs of an automation, newest first.',
	},
	'automations.getRun': {
		method: 'GET',
		path: '/base/{baseId}/workflow/{workflowId}/run/{runId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the steps of one run with their status, output and error. The input of each step is left out, because it can hold tokens and passwords. An output can hold one too, if the step fetched it.',
		hide: ['*.inputRaw', '*.inputVariables'],
	},
	'automations.rerun': {
		method: 'POST',
		path: '/base/{baseId}/workflow/{workflowId}/run/{runId}/rerun',
		query: [],
		riskLevel: 'destructive',
		description:
			'Run a failed automation run again. Steps such as emails are sent again, unless it starts after them.',
	},
	'automations.delete': {
		method: 'DELETE',
		path: '/base/{baseId}/workflow/{workflowId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an automation.',
		empty: true,
	},
	'routines.list': {
		method: 'GET',
		path: '/base/{baseId}/routine',
		query: [],
		riskLevel: 'read',
		description:
			'List the AI routines of a project with their schedule and status.',
	},
	'routines.get': {
		method: 'GET',
		path: '/base/{baseId}/routine/{routineId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one AI routine.',
	},
	'routines.listRuns': {
		method: 'GET',
		path: '/base/{baseId}/routine/{routineId}/run',
		query: ['status', 'createdTimeStart', 'createdTimeEnd', 'take', 'cursor'],
		riskLevel: 'read',
		description: 'List the runs of an AI routine, newest first.',
	},
	'routines.getRun': {
		method: 'GET',
		path: '/base/{baseId}/routine/{routineId}/run/{runId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one run of an AI routine.',
	},
	'routines.activate': {
		method: 'POST',
		path: '/base/{baseId}/routine/{routineId}/activate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn on an AI routine. It then runs on its schedule, uses AI credits and can change data.',
	},
	'routines.pause': {
		method: 'POST',
		path: '/base/{baseId}/routine/{routineId}/deactivate',
		query: [],
		riskLevel: 'destructive',
		description: 'Pause an AI routine. Its scheduled runs stop.',
	},
	'routines.runNow': {
		method: 'POST',
		path: '/base/{baseId}/routine/{routineId}/run-now',
		query: [],
		riskLevel: 'destructive',
		description:
			'Run an AI routine now. It uses AI credits and can change data.',
	},
	'spaces.list': {
		method: 'GET',
		path: '/space',
		query: [],
		riskLevel: 'read',
		description:
			'List the spaces the account belongs to. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'spaces.search': {
		method: 'GET',
		path: '/space/{spaceId}/search',
		query: ['search', 'type', 'pageSize', 'cursor'],
		riskLevel: 'read',
		description:
			'Find projects, tables, views, fields, records and automations by name in a space. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'spaces.listCollaborators': {
		method: 'GET',
		path: '/space/{spaceId}/collaborators',
		query: ['skip', 'take', 'search', 'type'],
		riskLevel: 'read',
		description:
			'List the people and departments of a space with their roles. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'spaces.create': {
		method: 'POST',
		path: '/space',
		query: [],
		riskLevel: 'write',
		description:
			'Create a space. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'spaces.rename': {
		method: 'PATCH',
		path: '/space/{spaceId}',
		query: [],
		riskLevel: 'write',
		description:
			'Rename a space. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'spaces.invite': {
		method: 'POST',
		path: '/space/{spaceId}/invitation/email',
		query: [],
		riskLevel: 'destructive',
		description:
			'Invite people to a space by email. They get access to all its projects, and a new seat can cost money. OAuth apps cannot ask for this right, so it needs a personal access token.',
	},
	'spaces.setRole': {
		method: 'PATCH',
		path: '/space/{spaceId}/collaborators',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the role of a person or department in a space. OAuth apps cannot ask for this right, so it needs a personal access token.',
		empty: true,
	},
	'spaces.removeCollaborator': {
		method: 'DELETE',
		path: '/space/{spaceId}/collaborators',
		query: ['principalId', 'principalType'],
		riskLevel: 'destructive',
		description:
			'Take a person or department out of a space. They lose access to its projects. OAuth apps cannot ask for this right, so it needs a personal access token.',
		empty: true,
	},
	'spaces.delete': {
		method: 'DELETE',
		path: '/space/{spaceId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a space with all its projects to the trash. OAuth apps cannot ask for this right, so it needs a personal access token.',
		empty: true,
	},
	'notifications.send': {
		method: 'POST',
		path: '/notifications',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an in-app notification to the person who signed in. It works for OAuth apps only.',
	},
} as const satisfies Record<string, Route>;
