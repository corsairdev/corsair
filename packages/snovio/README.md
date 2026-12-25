# @corsair-dev/snovio

Find and verify business emails with Snov.io, search its database of people and companies, and run outreach: campaigns, recipients, do-not-email lists, email accounts, warm-up, prospects and reports.

## Install

```bash
pnpm add @corsair-dev/snovio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBalance` | `snovio.api.account.getBalance` | `read` | Get the credits that are left. |
| `blocklists.addItems` | `snovio.api.blocklists.addItems` | `destructive` | Put emails, domains or LinkedIn profiles on a do-not-email list. Campaigns that use the list stop writing to them, and recipients who are blocked this way stay blocked. |
| `blocklists.create` | `snovio.api.blocklists.create` | `write` | Create a do-not-email list. |
| `blocklists.delete` | `snovio.api.blocklists.delete` | `destructive` | Delete a do-not-email list. Campaigns that used it no longer skip the people on it. |
| `blocklists.deleteItems` | `snovio.api.blocklists.deleteItems` | `destructive` | Take emails, domains or LinkedIn profiles off a do-not-email list. New campaigns can write to them again. |
| `blocklists.list` | `snovio.api.blocklists.list` | `read` | List do-not-email lists. |
| `blocklists.listItems` | `snovio.api.blocklists.listItems` | `read` | List the emails, domains and LinkedIn profiles on a do-not-email list. |
| `campaigns.changeState` | `snovio.api.campaigns.changeState` | `destructive` | Start, pause, resume, complete or archive a campaign. Starting and resuming send emails and LinkedIn messages to its recipients. |
| `campaigns.create` | `snovio.api.campaigns.create` | `write` | Create a campaign with its steps. It stays a draft until campaigns.changeState starts it. The emails are empty: write them with steps.writeContent. |
| `campaigns.createScheduled` | `snovio.api.campaigns.createScheduled` | `destructive` | Create a campaign that starts by itself at start_campaign_at and then writes to everyone on the list. The emails are empty: write them with steps.writeContent before that time. |
| `campaigns.delete` | `snovio.api.campaigns.delete` | `destructive` | Delete a campaign that is a draft, complete or archived. |
| `campaigns.get` | `snovio.api.campaigns.get` | `read` | Get one campaign with its settings and steps. |
| `campaigns.getAnalytics` | `snovio.api.campaigns.getAnalytics` | `read` | Get totals and rates for a period: sent, opened, clicked, replied, bounced and LinkedIn actions. |
| `campaigns.getProgress` | `snovio.api.campaigns.getProgress` | `read` | Get the status and progress of a campaign. |
| `campaigns.list` | `snovio.api.campaigns.list` | `read` | List campaigns. |
| `campaigns.listClicks` | `snovio.api.campaigns.listClicks` | `read` | List the link clicks in the emails of a campaign. |
| `campaigns.listEmailReplies` | `snovio.api.campaigns.listEmailReplies` | `read` | List the email replies to a campaign, with details of the person. |
| `campaigns.listOpens` | `snovio.api.campaigns.listOpens` | `read` | List the opens of the emails of a campaign. |
| `campaigns.listReplies` | `snovio.api.campaigns.listReplies` | `read` | List the replies to a campaign, by email and on LinkedIn. |
| `campaigns.listSchedules` | `snovio.api.campaigns.listSchedules` | `read` | List sending schedules: the days and hours when campaigns may send. |
| `campaigns.listSent` | `snovio.api.campaigns.listSent` | `read` | List the emails a campaign sent. |
| `campaigns.update` | `snovio.api.campaigns.update` | `destructive` | Change a campaign, also one that is running. What you leave out stays, but lists of accounts and the steps you send take the place of those there. |
| `companies.getDomains` | `snovio.api.companies.getDomains` | `read` | Get the domains of companies. Ask again until status is completed. |
| `companies.startDomains` | `snovio.api.companies.startDomains` | `read` | Start finding the domains of up to 10 companies by name. 1 credit for each domain found. |
| `database.getCompanies` | `snovio.api.database.getCompanies` | `read` | Get the companies a search found. Ask again until status is completed. |
| `database.getProspectEmail` | `snovio.api.database.getProspectEmail` | `read` | Get the full name and email of a person. Ask again until status is completed. |
| `database.getProspects` | `snovio.api.database.getProspects` | `read` | Get the people a search found. Ask again until status is completed. |
| `database.startCompanies` | `snovio.api.database.startCompanies` | `read` | Start a search for companies by place, industry, size or revenue. 1 credit for each new request with results. |
| `database.startProspectEmail` | `snovio.api.database.startProspectEmail` | `read` | Start finding the full name and email of a person from database.getProspects. 1 credit when there is an email. |
| `database.startProspects` | `snovio.api.database.startProspects` | `read` | Start a search for people by job, place, skills or company. Free. Names and links are partly hidden until database.startProspectEmail. |
| `domains.countEmails` | `snovio.api.domains.countEmails` | `read` | Count the emails Snov.io has for a domain. Free. |
| `domains.getCompany` | `snovio.api.domains.getCompany` | `read` | Get the company behind a domain. Ask again until status is completed. |
| `domains.getEmails` | `snovio.api.domains.getEmails` | `read` | Get the emails of a domain. Pass meta.next to domains.startEmails for more. Ask again until status is completed. |
| `domains.getGenericContacts` | `snovio.api.domains.getGenericContacts` | `read` | Get the general emails of a domain. Pass meta.next to domains.startGenericContacts for more. Ask again until status is completed. |
| `domains.getProspectEmail` | `snovio.api.domains.getProspectEmail` | `read` | Get the email of a person. Ask again until status is completed. |
| `domains.getProspects` | `snovio.api.domains.getProspects` | `read` | Get the people found at a company. Their emails come from domains.startProspectEmail. Ask again until status is completed. |
| `domains.startCompany` | `snovio.api.domains.startCompany` | `read` | Start looking up the company behind a domain. 1 credit for each new request, and none without results. |
| `domains.startEmails` | `snovio.api.domains.startEmails` | `read` | Start listing the emails of a domain, 50 at a time. They are not verified. 1 credit for each new request, and none without results. |
| `domains.startGenericContacts` | `snovio.api.domains.startGenericContacts` | `read` | Start listing the general emails of a domain, such as sales@. They are not verified. 1 credit for each new request, and none without results. |
| `domains.startProspectEmail` | `snovio.api.domains.startProspectEmail` | `read` | Start finding the email of a person from domains.getProspects. 1 credit when there is an email. |
| `domains.startProspects` | `snovio.api.domains.startProspects` | `read` | Start finding people who work at the company of a domain. 1 credit for each new request, and none without results. |
| `emails.getFound` | `snovio.api.emails.getFound` | `read` | Get the emails found for names. Ask again until status is completed. |
| `emails.getVerified` | `snovio.api.emails.getVerified` | `read` | Get the result of a verification: valid, not_valid or unknown. Ask again until status is completed. |
| `emails.startFind` | `snovio.api.emails.startFind` | `read` | Start finding emails from names and company domains, for up to 10 people. 1 credit for each email that is valid or unknown. |
| `emails.startVerify` | `snovio.api.emails.startVerify` | `read` | Start verifying up to 10 emails. It uses credits. |
| `lists.create` | `snovio.api.lists.create` | `write` | Create an empty prospect list. |
| `lists.list` | `snovio.api.lists.list` | `read` | List prospect lists, also deleted ones (isDeleted). |
| `lists.listProspects` | `snovio.api.lists.listProspects` | `read` | List the people on a list, newest first. |
| `people.findByEmail` | `snovio.api.people.findByEmail` | `read` | Get the profile of the person behind an email. 1 credit, and none without a result. |
| `people.getLinkedIn` | `snovio.api.people.getLinkedIn` | `read` | Get the LinkedIn profiles. Ask again until status is completed. |
| `people.startLinkedIn` | `snovio.api.people.startLinkedIn` | `read` | Start reading up to 10 LinkedIn profiles. 1 credit for each profile found. |
| `pipelines.list` | `snovio.api.pipelines.list` | `read` | List the pipelines for deals. |
| `pipelines.listStages` | `snovio.api.pipelines.listStages` | `read` | List the stages of a pipeline. |
| `prospects.add` | `snovio.api.prospects.add` | `destructive` | Add a person to a list. If a running campaign uses the list, the campaign starts for this person and writes to them. |
| `prospects.addTags` | `snovio.api.prospects.addTags` | `write` | Add tags to a person. Tags that are there stay. |
| `prospects.findByEmail` | `snovio.api.prospects.findByEmail` | `read` | Find the people in your lists who have an email address. |
| `prospects.get` | `snovio.api.prospects.get` | `read` | Get one person from your lists, with their lists and campaigns. |
| `prospects.listCustomFields` | `snovio.api.prospects.listCustomFields` | `read` | List the custom fields for people. |
| `prospects.removeTags` | `snovio.api.prospects.removeTags` | `destructive` | Take tags off a person. A tag nobody has any more is removed from the account. |
| `recipients.check` | `snovio.api.recipients.check` | `read` | Check whether people are in a campaign, and their status. |
| `recipients.listActivity` | `snovio.api.recipients.listActivity` | `read` | List what happened in a campaign: sent, opened, clicked, replied, bounced and unsubscribed. Give a period, or one person. |
| `recipients.listFinished` | `snovio.api.recipients.listFinished` | `read` | List the people who finished a campaign. |
| `recipients.moveToStep` | `snovio.api.recipients.moveToStep` | `destructive` | Move recipients of a paused campaign to a step. When the campaign goes on, they get that step, also if they had it before, and finished recipients become active again. |
| `recipients.setStatus` | `snovio.api.recipients.setStatus` | `destructive` | Set one recipient of a campaign to active, paused or unsubscribed. An active recipient gets the next emails. Active also brings back someone who unsubscribed: only do that when they asked for it. Snov.io refuses the change for people who finished or moved. |
| `senders.checkConnection` | `snovio.api.senders.checkConnection` | `read` | Check whether the SMTP and IMAP connections of an email account work. |
| `senders.create` | `snovio.api.senders.create` | `destructive` | Connect a mailbox by SMTP and IMAP so that campaigns can send from it. The connection check goes on afterwards: see senders.checkConnection. |
| `senders.delete` | `snovio.api.senders.delete` | `destructive` | Delete an email account. Its emails leave the shared inbox, and its warm-up stops. |
| `senders.list` | `snovio.api.senders.list` | `read` | List the email accounts that send campaigns. |
| `senders.update` | `snovio.api.senders.update` | `destructive` | Change an email account. What you leave out stays. New SMTP or IMAP settings are checked again. |
| `steps.deleteContent` | `snovio.api.steps.deleteContent` | `destructive` | Delete one version of the email of a step. The last version cannot be deleted. Only while the campaign is a draft, paused or scheduled. |
| `steps.getContent` | `snovio.api.steps.getContent` | `read` | Get one version of the email of a step. |
| `steps.updateContent` | `snovio.api.steps.updateContent` | `destructive` | Change parts of one version of the email of a step. What you leave out stays. A campaign that is scheduled sends the new text. Only while the campaign is a draft, paused or scheduled. |
| `steps.writeContent` | `snovio.api.steps.writeContent` | `destructive` | Write one version of the email of a step. It overwrites what that version holds. Only while the campaign is a draft, paused or scheduled. |
| `warmups.create` | `snovio.api.warmups.create` | `destructive` | Create and start a warm-up campaign. It sends emails from the account every day until it is stopped. |
| `warmups.delete` | `snovio.api.warmups.delete` | `destructive` | Delete a warm-up campaign with its statistics. |
| `warmups.get` | `snovio.api.warmups.get` | `read` | Get one warm-up campaign. |
| `warmups.getFilterTag` | `snovio.api.warmups.getFilterTag` | `read` | Get the tag that all warm-up emails carry, for filters in a mailbox. |
| `warmups.getStatistics` | `snovio.api.warmups.getStatistics` | `read` | Get what a warm-up campaign sent each day and how much reached the inbox. |
| `warmups.list` | `snovio.api.warmups.list` | `read` | List warm-up campaigns. |
| `warmups.setFilterTag` | `snovio.api.warmups.setFilterTag` | `destructive` | Turn the shared tag of all warm-up campaigns on or off, or change it. While it is on, it replaces the tag of each campaign. |
| `warmups.update` | `snovio.api.warmups.update` | `destructive` | Change, pause, resume or end a warm-up campaign. What you leave out stays. |
| `webhooks.create` | `snovio.api.webhooks.create` | `destructive` | Send an event of the account to a web address from now on. Snov.io does not sign what it sends. |
| `webhooks.delete` | `snovio.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.list` | `snovio.api.webhooks.list` | `read` | List the webhooks of the account. Only the host of each address is shown. |
| `webhooks.setStatus` | `snovio.api.webhooks.setStatus` | `destructive` | Turn a webhook on or off. |

## Auth

In Snov.io, open Account settings > API (app.snov.io/account/api) and copy the user ID and the secret. The API needs a paid plan; a trial has no access.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/snovio

## License

Apache-2.0
