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
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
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
	/** A finished change answers with at least one of these fields. */
	tells?: readonly string[];
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a row of JSON objects, one for each answer. */
	stream?: true;
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'inspections.search': {
		method: 'GET',
		path: '/audits/search',
		query: [
			'field',
			'order',
			'modified_after',
			'modified_before',
			'template',
			'archived',
			'completed',
			'owner',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Find inspections that changed in a period. The reply has IDs, starting with audit_. To read on, search in the order asc and set modified_after to the last modified_at.',
		mayBeEmpty: true,
	},
	'inspections.getDetails': {
		method: 'GET',
		path: '/inspections/v1/inspections/{id}/details',
		query: [],
		riskLevel: 'read',
		description: 'Read an inspection with its questions, answers and score.',
		mayBeEmpty: true,
	},
	'inspections.getAnswers': {
		method: 'GET',
		path: '/inspections/v1/answers/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the answers of an inspection, one item for each question. For a choice it gives the ID of the option. An empty list means that Mitti sent nothing: nobody has answered yet, or this is another inspection than you think.',
		mayBeEmpty: true,
		stream: true,
	},
	'inspections.getLegacy': {
		method: 'GET',
		path: '/audits/{audit_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read an inspection in the older format, with the item IDs that inspections.setAnswers takes. Mitti will remove this route some day, without a date so far.',
		mayBeEmpty: true,
	},
	'inspections.start': {
		method: 'POST',
		path: '/audits',
		query: [],
		riskLevel: 'write',
		description:
			'Start an inspection from a template, with answers if you send them. Its access rules are the ones of the template.',
		tells: ['template_id', 'audit_id', 'archived', 'created_at', 'modified_at'],
	},
	'inspections.setAnswers': {
		method: 'PUT',
		path: '/audits/{audit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change answers of an inspection. Answers you leave out stay. An answer and its note are saved together, so this reads the inspection first and sends a saved note along when you send only the answer. A note that someone else changes at that same moment is put back, so let one person or tool answer at a time. A completed inspection changes too. The connected user becomes its author. Send archived as it is now: Mitti brings an archived inspection back when that is left out.',
		tells: ['template_id', 'audit_id', 'archived', 'created_at', 'modified_at'],
	},
	'inspections.clone': {
		method: 'POST',
		path: '/inspections/v1/inspections/{inspection_id}/clone',
		query: [],
		riskLevel: 'write',
		description:
			'Copy an inspection with its answers, photos and site. The copy is incomplete, the connected user becomes its inspector, and its access starts from the template. Approvals start over. Actions and the schedule are not copied.',
		tells: ['inspection_id'],
	},
	'inspections.complete': {
		method: 'POST',
		path: '/inspections/integration/v1/inspections/{inspection_id}/complete',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark an inspection as complete. Every required question has to have an answer first: look with inspections.getAnswers. Notifications and automations that wait for it start. When the template has an approval page, this asks for the approval and the status becomes Awaiting approval. An inspection can only be reopened in the Mitti web app, and not after its approval.',
		tells: ['inspection_identity'],
	},
	'inspections.setSite': {
		method: 'PUT',
		path: '/inspections/v1/inspections/{inspection_id}/site',
		query: [],
		riskLevel: 'write',
		description:
			'Set the site of an inspection. If its title is built from the site, the title changes too.',
		tells: ['inspection_id'],
	},
	'inspections.setOwner': {
		method: 'PUT',
		path: '/inspections/v1/inspections/{inspection_id}/owner',
		query: [],
		riskLevel: 'destructive',
		description: 'Give an inspection another owner.',
		tells: ['inspection_id'],
	},
	'inspections.archive': {
		method: 'POST',
		path: '/inspections/v1/inspections/{inspection_id}/archive',
		query: [],
		riskLevel: 'write',
		description:
			'Move an inspection to the archive. inspections.restore brings it back.',
		tells: ['inspection_id'],
	},
	'inspections.restore': {
		method: 'DELETE',
		path: '/inspections/v1/inspections/{inspection_id}/archive',
		query: [],
		riskLevel: 'write',
		description: 'Bring an inspection back from the archive.',
		tells: ['inspection_id'],
	},
	'inspections.delete': {
		method: 'DELETE',
		path: '/inspections/v1/inspections/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an inspection. inspections.archive only hides it.',
		tells: ['inspection_id'],
	},
	'inspections.getAccess': {
		method: 'GET',
		path: '/inspections/integration/v1/inspections/{inspection_id}/access',
		query: [],
		riskLevel: 'read',
		description: 'Read who can open an inspection.',
		mayBeEmpty: true,
	},
	'inspections.setAccess': {
		method: 'PUT',
		path: '/inspections/integration/v1/inspections/{inspection_id}/access',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace who can open an inspection. Everyone you leave out loses access. Read inspections.getAccess first and send back what should stay, with cross_org and organisation_id for access of another organization: once that is gone, only the Mitti web app can give it again. Mitti calls this route a beta.',
		tells: ['owner_id', 'inspection_identity', 'permissions'],
	},
	'inspections.share': {
		method: 'POST',
		path: '/audits/{audit_id}/share',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give people or groups access to an inspection. For someone who has access already nothing changes: inspections.setAccess replaces it.',
		tells: ['template_id', 'audit_id', 'archived', 'created_at', 'modified_at'],
	},
	'inspections.removeAccess': {
		method: 'DELETE',
		path: '/inspections/v1/inspections/{inspection_id}/user/{removed_user_id}/access',
		query: ['new_owner_id'],
		riskLevel: 'destructive',
		description:
			'Take away the direct access of a person to an inspection. Someone who also has access through a group or a site keeps it: check with inspections.getAccess. If they own the inspection, name a new owner.',
		tells: ['inspection_id'],
	},
	'inspections.getAppLink': {
		method: 'POST',
		path: '/audits/{audit_id}/deep_link',
		query: [],
		riskLevel: 'read',
		description:
			'Get the link that opens an inspection in the Mitti app. It needs a login.',
		mayBeEmpty: true,
	},
	'inspections.revealReportLink': {
		method: 'GET',
		path: '/audits/{audit_id}/web_report_link',
		query: [],
		riskLevel: 'destructive',
		description:
			'Get the public web report link of an inspection. If there is none, this makes one. Anyone who has it can read the report, and it works until it is deleted.',
		tells: ['url'],
	},
	'inspections.deleteReportLink': {
		method: 'DELETE',
		path: '/audits/{audit_id}/web_report_link',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete the public report link of an inspection. It stops working.',
		empty: true,
	},
	'inspections.export': {
		method: 'POST',
		path: '/inspection/v1/export',
		query: [],
		riskLevel: 'read',
		description:
			'Make a PDF or Word report of an inspection. The reply has its status and, when it is ready, an address to download it. Mitti holds the request for up to 60 seconds. When it ends before the report is ready, call it again with the same values: Mitti goes on with the same report. Keep the address private, because Mitti does not say who can open it.',
		timeout: 90000,
		mayBeEmpty: true,
	},
	'media.getDownload': {
		method: 'GET',
		path: '/media/v1/download/{id}',
		query: ['token', 'download_as_attachment_name', 'media_type'],
		riskLevel: 'read',
		description:
			'Get a short-lived address to download a photo or file. id and token come from inspections.getDetails, inspections.getAnswers, an action, an issue or a timeline. The ones of inspections.getLegacy do not work here.',
		mayBeEmpty: true,
	},
	'templates.search': {
		method: 'GET',
		path: '/templates/search',
		query: [
			'limit',
			'field',
			'order',
			'modified_after',
			'modified_before',
			'archived',
			'owner',
		],
		riskLevel: 'read',
		description: 'Find templates that changed in a period.',
	},
	'templates.get': {
		method: 'GET',
		path: '/templates/v1/templates/{template_id}',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Read a template with its questions.',
		mayBeEmpty: true,
	},
	'templates.archive': {
		method: 'POST',
		path: '/templates/v1/templates/{template_id}/archive',
		query: [],
		riskLevel: 'write',
		description:
			'Move a template to the archive. Mitti does not say what happens to schedules that use it: look at them first.',
		empty: true,
	},
	'templates.restore': {
		method: 'DELETE',
		path: '/templates/v1/templates/{template_id}/archive',
		query: [],
		riskLevel: 'write',
		description: 'Bring a template back from the archive.',
		empty: true,
	},
	'templates.delete': {
		method: 'DELETE',
		path: '/templates/v1/templates/{template_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a template. templates.archive only hides it. Mitti does not say what happens to schedules that use it: look at them first.',
		empty: true,
	},
	'actions.list': {
		method: 'POST',
		path: '/tasks/v1/actions/list',
		query: [],
		riskLevel: 'read',
		description:
			'List actions, the tasks people get. Filters narrow the list together.',
		mayBeEmpty: true,
	},
	'actions.get': {
		method: 'GET',
		path: '/tasks/v1/actions/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one action.',
		mayBeEmpty: true,
	},
	'actions.create': {
		method: 'POST',
		path: '/tasks/v1/actions',
		query: [],
		riskLevel: 'write',
		description:
			'Create an action without telling the assignees. With a due date, Mitti still reminds them of it. actions.createAndNotify tells them at once.',
		tells: ['action_id'],
	},
	'actions.createAndNotify': {
		method: 'POST',
		path: '/tasks/v1/actions',
		query: [],
		riskLevel: 'destructive',
		description: 'Create an action and notify the people it is assigned to.',
		tells: ['action_id'],
	},
	'actions.setTitle': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/title',
		query: [],
		riskLevel: 'write',
		description: 'Change the title of an action.',
		empty: true,
	},
	'actions.setDescription': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/description',
		query: [],
		riskLevel: 'write',
		description:
			'Replace the description of an action. An empty text clears it.',
		empty: true,
	},
	'actions.setStatus': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/status',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the status of an action. Mitti can notify the people on it, as each one has set.',
		empty: true,
	},
	'actions.setPriority': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/priority',
		query: [],
		riskLevel: 'write',
		description:
			'Change the priority of an action. Actions you read show the IDs of priorities.',
		empty: true,
	},
	'actions.setDueDate': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/due_at',
		query: [],
		riskLevel: 'write',
		description:
			'Change when an action is due, or remove its due date with null.',
		empty: true,
	},
	'actions.setAssignees': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/assignees',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the people an action is assigned to. Anyone you leave out is taken off it, and an empty list takes everyone off. Mitti can notify the people on it, as each one has set.',
		empty: true,
	},
	'actions.setSite': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/site',
		query: [],
		riskLevel: 'write',
		description: 'Move an action to another site.',
		empty: true,
	},
	'actions.setAsset': {
		method: 'PUT',
		path: '/tasks/v1/actions/{task_id}/asset',
		query: [],
		riskLevel: 'write',
		description: 'Link an action to another asset.',
		empty: true,
	},
	'actions.setLabels': {
		method: 'PUT',
		path: '/tasks/v1/actions/{action_id}/label',
		query: [],
		riskLevel: 'write',
		description:
			'Replace the labels of an action. An empty list removes all of them.',
		empty: true,
	},
	'actions.listLabels': {
		method: 'GET',
		path: '/tasks/v1/customer_configuration/action_labels',
		query: [],
		riskLevel: 'read',
		description: 'List the labels for actions.',
		mayBeEmpty: true,
	},
	'actions.listTypes': {
		method: 'GET',
		path: '/tasks/v1/customer_configuration/task_types',
		query: ['include_stats'],
		riskLevel: 'read',
		description: 'List the types of actions with their statuses and fields.',
		mayBeEmpty: true,
	},
	'actions.createLink': {
		method: 'POST',
		path: '/tasks/v1/actions/{task_id}/shared_link',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a link that lets people without an account open an action with its photos and files. Anyone who has it can use it, until actions.deleteLink.',
		tells: ['link'],
	},
	'actions.deleteLink': {
		method: 'DELETE',
		path: '/tasks/v1/actions/{task_id}/shared_link',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the link to an action. It stops working.',
		empty: true,
	},
	'actions.deleteMany': {
		method: 'POST',
		path: '/tasks/v1/actions/delete',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete up to 100 actions.',
		empty: true,
	},
	'issues.list': {
		method: 'POST',
		path: '/tasks/v1/incidents/list',
		query: [],
		riskLevel: 'read',
		description:
			'List issues, the things people report. Filters narrow the list together.',
		mayBeEmpty: true,
	},
	'issues.get': {
		method: 'GET',
		path: '/tasks/v1/incident/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one issue.',
		mayBeEmpty: true,
	},
	'issues.getAnswers': {
		method: 'GET',
		path: '/tasks/v1/incidents/{incident_id}/questions_answers',
		query: [],
		riskLevel: 'read',
		description:
			'Read the questions of an issue and what the reporter answered.',
		mayBeEmpty: true,
	},
	'issues.listCategories': {
		method: 'GET',
		path: '/tasks/v1/customerconfiguration/categories',
		query: ['search', 'page_token', 'page_size'],
		riskLevel: 'read',
		description: 'List the categories of issues with their questions.',
		mayBeEmpty: true,
	},
	'issues.create': {
		method: 'POST',
		path: '/tasks/v1/incidents/submit',
		query: [],
		riskLevel: 'destructive',
		description:
			'Report an issue. Its category decides who can see it and who is notified. Send ai_marking when an AI wrote the text.',
		tells: ['incident_id', 'unique_id', 'has_access'],
	},
	'issues.setTitle': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/title',
		query: [],
		riskLevel: 'write',
		description: 'Change the title of an issue.',
		empty: true,
	},
	'issues.setDescription': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/description',
		query: [],
		riskLevel: 'write',
		description:
			'Replace the description of an issue. An empty text clears it.',
		empty: true,
	},
	'issues.setStatus': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/status',
		query: [],
		riskLevel: 'destructive',
		description:
			'Open or resolve an issue. Mitti can notify the people on it, as each one has set.',
		empty: true,
	},
	'issues.setPriority': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/priority',
		query: [],
		riskLevel: 'write',
		description:
			'Change the priority of an issue. Issues you read show the IDs of priorities.',
		empty: true,
	},
	'issues.setDueDate': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/due_at',
		query: [],
		riskLevel: 'write',
		description:
			'Change when an issue is due, or remove its due date with null.',
		empty: true,
	},
	'issues.setCategory': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/category',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move an issue to another category. Other people can see it then, and others can be notified.',
		empty: true,
	},
	'issues.setSite': {
		method: 'PUT',
		path: '/tasks/v1/incidents/{task_id}/site',
		query: [],
		riskLevel: 'write',
		description: 'Move an issue to another site.',
		empty: true,
	},
	'issues.addAssignee': {
		method: 'POST',
		path: '/tasks/v1/incidents/{task_id}/collaborators/add',
		query: [],
		riskLevel: 'destructive',
		description:
			'Assign an issue to a person or group. Mitti can notify the people on it, as each one has set.',
		empty: true,
	},
	'issues.removeAssignee': {
		method: 'POST',
		path: '/tasks/v1/incidents/{task_id}/collaborators/remove',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a person or group off an issue.',
		empty: true,
	},
	'issues.createReportLink': {
		method: 'POST',
		path: '/tasks/v1/shared_link/{task_id}/web_report',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a public link to the report of an issue. Anyone who has it can read the report.',
		tells: ['url'],
	},
	'issues.deleteMany': {
		method: 'POST',
		path: '/tasks/v1/incidents/delete',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete up to 100 issues.',
		empty: true,
	},
	'timeline.list': {
		method: 'POST',
		path: '/tasks/v1/timeline',
		query: [],
		riskLevel: 'read',
		description:
			'List what happened on an action or issue, with its comments. task_id is the ID of either.',
		mayBeEmpty: true,
	},
	'timeline.addComment': {
		method: 'POST',
		path: '/tasks/v1/timeline/comments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Comment on an action or issue. Mitti can notify the people on it, as each one has set.',
		empty: true,
	},
	'assets.list': {
		method: 'POST',
		path: '/assets/v1/assets/list',
		query: [],
		riskLevel: 'read',
		description: 'List assets such as machines and vehicles.',
		mayBeEmpty: true,
	},
	'assets.get': {
		method: 'GET',
		path: '/assets/v1/assets/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one asset.',
		mayBeEmpty: true,
	},
	'assets.getByCode': {
		method: 'GET',
		path: '/assets/v1/assets:GetAssetByCode',
		query: ['code'],
		riskLevel: 'read',
		description: 'Read an asset by its own code, such as the one on its label.',
		mayBeEmpty: true,
	},
	'assets.create': {
		method: 'POST',
		path: '/assets/v1/assets',
		query: [],
		riskLevel: 'write',
		description: 'Create an asset. Its code is unique.',
		tells: ['id'],
	},
	'assets.setFields': {
		method: 'PATCH',
		path: '/assets/v1/assets/{asset_id}/fields',
		query: [],
		riskLevel: 'write',
		description: 'Change field values of an asset. Fields you leave out stay.',
		tells: ['asset'],
	},
	'assets.move': {
		method: 'PATCH',
		path: '/assets/v1/assets/{id}/move',
		query: [],
		riskLevel: 'destructive',
		description: 'Put an asset, with everything under it, below another asset.',
		empty: true,
	},
	'assets.detach': {
		method: 'PATCH',
		path: '/assets/v1/assets/{id}/move',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take an asset, with everything under it, out from below its parent.',
		empty: true,
	},
	'assets.archive': {
		method: 'PATCH',
		path: '/assets/v1/assets/{id}/archive',
		query: [],
		riskLevel: 'write',
		description: 'Move an asset to the archive. assets.restore brings it back.',
		tells: ['id', 'operation_id'],
	},
	'assets.restore': {
		method: 'DELETE',
		path: '/assets/v1/assets/{id}/archive',
		query: [],
		riskLevel: 'write',
		description: 'Bring an asset back from the archive.',
		tells: ['id'],
	},
	'assets.delete': {
		method: 'DELETE',
		path: '/assets/v1/assets/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an asset for good. assets.archive only hides it.',
		tells: ['id'],
	},
	'assets.listTypes': {
		method: 'POST',
		path: '/assets/v1/types/list',
		query: [],
		riskLevel: 'read',
		description: 'List the types of assets.',
		mayBeEmpty: true,
	},
	'assets.listFields': {
		method: 'POST',
		path: '/assets/v1/fields/list',
		query: [],
		riskLevel: 'read',
		description: 'List the fields assets can have.',
		mayBeEmpty: true,
	},
	'maintenance.list': {
		method: 'POST',
		path: '/assets/v1/maintenance/assets/details',
		query: [],
		riskLevel: 'read',
		description: 'List which assets need service, and when.',
		mayBeEmpty: true,
	},
	'maintenance.listPrograms': {
		method: 'POST',
		path: '/assets/v1/maintenance/program/details',
		query: [],
		riskLevel: 'read',
		description: 'List the maintenance programs.',
		mayBeEmpty: true,
	},
	'maintenance.listHistory': {
		method: 'POST',
		path: '/assets/v1/maintenance/asset/{asset_id}/service-history',
		query: [],
		riskLevel: 'read',
		description: 'List the past service of an asset.',
		mayBeEmpty: true,
	},
	'schedules.get': {
		method: 'GET',
		path: '/scheduling/v1/schedules/{schedule_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one inspection schedule.',
		mayBeEmpty: true,
	},
	'schedules.listOccurrences': {
		method: 'GET',
		path: '/scheduling/v1/feed/schedule_occurrences',
		query: [
			'limit',
			'template',
			'start_date',
			'end_date',
			'next_page_token',
			'include_entity_names',
		],
		riskLevel: 'read',
		description: 'List the inspections that are planned, done or missed.',
		mayBeEmpty: true,
	},
	'schedules.create': {
		method: 'POST',
		path: '/scheduling/v1/schedules',
		query: [],
		riskLevel: 'destructive',
		description:
			'Plan inspections for people, again and again. Mitti reminds the people it is assigned to. Without an end in the rule (UNTIL or COUNT) it never stops. Late work is not allowed unless you send late_submission_rule.',
		tells: ['id'],
	},
	'schedules.setAssignees': {
		method: 'PATCH',
		path: '/scheduling/v1/schedules/{schedule_id}/assignees',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace who a schedule is assigned to. Its rule for the members of its sites is replaced too: site_members and site_members_in_group bring that back, and need a schedule that is made for sites or assets.',
		empty: true,
	},
	'schedules.setRecurrence': {
		method: 'PATCH',
		path: '/scheduling/v1/schedules/{schedule_id}/recurrence',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace when a schedule repeats. Every part of the old rule is gone. Without late_submission_rule, late work is no longer allowed.',
		empty: true,
	},
	'schedules.pause': {
		method: 'PATCH',
		path: '/scheduling/v1/schedules/{id}/pause',
		query: [],
		riskLevel: 'destructive',
		description:
			'Pause a schedule for every site and asset it covers. It makes no new inspections. The ones that exist stay.',
		empty: true,
	},
	'schedules.resume': {
		method: 'PATCH',
		path: '/scheduling/v1/schedules/{id}/resume',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let a paused schedule make inspections again. The whole schedule starts, also for sites and assets that someone paused on their own.',
		empty: true,
	},
	'schedules.end': {
		method: 'PATCH',
		path: '/scheduling/v1/schedules/{id}/end',
		query: [],
		riskLevel: 'destructive',
		description: 'End a schedule for good. It cannot start again.',
		empty: true,
	},
	'schedules.delete': {
		method: 'DELETE',
		path: '/scheduling/v1/schedules/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a schedule for good.',
		empty: true,
	},
	'users.list': {
		method: 'POST',
		path: '/users/v1/users/list',
		query: [],
		riskLevel: 'read',
		description:
			'List the active users of the organization with their status and seat. A page holds 50 unless you set page_size. Go on with next_page_token as page_token until none comes back, or you miss people.',
		mayBeEmpty: true,
	},
	'users.getAttributes': {
		method: 'GET',
		path: '/users/v1/users/{user_id}/attributes',
		query: [],
		riskLevel: 'read',
		description: 'Read the custom fields of a user.',
		mayBeEmpty: true,
	},
	'users.save': {
		method: 'POST',
		path: '/users/v1/users/upsert',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add up to 10 users, or change the ones that exist. A new user takes a seat: Mitti can buy extra paid seats by itself when none are left, and charges them on the next invoice. Every new user needs a seat_type, and this checks who is new before it saves. send_email decides whether new users get a welcome email. With validate_only nothing is saved. The reply has a status for each user: one can fail with STATUS_ERRORED while the others are saved.',
		hide: ['users.*.user.password', 'users.*.user.password_settings'],
		tells: ['users', 'seat_usage'],
	},
	'permissionSets.list': {
		method: 'POST',
		path: '/permissions/v1/permission_sets',
		query: [],
		riskLevel: 'read',
		description: 'List the permission sets, the roles of users.',
		mayBeEmpty: true,
	},
	'permissionSets.assign': {
		method: 'POST',
		path: '/permissions/v1/permission_set/assign',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give users a permission set. It decides what they may see and change.',
		empty: true,
	},
	'groups.list': {
		method: 'GET',
		path: '/groups',
		query: [],
		riskLevel: 'read',
		description: 'List the groups of users.',
		mayBeEmpty: true,
	},
	'groups.create': {
		method: 'POST',
		path: '/groups',
		query: [],
		riskLevel: 'write',
		description: 'Create a group.',
		tells: ['id', 'name'],
	},
	'groups.listUsers': {
		method: 'GET',
		path: '/groups/{group_id}/users',
		query: ['limit', 'offset', 'status'],
		riskLevel: 'read',
		description: 'List the users of a group.',
		mayBeEmpty: true,
	},
	'groups.addUser': {
		method: 'POST',
		path: '/groups/{group_id}/users/v2',
		query: [],
		riskLevel: 'destructive',
		description: 'Add a user to a group. They get the access of the group.',
		mayBeEmpty: true,
		tells: ['users'],
	},
	'groups.removeUser': {
		method: 'DELETE',
		path: '/groups/{group_id}/users/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a user from a group. They lose the access it gave them. This looks the group up first and refuses the ID of the organization, because Mitti would take the person out of the organization.',
		tells: ['ok'],
	},
	'sites.list': {
		method: 'GET',
		path: '/directory/v1/folders',
		query: ['page_size', 'page_token', 'only_leaf_nodes', 'with_ancestors'],
		riskLevel: 'read',
		description: 'List sites and the areas above them.',
		mayBeEmpty: true,
	},
	'sites.get': {
		method: 'GET',
		path: '/directory/v1/folder/{id}',
		query: ['with_ancestors', 'with_all_children_count'],
		riskLevel: 'read',
		description: 'Read one site or area.',
		mayBeEmpty: true,
	},
	'sites.listUsers': {
		method: 'GET',
		path: '/directory/v1/folder/{id}/users/associated',
		query: [],
		riskLevel: 'read',
		description: 'List the members of a site.',
		mayBeEmpty: true,
	},
	'sites.create': {
		method: 'POST',
		path: '/directory/v1/folder',
		query: [],
		riskLevel: 'write',
		description:
			'Create a site or an area. Its kind, meta_label, cannot change later.',
		tells: ['folder'],
	},
	'sites.rename': {
		method: 'PATCH',
		path: '/directory/v1/folder/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a site or an area.',
		tells: ['folder'],
	},
	'sites.move': {
		method: 'POST',
		path: '/directory/v1/folders/move',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move sites or areas, with everything in them, below another area. The new parent has to be on the same level as the old one. Who can see them can change.',
		tells: ['new_parent_id'],
	},
	'sites.search': {
		method: 'POST',
		path: '/directory/v1/folders/search',
		query: [],
		riskLevel: 'read',
		description: 'Find sites and areas by name.',
		mayBeEmpty: true,
	},
	'sites.addUsers': {
		method: 'POST',
		path: '/directory/v1/users/folders/membership',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make users members of sites. They get the access that members of each site have.',
		mayBeEmpty: true,
		tells: ['assignments'],
	},
	'sites.removeUsers': {
		method: 'DELETE',
		path: '/directory/v1/folder/{id}/users',
		query: ['user_ids'],
		riskLevel: 'destructive',
		description: 'Remove members from a site.',
		mayBeEmpty: true,
		tells: ['user_status', 'manager_status'],
	},
	'sites.delete': {
		method: 'DELETE',
		path: '/directory/v1/folders',
		query: ['folder_ids'],
		riskLevel: 'destructive',
		description: 'Delete sites or areas with everything below them, for good.',
		tells: ['folder_ids'],
	},
	'investigations.list': {
		method: 'GET',
		path: '/incidents/v1/investigations',
		query: [
			'search',
			'filters_investigation_ids_values',
			'filters_status_ids_values',
			'filters_site_ids_values',
			'filters_title_term',
			'filters_title_match_behaviour',
			'filters_description_term',
			'filters_description_match_behaviour',
			'filters_created_at_from',
			'filters_created_at_to',
			'filters_modified_at_from',
			'filters_modified_at_to',
			'filters_created_by_values',
			'filters_owned_by_values',
			'filters_linked_issue_ids_values',
			'filters_linked_action_ids_values',
			'filters_linked_inspection_ids_values',
			'filters_category_ids_values',
			'sort_field',
			'sort_order',
			'page_size',
			'page_token',
		],
		riskLevel: 'read',
		description: 'List the investigations.',
		mayBeEmpty: true,
		rename: {
			filters_investigation_ids_values: 'filters.investigation_ids.values',
			filters_status_ids_values: 'filters.status_ids.values',
			filters_site_ids_values: 'filters.site_ids.values',
			filters_title_term: 'filters.title.term',
			filters_title_match_behaviour: 'filters.title.match_behaviour',
			filters_description_term: 'filters.description.term',
			filters_description_match_behaviour:
				'filters.description.match_behaviour',
			filters_created_at_from: 'filters.created_at.from',
			filters_created_at_to: 'filters.created_at.to',
			filters_modified_at_from: 'filters.modified_at.from',
			filters_modified_at_to: 'filters.modified_at.to',
			filters_created_by_values: 'filters.created_by.values',
			filters_owned_by_values: 'filters.owned_by.values',
			filters_linked_issue_ids_values: 'filters.linked_issue_ids.values',
			filters_linked_action_ids_values: 'filters.linked_action_ids.values',
			filters_linked_inspection_ids_values:
				'filters.linked_inspection_ids.values',
			filters_category_ids_values: 'filters.category_ids.values',
			sort_field: 'sort.field',
			sort_order: 'sort.order',
		},
	},
	'investigations.get': {
		method: 'GET',
		path: '/incidents/v1/investigations/{investigation_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one investigation.',
		mayBeEmpty: true,
	},
	'investigations.listActions': {
		method: 'GET',
		path: '/incidents/v1/investigations/{investigation_id}/actions',
		query: ['page_size', 'page_token', 'list_mode'],
		riskLevel: 'read',
		description: 'List the actions of an investigation.',
		mayBeEmpty: true,
	},
	'investigations.listIssues': {
		method: 'GET',
		path: '/incidents/v1/investigations/{investigation_id}/issues',
		query: ['page_size', 'page_token', 'list_mode'],
		riskLevel: 'read',
		description: 'List the issues of an investigation.',
		mayBeEmpty: true,
	},
	'investigations.listCategories': {
		method: 'GET',
		path: '/incidents/v1/categories',
		query: [],
		riskLevel: 'read',
		description: 'List the categories of investigations.',
		mayBeEmpty: true,
	},
	'investigations.create': {
		method: 'POST',
		path: '/incidents/v1/investigations',
		query: [],
		riskLevel: 'write',
		description: 'Start an investigation, from issues if you name them.',
		tells: ['result'],
	},
	'investigations.delete': {
		method: 'DELETE',
		path: '/incidents/v1/investigations/{investigation_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an investigation.',
		empty: true,
	},
	'companies.list': {
		method: 'POST',
		path: '/companies/v1/companies',
		query: [],
		riskLevel: 'read',
		description: 'List the contractor companies with their compliance.',
		mayBeEmpty: true,
	},
	'companies.get': {
		method: 'GET',
		path: '/companies/v1/company',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one contractor company.',
		mayBeEmpty: true,
	},
	'documents.search': {
		method: 'POST',
		path: '/documents/v1/search',
		query: [],
		riskLevel: 'read',
		description: 'Find files and folders in Documents by name.',
		mayBeEmpty: true,
	},
	'headsUps.list': {
		method: 'POST',
		path: '/announcements/v1/announcement:ListHeadsUpManage',
		query: [],
		riskLevel: 'read',
		description: 'List the Heads Ups, the messages to the team.',
		mayBeEmpty: true,
	},
	'headsUps.listUsers': {
		method: 'POST',
		path: '/announcements/v1/announcement:ListHeadsUpUsers',
		query: [],
		riskLevel: 'read',
		description: 'List who read a Heads Up and who confirmed it.',
		mayBeEmpty: true,
	},
	'training.listCourses': {
		method: 'GET',
		path: '/training/courses/v1',
		query: [
			'pageSize',
			'page',
			'modifiedSince',
			'publicationStatus',
			'courseIds',
			'locale',
			'searchTerm',
			'groupIds',
			'siteIds',
			'userId',
		],
		riskLevel: 'read',
		description: 'List the training courses.',
		mayBeEmpty: true,
	},
	'training.listEnrollments': {
		method: 'GET',
		path: '/training/courses/v1/enrollments',
		query: [
			'page_size',
			'page_token',
			'user_id',
			'course_id',
			'course_external_id',
		],
		riskLevel: 'read',
		description:
			'List who is on which course, with due dates. Someone who lost access to a course is not in it any more.',
		mayBeEmpty: true,
	},
	'training.listProgress': {
		method: 'GET',
		path: '/training/v2/feed/training-course-progress',
		query: [
			'course_id',
			'course_external_id',
			'user_id',
			'modified_after',
			'limit',
			'next_page_token',
			'completion_status',
		],
		riskLevel: 'read',
		description:
			'List how far each person is with a course they started. People who never began are missing: training.listEnrollments has them. A page can be empty and still have a next one in metadata.next_page.',
		mayBeEmpty: true,
	},
	'training.setAssignments': {
		method: 'PUT',
		path: '/training/courses/v1/{courseId}/assignments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Assign a course to users, groups or sites, or take it away with isAssigned false. People on it can be asked to do the training.',
		mayBeEmpty: true,
		tells: ['usersUpdated', 'groupsUpdated', 'sitesUpdated'],
	},
	'responseSets.list': {
		method: 'GET',
		path: '/response_sets/v2',
		query: ['limit'],
		riskLevel: 'read',
		description: 'List the shared answer lists that templates use.',
		mayBeEmpty: true,
	},
	'responseSets.get': {
		method: 'GET',
		path: '/response_sets/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one shared answer list.',
		mayBeEmpty: true,
	},
	'responseSets.addResponse': {
		method: 'POST',
		path: '/response_sets/{id}/responses',
		query: [],
		riskLevel: 'write',
		description:
			'Add an answer to a shared list. Every template that uses the list shows it.',
		tells: ['response'],
	},
	'responseSets.deleteResponse': {
		method: 'DELETE',
		path: '/response_sets/{id}/responses/{response_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove an answer from a shared list. Templates that use the list no longer offer it.',
		tells: ['ok'],
	},
	'webhookEndpoints.list': {
		method: 'GET',
		path: '/webhooks/v1/webhooks',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks of the organization. Only the host of each address shows.',
		maskUrls: ['webhook.*.url'],
		mayBeEmpty: true,
	},
	'webhookEndpoints.create': {
		method: 'POST',
		path: '/webhooks/v1/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events of the whole organization to an address of yours.',
		maskUrls: ['webhook.url'],
		tells: ['webhook'],
	},
	'webhookEndpoints.delete': {
		method: 'DELETE',
		path: '/webhooks/v1/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook. Events stop.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
