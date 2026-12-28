import type { Route } from '../transport';

// https://help.youform.com/how-to-use-the-youform-api-e5n9t
export const routes = {
	'account.get': {
		method: 'GET',
		path: '/me',
		riskLevel: 'read',
		description: 'Get the name and email of the account this token belongs to.',
	},
	'forms.list': {
		method: 'GET',
		path: '/forms',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the forms in your workspaces, newest first, 100 on a page. Questions are left out here: forms.get shows them.',
	},
	'forms.get': {
		method: 'GET',
		path: '/forms/{form_slug}',
		riskLevel: 'read',
		description:
			'Get one form with its questions. draft_fields is what you are editing, and fields is what people see, or null for a form that was never published.',
	},
	'forms.rename': {
		method: 'PUT',
		path: '/forms/{form_slug}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Give a form another name.',
	},
	'forms.publish': {
		method: 'POST',
		path: '/forms/{form_slug}/publish',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Publish the draft of a form. From then on everyone with the link sees and fills in this version.',
	},
	'forms.revertDraft': {
		method: 'POST',
		path: '/forms/{form_slug}/revert',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Throw away the changes in the draft of a form and go back to the last published version.',
	},
	'blocks.duplicate': {
		method: 'POST',
		path: '/forms/{form_slug}/blocks/{block_id}/duplicate',
		empty: true,
		riskLevel: 'write',
		description:
			'Copy a question or other block in the draft of a form. People see it after forms.publish.',
	},
	'blocks.delete': {
		method: 'DELETE',
		path: '/forms/{form_slug}/blocks/{block_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a question or other block from the draft of a form. Look first whether submissions hold answers to it: Youform does not say what happens to those.',
	},
	'submissions.list': {
		method: 'GET',
		path: '/forms/{form_slug}/submissions',
		query: ['is_complete', 'sort_by', 'sort_by_order', 'per_page', 'page'],
		riskLevel: 'read',
		description:
			'List the submissions of a form, oldest first unless you sort them. Each answer stands under the id of its question.',
	},
	'submissions.getLatest': {
		method: 'GET',
		path: '/forms/{form_slug}/submissions/latest',
		riskLevel: 'read',
		description:
			'Get the most recent submission with its questions, in the shape webhooks use. It can be a partial one. data is an empty list when there is none.',
	},
	'submissions.setRefillLink': {
		method: 'POST',
		path: '/submissions/{id}/refill-link',
		body: 'multipart',
		empty: true,
		said: true,
		riskLevel: 'destructive',
		description:
			'Turn the refill link of a submission on or off. With it on, whoever has the link sees the answers that were given and can send them again. Youform answers with a message, not with the link: that is the address of the form followed by ?submission= and the uid of the submission from submissions.list. Needs a Pro plan.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		query: ['form_id', 'webhook_url'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send each new submission of a form, with all answers, to an address. Youform sends a test at once, with the answers of the newest submission or made-up ones, and it looks like a new submission. It switches the webhook off when the address does not answer with a 2xx. Keep the id in the reply: no call lists webhooks. If the answer is lost, look in the Integrations page of the form.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook. Its address gets no more submissions.',
	},
} as const satisfies Record<string, Route>;
