# @corsair-dev/sendfox

SendFox plugin for Corsair: contacts, lists, tags, campaigns, forms, automations, domains and transactional email.

## Install

```bash
pnpm add @corsair-dev/sendfox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `sendfox.api.account.me` | `read` | The account the token belongs to: name, contact count and limit. |
| `automationEmailActions.delete` | `sendfox.api.automationEmailActions.delete` | `destructive` | Remove an action from an automation email |
| `automationEmails.addAction` | `sendfox.api.automationEmails.addAction` | `write` | Add an action to an automation email |
| `automationEmails.delete` | `sendfox.api.automationEmails.delete` | `destructive` | Remove an email from an automation |
| `automationEmails.update` | `sendfox.api.automationEmails.update` | `write` | Update an automation email |
| `automations.addEmail` | `sendfox.api.automations.addEmail` | `write` | Add an email to an automation |
| `automations.create` | `sendfox.api.automations.create` | `write` | Create an automation |
| `automations.delete` | `sendfox.api.automations.delete` | `destructive` | Delete an automation |
| `automations.get` | `sendfox.api.automations.get` | `read` | Get a specific automation |
| `automations.list` | `sendfox.api.automations.list` | `read` | List automations |
| `automations.update` | `sendfox.api.automations.update` | `write` | Update an automation |
| `campaigns.batchStats` | `sendfox.api.campaigns.batchStats` | `read` | Get statistics for multiple campaigns |
| `campaigns.create` | `sendfox.api.campaigns.create` | `destructive` | Create a campaign. Without scheduled_at it stays a draft; with scheduled_at it is scheduled and emails its lists and tags at that time. |
| `campaigns.delete` | `sendfox.api.campaigns.delete` | `destructive` | Delete a draft campaign |
| `campaigns.engagement` | `sendfox.api.campaigns.engagement` | `read` | List the contacts behind a campaign's engagement |
| `campaigns.get` | `sendfox.api.campaigns.get` | `read` | Get a specific campaign |
| `campaigns.list` | `sendfox.api.campaigns.list` | `read` | List campaigns |
| `campaigns.resend` | `sendfox.api.campaigns.resend` | `destructive` | Clone a sent campaign at part of its original audience |
| `campaigns.send` | `sendfox.api.campaigns.send` | `destructive` | Send a campaign now to its lists and tags. Emails real subscribers and cannot be undone. |
| `campaigns.sendTest` | `sendfox.api.campaigns.sendTest` | `destructive` | Send a test of a campaign |
| `campaigns.stats` | `sendfox.api.campaigns.stats` | `read` | Get campaign performance statistics |
| `campaigns.update` | `sendfox.api.campaigns.update` | `destructive` | Update a draft campaign. Setting scheduled_at schedules it to email its lists and tags. |
| `campaignSections.get` | `sendfox.api.campaignSections.get` | `read` | Get a saved campaign section |
| `campaignSections.list` | `sendfox.api.campaignSections.list` | `read` | List saved campaign sections |
| `campaignTemplates.get` | `sendfox.api.campaignTemplates.get` | `read` | Get a saved campaign template |
| `campaignTemplates.list` | `sendfox.api.campaignTemplates.list` | `read` | List saved campaign templates |
| `contacts.activity` | `sendfox.api.contacts.activity` | `read` | Get email activity for a contact |
| `contacts.addTag` | `sendfox.api.contacts.addTag` | `write` | Attach a tag to a contact |
| `contacts.batchImport` | `sendfox.api.contacts.batchImport` | `write` | Batch import contacts |
| `contacts.bulkAction` | `sendfox.api.contacts.bulkAction` | `write` | Apply a tag or list change to every contact matching a filter |
| `contacts.create` | `sendfox.api.contacts.create` | `write` | Add a contact, or update the one with that email. Never resubscribes anyone unless resubscribe is true, which emails them a confirmation. |
| `contacts.delete` | `sendfox.api.contacts.delete` | `destructive` | Delete a contact |
| `contacts.get` | `sendfox.api.contacts.get` | `read` | Get a specific contact |
| `contacts.getBulkAction` | `sendfox.api.contacts.getBulkAction` | `read` | Check the progress of a bulk contact action |
| `contacts.list` | `sendfox.api.contacts.list` | `read` | List contacts with their lists, filtered by search text, email, status, engagement dates, lists or tags; count_only returns just the count. |
| `contacts.removeTag` | `sendfox.api.contacts.removeTag` | `write` | Remove a tag from a contact |
| `contacts.tags` | `sendfox.api.contacts.tags` | `read` | List a contact's tags |
| `contacts.unsubscribe` | `sendfox.api.contacts.unsubscribe` | `destructive` | Unsubscribe a contact from all of the account's email. There is no resubscribe call: only the person can rejoin (contacts.create with resubscribe emails them to confirm). |
| `contacts.unsubscribed` | `sendfox.api.contacts.unsubscribed` | `read` | List unsubscribed contacts |
| `contacts.update` | `sendfox.api.contacts.update` | `write` | Update a contact |
| `contactTags.create` | `sendfox.api.contactTags.create` | `write` | Create a contact tag |
| `contactTags.delete` | `sendfox.api.contactTags.delete` | `destructive` | Delete a contact tag |
| `contactTags.get` | `sendfox.api.contactTags.get` | `read` | Get a contact tag |
| `contactTags.list` | `sendfox.api.contactTags.list` | `read` | List contact tags |
| `contactTags.update` | `sendfox.api.contactTags.update` | `write` | Update a contact tag |
| `domains.create` | `sendfox.api.domains.create` | `write` | Add a sender domain |
| `domains.delete` | `sendfox.api.domains.delete` | `destructive` | Delete a sender domain |
| `domains.get` | `sendfox.api.domains.get` | `read` | Get domain with DNS records |
| `domains.list` | `sendfox.api.domains.list` | `read` | List sender domains |
| `domains.validate` | `sendfox.api.domains.validate` | `read` | Check a sender domain's DNS records now and return what is still missing. |
| `fields.create` | `sendfox.api.fields.create` | `write` | Create a custom contact field |
| `fields.delete` | `sendfox.api.fields.delete` | `destructive` | Delete a contact field |
| `fields.get` | `sendfox.api.fields.get` | `read` | Get a specific contact field |
| `fields.list` | `sendfox.api.fields.list` | `read` | List user contact fields |
| `fields.update` | `sendfox.api.fields.update` | `write` | Update a contact field label |
| `forms.create` | `sendfox.api.forms.create` | `write` | Create a new form |
| `forms.delete` | `sendfox.api.forms.delete` | `destructive` | Delete a form |
| `forms.get` | `sendfox.api.forms.get` | `read` | Get a specific form |
| `forms.list` | `sendfox.api.forms.list` | `read` | List forms |
| `forms.update` | `sendfox.api.forms.update` | `write` | Update a form |
| `lists.addContact` | `sendfox.api.lists.addContact` | `write` | Add a contact to a list |
| `lists.contacts` | `sendfox.api.lists.contacts` | `read` | Get contacts in a list |
| `lists.create` | `sendfox.api.lists.create` | `write` | Create a new contact list |
| `lists.delete` | `sendfox.api.lists.delete` | `destructive` | Delete a contact list |
| `lists.get` | `sendfox.api.lists.get` | `read` | Get a specific contact list |
| `lists.list` | `sendfox.api.lists.list` | `read` | List contact lists |
| `lists.removeContact` | `sendfox.api.lists.removeContact` | `write` | Remove a contact from a list |
| `lists.unsubscribeContact` | `sendfox.api.lists.unsubscribeContact` | `destructive` | Unsubscribe a contact from one list. There is no resubscribe call: adding them back does not restart sending. |
| `lists.unsubscribes` | `sendfox.api.lists.unsubscribes` | `read` | Get everyone who has stopped this list |
| `lists.update` | `sendfox.api.lists.update` | `write` | Update a contact list |
| `transactional.get` | `sendfox.api.transactional.get` | `read` | Get an email |
| `transactional.list` | `sendfox.api.transactional.list` | `read` | List emails |
| `transactional.send` | `sendfox.api.transactional.send` | `destructive` | Send one transactional email (up to 10 addresses across to, cc and bcc). The sandbox sender onboarding@sendfoxmail.com only delivers to the account's own addresses. |
| `transactional.sendBatch` | `sendfox.api.transactional.sendBatch` | `destructive` | Send a batch of emails |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sendfox

## License

Apache-2.0
