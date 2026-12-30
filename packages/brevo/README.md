# @corsair-dev/brevo

Brevo plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/brevo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `brevo.api.account.get` | `read` | Get Brevo account details, plans, and relay settings |
| `attributes.create` | `brevo.api.attributes.create` | `write` | Create a contact attribute (custom field) |
| `attributes.delete` | `brevo.api.attributes.delete` | `destructive` | Delete a contact attribute [DESTRUCTIVE · IRREVERSIBLE] |
| `attributes.list` | `brevo.api.attributes.list` | `read` | List the contact attributes (custom fields) of the account |
| `attributes.update` | `brevo.api.attributes.update` | `write` | Change the values, options or formula of a contact attribute |
| `automations.create` | `brevo.api.automations.create` | `write` | Create a marketing automation as a draft. Start it with automations.updateStatus |
| `automations.get` | `brevo.api.automations.get` | `read` | Get a marketing automation with its triggers and steps |
| `automations.getCatalog` | `brevo.api.automations.getCatalog` | `read` | List the trigger and step types this account can use in an automation |
| `automations.getMetrics` | `brevo.api.automations.getMetrics` | `read` | Get contacts, conversions and message results of a marketing automation |
| `automations.getStepSchema` | `brevo.api.automations.getStepSchema` | `read` | Get the fields of one automation trigger or step type |
| `automations.list` | `brevo.api.automations.list` | `read` | List marketing automations with their status |
| `automations.update` | `brevo.api.automations.update` | `destructive` | Replace the triggers and steps of a marketing automation, running ones included |
| `automations.updateStatus` | `brevo.api.automations.updateStatus` | `destructive` | Activate, pause or stop a marketing automation. Active ones message real contacts |
| `automations.validate` | `brevo.api.automations.validate` | `read` | Check an automation without creating or changing anything |
| `contacts.create` | `brevo.api.contacts.create` | `write` | Create a new Brevo contact |
| `contacts.createDoubleOptIn` | `brevo.api.contacts.createDoubleOptIn` | `destructive` | Email someone a double opt-in confirmation. They join the lists once they confirm. Use it behind your own sign-up form: Brevo has no API that creates forms |
| `contacts.delete` | `brevo.api.contacts.delete` | `destructive` | Delete a Brevo contact [DESTRUCTIVE · IRREVERSIBLE] |
| `contacts.get` | `brevo.api.contacts.get` | `read` | Get a Brevo contact by ID or email identifier |
| `contacts.import` | `brevo.api.contacts.import` | `destructive` | Import contacts in bulk into lists from a file URL, CSV text or JSON. Updates existing contacts by default. Runs in the background |
| `contacts.list` | `brevo.api.contacts.list` | `read` | List Brevo contacts with filtering and pagination |
| `contacts.update` | `brevo.api.contacts.update` | `write` | Update an existing Brevo contact by ID or email identifier |
| `emailCampaigns.create` | `brevo.api.emailCampaigns.create` | `write` | Create a new Brevo email campaign |
| `emailCampaigns.delete` | `brevo.api.emailCampaigns.delete` | `destructive` | Delete a Brevo email campaign [DESTRUCTIVE · IRREVERSIBLE] |
| `emailCampaigns.get` | `brevo.api.emailCampaigns.get` | `read` | Get a Brevo email campaign by campaign ID |
| `emailCampaigns.list` | `brevo.api.emailCampaigns.list` | `read` | List Brevo email campaigns with filtering and pagination |
| `emailCampaigns.sendNow` | `brevo.api.emailCampaigns.sendNow` | `destructive` | Send a Brevo email campaign immediately |
| `emailCampaigns.sendTest` | `brevo.api.emailCampaigns.sendTest` | `write` | Send a test email for a Brevo email campaign |
| `emailCampaigns.update` | `brevo.api.emailCampaigns.update` | `write` | Update an existing Brevo email campaign |
| `emailTemplates.create` | `brevo.api.emailTemplates.create` | `write` | Create an email template. It is inactive unless isActive is true |
| `emailTemplates.delete` | `brevo.api.emailTemplates.delete` | `destructive` | Delete an inactive email template [DESTRUCTIVE · IRREVERSIBLE] |
| `emailTemplates.get` | `brevo.api.emailTemplates.get` | `read` | Get an email template with its HTML |
| `emailTemplates.list` | `brevo.api.emailTemplates.list` | `read` | List email templates, automation templates included |
| `emailTemplates.update` | `brevo.api.emailTemplates.update` | `write` | Update or activate an email template |
| `folders.create` | `brevo.api.folders.create` | `write` | Create a folder for contact lists |
| `folders.delete` | `brevo.api.folders.delete` | `destructive` | Delete a folder and every contact list in it [DESTRUCTIVE · IRREVERSIBLE] |
| `folders.get` | `brevo.api.folders.get` | `read` | Get a contact list folder |
| `folders.list` | `brevo.api.folders.list` | `read` | List the folders that hold contact lists |
| `folders.listLists` | `brevo.api.folders.listLists` | `read` | List the contact lists in a folder |
| `folders.update` | `brevo.api.folders.update` | `write` | Rename a contact list folder |
| `lists.addContacts` | `brevo.api.lists.addContacts` | `write` | Add up to 150 existing contacts to a contact list. Brevo needs a few seconds before they show in it or can be removed |
| `lists.create` | `brevo.api.lists.create` | `write` | Create a contact list in a folder |
| `lists.delete` | `brevo.api.lists.delete` | `destructive` | Delete a contact list. Its contacts stay in the account [DESTRUCTIVE · IRREVERSIBLE] |
| `lists.get` | `brevo.api.lists.get` | `read` | Get a contact list with its size and campaign statistics |
| `lists.list` | `brevo.api.lists.list` | `read` | List contact lists with their folder and size |
| `lists.listContacts` | `brevo.api.lists.listContacts` | `read` | List the contacts in a contact list |
| `lists.removeContacts` | `brevo.api.lists.removeContacts` | `destructive` | Remove up to 150 contacts, or all of them, from a contact list |
| `lists.update` | `brevo.api.lists.update` | `write` | Rename a contact list or move it to another folder |
| `processes.get` | `brevo.api.processes.get` | `read` | Get the status of a background process, such as a contact import |
| `segments.list` | `brevo.api.segments.list` | `read` | List contact segments with their ids |
| `senders.list` | `brevo.api.senders.list` | `read` | List the senders that campaigns and templates can send from |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/brevo

## License

Apache-2.0
