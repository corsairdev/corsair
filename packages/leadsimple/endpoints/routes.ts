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
		path: '/info/account',
		query: [],
		riskLevel: 'read',
		description: 'Read which LeadSimple account this key belongs to.',
	},
	'account.getUser': {
		method: 'GET',
		path: '/info/user',
		query: [],
		riskLevel: 'read',
		description: 'Read which user this key belongs to.',
	},
	'accounts.list': {
		method: 'GET',
		path: '/accounts',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the company accounts of an enterprise. Only enterprise keys can do this.',
	},
	'accounts.get': {
		method: 'GET',
		path: '/accounts/{account_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one company account of an enterprise. Only enterprise keys can do this.',
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['page', 'per_page', 'search'],
		riskLevel: 'read',
		description:
			'List the users of the account, and search them by name or email.',
	},
	'deals.list': {
		method: 'GET',
		path: '/deals',
		query: [
			'page',
			'per_page',
			'pipeline_id',
			'search',
			'include_custom_fields',
			'updated_since',
		],
		riskLevel: 'read',
		description:
			'List the deals, which LeadSimple also calls leads, and search them by name, email or phone.',
	},
	'deals.get': {
		method: 'GET',
		path: '/deals/{deal_id}',
		query: ['include_custom_fields'],
		riskLevel: 'read',
		description: 'Read one deal with its contacts, properties, stage and user.',
	},
	'deals.create': {
		method: 'POST',
		path: '/deals',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a deal with its contact and property. The workflow of its stage starts and can send emails and texts by itself. A lead source can be set up to mean that the person agreed to texts. LeadSimple then records that for the number. deals.createWithTextConsent sets it for each number. A known email or phone goes to the Duplicate stage unless accept_duplicates is true.',
		form: true,
		tells: ['id'],
	},
	'deals.createWithTextConsent': {
		method: 'POST',
		path: '/deals',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a deal like deals.create, and record for each phone number whether the person agreed to texts. LeadSimple can then text them by itself. Send true only when you have their consent. LeadSimple support has to switch on SMS consent controls first, or this is refused. The workflow of its stage starts and can send emails and texts by itself.',
		repeats: { 'deal.pipeline_id': 'pipeline_id' },
		form: true,
		tells: ['id'],
	},
	'deals.update': {
		method: 'PUT',
		path: '/deals/{deal_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the details, assigned user, tags or linked records of a deal. The deal stays in its pipeline and stage: deals.move changes those. The plugin reads the deal right before the change, because LeadSimple wants its pipeline every time. LeadSimple cannot refuse a change when somebody else saved in between, so do not move the same deal at the same moment. LeadSimple does not say whether the lists of contacts, properties and units replace the saved ones, so send all of them.',
		form: true,
		tells: ['id'],
	},
	'deals.move': {
		method: 'PUT',
		path: '/deals/{deal_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a deal to another stage or pipeline. The workflow of the new stage starts and can send emails and texts by itself, also when the deal has been in that stage before.',
		repeats: { stage_id: 'stage.id', pipeline_id: 'pipeline_id' },
		advice:
			'Read the record before you move it again: a workflow starts each time it enters a stage.',
		form: true,
		tells: ['id'],
	},
	'deals.listStageChanges': {
		method: 'GET',
		path: '/deals/{deal_id}/stage_changes',
		query: ['per_page', 'after', 'since', 'before'],
		riskLevel: 'read',
		description:
			'List when a deal changed its stage, and who or what moved it. Oldest first. Moves between pipelines before July 2026 can look like a first entry.',
	},
	'deals.listAllStageChanges': {
		method: 'GET',
		path: '/deal_stage_changes',
		query: ['per_page', 'after', 'since', 'before'],
		riskLevel: 'read',
		description:
			'List the stage changes of all deals. Oldest first. Moves between pipelines before July 2026 can look like a first entry. Deleted deals are not in here.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		query: [
			'page',
			'per_page',
			'search',
			'updated_since',
			'include_custom_fields',
		],
		riskLevel: 'read',
		description: 'List the contacts, and search them by name, email or phone.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/contacts',
		query: [],
		riskLevel: 'write',
		description:
			'Create a contact. LeadSimple does not say what happens when one with the same email exists, so look with contacts.list first.',
		form: true,
		tells: ['id'],
	},
	'contacts.update': {
		method: 'PUT',
		path: '/contacts/{contact_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a contact. LeadSimple does not say whether emails, phone numbers and tags replace the saved ones, so send all that the contact should have and look at the reply. When LeadSimple is connected to accounting software such as Rentvine, the change can be written there too.',
		form: true,
		tells: ['id'],
	},
	'pipelines.list': {
		method: 'GET',
		path: '/pipelines',
		query: ['page', 'per_page', 'account_id'],
		riskLevel: 'read',
		description: 'List the pipelines that deals go through.',
	},
	'pipelines.get': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one pipeline.',
	},
	'pipelines.listDeals': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/deals',
		query: [
			'page',
			'per_page',
			'updated_since',
			'order_field',
			'order_direction',
			'include_custom_fields',
		],
		riskLevel: 'read',
		description: 'List the deals of a pipeline in the order you choose.',
	},
	'pipelines.listStages': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/stages',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the stages of a pipeline.',
	},
	'pipelines.getStage': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/stages/{stage_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one stage of a pipeline.',
	},
	'pipelines.listSteps': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/stages/{stage_id}/steps',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the workflow steps of a stage: the tasks, calls, emails and texts that start when a deal enters it.',
	},
	'pipelines.listSources': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/sources',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the lead sources of a pipeline.',
	},
	'pipelines.listCustomFields': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/custom_fields',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the custom fields of a pipeline.',
	},
	'pipelines.listUsers': {
		method: 'GET',
		path: '/pipelines/{pipeline_id}/users',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List who can use a pipeline.',
	},
	'processTypes.list': {
		method: 'GET',
		path: '/process_types',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the kinds of process, such as lease renewal or maintenance.',
	},
	'processTypes.get': {
		method: 'GET',
		path: '/process_types/{process_type_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one kind of process.',
	},
	'processTypes.listProcesses': {
		method: 'GET',
		path: '/process_types/{process_type_id}/processes',
		query: [
			'page',
			'per_page',
			'updated_since',
			'order_field',
			'order_direction',
			'include_custom_fields',
		],
		riskLevel: 'read',
		description: 'List the processes of one kind in the order you choose.',
	},
	'processTypes.listStages': {
		method: 'GET',
		path: '/process_types/{process_type_id}/stages',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the stages of a kind of process.',
	},
	'processTypes.getStage': {
		method: 'GET',
		path: '/process_types/{process_type_id}/stages/{stage_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one stage of a kind of process.',
	},
	'processTypes.listSteps': {
		method: 'GET',
		path: '/process_types/{process_type_id}/stages/{stage_id}/steps',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the workflow steps of a stage: the tasks, calls, emails and texts that start when a process enters it.',
	},
	'processTypes.listAssigneeRoles': {
		method: 'GET',
		path: '/process_types/{process_type_id}/assignee_roles',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the roles that users can have in a kind of process.',
	},
	'processTypes.listContactRoles': {
		method: 'GET',
		path: '/process_types/{process_type_id}/contact_roles',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the roles that contacts can have in a kind of process, such as tenant.',
	},
	'processTypes.listCustomFields': {
		method: 'GET',
		path: '/process_types/{process_type_id}/custom_fields',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the custom fields of a kind of process.',
	},
	'processTypes.listUsers': {
		method: 'GET',
		path: '/process_types/{process_type_id}/users',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List who can use a kind of process.',
	},
	'processes.list': {
		method: 'GET',
		path: '/processes',
		query: [
			'page',
			'per_page',
			'process_type_id',
			'search',
			'include_custom_fields',
			'include_property_groups',
			'updated_since',
		],
		riskLevel: 'read',
		description: 'List the processes, and search them by name, email or phone.',
	},
	'processes.get': {
		method: 'GET',
		path: '/processes/{process_id}',
		query: ['include_custom_fields', 'include_property_groups'],
		riskLevel: 'read',
		description: 'Read one process with its stage, roles and properties.',
	},
	'processes.create': {
		method: 'POST',
		path: '/processes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start a process in a stage. The workflow of its stage starts and can send emails and texts by itself.',
		repeats: { 'process.stage_id': 'stage.id' },
		advice:
			'Read the record before you move it again: a workflow starts each time it enters a stage.',
		form: true,
		tells: ['id'],
	},
	'processes.update': {
		method: 'PUT',
		path: '/processes/{process_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the details, assigned user, roles or tags of a process. It stays in its stage: processes.move changes that.',
		form: true,
		tells: ['id'],
	},
	'processes.move': {
		method: 'PUT',
		path: '/processes/{process_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a process to another stage. The workflow of the new stage starts and can send emails and texts by itself, also when the process has been in that stage before.',
		repeats: { stage_id: 'stage.id' },
		advice:
			'Read the record before you move it again: a workflow starts each time it enters a stage.',
		form: true,
		tells: ['id'],
	},
	'properties.list': {
		method: 'GET',
		path: '/properties',
		query: [
			'page',
			'per_page',
			'search',
			'updated_since',
			'include_custom_fields',
			'include_property_groups',
		],
		riskLevel: 'read',
		description:
			'List the properties, and search them by name, street or city.',
	},
	'properties.get': {
		method: 'GET',
		path: '/properties/{property_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one property.',
	},
	'properties.update': {
		method: 'PUT',
		path: '/properties/{property_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the address, type or tags of a property. LeadSimple does not say whether tags replace the saved ones, so send all of them. When LeadSimple is connected to accounting software such as Rentvine, the change can be written there too.',
		form: true,
		tells: ['id'],
	},
	'properties.listUnits': {
		method: 'GET',
		path: '/properties/{property_id}/units',
		query: ['page', 'per_page', 'search', 'updated_since'],
		riskLevel: 'read',
		description:
			'List the units of a property with rent, lease dates and size.',
	},
	'properties.updateUnit': {
		method: 'PUT',
		path: '/properties/{property_id}/units/{unit_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the rent, lease dates, size or number of a unit. When LeadSimple is connected to accounting software such as Rentvine, the change can be written there too.',
		form: true,
		tells: ['id'],
	},
	'propertyGroups.list': {
		method: 'GET',
		path: '/property_groups',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the property groups.',
	},
	'conversations.list': {
		method: 'GET',
		path: '/conversations',
		query: ['page', 'per_page', 'updated_since', 'status'],
		riskLevel: 'read',
		description:
			'List the phone and email conversations that this user may see, with their last activity.',
	},
	'conversations.listTags': {
		method: 'GET',
		path: '/conversations/allowed_tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags that conversations can have.',
	},
	'conversations.update': {
		method: 'PATCH',
		path: '/conversations/{conversation_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Open, close or snooze a conversation, or assign it to a user. Nobody outside gets a message.',
		repeats: { status: 'status' },
		form: true,
		tells: ['id'],
	},
	'conversations.tag': {
		method: 'PATCH',
		path: '/conversations/{conversation_id}/tag',
		query: [],
		riskLevel: 'write',
		description:
			'Put one of the allowed tags on a conversation. conversations.listTags has them.',
		form: true,
		tells: ['id'],
	},
	'calls.list': {
		method: 'GET',
		path: '/calls',
		query: ['page', 'per_page', 'updated_since', 'include_custom_fields'],
		riskLevel: 'read',
		description:
			'List the calls with their direction, length, result and recording.',
	},
	'calls.log': {
		method: 'POST',
		path: '/calls',
		query: [],
		riskLevel: 'write',
		description:
			'Record a call that already took place. LeadSimple links it to the people with these numbers. It does not call anybody.',
		form: true,
		tells: ['id'],
	},
	'calls.update': {
		method: 'PATCH',
		path: '/calls/{call_id}',
		query: [],
		riskLevel: 'write',
		description: 'Replace the description of a call.',
		form: true,
		tells: ['id'],
	},
	'textMessages.list': {
		method: 'GET',
		path: '/text_messages',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the text messages.',
	},
	'textMessages.get': {
		method: 'GET',
		path: '/text_messages/{text_message_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one text message.',
	},
	'textMessages.create': {
		method: 'POST',
		path: '/text_messages',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a text message between two numbers. The fields are those of a text that was sent or received elsewhere, but LeadSimple does not say that it never sends the text itself. Try it with your own number first.',
		form: true,
		tells: ['id'],
	},
	'textMessages.update': {
		method: 'PATCH',
		path: '/text_messages/{text_message_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Replace the description of a text message. The text itself stays.',
		form: true,
		tells: ['id'],
	},
	'notes.create': {
		method: 'POST',
		path: '/notes',
		query: [],
		riskLevel: 'write',
		description:
			'Add a note to a deal or a process. It can stand for an email, call or text that happened elsewhere, and sends nothing.',
		form: true,
		tells: ['id'],
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks',
		query: [
			'page',
			'per_page',
			'due_type',
			'updated_since',
			'include_custom_fields',
			'include_property_groups',
		],
		riskLevel: 'read',
		description:
			'List the tasks of deals and processes, with who does them and when they are due.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/current_account/custom_fields',
		query: ['page', 'per_page', 'category'],
		riskLevel: 'read',
		description: 'List the custom fields of the account.',
	},
	'customFields.create': {
		method: 'POST',
		path: '/custom_fields',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a custom field for the whole account. The API has no way to delete it.',
		form: true,
		tells: ['label_id'],
	},
	'reports.dealAging': {
		method: 'POST',
		path: '/reports/deal_aging',
		query: [],
		riskLevel: 'read',
		description: 'Count deals by age, for each source or user.',
		form: true,
	},
	'reports.dealCost': {
		method: 'POST',
		path: '/reports/deal_cost',
		query: [],
		riskLevel: 'read',
		description: 'Add up the cost or value of deals, for each source or user.',
		form: true,
	},
	'reports.dealCostByMonth': {
		method: 'POST',
		path: '/reports/deal_cost_by_month',
		query: [],
		riskLevel: 'read',
		description:
			'Add up the cost of deals for each month of a year, for each source or user.',
		form: true,
	},
	'reports.dealPersistence': {
		method: 'POST',
		path: '/reports/deal_persistence',
		query: [],
		riskLevel: 'read',
		description:
			'Count how often deals were followed up, for each source or user.',
		form: true,
	},
	'reports.dealStatus': {
		method: 'POST',
		path: '/reports/deal_status',
		query: [],
		riskLevel: 'read',
		description:
			'Count deals by status: active, passive, won, lost and invalid, for each source or user.',
		form: true,
	},
	'reports.dealTimeToClose': {
		method: 'POST',
		path: '/reports/deal_time_to_close',
		query: [],
		riskLevel: 'read',
		description:
			'Count deals by how long they took to close, for each source or user.',
		form: true,
	},
	'reports.dealTimeToContact': {
		method: 'POST',
		path: '/reports/deal_time_to_contact',
		query: [],
		riskLevel: 'read',
		description:
			'Count deals by how long it took until somebody contacted them, for each source or user.',
		form: true,
	},
	'webhookSubscriptions.list': {
		method: 'GET',
		path: '/webhook_subscriptions',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhook subscriptions. Of each address only the host shows, because the rest can hold a key.',
		maskUrls: ['data.*.target_url', '*.target_url'],
	},
	'webhookSubscriptions.get': {
		method: 'GET',
		path: '/webhook_subscriptions/{webhook_subscription_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one webhook subscription. Of its address only the host shows.',
		maskUrls: ['target_url'],
	},
	'webhookSubscriptions.create': {
		method: 'POST',
		path: '/webhook_subscriptions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send one kind of event to an address from now on. Events hold data about leads and tenants. LeadSimple documents no signature, so the receiver cannot check who sent an event.',
		repeats: { event_name: 'event_name' },
		maskUrls: ['target_url'],
		form: true,
		tells: ['id'],
	},
	'webhookSubscriptions.update': {
		method: 'PUT',
		path: '/webhook_subscriptions/{webhook_subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the event or address of a webhook subscription. Events go to the new address at once.',
		repeats: { event_name: 'event_name' },
		maskUrls: ['target_url'],
		form: true,
		tells: ['id'],
	},
	'webhookSubscriptions.delete': {
		method: 'DELETE',
		path: '/webhook_subscriptions/{webhook_subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a webhook subscription. The tool behind it, such as a Zap, gets no more events.',
		maskUrls: ['target_url'],
		tells: ['id'],
	},
} as const satisfies Record<string, Route>;
