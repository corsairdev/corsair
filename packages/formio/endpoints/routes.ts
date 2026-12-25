import type { Route } from '../transport';

// https://apidocs.form.io/
export const routes = {
	'forms.list': {
		method: 'GET',
		path: '/form',
		query: ['limit', 'skip', 'sort', 'select'],
		own: true,
		riskLevel: 'read',
		description:
			'List forms and resources. A resource is a table of records, such as users.',
	},
	'forms.create': {
		method: 'POST',
		path: '/form',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Create a form or a resource that stores its entries. Every role can read its fields, visitors who are not signed in too, and only administrators can send entries until forms.configure sets submissionAccess.',
	},
	'forms.get': {
		method: 'GET',
		path: '/form/{formId}',
		own: true,
		riskLevel: 'read',
		description: 'Get a form with its fields and access rules.',
	},
	'forms.update': {
		method: 'PUT',
		path: '/form/{formId}',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Change the title, tags or own values of a form. The rest stays.',
	},
	'forms.configure': {
		method: 'PUT',
		path: '/form/{formId}',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Change the fields, address or access of a form that people may be using. components is the complete list: a field that is left out is gone from the form, and its value is dropped when an entry is saved again. Access rules decide who can read and send entries. What is not given stays.',
	},
	'forms.delete': {
		method: 'DELETE',
		path: '/form/{formId}',
		reply: 'text',
		accept: '*/*',
		done: ['ok'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a form with all its entries and actions. It is only marked as deleted: the data stays in the database of the server.',
	},
	'forms.getFields': {
		method: 'GET',
		path: '/form/{formId}/components',
		own: true,
		riskLevel: 'read',
		description:
			'List all fields of a form in one flat list, without the layout.',
	},
	'forms.getDraft': {
		method: 'GET',
		path: '/form/{formId}/draft',
		own: true,
		riskLevel: 'read',
		description:
			'Get the unpublished draft of a form. Needs the Enterprise server.',
	},
	'forms.saveDraft': {
		method: 'PUT',
		path: '/form/{formId}/draft',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Save a draft of a form without publishing it. An earlier draft is replaced. Publish with forms.configure. Needs the Enterprise server.',
	},
	'forms.listVersions': {
		method: 'GET',
		path: '/form/{formId}/v',
		own: true,
		riskLevel: 'read',
		description:
			'List the published versions of a form. Needs the Enterprise server.',
	},
	'forms.getVersion': {
		method: 'GET',
		path: '/form/{formId}/v/{version}',
		own: true,
		riskLevel: 'read',
		description: 'Get one version of a form. Needs the Enterprise server.',
	},
	'submissions.list': {
		method: 'GET',
		path: '/form/{formId}/submission',
		query: ['limit', 'skip', 'sort', 'select'],
		own: true,
		riskLevel: 'read',
		description:
			'List the entries of a form or the records of a resource, with filters, sorting and paging.',
	},
	'submissions.check': {
		method: 'POST',
		path: '/form/{formId}/submission',
		body: 'json',
		own: true,
		riskLevel: 'read',
		description:
			'Check values against the rules of a form without saving them or running its actions.',
	},
	'submissions.create': {
		method: 'POST',
		path: '/form/{formId}/submission',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Add an entry to a form that only stores its entries. A form that also sends messages, gives roles, or holds passwords or another form is refused, see submissions.submit. A field the form does not have is refused.',
	},
	'submissions.submit': {
		method: 'POST',
		path: '/form/{formId}/submission',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Send an entry in as a visitor would. The actions of the form run, and those of forms nested in it: emails, webhooks, roles, sign-ins and copies into other resources. On the open source server an API key gets a 401 for a form that saves another one with it, and nothing is stored. Use it for accounts too, whose password goes in data. When the form has no Save Submission action, nothing is stored and the answer has no _id.',
	},
	'submissions.deleteAll': {
		method: 'DELETE',
		path: '/form/{formId}/submission',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete every entry of a form. The form stays. It is only marked as deleted: the data stays in the database of the server.',
	},
	'submissions.get': {
		method: 'GET',
		path: '/form/{formId}/submission/{submissionId}',
		own: true,
		riskLevel: 'read',
		description: 'Get one entry.',
	},
	'submissions.replace': {
		method: 'PUT',
		path: '/form/{formId}/submission/{submissionId}',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Replace all values of an entry. A value that is not given is lost. The actions of the form run, and those of forms nested in it: emails, webhooks, roles, sign-ins and copies into other resources. On the open source server an API key gets a 401 for a form that saves another one with it, and nothing is stored. It also sets who owns an entry and who can use it.',
	},
	'submissions.update': {
		method: 'PATCH',
		path: '/form/{formId}/submission/{submissionId}',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Change values of an entry on a form that only stores its entries. Other values stay, also those beside a given field of a container. A grid or a list is replaced as a whole, so give all its rows. A form that also sends messages, or holds passwords or another form, is refused, see submissions.replace.',
	},
	'submissions.delete': {
		method: 'DELETE',
		path: '/form/{formId}/submission/{submissionId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an entry. Actions of the form that listen to deletions run. It is only marked as deleted: the data stays in the database of the server.',
	},
	'submissions.export': {
		method: 'GET',
		path: '/form/{formId}/export',
		query: ['format'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Export the entries of a form as a JSON or CSV file.',
	},
	'submissions.createMany': {
		method: 'POST',
		path: '/form/{formId}/submissions',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Add entries to a form that only stores its entries, in one call. Those that fail the rules of the form are listed under failures, the others are saved.',
	},
	'submissions.replaceMany': {
		method: 'PUT',
		path: '/form/{formId}/submissions',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Replace all values of many entries, and add those whose _id is new or missing. A value that is not given is lost. Those that fail the rules of the form are listed under failures. Actions that run before an entry is saved do run, those after it do not.',
	},
	'submissions.listVersions': {
		method: 'GET',
		path: '/form/{formId}/submission/{submissionId}/v',
		own: true,
		riskLevel: 'read',
		description: 'List the versions of an entry. Needs the Enterprise server.',
	},
	'actions.listTypes': {
		method: 'GET',
		path: '/form/{formId}/actions',
		riskLevel: 'read',
		description:
			'List the kinds of action a form can run, such as email, webhook, role and login.',
	},
	'actions.getType': {
		method: 'GET',
		path: '/form/{formId}/actions/{name}',
		riskLevel: 'read',
		description: 'Get one kind of action with the settings it takes.',
	},
	'actions.list': {
		method: 'GET',
		path: '/form/{formId}/action',
		own: true,
		riskLevel: 'read',
		description:
			'List what a form does when an entry comes in, changes or is deleted. The open source server gives an API key no ids of actions, so _id is missing there. The password and headers of a webhook and the path of its address are shown as [set].',
	},
	'actions.create': {
		method: 'POST',
		path: '/form/{formId}/action',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Add an action to a form: every later entry can send an email, call a webhook, give a role or sign someone in. The password and headers of a webhook and the path of its address are shown as [set].',
	},
	'actions.update': {
		method: 'PUT',
		path: '/form/{formId}/action/{actionId}',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Change an action. settings is replaced as a whole, the rest stays when it is not given. The password and headers of a webhook and the path of its address are shown as [set].',
	},
	'actions.delete': {
		method: 'DELETE',
		path: '/form/{formId}/action/{actionId}',
		reply: 'text',
		accept: '*/*',
		done: ['ok'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an action from a form. Without Save Submission a form no longer stores its entries.',
	},
	'roles.list': {
		method: 'GET',
		path: '/role',
		query: ['limit', 'skip', 'sort'],
		riskLevel: 'read',
		description: 'List the roles people can have.',
	},
	'roles.create': {
		method: 'POST',
		path: '/role',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a role. It can read the fields of every form, and nothing else until a form gives it access.',
	},
	'roles.get': {
		method: 'GET',
		path: '/role/{roleId}',
		riskLevel: 'read',
		description: 'Get one role.',
	},
	'roles.update': {
		method: 'PUT',
		path: '/role/{roleId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a role. admin gives everyone who has it full access to the server, default is the role of visitors who are not signed in.',
	},
	'roles.delete': {
		method: 'DELETE',
		path: '/role/{roleId}',
		reply: 'text',
		accept: '*/*',
		done: ['ok'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a role. People and forms lose the access it gave. The default and administrator roles can not be deleted.',
	},
	'access.get': {
		method: 'GET',
		path: '/access',
		own: true,
		riskLevel: 'read',
		description: 'Show all roles, and for every form which roles can do what.',
	},
	'project.export': {
		method: 'GET',
		path: '/export',
		own: true,
		riskLevel: 'read',
		description:
			'Export all forms, resources, actions and roles as one template, without entries. The password and headers of a webhook and the path of its address are shown as [set].',
	},
	'project.import': {
		method: 'POST',
		path: '/import',
		body: 'json',
		reply: 'text',
		accept: '*/*',
		done: ['ok'],
		riskLevel: 'destructive',
		description:
			'Put forms, resources, actions and roles from a template on the server. Those with the same name or path are overwritten, with their fields and access. Each form in the template loses all actions it has on the server, and only those in actions come back: emails, webhooks, and Save Submission, without which a form takes entries and stores nothing. One with a resource in its settings stores a copy there and nothing in the form. A webhook needs its real address, which project.export hides.',
	},
	'tokens.create': {
		method: 'GET',
		path: '/token',
		riskLevel: 'destructive',
		description:
			'Create a token that opens the given paths with full rights for a limited time, for a link or an app. It can not be taken back.',
	},
	'reports.run': {
		method: 'POST',
		path: '/report',
		body: 'json',
		own: true,
		riskLevel: 'read',
		description:
			'Run a MongoDB aggregation over the entries of all forms. Stages that write, $out and $merge, are refused. Needs the Enterprise server.',
	},
} as const satisfies Record<string, Route>;
