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
		path: '/partner_api/v1/me',
		query: [],
		riskLevel: 'read',
		description:
			'Read which team member this connection acts as, with the scopes and expiry of its access.',
		lists: 'brackets',
	},
	'requests.list': {
		method: 'GET',
		path: '/partner_api/v1/requests',
		query: [
			'limit',
			'offset',
			'q',
			'q_by',
			'filter_by_statuses',
			'filter_by_due_from',
			'filter_by_due_to',
			'filter_by_published_from',
			'filter_by_published_to',
			'filter_by_updated_from',
			'filter_by_updated_to',
			'sort_by',
			'sort_direction',
			'expand',
		],
		riskLevel: 'read',
		description:
			'List requests, the forms that collect answers and files from clients.',
		lists: 'brackets',
		rename: {
			filter_by_statuses: 'filter_by[statuses]',
			filter_by_due_from: 'filter_by[due_from]',
			filter_by_due_to: 'filter_by[due_to]',
			filter_by_published_from: 'filter_by[published_from]',
			filter_by_published_to: 'filter_by[published_to]',
			filter_by_updated_from: 'filter_by[updated_from]',
			filter_by_updated_to: 'filter_by[updated_to]',
		},
	},
	'requests.get': {
		method: 'GET',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one request with its clients and pages. While build_status is building, read it again after about 10 seconds.',
		lists: 'brackets',
	},
	'requests.getPage': {
		method: 'GET',
		path: '/partner_api/v1/requests/{request_id}/pages/{page_id}',
		query: ['include_internal_fields'],
		riskLevel: 'read',
		description:
			'Read one page of a request with its sections, fields and answers. The address of an uploaded file can keep working for anyone who has it, so do not pass it on.',
		lists: 'brackets',
	},
	'requests.create': {
		method: 'POST',
		path: '/partner_api/v1/requests',
		query: [],
		riskLevel: 'write',
		description:
			'Create a draft request from a template or from your own pages. The client sees nothing until requests.publish. It is built in the background: read it with requests.get.',
		lists: 'brackets',
		fixed: { status: 'draft' },
	},
	'requests.duplicate': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/duplicate',
		query: [],
		riskLevel: 'write',
		description:
			'Copy a request into a new draft with its pages, fields and clients. Nothing is sent. Signatures and answers of restricted fields are not copied.',
		lists: 'brackets',
	},
	'requests.update': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, folder, board column or instructions of a request. A published request shows the client the new name and instructions.',
		lists: 'brackets',
	},
	'requests.setOwner': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make another team member the owner of a request. They get its notifications, and the reminder emails to the client come from them.',
		lists: 'brackets',
	},
	'requests.setSchedule': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the due date of a request, whether the client loses access after it, and which reminder schedule emails the client. null as communication_template_id stops the reminders.',
		lists: 'brackets',
	},
	'requests.setClients': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the clients of a request. Clients you leave out lose access. New ones can see its answers.',
		lists: 'brackets',
	},
	'requests.setLinkAccess': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decide whether anyone with the link can open a request without signing in, and whether it asks for a PIN. Without a PIN or a sign-in, whoever has the link can read and answer everything as the client.',
		lists: 'brackets',
	},
	'requests.publish': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a request. Its clients get access, and an email if it has a reminder schedule. It counts towards the limit of the plan.',
		lists: 'brackets',
		fixed: { status: 'published' },
	},
	'requests.unpublish': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set a request back to draft. The client may lose access until you publish it again.',
		lists: 'brackets',
		fixed: { status: 'draft' },
	},
	'requests.complete': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark a request as completed. The link of the client stops working, and integrations of the company can run on it.',
		lists: 'brackets',
		fixed: { status: 'completed' },
	},
	'requests.archive': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Archive a request. The link of the client stops working, and only the status can be changed after that. requests.unpublish brings it back as a draft.',
		lists: 'brackets',
		fixed: { status: 'archived' },
	},
	'requests.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/requests/{request_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a request with its answers and files.',
		lists: 'brackets',
		empty: true,
	},
	'requests.addPage': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/pages',
		query: [],
		riskLevel: 'write',
		description:
			'Add a page to a request, empty or from a page template. The client sees it if the request is published.',
		lists: 'brackets',
	},
	'requests.addSection': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/pages/{page_id}/sections',
		query: [],
		riskLevel: 'write',
		description:
			'Add a section to a page of a request, empty or from a section template. The client sees it if the request is published.',
		lists: 'brackets',
	},
	'review.approveRequest': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/approve_all_submitted_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve every submitted answer in a request. The client can see the result, and integrations of the company can run on it.',
		lists: 'brackets',
		empty: true,
	},
	'review.submitRequest': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/submit_all_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Hand in the answers of a request for review, as the client would. The client can see the result, and integrations of the company can run on it.',
		lists: 'brackets',
		empty: true,
	},
	'review.approvePage': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/pages/{page_id}/approve_all_submitted_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve every submitted answer in a page. The client can see the result, and integrations of the company can run on it.',
		lists: 'brackets',
		empty: true,
	},
	'review.submitPage': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/pages/{page_id}/submit_all_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Hand in the answers of a page for review, as the client would. The client can see the result, and integrations of the company can run on it.',
		lists: 'brackets',
		empty: true,
	},
	'review.approveSection': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/sections/{section_id}/approve_all_submitted_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve every submitted answer in a section. The client can see the result, and integrations of the company can run on it.',
		lists: 'brackets',
		empty: true,
	},
	'review.submitSection': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/sections/{section_id}/submit_all_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Hand in the answers of a section for review, as the client would. The client can see the result, and integrations of the company can run on it.',
		lists: 'brackets',
		empty: true,
	},
	'review.setFieldStatus': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/review',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve the answer to a field, or send it back. redo asks the client to do it again and shows them the comment. Approving or redo can notify the client. Going back from done to redo or todo can unlock the request and make signatures invalid, also those in other fields.',
		lists: 'brackets',
	},
	'requests.runIntegrations': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/run_integration_actions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Run the integrations of a request now, such as sending its files to a drive. It can create clients and files in other apps.',
		lists: 'brackets',
		empty: true,
	},
	'requestFields.create': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/sections/{section_id}/fields',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to the end of a section of a request. The client sees it if the request is published.',
		lists: 'brackets',
	},
	'requestFields.update': {
		method: 'PATCH',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a field of a request. What you leave out stays. The client sees it if the request is published.',
		lists: 'brackets',
	},
	'requestFields.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a field of a request. Content Snare refuses to rename or remove one that answers or conditions use.',
		lists: 'brackets',
	},
	'requestFields.setAccess': {
		method: 'PATCH',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decide whether the client sees a field of a request, and whether its answers are restricted in the team. internal false shows it to the client.',
		lists: 'brackets',
	},
	'requestFields.setAnswers': {
		method: 'PUT',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/answers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace every answer of a field in a request with this list. Answers you leave out are deleted with their comments. An empty list clears the field.',
		lists: 'brackets',
	},
	'requestFields.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a field of a request. If it holds answers, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'requestColumns.create': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/columns',
		query: [],
		riskLevel: 'write',
		description:
			'Add a column to a table field of a request. The client sees it if the request is published.',
		lists: 'brackets',
	},
	'requestColumns.update': {
		method: 'PATCH',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a column of a table field of a request. The client sees it if the request is published.',
		lists: 'brackets',
	},
	'requestColumns.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a table column of a request. Content Snare refuses to rename or remove one that answers use.',
		lists: 'brackets',
	},
	'requestColumns.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/columns/{column_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a column of a table field of a request. If it holds values, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'requestTemplateFields.create': {
		method: 'POST',
		path: '/partner_api/v1/request_templates/{template_id}/sections/{section_id}/fields',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to the end of a section of a request template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'requestTemplateFields.update': {
		method: 'PATCH',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a field of a request template. What you leave out stays. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'requestTemplateFields.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a field of a request template. Content Snare refuses to rename or remove one that answers or conditions use.',
		lists: 'brackets',
	},
	'requestTemplateFields.setAccess': {
		method: 'PATCH',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decide whether the client sees a field of a request template, and whether its answers are restricted in the team. internal false shows it to the client.',
		lists: 'brackets',
	},
	'requestTemplateFields.setAnswers': {
		method: 'PUT',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}/answers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace every answer of a field in a request template with this list. Answers you leave out are deleted with their comments. An empty list clears the field.',
		lists: 'brackets',
	},
	'requestTemplateFields.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a field of a request template. If it holds answers, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'requestTemplateColumns.create': {
		method: 'POST',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}/columns',
		query: [],
		riskLevel: 'write',
		description:
			'Add a column to a table field of a request template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'requestTemplateColumns.update': {
		method: 'PATCH',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a column of a table field of a request template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'requestTemplateColumns.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a table column of a request template. Content Snare refuses to rename or remove one that answers use.',
		lists: 'brackets',
	},
	'requestTemplateColumns.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/request_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a column of a table field of a request template. If it holds values, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'pageTemplateFields.create': {
		method: 'POST',
		path: '/partner_api/v1/page_templates/{template_id}/sections/{section_id}/fields',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to the end of a section of a page template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'pageTemplateFields.update': {
		method: 'PATCH',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a field of a page template. What you leave out stays. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'pageTemplateFields.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a field of a page template. Content Snare refuses to rename or remove one that answers or conditions use.',
		lists: 'brackets',
	},
	'pageTemplateFields.setAccess': {
		method: 'PATCH',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decide whether the client sees a field of a page template, and whether its answers are restricted in the team. internal false shows it to the client.',
		lists: 'brackets',
	},
	'pageTemplateFields.setAnswers': {
		method: 'PUT',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}/answers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace every answer of a field in a page template with this list. Answers you leave out are deleted with their comments. An empty list clears the field.',
		lists: 'brackets',
	},
	'pageTemplateFields.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a field of a page template. If it holds answers, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'pageTemplateColumns.create': {
		method: 'POST',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}/columns',
		query: [],
		riskLevel: 'write',
		description:
			'Add a column to a table field of a page template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'pageTemplateColumns.update': {
		method: 'PATCH',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a column of a table field of a page template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'pageTemplateColumns.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a table column of a page template. Content Snare refuses to rename or remove one that answers use.',
		lists: 'brackets',
	},
	'pageTemplateColumns.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/page_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a column of a table field of a page template. If it holds values, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'sectionTemplateFields.create': {
		method: 'POST',
		path: '/partner_api/v1/section_templates/{template_id}/fields',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field to the end of a section of a section template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'sectionTemplateFields.update': {
		method: 'PATCH',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a field of a section template. What you leave out stays. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'sectionTemplateFields.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a field of a section template. Content Snare refuses to rename or remove one that answers or conditions use.',
		lists: 'brackets',
	},
	'sectionTemplateFields.setAccess': {
		method: 'PATCH',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decide whether the client sees a field of a section template, and whether its answers are restricted in the team. internal false shows it to the client.',
		lists: 'brackets',
	},
	'sectionTemplateFields.setAnswers': {
		method: 'PUT',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}/answers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace every answer of a field in a section template with this list. Answers you leave out are deleted with their comments. An empty list clears the field.',
		lists: 'brackets',
	},
	'sectionTemplateFields.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a field of a section template. If it holds answers, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'sectionTemplateColumns.create': {
		method: 'POST',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}/columns',
		query: [],
		riskLevel: 'write',
		description:
			'Add a column to a table field of a section template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'sectionTemplateColumns.update': {
		method: 'PATCH',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a column of a table field of a section template. Requests made before keep their fields.',
		lists: 'brackets',
	},
	'sectionTemplateColumns.changeOptions': {
		method: 'PATCH',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add, rename, move or remove choices of a table column of a section template. Content Snare refuses to rename or remove one that answers use.',
		lists: 'brackets',
	},
	'sectionTemplateColumns.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/section_templates/{template_id}/fields/{field_id}/columns/{column_id}',
		query: ['force'],
		riskLevel: 'destructive',
		description:
			'Delete a column of a table field of a section template. If it holds values, Content Snare refuses unless force is true, and then deletes them too.',
		lists: 'brackets',
		empty: true,
	},
	'comments.list': {
		method: 'GET',
		path: '/partner_api/v1/requests/{request_id}/comments',
		query: ['field_id', 'unread', 'from', 'to', 'limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List the comments of a request, newest first: from clients, internal notes and requests to redo.',
		lists: 'brackets',
	},
	'comments.listUnread': {
		method: 'GET',
		path: '/partner_api/v1/comments/unread',
		query: ['days', 'limit', 'cursor', 'client_id'],
		riskLevel: 'read',
		description:
			'List the comments this team member has not read, for the last 3 days or up to 90.',
		lists: 'brackets',
	},
	'comments.reply': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/comments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a comment to the client on a field. Content Snare notifies them. It also marks the earlier comments of the field as read.',
		lists: 'brackets',
	},
	'comments.addNote': {
		method: 'POST',
		path: '/partner_api/v1/requests/{request_id}/fields/{field_id}/comments',
		query: [],
		riskLevel: 'write',
		description:
			'Write a note for the team on a field. The client does not see it. It also marks the earlier comments of the field as read.',
		lists: 'brackets',
	},
	'comments.markRead': {
		method: 'PUT',
		path: '/partner_api/v1/comments/read',
		query: [],
		riskLevel: 'write',
		description: 'Mark comments as read for this team member.',
		lists: 'brackets',
		empty: true,
	},
	'comments.markAllRead': {
		method: 'PUT',
		path: '/partner_api/v1/comments/read_all',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark every comment of the company as read for this team member. The API cannot mark them as unread again.',
		lists: 'brackets',
		empty: true,
	},
	'clients.list': {
		method: 'GET',
		path: '/partner_api/v1/clients',
		query: [
			'limit',
			'offset',
			'include_external',
			'q',
			'q_by',
			'filter_by_email',
			'filter_by_full_name',
			'filter_by_phone',
			'sort_by',
			'sort_direction',
		],
		riskLevel: 'read',
		description: 'List the clients of the company.',
		lists: 'brackets',
		rename: {
			filter_by_email: 'filter_by[email]',
			filter_by_full_name: 'filter_by[full_name]',
			filter_by_phone: 'filter_by[phone]',
		},
	},
	'clients.get': {
		method: 'GET',
		path: '/partner_api/v1/clients/{client_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one client.',
		lists: 'brackets',
	},
	'clients.create': {
		method: 'POST',
		path: '/partner_api/v1/clients',
		query: [],
		riskLevel: 'write',
		description: 'Add a client. Send full_name, or first_name and last_name.',
		lists: 'brackets',
	},
	'clients.update': {
		method: 'PUT',
		path: '/partner_api/v1/clients/{client_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, phone or language of a client. What you leave out stays.',
		lists: 'brackets',
	},
	'clients.setCompanies': {
		method: 'PUT',
		path: '/partner_api/v1/clients/{client_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the companies a client belongs to with this list. With remove on every item, only those are taken off and the others stay.',
		lists: 'brackets',
	},
	'clients.changeEmail': {
		method: 'PUT',
		path: '/partner_api/v1/clients/{client_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the email address of a client. They sign in with it, and requests go to it.',
		lists: 'brackets',
	},
	'clients.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/clients/{client_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a client.',
		lists: 'brackets',
		empty: true,
	},
	'clientCompanies.list': {
		method: 'GET',
		path: '/partner_api/v1/client_companies',
		query: ['limit', 'offset', 'q', 'q_by', 'sort_by', 'sort_direction'],
		riskLevel: 'read',
		description: 'List the companies of the clients.',
		lists: 'brackets',
	},
	'requestTemplates.list': {
		method: 'GET',
		path: '/partner_api/v1/request_templates',
		query: ['limit', 'offset', 'filter_by_source'],
		riskLevel: 'read',
		description: 'List the request templates, oldest first.',
		lists: 'brackets',
		rename: { filter_by_source: 'filter_by[source]' },
	},
	'requestTemplates.get': {
		method: 'GET',
		path: '/partner_api/v1/request_templates/{template_id}',
		query: ['include_internal_fields'],
		riskLevel: 'read',
		description: 'Read one request template with its fields.',
		lists: 'brackets',
	},
	'pageTemplates.list': {
		method: 'GET',
		path: '/partner_api/v1/page_templates',
		query: ['limit', 'offset', 'filter_by_source'],
		riskLevel: 'read',
		description: 'List the page templates, oldest first.',
		lists: 'brackets',
		rename: { filter_by_source: 'filter_by[source]' },
	},
	'pageTemplates.get': {
		method: 'GET',
		path: '/partner_api/v1/page_templates/{template_id}',
		query: ['include_internal_fields'],
		riskLevel: 'read',
		description: 'Read one page template with its fields.',
		lists: 'brackets',
	},
	'sectionTemplates.list': {
		method: 'GET',
		path: '/partner_api/v1/section_templates',
		query: ['limit', 'offset', 'filter_by_source'],
		riskLevel: 'read',
		description: 'List the section templates, oldest first.',
		lists: 'brackets',
		rename: { filter_by_source: 'filter_by[source]' },
	},
	'sectionTemplates.get': {
		method: 'GET',
		path: '/partner_api/v1/section_templates/{template_id}',
		query: ['include_internal_fields'],
		riskLevel: 'read',
		description: 'Read one section template with its fields.',
		lists: 'brackets',
	},
	'requestTemplates.create': {
		method: 'POST',
		path: '/partner_api/v1/request_templates',
		query: [],
		riskLevel: 'write',
		description: 'Make a template from a request that is built.',
		lists: 'brackets',
	},
	'requestTemplates.share': {
		method: 'POST',
		path: '/partner_api/v1/request_templates/{template_id}/share',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a public link to a request template. Anyone with the link can see it.',
		lists: 'brackets',
	},
	'communicationSchedules.list': {
		method: 'GET',
		path: '/partner_api/v1/communication_templates',
		query: ['limit', 'offset', 'filter_by_source'],
		riskLevel: 'read',
		description: 'List the schedules that email reminders to clients.',
		lists: 'brackets',
		rename: { filter_by_source: 'filter_by[source]' },
	},
	'folders.list': {
		method: 'GET',
		path: '/partner_api/v1/folders',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the folders for requests.',
		lists: 'brackets',
	},
	'boardColumns.list': {
		method: 'GET',
		path: '/partner_api/v1/board_columns',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the columns of the board.',
		lists: 'brackets',
	},
	'activities.list': {
		method: 'GET',
		path: '/partner_api/v1/activities',
		query: ['request_id', 'event_names', 'from', 'to', 'q', 'limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List what happened in the requests of the company, newest first. next_cursor gives the next page.',
		lists: 'brackets',
	},
	'teamMembers.list': {
		method: 'GET',
		path: '/partner_api/v1/team_members',
		query: ['limit', 'offset', 'q', 'q_by', 'sort_by', 'sort_direction'],
		riskLevel: 'read',
		description: 'List the team members with their roles.',
		lists: 'brackets',
	},
	'teamMembers.get': {
		method: 'GET',
		path: '/partner_api/v1/team_members/{member_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one team member.',
		lists: 'brackets',
	},
	'teamMembers.invite': {
		method: 'POST',
		path: '/partner_api/v1/team_members',
		query: [],
		riskLevel: 'destructive',
		description:
			'Invite someone to the team by email and give them a role. It can use a paid seat.',
		lists: 'brackets',
	},
	'teamMembers.update': {
		method: 'PUT',
		path: '/partner_api/v1/team_members/{member_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the role of a team member, or turn their access on or off.',
		lists: 'brackets',
	},
	'teamMembers.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/team_members/{member_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take someone out of the team.',
		lists: 'brackets',
		empty: true,
	},
	'webhooks.list': {
		method: 'GET',
		path: '/partner_api/v1/webhooks',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the webhooks of the company. Only the host of each address shows, because the rest can hold a key.',
		lists: 'brackets',
		maskUrls: ['results.*.url', 'url'],
	},
	'webhooks.get': {
		method: 'GET',
		path: '/partner_api/v1/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one webhook. Only the host of its address shows, because the rest can hold a key.',
		lists: 'brackets',
		maskUrls: ['results.*.url', 'url'],
	},
	'webhooks.getExamples': {
		method: 'POST',
		path: '/partner_api/v1/webhooks/test',
		query: [],
		riskLevel: 'read',
		description:
			'Read example payloads of an event. Nothing is sent. They can hold real data of the company. Of a webhook address only the host shows.',
		lists: 'brackets',
		maskUrls: ['*.webhook_url'],
	},
	'webhooks.create': {
		method: 'POST',
		path: '/partner_api/v1/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events of the company to an address of yours. Names and answers go to it from then on. Content Snare does not sign them.',
		lists: 'brackets',
		maskUrls: ['results.*.url', 'url'],
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/partner_api/v1/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the address or events of a webhook, or turn it on or off. A new address never gets restricted answers: include_confidential_content false turns them off for this webhook.',
		lists: 'brackets',
		maskUrls: ['results.*.url', 'url'],
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/partner_api/v1/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook.',
		lists: 'brackets',
		empty: true,
	},
} as const satisfies Record<string, Route>;
