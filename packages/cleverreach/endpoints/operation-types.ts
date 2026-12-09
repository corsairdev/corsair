// Generated from CleverReach's Swagger documents (REST API v3: https://rest.cleverreach.com/v3/explorer/swagger.json;
// Flows API: https://rest.cleverreach.com/flow/swagger.json; fetched 2026-12-08), the webhook registration routes
// from https://developers.cleverreach.com/docs/guides/webhooks/setup, and response shapes from a live run; cleverreach-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CleverReachJsonValue =
	| null
	| boolean
	| number
	| string
	| CleverReachJsonValue[]
	| { [key: string]: CleverReachJsonValue | undefined };

export const CLEVERREACH_OPERATION_IDS = [
	'account.get',
	'attributes.create',
	'attributes.delete',
	'attributes.get',
	'attributes.getLimits',
	'attributes.list',
	'attributes.update',
	'blacklist.add',
	'blacklist.addMany',
	'blacklist.clear',
	'blacklist.filterEmails',
	'blacklist.get',
	'blacklist.list',
	'blacklist.remove',
	'blacklist.removeMany',
	'blacklist.update',
	'bounces.list',
	'filters.create',
	'filters.delete',
	'filters.get',
	'filters.getCount',
	'filters.getStats',
	'filters.list',
	'filters.listReceivers',
	'filters.preview',
	'filters.previewStats',
	'filters.update',
	'flows.create',
	'flows.delete',
	'flows.get',
	'flows.getCaptchaDifficulty',
	'flows.getEmbedCode',
	'flows.getSettings',
	'flows.list',
	'flows.listHistory',
	'flows.resetCaptchaDifficulty',
	'flows.restoreVersion',
	'flows.setCaptchaDifficulty',
	'groups.addToBlacklist',
	'groups.clear',
	'groups.create',
	'groups.createAttribute',
	'groups.delete',
	'groups.deleteAttribute',
	'groups.get',
	'groups.getAdvancedStats',
	'groups.getStats',
	'groups.list',
	'groups.listAttributes',
	'groups.listBasic',
	'groups.listBlacklist',
	'groups.removeFromBlacklist',
	'groups.update',
	'groups.updateAttribute',
	'imprints.list',
	'mailings.create',
	'mailings.createTemplate',
	'mailings.deleteChannel',
	'mailings.get',
	'mailings.getChannel',
	'mailings.getRandomReceiver',
	'mailings.list',
	'mailings.listAgencyTemplates',
	'mailings.listChannels',
	'mailings.listLinks',
	'mailings.listOrders',
	'mailings.listUserTemplates',
	'mailings.sendPreview',
	'mailings.update',
	'myContent.create',
	'myContent.delete',
	'myContent.get',
	'myContent.list',
	'myContent.update',
	'playbooks.get',
	'playbooks.getStep',
	'receivers.activate',
	'receivers.addEvent',
	'receivers.addEventInGroup',
	'receivers.addOrder',
	'receivers.addOrderInGroup',
	'receivers.addTags',
	'receivers.addTagsInGroup',
	'receivers.changeEmail',
	'receivers.clone',
	'receivers.create',
	'receivers.deactivate',
	'receivers.delete',
	'receivers.deleteFromGroup',
	'receivers.deleteMany',
	'receivers.deleteManyFromGroup',
	'receivers.deleteOrder',
	'receivers.deleteOrderInGroup',
	'receivers.get',
	'receivers.getAttributes',
	'receivers.getInGroup',
	'receivers.getTags',
	'receivers.insertMany',
	'receivers.list',
	'receivers.listBounced',
	'receivers.listByPost',
	'receivers.listEvents',
	'receivers.listEventsInGroup',
	'receivers.listGroups',
	'receivers.listOrders',
	'receivers.listOrdersInGroup',
	'receivers.listUsedTags',
	'receivers.removeFromGroups',
	'receivers.removeTags',
	'receivers.removeTagsByOrigin',
	'receivers.search',
	'receivers.setAttribute',
	'receivers.setAttributeInGroup',
	'receivers.update',
	'receivers.updateMany',
	'receivers.updateManyPlus',
	'receivers.updateOrder',
	'receivers.updateOrderInGroup',
	'receivers.upsertMany',
	'receivers.upsertManyPlus',
	'receivers.validateEmails',
	'reports.delete',
	'reports.get',
	'reports.getStats',
	'reports.list',
	'reports.listReceivers',
	'tags.countReceivers',
	'tags.countReceiversMatching',
	'tags.list',
	'tags.listSuper',
	'token.getTtl',
	'token.validate',
	'webhooks.delete',
	'webhooks.deleteForCondition',
	'webhooks.list',
	'webhooks.register',
] as const;

export type CleverReachOperationId = (typeof CLEVERREACH_OPERATION_IDS)[number];

export type CleverReachFlowFlow = {
	client_id?: string | null;
	description?: string | null;
	id?: CleverReachJsonValue | null;
	language?: string | null;
	last_update?: string | null;
	name?: string | null;
	playbook?: string | null;
	settings?: CleverReachJsonValue | null;
	setup?: CleverReachJsonValue | null;
	status?: number | null;
};

export type CleverReachOperationInputs = {
	'account.get': Record<string, never>;
	'attributes.create': {
		/** name for internal use */
		name: string;
		/** type of data (text|number|gender|date) */
		type: 'text' | 'number' | 'gender' | 'date';
		/** ID of group - leave empty for global attributes */
		group_id?: string;
		/** description */
		description?: string;
		/** preview value */
		preview_value?: string;
		/** default value */
		default_value?: string;
	};
	'attributes.delete': {
		/** Attribute ID */
		id: string;
	};
	'attributes.get': {
		/** id */
		id: string;
	};
	'attributes.getLimits': Record<string, never>;
	'attributes.list': {
		/** ID of the group - leave empty for global attributes */
		group_id?: string;
	};
	'attributes.update': {
		/** Attribute ID */
		id: string;
		/** Type of data (text|number|gender|date) */
		type?: 'text' | 'number' | 'gender' | 'date';
		/** description */
		description?: string;
		/** preview value */
		preview_value?: string;
		/** group id */
		group_id?: string;
	};
	'blacklist.add': {
		/** email */
		email: string;
		/** Comment */
		comment?: string;
	};
	'blacklist.addMany': {
		/** Blacklist entries: `email` and an optional `comment` each. */
		items: Array<{
			email: string;
			comment?: string;
		}>;
	};
	'blacklist.clear': Record<string, never>;
	'blacklist.filterEmails': {
		/** list of emails - max 1000 entries */
		emails: Array<string>;
		/** GroupID - leave empty for global results */
		group_id?: string;
		/** inverts result and returns only invalid adresses */
		invert?: boolean;
	};
	'blacklist.get': {
		/** email */
		email: string;
	};
	'blacklist.list': {
		pagesize?: number;
		page?: number;
		search?: string;
	};
	'blacklist.remove': {
		/** email to be deleted */
		email: string;
	};
	'blacklist.removeMany': {
		/** emails to be deleted */
		list: Array<string>;
	};
	'blacklist.update': {
		/** email */
		email: string;
		/** Comment */
		comment?: string;
	};
	'bounces.list': {
		/** max amount of entries per query */
		pagesize?: number;
		/** page */
		page?: number;
	};
	'filters.create': {
		/** group ID */
		group_id: string;
		/** name */
		name: string;
		/** Array of rules */
		rules: Array<{
			/** email, source, imported, registered, activated, deactivated, or an attribute name. */
			field: string;
			/** eq, neq, sm (smaller), bg (bigger), isnull, notisnull, contains, begins, ends, ismale or isfemale. */
			logic: string;
			/** The value to compare with. */
			condition?: string;
		}>;
		/** default operator to use */
		operator?: string;
		/** description */
		description?: string;
	};
	'filters.delete': {
		/** group ID */
		group_id: string;
		/** filter ID */
		filter_id: string;
	};
	'filters.get': {
		/** Group ID */
		group_id: string;
		/** Filter ID */
		filter_id: string;
	};
	'filters.getCount': {
		/** Filter ID */
		filter_id: string;
		/** Group ID */
		group_id: string;
	};
	'filters.getStats': {
		/** Filter ID */
		filter_id: string;
		/** Group ID */
		group_id: string;
	};
	'filters.list': {
		group_id: string;
	};
	'filters.listReceivers': {
		/** Group ID */
		group_id: string;
		/** Filter ID */
		filter_id: string;
		/** Pagesize (max 5000) */
		pagesize?: number;
		/** Page (zero-based) */
		page?: number;
		/** Type */
		type?: 'all' | 'active' | 'inactive' | 'bounce';
		/** Detail depth (bitwise combinable) (0: none, 1: events, 2: orders, 4: tags) */
		detail?: number;
		/** list of Receiver Emails's to filter for. comma separated like: "foo@bar.com,bar@foo.com,..." */
		email_list?: string;
		/** list of Receiver ID's to filter for. comma separated like: "123,633,5342" */
		id_list?: string;
		/** field to order by, append 'asc' or 'desc' with a space */
		order_by?: string;
		/** keyset paging: only receivers with an ID higher than this one, ordered by ID; page is ignored (default: 0 = off) */
		last_id?: number;
	};
	'filters.preview': {
		/** Array of rules */
		rules: Array<{
			/** email, source, imported, registered, activated, deactivated, or an attribute name. */
			field: string;
			/** eq, neq, sm (smaller), bg (bigger), isnull, notisnull, contains, begins, ends, ismale or isfemale. */
			logic: string;
			/** The value to compare with. */
			condition?: string;
		}>;
		/** Array of group IDs */
		groups: Array<string>;
		/** the default operator to be used (default: AND) */
		operator?: string;
		/** Order by given Field f.e. "registered DESC". only 1 possible */
		orderby?: string;
		/** Detail depth (bitwise combinable) (0: none, 1: events, 2: orders, 4: tags) */
		detail?: number;
		/** Pagesize (default: 250) */
		pagesize?: number;
		/** Page (default: 0) */
		page?: number;
		/** Filter mode (e.g., 'active', 'inactive', 'bounce', 'softbounce', 'hardbounce') */
		mode?: string;
		/** Keyset paging: only receivers with an ID higher than this one, ordered by ID; orderby and page are ignored (default: 0 = off) */
		last_id?: number;
	};
	'filters.previewStats': {
		/** Array of group IDs */
		groups?: Array<string>;
		/** Array of filter rules */
		rules?: Array<{
			/** email, source, imported, registered, activated, deactivated, or an attribute name. */
			field: string;
			/** eq, neq, sm (smaller), bg (bigger), isnull, notisnull, contains, begins, ends, ismale or isfemale. */
			logic: string;
			/** The value to compare with. */
			condition?: string;
		}>;
		/** Default operator to combine rules (default: AND) */
		operator?: string;
	};
	'filters.update': {
		/** group ID */
		group_id: string;
		/** filter ID */
		filter_id: string;
		/** name */
		name?: string;
		/** description */
		description?: string;
		/** Array of rules */
		rules?: Array<{
			/** email, source, imported, registered, activated, deactivated, or an attribute name. */
			field: string;
			/** eq, neq, sm (smaller), bg (bigger), isnull, notisnull, contains, begins, ends, ismale or isfemale. */
			logic: string;
			/** The value to compare with. */
			condition?: string;
		}>;
		/** default operator to use */
		operator?: 'AND' | 'OR';
	};
	'flows.create': {
		description?: string;
		name?: string;
		playbook?: string;
		setup?: CleverReachJsonValue;
	};
	'flows.delete': {
		/** id of the Flow */
		id: string;
	};
	'flows.get': {
		/** id of the Flow */
		id: string;
	};
	'flows.getCaptchaDifficulty': {
		/** id of the Flow */
		id: string;
	};
	'flows.getEmbedCode': {
		/** id of the Flow */
		id: string;
	};
	'flows.getSettings': {
		/** id of the Flow */
		id: string;
		/** step */
		step: string;
	};
	'flows.list': {
		/** filter for specific playbooks */
		playbook?: string;
		/** order by: name, playbook, lastupdate (default:lastupdate) */
		order?: string;
		/** order direction: asc, desc (default: desc) */
		dir?: string;
	};
	'flows.listHistory': {
		/** id of the Flow */
		id: string;
	};
	'flows.resetCaptchaDifficulty': {
		/** id of the Flow */
		id: string;
	};
	'flows.restoreVersion': {
		/** id of the Flow */
		id: string;
		/** id flowhistory to restore */
		restoreid: string;
	};
	'flows.setCaptchaDifficulty': {
		/** id of the Flow */
		id: string;
		difficulty?: number;
	};
	'groups.addToBlacklist': {
		/** group id */
		group_id: string;
		/** Email to blocklist */
		email: string;
	};
	'groups.clear': {
		/** Group ID */
		id: string;
	};
	'groups.create': {
		/** Group Name */
		name: string;
		/** Notes about the receivers in this list */
		receiver_info?: string;
		/** Protects the group from being deleted. */
		locked?: boolean;
		/** backup group (default: true) */
		backup?: boolean;
		/** Imprint ID (imprints.list) the group's mailings show in their footer. */
		imprint?: number;
	};
	'groups.createAttribute': {
		/** ID of group */
		group_id: string;
		/** name for internal use */
		name: string;
		/** Type of data (text|number|gender|date) */
		type: 'text' | 'number' | 'gender' | 'date';
		/** description */
		description?: string;
		/** preview value */
		preview_value?: string;
		/** default value */
		default_value?: string;
	};
	'groups.delete': {
		/** Group ID */
		id: string;
	};
	'groups.deleteAttribute': {
		/** Group ID */
		group_id: string;
		/** Attribute ID */
		id: string;
	};
	'groups.get': {
		/** group id */
		id: string;
	};
	'groups.getAdvancedStats': {
		/** Group ID */
		group_id: string;
	};
	'groups.getStats': {
		/** Group ID */
		id: string;
	};
	'groups.list': {
		/** order by statement (created ASC or DESC, changed ASC or DESC) */
		order?: string;
		/** max amount of entries per query (max: 100) */
		pagesize?: number;
		/** page */
		page?: number;
		/** filter groups by name (optional) */
		search?: string;
	};
	'groups.listAttributes': {
		/** ID of the group */
		group_id: string;
	};
	'groups.listBasic': {
		/** page */
		page?: number;
	};
	'groups.listBlacklist': {
		/** Group ID */
		group_id: string;
	};
	'groups.removeFromBlacklist': {
		/** group id */
		id: string;
		/** email */
		email: string;
	};
	'groups.update': {
		/** id of group to be updated */
		id: string;
		/** Group Name */
		name?: string;
		/** Notes about the receivers in this list */
		receiver_info?: string;
		/** lock group from deleting (default: false) */
		locked?: boolean;
		/** backup group (default: true) */
		backup?: boolean;
		/** default imprint id (default: null) */
		imprint?: number;
	};
	'groups.updateAttribute': {
		/** group id */
		group_id: string;
		/** Attribute ID */
		id: string;
		/** Type of data (text|number|gender|date) */
		type?: 'text' | 'number' | 'gender' | 'date';
		/** description */
		description?: string;
		/** preview value */
		preview_value?: string;
	};
	'imprints.list': Record<string, never>;
	'mailings.create': {
		/** internal name of the mailing */
		name: string;
		/** subject of the mail */
		subject: string;
		/** name of the sender */
		sender_name: string;
		/** sender email */
		sender_email: string;
		/** definition object for mail content (see example) */
		content?: Record<string, CleverReachJsonValue>;
		/** definition object for receivers (see example) */
		receivers?: Record<string, CleverReachJsonValue>;
		/** definition object for settings (see example) */
		settings?: Record<string, CleverReachJsonValue>;
		/** tags for the mail */
		tags?: Array<string>;
	};
	'mailings.createTemplate': {
		/** internal name of the template */
		name: string;
		/** html code of the template */
		html: string;
		/** tags for the template */
		tags?: Array<string>;
	};
	'mailings.deleteChannel': {
		/** id */
		id: string;
	};
	'mailings.get': {
		/** mailing id */
		id: string;
	};
	'mailings.getChannel': {
		/** id */
		id: string;
	};
	'mailings.getRandomReceiver': {
		/** mailing id */
		id: string;
	};
	'mailings.list': {
		/** number of items (max 1000; max 100 when state is not 'all') */
		limit?: number;
		/** state of mailing */
		state?: 'all' | 'finished' | 'draft' | 'waiting' | 'running' | 'automation';
		/** (optional): if specified, it will only return matching results */
		channel_id?: string;
		/** (optional) Filter by start time (see note) */
		start?: number;
		/** (optional) Filter by end time (see note) */
		end?: number;
		/** (optional) page number, 0-based; only effective when state is not 'all' */
		page?: number;
		/** (optional) skip loading body_html and body_text - both fields remain present in the response but as empty strings; use when only listing/meta fields are needed */
		omit_body?: boolean;
	};
	'mailings.listAgencyTemplates': Record<string, never>;
	'mailings.listChannels': Record<string, never>;
	'mailings.listLinks': {
		/** mailing id */
		id: string;
	};
	'mailings.listOrders': {
		/** Report/MailingID */
		id: string;
	};
	'mailings.listUserTemplates': Record<string, never>;
	'mailings.sendPreview': {
		/** ID of the mailing */
		id: string;
		/** emails of receivers */
		receivers: Array<string>;
		/** text to be added to the subject */
		previewText?: string;
	};
	'mailings.update': {
		/** ID of the mailing */
		id: string;
		/** internal name of the mailing */
		name?: string;
		/** subject of the mail */
		subject?: string;
		/** name of the sender */
		sender_name?: string;
		/** sender email */
		sender_email?: string;
		/** definition object for mail content (see example) */
		content?: Record<string, CleverReachJsonValue>;
		/** definition object for receivers (see example) */
		receivers?: Record<string, CleverReachJsonValue>;
		/** definition object for settings (see example) */
		settings?: Record<string, CleverReachJsonValue>;
		/** tags for the mail */
		tags?: Array<string>;
	};
	'myContent.create': {
		/** Name */
		name: string;
		/** URL */
		url: string;
		/** (optional) password */
		password?: string;
		/** (optional) type of content (default,product,content) */
		type?: 'none' | 'default' | 'product' | 'content' | 'blog';
		/** (optional) cross origin ability flag */
		cors?: boolean;
		/** (optional) name of a certain icon */
		icon?: string;
	};
	'myContent.delete': {
		/** Content ID */
		id: string;
	};
	'myContent.get': {
		/** id of the item to get */
		id: string;
	};
	'myContent.list': Record<string, never>;
	'myContent.update': {
		/** id of the item to be modified */
		id: string;
		/** (optional) Name */
		name?: string;
		/** (optional) URL */
		url?: string;
		/** (optional) password */
		password?: string;
		/** (optional) type of content (default,product,content) */
		type?: 'none' | 'default' | 'product' | 'content' | 'blog';
		/** (optional) cross origin ability flag */
		cors?: boolean;
		/** (optional) name of a certain icon */
		icon?: string;
	};
	'playbooks.get': {
		/** name of the playbook */
		name: string;
	};
	'playbooks.getStep': {
		/** name of the playbook */
		name: string;
		/** name of the playbookstep */
		step: string;
	};
	'receivers.activate': {
		/** ID or Email of the receiver */
		id: string;
		/** Group ID */
		group_id: string;
	};
	'receivers.addEvent': {
		/** ID of the receiver */
		pool_id: string;
		/** Log Data / Text */
		value: string;
		/** ID of the group */
		group_id?: string;
		/** type of log (default: log) */
		type?: string;
		/** typeID (internal usage only) */
		type_id?: string;
		/** MailingID (mostly internal usage) */
		mailing_id?: string;
	};
	'receivers.addEventInGroup': {
		/** ID of the group */
		group_id: string;
		/** ID or email of the receiver */
		pool_id: string;
		/** Log Data / Text */
		value: string;
		/** typeID (internal usage only) */
		type?: string;
		/** MailingID (mostly internal usage) */
		type_id?: string;
		mailing_id?: string;
	};
	'receivers.addOrder': {
		/** ID or email of receiver */
		pool_id: string;
		/** order ID */
		order_id: string;
		/** Product Name */
		product: string;
		/** Group ID (optional) */
		group_id?: string;
		/** your productID (default:null) */
		product_id?: string;
		/** date of order (default:current time) */
		stamp?: number;
		/** product price (single) (default:0) */
		price?: number;
		/** quantity bought (default:1) */
		quantity?: number;
		/** mailingID, if bought through mailing (conversion tracking) (default:null) */
		mailing_id?: string;
		/** shopname or sourcename */
		source?: string;
		/** currency used (default:EUR) */
		currency?: string;
	};
	'receivers.addOrderInGroup': {
		/** Group ID */
		group_id: string;
		/** ID or email of receiver */
		pool_id: string;
		/** order ID */
		order_id: string;
		/** Product Name */
		product: string;
		/** your productID (default:null) */
		product_id?: string;
		/** date of order (default:current time) */
		stamp?: number;
		/** product price (single) (default:0) */
		price?: number;
		/** quantity bought (default:1) */
		quantity?: number;
		/** mailingID, if bought through mailing (conversion tracking) (default:null) */
		mailing_id?: string;
		/** shopname or sourcename */
		source?: string;
		/** currency used (default:EUR) */
		currency?: string;
	};
	'receivers.addTags': {
		/** ID or email of the receiver */
		id: string;
		/** tags to be added */
		tags: Array<string>;
		/** (optional) ID of the group */
		group_id?: string;
	};
	'receivers.addTagsInGroup': {
		/** ID or email of the receiver */
		id: string;
		/** (optional) ID of the group */
		group_id: string;
		/** tags to be added */
		tags: Array<string>;
	};
	'receivers.changeEmail': {
		/** ID or email of the receiver to be modified */
		id: string;
		/** the new email */
		email: string;
		/** if receiver with email exists, overwrite */
		overwrite?: boolean;
	};
	'receivers.clone': {
		/** ID or email of the receiver to be cloned */
		id: string;
		/** the new email */
		email: string;
		/** ID of group the cloned receiver will be assigned to */
		target_group_id: string;
		/** if receiver with email exists, overwrite */
		overwrite?: boolean;
	};
	'receivers.create': {
		/** Group ID */
		group_id: string;
		/** Check blacklist before insert */
		check_blacklist?: boolean;
		/** The receiver's email address. */
		email: string;
		/** Unix time the receiver registered; send the current time for a new receiver. */
		registered?: number;
		/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
		activated?: number;
		/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
		deactivated?: number;
		/** Where the receiver came from (shown in CleverReach). */
		source?: string;
		/** Group (local) attribute values by attribute name. */
		attributes?: Record<string, string>;
		/** Global attribute values by attribute name (for example firstname, lastname). */
		global_attributes?: Record<string, string>;
		/** Tags to set on the receiver. */
		tags?: Array<string>;
		/** Orders to add to the receiver. */
		orders?: Array<{
			/** Your order ID. */
			order_id: string;
			/** Your product ID. */
			product_id?: string;
			/** Product name. */
			product: string;
			/** Price of one item. */
			price?: number;
			/** Currency code (default EUR). */
			currency?: string;
			/** Quantity bought (default 1). */
			quantity?: number;
			/** Unix time of the order (default now). */
			stamp?: number;
			/** Mailing that led to the order (conversion tracking). */
			mailing_id?: string;
			/** Shop or source name. */
			source?: string;
		}>;
	};
	'receivers.deactivate': {
		/** Group ID */
		group_id: string;
		/** ID or email of the receiver */
		pool_id: string;
	};
	'receivers.delete': {
		/** ID or email of the receiver */
		pool_id: string;
		/** Group ID */
		group_id?: string;
	};
	'receivers.deleteFromGroup': {
		/** ID or email of the receiver */
		pool_id: string;
		/** Group ID */
		group_id: string;
	};
	'receivers.deleteMany': {
		/** Receiver IDs or emails */
		receivers: Array<string>;
		/** Group ID (default 0) */
		group_id?: string;
	};
	'receivers.deleteManyFromGroup': {
		/** Group ID */
		group_id: string;
		/** Receiver IDs or emails */
		receivers: Array<string>;
	};
	'receivers.deleteOrder': {
		/** ID or email of receiver */
		pool_id: string;
		/** ID of the order */
		id: string;
	};
	'receivers.deleteOrderInGroup': {
		/** Group ID */
		group_id: string;
		/** ID or email of receiver */
		pool_id: string;
		/** ID of the order */
		id: string;
	};
	'receivers.get': {
		/** ID or email of the receiver */
		id: string;
		/** ID of group for group specific information */
		group_id?: string;
	};
	'receivers.getAttributes': {
		/** ID or email of receiver */
		id: string;
		/** Group ID (optional) */
		group_id?: string;
	};
	'receivers.getInGroup': {
		/** ID of the group */
		group_id: string;
		/** ID or email of the receiver */
		pool_id: string;
	};
	'receivers.getTags': {
		/** ID or email of the receiver */
		id: string;
		/** (optional) filter by tag origin. use '*' for any origin. */
		origin?: string;
		/** (optional) tag with timestamp */
		timestamp?: string;
	};
	'receivers.insertMany': {
		/** Group ID */
		group_id: string;
		/** The receivers, one object each. */
		receivers: Array<{
			/** The receiver's email address. */
			email: string;
			/** Unix time the receiver registered; send the current time for a new receiver. */
			registered?: number;
			/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
			activated?: number;
			/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
			deactivated?: number;
			/** Where the receiver came from (shown in CleverReach). */
			source?: string;
			/** Group (local) attribute values by attribute name. */
			attributes?: Record<string, string>;
			/** Global attribute values by attribute name (for example firstname, lastname). */
			global_attributes?: Record<string, string>;
			/** Tags to set on the receiver. */
			tags?: Array<string>;
			/** Orders to add to the receiver. */
			orders?: Array<{
				/** Your order ID. */
				order_id: string;
				/** Your product ID. */
				product_id?: string;
				/** Product name. */
				product: string;
				/** Price of one item. */
				price?: number;
				/** Currency code (default EUR). */
				currency?: string;
				/** Quantity bought (default 1). */
				quantity?: number;
				/** Unix time of the order (default now). */
				stamp?: number;
				/** Mailing that led to the order (conversion tracking). */
				mailing_id?: string;
				/** Shop or source name. */
				source?: string;
			}>;
		}>;
	};
	'receivers.list': {
		/** Group ID */
		group_id: string;
		/** Pagesize (max 5000) */
		pagesize?: number;
		/** Page (zero-based) */
		page?: number;
		/** Type */
		type?:
			| 'all'
			| 'active'
			| 'inactive'
			| 'bounce'
			| 'softbounce'
			| 'hardbounce';
		/** Detail depth (bitwise combinable) (0: none, 1: events, 2: orders, 4: tags) */
		detail?: number;
		/** list of receiver emails to filter for. Comma separated like: "foo@bar.com,bar@foo.com,..." */
		email_list?: string;
		/** list of Receiver ID's to filter for. comma separated like: "123,633,5342" */
		id_list?: string;
		/** field to order by, append 'asc' or 'desc' with a space */
		order_by?: string;
		/** keyset paging: only receivers with an ID higher than this one, ordered by ID; page is ignored (default: 0 = off) */
		last_id?: number;
	};
	'receivers.listBounced': {
		/** how many receivers to get */
		limit?: number;
		/** which page to get */
		page?: number;
	};
	'receivers.listByPost': {
		/** Group ID */
		group_id: string;
		/** Pagesize (max 5000) */
		pagesize?: number;
		/** Page (zero-based) */
		page?: number;
		/** Type */
		type?:
			| 'all'
			| 'active'
			| 'inactive'
			| 'bounce'
			| 'softbounce'
			| 'hardbounce';
		/** Detail depth (bitwise combinable) (0: none, 1: events, 2: orders, 4: tags) */
		detail?: number;
		/** list of receiver emails to filter for. Comma separated like: "foo@bar.com,bar@foo.com,..." */
		email_list?: string;
		/** list of Receiver ID's to filter for. comma separated like: "123,633,5342" */
		id_list?: string;
		/** field to order by, append 'asc' or 'desc' with a space */
		order_by?: string;
		/** keyset paging: only receivers with an ID higher than this one, ordered by ID; page is ignored (default: 0 = off) */
		last_id?: number;
	};
	'receivers.listEvents': {
		/** ID or email of receiver */
		pool_id: string;
		/** Group ID */
		group_id?: string;
	};
	'receivers.listEventsInGroup': {
		/** Group ID */
		group_id: string;
		/** ID or email of receiver */
		pool_id: string;
	};
	'receivers.listGroups': {
		/** ID or email of the receiver */
		id: string;
		/** state of the receiver within the group */
		state?: 'all' | 'active' | 'inactive';
	};
	'receivers.listOrders': {
		/** ID or email of receiver */
		id: string;
		/** ID of group - leave blank for global orders */
		group_id?: string;
	};
	'receivers.listOrdersInGroup': {
		/** ID of group */
		group_id: string;
		/** ID or email of receiver */
		pool_id: string;
	};
	'receivers.listUsedTags': {
		/** (optional) filter by tag origin */
		origin?: string;
	};
	'receivers.removeFromGroups': {
		/** Receiver ID or email */
		pool_id: string;
		/** Group IDs */
		group_ids: Array<string>;
	};
	'receivers.removeTags': {
		/** ID or email of the receiver */
		id: string;
		/** tag or comma separated tags to be removed */
		tags: string;
	};
	'receivers.removeTagsByOrigin': {
		/** origin to be removed */
		origin: string;
	};
	'receivers.search': {
		/** Array of rules */
		rules: Array<{
			/** email, source, imported, registered, activated, deactivated, or an attribute name. */
			field: string;
			/** eq, neq, sm (smaller), bg (bigger), isnull, notisnull, contains, begins, ends, ismale or isfemale. */
			logic: string;
			/** The value to compare with. */
			condition?: string;
		}>;
		/** Array of groups - leave empty for all available groups */
		groups?: Array<string>;
		/** Default operator to combine rules (default: AND) */
		operator?: string;
		/** Order by given Field f.e. "registered DESC". only 1 possible */
		orderby?: string;
		/** Detail depth (bitwise combinable) (0: none, 1: events, 2: orders, 4: tags) */
		detail?: number;
		/** Pagesize (default: 50) */
		pagesize?: number;
		/** Page (default: 0) */
		page?: number;
		/** ActiveOnly (default: false) if true, it will only return active subscribers */
		activeonly?: boolean;
		/** returns only receivers where the ID is higher then this one. (default: "") */
		last_poolid?: string;
		inactive_events?: boolean;
		super_tags?: string;
		fast_mode?: string;
		debug?: string;
	};
	'receivers.setAttribute': {
		/** ID or Email address */
		pool_id: string;
		/** Attribute ID */
		id: string;
		/** Value */
		value: string;
	};
	'receivers.setAttributeInGroup': {
		/** Group ID */
		group_id: string;
		/** ID or Email address */
		pool_id: string;
		/** Attribute ID */
		id: string;
		/** Value */
		value: string;
	};
	'receivers.update': {
		/** ID of the group */
		group_id: string;
		/** ID or email of receiver */
		id: string;
		/** The receiver's email address. */
		email?: string;
		/** Unix time the receiver registered; send the current time for a new receiver. */
		registered?: number;
		/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
		activated?: number;
		/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
		deactivated?: number;
		/** Where the receiver came from (shown in CleverReach). */
		source?: string;
		/** Group (local) attribute values by attribute name. */
		attributes?: Record<string, string>;
		/** Global attribute values by attribute name (for example firstname, lastname). */
		global_attributes?: Record<string, string>;
		/** Tags to set on the receiver. */
		tags?: Array<string>;
		/** Orders to add to the receiver. */
		orders?: Array<{
			/** Your order ID. */
			order_id: string;
			/** Your product ID. */
			product_id?: string;
			/** Product name. */
			product: string;
			/** Price of one item. */
			price?: number;
			/** Currency code (default EUR). */
			currency?: string;
			/** Quantity bought (default 1). */
			quantity?: number;
			/** Unix time of the order (default now). */
			stamp?: number;
			/** Mailing that led to the order (conversion tracking). */
			mailing_id?: string;
			/** Shop or source name. */
			source?: string;
		}>;
	};
	'receivers.updateMany': {
		/** Group ID */
		group_id: string;
		/** The receivers, one object each. */
		receivers: Array<{
			/** The receiver's email address. */
			email: string;
			/** Unix time the receiver registered; send the current time for a new receiver. */
			registered?: number;
			/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
			activated?: number;
			/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
			deactivated?: number;
			/** Where the receiver came from (shown in CleverReach). */
			source?: string;
			/** Group (local) attribute values by attribute name. */
			attributes?: Record<string, string>;
			/** Global attribute values by attribute name (for example firstname, lastname). */
			global_attributes?: Record<string, string>;
			/** Tags to set on the receiver. */
			tags?: Array<string>;
			/** Orders to add to the receiver. */
			orders?: Array<{
				/** Your order ID. */
				order_id: string;
				/** Your product ID. */
				product_id?: string;
				/** Product name. */
				product: string;
				/** Price of one item. */
				price?: number;
				/** Currency code (default EUR). */
				currency?: string;
				/** Quantity bought (default 1). */
				quantity?: number;
				/** Unix time of the order (default now). */
				stamp?: number;
				/** Mailing that led to the order (conversion tracking). */
				mailing_id?: string;
				/** Shop or source name. */
				source?: string;
			}>;
		}>;
	};
	'receivers.updateManyPlus': {
		/** Group ID */
		group_id: string;
		/** The receivers, one object each. */
		receivers: Array<{
			/** The receiver's email address. */
			email: string;
			/** Unix time the receiver registered; send the current time for a new receiver. */
			registered?: number;
			/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
			activated?: number;
			/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
			deactivated?: number;
			/** Where the receiver came from (shown in CleverReach). */
			source?: string;
			/** Group (local) attribute values by attribute name. A numeric value with a leading "+" or "-" adds to or subtracts from the stored value. */
			attributes?: Record<string, string>;
			/** Global attribute values by attribute name (for example firstname, lastname). */
			global_attributes?: Record<string, string>;
			/** Tags to set; a leading "-" removes that tag, and "-origin.*" removes every tag of that origin. */
			tags?: Array<string>;
			/** Orders to add to the receiver. */
			orders?: Array<{
				/** Your order ID. */
				order_id: string;
				/** Your product ID. */
				product_id?: string;
				/** Product name. */
				product: string;
				/** Price of one item. */
				price?: number;
				/** Currency code (default EUR). */
				currency?: string;
				/** Quantity bought (default 1). */
				quantity?: number;
				/** Unix time of the order (default now). */
				stamp?: number;
				/** Mailing that led to the order (conversion tracking). */
				mailing_id?: string;
				/** Shop or source name. */
				source?: string;
			}>;
		}>;
	};
	'receivers.updateOrder': {
		/** ID or email of receiver */
		pool_id: string;
		/** ID of the order */
		id: string;
		/** Product Name */
		product: string;
		/** your productID (default:null) */
		product_id?: string;
		/** Group ID */
		group_id?: string;
		/** date of order (default:current time) */
		stamp?: number;
		/** product price (single) (default:0) */
		price?: number;
		/** quantity bought (default:1) */
		quantity?: number;
		/** mailingID, if bought through mailing (conversion tracking) (default:null) */
		mailing_id?: string;
		/** shopname or sourcename */
		source?: string;
		/** currency used (default:EUR) */
		currency?: string;
	};
	'receivers.updateOrderInGroup': {
		/** Group ID */
		group_id: string;
		/** ID or email of receiver */
		pool_id: string;
		/** ID of the order */
		id: string;
		/** Product Name */
		product: string;
		/** your productID (default:null) */
		product_id?: string;
		/** date of order (default:current time) */
		stamp?: number;
		/** product price (single) (default:0) */
		price?: number;
		/** quantity bought (default:1) */
		quantity?: number;
		/** mailingID, if bought through mailing (conversion tracking) (default:null) */
		mailing_id?: string;
		/** shopname or sourcename */
		source?: string;
		/** currency used (default:EUR) */
		currency?: string;
	};
	'receivers.upsertMany': {
		/** Group ID */
		group_id: string;
		/** The receivers, one object each. */
		receivers: Array<{
			/** The receiver's email address. */
			email: string;
			/** Unix time the receiver registered; send the current time for a new receiver. */
			registered?: number;
			/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
			activated?: number;
			/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
			deactivated?: number;
			/** Where the receiver came from (shown in CleverReach). */
			source?: string;
			/** Group (local) attribute values by attribute name. */
			attributes?: Record<string, string>;
			/** Global attribute values by attribute name (for example firstname, lastname). */
			global_attributes?: Record<string, string>;
			/** Tags to set on the receiver. */
			tags?: Array<string>;
			/** Orders to add to the receiver. */
			orders?: Array<{
				/** Your order ID. */
				order_id: string;
				/** Your product ID. */
				product_id?: string;
				/** Product name. */
				product: string;
				/** Price of one item. */
				price?: number;
				/** Currency code (default EUR). */
				currency?: string;
				/** Quantity bought (default 1). */
				quantity?: number;
				/** Unix time of the order (default now). */
				stamp?: number;
				/** Mailing that led to the order (conversion tracking). */
				mailing_id?: string;
				/** Shop or source name. */
				source?: string;
			}>;
		}>;
	};
	'receivers.upsertManyPlus': {
		/** Group ID */
		group_id: string;
		/** The receivers, one object each. */
		receivers: Array<{
			/** The receiver's email address. */
			email: string;
			/** Unix time the receiver registered; send the current time for a new receiver. */
			registered?: number;
			/** Unix time the receiver was activated. A new receiver sent without `registered`, `activated` and `deactivated` is active at once. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double… */
			activated?: number;
			/** Anything but 0 makes the receiver inactive; 0 can reactivate one. Leave it out unless you mean to change the status. */
			deactivated?: number;
			/** Where the receiver came from (shown in CleverReach). */
			source?: string;
			/** Group (local) attribute values by attribute name. A numeric value with a leading "+" or "-" adds to or subtracts from the stored value. */
			attributes?: Record<string, string>;
			/** Global attribute values by attribute name (for example firstname, lastname). */
			global_attributes?: Record<string, string>;
			/** Tags to set; a leading "-" removes that tag, and "-origin.*" removes every tag of that origin. */
			tags?: Array<string>;
			/** Orders to add to the receiver. */
			orders?: Array<{
				/** Your order ID. */
				order_id: string;
				/** Your product ID. */
				product_id?: string;
				/** Product name. */
				product: string;
				/** Price of one item. */
				price?: number;
				/** Currency code (default EUR). */
				currency?: string;
				/** Quantity bought (default 1). */
				quantity?: number;
				/** Unix time of the order (default now). */
				stamp?: number;
				/** Mailing that led to the order (conversion tracking). */
				mailing_id?: string;
				/** Shop or source name. */
				source?: string;
			}>;
		}>;
	};
	'receivers.validateEmails': {
		/** list of emails - max 1000 entries */
		emails: Array<string>;
		/** GroupID - leave empty for global results */
		group_id?: string;
		/** inverts result and returns only invalid adresses */
		invert?: boolean;
	};
	'reports.delete': {
		/** Report ID/Mailing ID */
		id: string;
	};
	'reports.get': {
		/** Report ID/Mailing ID */
		id: string;
	};
	'reports.getStats': {
		/** ID of Report/Mailing */
		id: string;
		/** Mode of statistics */
		mode:
			| 'full'
			| 'clients'
			| 'mediaclients'
			| 'countries'
			| 'quality'
			| 'firsthours'
			| 'traffic'
			| 'daily'
			| 'links'
			| 'conversion'
			| 'custom';
		/** Startdate unixtimestamp (only for mode daily) */
		start?: string;
		/** Enddate unixtimestamp (only for mode daily) */
		end?: string;
	};
	'reports.list': {
		/** max items */
		pagesize?: number;
		/** page (max 10000) */
		page?: number;
		/** optional: if specified, it will only return matching results */
		channel_id?: string;
		/** start date (unix timestamp), requires end date */
		start?: number;
		/** end date (unix timestamp), requires start date */
		end?: number;
		/** get only reports for this group ID */
		group_id?: string;
		/** response size [full, basic] */
		mode?: string;
	};
	'reports.listReceivers': {
		/** Report ID/Mailing ID */
		id: string;
		/** State to get */
		state:
			| 'sent'
			| 'opened'
			| 'clicked'
			| 'notopened'
			| 'notclicked'
			| 'bounced'
			| 'unsubscribed';
		/** ID of link that was clicked on */
		linkid?: string;
		/** Timestamp of earliest event of state */
		from?: number;
		/** Timestamp of latest event of state */
		to?: number;
		/** Detail depth (bitwise combinable) (0: none, 1: events, 2: orders, 4: tags) */
		detail?: number;
		/** Max items */
		pagesize?: number;
		/** Page */
		page?: number;
	};
	'tags.countReceivers': {
		/** tag to get the counts for */
		tag: string;
		/** group id to filter, leave blank (or choose 0) for all groups */
		group_id?: string;
		/** tags (comma separated) that eventual receivers must not have */
		except?: string;
		/** only retrieve active receivers */
		active?: boolean;
	};
	'tags.countReceiversMatching': {
		/** list of tags to get the counts for */
		tags: Array<string>;
		/** group id to filter, leave blank (or choose 0) for all groups */
		group_id?: string;
	};
	'tags.list': {
		/** group id to filter */
		group_id?: string;
		/** origin to filter. Leave empty for tags without origin, give "*" for any origin. */
		origin?: string;
		/** field to order by */
		order_by?: 'tag' | 'origin' | 'count';
		/** number of tags to get */
		limit?: number;
		/** the page/offset */
		page?: number;
	};
	'tags.listSuper': {
		/** group id to filter */
		group_id?: string;
		/** get count for each tag/source */
		get_count?: boolean;
	};
	'token.getTtl': Record<string, never>;
	'token.validate': Record<string, never>;
	'webhooks.delete': {
		/** The event or category the webhook was registered for (`receiver`, `receiver.subscribed`). */
		eventname: string;
	};
	'webhooks.deleteForCondition': {
		/** The event or category the webhook was registered for (`receiver`, `receiver.subscribed`). */
		eventname: string;
		/** The condition the webhook was registered with (a group, flow or automation collection ID). */
		condition: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.register': {
		/** HTTPS endpoint that receives the events and the verification GET; it must answer that GET before registration succeeds. */
		url: string;
		/** An event (`receiver.subscribed`) or a whole category (`receiver`): receiver, form, flow, filter, group or automation. */
		event: string;
		/** Optional filter: a group ID for receiver, form, filter and group events, a flow ID for flow events, an automation collection ID for automation events. */
		condition?: string;
	};
};

export type CleverReachOperationOutputs = {
	'account.get': {
		city?: CleverReachJsonValue | null;
		company?: CleverReachJsonValue | null;
		country?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		fax?: CleverReachJsonValue | null;
		firstname?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		login_domain?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		phone?: CleverReachJsonValue | null;
		salutation?: CleverReachJsonValue | null;
		street?: CleverReachJsonValue | null;
		taxes_id?: CleverReachJsonValue | null;
		whitelabel_id?: CleverReachJsonValue | null;
		zip?: CleverReachJsonValue | null;
	};
	'attributes.create': {
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
	};
	'attributes.delete': boolean;
	'attributes.get': {
		client_id?: CleverReachJsonValue | null;
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		groups_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		not_editable?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		used_in_form?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
		variable?: CleverReachJsonValue | null;
		visible?: CleverReachJsonValue | null;
	};
	'attributes.getLimits': {
		available?: CleverReachJsonValue | null;
		can_create?: CleverReachJsonValue | null;
		max?: CleverReachJsonValue | null;
		used?: CleverReachJsonValue | null;
	};
	'attributes.list': Array<{
		client_id?: CleverReachJsonValue | null;
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		groups_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		not_editable?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		used_in_form?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
		variable?: CleverReachJsonValue | null;
		visible?: CleverReachJsonValue | null;
	}>;
	'attributes.update': {
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
	};
	'blacklist.add': {
		comment?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		isLocked?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'blacklist.addMany': {
		failed?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		skipped?: CleverReachJsonValue | null;
	};
	'blacklist.clear': boolean;
	'blacklist.filterEmails': Array<string>;
	'blacklist.get': {
		comment?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		isLocked?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'blacklist.list': Array<CleverReachJsonValue>;
	'blacklist.remove': boolean;
	'blacklist.removeMany': boolean;
	'blacklist.update': {
		comment?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		isLocked?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'bounces.list': Array<CleverReachJsonValue>;
	'filters.create': {
		description?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		rules?: Array<{
			condition?: CleverReachJsonValue | null;
			field?: CleverReachJsonValue | null;
			logic?: CleverReachJsonValue | null;
			operator?: CleverReachJsonValue | null;
		}> | null;
	};
	'filters.delete': boolean;
	'filters.get': {
		description?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		rules?: Array<{
			condition?: CleverReachJsonValue | null;
			field?: CleverReachJsonValue | null;
			logic?: CleverReachJsonValue | null;
			operator?: CleverReachJsonValue | null;
		}> | null;
	};
	'filters.getCount': string;
	'filters.getStats': {
		active_count?: CleverReachJsonValue | null;
		avg_points?: CleverReachJsonValue | null;
		bounce_count?: CleverReachJsonValue | null;
		inactive_count?: CleverReachJsonValue | null;
		quality?: CleverReachJsonValue | null;
		total_count?: CleverReachJsonValue | null;
	};
	'filters.list': Array<{
		description?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		rules?: Array<{
			condition?: CleverReachJsonValue | null;
			field?: CleverReachJsonValue | null;
			logic?: CleverReachJsonValue | null;
			operator?: CleverReachJsonValue | null;
		}> | null;
	}>;
	'filters.listReceivers': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
	}>;
	'filters.preview': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
	}>;
	'filters.previewStats': {
		active_count?: CleverReachJsonValue | null;
		avg_points?: CleverReachJsonValue | null;
		bounce_count?: CleverReachJsonValue | null;
		hardbounce_count?: CleverReachJsonValue | null;
		inactive_count?: CleverReachJsonValue | null;
		quality?: CleverReachJsonValue | null;
		softbounce_count?: CleverReachJsonValue | null;
		total_count?: CleverReachJsonValue | null;
	};
	'filters.update': {
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	};
	'flows.create': {
		client_id?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_update?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		playbook?: CleverReachJsonValue | null;
		settings?: CleverReachJsonValue | null;
		setup?: CleverReachJsonValue | null;
	};
	'flows.delete': boolean;
	'flows.get': {
		client_id?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_update?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		playbook?: CleverReachJsonValue | null;
		settings?: CleverReachJsonValue | null;
		setup?: CleverReachJsonValue | null;
	};
	'flows.getCaptchaDifficulty': {
		difficulty?: CleverReachJsonValue | null;
	};
	'flows.getEmbedCode': {
		/** The signup form HTML to place on a page. */
		form?: string | null;
		/** The script tag the form needs. */
		script?: string | null;
		/** The form's CSS. */
		styles?: string | null;
	};
	'flows.getSettings': {
		page?: {
			html?: CleverReachJsonValue | null;
		} | null;
	};
	'flows.list': Array<{
		client_id?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_update?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		playbook?: CleverReachJsonValue | null;
		setup?: CleverReachJsonValue | null;
	}>;
	'flows.listHistory': Array<CleverReachJsonValue>;
	'flows.resetCaptchaDifficulty': {
		difficulty?: CleverReachJsonValue | null;
	};
	'flows.restoreVersion': Array<CleverReachFlowFlow>;
	'flows.setCaptchaDifficulty': {
		difficulty?: CleverReachJsonValue | null;
	};
	'groups.addToBlacklist': boolean;
	'groups.clear': boolean;
	'groups.create': {
		backup?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imprint?: CleverReachJsonValue | null;
		last_changed?: CleverReachJsonValue | null;
		last_mailing?: CleverReachJsonValue | null;
		locked?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		receiver_info?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'groups.createAttribute': {
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
	};
	'groups.delete': boolean;
	'groups.deleteAttribute': boolean;
	'groups.get': {
		backup?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imprint?: CleverReachJsonValue | null;
		last_changed?: CleverReachJsonValue | null;
		last_mailing?: CleverReachJsonValue | null;
		locked?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		receiver_info?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'groups.getAdvancedStats': CleverReachJsonValue;
	'groups.getStats': {
		active_count?: CleverReachJsonValue | null;
		avg_points?: CleverReachJsonValue | null;
		bounce_count?: CleverReachJsonValue | null;
		inactive_count?: CleverReachJsonValue | null;
		order_count?: CleverReachJsonValue | null;
		quality?: CleverReachJsonValue | null;
		time?: CleverReachJsonValue | null;
		total_count?: CleverReachJsonValue | null;
	};
	'groups.list': Array<{
		backup?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imprint?: CleverReachJsonValue | null;
		last_changed?: CleverReachJsonValue | null;
		last_mailing?: CleverReachJsonValue | null;
		locked?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		receiver_info?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	}>;
	'groups.listAttributes': Array<{
		client_id?: CleverReachJsonValue | null;
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		groups_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		not_editable?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		used_in_form?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
		variable?: CleverReachJsonValue | null;
		visible?: CleverReachJsonValue | null;
	}>;
	'groups.listBasic': Array<{
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
	}>;
	'groups.listBlacklist': Array<string>;
	'groups.removeFromBlacklist': boolean;
	'groups.update': {
		backup?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imprint?: CleverReachJsonValue | null;
		last_changed?: CleverReachJsonValue | null;
		last_mailing?: CleverReachJsonValue | null;
		locked?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		receiver_info?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'groups.updateAttribute': {
		default_value?: CleverReachJsonValue | null;
		description?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		preview_value?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
	};
	'imprints.list': Array<CleverReachJsonValue>;
	'mailings.create': {
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	};
	'mailings.createTemplate': CleverReachJsonValue;
	'mailings.deleteChannel': CleverReachJsonValue;
	'mailings.get': {
		body_html?: CleverReachJsonValue | null;
		body_text?: CleverReachJsonValue | null;
		category_id?: CleverReachJsonValue | null;
		external_id?: CleverReachJsonValue | null;
		finished?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		is_campaign?: CleverReachJsonValue | null;
		is_dynamic?: CleverReachJsonValue | null;
		is_fixed?: CleverReachJsonValue | null;
		is_html?: CleverReachJsonValue | null;
		is_mailing?: CleverReachJsonValue | null;
		is_splittest?: CleverReachJsonValue | null;
		is_text?: CleverReachJsonValue | null;
		is_trackable?: CleverReachJsonValue | null;
		last_changed?: CleverReachJsonValue | null;
		last_version_id?: CleverReachJsonValue | null;
		m_type?: CleverReachJsonValue | null;
		mailing_groups?: {
			group_ids?: Array<CleverReachJsonValue> | null;
		} | null;
		name?: CleverReachJsonValue | null;
		position?: CleverReachJsonValue | null;
		ready?: CleverReachJsonValue | null;
		send_on?: CleverReachJsonValue | null;
		sender_email?: CleverReachJsonValue | null;
		sender_name?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
		started?: CleverReachJsonValue | null;
		subject?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
		type_name?: CleverReachJsonValue | null;
		unsubscribe_link?: CleverReachJsonValue | null;
	};
	'mailings.getChannel': {
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
	};
	'mailings.getRandomReceiver': {
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: CleverReachJsonValue | null;
	};
	'mailings.list': Record<
		string,
		Array<{
			body_html?: CleverReachJsonValue | null;
			body_text?: CleverReachJsonValue | null;
			category_id?: CleverReachJsonValue | null;
			external_id?: CleverReachJsonValue | null;
			finished?: CleverReachJsonValue | null;
			id?: CleverReachJsonValue | null;
			is_campaign?: CleverReachJsonValue | null;
			is_dynamic?: CleverReachJsonValue | null;
			is_fixed?: CleverReachJsonValue | null;
			is_html?: CleverReachJsonValue | null;
			is_mailing?: CleverReachJsonValue | null;
			is_splittest?: CleverReachJsonValue | null;
			is_text?: CleverReachJsonValue | null;
			is_trackable?: CleverReachJsonValue | null;
			last_changed?: CleverReachJsonValue | null;
			last_version_id?: CleverReachJsonValue | null;
			m_type?: CleverReachJsonValue | null;
			mailing_groups?: {
				group_ids?: Array<CleverReachJsonValue> | null;
			} | null;
			name?: CleverReachJsonValue | null;
			position?: CleverReachJsonValue | null;
			ready?: CleverReachJsonValue | null;
			send_on?: CleverReachJsonValue | null;
			sender_email?: CleverReachJsonValue | null;
			sender_name?: CleverReachJsonValue | null;
			stamp?: CleverReachJsonValue | null;
			started?: CleverReachJsonValue | null;
			subject?: CleverReachJsonValue | null;
			tags?: Array<CleverReachJsonValue> | null;
			type_name?: CleverReachJsonValue | null;
			unsubscribe_link?: CleverReachJsonValue | null;
		}>
	>;
	'mailings.listAgencyTemplates': {
		categories?: CleverReachJsonValue | null;
		templates?: CleverReachJsonValue | null;
	};
	'mailings.listChannels': Array<{
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
	}>;
	'mailings.listLinks': Array<{
		blocked?: CleverReachJsonValue | null;
		comment?: CleverReachJsonValue | null;
		created?: CleverReachJsonValue | null;
		display_name?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		link?: CleverReachJsonValue | null;
		mailings_id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		preview_url?: CleverReachJsonValue | null;
		url?: CleverReachJsonValue | null;
	}>;
	'mailings.listOrders': Array<CleverReachJsonValue>;
	'mailings.listUserTemplates': {
		categories?: CleverReachJsonValue | null;
		templates?: CleverReachJsonValue | null;
	};
	'mailings.sendPreview': boolean;
	'mailings.update': {
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	};
	'myContent.create': {
		cors?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_import?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		password?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		url?: CleverReachJsonValue | null;
	};
	'myContent.delete': boolean;
	'myContent.get': {
		cors?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_import?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		password?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		url?: CleverReachJsonValue | null;
	};
	'myContent.list': Array<{
		cors?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_import?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		password?: CleverReachJsonValue | null;
		url?: CleverReachJsonValue | null;
	}>;
	'myContent.update': {
		cors?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		last_import?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		password?: CleverReachJsonValue | null;
		url?: CleverReachJsonValue | null;
	};
	'playbooks.get': CleverReachJsonValue;
	'playbooks.getStep': CleverReachJsonValue;
	'receivers.activate': boolean;
	'receivers.addEvent': {
		groups_id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		type_id?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	};
	'receivers.addEventInGroup': {
		groups_id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		type_id?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	};
	'receivers.addOrder': {
		currency?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		price?: CleverReachJsonValue | null;
		product?: CleverReachJsonValue | null;
		product_id?: CleverReachJsonValue | null;
		quantity?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'receivers.addOrderInGroup': {
		currency?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		price?: CleverReachJsonValue | null;
		product?: CleverReachJsonValue | null;
		product_id?: CleverReachJsonValue | null;
		quantity?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'receivers.addTags': Array<string>;
	'receivers.addTagsInGroup': Array<string>;
	'receivers.changeEmail': {
		email?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
	};
	'receivers.clone': {
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
	};
	'receivers.create': {
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: CleverReachJsonValue | null;
	};
	'receivers.deactivate': boolean;
	'receivers.delete': boolean;
	'receivers.deleteFromGroup': boolean;
	'receivers.deleteMany': Array<{
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	}>;
	'receivers.deleteManyFromGroup': Array<{
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	}>;
	'receivers.deleteOrder': {
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	};
	'receivers.deleteOrderInGroup': {
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	};
	'receivers.get': {
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		events?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		groups?: Array<{
			active?: CleverReachJsonValue | null;
			bounced?: CleverReachJsonValue | null;
			groups_id?: CleverReachJsonValue | null;
			last_changed?: CleverReachJsonValue | null;
			name?: CleverReachJsonValue | null;
		}> | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		orders?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
	};
	'receivers.getAttributes': Array<{
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	}>;
	'receivers.getInGroup': {
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		events?: Array<{
			groups_id?: CleverReachJsonValue | null;
			mailing_id?: CleverReachJsonValue | null;
			stamp?: CleverReachJsonValue | null;
			type?: CleverReachJsonValue | null;
			type_id?: CleverReachJsonValue | null;
			value?: CleverReachJsonValue | null;
		}> | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		groups?: Array<{
			active?: CleverReachJsonValue | null;
			bounced?: CleverReachJsonValue | null;
			groups_id?: CleverReachJsonValue | null;
			last_changed?: CleverReachJsonValue | null;
			name?: CleverReachJsonValue | null;
		}> | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		orders?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
	};
	'receivers.getTags': Array<string>;
	'receivers.insertMany': Array<{
		id?: CleverReachJsonValue | null;
		log?: CleverReachJsonValue | null;
		status?: CleverReachJsonValue | null;
	}>;
	'receivers.list': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		events?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		orders?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
	}>;
	'receivers.listBounced': Array<CleverReachJsonValue>;
	'receivers.listByPost': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
	}>;
	'receivers.listEvents': Array<{
		groups_id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		type_id?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	}>;
	'receivers.listEventsInGroup': Array<{
		groups_id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
		type?: CleverReachJsonValue | null;
		type_id?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	}>;
	'receivers.listGroups': Array<string>;
	'receivers.listOrders': Array<CleverReachJsonValue>;
	'receivers.listOrdersInGroup': Array<{
		currency?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		price?: CleverReachJsonValue | null;
		product?: CleverReachJsonValue | null;
		product_id?: CleverReachJsonValue | null;
		quantity?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	}>;
	'receivers.listUsedTags': Array<string>;
	'receivers.removeFromGroups': Array<{
		id?: CleverReachJsonValue | null;
		success?: CleverReachJsonValue | null;
	}>;
	'receivers.removeTags': boolean;
	'receivers.removeTagsByOrigin': boolean;
	'receivers.search': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
	}>;
	'receivers.setAttribute': {
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	};
	'receivers.setAttributeInGroup': {
		id?: CleverReachJsonValue | null;
		name?: CleverReachJsonValue | null;
		value?: CleverReachJsonValue | null;
	};
	'receivers.update': {
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
	};
	'receivers.updateMany': Array<{
		id?: CleverReachJsonValue | null;
		log?: CleverReachJsonValue | null;
		status?: CleverReachJsonValue | null;
	}>;
	'receivers.updateManyPlus': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
	}>;
	'receivers.updateOrder': {
		currency?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		price?: CleverReachJsonValue | null;
		product?: CleverReachJsonValue | null;
		product_id?: CleverReachJsonValue | null;
		quantity?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'receivers.updateOrderInGroup': {
		currency?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		mailing_id?: CleverReachJsonValue | null;
		order_id?: CleverReachJsonValue | null;
		price?: CleverReachJsonValue | null;
		product?: CleverReachJsonValue | null;
		product_id?: CleverReachJsonValue | null;
		quantity?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stamp?: CleverReachJsonValue | null;
	};
	'receivers.upsertMany': Array<{
		id?: CleverReachJsonValue | null;
		log?: CleverReachJsonValue | null;
		status?: CleverReachJsonValue | null;
	}>;
	'receivers.upsertManyPlus': Array<{
		activated?: CleverReachJsonValue | null;
		active?: CleverReachJsonValue | null;
		attributes?: CleverReachJsonValue | null;
		bounced?: CleverReachJsonValue | null;
		click_rate?: CleverReachJsonValue | null;
		conversion_rate?: CleverReachJsonValue | null;
		deactivated?: CleverReachJsonValue | null;
		email?: CleverReachJsonValue | null;
		global_attributes?: CleverReachJsonValue | null;
		group_id?: CleverReachJsonValue | null;
		id?: CleverReachJsonValue | null;
		imported?: CleverReachJsonValue | null;
		last_client?: CleverReachJsonValue | null;
		last_ip?: CleverReachJsonValue | null;
		last_location?: CleverReachJsonValue | null;
		open_rate?: CleverReachJsonValue | null;
		points?: CleverReachJsonValue | null;
		registered?: CleverReachJsonValue | null;
		source?: CleverReachJsonValue | null;
		stars?: CleverReachJsonValue | null;
		tags?: Array<CleverReachJsonValue> | null;
	}>;
	'receivers.validateEmails': Array<CleverReachJsonValue>;
	'reports.delete': CleverReachJsonValue;
	'reports.get': CleverReachJsonValue;
	'reports.getStats': CleverReachJsonValue;
	'reports.list': Array<CleverReachJsonValue>;
	'reports.listReceivers': CleverReachJsonValue;
	'tags.countReceivers': number;
	'tags.countReceiversMatching': number;
	'tags.list': Array<{
		count?: CleverReachJsonValue | null;
		origin?: CleverReachJsonValue | null;
		tag?: CleverReachJsonValue | null;
	}>;
	'tags.listSuper': Array<CleverReachJsonValue>;
	'token.getTtl': {
		date?: CleverReachJsonValue | null;
		ttl?: CleverReachJsonValue | null;
	};
	'token.validate': string;
	'webhooks.delete': CleverReachJsonValue;
	'webhooks.deleteForCondition': CleverReachJsonValue;
	'webhooks.list': CleverReachJsonValue;
	'webhooks.register': {
		success?: boolean | null;
		/** Whether the registration's call token and secret were stored on this tenant, where the webhook check reads them. When false, events to this endpoint are refused: delete the registration (webhooks.delete) and register again once the tenant's key store works. */
		tokens_stored?: boolean | null;
	};
};
