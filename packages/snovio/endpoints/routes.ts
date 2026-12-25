import type { Route } from '../transport';

// https://snov.io/api
export const routes = {
	'domains.startCompany': {
		method: 'POST',
		path: '/v2/domain-search/start',
		query: ['domain'],
		riskLevel: 'read',
		description:
			'Start looking up the company behind a domain. 1 credit for each new request, and none without results.',
	},
	'domains.getCompany': {
		method: 'GET',
		path: '/v2/domain-search/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the company behind a domain. Ask again until status is completed.',
	},
	'domains.startProspects': {
		method: 'POST',
		path: '/v2/domain-search/prospects/start',
		query: ['domain', 'positions[]', 'page'],
		riskLevel: 'read',
		description:
			'Start finding people who work at the company of a domain. 1 credit for each new request, and none without results.',
	},
	'domains.getProspects': {
		method: 'GET',
		path: '/v2/domain-search/prospects/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the people found at a company. Their emails come from domains.startProspectEmail. Ask again until status is completed.',
	},
	'domains.startProspectEmail': {
		method: 'POST',
		path: '/v2/domain-search/prospects/search-emails/start/{prospect_hash}',
		riskLevel: 'read',
		description:
			'Start finding the email of a person from domains.getProspects. 1 credit when there is an email.',
	},
	'domains.getProspectEmail': {
		method: 'GET',
		path: '/v2/domain-search/prospects/search-emails/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the email of a person. Ask again until status is completed.',
	},
	'domains.startEmails': {
		method: 'POST',
		path: '/v2/domain-search/domain-emails/start',
		query: ['domain', 'next'],
		riskLevel: 'read',
		description:
			'Start listing the emails of a domain, 50 at a time. They are not verified. 1 credit for each new request, and none without results.',
	},
	'domains.getEmails': {
		method: 'GET',
		path: '/v2/domain-search/domain-emails/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the emails of a domain. Pass meta.next to domains.startEmails for more. Ask again until status is completed.',
	},
	'domains.startGenericContacts': {
		method: 'POST',
		path: '/v2/domain-search/generic-contacts/start',
		query: ['domain', 'next'],
		riskLevel: 'read',
		description:
			'Start listing the general emails of a domain, such as sales@. They are not verified. 1 credit for each new request, and none without results.',
	},
	'domains.getGenericContacts': {
		method: 'GET',
		path: '/v2/domain-search/generic-contacts/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the general emails of a domain. Pass meta.next to domains.startGenericContacts for more. Ask again until status is completed.',
	},
	'domains.countEmails': {
		method: 'POST',
		path: '/v1/get-domain-emails-count',
		body: 'form',
		riskLevel: 'read',
		description: 'Count the emails Snov.io has for a domain. Free.',
	},
	'database.startProspects': {
		method: 'POST',
		path: '/v2/database-search/prospects/start',
		body: 'json',
		riskLevel: 'read',
		description:
			'Start a search for people by job, place, skills or company. Free. Names and links are partly hidden until database.startProspectEmail.',
	},
	'database.getProspects': {
		method: 'GET',
		path: '/v2/database-search/prospects/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the people a search found. Ask again until status is completed.',
	},
	'database.startCompanies': {
		method: 'POST',
		path: '/v2/database-search/companies/start',
		body: 'json',
		riskLevel: 'read',
		description:
			'Start a search for companies by place, industry, size or revenue. 1 credit for each new request with results.',
	},
	'database.getCompanies': {
		method: 'GET',
		path: '/v2/database-search/companies/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the companies a search found. Ask again until status is completed.',
	},
	'database.startProspectEmail': {
		method: 'POST',
		path: '/v2/database-search/prospects/search-emails/start/{task_hash}',
		riskLevel: 'read',
		description:
			'Start finding the full name and email of a person from database.getProspects. 1 credit when there is an email.',
	},
	'database.getProspectEmail': {
		method: 'GET',
		path: '/v2/database-search/prospects/search-emails/result/{task_hash}',
		riskLevel: 'read',
		description:
			'Get the full name and email of a person. Ask again until status is completed.',
	},
	'emails.startFind': {
		method: 'POST',
		path: '/v2/emails-by-domain-by-name/start',
		body: 'json',
		riskLevel: 'read',
		description:
			'Start finding emails from names and company domains, for up to 10 people. 1 credit for each email that is valid or unknown.',
	},
	'emails.getFound': {
		method: 'GET',
		path: '/v2/emails-by-domain-by-name/result',
		query: ['task_hash'],
		riskLevel: 'read',
		description:
			'Get the emails found for names. Ask again until status is completed.',
	},
	'companies.startDomains': {
		method: 'POST',
		path: '/v2/company-domain-by-name/start',
		body: 'form',
		riskLevel: 'read',
		description:
			'Start finding the domains of up to 10 companies by name. 1 credit for each domain found.',
	},
	'companies.getDomains': {
		method: 'GET',
		path: '/v2/company-domain-by-name/result',
		query: ['task_hash'],
		riskLevel: 'read',
		description:
			'Get the domains of companies. Ask again until status is completed.',
	},
	'people.startLinkedIn': {
		method: 'POST',
		path: '/v2/li-profiles-by-urls/start',
		body: 'form',
		riskLevel: 'read',
		description:
			'Start reading up to 10 LinkedIn profiles. 1 credit for each profile found.',
	},
	'people.getLinkedIn': {
		method: 'GET',
		path: '/v2/li-profiles-by-urls/result',
		query: ['task_hash'],
		riskLevel: 'read',
		description:
			'Get the LinkedIn profiles. Ask again until status is completed.',
	},
	'emails.startVerify': {
		method: 'POST',
		path: '/v2/email-verification/start',
		body: 'form',
		riskLevel: 'read',
		description: 'Start verifying up to 10 emails. It uses credits.',
	},
	'emails.getVerified': {
		method: 'GET',
		path: '/v2/email-verification/result',
		query: ['task_hash'],
		riskLevel: 'read',
		description:
			'Get the result of a verification: valid, not_valid or unknown. Ask again until status is completed.',
	},
	'people.findByEmail': {
		method: 'POST',
		path: '/v1/get-profile-by-email',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get the profile of the person behind an email. 1 credit, and none without a result.',
	},
	'senders.list': {
		method: 'GET',
		path: '/v2/sender-accounts/emails',
		riskLevel: 'read',
		description: 'List the email accounts that send campaigns.',
	},
	'senders.create': {
		method: 'POST',
		path: '/v2/sender-accounts/emails',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Connect a mailbox by SMTP and IMAP so that campaigns can send from it. The connection check goes on afterwards: see senders.checkConnection.',
	},
	'senders.update': {
		method: 'PATCH',
		path: '/v2/sender-accounts/emails/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an email account. What you leave out stays. New SMTP or IMAP settings are checked again.',
	},
	'senders.delete': {
		method: 'DELETE',
		path: '/v2/sender-accounts/emails/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an email account. Its emails leave the shared inbox, and its warm-up stops.',
	},
	'senders.checkConnection': {
		method: 'GET',
		path: '/v2/sender-accounts/check-sender-status',
		query: ['sender_account_id'],
		riskLevel: 'read',
		description:
			'Check whether the SMTP and IMAP connections of an email account work.',
	},
	'warmups.list': {
		method: 'GET',
		path: '/v2/warm-up',
		query: ['page', 'per_page', 'status'],
		riskLevel: 'read',
		description: 'List warm-up campaigns.',
	},
	'warmups.create': {
		method: 'POST',
		path: '/v2/warm-up',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create and start a warm-up campaign. It sends emails from the account every day until it is stopped.',
	},
	'warmups.get': {
		method: 'GET',
		path: '/v2/warm-up/{id}',
		riskLevel: 'read',
		description: 'Get one warm-up campaign.',
	},
	'warmups.update': {
		method: 'PATCH',
		path: '/v2/warm-up/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change, pause, resume or end a warm-up campaign. What you leave out stays.',
	},
	'warmups.delete': {
		method: 'DELETE',
		path: '/v2/warm-up/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a warm-up campaign with its statistics.',
	},
	'warmups.getStatistics': {
		method: 'GET',
		path: '/v2/warm-up/statistics/{id}',
		query: ['period', 'date_from', 'date_to'],
		riskLevel: 'read',
		description:
			'Get what a warm-up campaign sent each day and how much reached the inbox.',
	},
	'warmups.getFilterTag': {
		method: 'GET',
		path: '/v2/warm-up/inbox-filter-tag',
		riskLevel: 'read',
		description:
			'Get the tag that all warm-up emails carry, for filters in a mailbox.',
	},
	'warmups.setFilterTag': {
		method: 'PUT',
		path: '/v2/warm-up/inbox-filter-tag',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn the shared tag of all warm-up campaigns on or off, or change it. While it is on, it replaces the tag of each campaign.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/v1/get-user-campaigns',
		riskLevel: 'read',
		description: 'List campaigns.',
	},
	'campaigns.create': {
		method: 'POST',
		path: '/v2/campaigns/create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a campaign with its steps. It stays a draft until campaigns.changeState starts it. The emails are empty: write them with steps.writeContent.',
	},
	'campaigns.createScheduled': {
		method: 'POST',
		path: '/v2/campaigns/create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a campaign that starts by itself at start_campaign_at and then writes to everyone on the list. The emails are empty: write them with steps.writeContent before that time.',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/v2/campaigns/{campaign_id}',
		riskLevel: 'read',
		description: 'Get one campaign with its settings and steps.',
	},
	'campaigns.update': {
		method: 'PATCH',
		path: '/v2/campaigns/{campaign_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a campaign, also one that is running. What you leave out stays, but lists of accounts and the steps you send take the place of those there.',
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/v2/campaigns/{campaign_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a campaign that is a draft, complete or archived.',
	},
	'campaigns.changeState': {
		method: 'POST',
		path: '/v2/campaigns/{campaign_id}/action',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Start, pause, resume, complete or archive a campaign. Starting and resuming send emails and LinkedIn messages to its recipients.',
	},
	'campaigns.listSchedules': {
		method: 'GET',
		path: '/v2/campaigns/schedules',
		riskLevel: 'read',
		description:
			'List sending schedules: the days and hours when campaigns may send.',
	},
	'steps.writeContent': {
		method: 'POST',
		path: '/v2/campaigns/{campaign_id}/steps/{step_id}/content/create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Write one version of the email of a step. It overwrites what that version holds. Only while the campaign is a draft, paused or scheduled.',
	},
	'steps.getContent': {
		method: 'GET',
		path: '/v2/campaigns/{campaign_id}/steps/{step_id}/content/{content_id}',
		riskLevel: 'read',
		description: 'Get one version of the email of a step.',
	},
	'steps.updateContent': {
		method: 'PATCH',
		path: '/v2/campaigns/{campaign_id}/steps/{step_id}/content/{content_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change parts of one version of the email of a step. What you leave out stays. A campaign that is scheduled sends the new text. Only while the campaign is a draft, paused or scheduled.',
	},
	'steps.deleteContent': {
		method: 'DELETE',
		path: '/v2/campaigns/{campaign_id}/steps/{step_id}/content/{content_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete one version of the email of a step. The last version cannot be deleted. Only while the campaign is a draft, paused or scheduled.',
	},
	'recipients.check': {
		method: 'GET',
		path: '/v2/campaigns/{campaign_id}/recipient',
		query: ['emails[]'],
		riskLevel: 'read',
		description: 'Check whether people are in a campaign, and their status.',
	},
	'recipients.setStatus': {
		method: 'POST',
		path: '/v1/change-recipient-status',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Set one recipient of a campaign to active, paused or unsubscribed. An active recipient gets the next emails. Active also brings back someone who unsubscribed: only do that when they asked for it. Snov.io refuses the change for people who finished or moved.',
	},
	'recipients.moveToStep': {
		method: 'POST',
		path: '/v2/campaigns/{campaign_id}/move-to-step',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Move recipients of a paused campaign to a step. When the campaign goes on, they get that step, also if they had it before, and finished recipients become active again.',
	},
	'recipients.listFinished': {
		method: 'GET',
		path: '/v1/prospect-finished',
		query: ['campaignId'],
		riskLevel: 'read',
		description: 'List the people who finished a campaign.',
	},
	'blocklists.list': {
		method: 'GET',
		path: '/v2/blacklists',
		riskLevel: 'read',
		description: 'List do-not-email lists.',
	},
	'blocklists.create': {
		method: 'POST',
		path: '/v2/blacklists',
		body: 'form',
		riskLevel: 'write',
		description: 'Create a do-not-email list.',
	},
	'blocklists.delete': {
		method: 'DELETE',
		path: '/v2/blacklists/{list_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a do-not-email list. Campaigns that used it no longer skip the people on it.',
	},
	'blocklists.listItems': {
		method: 'GET',
		path: '/v2/blacklists/{list_id}/items',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the emails, domains and LinkedIn profiles on a do-not-email list.',
	},
	'blocklists.addItems': {
		method: 'POST',
		path: '/v2/blacklists/{list_id}/items',
		body: 'form',
		riskLevel: 'destructive',
		description:
			'Put emails, domains or LinkedIn profiles on a do-not-email list. Campaigns that use the list stop writing to them, and recipients who are blocked this way stay blocked.',
	},
	'blocklists.deleteItems': {
		method: 'DELETE',
		path: '/v2/blacklists/{list_id}/items',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take emails, domains or LinkedIn profiles off a do-not-email list. New campaigns can write to them again.',
	},
	'campaigns.getAnalytics': {
		method: 'GET',
		path: '/v2/statistics/campaign-analytics',
		query: [
			'campaign_id',
			'sender_email',
			'sender_linkedin',
			'campaign_owner',
			'date_from',
			'date_to',
		],
		comma: ['campaign_id', 'sender_email', 'sender_linkedin', 'campaign_owner'],
		riskLevel: 'read',
		description:
			'Get totals and rates for a period: sent, opened, clicked, replied, bounced and LinkedIn actions.',
	},
	'campaigns.getProgress': {
		method: 'GET',
		path: '/v2/campaigns/{campaign_id}/progress',
		riskLevel: 'read',
		description: 'Get the status and progress of a campaign.',
	},
	'recipients.listActivity': {
		method: 'GET',
		path: '/v2/campaigns/{campaignId}/recipients-activity',
		query: ['date_from', 'date_to', 'email', 'linkedin_url', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'List what happened in a campaign: sent, opened, clicked, replied, bounced and unsubscribed. Give a period, or one person.',
	},
	'campaigns.listSent': {
		method: 'GET',
		path: '/v1/emails-sent',
		query: ['campaignId', 'offset'],
		riskLevel: 'read',
		description: 'List the emails a campaign sent.',
	},
	'campaigns.listOpens': {
		method: 'GET',
		path: '/v1/get-emails-opened',
		query: ['campaignId', 'offset'],
		riskLevel: 'read',
		description: 'List the opens of the emails of a campaign.',
	},
	'campaigns.listClicks': {
		method: 'GET',
		path: '/v1/get-emails-clicked',
		query: ['campaignId', 'offset'],
		riskLevel: 'read',
		description: 'List the link clicks in the emails of a campaign.',
	},
	'campaigns.listEmailReplies': {
		method: 'GET',
		path: '/v1/get-emails-replies',
		query: ['campaignId', 'offset'],
		riskLevel: 'read',
		description:
			'List the email replies to a campaign, with details of the person.',
	},
	'campaigns.listReplies': {
		method: 'GET',
		path: '/v2/campaigns/{campaign_id}/all-replies',
		query: ['offset'],
		riskLevel: 'read',
		description: 'List the replies to a campaign, by email and on LinkedIn.',
	},
	'prospects.add': {
		method: 'POST',
		path: '/v1/add-prospect-to-list',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a person to a list. If a running campaign uses the list, the campaign starts for this person and writes to them.',
	},
	'prospects.get': {
		method: 'POST',
		path: '/v1/get-prospect-by-id',
		body: 'form',
		riskLevel: 'read',
		description:
			'Get one person from your lists, with their lists and campaigns.',
	},
	'prospects.findByEmail': {
		method: 'POST',
		path: '/v1/get-prospects-by-email',
		body: 'form',
		riskLevel: 'read',
		description: 'Find the people in your lists who have an email address.',
	},
	'prospects.addTags': {
		method: 'POST',
		path: '/v2/prospects/{prospect_id}/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Add tags to a person. Tags that are there stay.',
	},
	'prospects.removeTags': {
		method: 'DELETE',
		path: '/v2/prospects/{prospect_id}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take tags off a person. A tag nobody has any more is removed from the account.',
	},
	'prospects.listCustomFields': {
		method: 'GET',
		path: '/v1/prospect-custom-fields',
		riskLevel: 'read',
		description: 'List the custom fields for people.',
	},
	'lists.list': {
		method: 'GET',
		path: '/v1/get-user-lists',
		riskLevel: 'read',
		description: 'List prospect lists, also deleted ones (isDeleted).',
	},
	'lists.listProspects': {
		method: 'POST',
		path: '/v1/prospect-list',
		body: 'form',
		riskLevel: 'read',
		description: 'List the people on a list, newest first.',
	},
	'lists.create': {
		method: 'POST',
		path: '/v1/lists',
		body: 'form',
		riskLevel: 'write',
		description: 'Create an empty prospect list.',
	},
	'pipelines.list': {
		method: 'GET',
		path: '/v2/pipelines',
		riskLevel: 'read',
		description: 'List the pipelines for deals.',
	},
	'pipelines.listStages': {
		method: 'GET',
		path: '/v2/pipelines/{pipeline_id}/stages',
		riskLevel: 'read',
		description: 'List the stages of a pipeline.',
	},
	'account.getBalance': {
		method: 'GET',
		path: '/v1/get-balance',
		riskLevel: 'read',
		description: 'Get the credits that are left.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/v2/webhooks',
		riskLevel: 'read',
		description:
			'List the webhooks of the account. Only the host of each address is shown.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/v2/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send an event of the account to a web address from now on. Snov.io does not sign what it sends.',
	},
	'webhooks.setStatus': {
		method: 'PUT',
		path: '/v2/webhooks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn a webhook on or off.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/v2/webhooks/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook.',
	},
} as const satisfies Record<string, Route>;
