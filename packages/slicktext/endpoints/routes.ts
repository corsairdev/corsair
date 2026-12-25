import type { Route } from '../transport';

// https://api.slicktext.com/docs/v2/overview
export const routes = {
	'brand.get': {
		method: 'GET',
		path: '/brands',
		riskLevel: 'read',
		description:
			'Get the brand this API key belongs to, with its id, opt-in texts and settings.',
	},
	'brand.getUsage': {
		method: 'GET',
		path: '/brands/{brand_id}/usage',
		riskLevel: 'read',
		description: 'See how many message credits are used and left.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/brands/{brand_id}/campaigns',
		query: ['status', 'name', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List campaigns, sent and unsent, with their status and audience.',
	},
	'campaigns.createDraft': {
		method: 'POST',
		path: '/brands/{brand_id}/campaigns',
		body: 'json',
		riskLevel: 'write',
		description:
			'Save a campaign as a draft. Nothing is sent until campaigns.send or campaigns.schedule.',
	},
	'campaigns.createAndSchedule': {
		method: 'POST',
		path: '/brands/{brand_id}/campaigns',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a campaign that texts everyone in the lists and segments at a set time and uses credits. campaigns.moveToDraft stops it before then.',
	},
	'campaigns.createAndSend': {
		method: 'POST',
		path: '/brands/{brand_id}/campaigns',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Text everyone in the lists and segments right away. This uses credits and cannot be stopped or taken back.',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/brands/{brand_id}/campaigns/{id}',
		riskLevel: 'read',
		description: 'Get one campaign with its audience and how far it is.',
	},
	'campaigns.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/campaigns/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an unsent campaign. A scheduled one goes out with the new text to the new audience. Lists and segments given here replace the ones it had. SlickText does not say whether values you leave out stay, so compare the reply before it goes out.',
	},
	'campaigns.schedule': {
		method: 'PUT',
		path: '/brands/{brand_id}/campaigns/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the time an unsent campaign goes out to its audience, which is read first and must not be empty. One with all_contacts 1 goes to every contact. This uses credits then. campaigns.moveToDraft stops it before that.',
	},
	'campaigns.send': {
		method: 'PUT',
		path: '/brands/{brand_id}/campaigns/{id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an unsent campaign to its whole audience right away. The audience is read first and must not be empty. One with all_contacts 1 goes to every contact. This uses credits and cannot be stopped or taken back. Check it with campaigns.get first.',
	},
	'campaigns.moveToDraft': {
		method: 'PUT',
		path: '/brands/{brand_id}/campaigns/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Turn a scheduled campaign back into a draft, so it is not sent.',
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/campaigns/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a scheduled or draft campaign. One that was sent cannot be deleted.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/brands/{brand_id}/contacts',
		query: [
			'opt_in_status',
			'mobile_number',
			'email',
			'first_name',
			'last_name',
			'city',
			'state',
			'zip',
			'source',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'List contacts. Every filter is an exact match and capitals count.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/brands/{brand_id}/contacts',
		body: 'json',
		riskLevel: 'write',
		description:
			"Add a contact who is not subscribed, so campaigns do not text them. SlickText does not say what happens to a number that is already saved, so look it up with contacts.list first. The account's automations may message the contact.",
	},
	'contacts.createWithOptInText': {
		method: 'POST',
		path: '/brands/{brand_id}/contacts',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Add a contact and text them the double opt-in message of the brand. They are subscribed when they agree. This uses credits. SlickText does not say what happens to a number that is already saved, so look it up with contacts.list first. The account's automations may message the contact.",
	},
	'contacts.createSubscribed': {
		method: 'POST',
		path: '/brands/{brand_id}/contacts',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Add a contact as subscribed, so campaigns text them. Only for people who gave explicit permission to be texted, and never for someone who opted out, unless they asked for it again. They get no confirmation. SlickText does not say what happens to a number that is already saved, so look it up with contacts.list first. The account's automations may message the contact.",
	},
	'contacts.get': {
		method: 'GET',
		path: '/brands/{brand_id}/contacts/{id}',
		riskLevel: 'read',
		description: 'Get one contact.',
	},
	'contacts.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/contacts/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			"Change the details of a contact. SlickText does not say whether values you leave out stay, so compare the reply. The account's automations may message the contact.",
	},
	'contacts.setMobileNumber': {
		method: 'PUT',
		path: '/brands/{brand_id}/contacts/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change the phone number of a contact. Later messages go to the new number. The account's automations may message the contact.",
	},
	'contacts.setOptInStatus': {
		method: 'PUT',
		path: '/brands/{brand_id}/contacts/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Subscribe, unsubscribe or block a contact. Subscribe only people who gave explicit permission to be texted, and never someone who opted out, unless they asked for it again. The account's automations may message the contact.",
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/contacts/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact with all details. The contact is not told.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/brands/{brand_id}/custom-fields',
		query: ['data_type', 'internal_name', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List your own contact fields. custom_fields of a contact uses internal_name.',
	},
	'customFields.create': {
		method: 'POST',
		path: '/brands/{brand_id}/custom-fields',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a contact field. The reply holds its internal_name.',
	},
	'customFields.get': {
		method: 'GET',
		path: '/brands/{brand_id}/custom-fields/{id}',
		riskLevel: 'read',
		description: 'Get one contact field.',
	},
	'customFields.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/custom-fields/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change a contact field. Its internal_name stays the same.',
	},
	'customFields.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/custom-fields/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact field with its values on every contact.',
	},
	'keywords.list': {
		method: 'GET',
		path: '/brands/{brand_id}/keywords',
		query: ['active', 'word', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the words people can text in, with the replies they get.',
	},
	'keywords.get': {
		method: 'GET',
		path: '/brands/{brand_id}/keywords/{id}',
		riskLevel: 'read',
		description: 'Get one keyword with its replies and lists.',
	},
	'keywords.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/keywords/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a keyword. People can no longer join by texting it.',
	},
	'lists.list': {
		method: 'GET',
		path: '/brands/{brand_id}/lists',
		query: ['name', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the contact lists.',
	},
	'lists.create': {
		method: 'POST',
		path: '/brands/{brand_id}/lists',
		body: 'json',
		riskLevel: 'write',
		description: 'Create an empty list.',
	},
	'lists.get': {
		method: 'GET',
		path: '/brands/{brand_id}/lists/{id}',
		riskLevel: 'read',
		description: 'Get one list.',
	},
	'lists.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/lists/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name or description of a list.',
	},
	'lists.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/lists/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a list. Its contacts stay in the brand.',
	},
	'lists.countContacts': {
		method: 'GET',
		path: '/brands/{brand_id}/lists/{id}/contacts/count',
		riskLevel: 'read',
		description: 'Count the contacts of a list, whatever their opt-in status.',
	},
	'lists.listContacts': {
		method: 'GET',
		path: '/brands/{brand_id}/lists/{id}/contacts',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the contacts of a list.',
	},
	'lists.addContacts': {
		method: 'POST',
		path: '/brands/{brand_id}/lists/contacts',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			"Put contacts on lists. Campaigns to these lists text the subscribed ones. The account's automations may message the contact.",
	},
	'lists.removeContacts': {
		method: 'DELETE',
		path: '/brands/{brand_id}/lists/contacts',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description: 'Take contacts off lists. The contacts stay in the brand.',
	},
	'segments.list': {
		method: 'GET',
		path: '/brands/{brand_id}/segments',
		query: ['name', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the segments: groups of contacts that fill themselves by rules.',
	},
	'segments.get': {
		method: 'GET',
		path: '/brands/{brand_id}/segments/{id}',
		riskLevel: 'read',
		description: 'Get one segment. The rules are not included.',
	},
	'segments.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/segments/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name or description of a segment. Its rules can only be changed in the dashboard.',
	},
	'segments.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/segments/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a segment. Its contacts stay in the brand. It can only be made again in the dashboard.',
	},
	'segments.countContacts': {
		method: 'GET',
		path: '/brands/{brand_id}/segments/{id}/contacts/count',
		riskLevel: 'read',
		description:
			'Count the contacts of a segment, whatever their opt-in status unless its rules filter on it.',
	},
	'segments.listContacts': {
		method: 'GET',
		path: '/brands/{brand_id}/segments/{id}/contacts',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the contacts of a segment.',
	},
	'messages.list': {
		method: 'GET',
		path: '/brands/{brand_id}/messages',
		query: ['status', 'direction', 'source', 'source_id', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List sent and received messages with their text and status.',
	},
	'links.list': {
		method: 'GET',
		path: '/brands/{brand_id}/links',
		query: ['active', 'name', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the short links with their clicks.',
	},
	'links.create': {
		method: 'POST',
		path: '/brands/{brand_id}/links',
		body: 'json',
		riskLevel: 'write',
		description: 'Make a short link.',
	},
	'links.get': {
		method: 'GET',
		path: '/brands/{brand_id}/links/{id}',
		riskLevel: 'read',
		description: 'Get one short link with its clicks.',
	},
	'links.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/links/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a short link. Messages already sent then lead to the new address, or nowhere when it is off.',
	},
	'links.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/links/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a short link with all its click and revenue data.',
	},
	'popups.list': {
		method: 'GET',
		path: '/brands/{brand_id}/website-popups',
		query: ['active', 'name', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the sign-up popups for your website.',
	},
	'popups.get': {
		method: 'GET',
		path: '/brands/{brand_id}/website-popups/{id}',
		riskLevel: 'read',
		description: 'Get one popup with its rules and HTML.',
	},
	'popups.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/website-popups/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name or description of a popup.',
	},
	'popups.setActive': {
		method: 'PUT',
		path: '/brands/{brand_id}/website-popups/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Show a popup to the visitors of your website, or stop showing it.',
	},
	'popups.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/website-popups/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a popup. It disappears from your website.',
	},
	'workflows.list': {
		method: 'GET',
		path: '/brands/{brand_id}/workflows',
		query: ['active', 'name', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the workflows: automatic series of messages and actions.',
	},
	'workflows.get': {
		method: 'GET',
		path: '/brands/{brand_id}/workflows/{id}',
		riskLevel: 'read',
		description:
			'Get one workflow with its entry rule. Its steps are only in the dashboard.',
	},
	'workflows.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/workflows/{id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name or description of a workflow.',
	},
	'workflows.setEntryRule': {
		method: 'PUT',
		path: '/brands/{brand_id}/workflows/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set how often a contact can enter a workflow. A looser rule on a running workflow can text people again.',
	},
	'workflows.setActive': {
		method: 'PUT',
		path: '/brands/{brand_id}/workflows/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn a workflow on or off. A running workflow texts contacts by itself and uses credits.',
	},
	'workflows.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/workflows/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a workflow. It can only be made again in the dashboard.',
	},
	'conversations.list': {
		method: 'GET',
		path: '/brands/{brand_id}/inbox-threads',
		query: ['status', '_contact_id', '_assigned_to_user_id', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List inbox conversations with their last message.',
	},
	'conversations.get': {
		method: 'GET',
		path: '/brands/{brand_id}/inbox-threads/{id}/content',
		riskLevel: 'read',
		description:
			'Get one conversation. messages.list with the source InboxThread has the messages.',
	},
	'conversations.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/inbox-threads/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Assign, tag, close or reopen a conversation, or mark it read or unread.',
	},
	'inboxTags.list': {
		method: 'GET',
		path: '/brands/{brand_id}/inbox-tags',
		query: ['name', 'untag_on_thread_close', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the tags for conversations.',
	},
	'inboxTags.get': {
		method: 'GET',
		path: '/brands/{brand_id}/inbox-tags/{id}',
		riskLevel: 'read',
		description: 'Get one conversation tag.',
	},
	'inboxTags.update': {
		method: 'PUT',
		path: '/brands/{brand_id}/inbox-tags/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a conversation tag. New tags are made in the dashboard.',
	},
	'inboxTags.delete': {
		method: 'DELETE',
		path: '/brands/{brand_id}/inbox-tags/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a conversation tag.',
	},
	'analytics.countContacts': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/contacts',
		query: ['group'],
		riskLevel: 'read',
		description: 'Count the contacts, by source or opt-in status when asked.',
	},
	'analytics.getContactGrowth': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/contacts/growth',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description: 'See how the number of contacts grew.',
	},
	'analytics.getContactChanges': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/contacts/create-delete-events',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description: 'See how many contacts were added and deleted.',
	},
	'analytics.getOptInChanges': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/contacts/opt-in-status-events',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description: 'See how many contacts subscribed and unsubscribed.',
	},
	'analytics.getCampaigns': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/campaigns',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description: 'See totals over all campaigns.',
	},
	'analytics.getCampaign': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/campaigns/{campaign_id}',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description:
			'See clicks, unsubscribes, orders and revenue of one campaign.',
	},
	'analytics.getMessages': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/messages',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description: 'See how many messages were sent and received.',
	},
	'analytics.getCredits': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/message/credits',
		query: ['group', 'compare', 'start', 'end', 'frequency'],
		riskLevel: 'read',
		description: 'See how many message credits were used.',
	},
	'analytics.getInboxUsers': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/inbox/users',
		query: ['compare', 'start', 'end'],
		riskLevel: 'read',
		description: 'See how fast each teammate answers and closes conversations.',
	},
	'analytics.getInboxTags': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/inbox/tags',
		query: ['compare', 'start', 'end'],
		riskLevel: 'read',
		description: 'See how conversations go by tag.',
	},
	'analytics.getWorkflow': {
		method: 'GET',
		path: '/brands/{brand_id}/analytics/workflows/{id}',
		riskLevel: 'read',
		description:
			'See how many contacts went through a workflow, and what it brought.',
	},
} as const satisfies Record<string, Route>;
