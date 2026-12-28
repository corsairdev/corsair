import type { Route } from '../transport';

// https://formidableforms.com/knowledgebase/formidable-abilities-api/
export const routes = {
	'site.getAiAccess': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-ai-status/run',
		mixed: true,
		riskLevel: 'read',
		description:
			'Says whether AI assistants may use Formidable Forms on this site, and where an administrator switches it on. Needs Formidable Forms 7.1.',
	},
	'forms.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-forms/run',
		query: ['search', 'page', 'page_size', 'order_by', 'order'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the forms, the newest first. Forms in the trash and templates are not in it. The hidden forms behind repeaters are, and those belong to another form, so leave them in place.',
	},
	'forms.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-form/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one form with its settings. Its fields come from fields.list and its emails from formActions.list.',
	},
	'forms.getHtml': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-form/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description: 'Gives the HTML of a form as the site shows it.',
	},
	'forms.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/create-form/run',
		body: 'json',
		mixed: true,
		riskLevel: 'write',
		description:
			'Creates a form with its fields. It shows on no page until someone puts it there, but anyone who has its preview link can open it. Formidable adds an email to the administrator of the site for each entry.',
	},
	'forms.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/update-form/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes the name, the texts or the settings of a form. What you leave out stays. A form in the trash comes back with the status published or draft. Visitors of a page with this form see the change at once. If the WordPress user may not save unfiltered HTML, WordPress also takes scripts and other special HTML out of the rest of the form when options are given.',
	},
	'forms.trash': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/update-form/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Puts a form in the trash, so it no longer shows on pages. forms.update with a status brings it back, with its entries. After 30 days Formidable deletes it for good with all its entries, or at its next daily clean-up when the site has its trash switched off.',
	},
	'forms.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/delete-form/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a form for good, with its fields, its emails and all its entries.',
	},
	'fields.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-fields/run',
		query: ['form_id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the fields of a form in their order, with their keys, choices and settings.',
	},
	'fields.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/create-field/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Adds a field to a form. Visitors of a page with this form see the change at once.',
	},
	'fields.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/update-field/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes a field. What you leave out stays, but a list of choices replaces the old one. Entries keep what people answered. Choices with pictures, limits or an "Other" answer can only be changed in WordPress. Visitors of a page with this form see the change at once. If the WordPress user may not save unfiltered HTML, WordPress also takes scripts and other special HTML out of the rest of the field.',
	},
	'fields.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/delete-field/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a field for good, with every answer people gave to it.',
	},
	'entries.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-entries/run',
		query: [
			'form_id',
			'status',
			'start_date',
			'end_date',
			'search',
			'page',
			'page_size',
			'order_by',
			'order',
		],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists what people sent in, the newest first, with their answers and IP addresses. Without a status it gives submitted entries and drafts, but no spam. The answers are in meta under the key of each field.',
	},
	'entries.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-entry/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one entry with its answers, the user who sent it and the IP address. is_draft is 0 for a submitted entry, 1 for a draft and 4 for spam.',
	},
	'entries.markSpam': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/mark-entry-spam/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Moves a submitted entry to spam. It leaves the lists and numbers of the form. An administrator can bring it back in WordPress, and Formidable Forms Pro deletes old spam after a while. Needs Formidable Forms 7.1.',
	},
	'entries.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/delete-entry/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an entry for good. Actions of add-ons that are set to run when an entry is deleted run as well.',
	},
	'formActions.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-form-actions/run',
		query: ['form_id', 'type', 'post_status', 'page', 'page_size'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists what a form does when someone sends it: emails, confirmations and actions of add-ons. Of actions of add-ons, logins and keys are left out, groups of settings show as (hidden), and of an address only the host is shown.',
	},
	'formActions.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-form-action/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one action with its settings. Of actions of add-ons, logins and keys are left out, groups of settings show as (hidden), and of an address only the host is shown.',
	},
	'formActions.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/create-form-action/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Adds an email, a confirmation or an action of an add-on to a form. It runs each time someone sends the form, starting at once unless post_status is draft. The first confirmation of a form, even a draft, switches off the text or address in the settings of the form. Visitors then read a standard text until a confirmation is on. A draft or a form in the trash that still has such a text of its own is refused, because Formidable would publish it.',
	},
	'formActions.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/update-form-action/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes an action, or switches it on or off. What you leave out stays. The next person who sends the form gets the change.',
	},
	'formActions.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/delete-form-action/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an action for good. formActions.update with post_status draft only switches it off.',
	},
	'styles.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-styles/run',
		query: ['page_size'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the styles, which set the colors, sizes and fonts of forms.',
	},
	'styles.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-style/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description: 'Gives one style with all its settings.',
	},
	'styles.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/update-style/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes the name or the looks of a style. What you leave out stays. Every form with this style changes at once.',
	},
	'payments.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-payments/run',
		query: ['form_id', 'status', 'page', 'page_size', 'order_by', 'order'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the payments people made through forms, the newest first. Amounts are in the currency set in the payment action of the form. A site without a payment service has none.',
	},
	'payments.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-payment/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one payment with its amount, its status and its number at the payment service.',
	},
	'payments.refund': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/refund-payment/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Pays a payment back in full through Stripe, Square or PayPal. A subscription it belongs to goes on: subscriptions.cancel ends that. Emails and other actions that are set for a refunded payment run as well.',
	},
	'payments.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/delete-payment/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the record of a payment in Formidable. The money stays where it is: payments.refund pays it back. Needs an administrator.',
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-subscriptions/run',
		query: ['form_id', 'status', 'page', 'page_size', 'order_by', 'order'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the subscriptions people started through forms, the newest first. future_cancel means canceled, but running until the end of the paid time.',
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-subscription/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one subscription with its amount, its rhythm and the next day it is charged.',
	},
	'subscriptions.cancel': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/cancel-subscription/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancels a subscription at Stripe, Square or PayPal, so the customer is not charged again. It cannot be started again.',
	},
	'subscriptions.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/delete-subscription/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the record of a subscription in Formidable. The customer is still charged: use subscriptions.cancel to stop that. Needs an administrator.',
	},
	'stats.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-stats/run',
		query: ['type', 'field_ids'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Counts or adds up the answers to one or more fields, for example the total of a number field. Needs Formidable Forms Pro.',
	},
	'applications.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-applications/run',
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the applications. In Formidable an application groups forms, views and pages that belong together. Needs Formidable Forms Pro.',
	},
	'applications.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-application/run',
		query: ['application_id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one application with how many forms, views and pages it has. Needs Formidable Forms Pro.',
	},
	'applications.listItems': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-application-items/run',
		query: ['application_id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the forms, views and pages in an application. Needs Formidable Forms Pro.',
	},
	'applications.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/create-application/run',
		body: 'json',
		mixed: true,
		riskLevel: 'write',
		description:
			'Creates an empty application. Forms, views and pages are put into it in WordPress. Needs Formidable Forms Pro.',
	},
	'views.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/list-views/run',
		query: ['form_id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the views. A view shows the entries of a form on the site. Needs the Formidable Views add-on, 5.13 or later.',
	},
	'views.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/get-view/run',
		query: ['id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives one view with its content, its filters and its address. Needs the Formidable Views add-on, 5.13 or later.',
	},
	'views.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/create-view/run',
		body: 'json',
		mixed: true,
		riskLevel: 'write',
		description:
			'Creates a view of the entries of a form. It is private until views.update publishes it. Needs the Formidable Views add-on, 5.13 or later.',
	},
	'views.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/formidable-forms/update-view/run',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes a view or publishes it. What you leave out stays. A published view shows the entries it holds, with all they contain, to anyone who opens it. Needs the Formidable Views add-on, 5.13 or later.',
	},
} as const satisfies Record<string, Route>;
