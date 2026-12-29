import type { Route } from '../transport';

// https://acumbamail.com/en/apidoc/
export const routes = {
	'lists.list': {
		method: 'POST',
		path: '/api/1/getLists/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the subscriber lists, by ID.',
	},
	'lists.create': {
		method: 'POST',
		path: '/api/1/createList/',
		body: 'form',
		riskLevel: 'write',
		description: 'Create a subscriber list.',
	},
	'lists.delete': {
		method: 'POST',
		path: '/api/1/deleteList/',
		body: 'form',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a list with its subscribers.',
	},
	'lists.clear': {
		method: 'POST',
		path: '/api/1/deleteAllSubscribers/',
		body: 'form',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove every subscriber from a list. It goes on in the background. lists.getStats shows 0 for total_subscribers when it is done.',
	},
	'lists.getStats': {
		method: 'POST',
		path: '/api/1/getListStats/',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get the size of a list and its averages for opens, clicks and bounces over the last 20 campaigns.',
	},
	'lists.getCampaignActivity': {
		method: 'POST',
		path: '/api/1/getListSubsStats/',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get what each person on a list did with each campaign, 100 people at a time.',
	},
	'lists.listSegments': {
		method: 'POST',
		path: '/api/1/getListSegments/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the segments of a list.',
	},
	'lists.listForms': {
		method: 'POST',
		path: '/api/1/getForms/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the sign-up forms of a list, by ID.',
	},
	'fields.listTypes': {
		method: 'POST',
		path: '/api/1/getFields/',
		body: 'form',
		mixed: true,
		riskLevel: 'read',
		description: 'Get the type of each field of a list, by field name.',
	},
	'fields.list': {
		method: 'POST',
		path: '/api/1/getListFields/',
		body: 'form',
		mixed: true,
		riskLevel: 'read',
		description:
			'List the fields of a list with ID, merge tag, name, type, options and visibility.',
	},
	'fields.listMergeTags': {
		method: 'POST',
		path: '/api/1/getMergeFields/',
		body: 'form',
		mixed: true,
		riskLevel: 'read',
		description: 'Get the type of each field of a list, by merge tag.',
	},
	'fields.create': {
		method: 'POST',
		path: '/api/1/addMergeTag/',
		body: 'form',
		empty: true,
		riskLevel: 'write',
		description: 'Add a field to a list.',
	},
	'subscribers.add': {
		method: 'POST',
		path: '/api/1/addSubscriber/',
		body: 'form',
		riskLevel: 'write',
		description:
			'Add a person to a list. No confirmation email is asked for, so add only people who agreed. It does not ask Acumbamail to change someone who is there. Acumbamail does not say what this does for someone who unsubscribed. Automations of the account may message the person.',
	},
	'subscribers.addWithConfirmation': {
		method: 'POST',
		path: '/api/1/addSubscriber/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Add a person to a list and send them an email to confirm it. Acumbamail does not say what this does for someone who unsubscribed. Automations of the account may message the person.',
	},
	'subscribers.update': {
		method: 'POST',
		path: '/api/1/addSubscriber/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Change the fields of a person on a list. A person who is not there is added, and automations of the account may message them. Acumbamail does not say what this does for someone who unsubscribed.',
	},
	'subscribers.addMany': {
		method: 'POST',
		path: '/api/1/batchAddSubscribers/',
		body: 'form',
		riskLevel: 'write',
		description:
			'Add up to 1000 people to a list. The reply gives an ID or an error for each one. It does not ask Acumbamail to change people who are there. Add only people who agreed. Acumbamail does not say what this does for someone who unsubscribed. Automations of the account may message them.',
	},
	'subscribers.updateMany': {
		method: 'POST',
		path: '/api/1/batchAddSubscribers/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Change the fields of up to 1000 people on a list. The reply gives an ID or an error for each one. People who are not there are added, and automations of the account may message them. Acumbamail does not say what this does for someone who unsubscribed.',
	},
	'subscribers.delete': {
		method: 'POST',
		path: '/api/1/deleteSubscriber/',
		body: 'form',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a person from a list with their data.',
	},
	'subscribers.deleteMany': {
		method: 'POST',
		path: '/api/1/batchDeleteSubscribers/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove people from a list with their data. The reply gives the outcome for each email.',
	},
	'subscribers.unsubscribe': {
		method: 'POST',
		path: '/api/1/unsubscribeSubscriber/',
		body: 'form',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Unsubscribe a person from a list. They get no more campaigns to it.',
	},
	'subscribers.list': {
		method: 'POST',
		path: '/api/1/getSubscribers/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the people on a list, 10,000 at a time, by email.',
	},
	'subscribers.get': {
		method: 'POST',
		path: '/api/1/getSubscriberDetails/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get one person on a list with their status and fields.',
	},
	'subscribers.search': {
		method: 'POST',
		path: '/api/1/searchSubscriber/',
		body: 'form',
		riskLevel: 'read',
		description: 'Find a person by email in every list.',
	},
	'subscribers.listInactive': {
		method: 'POST',
		path: '/api/1/getInactiveSubscribers/',
		body: 'form',
		riskLevel: 'read',
		description:
			'List the people of the whole account who unsubscribed, complained or bounced in a period.',
	},
	'emails.getCredits': {
		method: 'POST',
		path: '/api/1/getCreditsSMTP/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the credits for transactional email that are left.',
	},
	'campaigns.send': {
		method: 'POST',
		path: '/api/1/createCampaign/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an email campaign to whole lists or segments, at once or at date_send. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro.',
	},
	'campaigns.sendTemplate': {
		method: 'POST',
		path: '/api/1/sendTemplateCampaign/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an email campaign with a saved template to whole lists or segments, at once or at date_send. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro.',
	},
	'campaigns.list': {
		method: 'POST',
		path: '/api/1/getCampaigns/',
		body: 'form',
		riskLevel: 'read',
		description: 'List campaigns, newest or by period and status.',
	},
	'campaigns.get': {
		method: 'POST',
		path: '/api/1/getCampaignBasicInformation/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the basic facts of a campaign.',
	},
	'campaigns.listClicks': {
		method: 'POST',
		path: '/api/1/getCampaignClicks/',
		body: 'form',
		riskLevel: 'read',
		description: 'List who clicked in a campaign and when.',
	},
	'campaigns.getOpensByProvider': {
		method: 'POST',
		path: '/api/1/getCampaignInformationByISP/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the opens of a campaign by mail provider.',
	},
	'campaigns.listLinks': {
		method: 'POST',
		path: '/api/1/getCampaignLinks/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the links of a campaign and who clicked each.',
	},
	'campaigns.getOpensByBrowser': {
		method: 'POST',
		path: '/api/1/getCampaignOpenersByBrowser/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the opens of a campaign by browser.',
	},
	'campaigns.getOpensByCountry': {
		method: 'POST',
		path: '/api/1/getCampaignOpenersByCountries/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the opens of a campaign by country.',
	},
	'campaigns.getOpensBySystem': {
		method: 'POST',
		path: '/api/1/getCampaignOpenersByOs/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the opens of a campaign by operating system.',
	},
	'campaigns.listSoftBounces': {
		method: 'POST',
		path: '/api/1/getCampaignSoftBounces/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the soft bounces of a campaign.',
	},
	'campaigns.getTotals': {
		method: 'POST',
		path: '/api/1/getCampaignTotalInformation/',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get the results of a campaign: delivered, opened, clicked, bounced, complaints and unsubscribed.',
	},
	'campaigns.listOpeners': {
		method: 'POST',
		path: '/api/1/getCampaignOpeners/',
		body: 'form',
		riskLevel: 'read',
		description: 'List who opened a campaign and when.',
	},
	'campaigns.listPublic': {
		method: 'POST',
		path: '/api/1/getCampaignsPublicUrls/',
		body: 'form',
		riskLevel: 'read',
		description:
			'List sent campaigns with their public address and thumbnail, newest first.',
	},
	'lists.getStatsByDate': {
		method: 'POST',
		path: '/api/1/getStatsByDate/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the totals of the campaigns sent to a list in a period.',
	},
	'templates.list': {
		method: 'POST',
		path: '/api/1/getTemplates/',
		body: 'form',
		riskLevel: 'read',
		description: 'List the templates.',
	},
	'templates.create': {
		method: 'POST',
		path: '/api/1/createTemplate/',
		body: 'form',
		riskLevel: 'write',
		description: 'Create a template from HTML or from the Bee editor.',
	},
	'templates.replace': {
		method: 'POST',
		path: '/api/1/createTemplate/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Replace the content of a template. Automations that use it send the new one from then on.',
	},
	'templates.duplicate': {
		method: 'POST',
		path: '/api/1/duplicateTemplate/',
		body: 'form',
		riskLevel: 'write',
		description: 'Copy a template.',
	},
	'sms.getCredits': {
		method: 'POST',
		path: '/api/1/getCreditsSMS/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the SMS credits that are left.',
	},
	'sms.listCampaigns': {
		method: 'POST',
		path: '/api/1/getSMSCampaigns/',
		body: 'form',
		riskLevel: 'read',
		description: 'List SMS campaigns.',
	},
	'sms.listQuickRecipients': {
		method: 'POST',
		path: '/api/1/getSMSQuickSubscriberReport/',
		body: 'form',
		riskLevel: 'read',
		description:
			'List who got single texts in a period, with the ID and status of each text.',
	},
	'sms.get': {
		method: 'POST',
		path: '/api/1/getSMSSimpleReport/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get one text message with its status.',
	},
	'sms.listCampaignRecipients': {
		method: 'POST',
		path: '/api/1/getSMSSubscriberReport/',
		body: 'form',
		riskLevel: 'read',
		description:
			'List who got an SMS campaign, with the status for each person.',
	},
	'sms.send': {
		method: 'POST',
		path: '/api/1/sendSMS/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send text messages. Each one uses SMS credits. In the reply, status 0 means sent and 1 means refused, with the reason. When all are refused, it is an error.',
	},
	'emails.send': {
		method: 'POST',
		path: '/api/1/sendOne/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send one transactional email, at once or at program_date. The reply is the key of the email, for emails.getStatus. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro.',
	},
	'emails.sendCertified': {
		method: 'POST',
		path: '/api/1/sendCertifiedEmail/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a certified email, at once or at program_date. The reply is the key of the email, for emails.getStatus. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro.',
	},
	'emails.sendMany': {
		method: 'POST',
		path: '/api/1/send/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send several transactional emails with one call. The reply has the key of each email. A sentence in place of a key means that this email may not have been sent. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro.',
	},
	'emails.getStatus': {
		method: 'POST',
		path: '/api/1/getEmailStatus/',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get the status of a transactional email. 0: not sent. 1: sent. 2: opened. 3: error. -1: soft bounce, being sent again. -2: hard bounce. -3: soft bounce, given up. -4: complaint.',
	},
	'webhooks.setForList': {
		method: 'POST',
		path: '/api/1/configListWebhook/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Set the web address that gets the events of a list. It takes the place of the one there. Acumbamail does not sign what it sends. Say true or false for every kind of event: Acumbamail does not say what happens to one that is left out.',
	},
	'webhooks.setForEmail': {
		method: 'POST',
		path: '/api/1/configSMTPWebhook/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Set the web address that gets the events of transactional email. It takes the place of the one there. Acumbamail does not sign what it sends. Say true or false for every kind of event: Acumbamail does not say what happens to one that is left out.',
	},
	'webhooks.getForList': {
		method: 'POST',
		path: '/api/1/getListWebhook/',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get the webhook of a list. Only the host of its address is shown.',
	},
	'webhooks.getForEmail': {
		method: 'POST',
		path: '/api/1/getSMTPWebhook/',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get the webhook of transactional email. Only the host of its address is shown.',
	},
	'automations.list': {
		method: 'POST',
		path: '/api/1/getAutomations/',
		body: 'form',
		riskLevel: 'read',
		description: 'List automations.',
	},
	'automations.get': {
		method: 'POST',
		path: '/api/1/getAutomation/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get one automation with its steps and results.',
	},
	'automations.getPersonHistory': {
		method: 'POST',
		path: '/api/1/getAutomationSubscriberHistory/',
		body: 'form',
		riskLevel: 'read',
		description: 'Get the way of one person through an automation.',
	},
	'automations.activate': {
		method: 'POST',
		path: '/api/1/activateAutomation/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Turn an automation on. From then on it messages the people it applies to. The reply is true when it is on now. false means that it is not on: it needs a paid account, room in the plan and a published version.',
	},
	'automations.pause': {
		method: 'POST',
		path: '/api/1/pauseAutomation/',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Turn an automation off. The reply is false when it is off now.',
	},
	'automations.removePerson': {
		method: 'POST',
		path: '/api/1/cancelAutomationSubscriber/',
		body: 'form',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take a person out of an automation they are in, so that it stops for them. The reply is how many runs ended, 0 when they were not in it.',
	},
} as const satisfies Record<string, Route>;
