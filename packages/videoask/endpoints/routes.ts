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
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/me',
		query: [],
		riskLevel: 'read',
		description: 'Read the signed-in VideoAsk user.',
	},
	'organizations.list': {
		method: 'GET',
		path: '/organizations',
		query: [],
		riskLevel: 'read',
		description:
			'List the organizations the signed-in user belongs to. Pass an ID as organization_id in other operations to work in that organization.',
	},
	'organizations.inviteMember': {
		method: 'POST',
		path: '/organizations/{organization_id}/invitations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email someone an invitation to join the organization with the given role and folder access. This gives them access to its videoasks and responses.',
	},
	'organizations.updateDefaults': {
		method: 'PATCH',
		path: '/organizations/{organization_id}/settings',
		query: [],
		riskLevel: 'write',
		description:
			'Set the brand, language, colors and font that new videoasks start with. Existing videoasks keep theirs.',
	},
	'organizations.setWorkingHours': {
		method: 'PUT',
		path: '/organizations/{organization_id}/working-schedule',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace your working hours and vacation dates. This decides when respondents can start a live call with you.',
	},
	'organizations.updateNotifications': {
		method: 'PATCH',
		path: '/organizations/{organization_id}/notifications',
		query: [],
		riskLevel: 'write',
		description:
			'Choose whether you get an email when someone answers without leaving contact details.',
	},
	'forms.list': {
		method: 'GET',
		path: '/forms',
		query: ['limit', 'offset', 'with_count'],
		riskLevel: 'read',
		description:
			'List videoasks, newest first. Raise offset by limit until next is empty. Set with_count to 1 for the total.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.search': {
		method: 'GET',
		path: '/search/forms',
		query: ['limit', 'search'],
		riskLevel: 'read',
		description:
			'Find videoasks by words in the title, oldest first. Pass the returned id to forms.get.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.get': {
		method: 'GET',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a videoask with all its questions and settings.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.getMetrics': {
		method: 'GET',
		path: '/forms/{form_id}/metrics',
		query: ['interval', 'since', 'until'],
		riskLevel: 'read',
		description:
			'Count how many people landed on, interacted with, answered and completed a videoask. Weekly reports cover whole weeks, Monday to Sunday.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.create': {
		method: 'POST',
		path: '/forms',
		query: [],
		riskLevel: 'write',
		description:
			'Create an empty videoask. Add steps with questions.create or questions.createFromFile.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.duplicate': {
		method: 'POST',
		path: '/forms/{form_id}/duplicate',
		query: [],
		riskLevel: 'write',
		description: 'Copy a videoask, into another folder if folder_id is given.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.move': {
		method: 'POST',
		path: '/forms/{form_id}/move',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a videoask to the root folder of another organization. Only the owner of the current organization can do this, and must be a member of the other one.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.restore': {
		method: 'POST',
		path: '/forms/{form_id}/restore',
		query: [],
		riskLevel: 'destructive',
		description:
			'Bring back a videoask deleted in the last 30 days. Use null as folder_id for the root folder. It can be answered again.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.update': {
		method: 'PATCH',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit the title, look, language, contact fields or end screen of a videoask. Fields left out keep their values. Use forms.setVariables, forms.setSharing, forms.setPassword and forms.scheduleClose for access.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.setVariables': {
		method: 'PATCH',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the list of variables of a videoask. Variables left out are removed.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.setNotifications': {
		method: 'PATCH',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Choose whether VideoAsk emails contacts when you send them a message.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.setSharing': {
		method: 'PATCH',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make all answers or messages of a videoask public or private. Public ones can be opened by anyone with the link.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.setPassword': {
		method: 'PATCH',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Protect a videoask with a password, or remove the protection so anyone with the link can answer.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.scheduleClose': {
		method: 'PATCH',
		path: '/forms/{form_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set when a videoask stops taking answers, and the message people see after that. Use null as expired_at to keep it open.',
		headers: { 'organization-id': 'organization_id' },
	},
	'forms.delete': {
		method: 'DELETE',
		path: '/forms/{form_id}?soft_delete=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a videoask, so its link stops working. forms.restore can bring it back for 30 days.',
		headers: { 'organization-id': 'organization_id' },
		empty: true,
	},
	'questions.get': {
		method: 'GET',
		path: '/questions/{question_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one step of a videoask with its media, options and logic.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.create': {
		method: 'POST',
		path: '/questions',
		query: [],
		riskLevel: 'write',
		description:
			'Add a step to a videoask from a media URL or a media_id already in VideoAsk. Give answer types for an open question, or poll_options for a poll. Use questions.createFromFile to upload a file.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.duplicate': {
		method: 'POST',
		path: '/questions/{question_id}/duplicate',
		query: [],
		riskLevel: 'write',
		description:
			'Copy a step within its videoask. Connect the copy with questions.setLogic before people can reach it.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.trim': {
		method: 'POST',
		path: '/questions/{question_id}/trim',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cut the video of a step to the part between start_time and end_time, in milliseconds. This changes the live step. The reply names a task that is still running.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.update': {
		method: 'PATCH',
		path: '/questions/{question_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit the text, script, title or answer type of a step. Fields left out keep their values. Use questions.setPollOptions, questions.setLogic and questions.setPayment for the rest.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.setPollOptions': {
		method: 'PATCH',
		path: '/questions/{question_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the options of a poll. Options left out are removed, so read the step first and send every option you want to keep with its id.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.setLogic': {
		method: 'PATCH',
		path: '/questions/{question_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the rules that decide which step, end screen or web address follows this one. Rules left out are removed.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.setPayment': {
		method: 'PATCH',
		path: '/questions/{question_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn a step into a payment and set the price respondents are asked to pay.',
		headers: { 'organization-id': 'organization_id' },
		fixed: { type: 'payment' },
	},
	'questions.listAnswers': {
		method: 'GET',
		path: '/questions/{question_id}/answers',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'Read the answers to one step, with media links and transcripts. VideoAsk allows 10 of these calls an hour, so use responses.list and responses.get for regular reading.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.getInsights': {
		method: 'GET',
		path: '/questions/{question_id}/insights',
		query: [],
		riskLevel: 'read',
		description:
			'Count the answers to a step, and the votes for each option of a poll.',
		headers: { 'organization-id': 'organization_id' },
	},
	'questions.delete': {
		method: 'DELETE',
		path: '/questions/{question_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a step from its videoask.',
		headers: { 'organization-id': 'organization_id' },
	},
	'responses.list': {
		method: 'GET',
		path: '/forms/{form_id}/conversations',
		query: [
			'limit',
			'offset',
			'exclude_humans',
			'only_unread',
			'only_without_tags',
			'message_status',
			'score_gt',
			'score_lt',
			'tag',
			'created_at_start_date',
			'created_at_end_date',
			'order_by',
		],
		riskLevel: 'read',
		description:
			'List the people who responded to a videoask, filtered by date, tag, score or read state. Use order_by "-latest_interaction" for the newest first. Pass contact_id to responses.get.',
		headers: { 'organization-id': 'organization_id' },
	},
	'responses.get': {
		method: 'GET',
		path: '/forms/{form_id}/contacts/{contact_id}',
		query: ['include_answers', 'include_messages', 'all_answers_transcoded'],
		riskLevel: 'read',
		description:
			'Read one response. Set include_answers and include_messages for the answers with transcripts and the conversation. VideoAsk allows 50 of these calls in 5 minutes.',
		headers: { 'organization-id': 'organization_id' },
	},
	'responses.setRead': {
		method: 'PATCH',
		path: '/conversations/{contact_id}/mark-read',
		query: [],
		riskLevel: 'write',
		description: 'Mark a response as read or unread.',
		headers: { 'organization-id': 'organization_id' },
	},
	'responses.delete': {
		method: 'DELETE',
		path: '/contacts/{contact_id}',
		query: ['form_id'],
		riskLevel: 'destructive',
		description: 'Delete a response with its answers and messages.',
		headers: { 'organization-id': 'organization_id' },
		empty: true,
	},
	'contacts.create': {
		method: 'POST',
		path: '/respondents',
		query: [],
		riskLevel: 'write',
		description: 'Add a person to your VideoAsk contacts.',
		headers: { 'organization-id': 'organization_id' },
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/respondents/{respondent_id}',
		query: [],
		riskLevel: 'write',
		description: 'Edit a contact. responses.list returns the respondent_id.',
		headers: { 'organization-id': 'organization_id' },
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/respondents/{respondent_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a person from your VideoAsk contacts.',
		headers: { 'organization-id': 'organization_id' },
		empty: true,
	},
	'media.get': {
		method: 'GET',
		path: '/media/{media_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the transcript, captions and link of a recording. questions.get and responses.get return the media_id.',
		headers: { 'organization-id': 'organization_id' },
	},
	'media.updateCaptions': {
		method: 'PATCH',
		path: '/media/{media_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Replace the captions of a recording with WebVTT text.',
		headers: { 'organization-id': 'organization_id' },
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: ['limit', 'offset', 'title'],
		riskLevel: 'read',
		description: 'List tags, filtered by title if given.',
		headers: { 'organization-id': 'organization_id' },
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag for sorting responses.',
		headers: { 'organization-id': 'organization_id' },
	},
	'tags.update': {
		method: 'PATCH',
		path: '/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a tag.',
		headers: { 'organization-id': 'organization_id' },
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tag_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a tag and remove it from every response.',
		headers: { 'organization-id': 'organization_id' },
		empty: true,
	},
	'tags.addToResponse': {
		method: 'PATCH',
		path: '/contacts/{contact_id}/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Tag a response. The reply lists all its tags.',
		headers: { 'organization-id': 'organization_id' },
		fixed: { action: 'add' },
	},
	'tags.removeFromResponse': {
		method: 'PATCH',
		path: '/contacts/{contact_id}/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Take a tag off a response. The reply lists the tags that are left.',
		headers: { 'organization-id': 'organization_id' },
		fixed: { action: 'remove' },
	},
	'folders.create': {
		method: 'POST',
		path: '/folders',
		query: [],
		riskLevel: 'write',
		description: 'Create a folder for videoasks.',
		headers: { 'organization-id': 'organization_id' },
	},
	'folders.update': {
		method: 'PATCH',
		path: '/folders/{folder_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Rename a folder. forms.list and forms.get return the folder_id.',
		headers: { 'organization-id': 'organization_id' },
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/folders/{folder_id}?soft_delete=true',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a folder. Check what is in it first.',
		headers: { 'organization-id': 'organization_id' },
		empty: true,
	},
	'languages.create': {
		method: 'POST',
		path: '/custom-languages',
		query: [],
		riskLevel: 'write',
		description:
			'Create your own wording for the buttons and prompts respondents see. Apply it with custom_language in forms.update.',
		headers: { 'organization-id': 'organization_id' },
	},
	'brands.list': {
		method: 'GET',
		path: '/brandings',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List brands, newest first.',
		headers: { 'organization-id': 'organization_id' },
	},
	'brands.get': {
		method: 'GET',
		path: '/brandings/{branding_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a brand with its logo, web address and custom domain.',
		headers: { 'organization-id': 'organization_id' },
	},
	'brands.create': {
		method: 'POST',
		path: '/brandings',
		query: [],
		riskLevel: 'write',
		description:
			'Create a brand. Upload its logo and favicon with brands.uploadImage first and pass the image_id. Add a domain with brands.setDomain.',
		headers: { 'organization-id': 'organization_id' },
	},
	'brands.update': {
		method: 'PATCH',
		path: '/brandings/{branding_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit the name, logo, favicon or web address of a brand. Videoasks that use it change right away.',
		headers: { 'organization-id': 'organization_id' },
	},
	'brands.setDomain': {
		method: 'PATCH',
		path: '/brandings/{branding_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set or remove the domain that serves the videoasks of a brand. Links on the old domain can stop working.',
		headers: { 'organization-id': 'organization_id' },
	},
	'webhooks.list': {
		method: 'GET',
		path: '/forms/{form_id}/webhooks',
		query: [],
		riskLevel: 'read',
		description: 'List the webhooks of a videoask. Header values are hidden.',
		headers: { 'organization-id': 'organization_id' },
	},
	'webhooks.get': {
		method: 'GET',
		path: '/forms/{form_id}/webhooks/{tag}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook by its tag. Header values are hidden.',
		headers: { 'organization-id': 'organization_id' },
	},
	'webhooks.save': {
		method: 'PUT',
		path: '/forms/{form_id}/webhooks/{tag}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create the webhook with this tag, or replace it. The address receives names, contact details and answers. VideoAsk does not sign deliveries, so send a secret header and check it.',
		headers: { 'organization-id': 'organization_id' },
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/forms/{form_id}/webhooks/{tag}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook, so its address stops getting responses.',
		headers: { 'organization-id': 'organization_id' },
		empty: true,
	},
} as const satisfies Record<string, Route>;
