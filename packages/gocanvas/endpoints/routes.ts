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
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Paging comes in the headers. It is returned beside the items. */
	paged?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/me',
		query: [],
		riskLevel: 'read',
		description:
			'Read the user this connection acts as, with their company and default department.',
	},
	'account.getCapabilities': {
		method: 'GET',
		path: '/me/capabilities',
		query: [],
		riskLevel: 'read',
		description:
			'Read which GoCanvas features the company and the user have, such as dispatch, workflow and departments.',
	},
	'customers.list': {
		method: 'GET',
		path: '/customers',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the customers. Customers, projects and sites belong to the project management view of GoCanvas. Up to 100 a page.',
		paged: true,
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{customer_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one customer.',
	},
	'customers.create': {
		method: 'POST',
		path: '/customers',
		query: [],
		riskLevel: 'write',
		description: 'Add a customer, a person or a business.',
	},
	'customers.update': {
		method: 'PATCH',
		path: '/customers/{customer_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a customer, or link sites to it. Send the customer_type with every change.',
	},
	'customers.delete': {
		method: 'DELETE',
		path: '/customers/{customer_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a customer. GoCanvas keeps the data and only hides it, unless hard_delete is true.',
	},
	'departments.list': {
		method: 'GET',
		path: '/departments',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the departments of the company. Up to 100 a page.',
		paged: true,
	},
	'departments.create': {
		method: 'POST',
		path: '/departments',
		query: [],
		riskLevel: 'write',
		description:
			'Create a department. The name has at most 100 characters, and emoji are refused.',
	},
	'departments.listUsers': {
		method: 'GET',
		path: '/departments/{department_id}/users',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the users of a department with their role in it. Up to 100 a page.',
		paged: true,
	},
	'departments.addUser': {
		method: 'POST',
		path: '/departments/{department_id}/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a user a role in a department, or change the role they have there. It decides what they can see and do.',
	},
	'dispatches.list': {
		method: 'GET',
		path: '/dispatches',
		query: [
			'user_id',
			'department_id',
			'form_id',
			'project_id',
			'status',
			'start_date',
			'end_date',
			'scheduled_start_date',
			'scheduled_end_date',
			'page',
		],
		riskLevel: 'read',
		description:
			'List dispatches, the pre-filled forms sent to people in the field. Name a user, a department or a form. Up to 100 a page.',
		paged: true,
	},
	'dispatches.get': {
		method: 'GET',
		path: '/dispatches/{dispatch_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one dispatch with its pre-filled answers.',
	},
	'dispatches.create': {
		method: 'POST',
		path: '/dispatches',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a pre-filled form to someone, now, at a set time or on a repeating schedule. It appears on their phone. Photos and files cannot be pre-filled.',
	},
	'dispatches.markReceived': {
		method: 'PATCH',
		path: '/dispatches/{dispatch_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Confirm that you received a dispatch that is assigned to you.',
		fixed: { status: 'received' },
	},
	'dispatches.delete': {
		method: 'DELETE',
		path: '/dispatches/{dispatch_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a dispatch, so it leaves the phone of the person who has it. GoCanvas keeps the data and only hides it, unless hard_delete is true.',
	},
	'forms.list': {
		method: 'GET',
		path: '/forms',
		query: ['assigned', 'page'],
		riskLevel: 'read',
		description:
			'List the forms you can use. People who manage forms see all of them, others only the ones assigned to them. Up to 100 a page.',
		paged: true,
	},
	'forms.get': {
		method: 'GET',
		path: '/forms/{form_id}',
		query: ['format', 'version'],
		riskLevel: 'read',
		description:
			'Read a form with its fields. minimal lists just the fields with the entry IDs that answers need, nested is the full definition. Each published version has its own ID: pass version published with the root_version_id to get the current one.',
	},
	'forms.getBasicPdf': {
		method: 'GET',
		path: '/forms/{form_id}/basic_pdf',
		query: [],
		riskLevel: 'read',
		description:
			'Read the source PDF of a basic form with its layout, as forms.create and forms.update take it. The PDF comes as base64 and can be large.',
	},
	'forms.create': {
		method: 'POST',
		path: '/forms',
		query: [],
		riskLevel: 'write',
		description:
			'Create a form that stays unpublished. The easiest start is another form: take the sections that forms.get returns with format nested, change them, and leave out its id, type and version. forms.update publishes it.',
		fixed: { status: 'new' },
	},
	'forms.update': {
		method: 'POST',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Save a new version of a form, publish it or archive it. Send the name, the status and all sections that forms.get returns with format nested, with your changes, and leave out its id, type and version. Publishing archives the version people use now, and a pdf replaces the one of a basic form.',
	},
	'forms.delete': {
		method: 'DELETE',
		path: '/forms/{form_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a form. GoCanvas keeps the data and only hides it, unless hard_delete is true. A hard delete also removes its assignments, department shares, workflows, integrations and custom PDFs.',
	},
	'forms.listAssignedUsers': {
		method: 'GET',
		path: '/forms/{form_id}/assigned_users',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the users a form is assigned to. Up to 100 a page.',
		paged: true,
	},
	'forms.assignUser': {
		method: 'POST',
		path: '/forms/{form_id}/assigned_users',
		query: [],
		riskLevel: 'destructive',
		description: 'Assign a form to a user, so they can fill it in.',
	},
	'forms.unassignUser': {
		method: 'DELETE',
		path: '/forms/{form_id}/assigned_users/{user_id}',
		query: ['department_id'],
		riskLevel: 'destructive',
		description:
			'Take a form away from a user. They can still finish submissions they hold.',
	},
	'forms.listSharedDepartments': {
		method: 'GET',
		path: '/forms/{form_id}/shared_departments',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the departments a form is shared with. Up to 100 a page.',
		paged: true,
	},
	'forms.shareWithDepartments': {
		method: 'POST',
		path: '/forms/{form_id}/shared_departments',
		query: [],
		riskLevel: 'destructive',
		description: 'Share a form with departments, up to 50 at once.',
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		query: ['department_id', 'page'],
		riskLevel: 'read',
		description:
			'List the user groups of a department, or of your default one. Up to 100 a page.',
		paged: true,
	},
	'groups.get': {
		method: 'GET',
		path: '/groups/{group_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a group with its members and the forms assigned to it.',
	},
	'groups.create': {
		method: 'POST',
		path: '/groups',
		query: [],
		riskLevel: 'write',
		description:
			'Create an empty group in a department. Add people with groups.addUser and forms with groups.assignForm.',
	},
	'groups.updateDetails': {
		method: 'PATCH',
		path: '/groups/{group_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a group or change its description.',
	},
	'groups.replaceAssignments': {
		method: 'PATCH',
		path: '/groups/{group_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all members or all forms of a group. The list you send replaces the old one, and an empty list removes everyone or every form. A list you leave out stays.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/groups/{group_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a group for good. Its members lose the forms they had through it.',
	},
	'groups.assignForm': {
		method: 'POST',
		path: '/groups/{group_id}/forms',
		query: [],
		riskLevel: 'destructive',
		description: 'Assign a form to everyone in a group.',
	},
	'groups.removeForm': {
		method: 'DELETE',
		path: '/groups/{group_id}/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a form away from a group.',
	},
	'groups.addUser': {
		method: 'POST',
		path: '/groups/{group_id}/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a user to a group by ID or by email. They get the forms of the group.',
	},
	'groups.removeUser': {
		method: 'DELETE',
		path: '/groups/{group_id}/users/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a user out of a group. They lose the forms they had through it.',
	},
	'locations.list': {
		method: 'GET',
		path: '/tracker/locations',
		query: ['user_id', 'start_date', 'end_date', 'use_created_at', 'page'],
		riskLevel: 'read',
		description:
			'List where GoCanvas Tracker recorded people over at most seven days, for one user or the whole company. Up to 100 a page.',
		paged: true,
	},
	'projects.list': {
		method: 'GET',
		path: '/projects',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the projects. Customers, projects and sites belong to the project management view of GoCanvas. Up to 100 a page.',
		paged: true,
	},
	'projects.get': {
		method: 'GET',
		path: '/projects/{project_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one project.',
	},
	'projects.create': {
		method: 'POST',
		path: '/projects',
		query: [],
		riskLevel: 'write',
		description:
			'Create a project, for a customer and one of its sites if you like.',
	},
	'projects.update': {
		method: 'PATCH',
		path: '/projects/{project_id}',
		query: [],
		riskLevel: 'write',
		description: 'Change a project. Send its name with every change.',
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/projects/{project_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a project. GoCanvas keeps the data and only hides it, unless hard_delete is true.',
	},
	'referenceData.list': {
		method: 'GET',
		path: '/reference_data',
		query: ['department_id', 'assigned', 'page'],
		riskLevel: 'read',
		description:
			'List the reference data tables that fill dropdowns in forms, of a department or of your default one. Up to 100 a page.',
		paged: true,
	},
	'referenceData.get': {
		method: 'GET',
		path: '/reference_data/{reference_data_id}',
		query: ['format', 'columns'],
		riskLevel: 'read',
		description:
			'Read a table with its rows. rows_with_index adds gc_row_index, which referenceData.updateRows and deleteRows need. columns picks columns by number, from 0.',
		lists: 'brackets',
	},
	'referenceData.create': {
		method: 'POST',
		path: '/reference_data',
		query: [],
		riskLevel: 'write',
		description: 'Create a table that forms can use. Its name must be new.',
	},
	'referenceData.updateRows': {
		method: 'PATCH',
		path: '/reference_data/{reference_data_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change or add rows of a table. Forms that use it show the new values. Send all headers, gc_row_index included: a row with the index of a saved one replaces it, and a row with an empty index is added. Emptying a saved row is refused: use referenceData.deleteRows.',
	},
	'referenceData.deleteRows': {
		method: 'PATCH',
		path: '/reference_data/{reference_data_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete rows of a table by their gc_row_index. The rows after them get new indexes, so read the table again before the next change.',
	},
	'referenceImages.list': {
		method: 'GET',
		path: '/reference_images',
		query: ['form_id', 'page'],
		riskLevel: 'read',
		description:
			'List the images that your assigned forms use. Up to 100 a page.',
		paged: true,
	},
	'reports.list': {
		method: 'GET',
		path: '/forms/{form_id}/reports',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the report layouts of a form. submissions.downloadReport takes their IDs. Up to 100 a page.',
		paged: true,
	},
	'reports.get': {
		method: 'GET',
		path: '/forms/{form_id}/reports/{report_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one report layout of a form with its definition.',
	},
	'sites.list': {
		method: 'GET',
		path: '/sites',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the sites where work is done. Customers, projects and sites belong to the project management view of GoCanvas. Up to 100 a page.',
		paged: true,
	},
	'sites.get': {
		method: 'GET',
		path: '/sites/{site_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one site.',
	},
	'sites.create': {
		method: 'POST',
		path: '/sites',
		query: [],
		riskLevel: 'write',
		description: 'Add a site, for a customer if you like.',
	},
	'sites.update': {
		method: 'PATCH',
		path: '/sites/{site_id}',
		query: [],
		riskLevel: 'write',
		description: 'Change a site. Send its name with every change.',
	},
	'sites.delete': {
		method: 'DELETE',
		path: '/sites/{site_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a site. GoCanvas keeps the data and only hides it, unless hard_delete is true.',
	},
	'submissions.list': {
		method: 'GET',
		path: '/submissions',
		query: [
			'form_id',
			'user_id',
			'user_email',
			'department_id',
			'status',
			'hand_off',
			'custom_status',
			'start_date',
			'end_date',
			'page',
		],
		riskLevel: 'read',
		description:
			'List filled-in forms by form or by user. Without a status you get the completed ones, and without a department those of your default one. Up to 100 a page.',
		paged: true,
	},
	'submissions.get': {
		method: 'GET',
		path: '/submissions/{submission_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read a submission with all its answers. A photo or file shows only that it is there: submissions.downloadValue gets it with the id of the response.',
	},
	'submissions.listRevisions': {
		method: 'GET',
		path: '/submissions/{submission_id}/revisions',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the changes made to a submission after it was sent, newest first. Up to 100 a page.',
		paged: true,
	},
	'submissions.listDrafts': {
		method: 'GET',
		path: '/submissions/cloud_saves',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List your own drafts that are saved to the cloud, newest first. Up to 100 a page.',
		paged: true,
	},
	'submissions.listUploads': {
		method: 'GET',
		path: '/submissions/{submission_id}/values',
		query: ['page'],
		riskLevel: 'read',
		description:
			'See which photos and files of a submission have arrived. missing means submissions.uploadFile still has to send it. Up to 100 a page.',
		paged: true,
	},
	'submissions.saveNewDraft': {
		method: 'POST',
		path: '/submissions',
		query: [],
		riskLevel: 'write',
		description:
			'Start a submission and keep it as your own draft. submissions.update finishes it. For a photo or file, put a content_guid on the response and send the file with submissions.uploadFile.',
		fixed: { finalize: false },
	},
	'submissions.create': {
		method: 'POST',
		path: '/submissions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Fill in a form and send it. That can start its workflow, its webhooks and its emails, and recipients get a copy. You must be assigned to the form. For a photo or file, put a content_guid on the response and send the file with submissions.uploadFile.',
	},
	'submissions.saveDraft': {
		method: 'PATCH',
		path: '/submissions/{submission_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Save answers in a submission and keep it a draft. An answer sent without a value is cleared, and a photo or file sent without its content_guid is deleted for good, unless you send updated false. It also brings back a deleted submission. GoCanvas does not say what happens to one that was finished before.',
		fixed: { finalize: false },
	},
	'submissions.update': {
		method: 'PATCH',
		path: '/submissions/{submission_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change answers of a submission and finish it. This sends a draft, and it brings back a deleted submission. Answers you leave out stay, an empty value clears one, and delete removes it. A photo or file sent without its content_guid is deleted for good, unless you send updated false. submissions.saveDraft keeps a draft.',
	},
	'submissions.replace': {
		method: 'PUT',
		path: '/submissions/{submission_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all answers of a submission. Every answer you leave out is deleted with its photo or file. Send updated false for each one to keep as it is. When a replace fails, a photo or file it had deleted stays gone.',
	},
	'submissions.assign': {
		method: 'PATCH',
		path: '/submissions/{submission_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give an open submission to a user, claim it with your own user ID, or put it back in the pool with null. A user who cannot take it, or a wrong ID, takes the submission away from the person who has it and puts it back in the pool. A claim that cannot be done changes nothing. Check next_assigned_workflow_user_id in the reply.',
	},
	'submissions.advanceWorkflow': {
		method: 'PATCH',
		path: '/submissions/{submission_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Hand a submission to the next workflow step, send it back with handoff_rejected, or complete the workflow with a handoff_id of null. The next person is notified as the workflow is set up.',
	},
	'submissions.delete': {
		method: 'DELETE',
		path: '/submissions/{submission_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a submission. GoCanvas keeps the data and only hides it, unless hard_delete is true.',
	},
	'submissions.deleteValue': {
		method: 'DELETE',
		path: '/submissions/{submission_id}/values/{value_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete one answer of a submission, with its photo or file.',
		empty: true,
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['enabled', 'page'],
		riskLevel: 'read',
		description: 'List the users of the company. Up to 100 a page.',
		paged: true,
	},
	'users.get': {
		method: 'GET',
		path: '/users/{user_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one user.',
	},
	'users.create': {
		method: 'POST',
		path: '/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a user, which can use a paid seat. GoCanvas emails them to set a password unless skip_welcome_email is true. account_role gives a role in the whole company.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/users/{user_id}',
		query: [],
		riskLevel: 'write',
		description: "Change a user's name or phone number.",
	},
	'users.setEnabled': {
		method: 'PATCH',
		path: '/users/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let a user sign in, or stop them. Turning one on needs a free seat.',
	},
	'users.changePassword': {
		method: 'PATCH',
		path: '/users/{user_id}/change_password',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set a new password for a user. Only an admin can. It must follow the password policy of the company.',
		empty: true,
	},
	'formWebhooks.list': {
		method: 'GET',
		path: '/forms/{form_id}/webhooks',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the webhooks of a form. Company-wide ones are in the list too, with source company. Up to 100 a page.',
		paged: true,
	},
	'formWebhooks.get': {
		method: 'GET',
		path: '/forms/{form_id}/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook of a form.',
	},
	'formWebhooks.create': {
		method: 'POST',
		path: '/forms/{form_id}/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events of a form to an https address, with the answers people gave. GoCanvas does not sign what it sends. A form has one webhook for each event.',
	},
	'formWebhooks.update': {
		method: 'PATCH',
		path: '/forms/{form_id}/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the event, the format or the address of a webhook of a form.',
	},
	'formWebhooks.delete': {
		method: 'DELETE',
		path: '/forms/{form_id}/webhooks/{webhook_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a webhook of a form, so its address stops getting events. GoCanvas hides it, unless hard_delete is true.',
	},
	'companyWebhooks.list': {
		method: 'GET',
		path: '/webhooks',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the webhooks that cover every form of the account. Only account admins can. Up to 100 a page.',
		paged: true,
	},
	'companyWebhooks.get': {
		method: 'GET',
		path: '/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook that cover every form of the account.',
	},
	'companyWebhooks.create': {
		method: 'POST',
		path: '/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events that cover every form of the account to an https address, with the answers people gave. GoCanvas does not sign what it sends. Only account admins can.',
	},
	'companyWebhooks.update': {
		method: 'PATCH',
		path: '/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the event, the format or the address of a webhook that cover every form of the account.',
	},
	'companyWebhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{webhook_id}',
		query: ['hard_delete'],
		riskLevel: 'destructive',
		description:
			'Delete a webhook that cover every form of the account, so its address stops getting events. GoCanvas hides it, unless hard_delete is true.',
	},
	'formWebhooks.sendTest': {
		method: 'POST',
		path: '/forms/{form_id}/webhooks/{webhook_id}/test',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a test event to the address of a webhook, and read what it answered.',
	},
	'workflows.list': {
		method: 'GET',
		path: '/workflows',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the approval workflows you take part in with their steps, and count the open tasks you can claim. Up to 100 a page.',
		paged: true,
	},
	'workflows.get': {
		method: 'GET',
		path: '/workflows/{workflow_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one workflow with its steps and who is told at each.',
	},
	'workflows.listSubmissions': {
		method: 'GET',
		path: '/workflows/submissions',
		query: ['form_id', 'workflow_id', 'page'],
		riskLevel: 'read',
		description:
			'List the submissions that wait for you, in a workflow or by assignment. Up to 100 a page.',
		paged: true,
	},
	'workflows.listAvailableTasks': {
		method: 'GET',
		path: '/workflows/available_tasks',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the open submissions you can claim. submissions.assign with your own user ID claims one. Up to 100 a page.',
		paged: true,
	},
	'workflows.listHistory': {
		method: 'GET',
		path: '/workflows/history',
		query: ['filter', 'page'],
		riskLevel: 'read',
		description:
			'List what you sent or received through a workflow. filter also takes the client_guid of one submission. Up to 100 a page.',
		paged: true,
	},
} as const satisfies Record<string, Route>;
