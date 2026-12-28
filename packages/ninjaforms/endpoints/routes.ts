import type { Route } from '../transport';

// https://ninjaforms.com/docs/abilities-api/
export const routes = {
	'forms.list': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/list-forms/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the forms, the newest first, with how many fields and actions each has.',
	},
	'forms.get': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/get-form/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives one form with its settings, fields, actions and calculations. The text of its emails is not in it, nor their sender and who gets a copy.',
	},
	'forms.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/create-form/run',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a form with its fields and what happens after it is sent. Nobody sees it until it is put on a page. Without actions, each submission is emailed to the administrator of the site.',
	},
	'forms.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/update-form/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the title or the look of a form. What you leave out stays. Visitors of a page with this form see the change at once.',
	},
	'forms.duplicate': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/duplicate-form/run',
		body: 'json',
		riskLevel: 'write',
		description:
			'Copies a form with its fields, actions and calculations, without its submissions. Its public link is not copied, its emails are.',
	},
	'forms.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/delete-form/run',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a form with everything in it, also all its submissions. This cannot be undone. Ninja Forms keeps this off until an administrator allows it, and advises against that on a live site.',
	},
	'forms.setPublicLink': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/get-public-link/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches the public link of a form on or off. With it, anyone who has the address can open and send the form without a page on the site.',
	},
	'forms.export': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/export-form-definition/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives a form as the text of a .nff file, to keep it or to import it on another site. Submissions are not in it. Logins, keys and addresses saved in the actions of add-ons are.',
	},
	'forms.import': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/import-form/run',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a form from the text of a .nff file. A public link in it is left out, its emails are kept and go out once people use the form.',
	},
	'fields.listTypes': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/list-field-types/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the types of field this site can add. Add-ons bring more.',
	},
	'fields.add': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/add-field/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a field to a form, before the button unless order says otherwise. Visitors of a page with this form see the change at once.',
	},
	'fields.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/update-field/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a field. What you leave out stays. Visitors of a page with this form see the change at once.',
	},
	'fields.reorder': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/reorder-fields/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts the fields of a form in a new order. Visitors of a page with this form see the change at once.',
	},
	'fields.remove': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/remove-field/run',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a field and every answer people gave to it. When there are answers it stops and says how many submissions hold one. Answers of submissions in the trash are not counted, and they go too. This cannot be undone.',
	},
	'actions.list': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/list-actions/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists what happens after someone sends the form: emails, redirects, texts and storing the submission. The text of an email, its sender and who gets a copy are not shown.',
	},
	'actions.add': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/add-action/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds an action that runs each time someone sends the form, for example an email. It works at once when the form is on the site. Emails go out as HTML.',
	},
	'actions.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/update-action/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an action, or switches it on or off. What you leave out stays. An email that gets a new message goes out as HTML from then on.',
	},
	'actions.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/delete-action/run',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an action of a form. Without its save action a form no longer stores submissions. actions.update with active false only switches it off.',
	},
	'calculations.list': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/list-calculations/run',
		body: 'json',
		riskLevel: 'read',
		description: 'Lists the calculations of a form with their formulas.',
	},
	'calculations.add': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/add-calculation/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a calculation to a form, such as a total price. Visitors of a page with this form see the change at once.',
	},
	'calculations.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/update-calculation/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the formula of a calculation or how its result is written. What you leave out stays. Visitors of a page with this form see the change at once.',
	},
	'calculations.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/delete-calculation/run',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a calculation. Texts and formulas that use it stop working.',
	},
	'submissions.list': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/get-submissions/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the submissions of a form with their dates, without the answers. It gives all of them at once, so narrow it down on a busy form. Those in the trash are not in it.',
	},
	'submissions.get': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/get-submission/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives one submission with its date, the user who sent it and the raw answers. submissions.getAnswers gives them with the names of the fields.',
	},
	'submissions.getAnswers': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/get-submission-fields/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives the answers of one submission with the name and type of each field.',
	},
	'submissions.export': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/export-submissions/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives the submissions of a form with all answers, as a CSV table or as JSON.',
	},
	'submissions.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/update-submission/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes answers in a submission. The old ones are gone. Ninja Forms keeps this off until an administrator allows it, and advises against that on a live site.',
	},
	'submissions.trash': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/delete-submission/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a submission in the trash. It can be put back in WordPress, which deletes it for good after 30 days, or as many as the site has set. Ninja Forms keeps this off until an administrator allows it, and advises against that on a live site.',
	},
	'submissions.delete': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/delete-submission/run',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a submission for good. Ninja Forms keeps this off until an administrator allows it, and advises against that on a live site.',
	},
	'pages.find': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/embed-form/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Finds the page or post a form should go on, and lists its blocks so you can choose a place.',
	},
	'pages.embedForm': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/embed-form/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a form on an existing page or post. If the page is published, visitors see the form at once. A page with a backslash in it only takes the metabox, and next to a block some more pages are refused. If the WordPress user may not save unfiltered HTML, WordPress also takes scripts and other special HTML out of the rest of the page.',
	},
	'pages.create': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/embed-form/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a page or post with a form on it. With the status publish visitors see it at once.',
	},
	'settings.get': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/get-plugin-settings/run',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives the settings that hold for all forms, such as currency and date format. The secret keys of reCAPTCHA, hCaptcha and Turnstile are left out, and so are settings of add-ons.',
	},
	'settings.update': {
		method: 'POST',
		path: '/wp-json/wp-abilities/v1/abilities/ninjaforms/update-plugin-settings/run',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes settings that hold for all forms of the site at once. What you leave out stays.',
	},
} as const satisfies Record<string, Route>;
