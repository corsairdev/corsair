import type { Route } from '../transport';

// https://help.ortto.com/a-250-api-reference
export const routes = {
	'people.list': {
		method: 'POST',
		path: '/person/get',
		body: 'json',
		riskLevel: 'read',
		description:
			'List people, or find them by words or a filter. Name the fields you want: without them you get ids only.',
	},
	'people.getByIds': {
		method: 'POST',
		path: '/person/get-by-ids',
		body: 'json',
		riskLevel: 'read',
		description: 'Get people by their ids.',
	},
	'people.getSubscriptions': {
		method: 'POST',
		path: '/person/subscriptions',
		body: 'json',
		riskLevel: 'read',
		description:
			'See which audiences people are in, and whether they can be emailed and texted.',
	},
	'people.listActivities': {
		method: 'POST',
		path: '/person/get/activities',
		body: 'json',
		riskLevel: 'read',
		description:
			'List what one person did, such as opened emails and clicks. One call a second.',
	},
	'people.update': {
		method: 'POST',
		path: '/person/merge',
		body: 'json',
		empty: true,
		lines: 'people',
		queue: 'async',
		fixed: { skip_non_existing: true },
		riskLevel: 'write',
		description:
			'Change people who exist: fields and tags, up to 100. Nobody new is created, and the permission fields are refused here. Fields you leave out stay, and null empties one. This can start a journey that messages the person.',
	},
	'people.merge': {
		method: 'POST',
		path: '/person/merge',
		body: 'json',
		empty: true,
		lines: 'people',
		queue: 'async',
		riskLevel: 'destructive',
		description:
			'Create people, or change the ones who exist, up to 100. New people are subscribed to email, so add only people who agreed. On someone who exists, "bol::p": false unsubscribes them from email, and true subscribes them again after they opted out. To save new people as not subscribed, send "bol::p": false together with merge_strategy 3, which leaves people who exist as they are. Read the status of each person in the reply: suppressed or invalid means not saved. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. This can start a journey that messages the person. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit.',
	},
	'people.archive': {
		method: 'PUT',
		path: '/person/archive',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Archive people, up to 100. Ortto deletes them for good after 29 days, unless people.restore brings them back before. If something an archived person does reaches Ortto in that time, it can add them again as someone new and subscribed, even if they had unsubscribed.',
	},
	'people.restore': {
		method: 'PUT',
		path: '/person/restore',
		body: 'json',
		riskLevel: 'write',
		description:
			'Bring archived people back, up to 100. This can start a journey that messages the person. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit.',
	},
	'people.delete': {
		method: 'DELETE',
		path: '/person/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete archived people for good, up to 100.',
	},
	'accounts.archive': {
		method: 'PUT',
		path: '/accounts/archive',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Archive accounts, up to 100. This takes all their people out of them, and Ortto does not say that accounts.restore puts them back. No call lists archived accounts, so keep the ids.',
	},
	'accounts.restore': {
		method: 'PUT',
		path: '/accounts/restore',
		body: 'json',
		riskLevel: 'write',
		description:
			'Bring archived accounts back, up to 100. Ortto does not say that their people are in them again. This can start an account journey, which messages everyone in the account.',
	},
	'accounts.delete': {
		method: 'DELETE',
		path: '/accounts/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete archived accounts for good, up to 100.',
	},
	'accounts.list': {
		method: 'POST',
		path: '/accounts/get',
		body: 'json',
		riskLevel: 'read',
		description:
			'List accounts (companies), or find them by name or a filter. Name the fields you want: without them you get ids only.',
	},
	'accounts.getByIds': {
		method: 'POST',
		path: '/accounts/get-by-ids',
		body: 'json',
		riskLevel: 'read',
		description: 'Get accounts by their ids.',
	},
	'accounts.merge': {
		method: 'POST',
		path: '/accounts/merge',
		body: 'json',
		empty: true,
		lines: 'accounts',
		queue: 'async',
		riskLevel: 'write',
		description:
			'Create accounts, or change the ones that exist, up to 100. Fields you leave out stay, and null empties one. This can start an account journey, which messages everyone in the account.',
	},
	'accounts.addPeople': {
		method: 'PUT',
		path: '/accounts/contacts/add',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Put people in an account, at most 3,000 in one. A person is in one account at a time, so they leave the one they were in. This can start an account journey, which messages everyone in the account.',
	},
	'accounts.removePeople': {
		method: 'PUT',
		path: '/accounts/contacts/remove',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Take people out of an account. The people stay in Ortto. This can start an account journey, which messages everyone in the account.',
	},
	'personFields.list': {
		method: 'POST',
		path: '/person/custom-field/get',
		riskLevel: 'read',
		description:
			'List the custom fields of people, with their IDs and choices.',
	},
	'personFields.create': {
		method: 'POST',
		path: '/person/custom-field/create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a custom field for people. It can be deleted only in Ortto, under Settings, Customer data, Fields.',
	},
	'personFields.addOptions': {
		method: 'PUT',
		path: '/person/custom-field/update',
		body: 'json',
		riskLevel: 'write',
		description: 'Add choices to a select field.',
	},
	'personFields.removeOptions': {
		method: 'PUT',
		path: '/person/custom-field/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take choices away from a select field. People who have one keep showing it until someone changes them by hand.',
	},
	'personFields.replaceOptions': {
		method: 'PUT',
		path: '/person/custom-field/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all choices of a select field. People who have a choice you leave out keep showing it until someone changes them by hand.',
	},
	'accountFields.list': {
		method: 'POST',
		path: '/accounts/custom-field/get',
		riskLevel: 'read',
		description:
			'List the custom fields of accounts, with their IDs and choices.',
	},
	'accountFields.create': {
		method: 'POST',
		path: '/accounts/custom-field/create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a custom field for accounts. It can be deleted only in Ortto, under Settings, Customer data, Fields.',
	},
	'accountFields.addOptions': {
		method: 'PUT',
		path: '/accounts/custom-field/update',
		body: 'json',
		fixed: { track_changes: false },
		riskLevel: 'write',
		description: 'Add choices to a select field.',
	},
	'accountFields.removeOptions': {
		method: 'PUT',
		path: '/accounts/custom-field/update',
		body: 'json',
		fixed: { track_changes: false },
		riskLevel: 'destructive',
		description:
			'Take choices away from a select field. Accounts that have one keep showing it until someone changes them by hand.',
	},
	'accountFields.replaceOptions': {
		method: 'PUT',
		path: '/accounts/custom-field/update',
		body: 'json',
		fixed: { track_changes: false },
		riskLevel: 'destructive',
		description:
			'Replace all choices of a select field. Accounts that have a choice you leave out keep showing it until someone changes them by hand.',
	},
	'tags.list': {
		method: 'POST',
		path: '/tags/get',
		body: 'json',
		riskLevel: 'read',
		description:
			'List tags, or find them by name, with how many people have each.',
	},
	'audiences.list': {
		method: 'POST',
		path: '/audiences/get',
		body: 'json',
		riskLevel: 'read',
		description:
			'List audiences, or find them by name, with how many members and subscribers each has.',
	},
	'audiences.setSubscriptions': {
		method: 'PUT',
		path: '/audience/subscribe',
		body: 'json',
		empty: true,
		lines: 'people',
		queue: 'async',
		riskLevel: 'destructive',
		description:
			'Subscribe or unsubscribe members of one audience for email or SMS. Record only what the person asked for. Someone who is not a member stays as they are, so read the status of each person in the reply. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one.',
	},
	'activities.create': {
		method: 'POST',
		path: '/activities/create',
		body: 'json',
		empty: true,
		lines: 'activities',
		queue: 'async',
		riskLevel: 'write',
		description:
			'Record what people did, for people you know by person_id. Up to 100 at once, and 50 of one activity for a person in 24 hours. Read each line of the reply: person_status invalid means the person was not found and nothing was recorded. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. An attribute that belongs to a field of the person overwrites that field. This can start a journey that messages the person. Only events of the last 6 hours do.',
	},
	'activities.createWithPerson': {
		method: 'POST',
		path: '/activities/create',
		body: 'json',
		empty: true,
		lines: 'activities',
		queue: 'async',
		riskLevel: 'destructive',
		description:
			'Record what people did and save the people along with it. Someone Ortto does not know is created and subscribed to email. On someone who exists, "bol::p": false unsubscribes them from email, and true subscribes them again after they opted out. To save new people as not subscribed, send "bol::p": false together with merge_strategy 3, which leaves people who exist as they are. The event is still recorded for people who exist. person_status invalid means nothing was recorded for that person. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. This can start a journey that messages the person. Only events of the last 6 hours do. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit.',
	},
	'activityDefinitions.create': {
		method: 'POST',
		path: '/definitions/activity/create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Define a new kind of activity with its attributes. It shows as waiting until the first event. An attribute with a field_id is tied to that field of the person: each event can then overwrite it.',
	},
	'activityDefinitions.replace': {
		method: 'PUT',
		path: '/definitions/activity/modify',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the definition of an activity. Send all its attributes: Ortto does not say that the ones you leave out stay. An attribute with a field_id is tied to that field of the person: each event can then overwrite it.',
	},
	'activityDefinitions.archive': {
		method: 'DELETE',
		path: '/definitions/activity/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Archive a kind of activity. No call brings it back.',
	},
	'account.getSchema': {
		method: 'POST',
		path: '/instance-schema/get',
		body: 'json',
		riskLevel: 'read',
		description:
			'See the fields and activities of the account by source, such as cm for your own.',
	},
	'campaigns.listSent': {
		method: 'POST',
		path: '/campaign/calendar',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the emails, SMS and push messages sent in some months, with the ones scheduled for then. It gives the ids that reports and assets need.',
	},
	'campaigns.getReport': {
		method: 'POST',
		path: '/campaign/reports/get',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the results of a sent campaign, or of one message in it: opens, clicks, bounces, revenue. Ortto does not say whether revenue is times 1000 here, as in fields. 60 calls in 10 minutes.',
	},
	'assets.getEmailHtml': {
		method: 'POST',
		path: '/assets/get-html',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the HTML, subject and sender of an email.',
	},
	'assets.getSms': {
		method: 'POST',
		path: '/assets/get-sms',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the text of an SMS filled in for one person, with its length and the number of parts you pay for.',
	},
	'articles.list': {
		method: 'POST',
		path: '/kb/get-articles',
		body: 'json',
		riskLevel: 'read',
		description: 'List articles of the knowledge base, or find them by words.',
	},
	'articles.get': {
		method: 'POST',
		path: '/kb/get-one-article',
		body: 'json',
		riskLevel: 'read',
		description: 'Get one article of the knowledge base with its HTML.',
	},
	'conversations.create': {
		method: 'POST',
		path: '/talk/compose',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Start a Talk conversation in the name of a person, as if they had written to you. Your team sees it, and your automatic answers can reply. Someone Ortto does not know is created and subscribed to email. On someone who exists, "bol::p": false unsubscribes them from email, and true subscribes them again after they opted out. There is no merge_strategy here: what happens to someone who exists is set on the API key in Ortto. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit.',
	},
	'messages.sendEmail': {
		method: 'POST',
		path: '/transactional/send',
		body: 'json',
		empty: true,
		lines: 'emails',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an email to up to 100 people now. A transactional one (non_transactional false) also goes to people who unsubscribed. email_status queued means that Ortto accepted it, not that it arrived. The fields of each person are saved with their contact, and permission fields are refused. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit.',
	},
	'messages.sendSms': {
		method: 'POST',
		path: '/transactional/send-sms',
		body: 'json',
		empty: true,
		lines: 'smses',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an SMS to up to 100 people now. You pay for each part of each message. The pages of Ortto disagree about people who are not subscribed to SMS: one says that a transactional SMS goes to them as well, the other that it is accepted and not sent. So text only people who agreed. The fields of each person are saved with their contact, and permission fields are refused. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit.',
	},
} as const satisfies Record<string, Route>;
