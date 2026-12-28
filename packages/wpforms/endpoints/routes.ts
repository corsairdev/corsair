import type { Route } from '../transport';

// https://wpforms.com/developers/wpforms-rest-api/
export const routes = {
	'forms.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/list-forms/run',
		query: ['status', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'Lists the forms you can see, with their titles and dates.',
	},
	'forms.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/get-form/run',
		query: ['form_id', 'include_fields'],
		riskLevel: 'read',
		description:
			'Gives one form with its fields and its main settings. Choices, placeholders, default values and notifications are not in it.',
	},
	'forms.getStats': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/get-form-stats/run',
		query: ['form_id'],
		riskLevel: 'read',
		description:
			'Counts the entries of a form, all, unread and starred. Without WPForms Pro entries_available is false and there are no numbers.',
	},
	'forms.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/create-form/run',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a form with its fields. Nobody sees it until someone puts it on a page. From then on WPForms emails each entry to the administrator of the site. Its spam protection is off, and notifications are set in WordPress.',
	},
	'forms.updateSettings': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/update-form-settings/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the title, the description or the button text of a form. What you leave out stays. If the form is on a page, visitors see the change at once. If the WordPress user may not save unfiltered HTML (site administrators in a multisite network, or sites that switch it off), WPForms removes the HTML from the whole form with each change. It also takes backslashes out of the whole form, as its form builder does.',
	},
	'fields.listTypes': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/describe-editing-schema/run',
		riskLevel: 'read',
		description:
			'Lists the types of field this site can add, with the properties of each, and the form settings that can be changed. WPForms Pro has more types.',
	},
	'fields.add': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/add-field/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a field at the end of a form. If the form is on a page, visitors see the change at once. If the WordPress user may not save unfiltered HTML (site administrators in a multisite network, or sites that switch it off), WPForms removes the HTML from the whole form with each change. It also takes backslashes out of the whole form, as its form builder does.',
	},
	'fields.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/update-field/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a field. What you leave out stays. Properties this type of field does not have come back in ignored. If the form is on a page, visitors see the change at once. If the WordPress user may not save unfiltered HTML (site administrators in a multisite network, or sites that switch it off), WPForms removes the HTML from the whole form with each change. It also takes backslashes out of the whole form, as its form builder does.',
	},
	'entries.list': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/get-entry-summaries/run',
		query: ['form_id', 'status', 'type', 'include_fields', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the entries of a form, the completed ones unless status says otherwise. Needs WPForms Pro.',
	},
	'entries.get': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/get-entry/run',
		query: ['entry_id', 'include_fields'],
		riskLevel: 'read',
		description:
			'Gives one entry with its answers and the IP address it came from. Needs WPForms Pro.',
	},
	'entries.search': {
		method: 'GET',
		path: '/wp-json/wp-abilities/v1/abilities/wpforms/search-entries/run',
		query: [
			'form_id',
			'search',
			'field_id',
			'field_value',
			'date_from',
			'date_to',
			'status',
			'type',
			'include_fields',
			'limit',
			'page',
			'orderby',
			'order',
		],
		riskLevel: 'read',
		description:
			'Finds entries in one form or in all of them, by words, by the answer to one field or by date. Needs WPForms Pro.',
	},
} as const satisfies Record<string, Route>;
