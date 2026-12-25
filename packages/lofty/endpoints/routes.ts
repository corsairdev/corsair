export const routes = {
	'users.current': {
		method: 'GET',
		path: '/v1.0/me',
		query: [],
		riskLevel: 'read',
		description: 'Returns the signed-in person and their team.',
	},
	'members.list': {
		method: 'GET',
		path: '/v1.0/members',
		query: ['groupIds', 'offset', 'limit', 'accountTypes'],
		riskLevel: 'read',
		description:
			'Returns members of your team, optionally filtered by office / group IDs, with pagination metadata.',
	},
	'members.getByEmail': {
		method: 'GET',
		path: '/v1.0/members/{account}',
		query: [],
		riskLevel: 'read',
		description: 'Returns a team member by the email they sign in with.',
	},
	'organization.get': {
		method: 'GET',
		path: '/v1.0/org',
		query: [],
		riskLevel: 'read',
		description: 'Returns the organization structure you belong to.',
	},
	'organization.listPermissionProfiles': {
		method: 'GET',
		path: '/v1.0/org/permission/profiles',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the permission profiles (role templates) defined on your team. Use these IDs when assigning roles to team members. You need MANAGE_TEAM_AGENT or MANAGE_PERMISSION_PROFILE permission; otherwise 400 VENDOR_HAS_NO_PERMISSION.',
	},
	'organization.updateCompany': {
		method: 'POST',
		path: '/v1.0/org/company',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Updates the company record associated with your team. You need permission to manage team organization.',
	},
	'offices.create': {
		method: 'PUT',
		path: '/v1.0/org/office',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Creates a new office (organizational sub-unit) under your team. You need permission to manage team organization.',
	},
	'offices.update': {
		method: 'POST',
		path: '/v1.0/org/office',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Updates an office of the team. Send its id in the body. Whether its members manage sub-offices is set in Lofty itself.',
	},
	'agents.create': {
		method: 'POST',
		path: '/v1.0/agent/profile/add',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Creates an agent on the team, who gets access to the account. An agent takes up a license seat. data is 0 when the person already is an agent.',
	},
	'agents.reactivate': {
		method: 'POST',
		path: '/v2.0/agents/{agentId}/reactivate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Reactivates an agent. They take up a license seat again and get their access back.',
	},
	'agents.deactivate': {
		method: 'POST',
		path: '/v2.0/agents/{agentId}/deactivate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deactivates an agent, frees their license seat and signs them out everywhere.',
	},
	'agents.addTags': {
		method: 'POST',
		path: '/v1.0/agent/{agentId}/tag/add',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Adds up to 20 tags to an agent. With autoCreate, new tag names are created.',
	},
	'leads.list': {
		method: 'GET',
		path: '/v1.0/leads',
		query: [
			'stage',
			'source',
			'phone',
			'email',
			'assignedUserId',
			'contacted',
			'groups',
			'segments',
			'allTags',
			'anyTags',
			'groupIds',
			'querySubGroup',
			'scrollId',
			'offset',
			'limit',
			'sort',
			'desc',
			'languages',
			'preciseSearchFlag',
			'roleAssigneeFilters',
			'key',
			'otherFilters',
			'returnFields',
		],
		riskLevel: 'read',
		description:
			"Returns a page of leads matching the supplied filters with pagination metadata. Commonly filtered by assignedUserId (leads assigned to a specific agent) and contacted (whether the lead has or hasn't been reached yet) — see the parameter list for the full set of filters.",
	},
	'leads.get': {
		method: 'GET',
		path: '/v1.0/leads/{leadId}',
		query: ['withTrash'],
		riskLevel: 'read',
		description:
			'Returns a lead by its id. Set withTrash to find it in the trash too.',
	},
	'leads.create': {
		method: 'POST',
		path: '/v1.0/leads',
		query: [],
		body: true,
		force: { welcomeEmail: false, leadAlert: false },
		riskLevel: 'write',
		description:
			'Creates a lead without sending a welcome email. The lead goes to assignedUserId or pondId, or through your routing rules when both are left out. Its visibility defaults to PERSONAL, owned by the signed-in person. leads.setVisibility changes that. Smart Plans and auto-responders set up in Lofty may then message the lead.',
	},
	'leads.update': {
		method: 'PUT',
		path: '/v1.0/leads/{leadId}',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Updates a lead. Only the fields you send change. A new list of emails or phones replaces the old one. Use tagsAdd and tagsRemove for tags, leads.setVisibility for who can see it, and leads.updateAndMerge to merge duplicates. Smart Plans and auto-responders set up in Lofty may then message the lead.',
	},
	'leads.trash': {
		method: 'DELETE',
		path: '/v1.0/leads/{leadId}',
		query: ['reason'],
		riskLevel: 'destructive',
		description:
			'Moves a lead to the trash. A reason is required and kept for audit.',
	},
	'leads.addProperty': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/property',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Attaches a property or mailing address to a lead. It merges with one the lead already has at the same address, and with an id it updates that property.',
	},
	'leads.setInquiry': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/inquiry',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Sets what a lead is looking for: price range, property type, bedrooms, bathrooms and places.',
	},
	'leads.assign': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/assignment',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Assigns a lead to one or more agents, one assignee per role (Agent, Assistant, Lender). You need manage permission on the lead, and the lead must belong to your team; otherwise the request fails with "no authority".',
	},
	'leads.previewRouting': {
		method: 'POST',
		path: '/v1.0/leads/assignee',
		query: [],
		body: true,
		riskLevel: 'read',
		description:
			'Returns the assignees that would be selected by routing rules for a hypothetical lead matching the supplied name, email and other attributes. Useful for previewing routing before creating the lead.',
	},
	'leads.logWebsiteActivity': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/activity',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Records something a lead did on a website, such as a search, a viewed listing or a showing request.',
	},
	'leads.listWebsiteActivities': {
		method: 'GET',
		path: '/v1.0/leads/{leadId}/activities',
		query: ['curPage'],
		riskLevel: 'read',
		description:
			"Returns the lead's site-tracked activities (browse / search / favorite / showing request / submission) across tracking types 1, 2, 3, 23 and 39, merged and sorted by created time descending.",
	},
	'leads.listTimeline': {
		method: 'GET',
		path: '/v2.0/leads/{leadId}/activities',
		query: ['currentId', 'offset', 'limit', 'timeZoneCode'],
		riskLevel: 'read',
		description:
			'Returns the calls, texts and emails of a lead in one timeline, oldest first.',
	},
	'leads.listChangeLog': {
		method: 'GET',
		path: '/v1.0/systemLogs',
		query: ['leadId', 'startTime', 'endTime', 'pageNumber', 'pageSize'],
		riskLevel: 'read',
		description:
			'Returns system-event timeline entries for the lead, sorted by timelineTime descending (newest first), with offset-based pagination. Only system / change-log activity events are returned (e.g. stage changes, assignment/routing, subscriptions, smart-plan tasks).',
	},
	'leadSettings.listTags': {
		method: 'GET',
		path: '/v1.0/teamFeatures/listTag',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the lead tags available to you within the team. Includes both team-wide tags and tags scoped to you.',
	},
	'leadSettings.listCustomFields': {
		method: 'GET',
		path: '/v1.0/teamFeatures/listCustomField',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the lead-level custom field definitions configured on your team. Use the returned IDs when populating custom field values on leads.',
	},
	'leadSettings.createCustomField': {
		method: 'POST',
		path: '/v1.0/teamFeatures/custom-field',
		query: [],
		body: true,
		riskLevel: 'write',
		description: 'Creates a new lead-level custom field on your team.',
	},
	'leadSettings.listPipelines': {
		method: 'GET',
		path: '/v1.0/teamFeatures/lead-pipelines',
		query: ['name', 'currPage', 'pageSize'],
		riskLevel: 'read',
		description:
			'Returns a page of lead pipeline entries defined on your team. Use the returned lead pipeline IDs when assigning or filtering leads.',
	},
	'leadPonds.list': {
		method: 'GET',
		path: '/v1.0/team-features/lead-ponds',
		query: [],
		riskLevel: 'read',
		description: 'Returns the lead ponds on your team that you has access to.',
	},
	'leadPonds.get': {
		method: 'GET',
		path: '/v1.0/team-features/lead-pond/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns a single lead pond by ID. The pond must belong to your team and be visible to you (office-level lead-pond manage permission).',
	},
	'notes.list': {
		method: 'GET',
		path: '/v1.0/notes',
		query: ['leadId', 'includeSystemNote'],
		riskLevel: 'read',
		description: 'Returns all notes attached to the given lead.',
	},
	'notes.get': {
		method: 'GET',
		path: '/v1.0/notes/{noteId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns a single note, including its text content, by its ID. The note must belong to a lead visible to you.',
	},
	'notes.create': {
		method: 'POST',
		path: '/v1.0/notes',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Adds (logs) a new free-text note on the target lead, recording anything worth remembering that has no structured field of its own.',
	},
	'notes.update': {
		method: 'PUT',
		path: '/v1.0/notes/{noteId}',
		query: [],
		body: true,
		none: true,
		riskLevel: 'write',
		description:
			'Edits (updates) the content and pin state of an existing note.',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/v1.0/notes/{noteId}',
		query: [],
		none: true,
		riskLevel: 'destructive',
		description:
			'Deletes a note by ID. You need manage permission on the lead that owns the note.',
	},
	'tasks.listForLead': {
		method: 'GET',
		path: '/v2.0/tasks',
		query: ['leadId'],
		riskLevel: 'read',
		description:
			'Returns all tasks and appointments attached to the given lead. You need manage permission on the lead.',
	},
	'tasks.listMine': {
		method: 'GET',
		path: '/v2.0/tasks/my-tasks',
		query: ['userId', 'currentId', 'limit', 'timeZoneCode'],
		riskLevel: 'read',
		description:
			'Returns tasks assigned to you, sorted by startTime descending. Supports cursor-based pagination via currentId (offset) + limit.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/v2.0/tasks/{taskId}',
		query: [],
		riskLevel: 'read',
		description:
			"Returns a single task or appointment by its ID. Tasks and appointments share the same taskId namespace; the endpoint resolves the target automatically. You need manage permission on the task's lead.",
	},
	'tasks.create': {
		method: 'POST',
		path: '/v2.0/tasks',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			"Creates a new follow-up task or appointment on the target lead. Whether an appointment or a regular task is created depends on the payload's type field.",
	},
	'tasks.update': {
		method: 'PUT',
		path: '/v2.0/tasks/{taskId}',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Updates a task or appointment. Only the fields you send change. Use tasks.finish and tasks.reopen for its state.',
	},
	'tasks.finish': {
		method: 'POST',
		path: '/v2.0/tasks/{taskId}/finish',
		query: [],
		riskLevel: 'write',
		description:
			"Marks a task or appointment as completed. You need manage permission on the entry's lead. Smart-plan tasks cannot be finished through this call (TASK_IS_SMARTPLAN).",
	},
	'tasks.reopen': {
		method: 'POST',
		path: '/v2.0/tasks/{taskId}/unfinish',
		query: [],
		riskLevel: 'write',
		description:
			"Reopens a task or appointment, reverting it to the not-finished state - the opposite of Finish Task. You need manage permission on the entry's lead.",
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/v2.0/tasks/{taskId}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Deletes a task or appointment by ID. You need manage permission on the entry's lead.",
	},
	'calendar.list': {
		method: 'GET',
		path: '/v2.0/calendar',
		query: [
			'leadId',
			'startTime',
			'endTime',
			'startTimeMs',
			'endTimeMs',
			'timeZoneCode',
			'includeFinished',
			'page',
			'pageSize',
			'sort',
			'desc',
			'sourceType',
		],
		riskLevel: 'read',
		description:
			'Returns a page of calendar entries (Tasks and Appointments) for you, optionally filtered by leadId, type and completion status.',
	},
	'calendar.get': {
		method: 'GET',
		path: '/v2.0/calendar/{calendarId}',
		query: ['timeZoneCode'],
		riskLevel: 'read',
		description:
			"Returns a single Task or Appointment by its composite ID. You need manage permission on the entry's lead.",
	},
	'calendar.create': {
		method: 'POST',
		path: '/v2.0/calendar',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			"Schedules either a Task or an Appointment for the target lead, selected by the 'type' field (case-insensitive TASK / APPOINTMENT).",
	},
	'calendar.update': {
		method: 'PUT',
		path: '/v2.0/calendar/{calendarId}',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Partially updates a Task or Appointment. Only non-empty fields in the request body are applied; omitted fields keep their current values.',
	},
	'calendar.finish': {
		method: 'POST',
		path: '/v2.0/calendar/{calendarId}/finish',
		query: [],
		riskLevel: 'write',
		description:
			"Marks a Task or Appointment as finished. You need manage permission on the entry's lead.",
	},
	'calendar.reopen': {
		method: 'POST',
		path: '/v2.0/calendar/{calendarId}/unfinish',
		query: [],
		riskLevel: 'write',
		description:
			"Reopens a Task or Appointment, reverting it to the not-finished state - the opposite of Finish Calendar Event. You need manage permission on the entry's lead.",
	},
	'calendar.delete': {
		method: 'DELETE',
		path: '/v2.0/calendar/{calendarId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Deletes a Task or Appointment by its composite ID.',
	},
	'calendar.listAvailableSlots': {
		method: 'GET',
		path: '/v2.0/calendar/meetings/available',
		query: [
			'startTime',
			'endTime',
			'startTimeMs',
			'endTimeMs',
			'timeZoneCode',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Returns available meeting time slots within the given time range, sorted by startTime ascending.',
	},
	'showings.list': {
		method: 'GET',
		path: '/v2.0/showings',
		query: [
			'leadId',
			'externalId',
			'status',
			'startAt',
			'endAt',
			'includeShowingRequests',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			"Returns a page of showings visible to you - showings you booked plus showings on listings where you is the listing contact - optionally filtered by lead, status, start-time range or the partner's externalId. Ordered by start time, newest first.",
	},
	'showings.get': {
		method: 'GET',
		path: '/v2.0/showings/{showingId}',
		query: [],
		riskLevel: 'read',
		description:
			"Returns one showing with its listing, agents and lead. You must manage the showing's lead (20017 PERMISSION_DENIED).",
	},
	'showings.create': {
		method: 'POST',
		path: '/v2.0/showings',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Books a showing of a property for a lead. The people on the showing can see it at once. Send the same externalId again to avoid a second booking.',
	},
	'showings.update': {
		method: 'PATCH',
		path: '/v2.0/showings/{showingId}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Reschedules a showing this application created, or changes its status or note.',
	},
	'showings.cancel': {
		method: 'POST',
		path: '/v2.0/showings/{showingId}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			"Sets the showing's status to cancelled. Equivalent to PATCH with status=cancelled. Only showings created by the calling partner can be cancelled.",
	},
	'showings.listFeedback': {
		method: 'GET',
		path: '/v2.0/showings/{showingId}/feedback',
		query: [],
		riskLevel: 'read',
		description:
			"Returns every feedback entry on the showing, oldest first, including entries added inside Lofty. You must manage the showing's lead (20017 PERMISSION_DENIED).",
	},
	'showings.addFeedback': {
		method: 'POST',
		path: '/v2.0/showings/{showingId}/feedback',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			"Adds feedback to a showing this application created. Feedback can't be edited later.",
	},
	'messages.sendSms': {
		method: 'POST',
		path: '/v1.0/message/sms/send',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description: 'Sends a text to a lead from your Lofty number.',
	},
	'messages.sendEmail': {
		method: 'POST',
		path: '/v1.0/message/email/send',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description: 'Sends an email to a lead from your own address.',
	},
	'messages.sendTaskReminder': {
		method: 'POST',
		path: '/v2.0/sales-agent/notification/app-push/send-task-reminder',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Sends an in-app push notification to the agent assigned to the given task or appointment.',
	},
	'messages.sendSmsToAgent': {
		method: 'POST',
		path: '/v2.0/sales-agent/message/sms/send-to-agent',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Sends a system SMS message to your own phone number by default, or to the teammate named by agentId when supplied.',
	},
	'messages.sendEmailToAgent': {
		method: 'POST',
		path: '/v2.0/sales-agent/message/email/send-to-agent',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Sends a system email to your own email address by default, or to the teammate named by agentId when supplied. Unsafe HTML (scripts, iframes, forms, event handlers) is removed from the content of an email to a teammate.',
	},
	'messages.sendOpportunityAlert': {
		method: 'POST',
		path: '/v1.0/agent/send-notification',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Tells the agents of a lead about something the lead did. Some types also send them a text and an email. For a lead in a pond, every pond member is told.',
	},
	'communications.searchByAgent': {
		method: 'GET',
		path: '/v2.0/communication/agent',
		query: ['type', 'startTime', 'endTime', 'limit', 'cursor', 'teamView'],
		riskLevel: 'read',
		description:
			"Returns communication timeline entries for you (or your team when teamView=true, requiring ACCESS_ALL_TEAM_LEADS permission) within a time range. - The time window (endTime - startTime) may span up to 90 days in a single query. - type accepts CALL, TEXT, EMAIL, or ALL to fetch all three together in one request. - limit controls the page size and must be between 1 and 1000 (default 100). - Cursor pagination: the response returns a nextCursor token; pass it back as the 'cursor' parameter to fetch the next page.",
	},
	'communications.getText': {
		method: 'GET',
		path: '/v2.0/communication/text/{communicationId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the text message identified by the given communication ID. The communication must be a text record, and you must have manage permission on the owning lead; otherwise 400 PERMISSION_DENIED is returned (no existence leak).',
	},
	'communications.getEmail': {
		method: 'GET',
		path: '/v2.0/communication/email/{communicationId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the email identified by the given communication ID. The communication must be an email record, and you must have manage permission on the owning lead; otherwise 400 PERMISSION_DENIED is returned (no existence leak).',
	},
	'communications.getCall': {
		method: 'GET',
		path: '/v2.0/communication/call/{communicationId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the call identified by the given communication ID. The communication must be a call record, and you must have manage permission on the owning lead; otherwise 400 PERMISSION_DENIED is returned (no existence leak).',
	},
	'communications.listTexts': {
		method: 'GET',
		path: '/v1.0/communication/text',
		query: ['leadId', 'offset', 'limit', 'currentId'],
		riskLevel: 'read',
		description:
			'Returns text message history entries for the given lead. Lead must belong to your team.',
	},
	'communications.listEmails': {
		method: 'GET',
		path: '/v1.0/communication/email',
		query: ['leadId', 'offset', 'limit', 'currentId'],
		riskLevel: 'read',
		description:
			'Returns email history entries for the given lead. Lead must belong to your team.',
	},
	'communications.listCalls': {
		method: 'GET',
		path: '/v1.0/communication/call/v2',
		query: ['leadId', 'offset', 'limit', 'currentId'],
		riskLevel: 'read',
		description:
			'Returns call history entries for the given lead, including additional event types not covered by the v1 variant. Lead must belong to your team.',
	},
	'calls.list': {
		method: 'GET',
		path: '/v1.0/calls',
		query: ['limit', 'offset', 'leadId'],
		riskLevel: 'read',
		description:
			'Returns call records attached to the given lead, with pagination metadata.',
	},
	'calls.get': {
		method: 'GET',
		path: '/v1.0/calls/{callId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns a single call record by ID. You need manage permission on the lead the call belongs to; otherwise 400 PERMISSION_DENIED.',
	},
	'calls.getRecordingUrl': {
		method: 'GET',
		path: '/v1.0/call/url/{callId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns a temporary download URL for the audio recording of a call.',
	},
	'manualLogs.list': {
		method: 'GET',
		path: '/v1.0/logType',
		query: [
			'leadId',
			'logType',
			'offset',
			'limit',
			'currentId',
			'sort',
			'order',
		],
		riskLevel: 'read',
		description:
			"Returns the lead's manual-log entries for a single channel (logCall, logEmail or logText), paginated via offset+limit or cursor (currentId).",
	},
	'manualLogs.get': {
		method: 'GET',
		path: '/v1.0/logType/{logTypeId}',
		query: [],
		riskLevel: 'read',
		description: 'Returns one manually logged call, email or text.',
	},
	'manualLogs.create': {
		method: 'POST',
		path: '/v1.0/logType',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Creates a manual log entry (logCall, logEmail or logText) for the target lead.',
	},
	'manualLogs.delete': {
		method: 'DELETE',
		path: '/v1.0/logType/{logTypeId}',
		query: [],
		none: true,
		riskLevel: 'destructive',
		description:
			"Deletes a manual log entry by its ID. Only entries whose logType is logCall, logEmail or logText can be deleted here; deletion of other timeline types returns 404 RESOURCE_NOT_EXIST. You need manage permission on the entry's lead.",
	},
	'transactions.search': {
		method: 'GET',
		path: '/v2.0/transactions',
		query: ['pageSize', 'pageNum', 'queryKey', 'leadId', 'transactionType'],
		riskLevel: 'read',
		description:
			"Searches and list transactions with pagination and an optional keyword filter that matches against the transaction name, property address, or the associated lead's name.",
	},
	'transactions.listPipelines': {
		method: 'GET',
		path: '/v2.0/transactions/pipelines',
		query: [],
		riskLevel: 'read',
		description:
			"Returns the team's full transaction pipeline configuration: for each transaction type (Purchase, Listing, Lease, Other), the ordered list of stages with their IDs, names and semantic flags.",
	},
	'transactions.listForLead': {
		method: 'GET',
		path: '/v1.0/leads/{leadId}/transactions',
		query: [],
		riskLevel: 'read',
		description: 'Returns all transactions attached to the given lead.',
	},
	'transactions.get': {
		method: 'GET',
		path: '/v1.0/leads/{leadId}/transaction/{transactionId}',
		query: [],
		riskLevel: 'read',
		description:
			'Fetches a single transaction that belongs to the given lead. Prerequisites: - leadId must be manageable by you; otherwise 404 LEAD_NOT_EXIST. - transactionId must exist, not be deleted, AND belong to leadId; otherwise 404 TRANSACTION_NOT_EXIST.',
	},
	'transactions.create': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/transaction',
		query: [],
		body: true,
		riskLevel: 'write',
		description: 'Creates a new transaction under the given lead.',
	},
	'transactions.update': {
		method: 'PUT',
		path: '/v1.0/leads/{leadId}/transaction/{transactionId}',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Updates a transaction. Only the fields you send change. transactionStatus takes a stage name from transactions.listPipelines.',
	},
	'transactions.getAddress': {
		method: 'GET',
		path: '/v1.0/leads/{leadId}/transaction/{transactionId}/property/address',
		query: [],
		riskLevel: 'read',
		description: 'Returns the property address associated with a transaction.',
	},
	'transactions.replaceAddress': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/transaction/property/address',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Replaces the property address of a transaction. Fields you leave out are cleared, so read it with transactions.getAddress first.',
	},
	'transactions.listCustomFields': {
		method: 'GET',
		path: '/v1.0/transaction/customfields',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the team-level custom field definitions applicable to transactions. Use the returned ids when populating LeadTransaction.customFields on create / update. Scope: your team.',
	},
	'transactions.createCustomField': {
		method: 'POST',
		path: '/v1.0/transaction/customfields',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Creates a team-level custom field for transactions and returns it, id included, so the id can be used straight away when populating LeadTransaction.customFields. Place the field in at least one group.',
	},
	'transactions.listFieldGroups': {
		method: 'GET',
		path: '/v1.0/transaction/forms',
		query: ['type'],
		riskLevel: 'read',
		description:
			'Returns the field groups ("forms") defined for a transaction type, so a caller can choose where a new custom field should appear. Read-only: groups are created, renamed and deleted from the CRM UI. Scope: your team.',
	},
	'listings.search': {
		method: 'GET',
		path: '/v1.0/listing',
		query: [
			'userId',
			'listingId',
			'nextPageKey',
			'soldNextPageKey',
			'mlsListingIds',
			'street',
			'limit',
			'soldListingId',
			'officeListings',
			'agentListings',
			'buildingName',
			'buildingAddress',
			'showCondition',
		],
		riskLevel: 'read',
		description:
			'Searches active and sold listings for a specific agent (you by default), their office, or a set of MLS listing IDs.',
	},
	'savedSearches.list': {
		method: 'GET',
		path: '/v1.0/leads/{leadId}/savedSearches',
		query: ['source', 'includeInactive'],
		riskLevel: 'read',
		description:
			'Returns every saved search of the lead, including its conditions and alert delivery settings. Returns an empty collection when the lead has none.',
	},
	'savedSearches.create': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/savedSearches',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Sets up a property alert or market snapshot that emails the lead on a schedule. A property alert sends its first email right away unless sendFirstEmailNow is false.',
	},
	'savedSearches.update': {
		method: 'PUT',
		path: '/v1.0/leads/{leadId}/savedSearches/{savedSearchId}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Changes a property alert or market snapshot. The lead gets its emails on the new schedule.',
	},
	'savedSearches.delete': {
		method: 'DELETE',
		path: '/v1.0/leads/{leadId}/savedSearches/{savedSearchId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deletes the saved search and stops its emails for good. To stop the emails but keep the search, use the pause endpoint instead.',
	},
	'savedSearches.pause': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/savedSearches/pause',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Stops the Property Alert and/or Market Snapshot emails of a lead without deleting the searches. Select either by category (every search of the given kinds) or by id, not both. Searches already switched off are reported as ALREADY_INACTIVE and left untouched, so repeating the call is safe.',
	},
	'savedSearches.resume': {
		method: 'POST',
		path: '/v1.0/leads/{leadId}/savedSearches/resume',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description: 'Starts the alert emails of saved searches again.',
	},
	'routing.listRules': {
		method: 'GET',
		path: '/v1.0/routing/rule/list/{type}',
		query: ['roleId'],
		riskLevel: 'read',
		description:
			'Returns the routing rules configured on your team for the given business type. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission.',
	},
	'routing.updateRule': {
		method: 'PUT',
		path: '/v1.0/routing/rule/{type}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description: 'Changes a lead routing rule. New leads follow it at once.',
	},
	'routing.getDefaultRule': {
		method: 'GET',
		path: '/v1.0/routing/rule/supplement/{type}',
		query: ['roleId'],
		riskLevel: 'read',
		description:
			'Returns the default / fallback routing rule configured on your team for the given business type. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission.',
	},
	'routing.updateDefaultRule': {
		method: 'PUT',
		path: '/v1.0/routing/rule/supplement/{type}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Changes the fallback routing rule. New leads follow it at once.',
	},
	'routing.listRoles': {
		method: 'GET',
		path: '/v1.0/routing/role/list',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the assignable roles defined on your team. Use the returned IDs when the routing business type is ASSISTANT_LEAD. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission.',
	},
	'routing.listMembers': {
		method: 'GET',
		path: '/v1.0/routing/member/list/{type}',
		query: ['roleId'],
		riskLevel: 'read',
		description:
			'Returns members that can be assigned when routing leads of the given business type. You need MANAGE_LEAD_DISTRIBUTION or MANAGE_LEAD_DISTRIBUTION_DEPARTMENT permission.',
	},
	'massActions.create': {
		method: 'POST',
		path: '/v1.0/mass-actions',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			"Sends a text or email, or changes tags or the stage, for up to 5,000 leads at once. It runs in the background and can't be undone.",
	},
	'massActions.get': {
		method: 'GET',
		path: '/v1.0/mass-actions/{planId}',
		query: ['showParams'],
		riskLevel: 'read',
		description:
			"Returns a mass action plan's current status and task counts (done/in progress/paused/timeout/failed). Only returns a plan created by you.",
	},
	'salesAgents.list': {
		method: 'GET',
		path: '/v2.0/sales-agents/current',
		query: [],
		riskLevel: 'read',
		description:
			"Lists every Sales Agent you may use: their own (salesAgentType personal) and the team Sales Agent they borrow from the team owner (team). A team owner's own Sales Agent is the team Sales Agent. Returns an empty array when you has no usable Sales Agent. Includes the four channel switches.",
	},
	'salesAgents.getQuota': {
		method: 'GET',
		path: '/v2.0/sales-agents/quota',
		query: [],
		riskLevel: 'read',
		description:
			'Lead capacity of each Sales Agent you may use. Capacity is concurrent: one lead takes one slot however many messages it gets, on any channel. When the Sales Agent is full it stops taking new leads and keeps working the ones it has.',
	},
	'salesAgents.getForLead': {
		method: 'GET',
		path: '/v2.0/sales-agents/by-lead',
		query: ['leadId'],
		riskLevel: 'read',
		description:
			'Tells whether a Sales Agent is working the lead (workingStatus working, stopped or not_working) and which one. A stopped lead names the Sales Agent that last worked it. A lead no Sales Agent works or worked answers not_working with every Sales Agent field null.',
	},
	'salesAgents.listWorkingLeads': {
		method: 'GET',
		path: '/v2.0/working-leads',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists the leads a Sales Agent is working now, among the leads you can see. Each lead names the Sales Agent working it and when it started its latest follow-up (workingStartedAt).',
	},
	'salesAgents.assignLeads': {
		method: 'POST',
		path: '/v2.0/working-leads/assign',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Hands leads to a Lofty AI Sales Agent, which starts contacting them. Each lead takes one slot of your capacity.',
	},
	'salesAgents.stopLead': {
		method: 'PUT',
		path: '/v2.0/working-leads/{leadId}/stop',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stops the AI Sales Agent from following up with a lead. Assigning the lead again takes a new slot.',
	},
	'ai.prepareInsight': {
		method: 'POST',
		path: '/v2.0/ai/prepare-insight',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Writes a short AI briefing before an appointment with a lead.',
	},
	'ai.listLeadAnalyses': {
		method: 'GET',
		path: '/v2.0/ai/lead-analysis',
		query: ['pageNum', 'pageSize'],
		riskLevel: 'read',
		description:
			"Paginates current user's LeadAnalysis tasks (last 3 months, excluding canceled/finished).",
	},
	'ai.analyzeLeads': {
		method: 'POST',
		path: '/v2.0/ai/lead-analysis',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Starts an AI analysis of the given leads. It runs in the background. Read it with ai.listLeadAnalyses.',
	},
	'ai.getCallSummary': {
		method: 'GET',
		path: '/v2.0/ai/call-summary',
		query: ['callRecordId'],
		riskLevel: 'read',
		description:
			'Queries and returns the generated call summary for a call recording.',
	},
	'ai.generateCallSummary': {
		method: 'POST',
		path: '/v2.0/ai/call-summary/generate',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Starts an AI summary of a recorded call. Read it with ai.getCallSummary.',
	},
	'ai.generateCallScript': {
		method: 'POST',
		path: '/v2.0/ai/call-script',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Generates a call script based on lead information and an associated task.',
	},
	'vendors.list': {
		method: 'GET',
		path: '/v1.0/vendor/list',
		query: [],
		riskLevel: 'read',
		description: 'Returns the vendor directory of the team.',
	},
	'webhookSubscriptions.list': {
		method: 'GET',
		path: '/v1.0/webhooks',
		query: [],
		riskLevel: 'read',
		description:
			'Lists the webhooks this user created. Signing secrets are not included.',
	},
	'webhookSubscriptions.create': {
		method: 'POST',
		path: '/v1.0/webhook',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Sends one type of event to a URL. The signing secret is in this reply only.',
	},
	'webhookSubscriptions.rotateSecret': {
		method: 'POST',
		path: '/v1.0/webhook/{subscribeId}/secret/rotate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates a new signing secret for a webhook. The old one works for 7 more days. Do not use it on a webhook Corsair set up, because its events stop after those 7 days.',
	},
	'webhookSubscriptions.delete': {
		method: 'DELETE',
		path: '/v1.0/webhook/{subscribeId}',
		query: [],
		none: true,
		riskLevel: 'destructive',
		description:
			'Deletes a webhook subscription by ID. Only the user who created the subscription can delete it.',
	},
	'websiteAudit.getOverview': {
		method: 'GET',
		path: '/v2.0/website/audit/overview',
		query: [],
		riskLevel: 'read',
		description:
			"Your primary website: id, domain, status, how many pages and how many Feature Areas it has. featureAreaCount is the site's Feature Area count, equal to featuredAreaCount of seo-settings and pageTypeCounts.feature_area of structure.",
	},
	'websiteAudit.listPages': {
		method: 'GET',
		path: '/v2.0/website/audit/pages',
		query: ['landing', 'keyword', 'page', 'size'],
		riskLevel: 'read',
		description:
			'The menu pages of your primary website, the same pages as the CMS SEO > Page SEO table, with their menu label, URL, SEO title, description and keywords (title and description lengths) and their saved templates (rawTitle, rawDescription, rawKeywords), H1, hero image alt, schema types and last update; at most 100.',
	},
	'websiteAudit.getPage': {
		method: 'GET',
		path: '/v2.0/website/audit/pages/{pageId}',
		query: [],
		riskLevel: 'read',
		description:
			'One page of your primary website: the fields of its Audit pages item, including the saved templates, plus its schema JSON. Only pages listed by Audit pages are found. The page carries fetchError when its live fetch failed; "redirected to another domain: …" means the page redirects off the site.',
	},
	'websiteAudit.getSeoSettings': {
		method: 'GET',
		path: '/v2.0/website/audit/seo-settings',
		query: [],
		riskLevel: 'read',
		description:
			"Site-level SEO settings of your primary website: brand name, intro video link, site keywords and the site's Feature Areas (the first 50 by id, with their total count and version). featuredAreaCount is the site's Feature Area count, equal to featureAreaCount of overview.",
	},
	'websiteAudit.getStructure': {
		method: 'GET',
		path: '/v2.0/website/audit/structure',
		query: [],
		riskLevel: 'read',
		description:
			'Navigation tree, page counts per type and how the Feature Area pages are linked from the home page of your primary website.',
	},
	'websiteAudit.getTechnicalFiles': {
		method: 'GET',
		path: '/v2.0/website/audit/technical-files',
		query: [],
		riskLevel: 'read',
		description:
			'Robots.txt, sitemap.xml and llms.txt of your primary website as fetched from the live site: per file whether it exists, HTTP status, size, last-modified and any fetch error; the robots rules grouped by user agent (groups, each with its userAgents and disallow rules) and whether a sitemap is declared; the sitemap URL count.',
	},
	'websiteAudit.getIntegrations': {
		method: 'GET',
		path: '/v2.0/website/audit/integrations',
		query: [],
		riskLevel: 'read',
		description:
			'Whether Google Search Console, Bing Webmaster Tools and Google Business Profile are connected to your primary website, and whether the NAP (name, address, phone) on the site matches the Business Profile. For Bing, connected means the Bing account is linked and verified means the site is verified.',
	},
	'websitePages.updateSeo': {
		method: 'PUT',
		path: '/v2.0/website/pages/seo',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Changes the search title, description or keywords of 1 to 10 live website pages. Each page gets its own result.',
	},
	'featureAreas.list': {
		method: 'GET',
		path: '/v2.0/website/featureAreas',
		query: ['page', 'size'],
		riskLevel: 'read',
		description:
			'The Feature Areas (community pages) on your primary website, newest first: name, location, type and how many sub-pages each has.',
	},
	'featureAreas.create': {
		method: 'POST',
		path: '/v2.0/website/featureAreas',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Adds a neighborhood or city to the live website, with text written by AI.',
	},
	'featureAreas.get': {
		method: 'GET',
		path: '/v2.0/website/featureAreas/{featureAreaId}',
		query: [],
		riskLevel: 'read',
		description:
			'One Feature Area with its location, generated intro / detail / FAQ content and its sub-pages.',
	},
	'featureAreas.listPages': {
		method: 'GET',
		path: '/v2.0/website/featureAreas/{featureAreaId}/pages',
		query: [],
		riskLevel: 'read',
		description:
			'The intro, listing-search and market pages generated for one Feature Area.',
	},
	'websiteAnalytics.getTraffic': {
		method: 'GET',
		path: '/v2.0/website/analytics/traffic/overview',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'Visitors, page views and page views per visitor for the period, each with the change rate against the previous period (the previous value itself is not available yet and is null). Same numbers as the CRM Traffic Report. The period is at most 365 days and defaults to the last 30 days.',
	},
	'websiteAnalytics.getTrafficTrend': {
		method: 'GET',
		path: '/v2.0/website/analytics/traffic/trend',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			"Visitors, page views and page views per visitor for every day of the period, dated in the agent's CRM time zone. The period is at most 365 days and defaults to the last 30 days.",
	},
	'websiteAnalytics.getTrafficByPageType': {
		method: 'GET',
		path: '/v2.0/website/analytics/traffic/by-page-type',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'Page views, visitors and page views per visitor broken down by page type (Home, Listing Detail, …) and traffic source. The period is at most 365 days and defaults to the last 30 days.',
	},
	'websiteAnalytics.getPageViewsByDevice': {
		method: 'GET',
		path: '/v2.0/website/analytics/pageviews/by-device',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'Desktop and mobile page views, their shares and the share change against the previous period. The period is at most 365 days and defaults to the last 30 days.',
	},
	'websiteAnalytics.getVisitorTypes': {
		method: 'GET',
		path: '/v2.0/website/analytics/visitors/type',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'How many visitors were new and how many returning, their shares and how the shares moved against the previous period. The period is at most 365 days and defaults to the last 30 days.',
	},
	'websiteAnalytics.getVisitorsBySource': {
		method: 'GET',
		path: '/v2.0/website/analytics/visitors/by-source',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			"Visitors per channel (Direct, Paid, Search Organic, Social Organic, Email, AI, Other) and each channel's share. The period is at most 365 days and defaults to the last 30 days.",
	},
	'websiteAnalytics.getActivityBySource': {
		method: 'GET',
		path: '/v2.0/website/analytics/activity/by-source',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'Average listing-detail views and listing searches per visitor, overall and per traffic source. The period is at most 365 days and defaults to the last 30 days.',
	},
	'websiteAnalytics.getActivityByHour': {
		method: 'GET',
		path: '/v2.0/website/analytics/activity/by-hour',
		query: ['siteId', 'startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'Visitors for every weekday (0 = Sunday … 6 = Saturday) and hour (0-23), plus the busiest cell. The period is at most 365 days and defaults to the last 30 days.',
	},
	'websiteLeads.list': {
		method: 'GET',
		path: '/v2.0/website/leads',
		query: [
			'siteId',
			'startDate',
			'endDate',
			'inquiryType',
			'keyword',
			'cursor',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Leads that registered on the website in the period, newest registration first: contact details, when and on which page they registered, the source channel (classified like the Traffic Report), their latest inquiry (registration, message, showing request, form submit or valuation, with the listing and message) and their last visit. total counts every registration of the period; leads holds only the ones you can see in the CRM, so a page can hold fewer than limit.',
	},
	'websiteLeads.listActivities': {
		method: 'GET',
		path: '/v2.0/website/leads/{leadId}/activities',
		query: ['siteId', 'startDate', 'endDate', 'type', 'cursor', 'limit'],
		riskLevel: 'read',
		description:
			"One lead's activity on the website in the period, newest first: listings viewed and favorited, searches and saved searches, showing requests, messages, form submits, valuation and seller requests, and registrations.",
	},
	'websitePages.get': {
		method: 'GET',
		path: '/v2.0/website/content/pages/{pageId}',
		query: ['version'],
		riskLevel: 'read',
		description:
			"One published page of your primary website with the list of its modules from top to bottom: each module's index, name (its type), theme, title and size in characters. baseHash identifies this version of the page's content and changes whenever any module changes.",
	},
	'websitePages.getModule': {
		method: 'GET',
		path: '/v2.0/website/content/pages/{pageId}/modules/{index}',
		query: ['fields', 'version'],
		riskLevel: 'read',
		description:
			'One module of a published page, by its index in Page content. Without fields the whole module is returned in module, with every string longer than 1500 characters (custom HTML, CSS) and the translation block replaced by a placeholder; elided lists what was left out and how long it is.',
	},
	'websitePages.create': {
		method: 'POST',
		path: '/v2.0/website/content/pages',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Creates a page in the draft from a template. See websiteDraft.listTemplates.',
	},
	'websitePages.edit': {
		method: 'POST',
		path: '/v2.0/website/content/pages/{pageId}/edit',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Applies up to 20 edits to a page in the draft. Nothing is live until websiteDraft.publish.',
	},
	'websitePages.rename': {
		method: 'POST',
		path: '/v2.0/website/content/pages/{pageId}/rename',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			"Changes a page's name in the draft, and the name of the navigation items that link to it. The page's address stays.",
	},
	'websitePages.duplicate': {
		method: 'POST',
		path: '/v2.0/website/content/pages/{pageId}/duplicate',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Copies a page into a new page in the draft. A copy of a landing page is live at once.',
	},
	'websitePages.delete': {
		method: 'POST',
		path: '/v2.0/website/content/pages/{pageId}/delete',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deletes a page in the draft. A landing page is deleted from the live website at once, for good.',
	},
	'websitePages.updateCode': {
		method: 'POST',
		path: '/v2.0/website/content/pages/{pageId}/code',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Sets the CSS or JavaScript of one page. Each replaces the whole stylesheet or script. A landing page changes at once.',
	},
	'websitePages.createLandingPage': {
		method: 'POST',
		path: '/v2.0/website/content/landing-pages',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description: 'Creates a landing page that is live at its address at once.',
	},
	'websiteDraft.listTemplates': {
		method: 'GET',
		path: '/v2.0/website/content/templates',
		query: [],
		riskLevel: 'read',
		description:
			"What a page can be created from on your website. pageTemplates are the ordinary pages: template is the key to pass, defaultUrl the address the template suggests, themes the styles the page comes in (the names of the designs that have it) and defaultTheme the one used when none is chosen, which is the site's own design where it has the page. blank is a page with only the header and footer. landingPageTypes are the landing pages, each with what it needs: listingId for a single property or live tour page, listingSource for a multi property page, areaId for a feature area page.",
	},
	'websiteDraft.listGuides': {
		method: 'GET',
		path: '/v2.0/website/content/docs',
		query: [],
		riskLevel: 'read',
		description:
			'What there is to read before writing to a page: guides (how to write a custom code block, where to make a change) and modules, every page module with a summary, its variants (styles) and addBlock, true for the modules the Lofty editor offers to every user in its Add Block panel.',
	},
	'websiteDraft.getGuide': {
		method: 'GET',
		path: '/v2.0/website/content/docs/{module}/{doc}',
		query: [],
		riskLevel: 'read',
		description: 'Returns one of the guides on writing website content.',
	},
	'websiteDraft.get': {
		method: 'GET',
		path: '/v2.0/website/content/draft',
		query: [],
		riskLevel: 'read',
		description:
			'What is waiting to be published: the pages the draft changes, creates or deletes, each with a previewUrl, plus a previewUrl of the home page and the cmsEditUrl that opens the draft in the CMS editor. globals names the site level parts the draft changes, such as menu. pages and globals are empty when nothing is waiting.',
	},
	'websiteDraft.publish': {
		method: 'POST',
		path: '/v2.0/website/content/draft/publish',
		query: [],
		riskLevel: 'destructive',
		description:
			'Puts every change in the draft live at once. There is no way to publish a single page. A team website passes the change on to the sites of its members.',
	},
	'websiteDraft.discard': {
		method: 'POST',
		path: '/v2.0/website/content/draft/discard',
		query: [],
		riskLevel: 'destructive',
		description: 'Throws away every unpublished change in the draft.',
	},
	'websiteDraft.getTheme': {
		method: 'GET',
		path: '/v2.0/website/content/site/theme',
		query: [],
		riskLevel: 'read',
		description:
			'The theme of your website as the draft has it: vars are the colour and size variables that can be set, known says what each is for, and fonts names the font in use for title, paragraph and button.',
	},
	'websiteDraft.updateTheme': {
		method: 'POST',
		path: '/v2.0/website/content/site/theme',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Changes the theme in the draft. vars sets colour and size variables, only the ones known lists. fontStyle sets one font family for headings, body text and buttons at once; paragraphFont sets a family for the body text; titleFont and buttonFont set a single font by its full name.',
	},
	'websiteDraft.listFonts': {
		method: 'GET',
		path: '/v2.0/website/content/site/fonts',
		query: [],
		riskLevel: 'read',
		description:
			"The font families your website can use - the platform's and the ones uploaded for it - each with the fonts it gives headings, body text and buttons when chosen as the font style, and its single fonts by full name.",
	},
	'websiteDraft.getPart': {
		method: 'GET',
		path: '/v2.0/website/content/site/parts/{source}',
		query: [],
		riskLevel: 'read',
		description:
			"The header, the footer, the logo or the navigation menu of your website, as the draft has it (the live one where the draft did not change it). data is the part's settings; baseHash identifies this version and goes back with an edit.",
	},
	'websiteDraft.editPart': {
		method: 'POST',
		path: '/v2.0/website/content/site/parts/{source}/edit',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Changes fields of the header, the footer or the logo in the draft: data holds only the fields to change (objects merge, arrays and plain values are replaced whole) and unset the dot paths to remove. A field that is a reference to another part cannot be written.',
	},
	'websiteDraft.editMenu': {
		method: 'POST',
		path: '/v2.0/website/content/site/menu/edit',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Changes the navigation menu in the draft, one operation after another.',
	},
	'websiteDraft.getCode': {
		method: 'GET',
		path: '/v2.0/website/content/site/code',
		query: [],
		riskLevel: 'read',
		description:
			'The JavaScript and the stylesheet that run on every page of your website, as the draft has them.',
	},
	'websiteDraft.replaceCode': {
		method: 'POST',
		path: '/v2.0/website/content/site/code',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Replaces the JavaScript or stylesheet that runs on every page, in the draft. Read it first with websiteDraft.getCode and send it back with your change.',
	},
	'blogPosts.list': {
		method: 'GET',
		path: '/v2.0/website/blog/posts',
		query: ['status', 'keyword', 'page', 'size'],
		riskLevel: 'read',
		description:
			"The website's posts, newest first, without their content: postId, title, slug, status (draft, published, scheduled), the live url of a published post, publishedAt or scheduledAt, updatedAt, category names and cmsEditUrl, the CMS Blog page opened on the post.",
	},
	'blogPosts.get': {
		method: 'GET',
		path: '/v2.0/website/blog/posts/{postId}',
		query: [],
		riskLevel: 'read',
		description:
			'One post in full: the list fields plus content (HTML), author, featuredImage, imageAltText, showFeatureImage, seoTitle, seoDescription and seoKeyword.',
	},
	'blogPosts.listCategories': {
		method: 'GET',
		path: '/v2.0/website/blog/categories',
		query: [],
		riskLevel: 'read',
		description: 'Lists the blog categories.',
	},
	'blogPosts.saveDraft': {
		method: 'POST',
		path: '/v2.0/website/blog/posts',
		query: [],
		body: true,
		riskLevel: 'write',
		description:
			'Creates a blog post as a draft. Use blogPosts.edit to change a post, and blogPosts.publish to put it live.',
	},
	'blogPosts.unpublish': {
		method: 'POST',
		path: '/v2.0/website/blog/posts/{postId}/unpublish',
		query: [],
		riskLevel: 'destructive',
		description:
			'Takes a post off the website: a published post goes back to draft, a scheduled one loses its schedule. A draft is refused (422001).',
	},
	'blogPosts.delete': {
		method: 'POST',
		path: '/v2.0/website/blog/posts/{postId}/delete',
		query: [],
		riskLevel: 'destructive',
		description:
			'Moves a post to the CMS trash, off the website, and frees its address.',
	},
	'websiteBuild.getStatus': {
		method: 'GET',
		path: '/v2.0/website/build',
		query: ['target'],
		riskLevel: 'read',
		description:
			'Without target: everything you may build a website for, as a list of BuildTarget - each existing website on a Full Website or Hyperlocal Website package (a build takes it down and replaces it), and new when a purchased package has no website yet.',
	},
	'websiteBuild.listTemplates': {
		method: 'GET',
		path: '/v2.0/website/build/templates',
		query: ['target', 'style'],
		riskLevel: 'read',
		description:
			"The website templates the target may be built with: Lofty's default templates and the team's own (custom). The three Hyperlocal-only templates are listed only for a Hyperlocal Website target. Returns a list of BuildTemplate.",
	},
	'websiteBuild.getUpgrade': {
		method: 'GET',
		path: '/v2.0/website/build/upgrade',
		query: ['target'],
		riskLevel: 'read',
		description:
			"What you need before the website can be changed - its content, its pages' SEO, its feature areas, or building one. status is ready when nothing is missing; upgrade when the website is on the Full Website package and can be upgraded; purchase when you has no package that can be changed here; not_offered when the Hyperlocal Website is not sold to your team; needs_permission when only the Edit Own Website permission is missing; use_other when this one cannot be changed but you holds the Hyperlocal Website on another website or package, listed in usable - nothing needs to be bought.",
	},
	'websiteBuild.preview': {
		method: 'GET',
		path: '/v2.0/website/build/preview',
		query: ['target', 'templateId'],
		riskLevel: 'read',
		description:
			"Runs every check Start a build runs and starts nothing: the package (403004), the edit permission (403003), that a profile exists and that templateId is one of the target's templates.",
	},
	'websiteBuild.collectProfile': {
		method: 'POST',
		path: '/v2.0/website/build/profile/collect',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Starts collecting the public profile of the agent for a website build. Follow it with websiteBuild.getStatus.',
	},
	'websiteBuild.updateProfile': {
		method: 'POST',
		path: '/v2.0/website/build/profile/update',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Changes the profile used for a website build. For a company owner, the company name and logo in the CRM change too.',
	},
	'websiteBuild.start': {
		method: 'POST',
		path: '/v2.0/website/build/start',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Builds a new website from the profile. An existing website is taken down and replaced, so check websiteBuild.preview first.',
	},
	'leads.createAndWelcome': {
		method: 'POST',
		path: '/v1.0/leads',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Creates a lead and can email them. welcomeEmail sends the welcome email, and leadAlert tells the agent about the new lead.',
	},
	'leads.replaceTags': {
		method: 'PUT',
		path: '/v1.0/leads/{leadId}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Replaces every tag of a lead with the ones you send. clearAllTags removes them all.',
	},
	'leads.updateAndMerge': {
		method: 'PUT',
		path: '/v1.0/leads/{leadId}',
		query: [],
		body: true,
		fixed: { deduplicate: 'true' },
		riskLevel: 'destructive',
		description:
			'Updates a lead and then merges duplicates. If another lead in the team shares its email after the update, this lead is merged into that one and this lead is deleted.',
	},
	'leads.setVisibility': {
		method: 'PUT',
		path: '/v1.0/leads/{leadId}',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Changes who can see a lead. ownershipScope TEAM shows it to everyone in the account, OFFICE to one office and PERSONAL to one agent. isHidden hides it.',
	},
	'blogPosts.edit': {
		method: 'POST',
		path: '/v2.0/website/blog/posts',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description:
			'Changes a blog post. Only the fields you send change. A post that is already live shows the new text at once.',
	},
	'blogPosts.publish': {
		method: 'POST',
		path: '/v2.0/website/blog/posts',
		query: [],
		body: true,
		riskLevel: 'destructive',
		description: 'Publishes a blog post now, or schedules it with publishAt.',
	},
} as const;
