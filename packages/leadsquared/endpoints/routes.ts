export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** The reference gives no shape for the reply, or only a sentence. A record, a list, a
	 * blank body or a sentence that says it worked is a finished change. With tells, the
	 * sentence has to be there. */
	open?: true;
	/** Only the status of the answer is documented. Any answer is a finished change, unless
	 * it names an error. */
	anyAnswer?: true;
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** The reply has a row for each record that was sent, and tells names fields of a row. */
	rows?: true;
	/** A finished change answers with at least one of these fields, such as data.id. */
	tells?: readonly string[];
	/** A finished change answers with all of these fields. */
	shows?: readonly string[];
	/** Fields of the request, and where the reply repeats them. Another value there means
	 * that something else was saved. */
	repeats?: Readonly<Record<string, string>>;
	/** What a finished change leaves in these fields of the reply. */
	becomes?: Readonly<Record<string, readonly (string | number | boolean)[]>>;
	/** What to do when the reply shows something else than was asked for. */
	advice?: string;
	/** The field that holds the record in some replies. */
	frame?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/Authentication.svc/UserByAccessKey.Get',
		query: [],
		riskLevel: 'read',
		description:
			'Read which user and organisation the keys belong to, with the hosts of the account.',
		hide: ['PassPhrase', 'SessionId', 'TokenId'],
	},
	'account.countDueTasks': {
		method: 'GET',
		path: '/Task.svc/Reminder.Get',
		query: [],
		riskLevel: 'read',
		description: 'Count the tasks that are due in the next 15 minutes.',
	},
	'leads.search': {
		method: 'POST',
		path: '/LeadManagement.svc/Leads.Get',
		query: [],
		riskLevel: 'read',
		description:
			'Search leads by one field, such as everybody created after a day or with a last name.',
	},
	'leads.quickSearch': {
		method: 'GET',
		path: '/LeadManagement.svc/Leads.GetByQuickSearch',
		query: ['key'],
		riskLevel: 'read',
		description:
			'Search leads by a word in the fields that quick search covers, such as name, email and phone.',
	},
	'leads.get': {
		method: 'GET',
		path: '/LeadManagement.svc/Leads.GetById',
		query: ['lead_id'],
		riskLevel: 'read',
		description:
			'Read one lead with all its fields. An empty list means that there is none with this ID.',
		rename: { lead_id: 'id' },
	},
	'leads.getByEmail': {
		method: 'GET',
		path: '/LeadManagement.svc/Leads.GetByEmailaddress',
		query: ['email'],
		riskLevel: 'read',
		description: 'Find a lead by email address.',
		rename: { email: 'emailaddress' },
	},
	'leads.getByPhone': {
		method: 'GET',
		path: '/LeadManagement.svc/RetrieveLeadByPhoneNumber',
		query: ['phone'],
		riskLevel: 'read',
		description: 'Find a lead by phone number.',
	},
	'leads.listModified': {
		method: 'POST',
		path: '/LeadManagement.svc/Leads.RecentlyModified',
		query: [],
		riskLevel: 'read',
		description:
			'List the leads that were changed between two moments. One call returns 5,000 at most.',
	},
	'leads.listByIds': {
		method: 'POST',
		path: '/LeadManagement.svc/Leads/Retrieve/ByIds',
		query: [],
		riskLevel: 'read',
		description: 'Read up to 10,000 leads by their IDs.',
	},
	'leads.listFields': {
		method: 'GET',
		path: '/LeadManagement.svc/LeadsMetaData.Get',
		query: ['schema_name'],
		riskLevel: 'read',
		description:
			'List the fields that a lead can have, with their schema names, types and choices. All other lead operations take these names.',
		rename: { schema_name: 'schemaName' },
	},
	'leads.getOwner': {
		method: 'GET',
		path: '/LeadManagement.svc/LeadOwner.Get',
		query: ['field', 'value'],
		riskLevel: 'read',
		description: 'Read who owns a lead.',
		rename: { field: 'LeadIdentifier' },
	},
	'leads.create': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead.Create',
		query: [],
		riskLevel: 'write',
		description:
			'Create a lead. Email and phone are unique, so LeadSquared refuses a second lead with the same one. LeadType can be set only once. The account can hand new leads to users by itself. The automations and webhooks of the account can start on it and message people.',
		tells: ['Message.Id'],
	},
	'leads.capture': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead.Capture',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a lead, or overwrite the fields of the one that has the same email or phone. SearchBy names another field to match on. The reply says in IsCreated which of the two happened. The automations and webhooks of the account can start on it and message people.',
		tells: ['Message.Id'],
	},
	'leads.update': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead.Update',
		query: ['lead_id'],
		riskLevel: 'write',
		description:
			'Change fields of a lead. Fields you leave out stay. Stage, consent, mailing preferences and object type change with leads.updateSettings. LeadSquared starts no automation, webhook or rule of the account for a change that comes in this way.',
		rename: { lead_id: 'leadId' },
		tells: ['Status'],
	},
	'leads.updateSettings': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead.Update',
		query: ['lead_id', 'start_automations'],
		riskLevel: 'destructive',
		description:
			'Change the stage of a lead, whether they get emails, calls and texts (DoNotEmail, DoNotCall, MailingPreferences), or their object type. Allow messages only when they agreed. LeadType can be changed only once. LeadSquared starts automations for this change only when you say so with start_automations: a new stage can then send the lead messages.',
		rename: { lead_id: 'leadId', start_automations: 'postUpdatedLead' },
		tells: ['Status'],
	},
	'leads.createMany': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead/Bulk/Create',
		query: [],
		riskLevel: 'write',
		description:
			'Create up to 50 leads. Read every row of the reply: LeadCreated false means that this lead was not created. RowNumber is its place in your list, from 1. Do not send the whole list again: the other leads exist by then. The automations and webhooks of the account can start on it and message people.',
		rows: true,
		tells: ['LeadId', 'LeadCreated'],
	},
	'leads.updateMany': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead/Bulk/Update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the same field to the same value on up to 50 leads. It can also be the stage or whether they get messages: allow those only when they agreed. Automations start on it only when LeadSquared support has switched that on for the account.',
		tells: ['Status'],
	},
	'leads.merge': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead.Merge',
		query: ['master_lead_id', 'child_lead_id'],
		riskLevel: 'destructive',
		description:
			'Merge one lead into another. The master keeps its field values and gets the history of the other one, which is gone afterwards. It cannot be undone.',
		rename: { master_lead_id: 'masterId', child_lead_id: 'childId' },
		tells: ['Status'],
	},
	'leads.reset': {
		method: 'POST',
		path: '/LeadManagement.svc/Lead.Reset',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete activities, tasks, notes or history of a lead for good. It takes only what you name. LeadSquared does it later, so the reply says only that it is queued.',
		tells: ['Status'],
	},
	'leads.delete': {
		method: 'GET',
		path: '/LeadManagement.svc/Lead/Delete/ById',
		query: ['lead_id'],
		riskLevel: 'destructive',
		description:
			'Delete a lead for good, with all its opportunities, activities, tasks and files. LeadSquared cannot bring it back. It works only after LeadSquared support has switched it on for the account.',
		rename: { lead_id: 'leadId' },
		tells: ['Status'],
	},
	'leads.markInvalid': {
		method: 'POST',
		path: '/LeadManagement.svc/MarkEmailInvalid',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark the email address of a lead as invalid. They get no email any more.',
		tells: ['Status'],
	},
	'leads.markValid': {
		method: 'POST',
		path: '/LeadManagement.svc/MarkEmailValid',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark the email address of a lead as valid again. Campaigns reach them again.',
		tells: ['Status'],
	},
	'leads.createField': {
		method: 'POST',
		path: '/LeadManagement.svc/CreateLeadField',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a custom field for leads. Its schema name is mx_ and the name with underscores. The API has no way to delete it.',
		tells: ['Message.Id'],
	},
	'leads.listTasks': {
		method: 'GET',
		path: '/LeadManagement.svc/RetrieveTaskByLeadId',
		query: ['lead_id'],
		riskLevel: 'read',
		description: 'List the tasks of a lead.',
		rename: { lead_id: 'leadId' },
	},
	'notes.list': {
		method: 'POST',
		path: '/LeadManagement.svc/RetrieveNote',
		query: [],
		riskLevel: 'read',
		description: 'List the notes on a lead, or read one of them with Id.',
	},
	'notes.create': {
		method: 'POST',
		path: '/LeadManagement.svc/CreateNote',
		query: [],
		riskLevel: 'write',
		description:
			'Add a note to a lead. AttachmentName is the address of a file that is online already.',
		tells: ['Message.Id'],
	},
	'notes.update': {
		method: 'POST',
		path: '/LeadManagement.svc/UpdateNote',
		query: [],
		riskLevel: 'write',
		description: 'Change the text or the attachment of a note.',
		tells: ['Status'],
	},
	'notes.delete': {
		method: 'GET',
		path: '/LeadManagement.svc/DeleteNote',
		query: ['lead_id', 'note_id'],
		riskLevel: 'destructive',
		description: 'Delete a note of a lead.',
		rename: { lead_id: 'prospectId', note_id: 'noteId' },
		tells: ['Status'],
	},
	'lists.list': {
		method: 'GET',
		path: '/LeadManagement.svc/Lists.Get',
		query: ['page', 'type', 'search'],
		riskLevel: 'read',
		description: 'List the lead lists, with how many leads each has.',
		rename: { page: 'PageIndex', type: 'ListType', search: 'SearchText' },
	},
	'lists.listLeads': {
		method: 'POST',
		path: '/LeadManagement.svc/Leads/Retrieve/BySearchParameter',
		query: [],
		riskLevel: 'read',
		description: 'List the leads in a list with the fields you choose.',
	},
	'lists.countLeads': {
		method: 'GET',
		path: '/LeadSegmentation.svc/List/Retrieve/MemberCount',
		query: ['list_id'],
		riskLevel: 'read',
		description: 'Count the leads in a list.',
		rename: { list_id: 'listId' },
	},
	'lists.listForLead': {
		method: 'GET',
		path: '/LeadSegmentation.svc/Lists.GetByLeadId',
		query: ['lead_id'],
		riskLevel: 'read',
		description: 'List the lists that a lead is in.',
		rename: { lead_id: 'leadId' },
	},
	'lists.hasLead': {
		method: 'GET',
		path: '/LeadManagement.svc/List.CheckLead',
		query: ['list_id', 'lead_id'],
		riskLevel: 'read',
		description: 'Check whether a lead is in a list.',
		rename: { list_id: 'listId', lead_id: 'leadId' },
	},
	'lists.create': {
		method: 'POST',
		path: '/LeadSegmentation.svc/CreateEmptyList',
		query: [],
		riskLevel: 'write',
		description: 'Create an empty static list.',
		tells: ['Message.Id'],
	},
	'lists.addLeads': {
		method: 'POST',
		path: '/LeadSegmentation.svc/AddLeadsToStaticList',
		query: [],
		riskLevel: 'write',
		description:
			'Add leads to a static list. A lead that is in it already is not added twice. A campaign that is planned for the list goes to them too, and an automation of the account can start on it, for example one that sends them emails.',
		tells: ['Status'],
	},
	'lists.removeLead': {
		method: 'GET',
		path: '/LeadSegmentation.svc/RemoveLeadFromStaticList',
		query: ['list_id', 'lead_id'],
		riskLevel: 'write',
		description:
			'Take one lead out of a static list. The lead stays in LeadSquared.',
		rename: { list_id: 'ListId', lead_id: 'LeadId' },
		tells: ['Status'],
	},
	'lists.empty': {
		method: 'GET',
		path: '/LeadSegmentation.svc/Lists/EmptyStaticList',
		query: ['list_id'],
		riskLevel: 'destructive',
		description:
			'Take all leads out of a static list. The leads stay in LeadSquared.',
		rename: { list_id: 'ListId' },
		tells: ['Message.Id'],
	},
	'activities.listTypes': {
		method: 'GET',
		path: '/ProspectActivity.svc/ActivityTypes.Get',
		query: [],
		riskLevel: 'read',
		description:
			'List the activity types of the account with their codes. The other activity operations take these codes.',
	},
	'activities.getType': {
		method: 'GET',
		path: '/ProspectActivity.svc/CustomActivity/GetActivitySetting',
		query: ['code'],
		riskLevel: 'read',
		description: 'Read one activity type with its custom fields.',
	},
	'activities.listForLead': {
		method: 'POST',
		path: '/ProspectActivity.svc/Retrieve',
		query: ['lead_id'],
		riskLevel: 'read',
		description:
			'List the activities of a lead, or only those of one type. Offset is how many to skip and RowCount how many to return.',
		rename: { lead_id: 'leadId' },
	},
	'activities.get': {
		method: 'GET',
		path: '/ProspectActivity.svc/GetActivityDetails',
		query: ['activity_id'],
		riskLevel: 'read',
		description: 'Read one activity with its custom fields.',
		rename: { activity_id: 'activityId' },
	},
	'activities.listByType': {
		method: 'POST',
		path: '/ProspectActivity.svc/CustomActivity/RetrieveByActivityEvent',
		query: [],
		riskLevel: 'read',
		description:
			'List the activities of one type, for all leads, between two moments.',
	},
	'activities.listByDate': {
		method: 'POST',
		path: '/ProspectActivity.svc/RetrieveRecentlyModified',
		query: [],
		riskLevel: 'read',
		description:
			'List all activities on leads and opportunities between two moments.',
	},
	'activities.search': {
		method: 'POST',
		path: '/ProspectActivity.svc/Activity/Retrieve/BySearchParameter',
		query: [],
		riskLevel: 'read',
		description:
			'Search activities of one type with several conditions. AdvancedSearch is JSON text in the form that the activity page of LeadSquared sends.',
	},
	'activities.listChanges': {
		method: 'POST',
		path: '/ProspectActivity.svc/RetrieveActivityChange',
		query: [],
		riskLevel: 'read',
		description:
			'List how activities changed between two moments, with the old and new values.',
	},
	'activities.listAttachments': {
		method: 'GET',
		path: '/ProspectActivity.svc/Attachment/Retrieve',
		query: ['activity_id'],
		riskLevel: 'read',
		description: 'List the files of an activity.',
		rename: { activity_id: 'prospectActivityId' },
	},
	'activities.create': {
		method: 'POST',
		path: '/ProspectActivity.svc/Create',
		query: [],
		riskLevel: 'write',
		description:
			'Record an activity on a lead or one of its opportunities, such as a visit or a demo. The score of its type is added to the lead. The automations and webhooks of the account can start on it and message people.',
		tells: ['Message.Id'],
	},
	'activities.createMany': {
		method: 'POST',
		path: '/ProspectActivity.svc/Bulk/CustomActivity/Add/ByLeadId',
		query: [],
		riskLevel: 'write',
		description:
			'Record up to 25 activities on one or more leads. Read every row of the reply: ActivityCreated false means that this one was not recorded. RowNumber is its place in your list, from 1. Do not send the whole list again: the others are recorded by then. The automations and webhooks of the account can start on it and message people.',
		rows: true,
		tells: ['ProspectActivityId', 'ActivityCreated'],
	},
	'activities.update': {
		method: 'POST',
		path: '/ProspectActivity.svc/CustomActivity/Update',
		query: [],
		riskLevel: 'write',
		description:
			'Change the note or custom fields of an activity. An empty text empties a field. The automations and webhooks of the account can start on it and message people.',
		tells: ['Message.Id'],
	},
	'activities.createType': {
		method: 'POST',
		path: '/ProspectActivity.svc/CreateType',
		query: [],
		riskLevel: 'write',
		description:
			'Create an activity type with up to 50 custom fields. Each activity of it adds Score to the lead.',
		tells: ['Message.Id'],
	},
	'activities.lock': {
		method: 'GET',
		path: '/ProspectActivity.svc/CustomActivity/Lock',
		query: ['activity_id'],
		riskLevel: 'write',
		description:
			'Lock an activity, so that nobody can change or delete it until activities.unlock.',
		rename: { activity_id: 'activityId' },
		tells: ['Message.Id'],
	},
	'activities.unlock': {
		method: 'GET',
		path: '/ProspectActivity.svc/CustomActivity/Unlock',
		query: ['activity_id'],
		riskLevel: 'write',
		description: 'Unlock an activity, so that people can change it again.',
		rename: { activity_id: 'activityId' },
		tells: ['Message.Id'],
	},
	'activities.delete': {
		method: 'GET',
		path: '/ProspectActivity.svc/CustomActivity/DeleteById',
		query: ['activity_id'],
		riskLevel: 'destructive',
		description: 'Delete one custom activity of a lead.',
		rename: { activity_id: 'id' },
		tells: ['Status'],
		shows: ['Message.IsSuccessful'],
		becomes: { 'Message.IsSuccessful': [true] },
	},
	'activities.deleteMany': {
		method: 'POST',
		path: '/ProspectActivity.svc/DeleteActivities',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete the activities of some types from a lead, between two moments. LeadSquared does it later, so the reply says only that it is queued.',
		tells: ['Status'],
	},
	'opportunities.listTypes': {
		method: 'GET',
		path: '/OpportunityManagement.svc/GetOpportunityTypes',
		query: [],
		riskLevel: 'read',
		description: 'List the opportunity types with their codes.',
	},
	'opportunities.getType': {
		method: 'GET',
		path: '/OpportunityManagement.svc/GetOpportunityTypeMetadata',
		query: ['code'],
		riskLevel: 'read',
		description: 'Read the fields of one opportunity type.',
	},
	'opportunities.get': {
		method: 'GET',
		path: '/OpportunityManagement.svc/GetOpportunityDetails',
		query: ['opportunity_id'],
		riskLevel: 'read',
		description: 'Read one opportunity with its fields.',
		rename: { opportunity_id: 'OpportunityId' },
	},
	'opportunities.listForLead': {
		method: 'POST',
		path: '/OpportunityManagement.svc/GetOpportunitiesOfLead',
		query: ['lead_id', 'opportunity_type'],
		riskLevel: 'read',
		description: 'List the opportunities of a lead.',
		rename: { lead_id: 'leadId', opportunity_type: 'opportunityType' },
	},
	'opportunities.listByLeadField': {
		method: 'POST',
		path: '/OpportunityManagement.svc/GetOpportunitiesByUniqueLeadField',
		query: [],
		riskLevel: 'read',
		description:
			'List the opportunities of the lead with this email, phone or other unique field.',
	},
	'opportunities.search': {
		method: 'POST',
		path: '/OpportunityManagement.svc/Retrieve/BySearchParameter',
		query: [],
		riskLevel: 'read',
		description:
			'Search opportunities of one type with several conditions. Only administrators can do this. AdvancedSearch is JSON text in the form that the opportunity page of LeadSquared sends.',
	},
	'opportunities.listActivities': {
		method: 'POST',
		path: '/OpportunityManagement.svc/GetActivitiesOfOpportunity',
		query: ['opportunity_id'],
		riskLevel: 'read',
		description: 'List the activities of an opportunity.',
		rename: { opportunity_id: 'opportunityId' },
	},
	'opportunities.listTasks': {
		method: 'GET',
		path: '/OpportunityManagement.svc/RetrieveTasksByOpportunityId',
		query: ['opportunity_id'],
		riskLevel: 'read',
		description: 'List the tasks of an opportunity.',
		rename: { opportunity_id: 'opportunityId' },
	},
	'opportunities.listLists': {
		method: 'POST',
		path: '/OpportunityManagement.svc/Lists/Opportunities/Retrieve',
		query: [],
		riskLevel: 'read',
		description: 'List the opportunity lists, with how many each has.',
	},
	'opportunities.capture': {
		method: 'POST',
		path: '/OpportunityManagement.svc/Capture',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an opportunity on a lead. A lead that does not exist is created, and one that does is updated with LeadDetails. When LeadSquared takes it for one that exists, it makes no new one: ConflictedOpportunityId names the old one, which changes with OverwriteFields or UpdateEmptyFields. Status 2 in the reply means that the opportunity was saved and something after it failed. The automations and webhooks of the account can start on it and message people.',
		tells: ['CreatedOpportunityId', 'ConflictedOpportunityId'],
		becomes: { Status: [0, 2] },
		advice:
			'Look at the opportunity {ConflictedOpportunityId|CreatedOpportunityId} with opportunities.get, and at the lead and its activities, before you try again: LeadSquared does not say whether the lead was changed.',
	},
	'opportunities.update': {
		method: 'POST',
		path: '/OpportunityManagement.svc/Update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change fields of an opportunity, also its status, stage and owner. Fields you leave out stay. A new stage or status can start automations that message people.',
		tells: ['Message.Id'],
	},
	'opportunities.updateMany': {
		method: 'POST',
		path: '/OpportunityManagement.svc/Bulk/Update/ByOpportunityId',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change fields of several opportunities, 25 at most. Read every row of the reply: OpportunityUpdated false means that this one was not changed. RowNumber is its place in your list, from 1. The automations and webhooks of the account can start on it and message people.',
		rows: true,
		tells: ['OpportunityUpdated'],
	},
	'opportunities.delete': {
		method: 'GET',
		path: '/OpportunityManagement.svc/Delete',
		query: ['opportunity_id'],
		riskLevel: 'destructive',
		description:
			'Delete an opportunity. It works only for types that allow it.',
		rename: { opportunity_id: 'Id' },
		tells: ['Status'],
		shows: ['Message.IsSuccessful'],
		becomes: { 'Message.IsSuccessful': [true] },
	},
	'tasks.create': {
		method: 'POST',
		path: '/Task.svc/Create',
		query: [],
		riskLevel: 'write',
		description:
			'Create a task or an appointment for a user, on its own, for a lead or for an opportunity. LeadSquared sends its owner no reminder: tasks.createWithReminder does. An automation of the account can start on a new task of a lead and message people.',
		fixed: { NotifyBy: '1000' },
		tells: ['Message.Id'],
	},
	'tasks.createWithReminder': {
		method: 'POST',
		path: '/Task.svc/Create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a task or an appointment, and let LeadSquared email its owner before it is due: Reminder minutes before, or on a day and time before it. An automation of the account can start on a new task of a lead and message people.',
		tells: ['Message.Id'],
	},
	'tasks.update': {
		method: 'POST',
		path: '/Task.svc/Update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a task. NotifyBy 1100 lets LeadSquared email its owner before it is due, 1000 sends nothing. LeadSquared does not say whether fields you leave out stay, so read it first and send all of them.',
		tells: ['Status'],
	},
	'tasks.complete': {
		method: 'GET',
		path: '/Task.svc/MarkComplete',
		query: ['task_id'],
		riskLevel: 'write',
		description:
			'Mark a task as done. The automations and webhooks of the account can start on it and message people.',
		rename: { task_id: 'id' },
		tells: ['Status'],
	},
	'tasks.delete': {
		method: 'GET',
		path: '/Task.svc/Delete',
		query: ['task_id'],
		riskLevel: 'destructive',
		description: 'Delete a task.',
		rename: { task_id: 'id' },
		tells: ['Status'],
	},
	'tasks.get': {
		method: 'GET',
		path: '/Task.svc/Retrieve.GetById',
		query: ['task_id'],
		riskLevel: 'read',
		description: 'Read one task.',
		rename: { task_id: 'id' },
	},
	'tasks.list': {
		method: 'POST',
		path: '/Task.svc/Retrieve',
		query: [],
		riskLevel: 'read',
		description:
			'List the tasks of a user. StatusCode 0 returns the open ones and 1 the completed ones.',
	},
	'tasks.listTypes': {
		method: 'GET',
		path: '/Task.svc/RetrieveTaskType',
		query: [],
		riskLevel: 'read',
		description: 'List the task types.',
	},
	'tasks.listAppointments': {
		method: 'POST',
		path: '/Task.svc/RetrieveAppointments/ByUserId',
		query: [],
		riskLevel: 'read',
		description:
			'List the appointments of users in a period of up to 100 days.',
	},
	'tasks.listTodos': {
		method: 'POST',
		path: '/Task.svc/RetrieveToDos/ByUserId',
		query: [],
		riskLevel: 'read',
		description: 'List the to-dos of users in a period of up to 100 days.',
	},
	'tasks.listFreeSlots': {
		method: 'POST',
		path: '/Task.svc/RetrieveAvailableSlots/ByUserId',
		query: [],
		riskLevel: 'read',
		description:
			'List when users are free in a period of up to 100 days. The times are in the zone of each user.',
	},
	'tasks.cancelAppointments': {
		method: 'POST',
		path: '/Task.svc/BulkCancelAppointment',
		query: [],
		riskLevel: 'destructive',
		description: 'Cancel appointments.',
		tells: ['Message.Id'],
		shows: ['Message.IsSuccessful'],
		becomes: { 'Message.IsSuccessful': [true] },
	},
	'sales.create': {
		method: 'POST',
		path: '/SalesActivity.svc/Create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a sale to a lead. It charges nobody. With the status Won LeadSquared can make the lead a customer, which can start automations.',
		tells: ['Message.Id'],
	},
	'sales.update': {
		method: 'POST',
		path: '/SalesActivity.svc/Update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded sale. Send the whole sale: LeadSquared does not say whether fields you leave out stay.',
		tells: ['Status'],
	},
	'sales.cancel': {
		method: 'POST',
		path: '/SalesActivity.svc/Cancel',
		query: [],
		riskLevel: 'destructive',
		description: 'Cancel a recorded sale.',
		tells: ['Message.Id'],
	},
	'sales.get': {
		method: 'GET',
		path: '/SalesActivity.svc/RetrieveActivity',
		query: ['activity_id'],
		riskLevel: 'read',
		description: 'Read one recorded sale.',
		rename: { activity_id: 'activityId' },
	},
	'sales.listForLead': {
		method: 'GET',
		path: '/SalesActivity.svc/RetrieveByLeadId',
		query: ['lead_id'],
		riskLevel: 'read',
		description: 'List the sales to a lead.',
		rename: { lead_id: 'leadId' },
	},
	'sales.getSettings': {
		method: 'GET',
		path: '/SalesActivity.svc/RetrieveSetting',
		query: [],
		riskLevel: 'read',
		description:
			'Read how sales are set up: currency, custom fields, and whether a sale makes a lead a customer.',
	},
	'products.list': {
		method: 'POST',
		path: '/SalesActivity.svc/RetrieveProducts',
		query: [],
		riskLevel: 'read',
		description: 'List the products, and search them by name.',
	},
	'products.create': {
		method: 'POST',
		path: '/SalesActivity.svc/CreateProduct',
		query: [],
		riskLevel: 'write',
		description: 'Create a product.',
		tells: ['Message.Id'],
	},
	'products.update': {
		method: 'POST',
		path: '/SalesActivity.svc/UpdateProduct',
		query: [],
		riskLevel: 'write',
		description: 'Change a product.',
		tells: ['Status'],
	},
	'products.delete': {
		method: 'GET',
		path: '/SalesActivity.svc/DeleteProduct',
		query: ['product_id'],
		riskLevel: 'destructive',
		description: 'Delete a product.',
		rename: { product_id: 'id' },
		tells: ['Status'],
	},
	'accounts.search': {
		method: 'POST',
		path: '/CompanyManagement.svc/Company.Get',
		query: [],
		riskLevel: 'read',
		description:
			'List and search the accounts of one type. LeadSquared calls the companies behind leads accounts.',
	},
	'accounts.create': {
		method: 'POST',
		path: '/CompanyManagement.svc/Company.Create',
		query: [],
		riskLevel: 'write',
		description:
			'Create an account. CompanyName is needed. The automations and webhooks of the account can start on it and message people.',
		tells: ['Message.Id'],
	},
	'accounts.update': {
		method: 'POST',
		path: '/CompanyManagement.svc/Company.Update',
		query: ['account_id'],
		riskLevel: 'write',
		description:
			'Change fields of an account. Fields you leave out stay. The automations and webhooks of the account can start on it and message people.',
		rename: { account_id: 'companyId' },
		tells: ['Status'],
	},
	'accounts.delete': {
		method: 'GET',
		path: '/CompanyManagement.svc/Company.Delete',
		query: ['account_id', 'with_leads'],
		riskLevel: 'destructive',
		description:
			'Delete an account. with_leads true also deletes all its leads for good, false only takes the leads out of it.',
		rename: { account_id: 'companyId', with_leads: 'withLeadDelete' },
		tells: ['Status'],
	},
	'accounts.listActivities': {
		method: 'POST',
		path: '/CompanyActivity.svc/Retrieve',
		query: ['account_id'],
		riskLevel: 'read',
		description: 'List the activities on an account between two moments.',
		rename: { account_id: 'companyId' },
	},
	'accounts.addActivity': {
		method: 'POST',
		path: '/CompanyActivity.svc/Create',
		query: [],
		riskLevel: 'write',
		description:
			'Record an activity on an account. The automations and webhooks of the account can start on it and message people.',
		tells: ['Message.Id'],
	},
	'users.list': {
		method: 'GET',
		path: '/UserManagement.svc/Users.Get',
		query: [],
		riskLevel: 'read',
		description: 'List the users. StatusCode 0 is active, 1 is not.',
	},
	'users.get': {
		method: 'GET',
		path: '/UserManagement.svc/User/Retrieve/ByUserId',
		query: ['user_id'],
		riskLevel: 'read',
		description: 'Read one user with custom fields.',
		rename: { user_id: 'userId' },
	},
	'users.getByEmail': {
		method: 'GET',
		path: '/UserManagement.svc/User/Retrieve/ByEmailAddress',
		query: ['email'],
		riskLevel: 'read',
		description: 'Find a user by email address.',
		rename: { email: 'emailAddress' },
	},
	'users.search': {
		method: 'POST',
		path: '/UserManagement.svc/User/AdvancedSearch',
		query: [],
		riskLevel: 'read',
		description: 'Search users with several conditions.',
	},
	'users.listReports': {
		method: 'GET',
		path: '/UserManagement.svc/ReportingHierarchy/RetrieveAllReportingUsers',
		query: ['user_id'],
		riskLevel: 'read',
		description: 'List the IDs of everybody who reports to a manager.',
		rename: { user_id: 'UserId' },
	},
	'users.create': {
		method: 'POST',
		path: '/UserManagement.svc/User/Create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a user who can sign in to LeadSquared. It can take a paid seat. LeadSquared does not say whether it emails them. A password is left out here: the user sets it in LeadSquared.',
		tells: ['Message.Id'],
	},
	'users.activate': {
		method: 'GET',
		path: '/UserManagement.svc/User/Activate',
		query: ['user_id'],
		riskLevel: 'destructive',
		description: 'Let a user sign in again. It can take a paid seat.',
		rename: { user_id: 'userId' },
		tells: ['Status'],
	},
	'users.deactivate': {
		method: 'GET',
		path: '/UserManagement.svc/User/Deactivate',
		query: ['user_id'],
		riskLevel: 'destructive',
		description:
			'Stop a user from signing in. Their API keys stop too, also the ones of this connection when they are the same user.',
		rename: { user_id: 'userId' },
		tells: ['Status'],
	},
	'users.notify': {
		method: 'POST',
		path: '/UserManagement.svc/NotifyUsers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email users of the account, by address or by role. A role reaches everybody who has it.',
		tells: ['Status'],
	},
	'teams.list': {
		method: 'GET',
		path: '/TeamManagement.svc/Retrieve',
		query: ['hierarchical'],
		riskLevel: 'read',
		description: 'List the teams.',
		rename: { hierarchical: 'getHierarchical' },
	},
	'salesGroups.list': {
		method: 'GET',
		path: '/UserGroup.svc/Retrieve',
		query: ['user_id'],
		riskLevel: 'read',
		description: 'List the sales groups, or those of one user.',
		rename: { user_id: 'UserId' },
	},
	'salesGroups.listUsers': {
		method: 'GET',
		path: '/UserGroup.svc/RetrieveUsers',
		query: ['group_id'],
		riskLevel: 'read',
		description:
			'List the users of a sales group and what they may see and change.',
		rename: { group_id: 'GroupId' },
	},
	'emails.sendToLead': {
		method: 'POST',
		path: '/EmailMarketing.svc/SendEmailToLead',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email one lead, at once or at a set time. LeadSquared also sends it to the addresses in the custom email fields of the lead, which can belong to a parent or a guarantor: RecipientEmailFields says which field it goes to.',
		tells: ['ID'],
	},
	'emails.sendCampaign': {
		method: 'POST',
		path: '/EmailMarketing.svc/SendCampaignToList',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an email campaign to everybody in a list, at a set time or at once. Check the size of the list first with lists.countLeads. The API has no way to stop it. One that is planned for later can be cancelled in LeadSquared.',
		tells: ['ID'],
	},
	'emails.listSent': {
		method: 'POST',
		path: '/EmailMarketing.svc/RetrieveSentEmails',
		query: [],
		riskLevel: 'read',
		description:
			'List the emails that were sent, opened, clicked or bounced between two moments.',
	},
	'emails.listCampaignStats': {
		method: 'POST',
		path: '/EmailMarketing.svc/RetrieveCampaignStatistics',
		query: [],
		riskLevel: 'read',
		description:
			'Read the results of the campaigns that were sent between two moments.',
	},
	'emails.getTemplate': {
		method: 'GET',
		path: '/EmailLibrary.svc/Retrieve.GetById',
		query: ['template_id'],
		riskLevel: 'read',
		description: 'Read one email template with its text.',
		rename: { template_id: 'id' },
	},
	'emails.createTemplate': {
		method: 'POST',
		path: '/EmailLibrary.svc/Create',
		query: [],
		riskLevel: 'write',
		description: 'Create an email template. It sends nothing.',
		tells: ['Message.Id'],
	},
	'landingPages.list': {
		method: 'POST',
		path: '/LandingPage.svc/Retrieve',
		query: [],
		riskLevel: 'read',
		description: 'Search the landing pages by name, status or maker.',
	},
	'webhooks.list': {
		method: 'POST',
		path: '/Webhook.svc/Retrieve',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks. Of each address only the host shows, and headers are left out.',
		maskUrls: ['Response.*.URL'],
		hide: ['Response.*.CustomHeaders'],
	},
	'webhooks.create': {
		method: 'POST',
		path: '/Webhook.svc/Create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send one kind of event to an address from now on, with the data of the lead or opportunity.',
		tells: ['Message.Id'],
	},
	'webhooks.update': {
		method: 'POST',
		path: '/Webhook.svc/Update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a webhook. Send the whole webhook, also its full address and all its headers: webhooks.list hides both, so you need them from elsewhere. Events go to the new address at once.',
		tells: ['Status'],
	},
	'webhooks.delete': {
		method: 'GET',
		path: '/Webhook.svc/Delete',
		query: ['webhook_id'],
		riskLevel: 'destructive',
		description: 'Delete a webhook. The tool behind it gets no more events.',
		rename: { webhook_id: 'webhookId' },
		tells: ['Status'],
	},
} as const satisfies Record<string, Route>;
