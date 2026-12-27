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
| `accountFields.create` | `ortto.api.accountFields.create` | `write` | Create a custom field for accounts. No call deletes one. |
| `accountFields.list` | `ortto.api.accountFields.list` | `read` | List the custom fields of accounts, with their IDs and choices. |
| `accountFields.removeOptions` | `ortto.api.accountFields.removeOptions` | `destructive` | Take choices away from a select field. Ortto does not say what happens to accounts that have one. |
| `accountFields.replaceOptions` | `ortto.api.accountFields.replaceOptions` | `destructive` | Replace all choices of a select field. Choices you leave out are gone, and Ortto does not say what happens to accounts that have one. |
| `accounts.addPeople` | `ortto.api.accounts.addPeople` | `write` | Put people in an account, at most 3,000 in one. A person is in one account at a time, so they leave the one they were in. |
| `accounts.archive` | `ortto.api.accounts.archive` | `destructive` | Archive accounts. They leave the list until accounts.restore. Only archived accounts can be deleted. |
| `accounts.delete` | `ortto.api.accounts.delete` | `destructive` | Delete archived accounts for good. |
| `accounts.getByIds` | `ortto.api.accounts.getByIds` | `read` | Get accounts by their ids. |
| `accounts.list` | `ortto.api.accounts.list` | `read` | List accounts (companies), or find them by name or a filter. Name the fields you want: without them you get ids only. |
| `accounts.merge` | `ortto.api.accounts.merge` | `write` | Create accounts, or change the ones that exist, up to 100. Fields you leave out stay, and null empties one. |
| `accounts.removePeople` | `ortto.api.accounts.removePeople` | `write` | Take people out of an account. The people stay in Ortto. |
| `accounts.restore` | `ortto.api.accounts.restore` | `write` | Bring archived accounts back. |
| `activities.create` | `ortto.api.activities.create` | `write` | Record what people did, for people you know by person_id. Up to 100 at once, and 50 of one activity for a person in 24 hours. This can start a journey that messages the person. |
| `activities.createWithPerson` | `ortto.api.activities.createWithPerson` | `destructive` | Record what people did and save the people along with it. Someone Ortto does not know is created and subscribed to email, unless fields has "bol::p": false. person_status invalid means nothing was recorded for that person. This can start a journey that messages the person. |
| `activityDefinitions.archive` | `ortto.api.activityDefinitions.archive` | `destructive` | Archive a kind of activity. No call brings it back. |
| `activityDefinitions.create` | `ortto.api.activityDefinitions.create` | `write` | Define a new kind of activity with its attributes. It shows as waiting until the first event. |
| `activityDefinitions.replace` | `ortto.api.activityDefinitions.replace` | `destructive` | Replace the definition of an activity. Send all its attributes: Ortto does not say that the ones you leave out stay. |
| `articles.get` | `ortto.api.articles.get` | `read` | Get one article of the knowledge base with its HTML. |
| `articles.list` | `ortto.api.articles.list` | `read` | List articles of the knowledge base, or find them by words. |
| `assets.getEmailHtml` | `ortto.api.assets.getEmailHtml` | `read` | Get the HTML, subject and sender of an email. |
| `assets.getSms` | `ortto.api.assets.getSms` | `read` | Get the text of an SMS filled in for one person, with its length and the number of parts you pay for. |
| `audiences.list` | `ortto.api.audiences.list` | `read` | List audiences, or find them by name, with how many members and subscribers each has. |
| `audiences.setSubscriptions` | `ortto.api.audiences.setSubscriptions` | `destructive` | Subscribe or unsubscribe members of one audience for email or SMS. Record only what the person asked for. It skips people who are not in the audience, without saying so. |
| `campaigns.getReport` | `ortto.api.campaigns.getReport` | `read` | Get the results of a sent campaign, or of one message in it: opens, clicks, bounces, revenue. 60 calls in 10 minutes. |
| `campaigns.listSent` | `ortto.api.campaigns.listSent` | `read` | List the emails, SMS and push messages sent in some months, with the ones scheduled for then. It gives the ids that reports and assets need. |
| `conversations.create` | `ortto.api.conversations.create` | `destructive` | Start a Talk conversation in the name of a person, as if they had written to you. Your team sees it, and your automatic answers can reply. Someone Ortto does not know is created and subscribed to email, unless fields has "bol::p": false. |
| `messages.sendEmail` | `ortto.api.messages.sendEmail` | `destructive` | Send an email to up to 100 people now. An answer means that Ortto accepted it, not that it arrived. The fields of each person are saved with their contact. |
| `messages.sendSms` | `ortto.api.messages.sendSms` | `destructive` | Send an SMS to up to 100 people now. You pay for each part of each message. It reaches only people who are subscribed to SMS: for others Ortto accepts it and sends nothing. |
| `people.archive` | `ortto.api.people.archive` | `destructive` | Archive people. They leave the list of people until people.restore. Only archived people can be deleted. |
| `people.delete` | `ortto.api.people.delete` | `destructive` | Delete archived people for good. |
| `people.getByIds` | `ortto.api.people.getByIds` | `read` | Get people by their ids. |
| `people.getSubscriptions` | `ortto.api.people.getSubscriptions` | `read` | See which audiences people are in, and whether they can be emailed and texted. |
| `people.list` | `ortto.api.people.list` | `read` | List people, or find them by words or a filter. Name the fields you want: without them you get ids only. |
| `people.listActivities` | `ortto.api.people.listActivities` | `read` | List what one person did, such as opened emails and clicks. One call a second. |
| `people.merge` | `ortto.api.people.merge` | `destructive` | Create people, or change the ones who exist, up to 100. New people are subscribed to email unless fields has "bol::p": false, so add only people who agreed. Read the status of each person in the reply: suppressed or invalid means not saved. This can start a journey that messages the person. |
| `people.restore` | `ortto.api.people.restore` | `write` | Bring archived people back. This can start a journey that messages the person. |
| `people.update` | `ortto.api.people.update` | `write` | Change people who exist: fields and tags, up to 100. Nobody new is created, and permissions cannot be changed here. Fields you leave out stay, and null empties one. This can start a journey that messages the person. |
| `personFields.addOptions` | `ortto.api.personFields.addOptions` | `write` | Add choices to a select field. |
| `personFields.create` | `ortto.api.personFields.create` | `write` | Create a custom field for people. No call deletes one. |
| `personFields.list` | `ortto.api.personFields.list` | `read` | List the custom fields of people, with their IDs and choices. |
| `personFields.removeOptions` | `ortto.api.personFields.removeOptions` | `destructive` | Take choices away from a select field. Ortto does not say what happens to people who have one. |
| `personFields.replaceOptions` | `ortto.api.personFields.replaceOptions` | `destructive` | Replace all choices of a select field. Choices you leave out are gone, and Ortto does not say what happens to people who have one. |
| `tags.list` | `ortto.api.tags.list` | `read` | List tags, or find them by name, with how many people have each. |

## Auth

In Ortto, add a data source of the kind Custom API, finish its setup and copy the private API key. If your account is kept in Europe or Australia, set the region to eu or au. A key works only in its own region.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ortto

## License

Apache-2.0
