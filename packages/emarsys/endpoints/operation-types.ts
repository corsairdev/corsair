type EmarsysContactValue =
	| string
	| number
	| boolean
	| null
	| Array<string | number | boolean | null>;

// Generated from Emarsys's OpenAPI spec (https://stoplight.io/api/v1/projects/emarsys-sap/core-api-reference/nodes/reference/contacts.yaml,
// fetched 2026-12-11); emarsys-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type EmarsysJsonValue =
	| null
	| boolean
	| number
	| string
	| EmarsysJsonValue[]
	| { [key: string]: EmarsysJsonValue | undefined };

export const EMARSYS_OPERATION_IDS = [
	'accounts.createAdministratorAccount',
	'accounts.getAccountLanguages',
	'accounts.getAdministrator',
	'accounts.getSettings',
	'accounts.getUserInterfaceLanguages',
	'accounts.listAccessLevels',
	'accounts.listAdministratorAccounts',
	'accounts.listAdministratorStartPages',
	'accounts.updateAdministratorAccount',
	'autoImportProfiles.create',
	'autoImportProfiles.deleteAutoimportProfile',
	'autoImportProfiles.getAutoimportProfile',
	'autoImportProfiles.listAutoimportProfiles',
	'conditionalTextRules.listConditionalTextRules',
	'contactLists.addContactsToContactList',
	'contactLists.countContacts',
	'contactLists.create',
	'contactLists.delete',
	'contactLists.list',
	'contactLists.listContactIds',
	'contactLists.removeContactsFromContactList',
	'contactLists.rename',
	'contactLists.replace',
	'contactSources.deleteContactSource',
	'contactSources.listContactSources',
	'contacts.create',
	'contacts.delete',
	'contacts.getData',
	'contacts.listData',
	'contacts.update',
	'contacts.verifyIds',
	'emailCampaigns.blocklistEntries',
	'emailCampaigns.copyEmailCampaign',
	'emailCampaigns.create',
	'emailCampaigns.deleteEmailCampaign',
	'emailCampaigns.finalizeMultilanguageEmailCampaign',
	'emailCampaigns.get',
	'emailCampaigns.getEmailCampaignCategories',
	'emailCampaigns.getEmailCampaignLanguages',
	'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults',
	'emailCampaigns.getUrlLaunchedEmailCampaignContent',
	'emailCampaigns.launchEmailCampaign',
	'emailCampaigns.launchEmailCampaignVirtualContacts',
	'emailCampaigns.list',
	'emailCampaigns.listEmailCampaignLaunches',
	'emailCampaigns.listPersonalizationAlternateTexts',
	'emailCampaigns.listProgramsUsingEmailCampaign',
	'emailCampaigns.previewEmailCampaignContents',
	'emailCampaigns.queryDeliveryStatus',
	'emailCampaigns.queryEmailResponseMetricsAndDeliverability',
	'emailCampaigns.sendTestEmail',
	'emailCampaigns.stopEmailCampaign',
	'emailCampaigns.unsubscribeContactFromEmailCampaign',
	'emailCampaigns.updateEmailCampaign',
	'emailCampaigns.updateEmailCampaignRecipientSource',
	'emailCampaigns.versionEmailCampaign',
	'emailTemplates.getEmailTemplate',
	'emailTemplates.listEmailTemplates',
	'events.create',
	'events.delete',
	'events.get',
	'events.list',
	'events.listUsesOfExternalEvent',
	'events.trigger',
	'events.triggerWishlistUpdate',
	'events.update',
	'fields.createField',
	'fields.deleteField',
	'fields.listAvailableChoicesOfASingleField',
	'fields.listAvailableChoicesOfMultipleField',
	'fields.listAvailableFields',
	'forms.listCustomerForms',
	'forms.triggerContactRegistration',
	'media.createMediaDatabaseFolder',
	'media.deleteMediaDatabaseFile',
	'media.getMediaDatabaseFile',
	'media.listMediaDatabaseFiles',
	'media.listMediaDatabaseFolders',
	'media.uploadFileIntoMediaDatabase',
	'programs.deleteProgram',
	'programs.listPrograms',
	'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter',
	'sections.createSectionInTemplateBasedEmailCampaign',
	'sections.deleteSectionFromTemplateBasedEmailCampaign',
	'sections.getSectionOfTemplateBasedEmailCampaign',
	'sections.listSectionsInTemplateBasedEmailCampaign',
	'sections.updateSectionOfTemplateBasedEmailCampaign',
	'segments.countContactsInSegment',
	'segments.createSegment',
	'segments.deleteSegment',
	'segments.getSegmentContactCriteria',
	'segments.listSegments',
	'segments.lookUpContactInSegment',
	'segments.pollStatusContactSegmentBatch',
	'segments.pollStatusContactSegmentSingle',
	'segments.runContactSegmentBatch',
	'segments.runContactSegmentSingle',
	'segments.updateContactCriteriaInSegment',
	'trackedLinks.createTrackedLinkInEmailCampaign',
	'trackedLinks.listLinkCategories',
	'trackedLinks.listTrackedLinksInEmailCampaign',
	'trackedLinks.updateTrackedLinkInEmailCampaign',
] as const;

export type EmarsysOperationId = (typeof EMARSYS_OPERATION_IDS)[number];

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysAutoimportsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysContactlistsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysContactsourcesDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysEmailcampaignlifecycleDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysEmailcampaignsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysEventsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysFieldsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysMediadatabaseDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

export type EmarsysResponseSummaryBulkResponseSummaryResponse = {
	data?: Array<EmarsysResponseSummaryBulkResponseSummaryResult> | null;
};

export type EmarsysResponseSummaryBulkResponseSummaryResult = {
	campaignId?: number | null;
	launchId?: number | null;
	planned?: number | null;
	sent?: number | null;
	softBounced?: number | null;
	hardBounced?: number | null;
	blockBounced?: number | null;
	opened?: number | null;
	privacyOpened?: number | null;
	unsubscribed?: number | null;
	totalClicked?: number | null;
	uniqueClicked?: number | null;
	complained?: number | null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysSectionsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

/** See the following documents for details on the error codes: - [HTTP 200 errors](docs/response-codes/http-200-responses.md) - [HTTP 400 errors](docs/response-codes/http-400-errors.md) - [HTTP 401-429 errors](docs/response-codes/http-401-429-errors.md) - [HTTP 500… */
export type EmarsysSegmentsDefaultResponse = {
	/** The Emarsys response code. Successful requests return *0*; otherwise, see [errors](docs/response-codes/http-400-errors.md). */
	replyCode?: number | null;
	/** Additional information on the status of the request. */
	replyText?: string | null;
	/** Contains the requested data, if applicable. */
	data?:
		| (
				| string
				| number
				| {
						''?: Record<string, EmarsysJsonValue> | null;
				  }
		  )
		| null;
};

export type EmarsysOperationInputs = {
	'accounts.createAdministratorAccount': {
		/** The user name of the administrator. **Tip:** Use actual names for easier maintenance. */
		username: string;
		/** The password of the administrator. **Requirements** - 10 or more characters - Must contain uppercase and lowercase letters as well as numbers */
		password: string;
		/** The password expiration date in days. */
		pwd_update_interval?: number;
		/** The email address of the administrator. */
		email?: string;
		/** The identifier of the administrator role. See [List access levels](/reference/openapi.json/paths/~1v3~1administrator~1getaccesslevels/get) for details. */
		access_level: number;
		/** The ISO code of the current language used in the Emarsys application. See [Get user interface languages](/reference/openapi.json/paths/~1v3~1administrator~1getinterfacelanguages/get) for details. */
		interface_language: string;
		/** The default language of the www.emarsys.net/u/… links of the launched email campaigns. */
		default_upages_lang?: string;
		/** The first name of the administrator. */
		first_name?: string;
		/** The last name of the administrator. */
		last_name?: string;
		/** The phone number of the administrator. */
		mobile_phone?: string;
		/** The role or position of the administrator. */
		position?: string;
		/** The title of the administrator. */
		title?: string;
		/** The time zone where the administrator is located. */
		tz?: string;
		/** For internal use only. **Note:** Dates must be defined in CET. */
		last_verification_action_date?: string;
		/** For internal use only. **Note:** Dates must be defined in CET. */
		last_invitation_action_date?: string;
		/** The date of the last login. **Note:** Dates must be defined in CET. */
		actual_login?: string;
		/** The status of the account. 0: Locked 1: Unlocked */
		disabled?: 0 | 1;
		/** The access level of the administrator. 0: Standard 1: Superadmin **Note:** Superadmins can create, modify, and configure administrators for the account. */
		superadmin?: 0 | 1;
		/** The page to redirect the administrator after login. */
		start_page?: string;
	};
	'accounts.getAccountLanguages': Record<string, never>;
	'accounts.getAdministrator': {
		/** The identifier of the administrator. */
		administratorId: number;
	};
	'accounts.getSettings': Record<string, never>;
	'accounts.getUserInterfaceLanguages': Record<string, never>;
	'accounts.listAccessLevels': Record<string, never>;
	'accounts.listAdministratorAccounts': Record<string, never>;
	'accounts.listAdministratorStartPages': Record<string, never>;
	'accounts.updateAdministratorAccount': {
		/** The identifier of the adminstrator. */
		administratorId: number;
		/** The user name of the administrator. **Tip:** Use actual names for easier maintenance. */
		username?: string;
		/** The password of the administrator. **Requirements** - 10 or more characters - Must contain uppercase and lowercase letters as well as numbers */
		password?: string;
		/** The password expiration date in days. */
		pwd_update_interval?: number;
		/** The email address of the administrator. */
		email?: string;
		/** The identifier of the administrator role. See [List access levels](/reference/openapi.json/paths/~1v3~1administrator~1getaccesslevels/get) for details. */
		access_level?: number;
		/** The ISO code of the current language used in the Emarsys application. See [Get user interface languages](/reference/openapi.json/paths/~1v3~1administrator~1getinterfacelanguages/get) for details. */
		interface_language?: string;
		/** The default language of the www.emarsys.net/u/… links of the launched email campaigns. */
		default_upages_lang?: string;
		/** The first name of the administrator. */
		first_name?: string;
		/** The last name of the administrator. */
		last_name?: string;
		/** The phone number of the administrator. */
		mobile_phone?: string;
		/** The role or position of the administrator. */
		position?: string;
		/** The title of the administrator. */
		title?: string;
		/** The time zone where the administrator is located. */
		tz?: string;
		/** For internal use only. **Note:** Dates must be defined in CET. */
		last_invitation_action_date?: string;
		/** The page to redirect the administrator after login. */
		start_page?: string;
	};
	'autoImportProfiles.create': {
		fields?: Record<string, EmarsysJsonValue>;
		separator?: string;
		language?: string;
		date_format?: string;
		optin?: string;
		userlist_name?: string;
		text_separator?: string;
		file_pattern?: string;
		source?: string;
		fieldnames?: boolean;
		as_list?: boolean;
		newsletter?: boolean;
		skip_empty?: boolean;
		update_only?: boolean;
		enabled?: boolean;
	};
	'autoImportProfiles.deleteAutoimportProfile': {
		/** The identifier of the auto-import profile. Use the [List Auto-import Profiles](/reference/openapi.json/paths/~1v3~1settings~1autoimports/get) endpoint to query available profiles and their identifiers. */
		profileId: number;
	};
	'autoImportProfiles.getAutoimportProfile': {
		/** The identifier of the auto-import profile. Use the [List Auto-import Profiles](/reference/openapi.json/paths/~1v3~1settings~1autoimports/get) endpoint to query available profiles and their identifiers. */
		profileId: number;
	};
	'autoImportProfiles.listAutoimportProfiles': Record<string, never>;
	'conditionalTextRules.listConditionalTextRules': Record<string, never>;
	'contactLists.addContactsToContactList': {
		/** The contact list identifier. */
		listId: number;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string | number;
		/** List of contact identifiers to be inserted. **Note**: The number of items must not exceed 1000. **Format:** | Value | Type | Example | | --- | --- | --- | | Simple | string or integer | [<br> "thor@example.com",<br> "odin@example.com",<br> "loki@example.com"<br> ] | | Multichoice | array | [<br>… */
		external_ids: number | string | Array<EmarsysJsonValue>;
	};
	'contactLists.countContacts': {
		/** The contact list identifier. */
		listId: number;
	};
	'contactLists.create': {
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string | number;
		/** The unique name of the contact list. */
		name: string;
		/** Additional information about the contact list. */
		description?: string;
		/** List of contact identifiers to be inserted. **Note**: The number of items must not exceed 1000. **Format:** | Value | Type | Example | | --- | --- | --- | | Simple | string or integer | [<br> "thor@example.com",<br> "odin@example.com",<br> "loki@example.com"<br> ] | | Multichoice | array | [<br>… */
		external_ids: number | string | Array<EmarsysJsonValue>;
	};
	'contactLists.delete': {
		/** The contact list identifier. */
		listId: number;
	};
	'contactLists.list': Record<string, never>;
	'contactLists.listContactIds': {
		/** The contact list identifier. */
		contactlistId: number;
		/** A token which specifies the position of the page to be fetched. */
		$skiptoken?: number;
		/** Number of contact ids to be batched together in the response. */
		$top?: number;
	};
	'contactLists.removeContactsFromContactList': {
		/** The contact list identifier. */
		listId: number;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string | number;
		/** List of contact identifiers to be inserted. **Note**: The number of items must not exceed 1000. **Format:** | Value | Type | Example | | --- | --- | --- | | Simple | string or integer | [<br> "thor@example.com",<br> "odin@example.com",<br> "loki@example.com"<br> ] | | Multichoice | array | [<br>… */
		external_ids: number | string | Array<EmarsysJsonValue>;
	};
	'contactLists.rename': {
		/** The contact list identifier. */
		listId: number;
		/** The new unique name of the contact list. */
		name: string;
	};
	'contactLists.replace': {
		/** The contact list identifier. */
		listId: number;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string | number;
		/** List of contact identifiers to be included. **Format:** | Value | Type | Example | | --- | --- | --- | | Simple | string or integer | [<br> "thor@example.com",<br> "odin@example.com",<br> "loki@example.com"<br> ] | | Multichoice | array | [<br> [1,2,3],<br> [2,3],<br> [1,4]<br>] | */
		external_ids: number | string | Array<EmarsysJsonValue>;
	};
	'contactSources.deleteContactSource': {
		/** The identifier of the contact source. */
		sourceId: number;
	};
	'contactSources.listContactSources': Record<string, never>;
	'contacts.create': {
		contacts?: Array<Record<string, EmarsysContactValue>>;
		fields?: Record<string, EmarsysContactValue>;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string | number;
		contact_list_id?: string;
	};
	'contacts.delete': {
		/** The id of the contact list to delete all the identifiable contacts from. */
		contact_list_id?: number;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. **Tip:** If the key identifier is *3* (email), the `key_id` property can be omitted. **Note:** If an external identifier (`eid`) is configured for your account, it can serve as the key… */
		key_id?: number | string;
		/** Array of values of the key field identifier. If the identifier value is *3* (email), the `key_id` property can be omitted. Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. **Note:** If an external identifier (`eid`) is configured for your… */
		identifiers: Array<string>;
	};
	'contacts.getData': {
		fields?: Array<string>;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		keyId: number | string;
		keyValues: Array<string>;
	};
	'contacts.listData': {
		/** Specifies the field identifier to filter contacts. */
		return: number;
		/** If `true`, contacts with a null or empty value in the specified field are not returned. **Note:** Any value except for `true` is interpreted as false. */
		excludeempty?: boolean;
		/** Specifies the maximum number of records to return. */
		limit?: number;
		/** Specifies an offset for pagination. The offset of the first record is *0*. */
		offset?: number;
		/** Emarsys field ID to filter on. Set filterValue alongside it. */
		filterFieldId?: number;
		/** Value for the filter field. An empty value queries contacts with a null field. */
		filterValue?: string;
	};
	'contacts.update': {
		/** If set to *1*, creates a new contact if it does not exist yet. If not set, defaults to *0*. */
		create_if_not_exists?: 0 | 1;
		/** The id of the contact list to add all the identifiable contacts to in the request payload. Must be an exisitng contact list. */
		contact_list_id?: number;
		contacts?: Array<Record<string, EmarsysContactValue>>;
		fields?: Record<string, EmarsysContactValue>;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: number | string;
	};
	'contacts.verifyIds': {
		/** The id of the contact list to add all the identifiable contacts to in the request payload. */
		contact_list_id?: number;
		/** Filters the contacts by the values of the specified key field (`key_id`). The accepted type depends on the key field type. For example, custom numeric fields require an integer, while multi-choice fields requre an array. */
		external_ids: Array<string> | string | number;
		/** Lists all internal contact identifiers if the request matches multiple external identifiers. */
		get_multiple_ids?: boolean;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string | number;
	};
	'emailCampaigns.blocklistEntries': {
		/** List of emails to be put on the blocklist. */
		emails?: Array<string>;
		/** List of domains to be put on the blocklist. */
		domains?: Array<string>;
	};
	'emailCampaigns.copyEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The name of the new email campaign. **Note:** If a new name is not specified, a unique name is automatically generated. */
		name?: string;
	};
	'emailCampaigns.create': {
		/** The title of the email. */
		name: string;
		/** The language of the email campaign. See [Language codes](docs/appendix/language-codes.md) for details. */
		language: string;
		/** The email address of the sender. Email addresses here are **case-sensitive**! Provide the address with the right casing, or the allow-list will not recognize it. */
		fromemail: string;
		/** The name of the sender. */
		fromname: string;
		/** The subject of the email. */
		subject: string;
		/** The category identifier that the email is assigned to. Provide the value *0* if the email campaign does not have a category. For details, see [Get Email Campaign Categories](https://dev.emarsys.com/docs/core-api-reference/bu4dpp9za0832-get-email-campaign-categories). */
		email_category: string;
		/** The identifier of the external event for the email. If provided, creates an email campaign with an *External Event* as the recipient source. */
		external_event_id?: number;
		/** The segment identifier for the email. If provided, creates an email campaign with a *Segment* as the recipient source. */
		filter?: number;
		/** The identifier of the combined segment for the email. If provided, creates an email campaign with a *Combined Segment* as the recipient source. */
		combined_segment_id?: number;
		/** The identifier of the contact list for the email. If provided, creates an email campaign with a *Contact list* as the recipient source. */
		contactlist?: number;
		/** If provided, the email contains an unsubscribe link. */
		unsubscribe?: 0 | 1;
		/** If provided, the email contains a link to an online version. */
		browse?: 0 | 1;
		/** If provided, the email is sent in plain text only. Only works if both the HTML and plain text sources are available. */
		text_only?: 0 | 1;
		/** The identifier of the contact list to receive a copy of the email. **Note:** Only works if the BCC List feature is enabled for the customer. */
		cc_list?: string;
		/** Creates additional URL parameters that are added to the tracked links URL on redirect. **Note:** Only works if this feature is enabled for the customer. */
		additional_linktracking_parameters?: string;
		/** Excludes the specified segment from the recipient list. */
		exclude_filter?: number;
		/** Excludes the specified contact list from the recipient list. */
		exclude_contact_list_id?: number;
		/** The identifier of the link domain for the email. */
		link_domain_id?: number;
	} & (
		| { template: number; html_source?: never; text_source?: never }
		| { template?: never; html_source: string; text_source: string }
	);
	'emailCampaigns.deleteEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'emailCampaigns.finalizeMultilanguageEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'emailCampaigns.get': {
		/** The identifier of the campaign. */
		emailId: number;
		raw_html?: 0 | 1;
		/** Returns the actual links of the email content with the original URLs instead of the tracking URLs. **Note:** Using this parameter also affects the `html_source` and `text_source` fields in the response. */
		raw_text?: 0 | 1;
	};
	'emailCampaigns.getEmailCampaignCategories': Record<string, never>;
	'emailCampaigns.getEmailCampaignLanguages': Record<string, never>;
	'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults': {
		/** The query identifier initated on the [Query email response metrics and deliverability](reference/openapi.json/paths/~1v3~1email~1responses/post) endpoint. */
		queryId: number;
	};
	'emailCampaigns.getUrlLaunchedEmailCampaignContent': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. */
		key_id: string;
		/** The value of the key identifier (`key_id`). */
		key_value: string;
		/** Identifies different lauches of the very same campaign. Using this you can differentiate and retrieve the specific online version URL of the same event campaign but for a different launch. */
		launchListId?: number;
	};
	'emailCampaigns.launchEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** If specified, the launch is scheduled for the provided date and time of the custumer's default timezone. **Accepted format:** YYYY-MM-DD HH-SS */
		schedule?: string;
		/** Applies the specified timezone to the launch time in the `schedule` parameter. For the list of supported timezones, see [Timezones](docs/appendix/timezones.md). */
		timezone?: string;
		/** Specifies additional features for the email campaign. Accepted values: - `sto`: [Send Time Optimization](https://help.emarsys.com/hc/en-us/articles/115004470785-Send-Time-Optimization-Overview) If any of the listed features are not available, contact Emarsys support. */
		features?: Array<'sto'>;
	};
	'emailCampaigns.launchEmailCampaignVirtualContacts': {
		/** The identifier of the campaign. */
		emailId: number;
		/** The email address of the contact not in the Emarsys database. */
		email: string;
		/** The personalization data for the campaign. */
		data?: {
			/** A functional object for *Broadcast* type emails. Include the payload under this object. */
			global?: Record<string, EmarsysJsonValue>;
		};
	};
	'emailCampaigns.list': {
		/** Specifies whether the campaign supports Interactions. **Accepted values:** `true`, `false` */
		is_rti?: boolean;
		/** The identifier of the campaign. **Note:** Multiple values are allowed, separated by a comma without whitespace. */
		email_category?: number | string;
		/** The channel type. */
		behavior_channel?: 'batch_email' | 'transactional_email';
		/** The identifier of the parent campaign. Set to *0* if the email campaign is not a recurring child campaign. */
		parent_campaign_id?: number;
		/** The type of the campaign. **Note:** Multiple values are allowed, separated by a comma without whitespace. */
		campaign_type?:
			| 'adhoc'
			| 'recurring'
			| 'newsletter'
			| 'onevent'
			| 'testmail'
			| 'multilanguage'
			| 'broadcast'
			| `${string},${string}`;
		/** The type of the content. **Note:** Multiple values are allowed, separated by a comma without whitespace. */
		content_type?: 'html' | 'template' | 'block' | `${string},${string}`;
		/** The identifier of the template. Set to *0* if there is no template. */
		template?: number;
		/** The identifier of the root campaign ID. Set to *0* if the campaign is not versioned. */
		root_campaign_id?: number;
		/** Lists campaigns created before the specified date. Date format: YYYY-MM-DD. */
		todate?: string;
		/** Lists campaigns created after the specified date. Date format: YYYY-MM-DD. */
		fromdate?: string;
		/** Filters deleted campaigns. Supported values: - *0*: Deleted campaigns are ignored - *1*: Lists deleted campaigns as well */
		showdeleted?: 0 | 1;
		/** The identifier of the contact list. Set to *0* if no contact list is defined. */
		contactlist?: number;
		/** Filters campaigns by their launch status. Supported values: - *0*: Not launched - *1*: Launched */
		launched?: 0 | 1;
		/** The status of the campaign. See [Email status and error codes]([Email status and error codes](docs/personalization/email-status-and-error-codes.md)) for details. */
		status?: number;
	};
	'emailCampaigns.listEmailCampaignLaunches': {
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'emailCampaigns.listPersonalizationAlternateTexts': {
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'emailCampaigns.listProgramsUsingEmailCampaign': {
		/** The id of the campaign used by the AC programs you want to get. */
		campaign_id: number;
	};
	'emailCampaigns.previewEmailCampaignContents': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The content type of the response. */
		version: 'html' | 'text' | 'mobile';
	};
	'emailCampaigns.queryDeliveryStatus': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The identifier of the launch. **Note:** This parameter is mandatory if the campaign has multiple launches. */
		launchId?: number;
		/** `lastid` helps you with the pagination of the results. You get next page of data that comes *after* `lastid` in the resultset. The piece of data `lastid` refers to is *not* included. */
		lastId?: number;
		/** It can be used to get the delivery status for active on-event campaigns (unfinished launches). **Note:** When used with unfinished campaigns, this parameter should be set to `true`, otherwise the call results in a `400` error . */
		allowNotFinished?: boolean;
	};
	'emailCampaigns.queryEmailResponseMetricsAndDeliverability': {
		/** The response metric type. For details, see [Email Response Metrics Explained](https://help.emarsys.com/hc/en-us/articles/115005132729). */
		type:
			| 'opened'
			| 'not_opened'
			| 'received'
			| 'clicked'
			| 'not_clicked'
			| 'bounced'
			| 'hard_bounced'
			| 'soft_bounced'
			| 'block_bounced';
		/** Returns metrics from the specified date. **Accepted format:** YYYY-MM-DD */
		start_date?: string;
		/** Returns metrics until the specified date. **Accepted format:** YYYY-MM-DD */
		end_date?: string;
		/** If provided, queries a specific campaign. */
		campaign_id?: number;
	};
	'emailCampaigns.sendTestEmail': {
		/** The identifier of the email campaign. */
		emailId: number;
		subject?: string;
		/** The list of recipient email addresses. Multiple values are allowed, separated by a comma without whitespace. **Note:** Provide either a `recipientlist`, `filter_id` or `contactlist_id`. Do not combine. */
		recipientlist?: string;
		/** The identifier of the recipient segment. Multiple values are allowed, separated by a comma without whitespace. **Note:** Provide either a `recipientlist`, `filter_id` or `contactlist_id`. Do not combine. */
		filter_id?: number | string;
		/** The identifier of the recipient contact list. Multiple values are allowed, separated by a comma without whitespace. **Note:** Provide either a `recipientlist`, `filter_id` or `contactlist_id`. Do not combine. */
		contactlist_id?: number | string;
	};
	'emailCampaigns.stopEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'emailCampaigns.unsubscribeContactFromEmailCampaign': {
		/** The identifier of contacts who clicked the unsubscribe link. | Email Type | Data Availability | | --- | --- | | Batch email | Two months | | On-event email | No time limit | */
		launch_list_id: number;
		/** The identifier of the email campaign. */
		email_id: number;
		/** The contact identifier (`uid`). For details about contact identifiers, [concepts](docs/before-you-start/concepts.md). */
		contact_uid: string;
	};
	'emailCampaigns.updateEmailCampaign': {
		/** The identifier of the campaign. */
		emailId: number;
		/** The name of the campaign. */
		name?: string;
		/** Additional URL parameters that are added to the tracked links URL when redirected. **Note:** Only available if the feature is enabled. */
		additional_linktracking_parameters?: string;
		/** The language of the email campaign. For details, see [Language codes](docs/appendix/language-codes.md). */
		language?: string;
		/** The subject of the campaign. **Note:** Cannot be empty. */
		subject?: string;
		/** The plain text source of the email. **Note:** Not available for template-based campaigns. */
		text_source?: string;
		/** The HTML body of the email. **Note:** Not available for template-based campaigns. */
		html_source?: string;
		/** The name of the sender. */
		fromname?: string;
		/** The email address of the sender. */
		fromemail?: string;
		/** If provided, the email contains an unsubscribe link. */
		unsubscribe?: 0 | 1 | 'y' | 'n';
		/** If provided, the email contains a link to an online version. */
		browse?: 0 | 1 | 'y' | 'n';
		/** The identifier of the contact list for the email. If provided, updates the email campaign with the given *Contact list* as the recipient source. */
		contactlist?: number;
	};
	'emailCampaigns.updateEmailCampaignRecipientSource': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The identifier of the recipient source segment. **Important:** At least the `filterId` or the `contactlistId` must be specified, and must not be *0*. The property with the value *0* is ignored. */
		filterId?: number;
		/** The identifier of the recipient source contact list. **Important:** At least the `filterId` or the `contactlistId` must be specified, and must not be *0*. The property with the value *0* is ignored. */
		contactlistId?: number;
		/** Excludes the specified segment from the receipient source. If *0*, all existing exclusion segments are removed from the recipient source. **Note:** If either `excludeFilterId` and `excludeContactlistId`is not specified, existing exclusions are removed from the campaign. If both are specified,… */
		excludeFilterId?: number;
		/** Excludes the specified contact list from the receipient source. If *0*, all existing exclusion contact lists are removed from the recipient source. **Note:** If either `excludeFilterId` or `excludeContactlistId` is not specified, existing exclusions are removed from the campaign. If both are… */
		excludeContactlistId?: number;
	};
	'emailCampaigns.versionEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The name of the original campaign to create a new version of. **Important:** Only needed if the campaign has not been versioned yet. */
		original_name?: string;
		/** The name of the new version of the campaign. */
		new_name: string;
	};
	'emailTemplates.getEmailTemplate': {
		/** The template identifier. */
		templateId: number;
	};
	'emailTemplates.listEmailTemplates': Record<string, never>;
	'events.create': {
		/** The name of the external event. */
		name: string;
	};
	'events.delete': {
		/** The identifier of the external event. */
		eventId: number;
	};
	'events.get': {
		/** The identifier of the external event. */
		eventId: number;
	};
	'events.list': Record<string, never>;
	'events.listUsesOfExternalEvent': {
		/** The identifier of the external event. */
		eventId: number;
	};
	'events.trigger': {
		/** The identifier of the external event. */
		eventId: number;
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. When `id` or `uid` is used as identifier, provide value in this parameter and specify the the actual `id` or `uid` in the `external_id` parameter. */
		key_id: string | number;
	} & (
		| {
				external_id: string;
				trigger_id?: string;
				data?: Record<string, EmarsysJsonValue>;
				attachment?: string | Array<{ filename: string; data: string }>;
				event_time?: string;
				contacts?: never;
		  }
		| {
				external_id?: never;
				contacts: Array<{
					/** The external identifier of the field specified in the `key_id` parameter. **Tip:** Get the contact identifier at the [Get Contact Data](/reference/openapi.json/paths/~1v3~1contact~1getdata/post) endpoint. */
					external_id: string;
					/** An **optional** unique identifier for each trigger, used for deduplication in Interactions. If an event is sent multiple times with the same `trigger_id` in Interactions, only the first one will be processed. If these IDs differ or are missing, the triggers are considered different, and all of… */
					trigger_id?: string;
					/** The external data used for the trigger. The example payload shows the following scenario. If the email template is prepared properly, the `itemName`and `itemPrice` placeholders is replaced by the values in the email campaign, which is sent to the specified contacts. */
					data?: Record<string, EmarsysJsonValue>;
					/** The email attachment. **Note:** For details and limitations, see [Using Attachments](https://help.sap.com/docs/SAP_EMARSYS/f8e2fafeea804018a954a8857d9dfff3/40362d6f01ef4317b377d4a2af6e6885.html). */
					attachment?: string | Array<{ filename: string; data: string }>;
					/** If the format matches one of these: 2007-03-01T13:00:00Z or 2007-03-01T13:00:00.000Z, we will use that as event time in Interactions. If event time is not provided, we will continue to use the time when the event was processed by us. If invalid event time is provided (it is set, but not matching… */
					event_time?: string;
				}>;
		  }
	);
	'events.triggerWishlistUpdate': {
		/** Identifies the contact by their `id`, `uid`, or the name/integer id of a custom field, such as `email`. When `id` or `uid` is used as identifier, provide value in this parameter and specify the the actual `id` or `uid` in the `external_id` parameter. */
		key_id: string | number;
		/** The update event(s) in the batch. */
		events: Array<{
			/** The external identifier of the field specified in the `key_id` parameter. Tip: Get the contact identifier at the [Get Contact Data](reference/openapi.json/paths/~1v3~1contact~1getdata/post) endpoint. */
			external_id: string | number;
			/** The unique identifier of the wishlist update event. This field is used for deduplication. If an event is sent multiple times with the same `trigger_id`, only one gets processed. If these IDs differ or are missing, the triggers are considered different, and all of them are processed. */
			trigger_id?: string;
			/** The time when the update event happened in UTC using the ISO 8601 format. In Interactions programs the expiration of the event is calculated based on this value. */
			event_time: string;
			/** **Wishlist Content Overview** The wishlist content reflects the items **currently present** in the user's wishlist after an update has occurred. Please note that not only the new items, but also the remaining items of the wishlist need to be included here. Please also note the following… */
			wishlist_content: Array<{
				/** The unique identifier of the item, which is the same as your product ID in your Predict catalogue. Two items under `wishlist_content` cannot have the same `item_id`. The value entered here is case-sensitive. */
				item_id: string;
				/** The quantity of the item. It must be a positive integer. If it is missing, "1" will be used. */
				quantity?: number;
			}>;
			/** Additional custom attributes to the event. Any field with any type of value can be provided. */
			event_attributes?: Record<string, EmarsysJsonValue>;
		}>;
	};
	'events.update': {
		/** The identifier of the external event. */
		eventId: number;
		/** The name of the external event. */
		name: string;
	};
	'fields.createField': {
		/** The unique name of the new field. */
		name: string;
		/** The type of the new field. **Supported values:** | Type | Description | | --- | --- | | shorttext | Text field, maxiumum 60 characters | |longtext| Text field, maximum 255 characters | |largetext| Text field, no limitations | |date| Date field | |url| URL field | |numeric| Numeric field,… */
		application_type:
			| 'shorttext'
			| 'longtext'
			| 'largetext'
			| 'date'
			| 'url'
			| 'numeric';
	};
	'fields.deleteField': {
		/** The identifier of the field to be deleted. */
		fieldId: number;
	};
	'fields.listAvailableChoicesOfASingleField': {
		/** The two-letter ISO 639-1 language code. See available [language codes](docs/appendix/language-codes.md). **Note:** Using the `/field/{fieldId}/choice` URI without the `translate/{languageId}` path returns the default English fields. */
		languageId:
			| 'ar'
			| 'bg'
			| 'bp'
			| 'cn'
			| 'cz'
			| 'de'
			| 'dk'
			| 'el'
			| 'en'
			| 'es'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'it'
			| 'jp'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'mo'
			| 'mx'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pr'
			| 'ro'
			| 'ru'
			| 'sc'
			| 'sk'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi';
		/** The field identifier. */
		fieldID: number;
	};
	'fields.listAvailableChoicesOfMultipleField': {
		/** The two-letter ISO 639-1 language code. For available language codes, see [Language codes](docs/appendix/language-codes.md). **Note:** Using the `/field/{fieldId}/choice` URI without the `translate/{languageId}` path returns the default English fields. */
		language:
			| 'ar'
			| 'bg'
			| 'bp'
			| 'cn'
			| 'cz'
			| 'de'
			| 'dk'
			| 'el'
			| 'en'
			| 'es'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'it'
			| 'jp'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'mo'
			| 'mx'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pr'
			| 'ro'
			| 'ru'
			| 'sc'
			| 'sk'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi';
		/** The field identifier. */
		fields: number;
	};
	'fields.listAvailableFields': {
		/** The two-letter ISO 639-1 language code. See available [language codes](docs/appendix/language-codes.md). **Note:** Using the `/field` URI without the `translate/{languageId}` path returns the default English fields. */
		languageId:
			| 'ar'
			| 'bg'
			| 'bp'
			| 'cn'
			| 'cz'
			| 'de'
			| 'dk'
			| 'el'
			| 'en'
			| 'es'
			| 'et'
			| 'fi'
			| 'fr'
			| 'he'
			| 'hi'
			| 'hr'
			| 'hu'
			| 'it'
			| 'jp'
			| 'ko'
			| 'lt'
			| 'lv'
			| 'mk'
			| 'mo'
			| 'mx'
			| 'nl'
			| 'no'
			| 'pl'
			| 'pr'
			| 'ro'
			| 'ru'
			| 'sc'
			| 'sk'
			| 'sl'
			| 'sr'
			| 'sv'
			| 'th'
			| 'tr'
			| 'uk'
			| 'vi';
	};
	'forms.listCustomerForms': Record<string, never>;
	'forms.triggerContactRegistration': {
		/** The identifier of the form as the source of registration. */
		formId: number;
		/** The identifier of the field */
		key_id: string;
		/** The value of the contact identifiers to be registered. */
		external_id: string;
	};
	'media.createMediaDatabaseFolder': {
		/** The name of the new folder. **Allowed characters:** Letters, numbers, underscore (*_*) and hyphen (*-*) **Note:** The name cannot start with a hyphen (*-*). */
		name: string;
		/** The identifier of the parent folder. */
		parent: number;
	};
	'media.deleteMediaDatabaseFile': {
		/** The identifier of the file. */
		fileId: number;
	};
	'media.getMediaDatabaseFile': {
		/** The identifier of the file. */
		fileId: number;
	};
	'media.listMediaDatabaseFiles': {
		/** The folder identifier. If provided, only files in the specified folder are listed. */
		folder?: number;
	};
	'media.listMediaDatabaseFolders': {
		/** The folder identifier. If provided, only subfolders of the specified folder are listed. */
		folder?: number;
	};
	'media.uploadFileIntoMediaDatabase': {
		/** The full name of the file with extension. **Example:** testimage.jpg */
		filename: string;
		/** The base64-encoded content of the file. */
		file: string;
		/** The identifier of the Media Database folder to upload into. **Note:** If not specified, the file is uploaded to the root directory. */
		folder?: number;
		/** Set to *1* to keep the original file name. */
		preserve_filename?: 0 | 1;
	};
	'programs.deleteProgram': {
		program_id: number;
	};
	'programs.listPrograms': Record<string, never>;
	'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter': {
		campaignIds: Array<number>;
	};
	'sections.createSectionInTemplateBasedEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string;
		/** The requested data. */
		data?: {
			/** The section identifier. */
			id: number;
			/** Indicates the order of the sections. **Note:** If a section is deleted, the numbering of the remaining sections do not change. */
			order?: number;
			/** The identifier of the group that contains the section. */
			group_id?: number;
			/** Determines whether the section is displayed on mobile. */
			hide_on_mobile?: boolean;
			/** The HTML content of the header. */
			header_source?: string;
			/** The alignment of the text in the header. */
			header_align?: 'left' | 'center' | 'right';
			/** The HTML content of the body text. */
			body_source?: string;
			/** The URL of the image. */
			image_url?: string;
			/** The image caption. */
			image_title?: string;
			/** The destination URL of the image when clicked. */
			image_link?: string;
			/** The alignment of the image within the section. */
			image_align?: 'left' | 'right';
			/** The width of the image in pixels. */
			image_width?: number | null;
			/** The height of the image in pixels. */
			image_height?: number | null;
			/** Determines whether the image is displayed on mobile. */
			image_hide_on_mobile?: boolean;
			/** Either the URL of the image or a generated name if it is in the media database. */
			image_mobile?: string;
			/** The original name of the image. */
			image_mobile_name?: string;
			/** The link URL. */
			link_url?: string;
			/** The link title. */
			link_title?: string;
			/** Determines whether clicking on the image jumps to the URL defined in the `link_url` parameter. */
			is_image_linked?: boolean;
			/** Determines whether clicking on the header jumps to the URL defined in the `link_url` parameter. */
			is_header_linked?: boolean;
			/** The description displayed in the individual link tracking analysis under Reporting in the Emarsys application. */
			link_description?: string;
			/** The identifier of the form. */
			form_id?: number;
			/** The title of the form. */
			form_title?: string;
			/** Determines the recipient group. */
			target_audience?: 'all' | 'segment';
			/** Determines whether clickable social network icons are displayed in the section. */
			use_social_network?: 0 | 1 | 'y' | 'n' | '0' | '1';
			/** Determines whether network sharing is enabled. */
			enable_network_sharing?: boolean;
			/** The advanced HTML source of the section. **Important:** Overrides all other parameters if the section has been edited in advanced mode. If not, it must be `null`. */
			advanced_html_source?: string | null;
			/** The advanced plain text source of the section. **Important:** Overrides all other parameters if the section has been edited in advanced mode. If not, it must be `null`. */
			advanced_text_source?: string | null;
			/** The identifier of the target segment. */
			target_audience_segment_id?: number;
		};
	};
	'sections.deleteSectionFromTemplateBasedEmailCampaign': {
		/** The section identifier. */
		sectionId: number;
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'sections.getSectionOfTemplateBasedEmailCampaign': {
		/** The identifier of the section. */
		sectionId: number;
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'sections.listSectionsInTemplateBasedEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'sections.updateSectionOfTemplateBasedEmailCampaign': {
		/** The identifier of the section. */
		sectionId: number;
		/** The identifier of the email campaign. */
		emailId: number;
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string;
		/** The requested data. */
		data?: {
			/** The section identifier. */
			id: number;
			/** Indicates the order of the sections. **Note:** If a section is deleted, the numbering of the remaining sections do not change. */
			order?: number;
			/** The identifier of the group that contains the section. */
			group_id?: number;
			/** Determines whether the section is displayed on mobile. */
			hide_on_mobile?: boolean;
			/** The HTML content of the header. */
			header_source?: string;
			/** The alignment of the text in the header. */
			header_align?: 'left' | 'center' | 'right';
			/** The HTML content of the body text. */
			body_source?: string;
			/** The URL of the image. */
			image_url?: string;
			/** The image caption. */
			image_title?: string;
			/** The destination URL of the image when clicked. */
			image_link?: string;
			/** The alignment of the image within the section. */
			image_align?: 'left' | 'right';
			/** The width of the image in pixels. */
			image_width?: number | null;
			/** The height of the image in pixels. */
			image_height?: number | null;
			/** Determines whether the image is displayed on mobile. */
			image_hide_on_mobile?: boolean;
			/** Either the URL of the image or a generated name if it is in the media database. */
			image_mobile?: string;
			/** The original name of the image. */
			image_mobile_name?: string;
			/** The link URL. */
			link_url?: string;
			/** The link title. */
			link_title?: string;
			/** Determines whether clicking on the image jumps to the URL defined in the `link_url` parameter. */
			is_image_linked?: boolean;
			/** Determines whether clicking on the header jumps to the URL defined in the `link_url` parameter. */
			is_header_linked?: boolean;
			/** The description displayed in the individual link tracking analysis under Reporting in the Emarsys application. */
			link_description?: string;
			/** The identifier of the form. */
			form_id?: number;
			/** The title of the form. */
			form_title?: string;
			/** Determines the recipient group. */
			target_audience?: 'all' | 'segment';
			/** Determines whether clickable social network icons are displayed in the section. */
			use_social_network?: 0 | 1 | 'y' | 'n' | '0' | '1';
			/** Determines whether network sharing is enabled. */
			enable_network_sharing?: boolean;
			/** The advanced HTML source of the section. **Important:** Overrides all other parameters if the section has been edited in advanced mode. If not, it must be `null`. */
			advanced_html_source?: string | null;
			/** The advanced plain text source of the section. **Important:** Overrides all other parameters if the section has been edited in advanced mode. If not, it must be `null`. */
			advanced_text_source?: string | null;
			/** The identifier of the target segment. */
			target_audience_segment_id?: number;
		};
	};
	'segments.countContactsInSegment': {
		/** The segment identifier. */
		segmentId: number;
	};
	'segments.createSegment': {
		/** Unique name of the contact segment. */
		name: string;
		/** The description of the contact segment. */
		description?: string;
		/** Creates a segment based on a contact list. **Note**: Use the value *0* to use all available contacts. */
		baseContactListId?: string;
		/** The new contact criteria. */
		contactCriteria?: {
			/** Defines the function of each node. - The grouping operator that defines the relationship between filter nodes. - The value `critera` indicates that the node is a contact criteria. */
			type?: 'and' | 'or' | 'criteria';
			children?: NonNullable<
				EmarsysOperationInputs['segments.createSegment']['contactCriteria']
			>[];
			/** The field_id used as criterion. For more information, see the [SAP Emarsys system fields](https://help.sap.com/docs/SAP_EMARSYS/5d44574160f44536b0130abf58cb87cc/fdf56fb974c110149470d0c1a7fb5ee9.html?locale=en-US). */
			field_id?: string;
			/** The logical operator for comparing the specified field and its value. */
			operator?: string;
			/** The value of the specified field. */
			value?: string;
		};
		behaviourCriteria?: {
			/** Defines a behavior criterion. */
			criteria?:
				| 'response_open_click'
				| 'response_click'
				| 'bounce'
				| 'noresponse_open_click'
				| 'noresponse_click';
			time_restriction?: string;
			/** Defines the function of each node. - The grouping operator that defines the relationship between filter nodes. - The value `critera` indicates that the node is a contact criteria. */
			type?: 'and' | 'or' | 'criteria';
		};
	};
	'segments.deleteSegment': {
		/** The segment identifier. */
		segmentId: number;
	};
	'segments.getSegmentContactCriteria': {
		/** The segment identifier. **Note:** The identifier must not be *0*. */
		segmentId: number;
	};
	'segments.listSegments': {
		/** The identifier of the segment. If provided, returns the details of the specified only. */
		segmentId?: string;
	};
	'segments.lookUpContactInSegment': {
		/** The contact identifier (`id`). */
		contactId: number;
		/** The segment identifier. */
		segmentId: number;
	};
	'segments.pollStatusContactSegmentBatch': {
		/** The identifier of the segment run. Get this identifier on the [Run a Segment for Multiple Contacts](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NjE) endpoint to start the segment caclulation process. */
		runId: string;
	};
	'segments.pollStatusContactSegmentSingle': {
		/** The identifier of the segment run. Get this identifier on the [Run a segment for a single contact](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NTg) endpoint to start the segment caclulation process. */
		runId: string;
	};
	'segments.runContactSegmentBatch': {
		/** The identifier of the segment to run. Use the [List segments](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NDk) endpoint to get the identifier. */
		segmentId: string;
	};
	'segments.runContactSegmentSingle': {
		/** The identifier of the segment to run. Use the [List segments](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NDk) endpoint to get the identifier. */
		segmentId: string;
		/** Checks whether the contact specified by its internal identifier is included in the segment. Use the [List Contact Data](reference/openapi.json/paths/~1v3~1contact~1query~1/get) or the [Get Internal Contact Identifiers](/reference/openapi.json/paths/~1v3~1contact~1query~1{keyId}={keyValue}/get)… */
		contact_id?: number;
	};
	'segments.updateContactCriteriaInSegment': {
		/** The segment identifier. **Note:** The identifier must not be *0*. */
		segmentId: number;
		/** The grouping operator that defines the relationship between filter nodes. */
		type?: 'and' | 'or';
		/** Contains the defined criteria. **Note:** Additional conjunctions can be added as a separate children branch. */
		children?: Array<{
			/** Defines the function of each node. - The grouping operator that defines the relationship between filter nodes. - The value `critera` indicates that the node is a contact criteria. */
			type?: 'and' | 'or' | 'criteria';
			children?: EmarsysOperationInputs['segments.updateContactCriteriaInSegment']['children'];
			/** The field name used as criterion. */
			field?: string;
			/** The logical operator for comparing the specified field and its value. */
			operator?: string;
			/** The value of the specified field. */
			value?: string;
		}>;
	};
	'trackedLinks.createTrackedLinkInEmailCampaign': {
		/** The identifier of the email campaign. */
		emailId: number;
		/** The identifier of the section that contains the tracked link. */
		section_id: number;
		/** The tracked link included in the email campaign. */
		url: string;
	};
	'trackedLinks.listLinkCategories': Record<string, never>;
	'trackedLinks.listTrackedLinksInEmailCampaign': {
		/** If provided, returns the data of a specific tracked link. */
		relativeId?: number;
		/** The identifier of the email campaign. */
		emailId: number;
	};
	'trackedLinks.updateTrackedLinkInEmailCampaign': {
		/** The tracked link identifier. */
		linkId: number;
		/** The identifier of the email campaign. */
		emailId: number;
		/** The URL of the tracked link. */
		url: string;
	};
};

export type EmarsysOperationOutputs = {
	'accounts.createAdministratorAccount': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the administrator. */
			id?: number | null;
			/** The user name of the administrator. */
			username?: string | null;
			/** The password of the administrator. */
			email?: string | null;
			/** The first name of the administrator. */
			first_name?: string | null;
			/** The last name of the administrator. */
			last_name?: string | null;
			/** The ISO code of the current language used in the Emarsys application. */
			interface_language?: string | null;
			/** The default language of the www.emarsys.net/u/… links of the launched email campaigns. */
			default_upages_lang?: string | null;
			/** The identifier of the administrator role. See [List Access Levels](/reference/openapi.json/paths/~1v3~1administrator~1getaccesslevels/get) for details. */
			access_level?: number | null;
			/** The role or position of the administrator. */
			position?: string | null;
			/** The title of the administrator. */
			title?: string | null;
			/** The time zone where the administrator is located. */
			tz?: string | null;
			/** The phone number of the administrator. */
			mobile_phone?: string | null;
			/** The password expiration date in days. */
			pwd_update_interval?: number | null;
		} | null;
	};
	'accounts.getAccountLanguages': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The list of supported two-latter language codes. */
		data?: {
			''?: string | null;
		} | null;
	};
	'accounts.getAdministrator': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the administrator. */
			id?: number | null;
			/** The user name of the administrator. */
			username?: string | null;
			/** The password of the administrator. */
			email?: string | null;
			/** The first name of the administrator. */
			first_name?: string | null;
			/** The last name of the administrator. */
			last_name?: string | null;
			/** The ISO code of the current language used in the Emarsys application. */
			interface_language?: string | null;
			/** The default language of the www.emarsys.net/u/… links of the launched email campaigns. */
			default_upages_lang?: string | null;
			/** The identifier of the administrator role. See [List Access Levels](/reference/openapi.json/paths/~1v3~1administrator~1getaccesslevels/get) for details. */
			access_level?: number | null;
			/** The role or position of the administrator. */
			position?: string | null;
			/** The title of the administrator. */
			title?: string | null;
			/** The time zone where the administrator is located. */
			tz?: string | null;
			/** The phone number of the administrator. */
			mobile_phone?: string | null;
			/** The password expiration date in days. */
			pwd_update_interval?: number | null;
		} | null;
	};
	'accounts.getSettings': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The URI of the environment the customer account belongs to. */
			environment?: string | null;
			/** The timezone of the customer account. See [supported timezones](docs/appendix/timezones.md). */
			timezone?: string | null;
			/** The name of the customer account. */
			name?: string | null;
			/** The number of the previous passwords that are no longer allowed to be used. */
			password_history_queue_size?: number | null;
			country?: string | null;
		} | null;
	};
	'accounts.getUserInterfaceLanguages': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The list of supported two-latter language codes. */
		data?: Array<string> | null;
	};
	'accounts.listAccessLevels': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the role. */
			id?: number | null;
			/** The name of the role. */
			name?: string | null;
			/** The type of the role. */
			type?: string | null;
		}> | null;
	};
	'accounts.listAdministratorAccounts': {
		replyCode?: number | null;
		replyText?: string | null;
		/** See the example or [Response Codes](docs/response-codes/error-codes.md) for details. */
		data?: Array<{
			/** The identifier of the administrator. */
			id?: number | null;
			/** The user name of the administrator. */
			username?: string | null;
			/** The password of the administrator. */
			email?: string | null;
			/** The first name of the administrator. */
			first_name?: string | null;
			/** The last name of the administrator. */
			last_name?: string | null;
			/** The ISO code of the current language used in the Emarsys application. */
			interface_language?: string | null;
			/** The default language of the www.emarsys.net/u/… links of the launched email campaigns. */
			default_upages_lang?: string | null;
			/** The identifier of the administrator role. See [List Access Levels](/reference/openapi.json/paths/~1v3~1administrator~1getaccesslevels/get) for details. */
			access_level?: number | null;
			/** The role or position of the administrator. */
			position?: string | null;
			/** The title of the administrator. */
			title?: string | null;
			/** The time zone where the administrator is located. */
			tz?: string | null;
			/** The phone number of the administrator. */
			mobile_phone?: string | null;
			/** The password expiration date in days. */
			pwd_update_interval?: number | null;
		}> | null;
	};
	'accounts.listAdministratorStartPages': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The list of start pages. */
		data?: Array<string> | null;
	};
	'accounts.updateAdministratorAccount': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the administrator. */
			id?: number | null;
			/** The user name of the administrator. */
			username?: string | null;
			/** The password of the administrator. */
			email?: string | null;
			/** The first name of the administrator. */
			first_name?: string | null;
			/** The last name of the administrator. */
			last_name?: string | null;
			/** The ISO code of the current language used in the Emarsys application. */
			interface_language?: string | null;
			/** The default language of the www.emarsys.net/u/… links of the launched email campaigns. */
			default_upages_lang?: string | null;
			/** The identifier of the administrator role. See [List Access Levels](/reference/openapi.json/paths/~1v3~1administrator~1getaccesslevels/get) for details. */
			access_level?: number | null;
			/** The role or position of the administrator. */
			position?: string | null;
			/** The title of the administrator. */
			title?: string | null;
			/** The time zone where the administrator is located. */
			tz?: string | null;
			/** The phone number of the administrator. */
			mobile_phone?: string | null;
			/** The password expiration date in days. */
			pwd_update_interval?: number | null;
		} | null;
	};
	'autoImportProfiles.create': {
		/** Emarsys accepted the call; it answered with no body. */
		success: true;
	};
	'autoImportProfiles.deleteAutoimportProfile': EmarsysAutoimportsDefaultResponse;
	'autoImportProfiles.getAutoimportProfile': EmarsysAutoimportsDefaultResponse;
	'autoImportProfiles.listAutoimportProfiles': EmarsysAutoimportsDefaultResponse;
	'conditionalTextRules.listConditionalTextRules': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the conditional text rule. */
			id?: number | null;
			/** The name of the conditional text rule. */
			name?: string | null;
			/** The a placeholder to use in the HTML or plain text source of emails. */
			condName?: string | null;
		}> | null;
	};
	'contactLists.addContactsToContactList': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The number of contacts successfully added to the list. */
			inserted_contacts?: number | null;
			/** Details any contacts not added to the list, expressed as an array that contains the error code and reason. */
			errors?: Record<string, EmarsysJsonValue> | null;
		} | null;
	};
	'contactLists.countContacts': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The number of contacts in the contact list. */
		data?: number | null;
	};
	'contactLists.create': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The contact list identifier. */
			id?: number | null;
			/** The details of any contacts not added to the list, expressed as an array that contains the error code and reason. **Note:** The `errors` property is not included if the contact list is empty. If the contact list contains contacts, but no error occurred, the `errors` property is an empty array. */
			errors?: Record<string, EmarsysJsonValue> | null;
		} | null;
	};
	'contactLists.delete': EmarsysContactlistsDefaultResponse;
	'contactLists.list': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		data?: Array<{
			/** Contact list identifier */
			id?: string | null;
			/** Contact list name */
			name?: string | null;
			/** The date of creation. */
			created?: string | null;
			/** Note: This is a standard response, reserved for future use. */
			type?: number | null;
		}> | null;
	};
	'contactLists.listContactIds': {
		/** List of contact ids. */
		value?: Array<EmarsysJsonValue> | null;
		/** Path that can be used to obtain the next result chunk. In case `next` is null in the response, then this was the last chunk, no further chunks can be obtained. */
		next?: string | null;
	};
	'contactLists.removeContactsFromContactList': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The number of contacts successfully removed from the list. */
			deleted_contacts?: number | null;
			/** Details any contacts not removed from the list, expressed as an array that contains the error code and reason. */
			errors?: Record<string, EmarsysJsonValue> | null;
		} | null;
	};
	'contactLists.rename': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The contact list identifier. */
			id?: number | null;
			/** The new name of the contact list. */
			name?: string | null;
		} | null;
	};
	'contactLists.replace': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The number of contacts successfully added to the list. */
			inserted_contacts?: number | null;
			/** Details any contacts not added to the list, expressed as an array that contains the error code and reason. */
			errors?: {
				'loki@example.com'?: {
					'2008'?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'contactSources.deleteContactSource': EmarsysContactsourcesDefaultResponse;
	'contactSources.listContactSources': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the contact source. */
			id?: number | null;
			/** The name of the contact source. */
			name?: string | null;
		}> | null;
	};
	'contacts.create':
		| {
				/** The requested data. */
				data?: {
					/** List of errors during creating contacts. */
					errors?: Record<string, EmarsysJsonValue> | null;
					/** List of contact identifiers (id) of successfully created contacts. */
					ids?: Array<number> | null;
				} | null;
				/** The Emarsys [response code](docs/response-codes/error-codes.md). */
				replyCode?: number | null;
				/** The summary of the [response](docs/response-codes/error-codes.md). */
				replyText?: string | null;
		  }
		| {
				data?: string | null;
				replyCode?: number | null;
				/** Invalid contact list id: `contact_list_id` */
				replyText?: string | null;
		  };
	'contacts.delete':
		| {
				/** Contains the number of deleted contacts as well as any errors, if applicable. */
				data?: {
					errors?: Record<string, EmarsysJsonValue> | null;
				} | null;
				/** The Emarsys response code. Successful requests return *0*. */
				replyCode?: number | null;
				/** Additional information on the status of the request. */
				replyText?: string | null;
		  }
		| {
				data?: string | null;
				replyCode?: number | null;
				/** Invalid contact list id: `contact_list_id` */
				replyText?: string | null;
		  };
	'contacts.getData': {
		/** The requested data. */
		data?: {
			errors?: Array<Record<string, EmarsysJsonValue>> | null;
			result?:
				| Array<{
						/** Custom field values keyed by numeric field identifier. */
						[fieldId: `${number}`]: string | null | undefined;
						/** The numeric contact identifier. For details, see [concepts](docs/before-you-start/concepts.md). */
						id?: number | null;
						/** The string contact identifier. For details, see [concepts](docs/before-you-start/concepts.md). */
						uid?: string | null;
				  }>
				| false
				| null;
		} | null;
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
	};
	'contacts.listData': {
		/** The requested data. */
		data?: {
			result?: Array<{
				/** Custom field values keyed by numeric field identifier. */
				[fieldId: `${number}`]: string | null | undefined;
				/** The numeric contact identifier. For details, [concepts](docs/before-you-start/concepts.md). */
				id?: number | null;
			}> | null;
		} | null;
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
	};
	'contacts.update':
		| {
				/** The requested data. */
				data?: {
					/** List of any errors that occurred during the update. The error message is returned with the value of the `key_id`. */
					errors?: Record<string, EmarsysJsonValue> | null;
					/** Array of the `id`s of the contacts updated successfully. */
					ids?: Array<string | number | Array<string>> | null;
				} | null;
				/** The Emarsys [response code](docs/response-codes/error-codes.md). */
				replyCode?: number | null;
				/** The summary of the [response](docs/response-codes/error-codes.md). */
				replyText?: string | null;
		  }
		| {
				data?: string | null;
				replyCode?: number | null;
				/** Invalid contact list id: `contact_list_id` */
				replyText?: string | null;
		  };
	'contacts.verifyIds':
		| {
				/** The requested data. */
				data?: {
					/** A list of errors for contacts as key-value pairs of the specified key field values and their respective internal contact identifiers. */
					errors?: Record<string, EmarsysJsonValue> | null;
					/** A list of contacts as key-value pairs of the specified key field values and their respective internal contact identifiers. */
					ids?: Record<string, EmarsysJsonValue> | null;
				} | null;
				/** The Emarsys [response code](docs/response-codes/error-codes.md). */
				replyCode?: number | null;
				/** The summary of the [response](docs/response-codes/error-codes.md). */
				replyText?: string | null;
		  }
		| {
				data?: string | null;
				replyCode?: number | null;
				/** Invalid contact list id: `contact_list_id` */
				replyText?: string | null;
		  };
	'emailCampaigns.blocklistEntries': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The list of emails put on the blocklist. */
			emails?: Array<string> | null;
			/** The list of domains put on the blocklist. */
			domains?: Array<string> | null;
		} | null;
	};
	'emailCampaigns.copyEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the new campign. */
			campaignId?: number | null;
		} | null;
	};
	'emailCampaigns.create': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the email campaign. */
			id?: number | null;
			/** 0 = ad-hoc campaign 9 = automation center campaign 10 = triggered e-mail campaign */
			event_id?: number | null;
		} | null;
	};
	'emailCampaigns.deleteEmailCampaign': EmarsysEmailcampaignsDefaultResponse;
	'emailCampaigns.finalizeMultilanguageEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: EmarsysJsonValue | null;
	};
	'emailCampaigns.get': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The email identifier. */
			id?: string | null;
			/** The email language. For details, see [language codes](docs/appendix/language-codes.md). */
			language?: string | null;
			/** The creation date of the email. */
			created?: string | null;
			/** The deletion date of the email (if applicable). */
			deleted?: string | null;
			/** Indicates whether Emarsys reply mail management is used (`emarsys`) or not (`external`). */
			fromemail_host?: string | null;
			/** The name of the email. */
			name?: string | null;
			/** The status of the email. */
			status?: string | null;
			/** The launch status of the campaign. For details, see [Email status and error codes](https://dev.emarsys.com/docs/core-api-reference/branches/OAuth-2.0/0d03290b9ddcc-email-status-and-error-codes). */
			api_status?: string | null;
			/** Any specific error related to the endpoints or methods. */
			api_error?: string | null;
			/** The sender of the email. */
			fromemail?: string | null;
			/** The name of the email sender. */
			fromname?: string | null;
			/** The subject line of the email. */
			subject?: string | null;
			/** The category identifier of the email. See: [Get Email Campaign Categories](https://dev.emarsys.com/docs/core-api-reference/bu4dpp9za0832-get-email-campaign-categories). */
			email_category?: string | null;
			/** The identifier of the associated segment included from the recipient source. Available filters can be retrieved at the [List segments](https://dev.emarsys.com/docs/core-api-reference/74xbd653gcpzz-list-segments) endpoint. */
			filter?: string | null;
			/** The identifier of the associated contact list included in the recipient source. Available contact lists can be retrieved at the [List Contact Lists](https://dev.emarsys.com/docs/core-api-reference/paz2wputeebqx-list-contact-lists) endpoint. */
			contactlist?: string | null;
			/** The identifier of the email template. */
			template?: string | null;
			/** The identifier of the contact list to receive a copy of the email. **Note:** Only works if the *BCC List* feature is enabled. */
			cc_list?: number | null;
			/** The origin of the recipient. */
			source?: string | null;
			/** The HTML source of the email. */
			html_source?: string | null;
			/** The plain text source of the email. */
			text_source?: string | null;
			/** The email content type. */
			content_type?: string | null;
			/** The identifier of the root campaign. Only available for versioned campaigns. */
			root_campaign_id?: string | null;
			/** The name of the root campaign. Only available for versioned campaigns. */
			version_name?: string | null;
			/** The identifier of the associated segment excluded from the recipient source. Available filters can be retrieved at the [List segments](https://dev.emarsys.com/docs/core-api-reference/74xbd653gcpzz-list-segments) endpoint. */
			exclude_filter?: number | null;
			/** The identifier of the associated contact list excluded in the recipient source. Available contact lists can be retrieved at the [List Contact Lists](https://dev.emarsys.com/docs/core-api-reference/paz2wputeebqx-list-contact-lists) endpoint. */
			exclude_contactlist?: number | null;
			/** Additional URL parameters that are added to the tracked links URL when redirected. **Note:** */
			additional_linktracking_parameters?: string | null;
			/** Indicates whether the email contains an unsubscribe link. */
			unsubscribe?: number | string | null;
			/** Indicates whether the email contains a link to the online version. */
			browse?: number | string | null;
			/** The external event identifier of the email. **Note:** Only available if the campaign has an external event recipient source. */
			external_event_id?: number | null;
			/** Indicates whether the email only cantains a plain text version. */
			text_only?: number | string | null;
			/** The list of features enabled in the campaign. Returns an empty array if no features are enabled. */
			features?: Array<string> | null;
			/** The type of the email campaign. | Identifier | Type | | --- | --- | | 1 | Promotion email | | 2 | Newsletter | | 3 | Event-driven email | | 4 | Test | | 5 | Fulltest | */
			campaign_types?: number | null;
			/** Indicates whether external event trigger requests require an attachment */
			force_attachment?: boolean | null;
			/** Indicates whether the campaign supports Interactions. */
			rti_trigger?: boolean | null;
			/** The list of tags associated with the email. */
			tags?: Array<{
				/** The tag identifier. */
				id?: number | null;
				/** The tag category. */
				category?: string | null;
				/** The tag name. */
				name?: string | null;
			}> | null;
		} | null;
	};
	'emailCampaigns.getEmailCampaignCategories': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the campaign category. */
			id?: string | null;
			/** The name of the campaign category. */
			category?: string | null;
		}> | null;
	};
	'emailCampaigns.getEmailCampaignLanguages': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The 2-letter language identifier. */
			id?: string | null;
			/** The name of the language. */
			language?: string | null;
		}> | null;
	};
	'emailCampaigns.getEmailResponseMetricsAndDeliverabilityResults': EmarsysEmailcampaignlifecycleDefaultResponse;
	'emailCampaigns.getUrlLaunchedEmailCampaignContent': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The URL of the online version. */
			url?: string | null;
		} | null;
	};
	'emailCampaigns.launchEmailCampaign': EmarsysEmailcampaignlifecycleDefaultResponse;
	'emailCampaigns.launchEmailCampaignVirtualContacts': {
		replyCode?: number | null;
		replyText?: string | null;
		data?: string | null;
	};
	'emailCampaigns.list': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The email identifier. */
			id?: string | null;
			/** The email language. For details, see [language codes](docs/appendix/language-codes.md). */
			language?: string | null;
			/** Creation date of the email. */
			created?: string | null;
			/** Deletion date of the email (if applicable). */
			deleted?: string | null;
			/** The name of the email. */
			name?: string | null;
			/** Indicates whether Emarsys reply mail management is used (`emarsys`) or not (`external`). */
			fromemail_host?: string | null;
			/** The status of the email. */
			status?: string | null;
			/** The launch status of the campaign. For details, see [Email status and error codes](docs/personalization/email-status-and-error-codes.md). */
			api_status?: string | null;
			/** Any specific error related to the endpoints or methods. */
			api_error?: string | null;
			/** The sender of the email. */
			fromemail?: string | null;
			/** The name of the email sender. */
			fromname?: string | null;
			/** The subject line of the email. */
			subject?: string | null;
			/** The category identifier of the email. See also [Email status and error codes](docs/personalization/email-status-and-error-codes.md). */
			email_category?: string | null;
			/** The identifier of the associated segment included from the recipient source. Available filters can be retrieved at the [List segments](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NDk) endpoint. */
			filter?: string | null;
			/** Indicates whether the email contains a link to the online version. */
			browse?: string | null;
			/** The identifier of the associated contact list included in the recipient source. Available contact lists can be retrieved at the [List Contact Lists](/reference/openapi.json/paths/~1v3~1contactlist/get) endpoint. */
			contactlist?: string | null;
			/** The identifier of the email template. */
			template?: string | null;
			/** The identifier of the contact list to receive a copy of the email. **Note:** Only works if the *BCC List* feature is enabled. */
			cc_list?: number | null;
			/** The origin of the recipient. */
			source?: string | null;
			/** The email content type. */
			content_type?: string | null;
			/** The name of the root campaign. Only available for versioned campaigns. */
			version_name?: string | null;
			/** The identifier of the root campaign. Only available for versioned campaigns. */
			root_campaign_id?: string | null;
			/** The list of features enabled in the campaign. Returns an empty array if no features are enabled. */
			features?: Array<string> | null;
			/** The list of tags associated with the email. */
			tags?: Array<{
				/** The tag identifier. */
				id?: number | null;
				/** The tag category. */
				category?: string | null;
				/** The tag name. */
				name?: string | null;
			}> | null;
		}> | null;
	};
	'emailCampaigns.listEmailCampaignLaunches': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The launch identifier. */
			id?: string | null;
			/** The status of the launch. */
			done?: string | null;
			/** The date of the launch. */
			launch_date?: string | null;
		}> | null;
	};
	'emailCampaigns.listPersonalizationAlternateTexts': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The field number of the personalized elements. */
			element?: number | null;
			/** Indicates whether personalization is omitted. */
			omitUser?: string | null;
			/** Alternative values specified for the personalization fields. */
			defaultValue?: string | null;
		}> | null;
	};
	'emailCampaigns.listProgramsUsingEmailCampaign': {
		replyCode?: number | null;
		replyText?: string | null;
		data?: Array<{
			/** The AC program id. */
			id?: number | null;
			/** The name of the AC program. */
			name?: string | null;
		}> | null;
	};
	'emailCampaigns.previewEmailCampaignContents': EmarsysEmailcampaignlifecycleDefaultResponse;
	'emailCampaigns.queryDeliveryStatus': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			resultSet?: Array<{
				/** The identifier of the email campaign. */
				id?: number | null;
				/** The user identifier. */
				user_id?: number | null;
				/** The bounce type. For details, see [Bounce Management](https://help.emarsys.com/hc/en-us/articles/115004556729-Bounce-Management#bounce-types). */
				bounce_reason?: string | null;
				/** The status of the campaign. For details, see [Email status and error codes](docs/personalization/email-status-and-error-codes.md). */
				status?: string | null;
				/** The type of the email. */
				mail_type?: string | null;
			}> | null;
			/** The last returned identifier. */
			lastId?: number | null;
		} | null;
	};
	'emailCampaigns.queryEmailResponseMetricsAndDeliverability': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The query identifier. Use it on the [Get Email Response Metrics and Deliverability Results](https://dev.emarsys.com/docs/core-api-reference/o9dstgv1st0v6-get-email-response-metrics-and-deliverability-results) endpoint to acquire the results. */
			id?: number | null;
		} | null;
	};
	'emailCampaigns.sendTestEmail': EmarsysEmailcampaignlifecycleDefaultResponse;
	'emailCampaigns.stopEmailCampaign': EmarsysEmailcampaignlifecycleDefaultResponse;
	'emailCampaigns.unsubscribeContactFromEmailCampaign': EmarsysEmailcampaignlifecycleDefaultResponse;
	'emailCampaigns.updateEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the email campaign. */
			id?: number | null;
			/** The identifier of the root campaign. Only available for versioned campaigns. */
			root_email?: string | null;
			/** The email language. For details, see [language codes](docs/appendix/language-codes.md). */
			language?: string | null;
			/** The name of the email campaign. */
			name?: string | null;
			/** The creation date of the email. */
			created?: string | null;
			/** The deletion date of the email (if applicable). */
			deleted?: string | null;
			/** The sender of the email. */
			fromemail?: string | null;
			/** The name of the email sender. */
			fromname?: string | null;
			/** The subject line of the email. */
			subject?: string | null;
			/** The category identifier of the email. See also [Email status and error codes](docs/personalization/email-status-and-error-codes.md). */
			email_category?: string | null;
			/** The identifier of the associated segment included from the recipient source. Available filters can be retrieved at the [List segments](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NDk) endpoint. */
			filter?: string | null;
			/** The identifier of the associated contact list included in the recipient source. Available contact lists can be retrieved at the [List Contact Lists](/reference/openapi.json/paths/~1v3~1contactlist/get) endpoint. */
			contactlist?: string | null;
			/** Additional URL parameters that are added to the tracked links URL when redirected. **Note:** */
			additional_linktracking_parameters?: string | null;
			/** The identifier of the contact list to receive a copy of the email. **Note:** Only works if the *BCC List* feature is enabled. */
			cc_list?: number | null;
			/** The HTML body of the email. **Note:** Not available for template-based campaigns. */
			html_source?: string | null;
			/** The plain text source of the email. **Note:** Not available for template-based campaigns. */
			text_source?: string | null;
			/** If true, the email contains an unsubscribe link. */
			unsubscribe?: number | string | null;
			/** If true, the email contains a link to an online version. */
			browse?: number | string | null;
			/** The status of the email. */
			status?: string | null;
			/** The launch status of the campaign. For details, see [Email status and error codes](docs/personalization/email-status-and-error-codes.md). */
			api_status?: string | null;
			/** Any specific error related to the endpoints or methods. */
			api_error?: number | null;
			/** Indicates whether the email only cantains a plain text version. */
			text_only?: number | string | null;
			/** The origin of the recipient. */
			source?: string | null;
		} | null;
	};
	'emailCampaigns.updateEmailCampaignRecipientSource': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** Returns `true` on successful update. */
		data?: boolean | null;
	};
	'emailCampaigns.versionEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The identifier of the new campaign. */
		data?: number | null;
	};
	'emailTemplates.getEmailTemplate': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The template identifier. */
			id?: number | null;
			/** The template name. */
			name?: string | null;
			groups?: Array<{
				/** The identifier of the group containing sections. */
				id?: number | null;
				/** The name of the group containing sections. */
				name?: string | null;
			}> | null;
		} | null;
	};
	'emailTemplates.listEmailTemplates': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The template identifier. */
			id?: number | null;
			/** The template name. */
			name?: string | null;
		}> | null;
	};
	'events.create': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the external event. */
			id?: number | null;
			/** The name of the external event. */
			name?: string | null;
		} | null;
	};
	'events.delete': EmarsysEventsDefaultResponse;
	'events.get': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the external event. */
			id?: number | null;
			/** The name of the external event. */
			name?: string | null;
		}> | null;
	};
	'events.list': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the external event. */
			id?: number | null;
			/** The name of the external event. */
			name?: string | null;
			/** The creation date of the external event. */
			created?: string | null;
		}> | null;
	};
	'events.listUsesOfExternalEvent': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The Automation Center program identifier. */
			program_ids?: Array<number> | null;
			/** The email identifier. */
			email_ids?: Array<number> | null;
			/** The Interactions program identifier. */
			interactions_program_ids?: Array<string> | null;
		} | null;
	};
	'events.trigger':
		| EmarsysEventsDefaultResponse
		| {
				/** The Emarsys [response code](docs/response-codes/http-200-responses.md). */
				replyCode?: number | null;
				/** The summary of the [response](docs/response-codes/http-200-responses.md). */
				replyText?: string | null;
				/** The requested data. */
				data?: {
					/** The array of identifiers of successfully triggered contacts. */
					ids?: Array<string> | null;
					/** Indicates that an error occurred during triggering the listed contacts identified by the value of the specified `key_id`. */
					errors?: Record<string, EmarsysJsonValue> | null;
				} | null;
		  }
		| {
				/** The Emarsys [response code](docs/response-codes/http-200-responses.md). */
				replyCode?: number | null;
				/** The summary of the [response](docs/response-codes/http-200-responses.md). */
				replyText?: string | null;
				/** The requested data. */
				data?: {
					/** Indicates whether the event has triggered any emails, AC, or Interactions programs. Only executable programs are listed. This object becomes `false` if the customer is triggering an External event that is not triggering **any** executable Automation programs or email campaigns. */
					connectedTo?: {
						/** *true*: the event triggered an email. */
						email?: boolean | null;
						/** *true*: the event triggered an AC program. */
						acProgram?: boolean | null;
						/** *true*: the event triggered an Interaction program. This field is only returned if the *Real Time Interaction* feature is enabled for the customer. */
						interactionsProgram?: boolean | null;
					} | null;
				} | null;
		  }
		| {
				/** The Emarsys [response code](docs/response-codes/http-200-responses.md). */
				replyCode?: number | null;
				/** The summary of the [response](docs/response-codes/http-200-responses.md). */
				replyText?: string | null;
				/** The requested data. */
				data?: {
					/** The array of identifiers of successfully triggered contacts. */
					ids?: Array<string> | null;
					/** Indicates that an error occurred during triggering the listed contacts identified by the value of the specified `key_id`. */
					errors?: Record<string, EmarsysJsonValue> | null;
					/** Indicates whether the event has triggered any emails, AC, or Interactions programs. Only executable programs are listed. This object becomes `false` if the customer is triggering an External event that is not triggering **any** executable Automation programs or email campaigns. */
					connectedTo?: {
						/** *true*: the event triggered an email. */
						email?: boolean | null;
						/** *true*: the event triggered an AC program. */
						acProgram?: boolean | null;
						/** *true*: the event triggered an Interaction program. This field is only returned if the *Interaction* feature is enabled for the customer. */
						interactionsProgram?: boolean | null;
					} | null;
				} | null;
		  };
	'events.triggerWishlistUpdate':
		| {
				replyCode?: number | null;
				replyText?: string | null;
				data?: Record<string, EmarsysJsonValue> | null;
		  }
		| {
				replyCode?: number | null;
				replyText?: string | null;
				data?: {
					/** `errors` is an `object` indicating failed processing of the events belonging to the listed contacts identified by the value of the specified `key_id`. */
					errors?: {
						'jane.doe@example.com'?: {
							'1008'?: string | null;
							''?: string | null;
						} | null;
					} | null;
				} | null;
		  };
	'events.update': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the external event. */
			id?: number | null;
			/** The name of the external event. */
			name?: string | null;
		} | null;
	};
	'fields.createField': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the new field. */
			id?: number | null;
		} | null;
	};
	'fields.deleteField': EmarsysFieldsDefaultResponse;
	'fields.listAvailableChoicesOfASingleField': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		data?: Array<{
			id?: string | null;
			choice?: string | null;
			/** The position of an element in a multi-choice field. **Note:** The `bit_position` value of a choice is not the same as the choice `id`. */
			bit_position?: number | null;
		}> | null;
	};
	'fields.listAvailableChoicesOfMultipleField': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		data?: {
			'{fieldId}'?: Array<{
				id?: string | null;
				choice?: string | null;
				/** The position of an element in a multi-choice field. **Note:** The `bit_position` value of a choice is not the same as the choice `id`. */
				bit_position?: number | null;
			}> | null;
		} | null;
	};
	'fields.listAvailableFields': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The field identifier. */
			id?: string | null;
			/** The field name. */
			name?: string | null;
			/** The field type. */
			application_type?: string | null;
			/** identifier of the string */
			string_id?: string | null;
		}> | null;
	};
	'forms.listCustomerForms': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The form identifier. */
			id?: number | null;
			/** The form type. **Supported Values:** | Type | Description | | --- | --- | | 1 | General Registration Form | | 2 | Newsletter Registration Form | | 3 | Contact Us Form | | 4 | Change Profile Form | */
			type?: number | null;
		}> | null;
	};
	'forms.triggerContactRegistration': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<Record<string, EmarsysJsonValue>> | null;
	};
	'media.createMediaDatabaseFolder': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the created folder. */
			id?: number | null;
		} | null;
	};
	'media.deleteMediaDatabaseFile': EmarsysMediadatabaseDefaultResponse;
	'media.getMediaDatabaseFile': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the file. */
			id?: number | null;
			/** The identifier of the folder that contains the file. */
			folder?: number | null;
			/** The name of the file. */
			filename?: string | null;
			/** The file size in bytes. */
			size?: number | null;
			/** The original name of the file before upload. */
			original_name?: string | null;
			/** The accessible URL of the file. */
			url?: string | null;
		} | null;
	};
	'media.listMediaDatabaseFiles': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the file. */
			id?: number | null;
			/** The identifier of the folder that contains the file. */
			folder?: number | null;
			/** The name of the file. */
			filename?: string | null;
			/** The file size in bytes. */
			size?: number | null;
			/** The original name of the file before upload. */
			original_name?: string | null;
			/** The accessible URL of the file. */
			url?: string | null;
		}> | null;
	};
	'media.listMediaDatabaseFolders': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The folder identifier. */
			id?: number | null;
			/** The identifier of the parent folder. */
			parent?: number | null;
			/** The name of the folder. */
			name?: string | null;
		}> | null;
	};
	'media.uploadFileIntoMediaDatabase': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The file identifier. */
			id?: string | null;
			/** The identifier of the folder that contains the uploaded file. */
			folder?: string | null;
			/** The new name of the file after upload. */
			filename?: string | null;
			/** The file size in bytes. */
			size?: string | null;
			/** The original name of the file provided in the request. */
			original_name?: string | null;
		}> | null;
	};
	'programs.deleteProgram': {
		replyCode?: number | null;
		replyText?: string | null;
		data?: EmarsysJsonValue[] | null;
	};
	'programs.listPrograms': {
		replyCode?: number | null;
		replyText?: string | null;
		data?: Array<{
			id?: number | null;
			name?: string | null;
			status?: string | null;
			parent_id?: number | null;
		}> | null;
	};
	'reporting.requestEmailReportingV2CampaignsResponseSummaryFilter': EmarsysResponseSummaryBulkResponseSummaryResponse;
	'sections.createSectionInTemplateBasedEmailCampaign': EmarsysSectionsDefaultResponse;
	'sections.deleteSectionFromTemplateBasedEmailCampaign': EmarsysSectionsDefaultResponse;
	'sections.getSectionOfTemplateBasedEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The section identifier. */
			id?: number | null;
			/** Indicates the order of the sections. **Note:** If a section is deleted, the numbering of the remaining sections do not change. */
			order?: number | null;
			/** The identifier of the group that contains the section. */
			group_id?: number | null;
			/** Determines whether the section is displayed on mobile. */
			hide_on_mobile?: boolean | null;
			/** The HTML content of the header. */
			header_source?: string | null;
			/** The alignment of the text in the header. */
			header_align?: string | null;
			/** The HTML content of the body text. */
			body_source?: string | null;
			/** The URL of the image. */
			image_url?: string | null;
			/** The image caption. */
			image_title?: string | null;
			/** The destination URL of the image when clicked. */
			image_link?: string | null;
			/** The alignment of the image within the section. */
			image_align?: string | null;
			/** The width of the image in pixels. */
			image_width?: number | null;
			/** The height of the image in pixels. */
			image_height?: number | null;
			/** Determines whether the image is displayed on mobile. */
			image_hide_on_mobile?: boolean | null;
			/** Either the URL of the image or a generated name if it is in the media database. */
			image_mobile?: string | null;
			/** The original name of the image. */
			image_mobile_name?: string | null;
			/** The link URL. */
			link_url?: string | null;
			/** The link title. */
			link_title?: string | null;
			/** Determines whether clicking on the image jumps to the URL defined in the `link_url` parameter. */
			is_image_linked?: boolean | null;
			/** Determines whether clicking on the header jumps to the URL defined in the `link_url` parameter. */
			is_header_linked?: boolean | null;
			/** The description displayed in the individual link tracking analysis under Reporting in the Emarsys application. */
			link_description?: string | null;
			/** The identifier of the form. */
			form_id?: number | null;
			/** The title of the form. */
			form_title?: string | null;
			/** Determines the recipient group. */
			target_audience?: string | null;
			/** Determines whether clickable social network icons are displayed in the section. */
			use_social_network?: number | string | null;
			/** Determines whether network sharing is enabled. */
			enable_network_sharing?: boolean | null;
			/** The advanced HTML source of the section. **Important:** Overrides all other parameters if the section has been edited in advanced mode. If not, it must be `null`. */
			advanced_html_source?: string | null;
			/** The advanced plain text source of the section. **Important:** Overrides all other parameters if the section has been edited in advanced mode. If not, it must be `null`. */
			advanced_text_source?: string | null;
			/** The identifier of the target segment. */
			target_audience_segment_id?: number | null;
		} | null;
	};
	'sections.listSectionsInTemplateBasedEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The section identifier. */
			id?: number | null;
			/** The identifier of the group that contains the section. */
			group_id?: number | null;
		}> | null;
	};
	'sections.updateSectionOfTemplateBasedEmailCampaign': EmarsysSectionsDefaultResponse;
	'segments.countContactsInSegment': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The current number of contacts in the segment. */
		data?: number | null;
	};
	'segments.createSegment': EmarsysSegmentsDefaultResponse;
	'segments.deleteSegment': EmarsysSegmentsDefaultResponse;
	'segments.getSegmentContactCriteria': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** Defines the function of each node. - The grouping operator that defines the relationship between filter nodes. - The value `critera` indicates that the node is a contact criteria. */
			type?: string | null;
			children?: Array<{
				/** The grouping operator that defines the relationship between filter nodes. The value `critera` indicates that the node is a contact criteria. */
				type?: string | null;
				/** The field name used as criterion. */
				field?: string | null;
				/** The logical operator for comparing the specified field and its value. */
				operator?: string | null;
				/** The value of the specified field. */
				value?: string | null;
			}> | null;
		} | null;
	};
	'segments.listSegments': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The segment identifier. */
			id?: number | null;
			/** The name of the segment. */
			name?: string | null;
			/** The segment type. **Typical values:** `standard`, `combined`, `relational`, `ai` */
			type?: string | null;
			/** Additional information about the segment. | Value | Description | | --- | --- | | `ai` | The segment is an AI segment, or it contains an AI segment (if combined) | */
			tags?: Array<string> | null;
			/** The criteria types used in the segment. **Notes:** - Applies to standard segments only. - Not returned when a single segment is requested. */
			criteriaTypes?: string[] | null;
			/** The identifier of contact list the segment is based on. The value *0* means that it is based on all contacts. **Notes:** - Applies to standard segments only. - Not returned when a single segment is requested. */
			baseContactListId?: number | null;
			/** The identifier of the predefined segment. **Note:** Not returned when a single segment is requested. */
			predefinedSegmentId?: number | null;
		}> | null;
	};
	'segments.lookUpContactInSegment': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** Returns `true` if the contact is included in the specified segment. Otherwise returns `false`. */
		data?: boolean | null;
	};
	'segments.pollStatusContactSegmentBatch': {
		/** The Emarsys response code. Successful requests return *0*. */
		replyCode?: number | null;
		/** Additional information on the status of the request. */
		replyText?: string | null;
		/** Contains the requested data, if applicable. */
		data?: {
			/** The status of the segment run process. */
			status?: string | null;
			result?: {
				/** The identifier of the contact list. To see which contacts are included, use the [List Contacts in a Contact List](/reference/openapi.json/paths/~1v3~1contactlist~1{listId}/get) endpoint. */
				contact_list_id?: number | null;
				/** The number of contacts in the segment. */
				user_count?: number | null;
				/** The number of contacts with opt-in enabled. */
				opt_in_count?: number | null;
				/** The duration of the segment running process in milliseconds. */
				duration?: number | null;
			} | null;
			/** The identifier of the segment run. Get this identifier on the [Run a segment for a single contact](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NTg) endpoint to start the segment caclulation process. */
			run_id?: string | null;
		} | null;
	};
	'segments.pollStatusContactSegmentSingle': {
		/** The Emarsys response code. Successful requests return *0*. */
		replyCode?: number | null;
		/** Additional information on the status of the request. */
		replyText?: string | null;
		/** Contains the requested data, if applicable. */
		data?: {
			/** The status of the segment run process. */
			status?: string | null;
			result?: {
				/** Returns whether the specified contact is included in the segment. */
				is_in_segment?: boolean | null;
			} | null;
			/** The identifier of the segment run. Get this identifier on the [Run a segment for a single contact](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NTg) endpoint to start the segment caclulation process. */
			run_id?: string | null;
		} | null;
	};
	'segments.runContactSegmentBatch': {
		/** The Emarsys response code. Successful requests return *0*. */
		replyCode?: number | null;
		/** Additional information on the status of the request. */
		replyText?: string | null;
		/** Contains the requested data, if applicable. */
		data?: {
			/** The identifier of the segment run. Provide this identifier on the [Poll the status of a segment run for a single contact](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NTk) endpoint to check the status. */
			run_id?: string | null;
			/** The status of the segment run process. */
			status?: string | null;
		} | null;
	};
	'segments.runContactSegmentSingle': {
		/** The Emarsys response code. Successful requests return *0*. */
		replyCode?: number | null;
		/** Additional information on the status of the request. */
		replyText?: string | null;
		/** Contains the requested data, if applicable. */
		data?: {
			/** The identifier of the segment run. Provide this identifier on the [Poll the status of a segment run for a single contact](https://dev.emarsys.com/docs/emarsys-api/b3A6MjQ4OTk4NTk) endpoint to check the status. */
			run_id?: string | null;
			/** The status of the segment run process. */
			status?: string | null;
		} | null;
	};
	'segments.updateContactCriteriaInSegment': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The grouping operator that defines the relationship between filter nodes. */
			type?: string | null;
			children?: Array<{
				/** Defines the function of each node. - The grouping operator that defines the relationship between filter nodes. - The value `critera` indicates that the node is a contact criteria. */
				type?: string | null;
				/** The field name used as criterion. */
				field?: string | null;
				/** The logical operator for comparing the specified field and its value. */
				operator?: string | null;
				/** The value of the specified field. */
				value?: string | null;
			}> | null;
		} | null;
	};
	'trackedLinks.createTrackedLinkInEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The link identifier. */
			id?: number | null;
			/** The identifier of the section that contains the tracked link. */
			section_id?: number | null;
			/** The tracked link included in the email campaign. */
			url?: string | null;
		} | null;
	};
	'trackedLinks.listLinkCategories': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** Contains a list of key-value pairs of link categories. - Key: Category indentifier - Value: Category name */
		data?: Record<string, EmarsysJsonValue> | null;
	};
	'trackedLinks.listTrackedLinksInEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: Array<{
			/** The identifier of the tracked link. */
			id?: number | null;
			/** The identifier of the email campaign section of the URL. */
			section_id?: number | null;
			/** The URL of the tracked link. */
			url?: string | null;
		}> | null;
	};
	'trackedLinks.updateTrackedLinkInEmailCampaign': {
		/** The Emarsys [response code](docs/response-codes/error-codes.md). */
		replyCode?: number | null;
		/** The summary of the [response](docs/response-codes/error-codes.md). */
		replyText?: string | null;
		/** The requested data. */
		data?: {
			/** The identifier of the tracked link. */
			id?: number | null;
			/** The section identifier. */
			section_id?: number | null;
			/** The URL of the tracked link. */
			url?: string | null;
		} | null;
	};
};
