# @corsair-dev/sierrainteractive

Add and update leads, log notes and tasks, and look up agents, saved searches and listings in Sierra Interactive, a real estate CRM.

## Install

```bash
pnpm add @corsair-dev/sierrainteractive
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actionPlans.get` | `sierrainteractive.api.actionPlans.get` | `read` | Returns action plans by id. Separate several ids with commas. The ids are in the actionPlans of a lead. |
| `agents.find` | `sierrainteractive.api.agents.find` | `read` | Finds agents by name, email, status, office or language. |
| `leadPonds.get` | `sierrainteractive.api.leadPonds.get` | `read` | Returns a lead pond by id. |
| `leadPonds.list` | `sierrainteractive.api.leadPonds.list` | `read` | Returns the lead ponds with the users who can claim from them. |
| `leads.addNote` | `sierrainteractive.api.leads.addNote` | `write` | Adds a note to a lead without telling the agent. |
| `leads.addNoteAndNotify` | `sierrainteractive.api.leads.addNoteAndNotify` | `destructive` | Adds a note to a lead and notifies the agent. |
| `leads.create` | `sierrainteractive.api.leads.create` | `write` | Creates a lead with an account on your website, and sends no welcome email. Without assignTo, your distribution rules pick the agent, who is told as usual. Automations and action plans set up in Sierra may then message the lead. |
| `leads.createAndWelcome` | `sierrainteractive.api.leads.createAndWelcome` | `destructive` | Creates a lead with an account on your website and emails them a welcome message. Automations and action plans set up in Sierra may then message the lead. |
| `leads.find` | `sierrainteractive.api.leads.find` | `read` | Finds leads by name, email, phone, status, agent, tag, source or date. leadStatus AllActive or AllExceptDeleted covers several at once. |
| `leads.get` | `sierrainteractive.api.leads.get` | `read` | Returns a lead by id, email address or phone number. |
| `leads.listNotes` | `sierrainteractive.api.leads.listNotes` | `read` | Returns the notes of a lead, system entries included. |
| `leads.listSources` | `sierrainteractive.api.leads.listSources` | `read` | Returns the lead sources of the account. |
| `leads.listTags` | `sierrainteractive.api.leads.listTags` | `read` | Returns the lead tags of the account. |
| `leads.logPropertyView` | `sierrainteractive.api.leads.logPropertyView` | `write` | Records that a lead viewed a property. |
| `leads.logSiteVisit` | `sierrainteractive.api.leads.logSiteVisit` | `write` | Records that a lead visited a web page. |
| `leads.requestInfo` | `sierrainteractive.api.leads.requestInfo` | `write` | Records a request for information about a property, and sends the lead no automatic reply. It creates the lead if the email is new. Automations and action plans set up in Sierra may then message the lead. |
| `leads.requestInfoAndReply` | `sierrainteractive.api.leads.requestInfoAndReply` | `destructive` | Records a request for information about a property and sends the lead your automatic reply. |
| `leads.requestShowing` | `sierrainteractive.api.leads.requestShowing` | `write` | Records a request to see a property, and sends the lead no automatic reply. It creates the lead if the email is new. Automations and action plans set up in Sierra may then message the lead. |
| `leads.requestShowingAndReply` | `sierrainteractive.api.leads.requestShowingAndReply` | `destructive` | Records a request to see a property and sends the lead your automatic reply. |
| `leads.sendPasswordReset` | `sierrainteractive.api.leads.sendPasswordReset` | `destructive` | Resets the website password of a lead and emails them how to choose a new one. |
| `leads.update` | `sierrainteractive.api.leads.update` | `write` | Updates a lead. Only the fields you send change, and an empty value clears a field. tags adds tags and removeTags removes them. Automations and action plans set up in Sierra may then message the lead. |
| `listings.listPriceChanges` | `sierrainteractive.api.listings.listPriceChanges` | `read` | Returns the price changes of a listing. |
| `offices.find` | `sierrainteractive.api.offices.find` | `read` | Finds offices by name, type or MLS id. |
| `phoneCalls.get` | `sierrainteractive.api.phoneCalls.get` | `read` | Returns the details of a phone call. Its id comes from a lead communication event. |
| `savedListings.add` | `sierrainteractive.api.savedListings.add` | `write` | Saves a property as a favorite of a lead. |
| `savedListings.list` | `sierrainteractive.api.savedListings.list` | `read` | Returns the properties a lead saved. |
| `savedListings.remove` | `sierrainteractive.api.savedListings.remove` | `write` | Removes a property from the favorites of a lead. |
| `savedSearches.delete` | `sierrainteractive.api.savedSearches.delete` | `destructive` | Deletes a saved search, which stops its alert emails. |
| `savedSearches.get` | `sierrainteractive.api.savedSearches.get` | `read` | Returns a saved search with its criteria. |
| `savedSearches.list` | `sierrainteractive.api.savedSearches.list` | `read` | Returns the saved searches of a lead. |
| `tasks.create` | `sierrainteractive.api.tasks.create` | `write` | Creates a task about a lead for a user. |
| `tasks.delete` | `sierrainteractive.api.tasks.delete` | `destructive` | Deletes a lead task. |
| `tasks.find` | `sierrainteractive.api.tasks.find` | `read` | Finds tasks of all leads by who they are for, due date or type. |
| `tasks.get` | `sierrainteractive.api.tasks.get` | `read` | Returns a lead task by id. |
| `tasks.listForLead` | `sierrainteractive.api.tasks.listForLead` | `read` | Returns the tasks of a lead. |
| `tasks.update` | `sierrainteractive.api.tasks.update` | `write` | Updates a lead task. Only the fields you send change. An Other task needs contents. |
| `users.get` | `sierrainteractive.api.users.get` | `read` | Returns a user by id. |
| `users.list` | `sierrainteractive.api.users.list` | `read` | Returns the users of the account, such as agents and managers. |
| `webhookSubscriptions.create` | `sierrainteractive.api.webhookSubscriptions.create` | `destructive` | Sends lead events to a URL. Sierra Interactive does not sign them. |
| `webhookSubscriptions.delete` | `sierrainteractive.api.webhookSubscriptions.delete` | `destructive` | Stops a webhook. |
| `webhookSubscriptions.list` | `sierrainteractive.api.webhookSubscriptions.list` | `read` | Returns the webhooks of the account, with recent failures. |

## Auth

Ask your Sierra Interactive account admin for the API key of your site, and paste it here.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sierrainteractive

## License

Apache-2.0
