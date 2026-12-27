# @corsair-dev/leadsimple

Work with leads, owners, properties, processes, conversations and tasks in LeadSimple, the CRM for property managers.

## Install

```bash
pnpm add @corsair-dev/leadsimple
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `leadsimple.api.account.get` | `read` | Read which LeadSimple account this key belongs to. |
| `account.getUser` | `leadsimple.api.account.getUser` | `read` | Read which user this key belongs to. |
| `accounts.get` | `leadsimple.api.accounts.get` | `read` | Read one company account of an enterprise. Only enterprise keys can do this. |
| `accounts.list` | `leadsimple.api.accounts.list` | `read` | List the company accounts of an enterprise. Only enterprise keys can do this. |
| `calls.list` | `leadsimple.api.calls.list` | `read` | List the calls with their direction, length, result and recording. |
| `calls.log` | `leadsimple.api.calls.log` | `write` | Record a call that already took place. LeadSimple links it to the people with these numbers. It does not call anybody. |
| `calls.update` | `leadsimple.api.calls.update` | `write` | Replace the description of a call. |
| `contacts.create` | `leadsimple.api.contacts.create` | `write` | Create a contact. LeadSimple does not say what happens when one with the same email exists, so look with contacts.list first. |
| `contacts.list` | `leadsimple.api.contacts.list` | `read` | List the contacts, and search them by name, email or phone. |
| `contacts.update` | `leadsimple.api.contacts.update` | `write` | Change a contact. LeadSimple does not say whether emails, phone numbers and tags replace the saved ones, so send all that the contact should have and look at the reply. When LeadSimple is connected to accounting software such as Rentvine, the change can be written there too. |
| `conversations.list` | `leadsimple.api.conversations.list` | `read` | List the phone and email conversations that this user may see, with their last activity. |
| `conversations.listTags` | `leadsimple.api.conversations.listTags` | `read` | List the tags that conversations can have. |
| `conversations.tag` | `leadsimple.api.conversations.tag` | `write` | Put one of the allowed tags on a conversation. conversations.listTags has them. |
| `conversations.update` | `leadsimple.api.conversations.update` | `write` | Open, close or snooze a conversation, or assign it to a user. Nobody outside gets a message. |
| `customFields.create` | `leadsimple.api.customFields.create` | `destructive` | Create a custom field for the whole account. The API has no way to delete it. |
| `customFields.list` | `leadsimple.api.customFields.list` | `read` | List the custom fields of the account. |
| `deals.create` | `leadsimple.api.deals.create` | `destructive` | Create a deal with its contact and property. The workflow of its stage starts and can send emails and texts by itself. A lead source can be set up to mean that the person agreed to texts. LeadSimple then records that for the number. deals.createWithTextConsent sets it for each number. A known email or phone goes to the Duplicate stage unless accept_duplicates is true. |
| `deals.createWithTextConsent` | `leadsimple.api.deals.createWithTextConsent` | `destructive` | Create a deal like deals.create, and record for each phone number whether the person agreed to texts. LeadSimple can then text them by itself. Send true only when you have their consent. LeadSimple support has to switch on SMS consent controls first, or this is refused. The workflow of its stage starts and can send emails and texts by itself. |
| `deals.get` | `leadsimple.api.deals.get` | `read` | Read one deal with its contacts, properties, stage and user. |
| `deals.list` | `leadsimple.api.deals.list` | `read` | List the deals, which LeadSimple also calls leads, and search them by name, email or phone. |
| `deals.listAllStageChanges` | `leadsimple.api.deals.listAllStageChanges` | `read` | List the stage changes of all deals. Oldest first. Moves between pipelines before July 2026 can look like a first entry. Deleted deals are not in here. |
| `deals.listStageChanges` | `leadsimple.api.deals.listStageChanges` | `read` | List when a deal changed its stage, and who or what moved it. Oldest first. Moves between pipelines before July 2026 can look like a first entry. |
| `deals.move` | `leadsimple.api.deals.move` | `destructive` | Move a deal to another stage or pipeline. The workflow of the new stage starts and can send emails and texts by itself, also when the deal has been in that stage before. |
| `deals.update` | `leadsimple.api.deals.update` | `write` | Change the details, assigned user, tags or linked records of a deal. The deal stays in its pipeline and stage: deals.move changes those. The plugin reads the deal right before the change, because LeadSimple wants its pipeline every time. LeadSimple cannot refuse a change when somebody else saved in between, so do not move the same deal at the same moment. LeadSimple does not say whether the lists of contacts, properties and units replace the saved ones, so send all of them. |
| `files.upload` | `leadsimple.api.files.upload` | `write` | Add a file of up to 25 MB to a deal or a process. Only people who are signed in to LeadSimple can open it. |
| `notes.create` | `leadsimple.api.notes.create` | `write` | Add a note to a deal or a process. It can stand for an email, call or text that happened elsewhere, and sends nothing. |
| `pipelines.get` | `leadsimple.api.pipelines.get` | `read` | Read one pipeline. |
| `pipelines.getStage` | `leadsimple.api.pipelines.getStage` | `read` | Read one stage of a pipeline. |
| `pipelines.list` | `leadsimple.api.pipelines.list` | `read` | List the pipelines that deals go through. |
| `pipelines.listCustomFields` | `leadsimple.api.pipelines.listCustomFields` | `read` | List the custom fields of a pipeline. |
| `pipelines.listDeals` | `leadsimple.api.pipelines.listDeals` | `read` | List the deals of a pipeline in the order you choose. |
| `pipelines.listSources` | `leadsimple.api.pipelines.listSources` | `read` | List the lead sources of a pipeline. |
| `pipelines.listStages` | `leadsimple.api.pipelines.listStages` | `read` | List the stages of a pipeline. |
| `pipelines.listSteps` | `leadsimple.api.pipelines.listSteps` | `read` | List the workflow steps of a stage: the tasks, calls, emails and texts that start when a deal enters it. |
| `pipelines.listUsers` | `leadsimple.api.pipelines.listUsers` | `read` | List who can use a pipeline. |
| `processes.create` | `leadsimple.api.processes.create` | `destructive` | Start a process in a stage. The workflow of its stage starts and can send emails and texts by itself. |
| `processes.get` | `leadsimple.api.processes.get` | `read` | Read one process with its stage, roles and properties. |
| `processes.list` | `leadsimple.api.processes.list` | `read` | List the processes, and search them by name, email or phone. |
| `processes.move` | `leadsimple.api.processes.move` | `destructive` | Move a process to another stage. The workflow of the new stage starts and can send emails and texts by itself, also when the process has been in that stage before. |
| `processes.update` | `leadsimple.api.processes.update` | `write` | Change the details, assigned user, roles or tags of a process. It stays in its stage: processes.move changes that. |
| `processTypes.get` | `leadsimple.api.processTypes.get` | `read` | Read one kind of process. |
| `processTypes.getStage` | `leadsimple.api.processTypes.getStage` | `read` | Read one stage of a kind of process. |
| `processTypes.list` | `leadsimple.api.processTypes.list` | `read` | List the kinds of process, such as lease renewal or maintenance. |
| `processTypes.listAssigneeRoles` | `leadsimple.api.processTypes.listAssigneeRoles` | `read` | List the roles that users can have in a kind of process. |
| `processTypes.listContactRoles` | `leadsimple.api.processTypes.listContactRoles` | `read` | List the roles that contacts can have in a kind of process, such as tenant. |
| `processTypes.listCustomFields` | `leadsimple.api.processTypes.listCustomFields` | `read` | List the custom fields of a kind of process. |
| `processTypes.listProcesses` | `leadsimple.api.processTypes.listProcesses` | `read` | List the processes of one kind in the order you choose. |
| `processTypes.listStages` | `leadsimple.api.processTypes.listStages` | `read` | List the stages of a kind of process. |
| `processTypes.listSteps` | `leadsimple.api.processTypes.listSteps` | `read` | List the workflow steps of a stage: the tasks, calls, emails and texts that start when a process enters it. |
| `processTypes.listUsers` | `leadsimple.api.processTypes.listUsers` | `read` | List who can use a kind of process. |
| `properties.get` | `leadsimple.api.properties.get` | `read` | Read one property. |
| `properties.list` | `leadsimple.api.properties.list` | `read` | List the properties, and search them by name, street or city. |
| `properties.listUnits` | `leadsimple.api.properties.listUnits` | `read` | List the units of a property with rent, lease dates and size. |
| `properties.update` | `leadsimple.api.properties.update` | `write` | Change the address, type or tags of a property. LeadSimple does not say whether tags replace the saved ones, so send all of them. When LeadSimple is connected to accounting software such as Rentvine, the change can be written there too. |
| `properties.updateUnit` | `leadsimple.api.properties.updateUnit` | `write` | Change the rent, lease dates, size or number of a unit. When LeadSimple is connected to accounting software such as Rentvine, the change can be written there too. |
| `propertyGroups.list` | `leadsimple.api.propertyGroups.list` | `read` | List the property groups. |
| `reports.dealAging` | `leadsimple.api.reports.dealAging` | `read` | Count deals by age, for each source or user. |
| `reports.dealCost` | `leadsimple.api.reports.dealCost` | `read` | Add up the cost or value of deals, for each source or user. |
| `reports.dealCostByMonth` | `leadsimple.api.reports.dealCostByMonth` | `read` | Add up the cost of deals for each month of a year, for each source or user. |
| `reports.dealPersistence` | `leadsimple.api.reports.dealPersistence` | `read` | Count how often deals were followed up, for each source or user. |
| `reports.dealStatus` | `leadsimple.api.reports.dealStatus` | `read` | Count deals by status: active, passive, won, lost and invalid, for each source or user. |
| `reports.dealTimeToClose` | `leadsimple.api.reports.dealTimeToClose` | `read` | Count deals by how long they took to close, for each source or user. |
| `reports.dealTimeToContact` | `leadsimple.api.reports.dealTimeToContact` | `read` | Count deals by how long it took until somebody contacted them, for each source or user. |
| `tasks.list` | `leadsimple.api.tasks.list` | `read` | List the tasks of deals and processes, with who does them and when they are due. |
| `textMessages.create` | `leadsimple.api.textMessages.create` | `destructive` | Add a text message between two numbers. The fields are those of a text that was sent or received elsewhere, but LeadSimple does not say that it never sends the text itself. Try it with your own number first. |
| `textMessages.get` | `leadsimple.api.textMessages.get` | `read` | Read one text message. |
| `textMessages.list` | `leadsimple.api.textMessages.list` | `read` | List the text messages. |
| `textMessages.update` | `leadsimple.api.textMessages.update` | `write` | Replace the description of a text message. The text itself stays. |
| `users.list` | `leadsimple.api.users.list` | `read` | List the users of the account, and search them by name or email. |
| `webhookSubscriptions.create` | `leadsimple.api.webhookSubscriptions.create` | `destructive` | Send one kind of event to an address from now on. Events hold data about leads and tenants. LeadSimple documents no signature, so the receiver cannot check who sent an event. |
| `webhookSubscriptions.delete` | `leadsimple.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook subscription. The tool behind it, such as a Zap, gets no more events. |
| `webhookSubscriptions.get` | `leadsimple.api.webhookSubscriptions.get` | `read` | Read one webhook subscription. Of its address only the host shows. |
| `webhookSubscriptions.list` | `leadsimple.api.webhookSubscriptions.list` | `read` | List the webhook subscriptions. Of each address only the host shows, because the rest can hold a key. |
| `webhookSubscriptions.update` | `leadsimple.api.webhookSubscriptions.update` | `destructive` | Change the event or address of a webhook subscription. Events go to the new address at once. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leadsimple

## License

Apache-2.0
