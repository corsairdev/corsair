# @corsair-dev/acumbamail

Work with Acumbamail email and SMS marketing: lists, subscribers, campaigns, templates, transactional emails, text messages, automations, reports and webhooks.

## Install

```bash
pnpm add @corsair-dev/acumbamail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `automations.activate` | `acumbamail.api.automations.activate` | `destructive` | Turn an automation on. From then on it messages the people it applies to. The reply is true when it is on now. false means that it is not on: it needs a paid account, room in the plan and a published version. |
| `automations.get` | `acumbamail.api.automations.get` | `read` | Get one automation with its steps and results. |
| `automations.getPersonHistory` | `acumbamail.api.automations.getPersonHistory` | `read` | Get the way of one person through an automation. |
| `automations.list` | `acumbamail.api.automations.list` | `read` | List automations. |
| `automations.pause` | `acumbamail.api.automations.pause` | `destructive` | Turn an automation off. The reply is false when it is off now. |
| `automations.removePerson` | `acumbamail.api.automations.removePerson` | `destructive` | Take a person out of an automation they are in, so that it stops for them. The reply is how many runs ended, 0 when they were not in it. |
| `campaigns.get` | `acumbamail.api.campaigns.get` | `read` | Get the basic facts of a campaign. |
| `campaigns.getOpensByBrowser` | `acumbamail.api.campaigns.getOpensByBrowser` | `read` | Get the opens of a campaign by browser. |
| `campaigns.getOpensByCountry` | `acumbamail.api.campaigns.getOpensByCountry` | `read` | Get the opens of a campaign by country. |
| `campaigns.getOpensByProvider` | `acumbamail.api.campaigns.getOpensByProvider` | `read` | Get the opens of a campaign by mail provider. |
| `campaigns.getOpensBySystem` | `acumbamail.api.campaigns.getOpensBySystem` | `read` | Get the opens of a campaign by operating system. |
| `campaigns.getTotals` | `acumbamail.api.campaigns.getTotals` | `read` | Get the results of a campaign: delivered, opened, clicked, bounced, complaints and unsubscribed. |
| `campaigns.list` | `acumbamail.api.campaigns.list` | `read` | List campaigns, newest or by period and status. |
| `campaigns.listClicks` | `acumbamail.api.campaigns.listClicks` | `read` | List who clicked in a campaign and when. |
| `campaigns.listLinks` | `acumbamail.api.campaigns.listLinks` | `read` | List the links of a campaign and who clicked each. |
| `campaigns.listOpeners` | `acumbamail.api.campaigns.listOpeners` | `read` | List who opened a campaign and when. |
| `campaigns.listPublic` | `acumbamail.api.campaigns.listPublic` | `read` | List sent campaigns with their public address and thumbnail, newest first. |
| `campaigns.listSoftBounces` | `acumbamail.api.campaigns.listSoftBounces` | `read` | List the soft bounces of a campaign. |
| `campaigns.send` | `acumbamail.api.campaigns.send` | `destructive` | Send an email campaign to whole lists or segments, at once or at date_send. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro. |
| `campaigns.sendTemplate` | `acumbamail.api.campaigns.sendTemplate` | `destructive` | Send an email campaign with a saved template to whole lists or segments, at once or at date_send. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro. |
| `emails.getCredits` | `acumbamail.api.emails.getCredits` | `read` | Get the credits for transactional email that are left. |
| `emails.getStatus` | `acumbamail.api.emails.getStatus` | `read` | Get the status of a transactional email. 0: not sent. 1: sent. 2: opened. 3: error. -1: soft bounce, being sent again. -2: hard bounce. -3: soft bounce, given up. -4: complaint. |
| `emails.send` | `acumbamail.api.emails.send` | `destructive` | Send one transactional email, at once or at program_date. The reply is the key of the email, for emails.getStatus. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro. |
| `emails.sendCertified` | `acumbamail.api.emails.sendCertified` | `destructive` | Send a certified email, at once or at program_date. The reply is the key of the email, for emails.getStatus. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro. |
| `emails.sendMany` | `acumbamail.api.emails.sendMany` | `destructive` | Send several transactional emails with one call. The reply has the key of each email. A sentence in place of a key means that this email may not have been sent. Above the plan or the credits, Acumbamail charges by itself for each extra email, at least 1 euro. |
| `fields.create` | `acumbamail.api.fields.create` | `write` | Add a field to a list. |
| `fields.list` | `acumbamail.api.fields.list` | `read` | List the fields of a list with ID, merge tag, name, type, options and visibility. |
| `fields.listMergeTags` | `acumbamail.api.fields.listMergeTags` | `read` | Get the type of each field of a list, by merge tag. |
| `fields.listTypes` | `acumbamail.api.fields.listTypes` | `read` | Get the type of each field of a list, by field name. |
| `lists.clear` | `acumbamail.api.lists.clear` | `destructive` | Remove every subscriber from a list. It goes on in the background. lists.getStats shows 0 for total_subscribers when it is done. |
| `lists.create` | `acumbamail.api.lists.create` | `write` | Create a subscriber list. |
| `lists.delete` | `acumbamail.api.lists.delete` | `destructive` | Delete a list with its subscribers. |
| `lists.getCampaignActivity` | `acumbamail.api.lists.getCampaignActivity` | `read` | Get what each person on a list did with each campaign, 100 people at a time. |
| `lists.getStats` | `acumbamail.api.lists.getStats` | `read` | Get the size of a list and its averages for opens, clicks and bounces over the last 20 campaigns. |
| `lists.getStatsByDate` | `acumbamail.api.lists.getStatsByDate` | `read` | Get the totals of the campaigns sent to a list in a period. |
| `lists.list` | `acumbamail.api.lists.list` | `read` | List the subscriber lists, by ID. |
| `lists.listForms` | `acumbamail.api.lists.listForms` | `read` | List the sign-up forms of a list, by ID. |
| `lists.listSegments` | `acumbamail.api.lists.listSegments` | `read` | List the segments of a list. |
| `sms.get` | `acumbamail.api.sms.get` | `read` | Get one text message with its status. |
| `sms.getCredits` | `acumbamail.api.sms.getCredits` | `read` | Get the SMS credits that are left. |
| `sms.listCampaignRecipients` | `acumbamail.api.sms.listCampaignRecipients` | `read` | List who got an SMS campaign, with the status for each person. |
| `sms.listCampaigns` | `acumbamail.api.sms.listCampaigns` | `read` | List SMS campaigns. |
| `sms.listQuickRecipients` | `acumbamail.api.sms.listQuickRecipients` | `read` | List who got single texts in a period, with the ID and status of each text. |
| `sms.send` | `acumbamail.api.sms.send` | `destructive` | Send text messages. Each one uses SMS credits. In the reply, status 0 means sent and 1 means refused, with the reason. When all are refused, it is an error. |
| `subscribers.add` | `acumbamail.api.subscribers.add` | `write` | Add a person to a list. No confirmation email is asked for, so add only people who agreed. It does not ask Acumbamail to change someone who is there. Acumbamail does not say what this does for someone who unsubscribed. Automations of the account may message the person. |
| `subscribers.addMany` | `acumbamail.api.subscribers.addMany` | `write` | Add up to 1000 people to a list. The reply gives an ID or an error for each one. It does not ask Acumbamail to change people who are there. Add only people who agreed. Acumbamail does not say what this does for someone who unsubscribed. Automations of the account may message them. |
| `subscribers.addWithConfirmation` | `acumbamail.api.subscribers.addWithConfirmation` | `destructive` | Add a person to a list and send them an email to confirm it. Acumbamail does not say what this does for someone who unsubscribed. Automations of the account may message the person. |
| `subscribers.delete` | `acumbamail.api.subscribers.delete` | `destructive` | Remove a person from a list with their data. |
| `subscribers.deleteMany` | `acumbamail.api.subscribers.deleteMany` | `destructive` | Remove people from a list with their data. The reply gives the outcome for each email. |
| `subscribers.get` | `acumbamail.api.subscribers.get` | `read` | Get one person on a list with their status and fields. |
| `subscribers.list` | `acumbamail.api.subscribers.list` | `read` | List the people on a list, 10,000 at a time, by email. |
| `subscribers.listInactive` | `acumbamail.api.subscribers.listInactive` | `read` | List the people of the whole account who unsubscribed, complained or bounced in a period. |
| `subscribers.search` | `acumbamail.api.subscribers.search` | `read` | Find a person by email in every list. |
| `subscribers.unsubscribe` | `acumbamail.api.subscribers.unsubscribe` | `destructive` | Unsubscribe a person from a list. They get no more campaigns to it. |
| `subscribers.update` | `acumbamail.api.subscribers.update` | `destructive` | Change the fields of a person on a list. A person who is not there is added, and automations of the account may message them. Acumbamail does not say what this does for someone who unsubscribed. |
| `subscribers.updateMany` | `acumbamail.api.subscribers.updateMany` | `destructive` | Change the fields of up to 1000 people on a list. The reply gives an ID or an error for each one. People who are not there are added, and automations of the account may message them. Acumbamail does not say what this does for someone who unsubscribed. |
| `templates.create` | `acumbamail.api.templates.create` | `write` | Create a template from HTML or from the Bee editor. |
| `templates.duplicate` | `acumbamail.api.templates.duplicate` | `write` | Copy a template. |
| `templates.list` | `acumbamail.api.templates.list` | `read` | List the templates. |
| `templates.replace` | `acumbamail.api.templates.replace` | `destructive` | Replace the content of a template. Automations that use it send the new one from then on. |
| `webhooks.getForEmail` | `acumbamail.api.webhooks.getForEmail` | `read` | Get the webhook of transactional email. Only the host of its address is shown. |
| `webhooks.getForList` | `acumbamail.api.webhooks.getForList` | `read` | Get the webhook of a list. Only the host of its address is shown. |
| `webhooks.setForEmail` | `acumbamail.api.webhooks.setForEmail` | `destructive` | Set the web address that gets the events of transactional email. It takes the place of the one there. Acumbamail does not sign what it sends. Say true or false for every kind of event: Acumbamail does not say what happens to one that is left out. |
| `webhooks.setForList` | `acumbamail.api.webhooks.setForList` | `destructive` | Set the web address that gets the events of a list. It takes the place of the one there. Acumbamail does not sign what it sends. Say true or false for every kind of event: Acumbamail does not say what happens to one that is left out. |

## Auth

In Acumbamail, open My account > Preferences > My profile and copy the API token. The main user needs two-step verification, and only an administrator can see the token. The same token is the SMTP password of the account, and only Acumbamail support can replace it.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/acumbamail

## License

Apache-2.0
