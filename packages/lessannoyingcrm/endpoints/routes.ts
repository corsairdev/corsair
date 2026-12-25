export const routes = {
	'contacts.create': {
		fn: 'CreateContact',
		open: true,
		riskLevel: 'write',
		description:
			'Creates a contact or a company. A Company Name that is new creates that company too. Add your custom fields by name.',
	},
	'contacts.update': {
		fn: 'EditContact',
		empty: true,
		open: true,
		riskLevel: 'write',
		description:
			'Updates a contact or company. A field you leave out stays as it is, and null empties it. A list, such as Email, is replaced as a whole.',
	},
	'contacts.delete': {
		fn: 'DeleteContact',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes a contact or company.',
	},
	'contacts.get': {
		fn: 'GetContact',
		riskLevel: 'read',
		description: 'Retrieves a contact or company record.',
	},
	'contacts.getMany': {
		fn: 'GetContactsById',
		riskLevel: 'read',
		description: 'Returns several contacts by their ids.',
	},
	'contacts.search': {
		fn: 'GetContacts',
		riskLevel: 'read',
		description:
			'Searches contacts and companies. With no search terms it returns them all. AdvancedFilters narrows by group, name, date and other fields.',
	},
	'emails.log': {
		fn: 'CreateEmail',
		riskLevel: 'write',
		description:
			'Saves an email that was already sent or received to the history of contacts. Nothing is sent.',
	},
	'emails.get': {
		fn: 'GetEmail',
		riskLevel: 'read',
		description: 'Gets a single email.',
	},
	'emails.list': {
		fn: 'GetEmails',
		riskLevel: 'read',
		description: 'Gets a list of all emails logged in your CRM.',
	},
	'emails.listForContact': {
		fn: 'GetEmailsAttachedToContact',
		riskLevel: 'read',
		description: 'Returns all emails attached to a contact.',
	},
	'emails.delete': {
		fn: 'DeleteEmail',
		empty: true,
		riskLevel: 'destructive',
		description: "Deletes an email from a contact's profile.",
	},
	'events.create': {
		fn: 'CreateEvent',
		riskLevel: 'write',
		description: 'Creates an event on your calendar or one you may edit.',
	},
	'events.update': {
		fn: 'EditEvent',
		empty: true,
		riskLevel: 'write',
		description: 'Updates an existing event.',
	},
	'events.delete': {
		fn: 'DeleteEvent',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Deletes an event from your calendar, as well as the calendars of any other attending user. If you want to remove yourself from an event, use EditEvent instead.',
	},
	'events.get': {
		fn: 'GetEvent',
		riskLevel: 'read',
		description:
			'Gets a single event from the calendar based on the Id of the event.',
	},
	'events.list': {
		fn: 'GetEvents',
		riskLevel: 'read',
		description:
			'Gets all events between a date range; will return all visible events by default, but can be filtered by calendar, contact, or user.',
	},
	'events.listForContact': {
		fn: 'GetEventsAttachedToContact',
		riskLevel: 'read',
		description: 'Returns all events for a contact.',
	},
	'files.get': {
		fn: 'GetFile',
		riskLevel: 'read',
		description:
			'Returns the details of a file and a link that works for 5 minutes. files.download returns the file itself.',
	},
	'files.listForContact': {
		fn: 'GetFilesAttachedToContact',
		riskLevel: 'read',
		description: 'Returns all files attached to a contact.',
	},
	'groups.addContact': {
		fn: 'CreateGroupMembership',
		empty: true,
		riskLevel: 'write',
		description: 'Adds a contact to a group, by GroupId or GroupName.',
	},
	'groups.removeContact': {
		fn: 'DeleteGroupMembership',
		empty: true,
		riskLevel: 'write',
		description: 'Removes a contact from a group. The contact stays.',
	},
	'groups.listForContact': {
		fn: 'GetGroupsAttachedToContact',
		riskLevel: 'read',
		description: 'Gets all of the groups a contact is a member of.',
	},
	'groups.listContacts': {
		fn: 'GetContactsInGroup',
		riskLevel: 'read',
		description:
			'Gets all of the contacts that are members of a specific group',
	},
	'notes.create': {
		fn: 'CreateNote',
		riskLevel: 'write',
		description: 'Attaches a new note to a contact or company in the CRM.',
	},
	'notes.update': {
		fn: 'EditNote',
		empty: true,
		riskLevel: 'write',
		description: 'Edits an existing note.',
	},
	'notes.delete': {
		fn: 'DeleteNote',
		empty: true,
		riskLevel: 'destructive',
		description: "Deletes a note from a contact's profile.",
	},
	'notes.get': {
		fn: 'GetNote',
		riskLevel: 'read',
		description: 'Gets a single note.',
	},
	'notes.list': {
		fn: 'GetNotes',
		riskLevel: 'read',
		description: 'Gets a list of all notes entered in the CRM.',
	},
	'notes.listForContact': {
		fn: 'GetNotesAttachedToContact',
		riskLevel: 'read',
		description: 'Returns all notes for a contact.',
	},
	'pipelineItems.create': {
		fn: 'CreatePipelineItem',
		force: { RunStatusAutomation: false },
		open: true,
		riskLevel: 'write',
		description:
			'Adds a contact to a pipeline without running the automation of the status.',
	},
	'pipelineItems.update': {
		fn: 'EditPipelineItem',
		force: { RunStatusAutomation: false },
		empty: true,
		open: true,
		riskLevel: 'write',
		description:
			'Changes the status or note of a pipeline item without running the automation of the status.',
	},
	'pipelineItems.delete': {
		fn: 'DeletePipelineItem',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes an existing pipeline item.',
	},
	'pipelineItems.deleteMany': {
		fn: 'DeletePipelineItems',
		riskLevel: 'destructive',
		description:
			'Deletes several items of one pipeline. The reply says how many were deleted and skipped.',
	},
	'pipelineItems.get': {
		fn: 'GetPipelineItem',
		riskLevel: 'read',
		description:
			'Retrieves a single pipeline item based on the Id of the pipeline item.',
	},
	'pipelineItems.search': {
		fn: 'GetPipelineItems',
		riskLevel: 'read',
		description: 'Searches the items of one pipeline.',
	},
	'pipelineItems.listForContact': {
		fn: 'GetPipelineItemsAttachedToContact',
		riskLevel: 'read',
		description:
			'Returns the pipeline items of a contact, grouped by pipeline.',
	},
	'relationships.create': {
		fn: 'CreateRelationship',
		riskLevel: 'write',
		description:
			'Creates a new relationship between two contacts or companies.',
	},
	'relationships.update': {
		fn: 'EditRelationship',
		empty: true,
		riskLevel: 'write',
		description:
			'Edits an existing relationship. You cannot change which contacts or companies are involved in the relationship, so if you need to do that, you should delete the existing relationship and create a new one.',
	},
	'relationships.delete': {
		fn: 'DeleteRelationship',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes an existing relationship.',
	},
	'relationships.get': {
		fn: 'GetRelationship',
		riskLevel: 'read',
		description: 'Gets information about a single relationship.',
	},
	'relationships.listForContact': {
		fn: 'GetRelationshipsAttachedToContact',
		riskLevel: 'read',
		description: 'Returns all of the relationships for a specific contact.',
	},
	'tasks.create': {
		fn: 'CreateTask',
		riskLevel: 'write',
		description:
			"Creates a new task which will show up on the task list once it's due.",
	},
	'tasks.update': {
		fn: 'EditTask',
		empty: true,
		riskLevel: 'write',
		description: 'Updates a task. IsComplete marks it done or open again.',
	},
	'tasks.delete': {
		fn: 'DeleteTask',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes a task.',
	},
	'tasks.get': {
		fn: 'GetTask',
		riskLevel: 'read',
		description: 'Retrieves a single task based on the Id of the task.',
	},
	'tasks.list': {
		fn: 'GetTasks',
		riskLevel: 'read',
		description: 'Returns the tasks between two dates.',
	},
	'tasks.listForContact': {
		fn: 'GetTasksAttachedToContact',
		riskLevel: 'read',
		description: 'Returns all tasks for a contact.',
	},
	'calendars.list': {
		fn: 'GetCalendars',
		riskLevel: 'read',
		description: "Returns all of a user's calendars.",
	},
	'customFields.create': {
		fn: 'CreateCustomField',
		riskLevel: 'write',
		description:
			'Creates a new custom field. Only account administrators can create custom contact fields.',
	},
	'customFields.update': {
		fn: 'EditCustomField',
		empty: true,
		riskLevel: 'write',
		description:
			'Changes the settings of a custom field. Use customFields.replaceOptions for the choices of a dropdown or checkbox.',
	},
	'customFields.delete': {
		fn: 'DeleteCustomField',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Deletes a custom field. For a section, SectionDeletesFields deletes the fields inside it too.',
	},
	'customFields.get': {
		fn: 'GetCustomField',
		riskLevel: 'read',
		description: 'Returns a custom field on your account.',
	},
	'customFields.list': {
		fn: 'GetCustomFields',
		riskLevel: 'read',
		description: 'Returns a list of all the custom fields on your account.',
	},
	'groups.create': {
		fn: 'CreateGroup',
		riskLevel: 'write',
		description:
			'Creates a group. It is private unless Sharing says otherwise, up to everyone in the account.',
	},
	'groups.update': {
		fn: 'EditGroup',
		empty: true,
		riskLevel: 'write',
		description:
			'Renames a group or changes its color. Use groups.share for who can see it.',
	},
	'groups.delete': {
		fn: 'DeleteGroup',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes an existing group.',
	},
	'groups.get': {
		fn: 'GetGroup',
		riskLevel: 'read',
		description: 'Gets information about an individual group.',
	},
	'groups.list': {
		fn: 'GetGroups',
		riskLevel: 'read',
		description: 'Gets a list of all your groups.',
	},
	'pipelineStatuses.create': {
		fn: 'CreatePipelineStatus',
		riskLevel: 'write',
		description: 'Creates a status on an existing pipeline.',
	},
	'pipelineStatuses.update': {
		fn: 'EditPipelineStatus',
		empty: true,
		riskLevel: 'write',
		description: 'Changes a status of a pipeline. The items in it keep it.',
	},
	'pipelineStatuses.delete': {
		fn: 'DeletePipelineStatus',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes a single pipeline status on a pipeline.',
	},
	'pipelineStatuses.list': {
		fn: 'GetPipelineStatuses',
		riskLevel: 'read',
		description:
			"Returns all of the pipeline statuses for a single pipeline or all pipelines on a user's account.",
	},
	'pipelines.create': {
		fn: 'CreatePipeline',
		riskLevel: 'write',
		description:
			'Creates a pipeline. Permissions says who can see it, up to everyone in the account.',
	},
	'pipelines.update': {
		fn: 'EditPipeline',
		empty: true,
		riskLevel: 'write',
		description:
			'Renames a pipeline or changes its icon. Use pipelines.share for who can see it.',
	},
	'pipelines.delete': {
		fn: 'DeletePipeline',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes a pipeline.',
	},
	'pipelines.get': {
		fn: 'GetPipeline',
		riskLevel: 'read',
		description: 'Returns the information about a single pipeline.',
	},
	'pipelines.list': {
		fn: 'GetPipelines',
		riskLevel: 'read',
		description: 'Returns all of the pipelines for the account.',
	},
	'teams.create': {
		fn: 'CreateTeam',
		riskLevel: 'destructive',
		description:
			'Creates a team. Its members can see what is shared with the team.',
	},
	'teams.update': {
		fn: 'EditTeam',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Renames a team or replaces its members, which changes what they can see.',
	},
	'teams.delete': {
		fn: 'DeleteTeam',
		empty: true,
		riskLevel: 'destructive',
		description: 'Deletes a team. Its members lose what was shared through it.',
	},
	'teams.get': {
		fn: 'GetTeam',
		riskLevel: 'read',
		description: 'Gets a specified team',
	},
	'teams.list': {
		fn: 'GetTeams',
		riskLevel: 'read',
		description:
			"Gets all teams on an account if called by an admin, only gets a user's teams otherwise.",
	},
	'users.current': {
		fn: 'GetUser',
		riskLevel: 'read',
		description: 'Returns the connected user.',
	},
	'users.list': {
		fn: 'GetUsers',
		riskLevel: 'read',
		description:
			'Returns all of the users you have access to see. Admins have access to see all users. Everyone else can only see users if they have access to see their calendars or contacts. Additionally, all users can see the info for admins on the account so that they know who to go to for help.',
	},
	'webhookSubscriptions.create': {
		fn: 'CreateWebhook',
		riskLevel: 'destructive',
		description:
			'Sends events to an HTTPS address. That address must answer the setup call that carries the signing key.',
	},
	'webhookSubscriptions.get': {
		fn: 'GetWebhook',
		riskLevel: 'read',
		description:
			'Returns information about a specific webhook on your account.',
	},
	'webhookSubscriptions.list': {
		fn: 'GetWebhooks',
		riskLevel: 'read',
		description: 'Returns information about all webhooks on your account.',
	},
	'webhookSubscriptions.delete': {
		fn: 'DeleteWebhook',
		empty: true,
		riskLevel: 'destructive',
		description: 'Stops sending events to an address.',
	},
	'pipelineItems.createAndRunAutomation': {
		fn: 'CreatePipelineItem',
		force: { RunStatusAutomation: true },
		open: true,
		riskLevel: 'destructive',
		description:
			'Adds a contact to a pipeline and runs the automation of the status.',
	},
	'pipelineItems.updateAndRunAutomation': {
		fn: 'EditPipelineItem',
		force: { RunStatusAutomation: true },
		empty: true,
		open: true,
		riskLevel: 'destructive',
		description:
			'Changes the status of a pipeline item and runs the automation of the new status.',
	},
	'groups.share': {
		fn: 'EditGroup',
		empty: true,
		riskLevel: 'destructive',
		description: 'Changes who can see a group.',
	},
	'pipelines.share': {
		fn: 'EditPipeline',
		empty: true,
		riskLevel: 'destructive',
		description: 'Changes who can see a pipeline.',
	},
	'customFields.replaceOptions': {
		fn: 'EditCustomField',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Replaces the choices of a dropdown or checkbox field. A choice you leave out is deleted, so read them with customFields.get first.',
	},
	'files.upload': {
		fn: 'CreateFile',
		upload: true,
		riskLevel: 'write',
		description: 'Uploads a file of up to 50 MB and attaches it to a contact.',
	},
	'files.download': {
		fn: 'GetFile',
		download: true,
		riskLevel: 'read',
		description: 'Downloads a file of up to 50 MB.',
	},
} as const;
