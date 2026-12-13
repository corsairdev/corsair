# @corsair-dev/nocrm

noCRM plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/nocrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.ping` | `nocrm.api.account.ping` | `read` | Ping the API with one of your API key or the USER token received to make sure that the key to authenticate the requests is correct. Return a status 200 if the API key or the USER token you are using to authenticate your requests is valid. |
| `activities.list` | `nocrm.api.activities.list` | `read` | Return the list of activities, previously created in your account. |
| `calls.listContacts` | `nocrm.api.calls.listContacts` | `read` | Get all phone/mobile contact for leads and prospects In the response: The contacts are returned with a limit of 500 maximum. However it is possible to lower this limit. To get more than 500 contacts, you need to do multiple requests and use the offset parameter to shift the data. Registered noCRM partner integrations only: needs the partnerKey option (sent as X-API-PARTNER-KEY). |
| `categories.create` | `nocrm.api.categories.create` | `write` | Return the created category. |
| `categories.list` | `nocrm.api.categories.list` | `read` | Return the list of categories with their tags if option added, previously created in your account. |
| `clients.create` | `nocrm.api.clients.create` | `write` | Return the client folder created. |
| `clients.delete` | `nocrm.api.clients.delete` | `destructive` | Delete the client folder previously created from its id. |
| `clients.get` | `nocrm.api.clients.get` | `read` | Return the client folder, previously created in your account. |
| `clients.list` | `nocrm.api.clients.list` | `read` | Return the list of client folders, previously created in your account. The client folders are returned ordered by their name by default. |
| `clients.update` | `nocrm.api.clients.update` | `write` | Update the client folder previously created. |
| `emailSignatures.set` | `nocrm.api.emailSignatures.set` | `write` | Create or update a user's email signature. This endpoint is only available for EMAIL type registered integrations. You must pass an HTTP header X-API-PARTNER-KEY with a partner public key. Registered noCRM partner integrations only: needs the partnerKey option (sent as X-API-PARTNER-KEY). |
| `fields.create` | `nocrm.api.fields.create` | `write` | Return the created fields. |
| `fields.list` | `nocrm.api.fields.list` | `read` | Return the list of fields defined for your leads and clients. |
| `leadAttachments.create` | `nocrm.api.leadAttachments.create` | `write` | Create an attachment for the specified lead from the uploaded file. |
| `leadAttachments.delete` | `nocrm.api.leadAttachments.delete` | `destructive` | Delete an attachment for the specified lead from the uploaded file. |
| `leadAttachments.get` | `nocrm.api.leadAttachments.get` | `read` | Retrieve one attachment url for the specified lead. The url returned allows the download of the attachment for a short period of time. It only returns the urls for the attachments of kind attachment. The other attachments coming from accounting for example cannot be downloaded. |
| `leadAttachments.list` | `nocrm.api.leadAttachments.list` | `read` | Retrieve all attachments for the specified lead. It includes all the files that have been attached but also if you have an integration with Freshbooks, QuickBooks or Factomos, the estimate and invoices attached to the lead. To differenciate the different kind of attachments, the attribute kind will specify where the attachment is coming from. The possible values are attachment, business_card, freshbooks_estimate, freshbooks_invoice, quickbooks_estimate, quickbooks_invoice, factomos_estimate, factomos_invoice, dropbox. |
| `leadComments.create` | `nocrm.api.leadComments.create` | `write` | Create a comment on a lead. |
| `leadComments.delete` | `nocrm.api.leadComments.delete` | `destructive` | Delete a comment on a lead. |
| `leadComments.list` | `nocrm.api.leadComments.list` | `read` | Retrieve all comments of a lead. |
| `leadComments.update` | `nocrm.api.leadComments.update` | `write` | Update a comment on a lead |
| `leads.addTag` | `nocrm.api.leads.addTag` | `write` | Add the specified tag to the lead. |
| `leads.addToClient` | `nocrm.api.leads.addToClient` | `write` | Add a lead to an existing client folder. |
| `leads.appendToDescription` | `nocrm.api.leads.appendToDescription` | `write` | Append text to lead's description. |
| `leads.assign` | `nocrm.api.leads.assign` | `destructive` | Assign a lead to a collaborator. The user will be notified by email of the assignment if the preference to receive notifications is checked. noCRM emails the new owner when their assignment notifications are on. |
| `leads.assignRandom` | `nocrm.api.leads.assignRandom` | `destructive` | Assign the lead randomly to any user of the account. An option is possible to assign a lead to any user excluding the administrators noCRM emails the new owner when their assignment notifications are on. |
| `leads.assignRandomInTeam` | `nocrm.api.leads.assignRandomInTeam` | `destructive` | Assign the lead randomly to another user inside the specified team. noCRM emails the new owner when their assignment notifications are on. |
| `leads.assignRoundRobin` | `nocrm.api.leads.assignRoundRobin` | `destructive` | Assign the lead to any user with an equal repartition between the users. noCRM emails the new owner when their assignment notifications are on. |
| `leads.assignWeightedRoundRobin` | `nocrm.api.leads.assignWeightedRoundRobin` | `destructive` | Assigns the lead to a user based on a weighted distribution, where each user's assignment probability is determined by their configured weight. noCRM emails the new owner when their assignment notifications are on. |
| `leads.create` | `nocrm.api.leads.create` | `write` | To create a new lead, you have to pass the required parameters. Depending on the key you used, with only the required parameters the lead will belong to: In case you are using the API key and you want to assign directly the lead to a collaborator, you need to add the email address or the id of the user as parameter. If we cannot retrieve any user registered in the account an error is returned. When using the "direct assignment" The user won't receive a notification when the lead is created. If a notification has to be sent, create the lead unassigned and use the method assign to assign the lead to the user. With this method, the user is notified. The user_id parameter returns an error when using the USER token. |
| `leads.delete` | `nocrm.api.leads.delete` | `destructive` | Delete a lead previously created from its id. |
| `leads.deleteMany` | `nocrm.api.leads.deleteMany` | `destructive` | Delete multiple leads at once from their ids. It returns a list of lead ids that couldn't be deleted: not existing anymore, no rights to delete,... This list will empty of course if all lead ids have been deleted. Answers the ids that could not be deleted (an empty list when all were). |
| `leads.duplicate` | `nocrm.api.leads.duplicate` | `write` | Duplicate the lead. If the step parameter is not used, the duplicated lead will go to the first step of the same pipeline of the lead. |
| `leads.get` | `nocrm.api.leads.get` | `read` | Retrieve a lead previously created from its id. |
| `leads.getBusinessCard` | `nocrm.api.leads.getBusinessCard` | `read` | Retrieve the picture of a business card on a lead previously created by a business card. |
| `leads.list` | `nocrm.api.leads.list` | `read` | Return a list of leads, previously created in your account. The leads are returned with a limit of 100 by default. However it is possible to lower this limit. To get more than 100 leads, you need to do multiple requests and use the offset parameter to shift the data. |
| `leads.listDuplicates` | `nocrm.api.leads.listDuplicates` | `read` | Retrieves all duplicates of a lead. Duplicates are retrieved from lead titles and default fields set as key (see our help center for more information about default fields set as key). |
| `leads.listHistory` | `nocrm.api.leads.listHistory` | `read` | Retrieve the action histories of a lead depending on the filter you entered. The action histories are returned by bulk. The number of items returned can be defined by a parameter but cannot exceed 100 items. |
| `leads.listUnassigned` | `nocrm.api.leads.listUnassigned` | `read` | Return the list of unassigned leads. The leads are returned with a limit of 100 by default. However it is possible to lower this limit. |
| `leads.logActivity` | `nocrm.api.leads.logActivity` | `write` | Add an activity to the lead. |
| `leads.logCall` | `nocrm.api.leads.logCall` | `write` | Create a call on a lead. This endpoint is only available for registered integrations. You must pass an HTTP header X-API-PARTNER-KEY with a partner public key. Registered noCRM partner integrations only: needs the partnerKey option (sent as X-API-PARTNER-KEY). Deprecated by noCRM and due to be removed. |
| `leads.markCancelled` | `nocrm.api.leads.markCancelled` | `write` | Change the lead's status to Cancelled. |
| `leads.markLost` | `nocrm.api.leads.markLost` | `write` | Change the lead's status to Lost. |
| `leads.markTodo` | `nocrm.api.leads.markTodo` | `write` | Change the lead's status to Todo. |
| `leads.markWon` | `nocrm.api.leads.markWon` | `write` | Change the lead's status to Won and set the amount if specified. |
| `leads.moveToStep` | `nocrm.api.leads.moveToStep` | `write` | Move the lead to the specified step. |
| `leads.nextStep` | `nocrm.api.leads.nextStep` | `write` | Move the lead to the next step. If the lead is already to the last step in its pipeline, an error is returned. |
| `leads.sendEmail` | `nocrm.api.leads.sendEmail` | `destructive` | Send a custom email to the lead. Sends a real email to the lead from the given user mailbox. |
| `leads.sendTemplateEmail` | `nocrm.api.leads.sendTemplateEmail` | `destructive` | Send an email from a template. This route is only available for Dreamteam Edition. There are conditions before being able to send the email, if they are not respected the email is not sent: Sends a real email to the lead from the given user mailbox. |
| `leads.setStandby` | `nocrm.api.leads.setStandby` | `write` | Change the lead's status to Standby and schedule the next reminder to be due in a specified number of days in the future. |
| `leads.update` | `nocrm.api.leads.update` | `write` | Update a lead previously created. |
| `leads.updateField` | `nocrm.api.leads.updateField` | `write` | Update a field's lead into description. |
| `mailbox.getSyncHelp` | `nocrm.api.mailbox.getSyncHelp` | `read` | Get mailbox synchronization instructions for sent email replies in noCRM. Optionally check a lead for attached emails. Only the user can connect the mailbox in noCRM. This action cannot read or change sync settings. |
| `pipelines.list` | `nocrm.api.pipelines.list` | `read` | Return the list of pipelines, previously created in your account. |
| `postSalesTasks.createFromTemplate` | `nocrm.api.postSalesTasks.createFromTemplate` | `write` | Create a post-sales process on a lead from a template |
| `postSalesTasks.list` | `nocrm.api.postSalesTasks.list` | `read` | Get list of post-sales tasks |
| `postSalesTasks.updateTask` | `nocrm.api.postSalesTasks.updateTask` | `write` | Update task |
| `predefinedTags.create` | `nocrm.api.predefinedTags.create` | `write` | Return the created predefined tag. |
| `predefinedTags.list` | `nocrm.api.predefinedTags.list` | `read` | Return the list of predefined tags, previously created in your account. |
| `prospectingLists.assign` | `nocrm.api.prospectingLists.assign` | `destructive` | Assign a prospecting list to a collaborator. The user will be notified by email of the assignment if the preference to receive notifications is checked. noCRM emails the new owner when their assignment notifications are on. |
| `prospectingLists.comment` | `nocrm.api.prospectingLists.comment` | `write` | Create a comment on a prospecting list. |
| `prospectingLists.create` | `nocrm.api.prospectingLists.create` | `write` | To create a new prospecting list, you have to pass the required parameters. With the required parameters the prospecting list will be created and will belong to: When using the API key authentication, if no user is set or if it does not correspond to any user in the account, the prospecting list will belong to the first administrator of the account. When using the USER token authentication, the user_id parameter is ignored. By default the privacy of the prospecting list is computed automatically according to the settings of the account. However, it is possible to set the privacy of the prospecting list to be shared with everyone in the account. In this case just pass off for the privacy. The number of rows is limited to 5000. The number of columns on each row is limited to 26. |
| `prospectingLists.get` | `nocrm.api.prospectingLists.get` | `read` | Retrieve a prospecting list previously created with its id. |
| `prospectingLists.list` | `nocrm.api.prospectingLists.list` | `read` | List the prospecting lists that the user can see |
| `prospects.add` | `nocrm.api.prospects.add` | `write` | Add the prospects (new rows) at the end of the specified prospecting list. The number of rows is limited to 100. |
| `prospects.comment` | `nocrm.api.prospects.comment` | `write` | Create a comment on a prospect. |
| `prospects.createLead` | `nocrm.api.prospects.createLead` | `write` | Create a lead from a prospect and associate the new lead created to the prospect in the prospecting list |
| `prospects.delete` | `nocrm.api.prospects.delete` | `destructive` | Delete a prospect in a prospecting list. |
| `prospects.find` | `nocrm.api.prospects.find` | `read` | Find prospects by email or by field. |
| `prospects.findCalled` | `nocrm.api.prospects.findCalled` | `read` | List all prospects called with the specified phone number from the noCRM application. All prospects called outside of noCRM are not retrieved. |
| `prospects.logCall` | `nocrm.api.prospects.logCall` | `write` | Create a call on a prospect. This endpoint is only available for registered integrations. You must pass an HTTP header X-API-PARTNER-KEY with a partner public key. Registered noCRM partner integrations only: needs the partnerKey option (sent as X-API-PARTNER-KEY). Deprecated by noCRM and due to be removed. |
| `prospects.update` | `nocrm.api.prospects.update` | `write` | Update a prospect in a prospecting list. |
| `prospects.updateComment` | `nocrm.api.prospects.updateComment` | `write` | Update a comment on a prospect |
| `prospects.updateFields` | `nocrm.api.prospects.updateFields` | `write` | Update fields on a prospect in a prospecting list. |
| `steps.get` | `nocrm.api.steps.get` | `read` | Retrieve a step previously created with its id. |
| `steps.list` | `nocrm.api.steps.list` | `read` | Return the list of steps, previously created in your account. The steps are returned ordered by their position. |
| `teams.addMember` | `nocrm.api.teams.addMember` | `write` | Add a team member or change the manager role for the specified user. When using the USER TOKEN authentication, only admin users can add a member to a team. |
| `teams.create` | `nocrm.api.teams.create` | `write` | Create a team with the specified name. When using the USER TOKEN authentication, only admin users can create a team. |
| `teams.delete` | `nocrm.api.teams.delete` | `destructive` | Delete the team specified by its id. When using the USER TOKEN authentication, only admin users can delete a team. |
| `teams.get` | `nocrm.api.teams.get` | `read` | Retrieve a specific team from its id. When using the USER TOKEN authentication, only admin users can retrieve a team. |
| `teams.list` | `nocrm.api.teams.list` | `read` | List all the teams created in the account. |
| `teams.removeMember` | `nocrm.api.teams.removeMember` | `write` | Remove a team member. When using the USER TOKEN authentication, only admin users can remove a member from a team. The user stays on the account. |
| `teams.update` | `nocrm.api.teams.update` | `write` | Update the team by updating its name. When using the USER TOKEN authentication, only admin users can update a team. |
| `users.create` | `nocrm.api.users.create` | `destructive` | Create a user with the specified information of lastname, firstname and email. By default, the activation email is not sent to the user. If the user has to receive the email when he/she is created, the option dont_send_email has to be specified to false. When using the USER token, if the user logged is not an administrator of the account, he/she won't be allowed to create a user. Adds a seat to the account (billed on paid plans). dontSendEmail false emails the new user. |
| `users.disable` | `nocrm.api.users.disable` | `destructive` | Disable the specific user from the account. The user won't be able to connect anymore to the account. No data will be lost. Note: Even after disabling the user, a new user with the same email address cannot be created. The support has to be contacted to re-enable the disabled user. When using the USER authentication, only admin users can disable a user. There is no API route to enable the user again. |
| `users.get` | `nocrm.api.users.get` | `read` | Retrieve a specific user from its id. |
| `users.list` | `nocrm.api.users.list` | `read` | Retrieve all the users created in the account. The deleted users are retrieved too. Their state, is_disabled, is set to true in their case. The users could be in different state. |
| `users.sendActivationEmail` | `nocrm.api.users.sendActivationEmail` | `destructive` | Send the activation email of the specific user in order for him/her to access the account. When using the USER authentication, only admin users can send the activation email. Emails the user an activation link. |
| `webhookEvents.get` | `nocrm.api.webhookEvents.get` | `read` | Retrieve a specific event from its id. This request is only available for admin users. |
| `webhookEvents.list` | `nocrm.api.webhookEvents.list` | `read` | Return the list of all events already sent, going back up to 10 days. This request is only available for admin users. |
| `webhooks.activate` | `nocrm.api.webhooks.activate` | `write` | Activate the webhook specified by its id. |
| `webhooks.create` | `nocrm.api.webhooks.create` | `write` | Create a webhook or a notification in the account. |
| `webhooks.disable` | `nocrm.api.webhooks.disable` | `destructive` | Disable the webhook specified by its id. DELETE /api/v2/webhooks/{id}; webhooks.activate turns it back on. |
| `webhooks.list` | `nocrm.api.webhooks.list` | `read` | Retrieve all the webhooks and notifications created in the account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 28 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nocrm

## License

Apache-2.0
