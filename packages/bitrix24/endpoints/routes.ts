export const routes = {
	'users.profile': {
		method: 'profile',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves basic information about the current user. For a webhook call, this is the user who created the webhook. With an OAuth token, this is the user for whom the token was issued. When an application is opened, Bitrix24 passes AUTH_ID and DOMAIN to it in a POST request.',
	},
	'users.checkAccess': {
		method: 'user.access',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Checks if the current user has at least one of the access codes passed in the ACCESS parameter.',
	},
	'users.isAdmin': {
		method: 'user.admin',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Checks whether the current user is a Bitrix24 administrator.',
	},
	'activityBindings.bind': {
		method: 'crm.activity.binding.bind',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Binds an activity to one more CRM item and returns all activity bindings. The activity appears in the item card. If the activity is already bound to the item, the method changes nothing and returns the current bindings.',
	},
	'activityBindings.list': {
		method: 'crm.activity.binding.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the CRM items the activity is bound to. The method returns all bindings at once, except bindings to items you cannot view.',
	},
	'activityBindings.move': {
		method: 'crm.activity.binding.move',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Moves an activity binding from one CRM item to another and returns the activity bindings after the move. This way you can change the item of an activity with a single binding, which cannot be removed with activityBindings.unbind.',
	},
	'activityBindings.unbind': {
		method: 'crm.activity.binding.unbind',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Removes an activity binding to a CRM item and returns the remaining bindings. If the activity is not bound to the item, the method changes nothing and returns the current bindings. The last binding cannot be removed: an activity always has at least one item.',
	},
	'activities.complete': {
		method: 'crm.activity.complete',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Completes an activity by ID, regardless of the CRM items it is bound to. A repeated call for a completed activity changes nothing and also returns true.',
	},
	'activities.delete': {
		method: 'crm.activity.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes an activity by ID, regardless of the CRM items it is bound to. If the Recycle Bin is enabled in the CRM settings, the activity is moved to the Recycle Bin.',
	},
	'emails.get': {
		method: 'crm.activity.email.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves a CRM email by ID: its subject, direction, sender, recipients, text, and the CRM items it is bound to. You do not need to specify the object type the email is bound to. The method works only with emails: activities with providerId equal to CRM_EMAIL.',
	},
	'emails.getThread': {
		method: 'crm.activity.email.getthread',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the CRM email thread that includes the specified email. Each email in the thread contains the same fields and text as in emails.get.',
	},
	'emails.reply': {
		method: 'crm.activity.email.reply',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sends a reply to a CRM email and retains it as a new email in the same thread with the same CRM item bindings. Sends the email to the recipients immediately and returns the new email in the same format as emails.get.',
	},
	'activities.get': {
		method: 'crm.activity.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns an activity by ID, regardless of the CRM items it is bound to.',
	},
	'activities.list': {
		method: 'crm.activity.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns activities of the entire Bitrix24 with filtering, sorting, and pagination. The list includes only the activities the user can see: those whose primary item — the ownerTypeId and ownerId fields — the user can view, or those the user is responsible for.',
	},
	'activities.reopen': {
		method: 'crm.activity.uncomplete',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Reopens a completed activity by ID, regardless of the CRM items it is bound to. A repeated call for an open activity changes nothing and also returns true.',
	},
	'activityCalls.get': {
		method: 'crm.[type].activity.call.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a telephony call bound to a CRM item: direction, duration, outcome, call recording, comment, client rating, line, and number. The method does not return activities of other kinds, such as meetings and tasks.',
	},
	'activityCalls.list': {
		method: 'crm.[type].activity.call.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns telephony calls bound to a single CRM item, with direction, duration, outcome, recording, and number. The list includes only calls: the method skips activities of other kinds, and they do not take up space on the page.',
	},
	'activityCounters.list': {
		method: 'crm.[type].activitycounter.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the activity counters of the current user — the same ones the panel above the item list shows: how many inbound, planned, and other activities the user has. Counters let your app show how many activities are waiting for the user without going through the activities themselves.',
	},
	'emails.list': {
		method: 'crm.[type].activity.email.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves emails bound to a single CRM item: their subject, direction, sender, recipients, and, on request, email text. The <type> segment in the method name specifies the object type; the ownerId filter condition specifies the item.',
	},
	'emails.send': {
		method: 'crm.[type].activity.email.send',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sends an email from a CRM item and retains it as an activity of that item.',
	},
	'itemActivities.list': {
		method: 'crm.[type].activity.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns activities bound to a single CRM item. The list includes activities with any binding to the item, and each activity is returned with all its bindings. Document and call list activities are not included in the list.',
	},
	'openChannelChats.get': {
		method: 'crm.[type].activity.openline.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns an Open Channel chat bound to a CRM item: direction, Open Channel, channel, session, chat, and client rating. The method does not return activities of other kinds, such as calls and meetings.',
	},
	'openChannelChats.list': {
		method: 'crm.[type].activity.openline.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns Open Channel chats bound to a single CRM item, with the Open Channel, channel, session, chat, and client rating. The list includes only Open Channel chats: the method skips activities of other kinds, and they do not take up space on the page.',
	},
	'smsMessages.create': {
		method: 'crm.[type].activity.sms.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Saves as an activity of a CRM item an SMS that has already been sent by other means, for example, through an external messaging service. The method itself does not send the message.',
	},
	'smsFields.list': {
		method: 'crm.[type].activity.sms.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the list of SMS fields of a CRM item with their flags: which fields are required when sending and saving, which can be passed, and which can be used for filtering and sorting.',
	},
	'smsMessages.get': {
		method: 'crm.[type].activity.sms.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns an SMS bound to a CRM item: the text, recipient number, channel, sender, and delivery status.',
	},
	'smsMessages.list': {
		method: 'crm.[type].activity.sms.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns SMS messages bound to a single CRM item, with the text, recipient number, channel, and delivery status.',
	},
	'smsMessages.getSendConfig': {
		method: 'crm.[type].activity.sms.sendconfig',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the SMS channels with their sender numbers, the recipients with phone numbers, and the channel used by default.',
	},
	'smsMessages.send': {
		method: 'crm.[type].activity.sms.send',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sends an SMS to a client from a CRM item and saves it as an activity of that item. Sends the message through the selected channel immediately and returns it in the same format as smsMessages.get.',
	},
	'todos.create': {
		method: 'crm.[type].activity.todo.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a universal To-do activity in a CRM item and returns the created activity with all fields. A To-do activity is the same activity a user creates in the item card timeline: subject, description, deadline, reminders, color, clients, address, link, and calendar event. It invites nobody to its calendar event. Use events.createWithAttendees for that.',
	},
	'todos.get': {
		method: 'crm.[type].activity.todo.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a universal To-do activity by ID: the activity fields, color, reminders, clients, address, link, and calendar event. The method finds only a To-do activity bound to an item of this object type.',
	},
	'todos.list': {
		method: 'crm.[type].activity.todo.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns To-do activities of a single CRM item. The list includes only To-do activities: the method skips activities of other kinds, and they do not take up space on the page. All activities of the item are returned by itemActivities.list.',
	},
	'todos.update': {
		method: 'crm.[type].activity.todo.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates an uncompleted To-do activity and returns it. It invites nobody to its calendar event. Use events.createWithAttendees for that.',
	},
	'addresses.list': {
		method: 'crm.address.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the addresses of all contacts, companies, and leads in Bitrix24. The method is intended for exporting addresses: it does not check permissions for each owner, so only a Bitrix24 administrator can call it. CRM administrator permission is not enough for this method.',
	},
	'addresses.create': {
		method: 'crm.[type].address.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			"Adds an address to a contact or company and returns the address ID. The address is stored in an owner's requisite: if there are no requisites, CRM creates a requisite to store the address.",
	},
	'addresses.delete': {
		method: 'crm.[type].address.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a contact, company, or lead address. For a contact or company, the method deletes the address by its ID, and for a lead, it deletes the lead address by the lead ID. The requisite in which a contact or company address was stored remains after the address is deleted.',
	},
	'addresses.get': {
		method: 'crm.[type].address.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a contact, company, or lead address. For a contact or company, the method retrieves the address by its ID, and for a lead, by the lead ID.',
	},
	'addresses.update': {
		method: 'crm.[type].address.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the fields of a contact or company address. The method changes only the passed fields, and the others are retained.',
	},
	'leadAddresses.set': {
		method: 'crm.lead.address.set',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Sets a lead address. A lead has one address without a type or a separate ID, so the method both creates and updates it. The method changes only the passed fields, and the others are retained. A lead address is returned by addresses.get and deleted by addresses.delete.',
	},
	'exceptions.create': {
		method: 'crm.blacklist.add',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Adds a phone number or email address to the CRM exceptions list. CRM then ignores contact from it.',
	},
	'exceptions.delete': {
		method: 'crm.blacklist.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a phone number or email address from the CRM exceptions list.',
	},
	'exceptions.excludeEntity': {
		method: 'crm.blacklist.excludeEntity',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Adds the phone numbers and email addresses of a lead, deal, contact, company, or estimate to the CRM exceptions list. CRM then ignores contact from them.',
	},
	'exceptionFields.list': {
		method: 'crm.blacklist.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns descriptions of the CRM exceptions list entry fields: the type, whether the field is required, and whether it can be used for filtering and sorting.',
	},
	'exceptions.list': {
		method: 'crm.blacklist.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns phone numbers and email addresses from the CRM exceptions list. You can select entries by type, by part of the phone number, address, or comment, and by the date they were added.',
	},
	'pipelines.create': {
		method: 'crm.[type].category.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Creates a pipeline for a CRM object type and returns its ID.',
	},
	'pipelines.delete': {
		method: 'crm.[type].category.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a pipeline together with its stages. Only an empty pipeline can be deleted. First move the items to another pipeline with items.update or delete them with items.delete.',
	},
	'pipelines.get': {
		method: 'crm.[type].category.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the fields of a single pipeline by its ID.',
	},
	'pipelines.list': {
		method: 'crm.[type].category.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the pipelines of a CRM object type. The list includes only the pipelines whose items the user can read. The method skips other pipelines without an error.',
	},
	'stages.create': {
		method: 'crm.[type].category.stage.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a stage to a pipeline and returns its fields together with the ID.',
	},
	'stages.delete': {
		method: 'crm.[type].category.stage.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a stage from a pipeline. Only a stage that has no items can be deleted. If the stage has items, move them to another stage: specify it in the stageId field with items.update. Or delete the items with items.delete.',
	},
	'stages.get': {
		method: 'crm.[type].category.stage.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the fields of a single pipeline stage by its ID.',
	},
	'stages.list': {
		method: 'crm.[type].category.stage.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the stages of a single pipeline in their order.',
	},
	'stages.replace': {
		method: 'crm.[type].category.stage.replace',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Replaces the whole set of in-progress stages of a pipeline. Stages left out are removed.',
	},
	'stages.update': {
		method: 'crm.[type].category.stage.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the name, color, description, group, or position of a stage in a pipeline.',
	},
	'pipelines.update': {
		method: 'crm.[type].category.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the name, order, and default flag of an existing pipeline.',
	},
	'estimateStages.create': {
		method: 'crm.quote.stage.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a stage for estimates. Estimates share one set of stages, so no categoryId is needed.',
	},
	'estimateStages.delete': {
		method: 'crm.quote.stage.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes an estimate stage. Only a stage without estimates can be deleted.',
	},
	'estimateStages.get': {
		method: 'crm.quote.stage.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns one estimate stage by ID.',
	},
	'estimateStages.list': {
		method: 'crm.quote.stage.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the estimate stages in order. Estimates share one set of stages.',
	},
	'estimateStages.replace': {
		method: 'crm.quote.stage.replace',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Replaces the whole set of in-progress estimate stages. Stages left out are removed.',
	},
	'estimateStages.update': {
		method: 'crm.quote.stage.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates an estimate stage and returns its fields.',
	},
	'emailTemplateFields.list': {
		method: 'crm.emailtemplate.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the list of available CRM email template fields.',
	},
	'emailTemplates.get': {
		method: 'crm.emailtemplate.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a CRM email template by its id.',
	},
	'emailTemplates.list': {
		method: 'crm.emailtemplate.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the CRM email templates that the user can use in emails sent from items of the specified type.',
	},
	'customFields.create': {
		method: 'crm.[type].field.custom.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a custom field for a CRM object type, for example, "Contract number", and returns its description.',
	},
	'customFields.delete': {
		method: 'crm.[type].field.custom.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes a custom field of a CRM object type.',
	},
	'customFieldOptions.create': {
		method: 'crm.[type].field.custom.enum.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds an option to a custom list field and returns the option description. A list field stores a set of options from which the user selects a value, for example, the priorities "High", "Medium", and "Low".',
	},
	'customFieldOptions.delete': {
		method: 'crm.[type].field.custom.enum.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes an option from a custom list field. In items where this option was selected, the field keeps the ID of the deleted option.',
	},
	'customFieldOptions.get': {
		method: 'crm.[type].field.custom.enum.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns an option of a custom list field by ID.',
	},
	'customFieldOptions.list': {
		method: 'crm.[type].field.custom.enum.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the options of a single custom list field. A list field stores a set of options from which the user selects a value, for example, the priorities "High", "Medium", and "Low".',
	},
	'customFieldOptions.update': {
		method: 'crm.[type].field.custom.enum.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates an option of a custom list field and returns the option description.',
	},
	'customFields.get': {
		method: 'crm.[type].field.custom.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the description of a custom field: its type, settings, and labels.',
	},
	'customFields.list': {
		method: 'crm.[type].field.custom.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the custom fields of an object type with their settings.',
	},
	'customFields.update': {
		method: 'crm.[type].field.custom.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the settings of a custom field and returns its description.',
	},
	'fields.list': {
		method: 'crm.[type].field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of available fields of a CRM object type with their attributes: whether a field can be edited, used for filtering, and used for sorting.',
	},
	'requiredFields.clear': {
		method: 'crm.[type].field.required.clear',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Removes the field requirement in a pipeline: after the call, the requirement mode is none.',
	},
	'requiredFields.get': {
		method: 'crm.[type].field.required.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the field requirement configuration: the mode and the stages at which the field is required.',
	},
	'requiredFields.set': {
		method: 'crm.[type].field.required.set',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Makes a field required in the entire pipeline or at selected stages and returns the new configuration. For example, if the "Contract number" field is required at the "Approval" stage, an item cannot be moved to this stage in the card while the field is empty.',
	},
	'history.list': {
		method: 'crm.[type].history.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns records about changes to the fields of CRM items — the same records as on the "History" tab of the item card.',
	},
	'stageHistory.list': {
		method: 'crm.[type].stagehistory.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns transitions of CRM items through stages and pipelines: each record contains the new stage and the stage from which the item moved.',
	},
	'contacts.setPrimaryCompany': {
		method: 'crm.contact.setprimarycompany',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Makes one of the companies already linked to a contact the primary company.',
	},
	'deals.convert': {
		method: 'crm.deal.convert',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Creates an invoice or estimate based on a deal and returns the ID and link of the created document.',
	},
	'items.addFieldValue': {
		method: 'crm.[type].addfieldvalue',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a single value to a multiple field of a CRM item and keeps the values already in the field. The items.update writes a multiple field as a whole: to add a value, you need to pass the entire new list.',
	},
	'items.create': {
		method: 'crm.[type].add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a CRM item and returns its ID. CRM automation rules can run and may contact the client. Use items.share for who can see it.',
	},
	'items.count': {
		method: 'crm.[type].aggregate',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the number of CRM items that match a filter. For leads, deals, estimates, invoices, and SPAs, the method also calculates the total amount of items in the accounting currency, and for deals, the average amount as well.',
	},
	'items.copy': {
		method: 'crm.[type].copy',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a copy of a CRM item and returns the ID of the copy. CRM automation rules can run. Use items.share for who can see it.',
	},
	'items.deleteFieldValue': {
		method: 'crm.[type].deletefieldvalue',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Removes a single value from a multiple field of a CRM item. The other values of the field are kept.',
	},
	'items.delete': {
		method: 'crm.[type].delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes a CRM item by ID.',
	},
	'duplicates.merge': {
		method: 'crm.[type].duplicate.merge',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Merges several CRM items of the same type into one. You choose the primary item yourself: it remains in CRM and receives the data of the other items, and the method deletes the other items.',
	},
	'items.get': {
		method: 'crm.[type].get',
		v3: true,
		defaults: true,
		riskLevel: 'read',
		description: 'Returns the fields of a CRM item by ID.',
	},
	'items.list': {
		method: 'crm.[type].list',
		v3: true,
		defaults: true,
		riskLevel: 'read',
		description:
			'Returns a list of CRM items with filtering, sorting, and pagination. The list includes only the items the user can view. The method skips items the user has no access to without returning an error.',
	},
	'permissionFields.list': {
		method: 'crm.[type].permissions.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			"Returns a list of the response fields of permissions.get, which returns the current user's permissions for a CRM item.",
	},
	'permissions.get': {
		method: 'crm.[type].permissions.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			"Returns the current user's permissions for a CRM item: whether the user can update and delete the item and which stages they can move it to.",
	},
	'items.setPrimaryContact': {
		method: 'crm.[type].setprimarycontact',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Makes one of the contacts already linked to a CRM item the primary contact. The primary contact is the one whose ID the item returns in the contactId field. All linked contacts are listed in the contactsId field.',
	},
	'items.update': {
		method: 'crm.[type].update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the fields of an existing CRM item. Only the fields you send change. Moving to another stage can run automation rules that contact the client. Read the record again to confirm. Use items.share for who can see it.',
	},
	'leads.convert': {
		method: 'crm.lead.convert',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Converts a lead: creates a deal, contact, or company from it, or binds an existing contact and company. The method works the same way as conversion in the lead card and returns the created and bound items. stageId is CONVERTED, stageSemanticId is S.',
	},
	'myCompanies.getBasics': {
		method: 'crm.mycompany.basic.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the basic data of my company by ID: the name, phone numbers, email addresses, requisites, and bank details.',
	},
	'myCompanies.listBasics': {
		method: 'crm.mycompany.basic.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of my companies with their basic data: the name, phone numbers, email addresses, requisites, and bank details.',
	},
	'myCompanies.getDefault': {
		method: 'crm.mycompany.getdefault',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the ID of the default my company. CRM uses it as the seller in invoices and documents when no company is selected. If no default my company is set, or the assigned company is no longer in the "My companies" list, the method returns the first my company in ascending order of id.',
	},
	'myCompanies.setDefault': {
		method: 'crm.mycompany.setdefault',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Makes the my company with the specified id the default one. CRM uses the default company as the seller in invoices and documents when no company is selected. A repeated call with a my company that is already the default one succeeds and changes nothing.',
	},
	'estimates.convert': {
		method: 'crm.quote.convert',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Creates a deal based on an estimate and returns the deal ID.',
	},
	'leads.disable': {
		method: 'crm.lead.disable',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Switches CRM to the simple mode without leads and returns the new mode.',
	},
	'leads.enable': {
		method: 'crm.lead.enable',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Switches CRM to the classic mode with leads and returns the new mode.',
	},
	'leads.isEnabled': {
		method: 'crm.lead.isenabled',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Reports which mode CRM works in: the classic mode with leads or the simple mode without leads.',
	},
	'products.create': {
		method: 'crm.[type].productrow.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds one product item to a CRM item and returns its ID. The item amount is recalculated from the product items unless it was set manually.',
	},
	'products.delete': {
		method: 'crm.[type].productrow.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a product item from a CRM item. The item amount is recalculated from the remaining product items unless it was set manually.',
	},
	'products.getAvailableForPayment': {
		method: 'crm.[type].productrow.getavailableforpayment',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the product items of a CRM item that are not yet included in payments. In the quantity field, the method returns the quantity remaining to be paid rather than the product item quantity.',
	},
	'products.get': {
		method: 'crm.[type].productrow.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a product item by ID.',
	},
	'products.list': {
		method: 'crm.[type].productrow.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the product items of one CRM item.',
	},
	'products.replace': {
		method: 'crm.[type].productrow.replace',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Replaces the entire set of product items of a CRM item with the passed set and returns the product items the item ends up with. Product items that are not in the set are deleted. An empty set deletes all product items of the item.',
	},
	'products.update': {
		method: 'crm.[type].productrow.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the fields of a product item and returns the product item after the write. The method changes only the passed fields, and the product item ID stays the same.',
	},
	'recurringItems.create': {
		method: 'crm.[type].recurring.add',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Creates a recurring item template and returns its ID. Bitrix24 automatically creates deals, invoices, or SPA items on the template schedule. A template is created active: the schedule starts working immediately. Bitrix24 then creates new deals or invoices on the schedule and can email them to clients.',
	},
	'recurringItems.delete': {
		method: 'crm.[type].recurring.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a recurring item template. Items already created from the template remain. To only stop the schedule and retain the template, pass isActive: false to recurringItems.update.',
	},
	'recurringItems.expose': {
		method: 'crm.[type].recurring.expose',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			"Immediately creates one item from a recurring item template, without waiting for the schedule, and returns the ID of the new item. The method also works for a paused template. Each call creates a new item and increments the template's createdCount counter.",
	},
	'recurringItems.get': {
		method: 'crm.[type].recurring.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a recurring item template by ID: the item fields, the schedule, the settings for new items, and the schedule status.',
	},
	'recurringItems.list': {
		method: 'crm.[type].recurring.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns recurring item templates of a single object type with filtering, sorting, and pagination. Only templates are included in the list. Items created from templates are returned by items.list.',
	},
	'recurringItems.update': {
		method: 'crm.[type].recurring.update',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Updates a recurring item template: the item fields, the schedule, and the settings for new items. With isActive, the method pauses and resumes the schedule. Bitrix24 then creates new deals or invoices on the schedule and can email them to clients.',
	},
	'recycleBinFields.list': {
		method: 'crm.recyclebin.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of available CRM Recycle Bin record fields.',
	},
	'recycleBin.list': {
		method: 'crm.recyclebin.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns CRM Recycle Bin records about deleted deals, leads, contacts, companies, and SPA items.',
	},
	'recycleBin.restore': {
		method: 'crm.recyclebin.restore',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Restores a deleted CRM item from the Recycle Bin by the Recycle Bin record ID.',
	},
	'repeatSaleSegmentFields.list': {
		method: 'crm.repeatsale.segment.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the list of available repeat sales segment fields.',
	},
	'repeatSaleSegments.list': {
		method: 'crm.repeatsale.segment.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the segments of CRM repeat sales scripts.',
	},
	'bankDetails.list': {
		method: 'crm.[type].bankrequisite.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the bank details of all requisites of one contact or one company. Each bank detail contains requisiteId, the requisite it belongs to.',
	},
	'clientDetails.get': {
		method: 'crm.[type].clientrequisite.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the client requisite and bank details selected in a CRM item: a deal, estimate, invoice, CRM document, or SPA item. These requisites are inserted into the item documents.',
	},
	'clientDetails.set': {
		method: 'crm.[type].clientrequisite.set',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Selects the client requisite and bank details in a CRM item and returns the selected pair. The client is the company or contacts linked to the item.',
	},
	'myCompanyDetails.get': {
		method: 'crm.[type].mycompanyrequisite.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the requisite and bank details of my company, the seller, selected in a deal or invoice. These requisites are inserted into the item documents.',
	},
	'myCompanyDetails.set': {
		method: 'crm.[type].mycompanyrequisite.set',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Selects my company requisite and bank details in a deal or invoice and returns the selected pair. Only a requisite of the my company specified in the myCompanyId field of the item can be selected.',
	},
	'requisites.create': {
		method: 'crm.[type].requisite.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Adds a requisite to a contact or company and returns its ID.',
	},
	'requisiteAddresses.create': {
		method: 'crm.[type].requisite.address.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds an address to a requisite of a contact or company and returns the pair of requisiteId and typeId that identifies the address in other methods.',
	},
	'requisiteAddresses.delete': {
		method: 'crm.[type].requisite.address.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes the requisite address of the specified type. The requisite and its other addresses remain.',
	},
	'requisiteAddresses.get': {
		method: 'crm.[type].requisite.address.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves the requisite address of the specified type.',
	},
	'requisiteAddresses.list': {
		method: 'crm.[type].requisite.address.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the addresses of one requisite of a contact or company.',
	},
	'requisiteAddresses.update': {
		method: 'crm.[type].requisite.address.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the fields of a requisite address. The method changes only the fields you pass.',
	},
	'requisiteBankDetails.create': {
		method: 'crm.[type].requisite.bankrequisite.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a bank detail — a bank account, a bank code, a bank — to a requisite of a contact or company. The method returns the created bank detail.',
	},
	'requisiteBankDetails.delete': {
		method: 'crm.[type].requisite.bankrequisite.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes a bank detail. The requisite it belonged to remains.',
	},
	'requisiteBankDetails.get': {
		method: 'crm.[type].requisite.bankrequisite.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves a bank detail by ID.',
	},
	'requisiteBankDetails.list': {
		method: 'crm.[type].requisite.bankrequisite.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the bank details of one requisite of a contact or company. The bank details of all requisites of a contact or company are returned by bankDetails.list.',
	},
	'requisiteBankDetails.update': {
		method: 'crm.[type].requisite.bankrequisite.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the fields of a bank detail and returns it after saving. The method changes only the fields you pass.',
	},
	'requisites.delete': {
		method: 'crm.[type].requisite.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a requisite of a contact or company together with its addresses and bank details. If the requisite was selected in a deal, invoice, or another item, the selection is cleared: clientDetails.get returns requisiteId: null.',
	},
	'requisites.get': {
		method: 'crm.[type].requisite.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a requisite of a contact or company by ID, optionally with its addresses and bank details.',
	},
	'requisites.list': {
		method: 'crm.[type].requisite.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the requisites of one contact or one company.',
	},
	'requisiteTemplates.get': {
		method: 'crm.[type].requisite.preset.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a requisite template by ID together with its fields. The fields show what can be filled in for a requisite with this template. The owner type in the method name affects only the isDefault flag.',
	},
	'requisiteTemplates.list': {
		method: 'crm.[type].requisite.preset.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns all active requisite templates together with their fields. The template ID is passed in presetId when creating a requisite. The owner type in the method name affects only the isDefault flag.',
	},
	'requisites.update': {
		method: 'crm.[type].requisite.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Updates the fields of a contact or company requisite. The method changes only the passed fields.',
	},
	'settingFields.list': {
		method: 'crm.settings.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the list of available CRM setting fields.',
	},
	'settings.get': {
		method: 'crm.settings.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a CRM setting by its id identifier: the current value and the schema of allowed values.',
	},
	'settings.list': {
		method: 'crm.settings.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the CRM settings available to the user, with their current values and a schema of allowed values.',
	},
	'settings.set': {
		method: 'crm.settings.set',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Updates the value of a single CRM setting and returns the setting with the new value.',
	},
	'smartProcesses.create': {
		method: 'crm.smartprocess.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates an SPA type and returns its entityTypeId. Its pipelines are not opened to everyone. smartProcesses.update can change that for new ones.',
	},
	'smartProcesses.delete': {
		method: 'crm.smartprocess.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes an SPA type by its entityTypeId.',
	},
	'smartProcessFields.list': {
		method: 'crm.smartprocess.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns descriptions of SPA type fields: the data type and flags showing whether a field can be passed when writing, filtered by, and sorted by.',
	},
	'smartProcesses.get': {
		method: 'crm.smartprocess.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the settings of an SPA type by its entityTypeId.',
	},
	'smartProcesses.list': {
		method: 'crm.smartprocess.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns SPA types with filtering, sorting, and pagination.',
	},
	'smartProcesses.update': {
		method: 'crm.smartprocess.update',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Updates the settings of an SPA type by its entityTypeId. Fields you turn off disappear from every item of this type.',
	},
	'timelineComments.create': {
		method: 'crm.[type].timeline.comment.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a comment to the timeline of a CRM item. Only colleagues see it.',
	},
	'timelineComments.get': {
		method: 'crm.[type].timeline.comment.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns one timeline comment.',
	},
	'timelineComments.list': {
		method: 'crm.[type].timeline.comment.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the timeline comments of a CRM item.',
	},
	'checklistItems.create': {
		method: 'task.checklistitem.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a new checklist item to a task. You can check permissions for adding an item using checklistItems.isActionAllowed. People in MEMBERS are added to the task as participants or observers.',
	},
	'checklistItems.complete': {
		method: 'task.checklistitem.complete',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Marks a checklist item as completed. The system sets the IS_COMPLETE field to Y and fills in the TOGGLED_BY and TOGGLED_DATE fields — who changed the item status and when. A repeated call for an already completed item does not change the data.',
	},
	'checklistItems.deleteAll': {
		method: 'task.checklistitem.deleteall',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes all checklists of a task together with all their items, item participants, and files.',
	},
	'checklistItems.delete': {
		method: 'task.checklistitem.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Removes a checklist item together with all its subitems. If you delete the root item with PARENT_ID = 0, the entire checklist is deleted.',
	},
	'checklistItems.list': {
		method: 'task.checklistitem.getlist',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves a list of checklist items in a task. Items of all checklists and nesting levels are returned as a single flat list without pagination: the start parameter is ignored, and the response has no next or total fields.',
	},
	'checklistItems.get': {
		method: 'task.checklistitem.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the description of a checklist item by its identifier.',
	},
	'checklistItems.isActionAllowed': {
		method: 'task.checklistitem.isactionallowed',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Checks whether an action is permitted for a checklist item in a task. Permissions are checked for the user on whose behalf the request is made: the webhook owner or the user for whom the application token was issued.',
	},
	'checklistItems.moveAfter': {
		method: 'task.checklistitem.moveafteritem',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Moves the checklist item ITEMID to a position after the item AFTERITEMID. Both items must belong to the same task TASKID. The items can be in different sublists, but after the move, ITEMID will receive the same PARENT_ID as AFTERITEMID.',
	},
	'checklistItems.renew': {
		method: 'task.checklistitem.renew',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Marks a completed checklist item as incomplete. The system sets the IS_COMPLETE field to N and fills in the TOGGLED_BY and TOGGLED_DATE fields — who changed the item status and when. A repeated call for an already incomplete item does not change the data.',
	},
	'checklistItems.update': {
		method: 'task.checklistitem.update',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Modifies an existing checklist item. You can check the permissions to modify the item using checklistItems.isActionAllowed. People in MEMBERS are added to the task as participants or observers.',
	},
	'timeEntries.create': {
		method: 'task.elapseditem.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds elapsed time to a task. The identifier of the added record is returned.',
	},
	'timeEntries.delete': {
		method: 'task.elapseditem.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes a time entry.',
	},
	'timeEntries.list': {
		method: 'task.elapseditem.getlist',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of time tracking records for a task.',
	},
	'timeEntries.get': {
		method: 'task.elapseditem.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a time entry by its ID.',
	},
	'timeEntries.isActionAllowed': {
		method: 'task.elapseditem.isactionallowed',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Checks whether an action is permitted for a record: creation, update, and deletion.',
	},
	'timeEntries.update': {
		method: 'task.elapseditem.update',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates the parameters of the specified time entry.',
	},
	'taskFlows.activate': {
		method: 'tasks.flow.Flow.activate',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Switches a flow to the opposite state: an enabled flow is disabled, and a disabled flow is enabled. You cannot set a specific state. A disabled flow does not assign assignees to new tasks.',
	},
	'taskFlows.create': {
		method: 'tasks.flow.Flow.create',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a flow. A flow belongs to a group, and a new group is created when groupId is left out. taskCreators says who may add tasks, up to everyone in the company, and the notify settings send messages to the performer or the flow administrator.',
	},
	'taskFlows.delete': {
		method: 'tasks.flow.Flow.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			"Deletes a flow by its identifier. Deletion is irreversible: the flow is not moved to the Recycle Bin. The flow's tasks remain in the flow group with the same assignees, but their flowId field becomes empty. The method does not delete the flow group.",
	},
	'taskFlows.get': {
		method: 'tasks.flow.Flow.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns flow data by its identifier.',
	},
	'taskFlows.nameExists': {
		method: 'tasks.flow.Flow.isExists',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Checks whether Bitrix24 already has a flow with this name. A flow name must be unique, so check it before creating or renaming a flow. The method is case-insensitive: it treats Sales flow and sales flow as the same name.',
	},
	'taskFlows.pin': {
		method: 'tasks.flow.Flow.pin',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Pins a flow in the list of flows or unpins a flow that is already pinned. Only the user who called the method sees the pin: the list does not change for others.',
	},
	'taskFlows.update': {
		method: 'tasks.flow.Flow.update',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Modifies the flow.',
	},
	'taskFlowMembers.list': {
		method: 'tasks.flow.Team.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the employees of the flow team.',
	},
	'dailyPlan.list': {
		method: 'task.planner.getlist',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves task identifiers from the "Daily Plan" of the user on whose behalf the request is executed. To retrieve task data, use tasks.get.',
	},
	'taskResults.addFromComment': {
		method: 'tasks.task.result.addFromComment',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			"Pins a comment as the result of task execution. A user can pin only their own comment as a result. An administrator can pin any user's comment and becomes the author of the result.",
	},
	'taskResults.create': {
		method: 'tasks.task.result.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a result to a task. If the result author is not a task participant, for example, an administrator, Bitrix24 adds them to the observers.',
	},
	'taskResults.addFromChatMessage': {
		method: 'tasks.task.result.addfromchatmessage',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a result from a message in the task chat. If the result author is not a task participant, for example, an administrator, Bitrix24 adds them to the observers. Calling the method again with the same messageId creates another result.',
	},
	'taskResults.deleteFromComment': {
		method: 'tasks.task.result.deleteFromComment',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Unpins a comment as the result of a task. A user can only unpin their own comment. This removes data.',
	},
	'taskResults.delete': {
		method: 'tasks.task.result.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes the task result.',
	},
	'taskResults.list': {
		method: 'tasks.task.result.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of task results.',
	},
	'taskResults.update': {
		method: 'tasks.task.result.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates the text of the task result.',
	},
	'taskStages.create': {
		method: 'task.stages.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Adds a Kanban or "My Planner" stage.',
	},
	'taskStages.canMoveTask': {
		method: 'task.stages.canmovetask',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Checks whether the current user can move tasks in the specified object.',
	},
	'taskStages.delete': {
		method: 'task.stages.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a Kanban or "My Planner" stage. Only an empty stage without a system type can be deleted. First move the tasks out of the stage with taskStages.moveTask.',
	},
	'taskStages.list': {
		method: 'task.stages.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves Kanban stages or "My Planner" stages. If there are no stages yet, the method first creates the default stages.',
	},
	'taskStages.moveTask': {
		method: 'task.stages.movetask',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Moves a task to another stage and can place it before or after another task. The method determines the Kanban by the stageId stage: if the stage belongs to a group, the task is moved in the group\'s Kanban; if it belongs to "My Planner", the task is moved in "My Planner".',
	},
	'taskStages.update': {
		method: 'task.stages.update',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Changes the name, color, or position of a Kanban or "My Planner" stage. To move a stage, pass in AFTER_ID the ID of the stage after which it should be placed.',
	},
	'tasks.complete': {
		method: 'tasks.task.complete',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Completes a task: it moves the task to the Completed or Awaiting Control status.',
	},
	'tasks.defer': {
		method: 'tasks.task.defer',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Changes the task status to Deferred.',
	},
	'tasks.pause': {
		method: 'tasks.task.pause',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Stops the execution of the task and changes its status to Waiting for Execution.',
	},
	'tasks.renew': {
		method: 'tasks.task.renew',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Returns a completed or deferred task to the Waiting for Execution status.',
	},
	'tasks.start': {
		method: 'tasks.task.start',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Moves the task to the In Progress status.',
	},
	'taskDependencies.create': {
		method: 'task.dependence.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a dependency between two tasks in the Gantt chart: the taskIdTo task becomes dependent on the taskIdFrom task.',
	},
	'taskDependencies.delete': {
		method: 'task.dependence.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a dependency between two tasks in the Gantt chart. The tasks themselves are not changed.',
	},
	'tasks.getPermissions': {
		method: 'tasks.task.access.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns which actions on a task are available to the user, such as viewing, editing, completing, or delegating. The method checks the permissions of the user on whose behalf it is called: the webhook owner or the application user.',
	},
	'tasks.create': {
		method: 'tasks.task.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Adds a new task. The people named in the task are notified.',
	},
	'tasks.approve': {
		method: 'tasks.task.approve',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Accepts the finished work on a task under control and changes the status to Completed.',
	},
	'taskMessageFields.list': {
		method: 'tasks.task.chat.message.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of available fields for a task chat message.',
	},
	'taskMessages.send': {
		method: 'tasks.task.chat.message.send',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Sends a new message to the task chat.',
	},
	'tasks.getCounts': {
		method: 'tasks.task.counters.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves task counter values for the specified user.',
	},
	'tasks.delegate': {
		method: 'tasks.task.delegate',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Changes the responsible person and delegates the task to another user. You can check the right to delegate a task using the check access to task method. The new assignee is notified.',
	},
	'tasks.delete': {
		method: 'tasks.task.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes a task by its identifier.',
	},
	'tasks.disapprove': {
		method: 'tasks.task.disapprove',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Returns a task under control to the assignee for revision.',
	},
	'taskFields.get': {
		method: 'tasks.task.field.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the description of a task field by name.',
	},
	'taskFields.list': {
		method: 'tasks.task.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of available task fields.',
	},
	'tasks.attachFiles': {
		method: 'tasks.task.file.attach',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds files from Drive to a task. The user must have read access to the file or higher.',
	},
	'taskGanttLinks.list': {
		method: 'tasks.task.gantt.link.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of outgoing Gantt links for a task. Start-Start, Start-Finish, Finish-Start, or Finish-Finish. The method does not create or delete links. To create links, use taskDependencies.create.',
	},
	'tasks.getPermissionsForUsers': {
		method: 'tasks.task.getaccess',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the task actions available to each of the specified users.',
	},
	'tasks.get': {
		method: 'tasks.task.get',
		v3: true,
		defaults: true,
		riskLevel: 'read',
		description:
			"Returns information about a task by its identifier. Access to the data depends on permissions: - Administrators can see all tasks, - Managers can see their employees' tasks, - Others can only see tasks available to them.",
	},
	'taskHistory.list': {
		method: 'tasks.task.history.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the history of changes for a task: who changed which field and when, with the values before and after the change.',
	},
	'tasks.list': {
		method: 'tasks.task.list',
		v3: true,
		defaults: true,
		riskLevel: 'read',
		description:
			'Returns a list of tasks based on the specified conditions. Access to the data depends on permissions: - An administrator sees all tasks - A manager sees the tasks of their employees - Others see only the tasks available to them.',
	},
	'tasks.update': {
		method: 'tasks.task.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates a task. The people named in the task are notified.',
	},
	'taskTemplateChecklists.complete': {
		method: 'tasks.template.checklist.complete',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Marks all items of a task template checklist as completed.',
	},
	'taskTemplateChecklists.get': {
		method: 'tasks.template.checklist.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns all items of a task template checklist as a single list.',
	},
	'taskTemplateChecklistItems.create': {
		method: 'tasks.template.checklist.item.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Adds a single item to a task template checklist.',
	},
	'taskTemplateChecklistFiles.attach': {
		method: 'tasks.template.checklist.item.attachment.attach',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Attaches files that are already on Drive to a task template checklist item.',
	},
	'taskTemplateChecklistFiles.detach': {
		method: 'tasks.template.checklist.item.attachment.detach',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Detaches attachments from a task template checklist item.',
	},
	'taskTemplateChecklistItems.collapse': {
		method: 'tasks.template.checklist.item.collapse',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Collapses the nested items of a template checklist item for the current user.',
	},
	'taskTemplateChecklistItems.complete': {
		method: 'tasks.template.checklist.item.complete',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Marks a single task template checklist item as completed.',
	},
	'taskTemplateChecklistItems.delete': {
		method: 'tasks.template.checklist.item.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a task template checklist item together with all its nested items.',
	},
	'taskTemplateChecklistItems.expand': {
		method: 'tasks.template.checklist.item.expand',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Expands the nested items of a template checklist item for the current user.',
	},
	'taskTemplateChecklistItems.move': {
		method: 'tasks.template.checklist.item.move',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Moves a template checklist item under the specified parent to the specified position.',
	},
	'taskTemplateChecklistItems.renew': {
		method: 'tasks.template.checklist.item.renew',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Clears the completion mark from a single task template checklist item.',
	},
	'taskTemplateChecklistItems.update': {
		method: 'tasks.template.checklist.item.update',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates a task template checklist item.',
	},
	'taskTemplateChecklists.renew': {
		method: 'tasks.template.checklist.renew',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Clears the completion mark from all items of a task template checklist.',
	},
	'taskTemplateChecklists.save': {
		method: 'tasks.template.checklist.save',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Replaces a task template checklist with the passed set of items.',
	},
	'childTemplates.create': {
		method: 'tasks.template.relation.child.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Links templates to a parent template as child templates.',
	},
	'childTemplates.delete': {
		method: 'tasks.template.relation.child.delete',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Unlinks templates from their parent templates; the templates themselves are not deleted.',
	},
	'childTemplates.getIds': {
		method: 'tasks.template.relation.child.ids',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the identifiers of child templates for each passed template.',
	},
	'childTemplates.listByIds': {
		method: 'tasks.template.relation.child.listbyids',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns templates by their identifiers together with the identifiers of their child templates.',
	},
	'childTemplates.list': {
		method: 'tasks.template.relation.child.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the child templates of a template with pagination.',
	},
	'templateRelatedTasks.create': {
		method: 'tasks.template.relation.related.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Links tasks to a template as related tasks.',
	},
	'templateRelatedTasks.delete': {
		method: 'tasks.template.relation.related.delete',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Unlinks related tasks from a template; the tasks themselves are not deleted.',
	},
	'templateRelatedTasks.listByIds': {
		method: 'tasks.template.relation.related.listbyids',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns only those of the passed tasks that are related to the template and available to the user.',
	},
	'templateRelatedTasks.list': {
		method: 'tasks.template.relation.related.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the tasks related to a template with pagination.',
	},
	'taskTemplates.getPermissions': {
		method: 'tasks.template.access.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns which actions with a task template are available to the user.',
	},
	'taskTemplates.create': {
		method: 'tasks.template.add',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Creates a task template and returns it as saved. Setting replicate starts creating tasks on a schedule.',
	},
	'taskTemplates.copy': {
		method: 'tasks.template.copy',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Creates a copy of a task template and returns it as saved. The copy keeps the access permissions of the template. If the template is recurring, the copy starts creating tasks on the schedule too.',
	},
	'taskTemplates.listCrmItems': {
		method: 'tasks.template.crm.item.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns CRM items linked to a task template.',
	},
	'taskTemplates.delete': {
		method: 'tasks.template.delete',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes a task template.',
	},
	'taskTemplateFiles.attach': {
		method: 'tasks.template.file.attach',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Attaches Drive files to a task template.',
	},
	'taskTemplateFiles.detach': {
		method: 'tasks.template.file.detach',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Detaches files from a task template by attachment IDs.',
	},
	'taskTemplateFiles.list': {
		method: 'tasks.template.file.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns files attached to a task template.',
	},
	'taskTemplates.get': {
		method: 'tasks.template.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a task template by its ID.',
	},
	'taskTemplateHistory.count': {
		method: 'tasks.template.history.count',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the number of records in the task template recurrence history.',
	},
	'taskTemplateHistory.list': {
		method: 'tasks.template.history.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the template recurrence history: records of scheduled task creation.',
	},
	'taskTemplates.list': {
		method: 'tasks.template.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of task templates available to the current user.',
	},
	'taskTemplates.setRecurrence': {
		method: 'tasks.template.replication.setstate',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Enables or disables scheduled task creation from a template.',
	},
	'taskTemplates.saveFormDefaults': {
		method: 'tasks.template.state.set',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description: 'Saves default values for the task template creation form.',
	},
	'taskTemplateTasks.create': {
		method: 'tasks.template.task.add',
		v3: true,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a task from a template and returns it. The people named in the tasks are notified.',
	},
	'taskTemplateTasks.get': {
		method: 'tasks.template.task.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a task draft filled in from a template without creating a task.',
	},
	'taskTemplates.update': {
		method: 'tasks.template.update',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Updates the passed fields of a task template. Setting replicate starts creating tasks on a schedule.',
	},
	'favoriteTasks.create': {
		method: 'tasks.task.favorite.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: "Adds a task to the current user's Favorites.",
	},
	'favoriteTasks.remove': {
		method: 'tasks.task.favorite.remove',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: "Removes a task from the current user's Favorites.",
	},
	'tasks.mute': {
		method: 'tasks.task.mute',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Turns on "Mute" mode in the task for the current user: notifications about task events stop arriving. To turn the mode off, use tasks.unmute.',
	},
	'tasks.pin': {
		method: 'tasks.task.pin',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: "Pins a task in the current user's general task list.",
	},
	'tasks.startWatch': {
		method: 'tasks.task.startwatch',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds the current user to the task auditors. To stop watching, use tasks.stopWatch.',
	},
	'tasks.stopWatch': {
		method: 'tasks.task.stopwatch',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Removes the current user from the task auditors. To start watching, use tasks.startWatch.',
	},
	'tasks.unmute': {
		method: 'tasks.task.unmute',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Turns off "Mute" mode in the task for the current user: notifications about task events arrive again. To turn the mode on, use tasks.mute.',
	},
	'tasks.unpin': {
		method: 'tasks.task.unpin',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: "Unpins a task in the current user's general task list.",
	},
	'users.invite': {
		method: 'user.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Invites a user to Bitrix24 and sends an invitation to EMAIL. For an employee, pass the department in UF_DEPARTMENT; for an external extranet user, pass EXTRANET and SONET_GROUP_ID. Bitrix24 emails the invitation.',
	},
	'users.current': {
		method: 'user.current',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Get information about the current user.',
	},
	'users.listFields': {
		method: 'user.fields',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the codes and names of user profile fields: standard fields and custom fields with the UF_USR_ prefix.',
	},
	'users.list': {
		method: 'user.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of users with filtering, sorting, and pagination.',
	},
	'users.search': {
		method: 'user.search',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Searches users by first name, last name, middle name, department or job title. Filters go in FILTER, in capitals.',
	},
	'users.update': {
		method: 'user.update',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Updates user data. It can deactivate the user (ACTIVE) or change their sign-in email.',
	},
	'attachedFiles.get': {
		method: 'disk.attachedObject.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns information about the attached file.',
	},
	'files.copyTo': {
		method: 'disk.file.copyTo',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Copies a file to the specified folder. If the target folder already contains a file with the same name, the method returns the DISK_OBJ_22000 error and does not create a copy.',
	},
	'files.delete': {
		method: 'disk.file.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Permanently deletes a file. If you want to move the file to the trash, use files.trash.',
	},
	'files.listVersions': {
		method: 'disk.file.getVersions',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of file versions. Versions are returned in descending order of creation date.',
	},
	'files.get': {
		method: 'disk.file.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns data about a file. If the user has no permissions for the Drive folder, the method checks the file attachments. The file is returned if the user can see at least one object it is attached to, such as a task or a chat message.',
	},
	'files.trash': {
		method: 'disk.file.markDeleted',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Moves a file to the trash. Calling the method again for a file that is already in the trash succeeds and does not create a new deletion record. How long the file remains in the trash depends on the Bitrix24 settings.',
	},
	'files.moveTo': {
		method: 'disk.file.moveTo',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Moves a file to the specified folder.',
	},
	'files.rename': {
		method: 'disk.file.rename',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Renames a file.',
	},
	'files.restoreFromVersion': {
		method: 'disk.file.restoreFromVersion',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Restores a file from a specific version. The contents of the selected version are saved as a new current version of the file. The version history is preserved. In the response, the GLOBAL_CONTENT_VERSION field shows the file content revision number and increases after the restore.',
	},
	'files.restore': {
		method: 'disk.file.restore',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Restores a file from the trash.',
	},
	'files.search': {
		method: 'disk.file.search',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Finds files and folders on Drive by a text query. The search works through an index that covers the names of files and folders, and for documents it also covers the text inside the file. The method does not find objects in the trash.',
	},
	'folders.create': {
		method: 'disk.folder.addSubFolder',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a subfolder. It takes the access of the folder it is in. Use folders.shareToUser to give someone access.',
	},
	'folders.copyTo': {
		method: 'disk.folder.copyTo',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Copies a folder and its contents to the specified folder. Nested files and folders without read or download permission are skipped along with their contents; the rest are copied. The response does not report skipped objects. The response contains only the new root folder object of the copy.',
	},
	'folders.delete': {
		method: 'disk.folder.deleteTree',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Permanently deletes a folder and all its contents. If you want to move the folder to the trash, use folders.trash.',
	},
	'folders.listChildren': {
		method: 'disk.folder.getChildren',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of files and folders located in the folder.',
	},
	'folders.get': {
		method: 'disk.folder.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns data about a folder.',
	},
	'folders.trash': {
		method: 'disk.folder.markDeleted',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Moves a folder to the trash.',
	},
	'folders.moveTo': {
		method: 'disk.folder.moveTo',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Moves a folder and all its contents to the specified folder.',
	},
	'folders.rename': {
		method: 'disk.folder.rename',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Renames a folder.',
	},
	'folders.restore': {
		method: 'disk.folder.restore',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Restores a folder from the trash.',
	},
	'folders.shareToUser': {
		method: 'disk.folder.shareToUser',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Assigns access permissions to a folder.',
	},
	'folders.listAccessLevels': {
		method: 'disk.rights.getTasks',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of available access levels. Use the obtained access level identifiers to set permissions on files during their upload.',
	},
	'folders.createInStorage': {
		method: 'disk.storage.addFolder',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Creates a folder in the root of the storage. It takes the access of the folder it is in. Use folders.shareToUser to give someone access.',
	},
	'storage.listChildren': {
		method: 'disk.storage.getChildren',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of files and folders located in the root of the storage.',
	},
	'storage.list': {
		method: 'disk.storage.getList',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of available storages.',
	},
	'storage.listTypes': {
		method: 'disk.storage.getTypes',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of storage types.',
	},
	'storage.get': {
		method: 'disk.storage.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns storage data.',
	},
	'fileVersions.get': {
		method: 'disk.version.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the version of a file.',
	},
	'callFollowupFields.list': {
		method: 'call.followup.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a description of each Follow-up field, such as its name and type.',
	},
	'callFollowups.list': {
		method: 'call.followup.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of follow-up calls for the specified period. A Follow-up is the AI-generated summary of a call, such as the meeting topic and the action items that came out of it. The list includes Bitrix24 calls and Bitrix24 Sync calls.',
	},
	'syncCallFollowupFields.list': {
		method: 'syncconnector.followup.field.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of available Bitrix24 Sync call Follow-up fields. For each field, the method returns a description, such as its name and type.',
	},
	'syncCallFollowups.list': {
		method: 'syncconnector.followup.list',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of Bitrix24 Sync call Follow-ups for the specified period. A regular user receives Follow-ups of the calls they spoke in or whose chat they belong to.',
	},
	'calls.attachTranscription': {
		method: 'telephony.call.attachTranscription',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds a transcription of the conversation to a completed call.',
	},
	'calls.finish': {
		method: 'telephony.externalCall.finish',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Ends an external call, saves it in the statistics, and logs it in the CRM activity.',
	},
	'calls.hide': {
		method: 'telephony.externalCall.hide',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Hides the call card for a user or a list of users.',
	},
	'calls.register': {
		method: 'telephony.externalCall.register',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Registers an external call in Bitrix24. To create a CRM activity for the call, you must also call calls.finish. It can open a call card for the employee and create a lead.',
	},
	'calls.findCustomer': {
		method: 'telephony.externalCall.searchCrmEntities',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			"Returns CRM entities based on the client's phone number and the details of the responsible employee. For leads, the method returns only an active lead available to the current user.",
	},
	'calls.show': {
		method: 'telephony.externalCall.show',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Displays the call card to a user or a list of users. The card opens on their screen.',
	},
	'lines.create': {
		method: 'telephony.externalLine.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Adds an external line.',
	},
	'lines.delete': {
		method: 'telephony.externalLine.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Removes an external line.',
	},
	'lines.list': {
		method: 'telephony.externalLine.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of external lines.',
	},
	'lines.update': {
		method: 'telephony.externalLine.update',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Modifies the parameters of an external line.',
	},
	'lines.listOutgoing': {
		method: 'voximplant.line.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of available outgoing lines. The response keys are LINE_ID values for lines.setDefaultOutgoing and for the FROM_LINE parameter of call methods.',
	},
	'lines.getDefaultOutgoing': {
		method: 'voximplant.line.outgoing.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the identifier of the current default outgoing line.',
	},
	'lines.setDefaultOutgoing': {
		method: 'voximplant.line.outgoing.set',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sets the default outgoing line. Everyone calls out from this number.',
	},
	'phoneUsers.activate': {
		method: 'voximplant.user.activatePhone',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sets a flag indicating the presence of a SIP device for an employee.',
	},
	'phoneUsers.deactivate': {
		method: 'voximplant.user.deactivatePhone',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: "Clears the employee's SIP device indicator.",
	},
	'callbacks.start': {
		method: 'voximplant.callback.start',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Initiates a callback between an employee and a client. This places real calls that can cost money.',
	},
	'automatedCalls.startWithSound': {
		method: 'voximplant.infocall.startwithsound',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Initiates an auto-call and plays an MP3 file from a URL. This places a real call that can cost money.',
	},
	'automatedCalls.startWithText': {
		method: 'voximplant.infocall.startwithtext',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Initiates an auto-call and plays the specified text to the recipient using speech synthesis. This places a real call that can cost money.',
	},
	'callHistory.list': {
		method: 'voximplant.statistic.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of calls from telephony statistics.',
	},
	'automatedCalls.listVoices': {
		method: 'voximplant.tts.voices.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of available voices for text-to-speech synthesis.',
	},
	'availability.get': {
		method: 'calendar.accessibility.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves the availability of users from the list.',
	},
	'events.create': {
		method: 'calendar.event.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Adds an event to a calendar without inviting anyone. Use events.createWithAttendees to invite people. Give from or from_ts, and to or to_ts. section is only needed when auto_detect_section is N.',
	},
	'events.delete': {
		method: 'calendar.event.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Deletes an event.',
	},
	'events.get': {
		method: 'calendar.event.getbyid',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves information about a calendar event by its identifier.',
	},
	'events.listUpcoming': {
		method: 'calendar.event.get.nearest',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves a list of upcoming events.',
	},
	'events.list': {
		method: 'calendar.event.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves a list of calendar events.',
	},
	'events.update': {
		method: 'calendar.event.update',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Updates an existing event. Attendees may be notified.',
	},
	'meetingStatus.get': {
		method: 'calendar.meeting.status.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the participation status of the current user in the event.',
	},
	'meetingStatus.set': {
		method: 'calendar.meeting.status.set',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sets the participation status in an event for the current user.',
	},
	'calendars.create': {
		method: 'calendar.section.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Adds a new calendar. The method does not check whether the user from ownerId exists or whether the caller has rights to their calendar. The access setting shares the calendar with other people.',
	},
	'calendars.delete': {
		method: 'calendar.section.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a calendar along with all its events. A deleted calendar and its events cannot be restored.',
	},
	'calendars.list': {
		method: 'calendar.section.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves a list of calendars of the specified type and owner to which the user has the right to view event time. The method has no pagination.',
	},
	'calendars.update': {
		method: 'calendar.section.update',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Updates the calendar: it changes only the parameters that are passed. The method replaces the access object entirely. The calendar is identified only by the id parameter: the type and the owner are taken from the saved calendar, and the method checks rights by them. The access setting replaces who can see the calendar.',
	},
	'calendarSettings.get': {
		method: 'calendar.settings.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			"Retrieves the main calendar settings: the company's working hours, weekends and holidays, link templates, and meeting room parameters. Only an administrator of the Bitrix24 account can modify the main settings, in the interface.",
	},
	'calendarSettings.getForUser': {
		method: 'calendar.user.settings.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves user calendar settings.',
	},
	'calendarSettings.setForUser': {
		method: 'calendar.user.settings.set',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Sets user calendar settings for the current user.',
	},
	'calendarResources.create': {
		method: 'calendar.resource.add',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			"Adds a resource, something that clients book, such as a car or a specialist's office. The method only creates the resource. To let clients book it, select the resource in the settings of the CRM field of type resourcebooking in the lead or deal detail form.",
	},
	'resourceBookings.list': {
		method: 'calendar.resource.booking.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves resource bookings.',
	},
	'calendarResources.delete': {
		method: 'calendar.resource.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Deletes a resource together with all its bookings. A deleted resource and its bookings cannot be restored.',
	},
	'calendarResources.list': {
		method: 'calendar.resource.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves a list of all resources in Bitrix24. Resources deleted with calendarResources.delete are not included in the list. The method has no filtering, sorting, or pagination: it returns all resources in a single response and ignores the start parameter.',
	},
	'calendarResources.update': {
		method: 'calendar.resource.update',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Changes the resource name. Every call also resets who has access: all employees can then edit the resource.',
	},
	'chats.setOwner': {
		method: 'im.chat.setOwner',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Changes the owner of the chat.',
	},
	'chats.updateColor': {
		method: 'im.chat.updateColor',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates the chat color for the mobile application.',
	},
	'chats.updateTitle': {
		method: 'im.chat.updateTitle',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Updates the chat title.',
	},
	'chats.leave': {
		method: 'im.chat.leave',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Removes the current user from the chat.',
	},
	'chatUsers.create': {
		method: 'im.chat.user.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Adds users to a chat.',
	},
	'chatUsers.delete': {
		method: 'im.chat.user.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Excludes a participant from the chat. This removes data.',
	},
	'chatUsers.list': {
		method: 'im.chat.user.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns a list of chat participant IDs.',
	},
	'dialogUsers.list': {
		method: 'im.dialog.users.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns detailed information about the participants in the dialog with pagination support.',
	},
	'chatDepartments.listColleagues': {
		method: 'im.department.colleagues.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the list of colleagues for the current user. For a manager, the method will return a list of subordinates and all supervisors.',
	},
	'chatDepartments.listEmployees': {
		method: 'im.department.employees.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves a list of employees from the specified departments.',
	},
	'chatDepartments.get': {
		method: 'im.department.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves data about departments by their ID identifiers.',
	},
	'chatDepartments.listManagers': {
		method: 'im.department.managers.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves a list of managers for the specified departments.',
	},
	'chats.create': {
		method: 'im.chat.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Creates a new chat. The people in USERS are added and see the chat.',
	},
	'chats.get': {
		method: 'im.chat.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves the chat ID.',
	},
	'chats.getUnreadCounts': {
		method: 'im.counters.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Retrieves the counters for unread messages and notifications for the current user.',
	},
	'dialogs.get': {
		method: 'im.dialog.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves information about a chat.',
	},
	'recentChats.listRecent': {
		method: 'im.recent.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			"Retrieves a list of the user's recent chats. The method returns chats updated in the last 30 days as a single array, without pagination. To refresh a list you have already loaded, pass LAST_SYNC_DATE: the method returns only the changes since that date, but no older than 7 days.",
	},
	'recentChats.list': {
		method: 'im.recent.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			"Retrieves a list of the user's recent conversations with pagination support.",
	},
	'dialogMessages.list': {
		method: 'im.dialog.messages.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns chat messages, including system messages.',
	},
	'dialogMessages.search': {
		method: 'im.dialog.messages.search',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Searches for messages in a chat by text and date.',
	},
	'dialogs.read': {
		method: 'im.dialog.read',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Marks chat messages as read up to and including the specified one. The method marks messages as read only for the user on whose behalf it is called.',
	},
	'dialogs.unread': {
		method: 'im.dialog.unread',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Marks chat messages as unread, starting from the specified one.',
	},
	'dialogs.showTyping': {
		method: 'im.dialog.writing',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Sends a "User is typing" indicator to the chat.',
	},
	'messages.send': {
		method: 'im.message.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sends a message to a chat. People in the chat receive it at once.',
	},
	'messages.runBotCommand': {
		method: 'im.message.command',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sends a command to a chat bot on behalf of the current user in the context of a message, the same way as clicking a keyboard button with the COMMAND parameter.',
	},
	'messages.delete': {
		method: 'im.message.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Removes a message.',
	},
	'messages.like': {
		method: 'im.message.like',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Sets or removes the "Like" mark for a message.',
	},
	'messages.share': {
		method: 'im.message.share',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			"Creates a chat, a task, a feed post, or a calendar event from a message. For example, you can turn a colleague's request in a chat into a task right away.",
	},
	'messages.update': {
		method: 'im.message.update',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Modifies the text and parameters of an already sent message.',
	},
	'notifications.answer': {
		method: 'im.notify.answer',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Sends a text quick response to a notification of the current user.',
	},
	'notifications.confirm': {
		method: 'im.notify.confirm',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Clicks a button in a notification of the current user and deletes that notification. The button can approve or reject a request.',
	},
	'notifications.delete': {
		method: 'im.notify.delete',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Removes a notification by ID or by tags TAG and SUB_TAG.',
	},
	'notifications.list': {
		method: 'im.notify.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: "Returns the current user's notifications page by page.",
	},
	'notifications.search': {
		method: 'im.notify.history.search',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			"Searches the current user's notifications by text, type, date, and author.",
	},
	'notifications.sendPersonal': {
		method: 'im.notify.personal.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Sends a personal notification on behalf of the current user.',
	},
	'notifications.markAllRead': {
		method: 'im.notify.read.all',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Marks all notifications of the current user as read.',
	},
	'notifications.markListRead': {
		method: 'im.notify.read.list',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Marks a list of notifications as read or unread.',
	},
	'notifications.setRead': {
		method: 'im.notify.read',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			"Marks the current user's notifications as read or unread. Without ONLY_CURRENT set to Y, every later notification changes too. ID 0 changes them all: to read, or to unread when ACTION is N.",
	},
	'notifications.listTypes': {
		method: 'im.notify.schema.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the notification types of the Bitrix24 account, grouped by module.',
	},
	'notifications.sendSystem': {
		method: 'im.notify.system.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description: 'Sends a system notification to a user.',
	},
	'chats.search': {
		method: 'im.search.chat.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Performs a search for chats that the current user has access to. The search is conducted based on the title, first name, and last name of chat participants. Results are sorted in descending order of identifiers.',
	},
	'chatDepartments.search': {
		method: 'im.search.department.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Performs a search for departments by their full name.',
	},
	'chats.listSearchHistory': {
		method: 'im.search.last.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns a list of dialogs from the history of the last search.',
	},
	'chatProfiles.search': {
		method: 'im.search.user.list',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Allows you to search for users by first name, last name, job title, and department.',
	},
	'chats.mute': {
		method: 'im.chat.mute',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Disables or enables notifications in the specified chat.',
	},
	'dialogs.readAll': {
		method: 'im.dialog.read.all',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Marks all chats and notifications of the current user as read and removes the "unread" labels from chats.',
	},
	'recentChats.hide': {
		method: 'im.recent.hide',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Removes a dialog from the list of recent chats for the current user. You can retrieve the list of recent chats using recentChats.listRecent.',
	},
	'recentChats.pin': {
		method: 'im.recent.pin',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			"Pins or unpins a conversation at the top of the user's chat list.",
	},
	'recentChats.unread': {
		method: 'im.recent.unread',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Sets or removes the "unread" label on a chat — in the interface, this is "Mark to read later".',
	},
	'chatProfiles.get': {
		method: 'im.user.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Retrieves data about the current user or a user by ID.',
	},
	'chatProfiles.list': {
		method: 'im.user.list.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns data about users based on a list of identifiers — the entire list in a single call, without pagination. If the current user is an extranet user, the method will return data only for users from their extranet groups. User identifiers outside these groups will be skipped without error.',
	},
	'presence.get': {
		method: 'im.user.status.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description: 'Returns the status of the current user.',
	},
	'presence.endAway': {
		method: 'im.user.status.idle.end',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Disables the automatic "Away" status for the current user.',
	},
	'presence.startAway': {
		method: 'im.user.status.idle.start',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description: 'Enables the automatic status "Away" for the current user.',
	},
	'presence.set': {
		method: 'im.user.status.set',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Sets the current user\'s status. The call also clears the "Away" status if it was enabled by presence.startAway.',
	},
	'files.upload': {
		method: 'disk.folder.uploadFile',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Uploads a file of up to 25 MB to a Drive folder. Find the folder with folders.listChildren or storage.listChildren.',
	},
	'files.uploadToStorage': {
		method: 'disk.storage.uploadFile',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Uploads a file of up to 25 MB to the top level of a storage. Find it with storage.list.',
	},
	'files.uploadVersion': {
		method: 'disk.file.uploadVersion',
		v3: false,
		defaults: false,
		riskLevel: 'write',
		description:
			'Uploads a new version of a file. Earlier versions stay in the history.',
	},
	'files.download': {
		method: 'disk.file.get',
		v3: false,
		defaults: false,
		riskLevel: 'read',
		description:
			'Downloads a Drive file of up to 25 MB. For a file attached to a task or comment, get its OBJECT_ID from attachedFiles.get first.',
	},
	'callFollowups.get': {
		method: 'call.followup.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the AI follow-up of one call: transcription, overview, summary and action items. Take callId from callFollowups.list.',
	},
	'syncCallFollowups.get': {
		method: 'syncconnector.followup.get',
		v3: true,
		defaults: false,
		riskLevel: 'read',
		description:
			'Returns the AI follow-up of one Bitrix24 Sync call: transcription, overview, summary and action items. Take callId from syncCallFollowups.list.',
	},
	'events.createWithAttendees': {
		method: 'calendar.event.add',
		v3: false,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Adds an event and invites the people in attendees. Give from or from_ts, and to or to_ts. section is only needed when auto_detect_section is N.',
	},
	'items.share': {
		method: 'crm.[type].update',
		v3: true,
		defaults: false,
		riskLevel: 'destructive',
		description:
			'Changes who can see a CRM record: opened makes it available to all users, and observersId replaces its observers.',
	},
} as const;
