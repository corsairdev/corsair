// Generated from EspoCrm's OpenAPI spec (https://docs.espocrm.com/api/spec.json,
// fetched 2026-12-11); espocrm-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type EspoCrmJsonValue =
	| null
	| boolean
	| number
	| string
	| EspoCrmJsonValue[]
	| { [key: string]: EspoCrmJsonValue | undefined };

export const ESPOCRM_OPERATION_IDS = [
	'accounts.calls.link',
	'accounts.calls.list',
	'accounts.calls.unlink',
	'accounts.callsPrimary.link',
	'accounts.callsPrimary.list',
	'accounts.callsPrimary.unlink',
	'accounts.cases.link',
	'accounts.cases.list',
	'accounts.cases.unlink',
	'accounts.contacts.link',
	'accounts.contacts.list',
	'accounts.contacts.unlink',
	'accounts.contactsPrimary.link',
	'accounts.contactsPrimary.list',
	'accounts.contactsPrimary.unlink',
	'accounts.create',
	'accounts.delete',
	'accounts.documents.link',
	'accounts.documents.list',
	'accounts.documents.unlink',
	'accounts.emails.link',
	'accounts.emails.list',
	'accounts.emails.unlink',
	'accounts.emailsPrimary.link',
	'accounts.emailsPrimary.list',
	'accounts.emailsPrimary.unlink',
	'accounts.get',
	'accounts.list',
	'accounts.meetings.link',
	'accounts.meetings.list',
	'accounts.meetings.unlink',
	'accounts.meetingsPrimary.link',
	'accounts.meetingsPrimary.list',
	'accounts.meetingsPrimary.unlink',
	'accounts.opportunities.link',
	'accounts.opportunities.list',
	'accounts.opportunities.unlink',
	'accounts.portalUsers.link',
	'accounts.portalUsers.list',
	'accounts.portalUsers.unlink',
	'accounts.targetLists.link',
	'accounts.targetLists.list',
	'accounts.targetLists.unlink',
	'accounts.tasks.link',
	'accounts.tasks.list',
	'accounts.tasks.unlink',
	'accounts.tasksPrimary.link',
	'accounts.tasksPrimary.list',
	'accounts.tasksPrimary.unlink',
	'accounts.teams.link',
	'accounts.teams.list',
	'accounts.teams.unlink',
	'accounts.update',
	'calls.contacts.link',
	'calls.contacts.list',
	'calls.contacts.unlink',
	'calls.create',
	'calls.delete',
	'calls.get',
	'calls.leads.link',
	'calls.leads.list',
	'calls.leads.unlink',
	'calls.list',
	'calls.teams.link',
	'calls.teams.list',
	'calls.teams.unlink',
	'calls.update',
	'calls.users.link',
	'calls.users.list',
	'calls.users.unlink',
	'campaigns.accounts.link',
	'campaigns.accounts.list',
	'campaigns.accounts.unlink',
	'campaigns.contacts.link',
	'campaigns.contacts.list',
	'campaigns.contacts.unlink',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.excludingTargetLists.link',
	'campaigns.excludingTargetLists.list',
	'campaigns.excludingTargetLists.unlink',
	'campaigns.get',
	'campaigns.leads.link',
	'campaigns.leads.list',
	'campaigns.leads.unlink',
	'campaigns.list',
	'campaigns.opportunities.link',
	'campaigns.opportunities.list',
	'campaigns.opportunities.unlink',
	'campaigns.targetLists.link',
	'campaigns.targetLists.list',
	'campaigns.targetLists.unlink',
	'campaigns.teams.link',
	'campaigns.teams.list',
	'campaigns.teams.unlink',
	'campaigns.update',
	'cases.articles.link',
	'cases.articles.list',
	'cases.articles.unlink',
	'cases.calls.link',
	'cases.calls.list',
	'cases.calls.unlink',
	'cases.collaborators.link',
	'cases.collaborators.list',
	'cases.collaborators.unlink',
	'cases.contacts.link',
	'cases.contacts.list',
	'cases.contacts.unlink',
	'cases.create',
	'cases.delete',
	'cases.emails.link',
	'cases.emails.list',
	'cases.emails.unlink',
	'cases.get',
	'cases.list',
	'cases.meetings.link',
	'cases.meetings.list',
	'cases.meetings.unlink',
	'cases.tasks.link',
	'cases.tasks.list',
	'cases.tasks.unlink',
	'cases.teams.link',
	'cases.teams.list',
	'cases.teams.unlink',
	'cases.update',
	'contacts.accounts.link',
	'contacts.accounts.list',
	'contacts.accounts.unlink',
	'contacts.calls.link',
	'contacts.calls.list',
	'contacts.calls.unlink',
	'contacts.cases.link',
	'contacts.cases.list',
	'contacts.cases.unlink',
	'contacts.casesPrimary.link',
	'contacts.casesPrimary.list',
	'contacts.casesPrimary.unlink',
	'contacts.create',
	'contacts.delete',
	'contacts.documents.link',
	'contacts.documents.list',
	'contacts.documents.unlink',
	'contacts.emails.link',
	'contacts.emails.list',
	'contacts.emails.unlink',
	'contacts.get',
	'contacts.list',
	'contacts.meetings.link',
	'contacts.meetings.list',
	'contacts.meetings.unlink',
	'contacts.opportunities.link',
	'contacts.opportunities.list',
	'contacts.opportunities.unlink',
	'contacts.opportunitiesPrimary.link',
	'contacts.opportunitiesPrimary.list',
	'contacts.opportunitiesPrimary.unlink',
	'contacts.targetLists.link',
	'contacts.targetLists.list',
	'contacts.targetLists.unlink',
	'contacts.tasks.link',
	'contacts.tasks.list',
	'contacts.tasks.unlink',
	'contacts.tasksPrimary.link',
	'contacts.tasksPrimary.list',
	'contacts.tasksPrimary.unlink',
	'contacts.teams.link',
	'contacts.teams.list',
	'contacts.teams.unlink',
	'contacts.update',
	'documents.accounts.link',
	'documents.accounts.list',
	'documents.accounts.unlink',
	'documents.contacts.link',
	'documents.contacts.list',
	'documents.contacts.unlink',
	'documents.create',
	'documents.delete',
	'documents.get',
	'documents.leads.link',
	'documents.leads.list',
	'documents.leads.unlink',
	'documents.list',
	'documents.opportunities.link',
	'documents.opportunities.list',
	'documents.opportunities.unlink',
	'documents.teams.link',
	'documents.teams.list',
	'documents.teams.unlink',
	'documents.update',
	'emails.assignedUsers.link',
	'emails.assignedUsers.list',
	'emails.assignedUsers.unlink',
	'emails.create',
	'emails.delete',
	'emails.get',
	'emails.list',
	'emails.replies.link',
	'emails.replies.list',
	'emails.replies.unlink',
	'emails.tasks.link',
	'emails.tasks.list',
	'emails.tasks.unlink',
	'emails.teams.link',
	'emails.teams.list',
	'emails.teams.unlink',
	'emails.update',
	'emails.users.link',
	'emails.users.list',
	'emails.users.unlink',
	'knowledgeBaseArticles.cases.link',
	'knowledgeBaseArticles.cases.list',
	'knowledgeBaseArticles.cases.unlink',
	'knowledgeBaseArticles.create',
	'knowledgeBaseArticles.delete',
	'knowledgeBaseArticles.get',
	'knowledgeBaseArticles.list',
	'knowledgeBaseArticles.teams.link',
	'knowledgeBaseArticles.teams.list',
	'knowledgeBaseArticles.teams.unlink',
	'knowledgeBaseArticles.update',
	'leads.calls.link',
	'leads.calls.list',
	'leads.calls.unlink',
	'leads.cases.link',
	'leads.cases.list',
	'leads.cases.unlink',
	'leads.create',
	'leads.delete',
	'leads.documents.link',
	'leads.documents.list',
	'leads.documents.unlink',
	'leads.emails.link',
	'leads.emails.list',
	'leads.emails.unlink',
	'leads.get',
	'leads.list',
	'leads.meetings.link',
	'leads.meetings.list',
	'leads.meetings.unlink',
	'leads.targetLists.link',
	'leads.targetLists.list',
	'leads.targetLists.unlink',
	'leads.tasks.link',
	'leads.tasks.list',
	'leads.tasks.unlink',
	'leads.teams.link',
	'leads.teams.list',
	'leads.teams.unlink',
	'leads.update',
	'meetings.contacts.link',
	'meetings.contacts.list',
	'meetings.contacts.unlink',
	'meetings.create',
	'meetings.delete',
	'meetings.get',
	'meetings.leads.link',
	'meetings.leads.list',
	'meetings.leads.unlink',
	'meetings.list',
	'meetings.teams.link',
	'meetings.teams.list',
	'meetings.teams.unlink',
	'meetings.update',
	'meetings.users.link',
	'meetings.users.list',
	'meetings.users.unlink',
	'opportunities.calls.link',
	'opportunities.calls.list',
	'opportunities.calls.unlink',
	'opportunities.contacts.link',
	'opportunities.contacts.list',
	'opportunities.contacts.unlink',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.documents.link',
	'opportunities.documents.list',
	'opportunities.documents.unlink',
	'opportunities.emails.link',
	'opportunities.emails.list',
	'opportunities.emails.unlink',
	'opportunities.get',
	'opportunities.list',
	'opportunities.meetings.link',
	'opportunities.meetings.list',
	'opportunities.meetings.unlink',
	'opportunities.tasks.link',
	'opportunities.tasks.list',
	'opportunities.tasks.unlink',
	'opportunities.teams.link',
	'opportunities.teams.list',
	'opportunities.teams.unlink',
	'opportunities.update',
	'targetLists.accounts.link',
	'targetLists.accounts.list',
	'targetLists.accounts.unlink',
	'targetLists.campaigns.link',
	'targetLists.campaigns.list',
	'targetLists.campaigns.unlink',
	'targetLists.campaignsExcluding.link',
	'targetLists.campaignsExcluding.list',
	'targetLists.campaignsExcluding.unlink',
	'targetLists.contacts.link',
	'targetLists.contacts.list',
	'targetLists.contacts.unlink',
	'targetLists.create',
	'targetLists.delete',
	'targetLists.get',
	'targetLists.leads.link',
	'targetLists.leads.list',
	'targetLists.leads.unlink',
	'targetLists.list',
	'targetLists.teams.link',
	'targetLists.teams.list',
	'targetLists.teams.unlink',
	'targetLists.update',
	'targetLists.users.link',
	'targetLists.users.list',
	'targetLists.users.unlink',
	'tasks.collaborators.link',
	'tasks.collaborators.list',
	'tasks.collaborators.unlink',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.teams.link',
	'tasks.teams.list',
	'tasks.teams.unlink',
	'tasks.update',
	'teams.get',
	'teams.list',
	'users.accounts.link',
	'users.accounts.list',
	'users.accounts.unlink',
	'users.calls.link',
	'users.calls.list',
	'users.calls.unlink',
	'users.emails.link',
	'users.emails.list',
	'users.emails.unlink',
	'users.get',
	'users.list',
	'users.meetings.link',
	'users.meetings.list',
	'users.meetings.unlink',
	'users.targetLists.link',
	'users.targetLists.list',
	'users.targetLists.unlink',
	'users.tasks.link',
	'users.tasks.list',
	'users.tasks.unlink',
	'users.teams.link',
	'users.teams.list',
	'users.teams.unlink',
	'users.update',
] as const;

export type EspoCrmOperationId = (typeof ESPOCRM_OPERATION_IDS)[number];

/** A where item. */
export type EspoCrmWhereItemInput = {
	/** An operator. */
	type:
		| 'and'
		| 'or'
		| 'not'
		| 'subQueryNotIn'
		| 'subQueryIn'
		| 'expression'
		| 'in'
		| 'notIn'
		| 'equals'
		| 'notEquals'
		| 'on'
		| 'notOn'
		| 'like'
		| 'notLike'
		| 'startsWith'
		| 'endsWith'
		| 'contains'
		| 'notContains'
		| 'greaterThan'
		| 'lessThan'
		| 'greaterThanOrEquals'
		| 'lessThanOrEquals'
		| 'after'
		| 'before'
		| 'between'
		| 'ever'
		| 'any'
		| 'none'
		| 'isNull'
		| 'isNotNull'
		| 'isTrue'
		| 'isFalse'
		| 'today'
		| 'past'
		| 'future'
		| 'lastSevenDays'
		| 'lastXDays'
		| 'nextXDays'
		| 'olderThanXDays'
		| 'afterXDays'
		| 'currentMonth'
		| 'nextMonth'
		| 'lastMonth'
		| 'currentQuarter'
		| 'lastQuarter'
		| 'currentYear'
		| 'lastYear'
		| 'currentFiscalYear'
		| 'lastFiscalYear'
		| 'currentFiscalQuarter'
		| 'lastFiscalQuarter'
		| 'arrayAnyOf'
		| 'arrayNoneOf'
		| 'arrayAllOf'
		| 'arrayIsEmpty'
		| 'arrayIsNotEmpty'
		| 'linkedWith'
		| 'notLinkedWith'
		| 'linkedWithAll'
		| 'isLinked'
		| 'isNotLinked';
	/** An attribute or field. */
	attribute?: string;
	/** A value. A scalar, or an array of strings. */
	value?:
		| (string | number | boolean)
		| null
		| Array<EspoCrmWhereItemInput>
		| Array<string>;
	/** Set true for date-time fields. */
	dateTime?: boolean;
	/** A time zone. For date-time fields. */
	timeZone?: string;
};

export type EspoCrmAccount = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** A one-line string. */
	website?: string | null;
	/** A primary email address. */
	emailAddress?: string | null;
	/** Multiple email addresses */
	emailAddressData?: Array<{
		emailAddress?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		lower?: string | null;
	}> | null;
	/** A primary phone number. */
	phoneNumber?: string | null;
	/** Multiple phone numbers. */
	phoneNumberData?: Array<{
		phoneNumber?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		type?: string | null;
	}> | null;
	type?: string | null;
	industry?: string | null;
	/** A one-line string. */
	sicCode?: string | null;
	/** A multi-line text. */
	billingAddressStreet?: string | null;
	/** A one-line string. */
	billingAddressCity?: string | null;
	/** A one-line string. */
	billingAddressState?: string | null;
	/** A one-line string. */
	billingAddressCountry?: string | null;
	/** A one-line string. */
	billingAddressPostalCode?: string | null;
	/** A multi-line text. */
	shippingAddressStreet?: string | null;
	/** A one-line string. */
	shippingAddressCity?: string | null;
	/** A one-line string. */
	shippingAddressState?: string | null;
	/** A one-line string. */
	shippingAddressCountry?: string | null;
	/** A one-line string. */
	shippingAddressPostalCode?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** An ID of the record of the Campaign type. */
	campaignId?: string | null;
	/** A foreign record name. */
	campaignName?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the TargetList type. */
	targetListsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	targetListsNames?: Record<string, string> | null;
	targetListId?: string | null;
	/** A foreign record name. */
	targetListName?: string | null;
	/** An ID of the record of the Lead type. */
	originalLeadId?: string | null;
	/** A foreign record name. */
	originalLeadName?: string | null;
	emailAddressIsOptedOut?: boolean | null;
	emailAddressIsInvalid?: boolean | null;
	phoneNumberIsOptedOut?: boolean | null;
	phoneNumberIsInvalid?: boolean | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmCall = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	status?: string | null;
	/** A timestamp in UTC. */
	dateStart?: string | null;
	/** A timestamp in UTC. */
	dateEnd?: string | null;
	direction?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** A foreign record ID. */
	parentId?: string | null;
	/** An entity type. */
	parentType?: string | null;
	/** A foreign record name. */
	parentName?: string | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** A one-line string. */
	uid?: string | null;
	acceptanceStatus?: string | null;
	/** IDs of records of the User type. */
	usersIds?: Array<string> | null;
	/** An {ID => record name} map. */
	usersNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	usersColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	/** IDs of records of the Contact type. */
	contactsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	contactsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	contactsColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	/** IDs of records of the Lead type. */
	leadsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	leadsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	leadsColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
};

export type EspoCrmCampaign = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	status?: string | null;
	type?: string | null;
	/** A date. */
	startDate?: string | null;
	/** A date. */
	endDate?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the TargetList type. */
	targetListsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	targetListsNames?: Record<string, string> | null;
	/** IDs of records of the TargetList type. */
	excludingTargetListsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	excludingTargetListsNames?: Record<string, string> | null;
	sentCount?: number | null;
	openedCount?: number | null;
	clickedCount?: number | null;
	optedInCount?: number | null;
	optedOutCount?: number | null;
	bouncedCount?: number | null;
	hardBouncedCount?: number | null;
	softBouncedCount?: number | null;
	leadCreatedCount?: number | null;
	/** A currency amount. */
	revenue?: number | null;
	/** A code. */
	revenueCurrency?: string | null;
	/** A currency amount. */
	budget?: number | null;
	/** A code. */
	budgetCurrency?: string | null;
	/** An ID of the record of the Template type. */
	contactsTemplateId?: string | null;
	/** A foreign record name. */
	contactsTemplateName?: string | null;
	/** An ID of the record of the Template type. */
	leadsTemplateId?: string | null;
	/** A foreign record name. */
	leadsTemplateName?: string | null;
	/** An ID of the record of the Template type. */
	accountsTemplateId?: string | null;
	/** A foreign record name. */
	accountsTemplateName?: string | null;
	/** An ID of the record of the Template type. */
	usersTemplateId?: string | null;
	/** A foreign record name. */
	usersTemplateName?: string | null;
	mailMergeOnlyWithAddress?: boolean | null;
	/** A currency amount converted to the default currency. */
	revenueConverted?: number | null;
	/** A currency amount converted to the default currency. */
	budgetConverted?: number | null;
};

export type EspoCrmCase = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** An auto-increment number. */
	number?: number | null;
	status?: string | null;
	priority?: string | null;
	type?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** An ID of the record of the Lead type. */
	leadId?: string | null;
	/** A foreign record name. */
	leadName?: string | null;
	/** An ID of the record of the Contact type. */
	contactId?: string | null;
	/** A foreign record name. */
	contactName?: string | null;
	/** IDs of records of the Contact type. */
	contactsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	contactsNames?: Record<string, string> | null;
	/** An ID of the record of the InboundEmail type. */
	inboundEmailId?: string | null;
	/** A foreign record name. */
	inboundEmailName?: string | null;
	originalEmailId?: string | null;
	/** A foreign record name. */
	originalEmailName?: string | null;
	isInternal?: boolean | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the User type. */
	collaboratorsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	collaboratorsNames?: Record<string, string> | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmContact = {
	/** An ID. */
	id?: string | null;
	salutationName?: string | null;
	/** A one-line string. */
	firstName?: string | null;
	/** A one-line string. */
	lastName?: string | null;
	/** A one-line string. */
	title?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** A primary email address. */
	emailAddress?: string | null;
	/** Multiple email addresses */
	emailAddressData?: Array<{
		emailAddress?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		lower?: string | null;
	}> | null;
	/** A primary phone number. */
	phoneNumber?: string | null;
	/** Multiple phone numbers. */
	phoneNumberData?: Array<{
		phoneNumber?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		type?: string | null;
	}> | null;
	doNotCall?: boolean | null;
	/** A multi-line text. */
	addressStreet?: string | null;
	/** A one-line string. */
	addressCity?: string | null;
	/** A one-line string. */
	addressState?: string | null;
	/** A one-line string. */
	addressCountry?: string | null;
	/** A one-line string. */
	addressPostalCode?: string | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** IDs of records of the Account type. */
	accountsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	accountsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	accountsColumns?: Record<
		string,
		{
			role?: string | null;
			isInactive?: boolean | null;
		}
	> | null;
	/** A one-line string. */
	accountRole?: string | null;
	accountIsInactive?: boolean | null;
	accountType?: string | null;
	opportunityRole?: string | null;
	acceptanceStatusMeetings?: string | null;
	acceptanceStatusCalls?: string | null;
	/** An ID of the record of the Campaign type. */
	campaignId?: string | null;
	/** A foreign record name. */
	campaignName?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the TargetList type. */
	targetListsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	targetListsNames?: Record<string, string> | null;
	targetListId?: string | null;
	/** A foreign record name. */
	targetListName?: string | null;
	/** An ID of the record of the User type. */
	portalUserId?: string | null;
	/** A foreign record name. */
	portalUserName?: string | null;
	hasPortalUser?: boolean | null;
	/** An ID of the record of the Lead type. */
	originalLeadId?: string | null;
	/** A foreign record name. */
	originalLeadName?: string | null;
	originalEmailId?: string | null;
	/** A foreign record name. */
	originalEmailName?: string | null;
	/** A one-line string. */
	middleName?: string | null;
	emailAddressIsOptedOut?: boolean | null;
	emailAddressIsInvalid?: boolean | null;
	phoneNumberIsOptedOut?: boolean | null;
	phoneNumberIsInvalid?: boolean | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmDocument = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** An ID of the record of the Attachment type. */
	fileId?: string | null;
	/** A foreign record name. */
	fileName?: string | null;
	status?: string | null;
	type?: string | null;
	/** A date. */
	publishDate?: string | null;
	/** A date. */
	expirationDate?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the Account type. */
	accountsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	accountsNames?: Record<string, string> | null;
	/** An ID of the record of the DocumentFolder type. */
	folderId?: string | null;
	/** A foreign record name. */
	folderName?: string | null;
};

export type EspoCrmEmail = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** A one-line string. */
	subject?: string | null;
	/** A one-line string. */
	fromName?: string | null;
	/** A one-line string. */
	fromAddress?: string | null;
	/** A one-line string. */
	fromString?: string | null;
	/** A one-line string. */
	replyToString?: string | null;
	/** A one-line string. */
	replyToName?: string | null;
	/** A one-line string. */
	replyToAddress?: string | null;
	/** A one-line string. */
	from?: string | null;
	/** A one-line string. */
	to?: string | null;
	/** A one-line string. */
	cc?: string | null;
	/** A one-line string. */
	bcc?: string | null;
	/** A one-line string. */
	replyTo?: string | null;
	/** A one-line string. */
	personStringData?: string | null;
	isRead?: boolean | null;
	isNotRead?: boolean | null;
	isReplied?: boolean | null;
	isNotReplied?: boolean | null;
	isImportant?: boolean | null;
	inTrash?: boolean | null;
	inArchive?: boolean | null;
	folderId?: string | null;
	isUsers?: boolean | null;
	/** A foreign record name. */
	folderName?: string | null;
	folderStringId?: string | null;
	/** A foreign record name. */
	folderStringName?: string | null;
	/** A one-line string. */
	messageId?: string | null;
	/** A one-line string. */
	messageIdInternal?: string | null;
	/** A one-line string. */
	emailAddress?: string | null;
	/** An ID of the record of the EmailAddress type. */
	fromEmailAddressId?: string | null;
	/** A foreign record name. */
	fromEmailAddressName?: string | null;
	/** IDs of records of the EmailAddress type. */
	toEmailAddressesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	toEmailAddressesNames?: Record<string, string> | null;
	/** IDs of records of the EmailAddress type. */
	ccEmailAddressesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	ccEmailAddressesNames?: Record<string, string> | null;
	/** IDs of records of the EmailAddress type. */
	bccEmailAddressesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	bccEmailAddressesNames?: Record<string, string> | null;
	/** IDs of records of the EmailAddress type. */
	replyToEmailAddressesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	replyToEmailAddressesNames?: Record<string, string> | null;
	/** A multi-line text. */
	bodyPlain?: string | null;
	/** A multi-line text. */
	body?: string | null;
	isHtml?: boolean | null;
	status?: string | null;
	hasAttachment?: boolean | null;
	/** A foreign record ID. */
	parentId?: string | null;
	/** An entity type. */
	parentType?: string | null;
	/** A foreign record name. */
	parentName?: string | null;
	/** A timestamp in UTC. */
	dateSent?: string | null;
	/** A timestamp in UTC. */
	deliveryDate?: string | null;
	/** A timestamp in UTC. */
	sendAt?: string | null;
	isAutoReply?: boolean | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	sentById?: string | null;
	/** A foreign record name. */
	sentByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** An ID of the record of the Email type. */
	repliedId?: string | null;
	/** A foreign record name. */
	repliedName?: string | null;
	/** IDs of records of the Email type. */
	repliesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	repliesNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	repliesColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	isSystem?: boolean | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the User type. */
	usersIds?: Array<string> | null;
	/** An {ID => record name} map. */
	usersNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	usersColumns?: Record<
		string,
		{
			inTrash?: boolean | null;
			folderId?: string | null;
			inArchive?: boolean | null;
			isRead?: boolean | null;
		}
	> | null;
	/** IDs of records of the User type. */
	assignedUsersIds?: Array<string> | null;
	/** An {ID => record name} map. */
	assignedUsersNames?: Record<string, string> | null;
	/** IDs of records of the InboundEmail type. */
	inboundEmailsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	inboundEmailsNames?: Record<string, string> | null;
	/** IDs of records of the EmailAccount type. */
	emailAccountsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	emailAccountsNames?: Record<string, string> | null;
	/** A multi-line text. */
	icsContents?: string | null;
	/** A one-line string. */
	icsEventUid?: string | null;
	/** Specified if the 'icsEventDateStart' field is all-day. */
	icsEventDateStart?: string | null;
	icsEventDateStartDate?: string | null;
	/** A foreign record ID. */
	createdEventId?: string | null;
	/** An entity type. */
	createdEventType?: string | null;
	/** A foreign record name. */
	createdEventName?: string | null;
	/** An ID of the record of the GroupEmailFolder type. */
	groupFolderId?: string | null;
	/** A foreign record name. */
	groupFolderName?: string | null;
	groupStatusFolder?: string | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** IDs of records of the Task type. */
	tasksIds?: Array<string> | null;
	/** An {ID => record name} map. */
	tasksNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	tasksColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
};

export type EspoCrmKnowledgeBaseArticle = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	status?: string | null;
	language?: string | null;
	type?: string | null;
	/** IDs of records of the Portal type. */
	portalsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	portalsNames?: Record<string, string> | null;
	/** A date. */
	publishDate?: string | null;
	/** A date. */
	expirationDate?: string | null;
	order?: number | null;
	/** A multi-line text. */
	description?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the KnowledgeBaseCategory type. */
	categoriesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	categoriesNames?: Record<string, string> | null;
	/** A multi-line text. */
	body?: string | null;
	/** A multi-line text. */
	bodyPlain?: string | null;
};

export type EspoCrmLead = {
	/** An ID. */
	id?: string | null;
	salutationName?: string | null;
	/** A one-line string. */
	firstName?: string | null;
	/** A one-line string. */
	lastName?: string | null;
	/** A one-line string. */
	title?: string | null;
	status?: string | null;
	source?: string | null;
	industry?: string | null;
	/** A currency amount. */
	opportunityAmount?: number | null;
	/** A code. */
	opportunityAmountCurrency?: string | null;
	/** A currency amount converted to the default currency. */
	opportunityAmountConverted?: number | null;
	/** A one-line string. */
	website?: string | null;
	/** A multi-line text. */
	addressStreet?: string | null;
	/** A one-line string. */
	addressCity?: string | null;
	/** A one-line string. */
	addressState?: string | null;
	/** A one-line string. */
	addressCountry?: string | null;
	/** A one-line string. */
	addressPostalCode?: string | null;
	/** A primary email address. */
	emailAddress?: string | null;
	/** Multiple email addresses */
	emailAddressData?: Array<{
		emailAddress?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		lower?: string | null;
	}> | null;
	/** A primary phone number. */
	phoneNumber?: string | null;
	/** Multiple phone numbers. */
	phoneNumberData?: Array<{
		phoneNumber?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		type?: string | null;
	}> | null;
	doNotCall?: boolean | null;
	/** A multi-line text. */
	description?: string | null;
	/** A timestamp in UTC. */
	convertedAt?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** A one-line string. */
	accountName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	acceptanceStatusMeetings?: string | null;
	acceptanceStatusCalls?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** An ID of the record of the Campaign type. */
	campaignId?: string | null;
	/** A foreign record name. */
	campaignName?: string | null;
	/** An ID of the record of the Account type. */
	createdAccountId?: string | null;
	/** A foreign record name. */
	createdAccountName?: string | null;
	/** An ID of the record of the Contact type. */
	createdContactId?: string | null;
	/** A foreign record name. */
	createdContactName?: string | null;
	/** An ID of the record of the Opportunity type. */
	createdOpportunityId?: string | null;
	/** A foreign record name. */
	createdOpportunityName?: string | null;
	/** IDs of records of the TargetList type. */
	targetListsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	targetListsNames?: Record<string, string> | null;
	targetListId?: string | null;
	/** A foreign record name. */
	targetListName?: string | null;
	originalEmailId?: string | null;
	/** A foreign record name. */
	originalEmailName?: string | null;
	/** A one-line string. */
	middleName?: string | null;
	emailAddressIsOptedOut?: boolean | null;
	emailAddressIsInvalid?: boolean | null;
	phoneNumberIsOptedOut?: boolean | null;
	phoneNumberIsInvalid?: boolean | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmMeeting = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	status?: string | null;
	/** Specified if the 'dateStart' field is all-day. */
	dateStart?: string | null;
	dateStartDate?: string | null;
	/** Specified if the 'dateEnd' field is all-day. */
	dateEnd?: string | null;
	dateEndDate?: string | null;
	isAllDay?: boolean | null;
	/** A multi-line text. */
	description?: string | null;
	/** A foreign record ID. */
	parentId?: string | null;
	/** An entity type. */
	parentType?: string | null;
	/** A foreign record name. */
	parentName?: string | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** A one-line string. */
	uid?: string | null;
	/** A one-line string. */
	joinUrl?: string | null;
	acceptanceStatus?: string | null;
	/** IDs of records of the User type. */
	usersIds?: Array<string> | null;
	/** An {ID => record name} map. */
	usersNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	usersColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	/** IDs of records of the Contact type. */
	contactsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	contactsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	contactsColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	/** IDs of records of the Lead type. */
	leadsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	leadsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	leadsColumns?: Record<
		string,
		{
			status?: string | null;
		}
	> | null;
	sourceEmailId?: string | null;
	/** A foreign record name. */
	sourceEmailName?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmOpportunity = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** A currency amount. */
	amount?: number | null;
	/** A code. */
	amountCurrency?: string | null;
	/** A currency amount converted to the default currency. */
	amountConverted?: number | null;
	amountWeightedConverted?: number | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** IDs of records of the Contact type. */
	contactsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	contactsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	contactsColumns?: Record<
		string,
		{
			role?: string | null;
		}
	> | null;
	/** An ID of the record of the Contact type. */
	contactId?: string | null;
	/** A foreign record name. */
	contactName?: string | null;
	stage?: string | null;
	lastStage?: string | null;
	probability?: number | null;
	leadSource?: string | null;
	/** A date. */
	closeDate?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** An ID of the record of the Campaign type. */
	campaignId?: string | null;
	/** A foreign record name. */
	campaignName?: string | null;
	/** An ID of the record of the Lead type. */
	originalLeadId?: string | null;
	/** A foreign record name. */
	originalLeadName?: string | null;
	contactRole?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmTargetList = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** An ID of the record of the TargetListCategory type. */
	categoryId?: string | null;
	/** A foreign record name. */
	categoryName?: string | null;
	entryCount?: number | null;
	optedOutCount?: number | null;
	/** A multi-line text. */
	description?: string | null;
	sourceCampaignId?: string | null;
	/** A foreign record name. */
	sourceCampaignName?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	targetStatus?: string | null;
	isOptedOut?: boolean | null;
};

export type EspoCrmTask = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	status?: string | null;
	priority?: string | null;
	/** Specified if the 'dateStart' field is all-day. */
	dateStart?: string | null;
	dateStartDate?: string | null;
	/** Specified if the 'dateEnd' field is all-day. */
	dateEnd?: string | null;
	dateEndDate?: string | null;
	/** A timestamp in UTC. */
	dateCompleted?: string | null;
	/** A multi-line text. */
	description?: string | null;
	/** A foreign record ID. */
	parentId?: string | null;
	/** An entity type. */
	parentType?: string | null;
	/** A foreign record name. */
	parentName?: string | null;
	/** An ID of the record of the Account type. */
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** An ID of the record of the Contact type. */
	contactId?: string | null;
	/** A foreign record name. */
	contactName?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the User type. */
	modifiedById?: string | null;
	/** A foreign record name. */
	modifiedByName?: string | null;
	/** An ID of the record of the User type. */
	assignedUserId?: string | null;
	/** A foreign record name. */
	assignedUserName?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** IDs of records of the User type. */
	collaboratorsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	collaboratorsNames?: Record<string, string> | null;
	/** A timestamp in UTC. */
	streamUpdatedAt?: string | null;
};

export type EspoCrmTeam = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	name?: string | null;
	/** IDs of records of the Role type. */
	rolesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	rolesNames?: Record<string, string> | null;
	/** A multi-enum. */
	positionList?: Array<string> | null;
	/** An ID of the record of the LayoutSet type. */
	layoutSetId?: string | null;
	/** A foreign record name. */
	layoutSetName?: string | null;
	/** An ID of the record of the WorkingTimeCalendar type. */
	workingTimeCalendarId?: string | null;
	/** A foreign record name. */
	workingTimeCalendarName?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
};

export type EspoCrmUser = {
	/** An ID. */
	id?: string | null;
	/** A one-line string. */
	userName?: string | null;
	type?: string | null;
	authMethod?: string | null;
	salutationName?: string | null;
	/** A one-line string. */
	firstName?: string | null;
	/** A one-line string. */
	lastName?: string | null;
	isActive?: boolean | null;
	/** A one-line string. */
	title?: string | null;
	/** A one-line string. */
	position?: string | null;
	/** A primary email address. */
	emailAddress?: string | null;
	/** Multiple email addresses */
	emailAddressData?: Array<{
		emailAddress?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		lower?: string | null;
	}> | null;
	/** A primary phone number. */
	phoneNumber?: string | null;
	/** Multiple phone numbers. */
	phoneNumberData?: Array<{
		phoneNumber?: string | null;
		primary?: boolean | null;
		optOut?: boolean | null;
		invalid?: boolean | null;
		type?: string | null;
	}> | null;
	/** An ID of the record of the Team type. */
	defaultTeamId?: string | null;
	/** A foreign record name. */
	defaultTeamName?: string | null;
	acceptanceStatusMeetings?: string | null;
	acceptanceStatusCalls?: string | null;
	/** IDs of records of the Team type. */
	teamsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	teamsNames?: Record<string, string> | null;
	/** An {ID => object} map. Relationship column values. */
	teamsColumns?: Record<
		string,
		{
			role?: string | null;
		}
	> | null;
	/** IDs of records of the Role type. */
	rolesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	rolesNames?: Record<string, string> | null;
	/** IDs of records of the Portal type. */
	portalsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	portalsNames?: Record<string, string> | null;
	/** IDs of records of the PortalRole type. */
	portalRolesIds?: Array<string> | null;
	/** An {ID => record name} map. */
	portalRolesNames?: Record<string, string> | null;
	/** An ID of the record of the Contact type. */
	contactId?: string | null;
	/** A foreign record name. */
	contactName?: string | null;
	/** IDs of records of the Account type. */
	accountsIds?: Array<string> | null;
	/** An {ID => record name} map. */
	accountsNames?: Record<string, string> | null;
	accountId?: string | null;
	/** A foreign record name. */
	accountName?: string | null;
	/** An ID of the record of the Attachment type. */
	avatarId?: string | null;
	/** A foreign record name. */
	avatarName?: string | null;
	gender?: string | null;
	/** A timestamp in UTC. */
	createdAt?: string | null;
	/** A timestamp in UTC. */
	modifiedAt?: string | null;
	/** An ID of the record of the User type. */
	createdById?: string | null;
	/** A foreign record name. */
	createdByName?: string | null;
	/** An ID of the record of the DashboardTemplate type. */
	dashboardTemplateId?: string | null;
	/** A foreign record name. */
	dashboardTemplateName?: string | null;
	/** An ID of the record of the WorkingTimeCalendar type. */
	workingTimeCalendarId?: string | null;
	/** A foreign record name. */
	workingTimeCalendarName?: string | null;
	/** An ID of the record of the LayoutSet type. */
	layoutSetId?: string | null;
	/** A foreign record name. */
	layoutSetName?: string | null;
	/** A timestamp in UTC. */
	lastAccess?: string | null;
	/** A one-line string. */
	middleName?: string | null;
	emailAddressIsOptedOut?: boolean | null;
	emailAddressIsInvalid?: boolean | null;
	phoneNumberIsOptedOut?: boolean | null;
	phoneNumberIsInvalid?: boolean | null;
};

export type EspoCrmOperationInputs = {
	'accounts.calls.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.calls.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.calls.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.callsPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.callsPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.callsPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.cases.link': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.cases.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'closed';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'number'
			| 'status'
			| 'priority'
			| 'type'
			| 'description'
			| 'accountId'
			| 'accountName'
			| 'leadId'
			| 'leadName'
			| 'contactId'
			| 'contactName'
			| 'contactsIds'
			| 'contactsNames'
			| 'inboundEmailId'
			| 'inboundEmailName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'isInternal'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.cases.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.contactsPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.contactsPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.contactsPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		/** A one-line string. */
		website?: string | null;
		/** A primary email address. */
		emailAddress?: string | null;
		/** Multiple email addresses */
		emailAddressData?: Array<{
			emailAddress: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
		}> | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Office' | 'Mobile' | 'Fax' | 'Other';
		}> | null;
		type?: 'Customer' | 'Investor' | 'Partner' | 'Reseller' | null;
		industry?:
			| 'Advertising'
			| 'Aerospace'
			| 'Agriculture'
			| 'Apparel & Accessories'
			| 'Architecture'
			| 'Automotive'
			| 'Banking'
			| 'Biotechnology'
			| 'Building Materials & Equipment'
			| 'Chemical'
			| 'Construction'
			| 'Consulting'
			| 'Computer'
			| 'Culture'
			| 'Creative'
			| 'Defense'
			| 'Education'
			| 'Electronics'
			| 'Electric Power'
			| 'Energy'
			| 'Entertainment & Leisure'
			| 'Finance'
			| 'Food & Beverage'
			| 'Grocery'
			| 'Healthcare'
			| 'Hospitality'
			| 'Insurance'
			| 'Legal'
			| 'Manufacturing'
			| 'Mass Media'
			| 'Marketing'
			| 'Mining'
			| 'Music'
			| 'Publishing'
			| 'Petroleum'
			| 'Real Estate'
			| 'Retail'
			| 'Service'
			| 'Sports'
			| 'Software'
			| 'Support'
			| 'Shipping'
			| 'Travel'
			| 'Technology'
			| 'Telecommunications'
			| 'Television'
			| 'Transportation'
			| 'Testing, Inspection & Certification'
			| 'Venture Capital'
			| 'Wholesale'
			| 'Water'
			| null;
		/** A one-line string. */
		sicCode?: string | null;
		/** A multi-line text. */
		billingAddressStreet?: string | null;
		/** A one-line string. */
		billingAddressCity?: string | null;
		/** A one-line string. */
		billingAddressState?: string | null;
		/** A one-line string. */
		billingAddressCountry?: string | null;
		/** A one-line string. */
		billingAddressPostalCode?: string | null;
		/** A multi-line text. */
		shippingAddressStreet?: string | null;
		/** A one-line string. */
		shippingAddressCity?: string | null;
		/** A one-line string. */
		shippingAddressState?: string | null;
		/** A one-line string. */
		shippingAddressCountry?: string | null;
		/** A one-line string. */
		shippingAddressPostalCode?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		targetListId?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
	'accounts.delete': {
		/** A record ID. */
		id: string;
	};
	'accounts.documents.link': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.documents.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active' | 'draft';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'fileId'
			| 'fileName'
			| 'status'
			| 'type'
			| 'publishDate'
			| 'expirationDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'accountsIds'
			| 'accountsNames'
			| 'folderId'
			| 'folderName'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.documents.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.emails.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.emails.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.emails.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.emailsPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.emailsPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.emailsPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.get': {
		/** A record ID. */
		id: string;
	};
	'accounts.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'customers' | 'resellers' | 'partners' | 'recentlyCreated';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'website'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'type'
			| 'industry'
			| 'sicCode'
			| 'contactRole'
			| 'contactIsInactive'
			| 'billingAddressStreet'
			| 'billingAddressCity'
			| 'billingAddressState'
			| 'billingAddressCountry'
			| 'billingAddressPostalCode'
			| 'shippingAddressStreet'
			| 'shippingAddressCity'
			| 'shippingAddressState'
			| 'shippingAddressCountry'
			| 'shippingAddressPostalCode'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'billingAddressMap'
			| 'shippingAddressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.meetings.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.meetings.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.meetings.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.meetingsPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.meetingsPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.meetingsPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.opportunities.link': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.opportunities.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'won' | 'lost';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'amountCurrency'
			| 'amount'
			| 'amountConverted'
			| 'amountWeightedConverted'
			| 'accountId'
			| 'accountName'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'contactId'
			| 'contactName'
			| 'stage'
			| 'lastStage'
			| 'probability'
			| 'leadSource'
			| 'closeDate'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'contactRole'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.opportunities.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.portalUsers.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.portalUsers.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.portalUsers.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.targetLists.link': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.targetLists.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.targetLists.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.tasksPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.tasksPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.tasksPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'accounts.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'accounts.update': {
		/** A record ID. */
		id: string;
		/** A version number for optimistic concurrency control. Obtained from the 'versionNumber' field. */
		versionNumber?: string;
		/** A one-line string. */
		name?: string;
		/** A one-line string. */
		website?: string | null;
		/** A primary email address. */
		emailAddress?: string | null;
		/** Multiple email addresses */
		emailAddressData?: Array<{
			emailAddress: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
		}> | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Office' | 'Mobile' | 'Fax' | 'Other';
		}> | null;
		type?: 'Customer' | 'Investor' | 'Partner' | 'Reseller' | null;
		industry?:
			| 'Advertising'
			| 'Aerospace'
			| 'Agriculture'
			| 'Apparel & Accessories'
			| 'Architecture'
			| 'Automotive'
			| 'Banking'
			| 'Biotechnology'
			| 'Building Materials & Equipment'
			| 'Chemical'
			| 'Construction'
			| 'Consulting'
			| 'Computer'
			| 'Culture'
			| 'Creative'
			| 'Defense'
			| 'Education'
			| 'Electronics'
			| 'Electric Power'
			| 'Energy'
			| 'Entertainment & Leisure'
			| 'Finance'
			| 'Food & Beverage'
			| 'Grocery'
			| 'Healthcare'
			| 'Hospitality'
			| 'Insurance'
			| 'Legal'
			| 'Manufacturing'
			| 'Mass Media'
			| 'Marketing'
			| 'Mining'
			| 'Music'
			| 'Publishing'
			| 'Petroleum'
			| 'Real Estate'
			| 'Retail'
			| 'Service'
			| 'Sports'
			| 'Software'
			| 'Support'
			| 'Shipping'
			| 'Travel'
			| 'Technology'
			| 'Telecommunications'
			| 'Television'
			| 'Transportation'
			| 'Testing, Inspection & Certification'
			| 'Venture Capital'
			| 'Wholesale'
			| 'Water'
			| null;
		/** A one-line string. */
		sicCode?: string | null;
		/** A multi-line text. */
		billingAddressStreet?: string | null;
		/** A one-line string. */
		billingAddressCity?: string | null;
		/** A one-line string. */
		billingAddressState?: string | null;
		/** A one-line string. */
		billingAddressCountry?: string | null;
		/** A one-line string. */
		billingAddressPostalCode?: string | null;
		/** A multi-line text. */
		shippingAddressStreet?: string | null;
		/** A one-line string. */
		shippingAddressCity?: string | null;
		/** A one-line string. */
		shippingAddressState?: string | null;
		/** A one-line string. */
		shippingAddressCountry?: string | null;
		/** A one-line string. */
		shippingAddressPostalCode?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		targetListId?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
	'calls.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'calls.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Planned' | 'Held' | 'Not Held';
		/** A timestamp in UTC. */
		dateStart?: string;
		/** A timestamp in UTC. */
		dateEnd?: string;
		direction?: 'Outbound' | 'Inbound';
		/** A multi-line text. */
		description?: string | null;
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Lead'
			| 'Contact'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		acceptanceStatus?: 'None' | 'Accepted' | 'Tentative' | 'Declined';
		/** IDs of records of the User type. */
		usersIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		usersColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		contactsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Lead type. */
		leadsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		leadsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'calls.delete': {
		/** A record ID. */
		id: string;
	};
	'calls.get': {
		/** A record ID. */
		id: string;
	};
	'calls.leads.link': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.leads.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'actual' | 'active' | 'converted';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'title'
			| 'status'
			| 'source'
			| 'industry'
			| 'opportunityAmountCurrency'
			| 'opportunityAmount'
			| 'opportunityAmountConverted'
			| 'website'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'description'
			| 'convertedAt'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'accountName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamsIds'
			| 'teamsNames'
			| 'campaignId'
			| 'campaignName'
			| 'createdAccountId'
			| 'createdAccountName'
			| 'createdContactId'
			| 'createdContactName'
			| 'createdOpportunityId'
			| 'createdOpportunityName'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'calls.leads.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'calls.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'calls.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.update': {
		/** A record ID. */
		id: string;
		/** A one-line string. */
		name?: string;
		status?: 'Planned' | 'Held' | 'Not Held';
		/** A timestamp in UTC. */
		dateStart?: string;
		/** A timestamp in UTC. */
		dateEnd?: string;
		direction?: 'Outbound' | 'Inbound';
		/** A multi-line text. */
		description?: string | null;
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Lead'
			| 'Contact'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		acceptanceStatus?: 'None' | 'Accepted' | 'Tentative' | 'Declined';
		/** IDs of records of the User type. */
		usersIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		usersColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		contactsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Lead type. */
		leadsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		leadsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'calls.users.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'calls.users.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'calls.users.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.accounts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.accounts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'customers' | 'resellers' | 'partners' | 'recentlyCreated';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'website'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'type'
			| 'industry'
			| 'sicCode'
			| 'contactRole'
			| 'contactIsInactive'
			| 'billingAddressStreet'
			| 'billingAddressCity'
			| 'billingAddressState'
			| 'billingAddressCountry'
			| 'billingAddressPostalCode'
			| 'shippingAddressStreet'
			| 'shippingAddressCity'
			| 'shippingAddressState'
			| 'shippingAddressCountry'
			| 'shippingAddressPostalCode'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'billingAddressMap'
			| 'shippingAddressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.accounts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Planning' | 'Active' | 'Inactive' | 'Complete';
		type?:
			| 'Email'
			| 'Newsletter'
			| 'Informational Email'
			| 'Web'
			| 'Television'
			| 'Radio'
			| 'Mail';
		/** A date. */
		startDate?: string | null;
		/** A date. */
		endDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		excludingTargetListsIds?: Array<string> | null;
		/** A currency amount. */
		budget?: number | null;
		/** A code. */
		budgetCurrency?: 'USD' | 'EUR' | null;
		/** An ID of the record of the Template type. */
		contactsTemplateId?: string | null;
		/** An ID of the record of the Template type. */
		leadsTemplateId?: string | null;
		/** An ID of the record of the Template type. */
		accountsTemplateId?: string | null;
		/** An ID of the record of the Template type. */
		usersTemplateId?: string | null;
		mailMergeOnlyWithAddress?: boolean;
	};
	'campaigns.delete': {
		/** A record ID. */
		id: string;
	};
	'campaigns.excludingTargetLists.link': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.excludingTargetLists.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.excludingTargetLists.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.get': {
		/** A record ID. */
		id: string;
	};
	'campaigns.leads.link': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.leads.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'actual' | 'active' | 'converted';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'title'
			| 'status'
			| 'source'
			| 'industry'
			| 'opportunityAmountCurrency'
			| 'opportunityAmount'
			| 'opportunityAmountConverted'
			| 'website'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'description'
			| 'convertedAt'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'accountName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamsIds'
			| 'teamsNames'
			| 'campaignId'
			| 'campaignName'
			| 'createdAccountId'
			| 'createdAccountName'
			| 'createdContactId'
			| 'createdContactName'
			| 'createdOpportunityId'
			| 'createdOpportunityName'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.leads.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'type'
			| 'startDate'
			| 'endDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'excludingTargetListsIds'
			| 'excludingTargetListsNames'
			| 'sentCount'
			| 'openedCount'
			| 'clickedCount'
			| 'optedInCount'
			| 'optedOutCount'
			| 'bouncedCount'
			| 'hardBouncedCount'
			| 'softBouncedCount'
			| 'leadCreatedCount'
			| 'openedPercentage'
			| 'clickedPercentage'
			| 'optedOutPercentage'
			| 'bouncedPercentage'
			| 'revenueCurrency'
			| 'revenue'
			| 'budgetCurrency'
			| 'budget'
			| 'contactsTemplateId'
			| 'contactsTemplateName'
			| 'leadsTemplateId'
			| 'leadsTemplateName'
			| 'accountsTemplateId'
			| 'accountsTemplateName'
			| 'usersTemplateId'
			| 'usersTemplateName'
			| 'mailMergeOnlyWithAddress'
			| 'revenueConverted'
			| 'budgetConverted'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.opportunities.link': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.opportunities.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'won' | 'lost';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'amountCurrency'
			| 'amount'
			| 'amountConverted'
			| 'amountWeightedConverted'
			| 'accountId'
			| 'accountName'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'contactId'
			| 'contactName'
			| 'stage'
			| 'lastStage'
			| 'probability'
			| 'leadSource'
			| 'closeDate'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'contactRole'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.opportunities.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.targetLists.link': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.targetLists.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.targetLists.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'campaigns.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'campaigns.update': {
		/** A record ID. */
		id: string;
		/** A one-line string. */
		name?: string;
		status?: 'Planning' | 'Active' | 'Inactive' | 'Complete';
		type?:
			| 'Email'
			| 'Newsletter'
			| 'Informational Email'
			| 'Web'
			| 'Television'
			| 'Radio'
			| 'Mail';
		/** A date. */
		startDate?: string | null;
		/** A date. */
		endDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		excludingTargetListsIds?: Array<string> | null;
		/** A currency amount. */
		budget?: number | null;
		/** A code. */
		budgetCurrency?: 'USD' | 'EUR' | null;
		/** An ID of the record of the Template type. */
		contactsTemplateId?: string | null;
		/** An ID of the record of the Template type. */
		leadsTemplateId?: string | null;
		/** An ID of the record of the Template type. */
		accountsTemplateId?: string | null;
		/** An ID of the record of the Template type. */
		usersTemplateId?: string | null;
		mailMergeOnlyWithAddress?: boolean;
	};
	'cases.articles.link': {
		/** A record ID. */
		id: string;
		/** An ID of KnowledgeBaseArticle record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.articles.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'published';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'language'
			| 'type'
			| 'portalsIds'
			| 'portalsNames'
			| 'publishDate'
			| 'expirationDate'
			| 'order'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'categoriesIds'
			| 'categoriesNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'body'
			| 'bodyPlain'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.articles.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of KnowledgeBaseArticle record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.calls.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.calls.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.calls.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.collaborators.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.collaborators.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.collaborators.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		status?:
			| 'New'
			| 'Assigned'
			| 'Pending'
			| 'Closed'
			| 'Rejected'
			| 'Duplicate';
		priority?: 'Low' | 'Normal' | 'High' | 'Urgent';
		type?: 'Question' | 'Incident' | 'Problem' | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the Account type. */
		accountId?: string | null;
		/** An ID of the record of the Lead type. */
		leadId?: string | null;
		/** An ID of the record of the Contact type. */
		contactId?: string | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		originalEmailId?: string | null;
		isInternal?: boolean;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the User type. */
		collaboratorsIds?: Array<string> | null;
	};
	'cases.delete': {
		/** A record ID. */
		id: string;
	};
	'cases.emails.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.emails.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.emails.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.get': {
		/** A record ID. */
		id: string;
	};
	'cases.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'closed';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'number'
			| 'status'
			| 'priority'
			| 'type'
			| 'description'
			| 'accountId'
			| 'accountName'
			| 'leadId'
			| 'leadName'
			| 'contactId'
			| 'contactName'
			| 'contactsIds'
			| 'contactsNames'
			| 'inboundEmailId'
			| 'inboundEmailName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'isInternal'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.meetings.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.meetings.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.meetings.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'cases.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'cases.update': {
		/** A record ID. */
		id: string;
		/** A version number for optimistic concurrency control. Obtained from the 'versionNumber' field. */
		versionNumber?: string;
		/** A one-line string. */
		name?: string;
		status?:
			| 'New'
			| 'Assigned'
			| 'Pending'
			| 'Closed'
			| 'Rejected'
			| 'Duplicate';
		priority?: 'Low' | 'Normal' | 'High' | 'Urgent';
		type?: 'Question' | 'Incident' | 'Problem' | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the Account type. */
		accountId?: string | null;
		/** An ID of the record of the Lead type. */
		leadId?: string | null;
		/** An ID of the record of the Contact type. */
		contactId?: string | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		originalEmailId?: string | null;
		isInternal?: boolean;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the User type. */
		collaboratorsIds?: Array<string> | null;
	};
	'contacts.accounts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.accounts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'customers' | 'resellers' | 'partners' | 'recentlyCreated';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'website'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'type'
			| 'industry'
			| 'sicCode'
			| 'contactRole'
			| 'contactIsInactive'
			| 'billingAddressStreet'
			| 'billingAddressCity'
			| 'billingAddressState'
			| 'billingAddressCountry'
			| 'billingAddressPostalCode'
			| 'shippingAddressStreet'
			| 'shippingAddressCity'
			| 'shippingAddressState'
			| 'shippingAddressCountry'
			| 'shippingAddressPostalCode'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'billingAddressMap'
			| 'shippingAddressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.accounts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.calls.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.calls.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.calls.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.cases.link': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.cases.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'closed';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'number'
			| 'status'
			| 'priority'
			| 'type'
			| 'description'
			| 'accountId'
			| 'accountName'
			| 'leadId'
			| 'leadName'
			| 'contactId'
			| 'contactName'
			| 'contactsIds'
			| 'contactsNames'
			| 'inboundEmailId'
			| 'inboundEmailName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'isInternal'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.cases.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.casesPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.casesPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'closed';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'number'
			| 'status'
			| 'priority'
			| 'type'
			| 'description'
			| 'accountId'
			| 'accountName'
			| 'leadId'
			| 'leadName'
			| 'contactId'
			| 'contactName'
			| 'contactsIds'
			| 'contactsNames'
			| 'inboundEmailId'
			| 'inboundEmailName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'isInternal'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.casesPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		salutationName?: 'Mr.' | 'Ms.' | 'Mrs.' | 'Dr.' | null;
		/** A one-line string. */
		firstName?: string | null;
		/** A one-line string. */
		lastName?: string;
		/** A one-line string. */
		title?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** A primary email address. */
		emailAddress?: string | null;
		/** Multiple email addresses */
		emailAddressData?: Array<{
			emailAddress: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
		}> | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Mobile' | 'Office' | 'Home' | 'Fax' | 'Other';
		}> | null;
		doNotCall?: boolean;
		/** A multi-line text. */
		addressStreet?: string | null;
		/** A one-line string. */
		addressCity?: string | null;
		/** A one-line string. */
		addressState?: string | null;
		/** A one-line string. */
		addressCountry?: string | null;
		/** A one-line string. */
		addressPostalCode?: string | null;
		/** An ID of the record of the Account type. */
		accountId?: string | null;
		/** IDs of records of the Account type. */
		accountsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		accountsColumns?: Record<
			string,
			{
				role?: string;
				isInactive?: boolean;
			}
		> | null;
		/** A one-line string. */
		accountRole?: string | null;
		accountIsInactive?: boolean;
		opportunityRole?: 'Decision Maker' | 'Evaluator' | 'Influencer' | null;
		acceptanceStatusMeetings?: string;
		acceptanceStatusCalls?: string;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		targetListId?: string | null;
		originalEmailId?: string | null;
		/** A one-line string. */
		middleName?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
	'contacts.delete': {
		/** A record ID. */
		id: string;
	};
	'contacts.documents.link': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.documents.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active' | 'draft';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'fileId'
			| 'fileName'
			| 'status'
			| 'type'
			| 'publishDate'
			| 'expirationDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'accountsIds'
			| 'accountsNames'
			| 'folderId'
			| 'folderName'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.documents.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.emails.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.emails.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.emails.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.get': {
		/** A record ID. */
		id: string;
	};
	'contacts.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.meetings.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.meetings.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.meetings.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.opportunities.link': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.opportunities.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'won' | 'lost';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'amountCurrency'
			| 'amount'
			| 'amountConverted'
			| 'amountWeightedConverted'
			| 'accountId'
			| 'accountName'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'contactId'
			| 'contactName'
			| 'stage'
			| 'lastStage'
			| 'probability'
			| 'leadSource'
			| 'closeDate'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'contactRole'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.opportunities.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.opportunitiesPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.opportunitiesPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'won' | 'lost';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'amountCurrency'
			| 'amount'
			| 'amountConverted'
			| 'amountWeightedConverted'
			| 'accountId'
			| 'accountName'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'contactId'
			| 'contactName'
			| 'stage'
			| 'lastStage'
			| 'probability'
			| 'leadSource'
			| 'closeDate'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'contactRole'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.opportunitiesPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.targetLists.link': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.targetLists.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.targetLists.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.tasksPrimary.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.tasksPrimary.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.tasksPrimary.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'contacts.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'contacts.update': {
		/** A record ID. */
		id: string;
		salutationName?: 'Mr.' | 'Ms.' | 'Mrs.' | 'Dr.' | null;
		/** A one-line string. */
		firstName?: string | null;
		/** A one-line string. */
		lastName?: string;
		/** A one-line string. */
		title?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** A primary email address. */
		emailAddress?: string | null;
		/** Multiple email addresses */
		emailAddressData?: Array<{
			emailAddress: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
		}> | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Mobile' | 'Office' | 'Home' | 'Fax' | 'Other';
		}> | null;
		doNotCall?: boolean;
		/** A multi-line text. */
		addressStreet?: string | null;
		/** A one-line string. */
		addressCity?: string | null;
		/** A one-line string. */
		addressState?: string | null;
		/** A one-line string. */
		addressCountry?: string | null;
		/** A one-line string. */
		addressPostalCode?: string | null;
		/** An ID of the record of the Account type. */
		accountId?: string | null;
		/** IDs of records of the Account type. */
		accountsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		accountsColumns?: Record<
			string,
			{
				role?: string;
				isInactive?: boolean;
			}
		> | null;
		/** A one-line string. */
		accountRole?: string | null;
		accountIsInactive?: boolean;
		opportunityRole?: 'Decision Maker' | 'Evaluator' | 'Influencer' | null;
		acceptanceStatusMeetings?: string;
		acceptanceStatusCalls?: string;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		targetListId?: string | null;
		originalEmailId?: string | null;
		/** A one-line string. */
		middleName?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
	'documents.accounts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.accounts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'customers' | 'resellers' | 'partners' | 'recentlyCreated';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'website'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'type'
			| 'industry'
			| 'sicCode'
			| 'contactRole'
			| 'contactIsInactive'
			| 'billingAddressStreet'
			| 'billingAddressCity'
			| 'billingAddressState'
			| 'billingAddressCountry'
			| 'billingAddressPostalCode'
			| 'shippingAddressStreet'
			| 'shippingAddressCity'
			| 'shippingAddressState'
			| 'shippingAddressCountry'
			| 'shippingAddressPostalCode'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'billingAddressMap'
			| 'shippingAddressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'documents.accounts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'documents.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		/** An ID of the record of the Attachment type. */
		fileId?: string;
		status?: 'Draft' | 'Active' | 'Canceled' | 'Expired';
		type?: 'Contract' | 'NDA' | 'EULA' | 'License Agreement' | null;
		/** A date. */
		publishDate?: string;
		/** A date. */
		expirationDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the Account type. */
		accountsIds?: Array<string> | null;
		/** An ID of the record of the DocumentFolder type. */
		folderId?: string | null;
	};
	'documents.delete': {
		/** A record ID. */
		id: string;
	};
	'documents.get': {
		/** A record ID. */
		id: string;
	};
	'documents.leads.link': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.leads.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'actual' | 'active' | 'converted';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'title'
			| 'status'
			| 'source'
			| 'industry'
			| 'opportunityAmountCurrency'
			| 'opportunityAmount'
			| 'opportunityAmountConverted'
			| 'website'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'description'
			| 'convertedAt'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'accountName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamsIds'
			| 'teamsNames'
			| 'campaignId'
			| 'campaignName'
			| 'createdAccountId'
			| 'createdAccountName'
			| 'createdContactId'
			| 'createdContactName'
			| 'createdOpportunityId'
			| 'createdOpportunityName'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'documents.leads.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active' | 'draft';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'fileId'
			| 'fileName'
			| 'status'
			| 'type'
			| 'publishDate'
			| 'expirationDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'accountsIds'
			| 'accountsNames'
			| 'folderId'
			| 'folderName'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'documents.opportunities.link': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.opportunities.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'won' | 'lost';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'amountCurrency'
			| 'amount'
			| 'amountConverted'
			| 'amountWeightedConverted'
			| 'accountId'
			| 'accountName'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'contactId'
			| 'contactName'
			| 'stage'
			| 'lastStage'
			| 'probability'
			| 'leadSource'
			| 'closeDate'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'contactRole'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'documents.opportunities.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Opportunity record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'documents.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'documents.update': {
		/** A record ID. */
		id: string;
		/** A one-line string. */
		name?: string;
		/** An ID of the record of the Attachment type. */
		fileId?: string;
		status?: 'Draft' | 'Active' | 'Canceled' | 'Expired';
		type?: 'Contract' | 'NDA' | 'EULA' | 'License Agreement' | null;
		/** A date. */
		publishDate?: string;
		/** A date. */
		expirationDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the Account type. */
		accountsIds?: Array<string> | null;
		/** An ID of the record of the DocumentFolder type. */
		folderId?: string | null;
	};
	'emails.assignedUsers.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.assignedUsers.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'emails.assignedUsers.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		/** A one-line string. */
		subject?: string;
		/** A one-line string. */
		fromString?: string | null;
		/** A one-line string. */
		replyToString?: string | null;
		/** A one-line string. */
		from?: string;
		/** A one-line string. */
		to?: string;
		/** A one-line string. */
		cc?: string | null;
		/** A one-line string. */
		bcc?: string | null;
		/** A one-line string. */
		replyTo?: string | null;
		/** A one-line string. */
		personStringData?: string | null;
		/** A one-line string. */
		emailAddress?: string | null;
		/** A multi-line text. */
		body?: string | null;
		isHtml?: boolean;
		status?: 'Draft' | 'Sending' | 'Sent' | 'Archived' | 'Failed';
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Lead'
			| 'Contact'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		/** A timestamp in UTC. */
		dateSent?: string | null;
		/** A timestamp in UTC. */
		sendAt?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** An ID of the record of the Email type. */
		repliedId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'emails.delete': {
		/** A record ID. */
		id: string;
	};
	'emails.get': {
		/** A record ID. */
		id: string;
	};
	'emails.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'emails.replies.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.replies.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'emails.replies.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'emails.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'emails.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.update': {
		/** A record ID. */
		id: string;
		/** A one-line string. */
		name?: string;
		/** A one-line string. */
		subject?: string;
		/** A one-line string. */
		fromString?: string | null;
		/** A one-line string. */
		replyToString?: string | null;
		/** A one-line string. */
		from?: string;
		/** A one-line string. */
		to?: string;
		/** A one-line string. */
		cc?: string | null;
		/** A one-line string. */
		bcc?: string | null;
		/** A one-line string. */
		replyTo?: string | null;
		/** A one-line string. */
		personStringData?: string | null;
		/** A one-line string. */
		emailAddress?: string | null;
		/** A multi-line text. */
		body?: string | null;
		isHtml?: boolean;
		status?: 'Draft' | 'Sending' | 'Sent' | 'Archived' | 'Failed';
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Lead'
			| 'Contact'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		/** A timestamp in UTC. */
		dateSent?: string | null;
		/** A timestamp in UTC. */
		sendAt?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** An ID of the record of the Email type. */
		repliedId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'emails.users.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'emails.users.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'emails.users.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'knowledgeBaseArticles.cases.link': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'knowledgeBaseArticles.cases.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'closed';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'number'
			| 'status'
			| 'priority'
			| 'type'
			| 'description'
			| 'accountId'
			| 'accountName'
			| 'leadId'
			| 'leadName'
			| 'contactId'
			| 'contactName'
			| 'contactsIds'
			| 'contactsNames'
			| 'inboundEmailId'
			| 'inboundEmailName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'isInternal'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'knowledgeBaseArticles.cases.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'knowledgeBaseArticles.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Draft' | 'In Review' | 'Published' | 'Archived';
		language?: string;
		type?: 'Article';
		/** IDs of records of the Portal type. */
		portalsIds?: Array<string> | null;
		/** A date. */
		publishDate?: string | null;
		/** A date. */
		expirationDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the KnowledgeBaseCategory type. */
		categoriesIds?: Array<string> | null;
		/** A multi-line text. */
		body?: string | null;
	};
	'knowledgeBaseArticles.delete': {
		/** A record ID. */
		id: string;
	};
	'knowledgeBaseArticles.get': {
		/** A record ID. */
		id: string;
	};
	'knowledgeBaseArticles.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'published';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'language'
			| 'type'
			| 'portalsIds'
			| 'portalsNames'
			| 'publishDate'
			| 'expirationDate'
			| 'order'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'categoriesIds'
			| 'categoriesNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'body'
			| 'bodyPlain'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'knowledgeBaseArticles.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'knowledgeBaseArticles.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'knowledgeBaseArticles.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'knowledgeBaseArticles.update': {
		/** A record ID. */
		id: string;
		/** A version number for optimistic concurrency control. Obtained from the 'versionNumber' field. */
		versionNumber?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Draft' | 'In Review' | 'Published' | 'Archived';
		language?: string;
		type?: 'Article';
		/** IDs of records of the Portal type. */
		portalsIds?: Array<string> | null;
		/** A date. */
		publishDate?: string | null;
		/** A date. */
		expirationDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the KnowledgeBaseCategory type. */
		categoriesIds?: Array<string> | null;
		/** A multi-line text. */
		body?: string | null;
	};
	'leads.calls.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.calls.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.calls.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.cases.link': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.cases.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'closed';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'number'
			| 'status'
			| 'priority'
			| 'type'
			| 'description'
			| 'accountId'
			| 'accountName'
			| 'leadId'
			| 'leadName'
			| 'contactId'
			| 'contactName'
			| 'contactsIds'
			| 'contactsNames'
			| 'inboundEmailId'
			| 'inboundEmailName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'isInternal'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.cases.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Case record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		salutationName?: 'Mr.' | 'Ms.' | 'Mrs.' | 'Dr.' | null;
		/** A one-line string. */
		firstName?: string | null;
		/** A one-line string. */
		lastName?: string | null;
		/** A one-line string. */
		title?: string | null;
		status?:
			| 'New'
			| 'Assigned'
			| 'In Process'
			| 'Converted'
			| 'Recycled'
			| 'Dead';
		source?:
			| 'Call'
			| 'Email'
			| 'Existing Customer'
			| 'Partner'
			| 'Public Relations'
			| 'Web Site'
			| 'Campaign'
			| 'Other'
			| null;
		industry?:
			| 'Advertising'
			| 'Aerospace'
			| 'Agriculture'
			| 'Apparel & Accessories'
			| 'Architecture'
			| 'Automotive'
			| 'Banking'
			| 'Biotechnology'
			| 'Building Materials & Equipment'
			| 'Chemical'
			| 'Construction'
			| 'Consulting'
			| 'Computer'
			| 'Culture'
			| 'Creative'
			| 'Defense'
			| 'Education'
			| 'Electronics'
			| 'Electric Power'
			| 'Energy'
			| 'Entertainment & Leisure'
			| 'Finance'
			| 'Food & Beverage'
			| 'Grocery'
			| 'Healthcare'
			| 'Hospitality'
			| 'Insurance'
			| 'Legal'
			| 'Manufacturing'
			| 'Mass Media'
			| 'Marketing'
			| 'Mining'
			| 'Music'
			| 'Publishing'
			| 'Petroleum'
			| 'Real Estate'
			| 'Retail'
			| 'Service'
			| 'Sports'
			| 'Software'
			| 'Support'
			| 'Shipping'
			| 'Travel'
			| 'Technology'
			| 'Telecommunications'
			| 'Television'
			| 'Transportation'
			| 'Testing, Inspection & Certification'
			| 'Venture Capital'
			| 'Wholesale'
			| 'Water'
			| null;
		/** A currency amount. */
		opportunityAmount?: number | null;
		/** A code. */
		opportunityAmountCurrency?: 'USD' | 'EUR' | null;
		/** A one-line string. */
		website?: string | null;
		/** A multi-line text. */
		addressStreet?: string | null;
		/** A one-line string. */
		addressCity?: string | null;
		/** A one-line string. */
		addressState?: string | null;
		/** A one-line string. */
		addressCountry?: string | null;
		/** A one-line string. */
		addressPostalCode?: string | null;
		/** A primary email address. */
		emailAddress?: string | null;
		/** Multiple email addresses */
		emailAddressData?: Array<{
			emailAddress: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
		}> | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Mobile' | 'Office' | 'Home' | 'Fax' | 'Other';
		}> | null;
		doNotCall?: boolean;
		/** A multi-line text. */
		description?: string | null;
		/** A one-line string. */
		accountName?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		acceptanceStatusMeetings?: string;
		acceptanceStatusCalls?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		/** An ID of the record of the Account type. */
		createdAccountId?: string | null;
		/** An ID of the record of the Contact type. */
		createdContactId?: string | null;
		/** An ID of the record of the Opportunity type. */
		createdOpportunityId?: string | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		targetListId?: string | null;
		originalEmailId?: string | null;
		/** A one-line string. */
		middleName?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
	'leads.delete': {
		/** A record ID. */
		id: string;
	};
	'leads.documents.link': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.documents.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active' | 'draft';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'fileId'
			| 'fileName'
			| 'status'
			| 'type'
			| 'publishDate'
			| 'expirationDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'accountsIds'
			| 'accountsNames'
			| 'folderId'
			| 'folderName'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.documents.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.emails.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.emails.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.emails.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.get': {
		/** A record ID. */
		id: string;
	};
	'leads.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'actual' | 'active' | 'converted';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'title'
			| 'status'
			| 'source'
			| 'industry'
			| 'opportunityAmountCurrency'
			| 'opportunityAmount'
			| 'opportunityAmountConverted'
			| 'website'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'description'
			| 'convertedAt'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'accountName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamsIds'
			| 'teamsNames'
			| 'campaignId'
			| 'campaignName'
			| 'createdAccountId'
			| 'createdAccountName'
			| 'createdContactId'
			| 'createdContactName'
			| 'createdOpportunityId'
			| 'createdOpportunityName'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.meetings.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.meetings.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.meetings.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.targetLists.link': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.targetLists.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.targetLists.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'leads.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'leads.update': {
		/** A record ID. */
		id: string;
		salutationName?: 'Mr.' | 'Ms.' | 'Mrs.' | 'Dr.' | null;
		/** A one-line string. */
		firstName?: string | null;
		/** A one-line string. */
		lastName?: string | null;
		/** A one-line string. */
		title?: string | null;
		status?:
			| 'New'
			| 'Assigned'
			| 'In Process'
			| 'Converted'
			| 'Recycled'
			| 'Dead';
		source?:
			| 'Call'
			| 'Email'
			| 'Existing Customer'
			| 'Partner'
			| 'Public Relations'
			| 'Web Site'
			| 'Campaign'
			| 'Other'
			| null;
		industry?:
			| 'Advertising'
			| 'Aerospace'
			| 'Agriculture'
			| 'Apparel & Accessories'
			| 'Architecture'
			| 'Automotive'
			| 'Banking'
			| 'Biotechnology'
			| 'Building Materials & Equipment'
			| 'Chemical'
			| 'Construction'
			| 'Consulting'
			| 'Computer'
			| 'Culture'
			| 'Creative'
			| 'Defense'
			| 'Education'
			| 'Electronics'
			| 'Electric Power'
			| 'Energy'
			| 'Entertainment & Leisure'
			| 'Finance'
			| 'Food & Beverage'
			| 'Grocery'
			| 'Healthcare'
			| 'Hospitality'
			| 'Insurance'
			| 'Legal'
			| 'Manufacturing'
			| 'Mass Media'
			| 'Marketing'
			| 'Mining'
			| 'Music'
			| 'Publishing'
			| 'Petroleum'
			| 'Real Estate'
			| 'Retail'
			| 'Service'
			| 'Sports'
			| 'Software'
			| 'Support'
			| 'Shipping'
			| 'Travel'
			| 'Technology'
			| 'Telecommunications'
			| 'Television'
			| 'Transportation'
			| 'Testing, Inspection & Certification'
			| 'Venture Capital'
			| 'Wholesale'
			| 'Water'
			| null;
		/** A currency amount. */
		opportunityAmount?: number | null;
		/** A code. */
		opportunityAmountCurrency?: 'USD' | 'EUR' | null;
		/** A one-line string. */
		website?: string | null;
		/** A multi-line text. */
		addressStreet?: string | null;
		/** A one-line string. */
		addressCity?: string | null;
		/** A one-line string. */
		addressState?: string | null;
		/** A one-line string. */
		addressCountry?: string | null;
		/** A one-line string. */
		addressPostalCode?: string | null;
		/** A primary email address. */
		emailAddress?: string | null;
		/** Multiple email addresses */
		emailAddressData?: Array<{
			emailAddress: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
		}> | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Mobile' | 'Office' | 'Home' | 'Fax' | 'Other';
		}> | null;
		doNotCall?: boolean;
		/** A multi-line text. */
		description?: string | null;
		/** A one-line string. */
		accountName?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		acceptanceStatusMeetings?: string;
		acceptanceStatusCalls?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		/** An ID of the record of the Account type. */
		createdAccountId?: string | null;
		/** An ID of the record of the Contact type. */
		createdContactId?: string | null;
		/** An ID of the record of the Opportunity type. */
		createdOpportunityId?: string | null;
		/** IDs of records of the TargetList type. */
		targetListsIds?: Array<string> | null;
		targetListId?: string | null;
		originalEmailId?: string | null;
		/** A one-line string. */
		middleName?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
	'meetings.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'meetings.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Planned' | 'Held' | 'Not Held';
		/** Specified if the 'dateStart' field is all-day. */
		dateStart?: string;
		dateStartDate?: string | null;
		/** Specified if the 'dateEnd' field is all-day. */
		dateEnd?: string;
		dateEndDate?: string | null;
		isAllDay?: boolean;
		/** A multi-line text. */
		description?: string | null;
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Lead'
			| 'Contact'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		acceptanceStatus?: 'None' | 'Accepted' | 'Tentative' | 'Declined';
		/** IDs of records of the User type. */
		usersIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		usersColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		contactsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Lead type. */
		leadsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		leadsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		sourceEmailId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'meetings.delete': {
		/** A record ID. */
		id: string;
	};
	'meetings.get': {
		/** A record ID. */
		id: string;
	};
	'meetings.leads.link': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.leads.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'actual' | 'active' | 'converted';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'title'
			| 'status'
			| 'source'
			| 'industry'
			| 'opportunityAmountCurrency'
			| 'opportunityAmount'
			| 'opportunityAmountConverted'
			| 'website'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'description'
			| 'convertedAt'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'accountName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamsIds'
			| 'teamsNames'
			| 'campaignId'
			| 'campaignName'
			| 'createdAccountId'
			| 'createdAccountName'
			| 'createdContactId'
			| 'createdContactName'
			| 'createdOpportunityId'
			| 'createdOpportunityName'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'meetings.leads.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'meetings.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'meetings.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.update': {
		/** A record ID. */
		id: string;
		/** A one-line string. */
		name?: string;
		status?: 'Planned' | 'Held' | 'Not Held';
		/** Specified if the 'dateStart' field is all-day. */
		dateStart?: string;
		dateStartDate?: string | null;
		/** Specified if the 'dateEnd' field is all-day. */
		dateEnd?: string;
		dateEndDate?: string | null;
		isAllDay?: boolean;
		/** A multi-line text. */
		description?: string | null;
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Lead'
			| 'Contact'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		acceptanceStatus?: 'None' | 'Accepted' | 'Tentative' | 'Declined';
		/** IDs of records of the User type. */
		usersIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		usersColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		contactsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		/** IDs of records of the Lead type. */
		leadsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		leadsColumns?: Record<
			string,
			{
				status?: string;
			}
		> | null;
		sourceEmailId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'meetings.users.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'meetings.users.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'meetings.users.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.calls.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.calls.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.calls.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		/** A currency amount. */
		amount?: number;
		/** A code. */
		amountCurrency?: 'USD' | 'EUR';
		/** An ID of the record of the Account type. */
		accountId?: string | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		contactsColumns?: Record<
			string,
			{
				role?: 'Decision Maker' | 'Evaluator' | 'Influencer' | null;
			}
		> | null;
		/** An ID of the record of the Contact type. */
		contactId?: string | null;
		stage?:
			| 'Prospecting'
			| 'Qualification'
			| 'Proposal'
			| 'Negotiation'
			| 'Closed Won'
			| 'Closed Lost';
		lastStage?: string;
		probability?: number | null;
		leadSource?:
			| 'Call'
			| 'Email'
			| 'Existing Customer'
			| 'Partner'
			| 'Public Relations'
			| 'Web Site'
			| 'Campaign'
			| 'Other'
			| null;
		/** A date. */
		closeDate?: string;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		contactRole?: 'Decision Maker' | 'Evaluator' | 'Influencer' | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'opportunities.delete': {
		/** A record ID. */
		id: string;
	};
	'opportunities.documents.link': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.documents.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active' | 'draft';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'fileId'
			| 'fileName'
			| 'status'
			| 'type'
			| 'publishDate'
			| 'expirationDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'accountsIds'
			| 'accountsNames'
			| 'folderId'
			| 'folderName'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.documents.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Document record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.emails.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.emails.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.emails.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.get': {
		/** A record ID. */
		id: string;
	};
	'opportunities.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'open' | 'won' | 'lost';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'amountCurrency'
			| 'amount'
			| 'amountConverted'
			| 'amountWeightedConverted'
			| 'accountId'
			| 'accountName'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'contactId'
			| 'contactName'
			| 'stage'
			| 'lastStage'
			| 'probability'
			| 'leadSource'
			| 'closeDate'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'contactRole'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.meetings.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.meetings.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.meetings.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'opportunities.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'opportunities.update': {
		/** A record ID. */
		id: string;
		/** A version number for optimistic concurrency control. Obtained from the 'versionNumber' field. */
		versionNumber?: string;
		/** A one-line string. */
		name?: string;
		/** A currency amount. */
		amount?: number;
		/** A code. */
		amountCurrency?: 'USD' | 'EUR';
		/** An ID of the record of the Account type. */
		accountId?: string | null;
		/** IDs of records of the Contact type. */
		contactsIds?: Array<string> | null;
		/** An {ID => object} map. Relationship column values. */
		contactsColumns?: Record<
			string,
			{
				role?: 'Decision Maker' | 'Evaluator' | 'Influencer' | null;
			}
		> | null;
		/** An ID of the record of the Contact type. */
		contactId?: string | null;
		stage?:
			| 'Prospecting'
			| 'Qualification'
			| 'Proposal'
			| 'Negotiation'
			| 'Closed Won'
			| 'Closed Lost';
		lastStage?: string;
		probability?: number | null;
		leadSource?:
			| 'Call'
			| 'Email'
			| 'Existing Customer'
			| 'Partner'
			| 'Public Relations'
			| 'Web Site'
			| 'Campaign'
			| 'Other'
			| null;
		/** A date. */
		closeDate?: string;
		/** A multi-line text. */
		description?: string | null;
		/** An ID of the record of the Campaign type. */
		campaignId?: string | null;
		contactRole?: 'Decision Maker' | 'Evaluator' | 'Influencer' | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'targetLists.accounts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.accounts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'customers' | 'resellers' | 'partners' | 'recentlyCreated';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'website'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'type'
			| 'industry'
			| 'sicCode'
			| 'contactRole'
			| 'contactIsInactive'
			| 'billingAddressStreet'
			| 'billingAddressCity'
			| 'billingAddressState'
			| 'billingAddressCountry'
			| 'billingAddressPostalCode'
			| 'shippingAddressStreet'
			| 'shippingAddressCity'
			| 'shippingAddressState'
			| 'shippingAddressCountry'
			| 'shippingAddressPostalCode'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'billingAddressMap'
			| 'shippingAddressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.accounts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.campaigns.link': {
		/** A record ID. */
		id: string;
		/** An ID of Campaign record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.campaigns.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'type'
			| 'startDate'
			| 'endDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'excludingTargetListsIds'
			| 'excludingTargetListsNames'
			| 'sentCount'
			| 'openedCount'
			| 'clickedCount'
			| 'optedInCount'
			| 'optedOutCount'
			| 'bouncedCount'
			| 'hardBouncedCount'
			| 'softBouncedCount'
			| 'leadCreatedCount'
			| 'openedPercentage'
			| 'clickedPercentage'
			| 'optedOutPercentage'
			| 'bouncedPercentage'
			| 'revenueCurrency'
			| 'revenue'
			| 'budgetCurrency'
			| 'budget'
			| 'contactsTemplateId'
			| 'contactsTemplateName'
			| 'leadsTemplateId'
			| 'leadsTemplateName'
			| 'accountsTemplateId'
			| 'accountsTemplateName'
			| 'usersTemplateId'
			| 'usersTemplateName'
			| 'mailMergeOnlyWithAddress'
			| 'revenueConverted'
			| 'budgetConverted'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.campaigns.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Campaign record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.campaignsExcluding.link': {
		/** A record ID. */
		id: string;
		/** An ID of Campaign record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.campaignsExcluding.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'active';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'type'
			| 'startDate'
			| 'endDate'
			| 'description'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'excludingTargetListsIds'
			| 'excludingTargetListsNames'
			| 'sentCount'
			| 'openedCount'
			| 'clickedCount'
			| 'optedInCount'
			| 'optedOutCount'
			| 'bouncedCount'
			| 'hardBouncedCount'
			| 'softBouncedCount'
			| 'leadCreatedCount'
			| 'openedPercentage'
			| 'clickedPercentage'
			| 'optedOutPercentage'
			| 'bouncedPercentage'
			| 'revenueCurrency'
			| 'revenue'
			| 'budgetCurrency'
			| 'budget'
			| 'contactsTemplateId'
			| 'contactsTemplateName'
			| 'leadsTemplateId'
			| 'leadsTemplateName'
			| 'accountsTemplateId'
			| 'accountsTemplateName'
			| 'usersTemplateId'
			| 'usersTemplateName'
			| 'mailMergeOnlyWithAddress'
			| 'revenueConverted'
			| 'budgetConverted'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.campaignsExcluding.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Campaign record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.contacts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.contacts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'portalUsers' | 'notPortalUsers' | 'accountActive';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'accountAnyId'
			| 'title'
			| 'description'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'accountId'
			| 'accountName'
			| 'accountsIds'
			| 'accountsColumns'
			| 'accountsNames'
			| 'accountRole'
			| 'accountIsInactive'
			| 'accountType'
			| 'opportunityRole'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'portalUserId'
			| 'portalUserName'
			| 'hasPortalUser'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.contacts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Contact record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		/** An ID of the record of the TargetListCategory type. */
		categoryId?: string | null;
		/** A multi-line text. */
		description?: string | null;
		sourceCampaignId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'targetLists.delete': {
		/** A record ID. */
		id: string;
	};
	'targetLists.get': {
		/** A record ID. */
		id: string;
	};
	'targetLists.leads.link': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.leads.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'actual' | 'active' | 'converted';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'title'
			| 'status'
			| 'source'
			| 'industry'
			| 'opportunityAmountCurrency'
			| 'opportunityAmount'
			| 'opportunityAmountConverted'
			| 'website'
			| 'addressStreet'
			| 'addressCity'
			| 'addressState'
			| 'addressCountry'
			| 'addressPostalCode'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'doNotCall'
			| 'description'
			| 'convertedAt'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'accountName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamsIds'
			| 'teamsNames'
			| 'campaignId'
			| 'campaignName'
			| 'createdAccountId'
			| 'createdAccountName'
			| 'createdContactId'
			| 'createdContactName'
			| 'createdOpportunityId'
			| 'createdOpportunityName'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'targetListIsOptedOut'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'addressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.leads.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Lead record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.update': {
		/** A record ID. */
		id: string;
		/** A one-line string. */
		name?: string;
		/** An ID of the record of the TargetListCategory type. */
		categoryId?: string | null;
		/** A multi-line text. */
		description?: string | null;
		sourceCampaignId?: string | null;
		/** An ID of the record of the User type. */
		assignedUserId?: string | null;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
	};
	'targetLists.users.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'targetLists.users.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'targetLists.users.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'tasks.collaborators.link': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'tasks.collaborators.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'tasks.collaborators.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of User record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'tasks.create': {
		/** Skip duplicate check. */
		skipDuplicateCheck?: 'true' | 'false';
		/** A record ID of the entity that is being duplicated. */
		duplicateSourceId?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Not Started' | 'Started' | 'Completed' | 'Canceled' | 'Deferred';
		priority?: 'Low' | 'Normal' | 'High' | 'Urgent';
		/** Specified if the 'dateStart' field is all-day. */
		dateStart?: string | null;
		dateStartDate?: string | null;
		/** Specified if the 'dateEnd' field is all-day. */
		dateEnd?: string | null;
		dateEndDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Contact'
			| 'Lead'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		/** An ID of the record of the User type. */
		assignedUserId?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the User type. */
		collaboratorsIds?: Array<string> | null;
	};
	'tasks.delete': {
		/** A record ID. */
		id: string;
	};
	'tasks.get': {
		/** A record ID. */
		id: string;
	};
	'tasks.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'tasks.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'tasks.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'tasks.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'tasks.update': {
		/** A record ID. */
		id: string;
		/** A version number for optimistic concurrency control. Obtained from the 'versionNumber' field. */
		versionNumber?: string;
		/** A one-line string. */
		name?: string;
		status?: 'Not Started' | 'Started' | 'Completed' | 'Canceled' | 'Deferred';
		priority?: 'Low' | 'Normal' | 'High' | 'Urgent';
		/** Specified if the 'dateStart' field is all-day. */
		dateStart?: string | null;
		dateStartDate?: string | null;
		/** Specified if the 'dateEnd' field is all-day. */
		dateEnd?: string | null;
		dateEndDate?: string | null;
		/** A multi-line text. */
		description?: string | null;
		/** A foreign record ID. */
		parentId?: string | null;
		/** An entity type. */
		parentType?:
			| 'Account'
			| 'Contact'
			| 'Lead'
			| 'Opportunity'
			| 'Case'
			| 'CCompany'
			| null;
		/** An ID of the record of the User type. */
		assignedUserId?: string;
		/** IDs of records of the Team type. */
		teamsIds?: Array<string> | null;
		/** IDs of records of the User type. */
		collaboratorsIds?: Array<string> | null;
	};
	'teams.get': {
		/** A record ID. */
		id: string;
	};
	'teams.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.accounts.link': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.accounts.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'customers' | 'resellers' | 'partners' | 'recentlyCreated';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'website'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'type'
			| 'industry'
			| 'sicCode'
			| 'contactRole'
			| 'contactIsInactive'
			| 'billingAddressStreet'
			| 'billingAddressCity'
			| 'billingAddressState'
			| 'billingAddressCountry'
			| 'billingAddressPostalCode'
			| 'shippingAddressStreet'
			| 'shippingAddressCity'
			| 'shippingAddressState'
			| 'shippingAddressCountry'
			| 'shippingAddressPostalCode'
			| 'description'
			| 'campaignId'
			| 'campaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'targetListsIds'
			| 'targetListsNames'
			| 'targetListId'
			| 'targetListName'
			| 'originalLeadId'
			| 'originalLeadName'
			| 'targetListIsOptedOut'
			| 'billingAddressMap'
			| 'shippingAddressMap'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.accounts.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Account record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.calls.link': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.calls.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateEnd'
			| 'duration'
			| 'reminders'
			| 'direction'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'phoneNumbersMap'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.calls.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Call record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.emails.link': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.emails.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'subject'
			| 'fromName'
			| 'fromAddress'
			| 'fromString'
			| 'replyToString'
			| 'replyToName'
			| 'replyToAddress'
			| 'addressNameMap'
			| 'from'
			| 'to'
			| 'cc'
			| 'bcc'
			| 'replyTo'
			| 'personStringData'
			| 'isRead'
			| 'isNotRead'
			| 'isReplied'
			| 'isNotReplied'
			| 'isImportant'
			| 'inTrash'
			| 'inArchive'
			| 'folderId'
			| 'isUsers'
			| 'isUsersSent'
			| 'folderName'
			| 'folderStringId'
			| 'folderStringName'
			| 'nameHash'
			| 'typeHash'
			| 'idHash'
			| 'messageId'
			| 'messageIdInternal'
			| 'emailAddress'
			| 'fromEmailAddressId'
			| 'fromEmailAddressName'
			| 'toEmailAddressesIds'
			| 'toEmailAddressesNames'
			| 'ccEmailAddressesIds'
			| 'ccEmailAddressesNames'
			| 'bccEmailAddressesIds'
			| 'bccEmailAddressesNames'
			| 'replyToEmailAddressesIds'
			| 'replyToEmailAddressesNames'
			| 'bodyPlain'
			| 'body'
			| 'isHtml'
			| 'status'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'hasAttachment'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'dateSent'
			| 'deliveryDate'
			| 'sendAt'
			| 'isAutoReply'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'sentById'
			| 'sentByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'repliedId'
			| 'repliedName'
			| 'repliesIds'
			| 'repliesNames'
			| 'isSystem'
			| 'isJustSent'
			| 'isBeingImported'
			| 'skipNotificationMap'
			| 'teamsIds'
			| 'teamsNames'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'assignedUsersIds'
			| 'assignedUsersNames'
			| 'inboundEmailsIds'
			| 'inboundEmailsNames'
			| 'emailAccountsIds'
			| 'emailAccountsNames'
			| 'icsContents'
			| 'icsEventData'
			| 'icsEventUid'
			| 'icsEventDateStart'
			| 'icsEventDateStartDate'
			| 'createEvent'
			| 'createdEventId'
			| 'createdEventType'
			| 'createdEventName'
			| 'groupFolderId'
			| 'groupFolderName'
			| 'groupStatusFolder'
			| 'accountId'
			| 'accountName'
			| 'tasksIds'
			| 'tasksNames'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.emails.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Email record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.get': {
		/** A record ID. */
		id: string;
	};
	'users.list': {
		/** Disable calculation of the total number of records. */
		noTotal?: 'true' | 'false';
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'active'
			| 'activePortal'
			| 'activeApi'
			| 'portal'
			| 'api'
			| 'internal';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMyTeam'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'userName'
			| 'salutationName'
			| 'firstName'
			| 'lastName'
			| 'middleName'
			| 'name'
			| 'type'
			| 'authMethod'
			| 'apiKey'
			| 'secretKey'
			| 'isActive'
			| 'title'
			| 'position'
			| 'emailAddressIsOptedOut'
			| 'emailAddressIsInvalid'
			| 'emailAddress'
			| 'emailAddressData'
			| 'phoneNumberIsOptedOut'
			| 'phoneNumberIsInvalid'
			| 'phoneNumber'
			| 'phoneNumberData'
			| 'token'
			| 'authTokenId'
			| 'ipAddress'
			| 'defaultTeamId'
			| 'defaultTeamName'
			| 'acceptanceStatus'
			| 'acceptanceStatusMeetings'
			| 'acceptanceStatusCalls'
			| 'teamRole'
			| 'teamsIds'
			| 'teamsColumns'
			| 'teamsNames'
			| 'rolesIds'
			| 'rolesNames'
			| 'portalsIds'
			| 'portalsNames'
			| 'portalRolesIds'
			| 'portalRolesNames'
			| 'contactId'
			| 'contactName'
			| 'accountsIds'
			| 'accountsNames'
			| 'accountId'
			| 'accountName'
			| 'portalId'
			| 'portalName'
			| 'avatarId'
			| 'avatarName'
			| 'avatarColor'
			| 'sendAccessInfo'
			| 'gender'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'dashboardTemplateId'
			| 'dashboardTemplateName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'auth2FA'
			| 'lastAccess'
			| 'emailAddressList'
			| 'userEmailAddressList'
			| 'excludeFromReplyEmailAddressList'
			| 'recordAccessLevels'
			| 'targetListIsOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.meetings.link': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.meetings.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?: 'planned' | 'held' | 'todays';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'isAllDay'
			| 'duration'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'uid'
			| 'joinUrl'
			| 'acceptanceStatus'
			| 'usersIds'
			| 'usersColumns'
			| 'usersNames'
			| 'contactsIds'
			| 'contactsColumns'
			| 'contactsNames'
			| 'leadsIds'
			| 'leadsColumns'
			| 'leadsNames'
			| 'sourceEmailId'
			| 'sourceEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.meetings.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Meeting record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.targetLists.link': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.targetLists.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'categoryId'
			| 'categoryName'
			| 'entryCount'
			| 'optedOutCount'
			| 'description'
			| 'sourceCampaignId'
			| 'sourceCampaignName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'includingActionList'
			| 'excludingActionList'
			| 'targetStatus'
			| 'isOptedOut'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.targetLists.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of TargetList record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.tasks.link': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.tasks.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** A primary filter. */
		primaryFilter?:
			| 'actual'
			| 'completed'
			| 'deferred'
			| 'todays'
			| 'actualStartingNotInFuture'
			| 'overdue';
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'status'
			| 'priority'
			| 'dateStart'
			| 'dateStartDate'
			| 'dateEnd'
			| 'dateEndDate'
			| 'dateCompleted'
			| 'isOverdue'
			| 'reminders'
			| 'description'
			| 'parentId'
			| 'parentType'
			| 'parentName'
			| 'accountId'
			| 'accountName'
			| 'contactId'
			| 'contactName'
			| 'originalEmailId'
			| 'originalEmailName'
			| 'createdAt'
			| 'modifiedAt'
			| 'createdById'
			| 'createdByName'
			| 'modifiedById'
			| 'modifiedByName'
			| 'assignedUserId'
			| 'assignedUserName'
			| 'teamsIds'
			| 'teamsNames'
			| 'attachmentsIds'
			| 'attachmentsNames'
			| 'attachmentsTypes'
			| 'collaboratorsIds'
			| 'collaboratorsNames'
			| 'streamUpdatedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.tasks.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Task record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.teams.link': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.teams.list': {
		/** A record ID. */
		id: string;
		/** A pagination offset. */
		offset?: number;
		/** The maximum number of records to return. */
		maxSize?: number;
		/** An attribute (field) to order by. */
		orderBy?: string;
		/** An order direction. */
		order?: 'asc' | 'desc';
		/** A text filter query. Wildcard (*) is supported. */
		textFilter?: string;
		/** Bool filters. */
		boolFilterList?: Array<'onlyMy'>;
		/** Attributes to return. Select only the necessary ones to improve performance. */
		attributeSelect?: Array<
			| 'name'
			| 'rolesIds'
			| 'rolesNames'
			| 'positionList'
			| 'userRole'
			| 'layoutSetId'
			| 'layoutSetName'
			| 'workingTimeCalendarId'
			| 'workingTimeCalendarName'
			| 'createdAt'
			| 'modifiedAt'
		>;
		/** Where items. */
		whereGroup?: Array<EspoCrmWhereItemInput>;
	};
	'users.teams.unlink': {
		/** A record ID. */
		id: string;
		/** An ID of Team record. */
		relatedId?: string;
		/** IDs of related records. */
		relatedIds?: Array<string>;
	};
	'users.update': {
		/** A record ID. */
		id: string;
		salutationName?: 'Mr.' | 'Ms.' | 'Mrs.' | 'Dr.' | null;
		/** A one-line string. */
		firstName?: string | null;
		/** A one-line string. */
		lastName?: string;
		/** A one-line string. */
		title?: string | null;
		/** A primary phone number. */
		phoneNumber?: string | null;
		/** Multiple phone numbers. */
		phoneNumberData?: Array<{
			phoneNumber: string;
			primary: boolean;
			optOut?: boolean;
			invalid?: boolean;
			type?: 'Mobile' | 'Office' | 'Home' | 'Fax' | 'Other';
		}> | null;
		acceptanceStatusMeetings?: string;
		acceptanceStatusCalls?: string;
		/** An ID of the record of the Attachment type. */
		avatarId?: string | null;
		gender?: 'Male' | 'Female' | 'Neutral' | null;
		/** An ID of the record of the DashboardTemplate type. */
		dashboardTemplateId?: string | null;
		/** A one-line string. */
		middleName?: string | null;
		emailAddressIsOptedOut?: boolean;
		emailAddressIsInvalid?: boolean;
		phoneNumberIsOptedOut?: boolean;
		phoneNumberIsInvalid?: boolean;
	};
};

export type EspoCrmOperationOutputs = {
	'accounts.calls.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.calls.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.callsPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.callsPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.callsPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.cases.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.cases.list': {
		/** Records. */
		list?: Array<EspoCrmCase> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.cases.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.contactsPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.contactsPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.contactsPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.create': EspoCrmAccount;
	'accounts.delete': boolean;
	'accounts.documents.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.documents.list': {
		/** Records. */
		list?: Array<EspoCrmDocument> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.documents.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.emails.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.emails.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.emailsPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.emailsPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.emailsPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': EspoCrmAccount;
	'accounts.list': {
		/** Records. */
		list?: Array<EspoCrmAccount> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.meetings.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.meetings.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.meetingsPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.meetingsPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.meetingsPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.opportunities.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.opportunities.list': {
		/** Records. */
		list?: Array<EspoCrmOpportunity> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.opportunities.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.portalUsers.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.portalUsers.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.portalUsers.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.targetLists.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.targetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.targetLists.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.tasksPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.tasksPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.tasksPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'accounts.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.update': EspoCrmAccount;
	'calls.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'calls.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.create': EspoCrmCall;
	'calls.delete': boolean;
	'calls.get': EspoCrmCall;
	'calls.leads.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.leads.list': {
		/** Records. */
		list?: Array<EspoCrmLead> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'calls.leads.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'calls.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'calls.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.update': EspoCrmCall;
	'calls.users.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'calls.users.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'calls.users.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.accounts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.accounts.list': {
		/** Records. */
		list?: Array<EspoCrmAccount> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.accounts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.create': EspoCrmCampaign;
	'campaigns.delete': boolean;
	'campaigns.excludingTargetLists.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.excludingTargetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.excludingTargetLists.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.get': EspoCrmCampaign;
	'campaigns.leads.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.leads.list': {
		/** Records. */
		list?: Array<EspoCrmLead> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.leads.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.list': {
		/** Records. */
		list?: Array<EspoCrmCampaign> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.opportunities.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.opportunities.list': {
		/** Records. */
		list?: Array<EspoCrmOpportunity> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.opportunities.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.targetLists.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.targetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.targetLists.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'campaigns.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.update': EspoCrmCampaign;
	'cases.articles.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.articles.list': {
		/** Records. */
		list?: Array<EspoCrmKnowledgeBaseArticle> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.articles.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.calls.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.calls.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.collaborators.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.collaborators.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.collaborators.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.create': EspoCrmCase;
	'cases.delete': boolean;
	'cases.emails.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.emails.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.get': EspoCrmCase;
	'cases.list': {
		/** Records. */
		list?: Array<EspoCrmCase> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.meetings.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.meetings.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'cases.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'cases.update': EspoCrmCase;
	'contacts.accounts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.accounts.list': {
		/** Records. */
		list?: Array<EspoCrmAccount> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.accounts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.calls.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.calls.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.cases.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.cases.list': {
		/** Records. */
		list?: Array<EspoCrmCase> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.cases.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.casesPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.casesPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmCase> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.casesPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create': EspoCrmContact;
	'contacts.delete': boolean;
	'contacts.documents.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.documents.list': {
		/** Records. */
		list?: Array<EspoCrmDocument> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.documents.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.emails.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.emails.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': EspoCrmContact;
	'contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.meetings.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.meetings.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.opportunities.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.opportunities.list': {
		/** Records. */
		list?: Array<EspoCrmOpportunity> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.opportunities.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.opportunitiesPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.opportunitiesPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmOpportunity> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.opportunitiesPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.targetLists.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.targetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.targetLists.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.tasksPrimary.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.tasksPrimary.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.tasksPrimary.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'contacts.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.update': EspoCrmContact;
	'documents.accounts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.accounts.list': {
		/** Records. */
		list?: Array<EspoCrmAccount> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'documents.accounts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'documents.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.create': EspoCrmDocument;
	'documents.delete': boolean;
	'documents.get': EspoCrmDocument;
	'documents.leads.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.leads.list': {
		/** Records. */
		list?: Array<EspoCrmLead> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'documents.leads.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.list': {
		/** Records. */
		list?: Array<EspoCrmDocument> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'documents.opportunities.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.opportunities.list': {
		/** Records. */
		list?: Array<EspoCrmOpportunity> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'documents.opportunities.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'documents.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'documents.update': EspoCrmDocument;
	'emails.assignedUsers.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.assignedUsers.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'emails.assignedUsers.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.create': EspoCrmEmail;
	'emails.delete': boolean;
	'emails.get': EspoCrmEmail;
	'emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'emails.replies.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.replies.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'emails.replies.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'emails.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'emails.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.update': EspoCrmEmail;
	'emails.users.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'emails.users.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'emails.users.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseArticles.cases.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseArticles.cases.list': {
		/** Records. */
		list?: Array<EspoCrmCase> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'knowledgeBaseArticles.cases.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseArticles.create': EspoCrmKnowledgeBaseArticle;
	'knowledgeBaseArticles.delete': boolean;
	'knowledgeBaseArticles.get': EspoCrmKnowledgeBaseArticle;
	'knowledgeBaseArticles.list': {
		/** Records. */
		list?: Array<EspoCrmKnowledgeBaseArticle> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'knowledgeBaseArticles.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseArticles.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'knowledgeBaseArticles.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBaseArticles.update': EspoCrmKnowledgeBaseArticle;
	'leads.calls.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.calls.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.cases.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.cases.list': {
		/** Records. */
		list?: Array<EspoCrmCase> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.cases.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.create': EspoCrmLead;
	'leads.delete': boolean;
	'leads.documents.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.documents.list': {
		/** Records. */
		list?: Array<EspoCrmDocument> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.documents.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.emails.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.emails.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.get': EspoCrmLead;
	'leads.list': {
		/** Records. */
		list?: Array<EspoCrmLead> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.meetings.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.meetings.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.targetLists.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.targetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.targetLists.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'leads.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'leads.update': EspoCrmLead;
	'meetings.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'meetings.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.create': EspoCrmMeeting;
	'meetings.delete': boolean;
	'meetings.get': EspoCrmMeeting;
	'meetings.leads.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.leads.list': {
		/** Records. */
		list?: Array<EspoCrmLead> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'meetings.leads.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'meetings.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'meetings.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.update': EspoCrmMeeting;
	'meetings.users.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.users.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'meetings.users.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.calls.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.calls.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.create': EspoCrmOpportunity;
	'opportunities.delete': boolean;
	'opportunities.documents.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.documents.list': {
		/** Records. */
		list?: Array<EspoCrmDocument> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.documents.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.emails.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.emails.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.get': EspoCrmOpportunity;
	'opportunities.list': {
		/** Records. */
		list?: Array<EspoCrmOpportunity> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.meetings.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.meetings.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'opportunities.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.update': EspoCrmOpportunity;
	'targetLists.accounts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.accounts.list': {
		/** Records. */
		list?: Array<EspoCrmAccount> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.accounts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.campaigns.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.campaigns.list': {
		/** Records. */
		list?: Array<EspoCrmCampaign> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.campaigns.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.campaignsExcluding.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.campaignsExcluding.list': {
		/** Records. */
		list?: Array<EspoCrmCampaign> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.campaignsExcluding.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.contacts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.contacts.list': {
		/** Records. */
		list?: Array<EspoCrmContact> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.contacts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.create': EspoCrmTargetList;
	'targetLists.delete': boolean;
	'targetLists.get': EspoCrmTargetList;
	'targetLists.leads.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.leads.list': {
		/** Records. */
		list?: Array<EspoCrmLead> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.leads.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.update': EspoCrmTargetList;
	'targetLists.users.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'targetLists.users.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'targetLists.users.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.collaborators.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.collaborators.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'tasks.collaborators.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.create': EspoCrmTask;
	'tasks.delete': boolean;
	'tasks.get': EspoCrmTask;
	'tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'tasks.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'tasks.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.update': EspoCrmTask;
	'teams.get': EspoCrmTeam;
	'teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.accounts.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.accounts.list': {
		/** Records. */
		list?: Array<EspoCrmAccount> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.accounts.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.calls.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.calls.list': {
		/** Records. */
		list?: Array<EspoCrmCall> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.calls.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.emails.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.emails.list': {
		/** Records. */
		list?: Array<EspoCrmEmail> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.emails.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': EspoCrmUser;
	'users.list': {
		/** Records. */
		list?: Array<EspoCrmUser> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.meetings.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.meetings.list': {
		/** Records. */
		list?: Array<EspoCrmMeeting> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.meetings.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.targetLists.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.targetLists.list': {
		/** Records. */
		list?: Array<EspoCrmTargetList> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.targetLists.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.tasks.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.tasks.list': {
		/** Records. */
		list?: Array<EspoCrmTask> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.tasks.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.teams.link': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.teams.list': {
		/** Records. */
		list?: Array<EspoCrmTeam> | null;
		/** The total number of records. If the total number is disabled, special values are returned: -1 – there are more records to paginate, -2 – there are no more records. */
		total?: number | null;
	};
	'users.teams.unlink': {
		/** EspoCrm accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': EspoCrmUser;
};
