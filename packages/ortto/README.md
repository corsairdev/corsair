# @corsair-dev/ortto

Manage people, accounts, tags, audiences and activities in Ortto, send emails and SMS, and read campaigns, reports and knowledge base articles.

## Install

```bash
pnpm add @corsair-dev/ortto
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getSchema` | `ortto.api.account.getSchema` | `read` | See the fields and activities of the account by source, such as cm for your own. |
| `accountFields.addOptions` | `ortto.api.accountFields.addOptions` | `write` | Add choices to a select field. |
| `accountFields.create` | `ortto.api.accountFields.create` | `write` | Create a custom field for accounts. It can be deleted only in Ortto, under Settings, Customer data, Fields. |
| `accountFields.list` | `ortto.api.accountFields.list` | `read` | List the custom fields of accounts, with their IDs and choices. |
| `accountFields.removeOptions` | `ortto.api.accountFields.removeOptions` | `destructive` | Take choices away from a select field. Accounts that have one keep showing it until someone changes them by hand. |
| `accountFields.replaceOptions` | `ortto.api.accountFields.replaceOptions` | `destructive` | Replace all choices of a select field. Accounts that have a choice you leave out keep showing it until someone changes them by hand. |
| `accounts.addPeople` | `ortto.api.accounts.addPeople` | `write` | Put people in an account, at most 3,000 in one. A person is in one account at a time, so they leave the one they were in. This can start an account journey, which messages everyone in the account. |
| `accounts.archive` | `ortto.api.accounts.archive` | `destructive` | Archive accounts, up to 100. This takes all their people out of them, and Ortto does not say that accounts.restore puts them back. No call lists archived accounts, so keep the ids. |
| `accounts.delete` | `ortto.api.accounts.delete` | `destructive` | Delete archived accounts for good, up to 100. |
| `accounts.getByIds` | `ortto.api.accounts.getByIds` | `read` | Get accounts by their ids. |
| `accounts.list` | `ortto.api.accounts.list` | `read` | List accounts (companies), or find them by name or a filter. Name the fields you want: without them you get ids only. |
| `accounts.merge` | `ortto.api.accounts.merge` | `write` | Create accounts, or change the ones that exist, up to 100. Fields you leave out stay, and null empties one. This can start an account journey, which messages everyone in the account. |
| `accounts.removePeople` | `ortto.api.accounts.removePeople` | `write` | Take people out of an account. The people stay in Ortto. This can start an account journey, which messages everyone in the account. |
| `accounts.restore` | `ortto.api.accounts.restore` | `write` | Bring archived accounts back, up to 100. Ortto does not say that their people are in them again. This can start an account journey, which messages everyone in the account. |
| `activities.create` | `ortto.api.activities.create` | `write` | Record what people did, for people you know by person_id. Up to 100 at once, and 50 of one activity for a person in 24 hours. Read each line of the reply: person_status invalid means the person was not found and nothing was recorded. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. An attribute that belongs to a field of the person overwrites that field. This can start a journey that messages the person. Only events of the last 6 hours do. |
| `activities.createWithPerson` | `ortto.api.activities.createWithPerson` | `destructive` | Record what people did and save the people along with it. Someone Ortto does not know is created and subscribed to email. On someone who exists, "bol::p": false unsubscribes them from email, and true subscribes them again after they opted out. To save new people as not subscribed, send "bol::p": false together with merge_strategy 3, which leaves people who exist as they are. The event is still recorded for people who exist. person_status invalid means nothing was recorded for that person. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. This can start a journey that messages the person. Only events of the last 6 hours do. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit. |
| `activityDefinitions.archive` | `ortto.api.activityDefinitions.archive` | `destructive` | Archive a kind of activity. No call brings it back. |
| `activityDefinitions.create` | `ortto.api.activityDefinitions.create` | `write` | Define a new kind of activity with its attributes. It shows as waiting until the first event. An attribute with a field_id is tied to that field of the person: each event can then overwrite it. |
| `activityDefinitions.replace` | `ortto.api.activityDefinitions.replace` | `destructive` | Replace the definition of an activity. Send all its attributes: Ortto does not say that the ones you leave out stay. An attribute with a field_id is tied to that field of the person: each event can then overwrite it. |
| `articles.get` | `ortto.api.articles.get` | `read` | Get one article of the knowledge base with its HTML. |
| `articles.list` | `ortto.api.articles.list` | `read` | List articles of the knowledge base, or find them by words. |
| `assets.getEmailHtml` | `ortto.api.assets.getEmailHtml` | `read` | Get the HTML, subject and sender of an email. |
| `assets.getSms` | `ortto.api.assets.getSms` | `read` | Get the text of an SMS filled in for one person, with its length and the number of parts you pay for. |
| `audiences.list` | `ortto.api.audiences.list` | `read` | List audiences, or find them by name, with how many members and subscribers each has. |
| `audiences.setSubscriptions` | `ortto.api.audiences.setSubscriptions` | `destructive` | Subscribe or unsubscribe members of one audience for email or SMS. Record only what the person asked for. Someone who is not a member stays as they are, so read the status of each person in the reply. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. |
| `campaigns.getReport` | `ortto.api.campaigns.getReport` | `read` | Get the results of a sent campaign, or of one message in it: opens, clicks, bounces, revenue. Ortto does not say whether revenue is times 1000 here, as in fields. 60 calls in 10 minutes. |
| `campaigns.listSent` | `ortto.api.campaigns.listSent` | `read` | List the emails, SMS and push messages sent in some months, with the ones scheduled for then. It gives the ids that reports and assets need. |
| `conversations.create` | `ortto.api.conversations.create` | `destructive` | Start a Talk conversation in the name of a person, as if they had written to you. Your team sees it, and your automatic answers can reply. Someone Ortto does not know is created and subscribed to email. On someone who exists, "bol::p": false unsubscribes them from email, and true subscribes them again after they opted out. There is no merge_strategy here: what happens to someone who exists is set on the API key in Ortto. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit. |
| `messages.sendEmail` | `ortto.api.messages.sendEmail` | `destructive` | Send an email to up to 100 people now. A transactional one (non_transactional false) also goes to people who unsubscribed. email_status queued means that Ortto accepted it, not that it arrived. The fields of each person are saved with their contact, and permission fields are refused. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit. |
| `messages.sendSms` | `ortto.api.messages.sendSms` | `destructive` | Send an SMS to up to 100 people now. You pay for each part of each message. The pages of Ortto disagree about people who are not subscribed to SMS: one says that a transactional SMS goes to them as well, the other that it is accepted and not sent. So text only people who agreed. The fields of each person are saved with their contact, and permission fields are refused. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit. |
| `people.archive` | `ortto.api.people.archive` | `destructive` | Archive people, up to 100. Ortto deletes them for good after 29 days, unless people.restore brings them back before. If something an archived person does reaches Ortto in that time, it can add them again as someone new and subscribed, even if they had unsubscribed. |
| `people.delete` | `ortto.api.people.delete` | `destructive` | Delete archived people for good, up to 100. |
| `people.getByIds` | `ortto.api.people.getByIds` | `read` | Get people by their ids. |
| `people.getSubscriptions` | `ortto.api.people.getSubscriptions` | `read` | See which audiences people are in, and whether they can be emailed and texted. |
| `people.list` | `ortto.api.people.list` | `read` | List people, or find them by words or a filter. Name the fields you want: without them you get ids only. |
| `people.listActivities` | `ortto.api.people.listActivities` | `read` | List what one person did, such as opened emails and clicks. One call a second. |
| `people.merge` | `ortto.api.people.merge` | `destructive` | Create people, or change the ones who exist, up to 100. New people are subscribed to email, so add only people who agreed. On someone who exists, "bol::p": false unsubscribes them from email, and true subscribes them again after they opted out. To save new people as not subscribed, send "bol::p": false together with merge_strategy 3, which leaves people who exist as they are. Read the status of each person in the reply: suppressed or invalid means not saved. With async true the reply can say only that the change is queued, so leave async out when you need the outcome of each one. This can start a journey that messages the person. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit. |
| `people.restore` | `ortto.api.people.restore` | `write` | Bring archived people back, up to 100. This can start a journey that messages the person. More people can cost money: with auto-upgrade on, Ortto bills the next plan after 7 days over the contact limit. |
| `people.update` | `ortto.api.people.update` | `write` | Change people who exist: fields and tags, up to 100. Nobody new is created, and the permission fields are refused here. Fields you leave out stay, and null empties one. This can start a journey that messages the person. |
| `personFields.addOptions` | `ortto.api.personFields.addOptions` | `write` | Add choices to a select field. |
| `personFields.create` | `ortto.api.personFields.create` | `write` | Create a custom field for people. It can be deleted only in Ortto, under Settings, Customer data, Fields. |
| `personFields.list` | `ortto.api.personFields.list` | `read` | List the custom fields of people, with their IDs and choices. |
| `personFields.removeOptions` | `ortto.api.personFields.removeOptions` | `destructive` | Take choices away from a select field. People who have one keep showing it until someone changes them by hand. |
| `personFields.replaceOptions` | `ortto.api.personFields.replaceOptions` | `destructive` | Replace all choices of a select field. People who have a choice you leave out keep showing it until someone changes them by hand. |
| `tags.list` | `ortto.api.tags.list` | `read` | List tags, or find them by name, with how many people have each. |

## Auth

In Ortto, add a data source of the kind Custom API, finish its setup and copy the private API key. If your account is kept in Europe or Australia, set the region to eu or au: Settings, Privacy, Security & GDPR, Data Hosting shows it. A key works only in its own region.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ortto

## License

Apache-2.0
