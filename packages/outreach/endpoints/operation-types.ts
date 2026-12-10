// Generated from Outreach's OpenAPI spec (https://api.outreach.io/api/v2/schema/openapi.json,
// fetched 2026-12-09); outreach-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type OutreachJsonValue =
	| null
	| boolean
	| number
	| string
	| OutreachJsonValue[]
	| { [key: string]: OutreachJsonValue | undefined };

export const OUTREACH_OPERATION_IDS = [
	'accountNotes.create',
	'accountNotes.delete',
	'accountNotes.get',
	'accountNotes.list',
	'accountNotes.update',
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.update',
	'auditLogs.list',
	'batchItems.get',
	'batchItems.list',
	'batches.addAccountAssignments',
	'batches.addAccountTags',
	'batches.addProspectAssignments',
	'batches.addProspectTags',
	'batches.addProspectsToSequence',
	'batches.assignAccountOwner',
	'batches.assignProspectAccount',
	'batches.assignProspectOpportunity',
	'batches.assignProspectOwner',
	'batches.cancel',
	'batches.confirm',
	'batches.deleteAccounts',
	'batches.deleteCustomObjects',
	'batches.deleteProspects',
	'batches.finishProspectSequences',
	'batches.get',
	'batches.list',
	'batches.modifyAccounts',
	'batches.modifyCustomObjects',
	'batches.modifyProspects',
	'batches.pauseProspectSequences',
	'batches.removeAccountAssignments',
	'batches.removeAccountTags',
	'batches.removeAllAccountAssignments',
	'batches.removeAllProspectAssignments',
	'batches.removeProspectAssignments',
	'batches.removeProspectTags',
	'callDispositions.create',
	'callDispositions.delete',
	'callDispositions.get',
	'callDispositions.list',
	'callDispositions.update',
	'callPurposes.create',
	'callPurposes.delete',
	'callPurposes.get',
	'callPurposes.list',
	'callPurposes.update',
	'calls.create',
	'calls.delete',
	'calls.get',
	'calls.getRecordingLinks',
	'calls.list',
	'complianceRequests.create',
	'complianceRequests.get',
	'complianceRequests.list',
	'contentCategories.create',
	'contentCategories.delete',
	'contentCategories.get',
	'contentCategories.list',
	'contentCategories.update',
	'contentCategoryMemberships.create',
	'contentCategoryMemberships.delete',
	'contentCategoryMemberships.get',
	'contentCategoryMemberships.list',
	'contentCategoryOwnerships.create',
	'contentCategoryOwnerships.delete',
	'contentCategoryOwnerships.list',
	'customObjects.create',
	'customObjects.delete',
	'customObjects.get',
	'customObjects.list',
	'customObjects.update',
	'duties.list',
	'emailAddresses.create',
	'emailAddresses.delete',
	'emailAddresses.get',
	'emailAddresses.list',
	'emailAddresses.update',
	'events.get',
	'events.list',
	'favorites.create',
	'favorites.delete',
	'favorites.get',
	'favorites.list',
	'imports.bulkUpsert',
	'imports.generateUploadLink',
	'imports.get',
	'imports.importAccounts',
	'imports.importProspects',
	'imports.upsertCustomObjects',
	'imports.validateUpload',
	'kaiaRecordings.get',
	'kaiaRecordings.getLinks',
	'kaiaRecordings.list',
	'kaiaVoiceImports.create',
	'mailAliases.get',
	'mailAliases.list',
	'mailboxes.create',
	'mailboxes.delete',
	'mailboxes.get',
	'mailboxes.linkEwsMasterAccount',
	'mailboxes.list',
	'mailboxes.testSend',
	'mailboxes.testSync',
	'mailboxes.unlinkEwsMasterAccount',
	'mailboxes.update',
	'mailings.create',
	'mailings.get',
	'mailings.list',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.get',
	'opportunities.list',
	'opportunities.update',
	'opportunityProspectRoles.create',
	'opportunityProspectRoles.delete',
	'opportunityProspectRoles.get',
	'opportunityProspectRoles.list',
	'opportunityProspectRoles.update',
	'opportunityStages.create',
	'opportunityStages.delete',
	'opportunityStages.get',
	'opportunityStages.list',
	'opportunityStages.update',
	'orgSettings.get',
	'orgSettings.update',
	'personas.create',
	'personas.delete',
	'personas.get',
	'personas.list',
	'personas.update',
	'phoneNumbers.create',
	'phoneNumbers.delete',
	'phoneNumbers.get',
	'phoneNumbers.list',
	'phoneNumbers.update',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'profiles.create',
	'profiles.delete',
	'profiles.get',
	'profiles.list',
	'profiles.update',
	'prospectNotes.create',
	'prospectNotes.delete',
	'prospectNotes.get',
	'prospectNotes.list',
	'prospectNotes.update',
	'prospects.create',
	'prospects.delete',
	'prospects.get',
	'prospects.list',
	'prospects.update',
	'purchases.create',
	'purchases.delete',
	'purchases.get',
	'purchases.list',
	'purchases.update',
	'recipients.create',
	'recipients.delete',
	'recipients.get',
	'recipients.list',
	'recipients.update',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'rulesets.create',
	'rulesets.delete',
	'rulesets.get',
	'rulesets.list',
	'rulesets.update',
	'schema.customFields',
	'schema.get',
	'sequenceStates.create',
	'sequenceStates.delete',
	'sequenceStates.finish',
	'sequenceStates.get',
	'sequenceStates.list',
	'sequenceStates.pause',
	'sequenceStates.resume',
	'sequenceSteps.create',
	'sequenceSteps.get',
	'sequenceSteps.list',
	'sequenceSteps.update',
	'sequenceTemplates.activate',
	'sequenceTemplates.create',
	'sequenceTemplates.deactivate',
	'sequenceTemplates.delete',
	'sequenceTemplates.get',
	'sequenceTemplates.list',
	'sequenceTemplates.update',
	'sequences.activate',
	'sequences.create',
	'sequences.deactivate',
	'sequences.delete',
	'sequences.get',
	'sequences.list',
	'sequences.lock',
	'sequences.unlock',
	'sequences.update',
	'snippets.create',
	'snippets.delete',
	'snippets.get',
	'snippets.list',
	'snippets.update',
	'stages.create',
	'stages.delete',
	'stages.get',
	'stages.list',
	'stages.update',
	'taskDispositions.create',
	'taskDispositions.delete',
	'taskDispositions.get',
	'taskDispositions.list',
	'taskDispositions.update',
	'taskPriorities.get',
	'taskPriorities.list',
	'taskPurposes.create',
	'taskPurposes.delete',
	'taskPurposes.get',
	'taskPurposes.list',
	'taskPurposes.update',
	'tasks.advance',
	'tasks.create',
	'tasks.delete',
	'tasks.deliver',
	'tasks.get',
	'tasks.list',
	'tasks.logMeetInPerson',
	'tasks.markComplete',
	'tasks.reassignOwner',
	'tasks.reschedule',
	'tasks.snooze',
	'tasks.update',
	'tasks.updateNote',
	'tasks.updateOpportunityAssociation',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.update',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
	'users.create',
	'users.get',
	'users.list',
	'users.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type OutreachOperationId = (typeof OUTREACH_OPERATION_IDS)[number];

/** The accounts to act on, written like the account list filter (`{"id": [1, 2, 3]}`, `{"owner": {"id": 123}}`); its keys are the list's filterable attributes and relationships. A filter or `attributes.ids` is required unless `allRecords` is true. */
export type OutreachAccountBatchFilterInput = {
	id?: OutreachBatchFilterValueInput;
	buyerIntentScore?: OutreachBatchFilterValueInput;
	createdAt?: OutreachBatchFilterValueInput;
	customId?: OutreachBatchFilterValueInput;
	domain?: OutreachBatchFilterValueInput;
	name?: OutreachBatchFilterValueInput;
	named?: OutreachBatchFilterValueInput;
	sharingTeamId?: OutreachBatchFilterValueInput;
	touchedAt?: OutreachBatchFilterValueInput;
	updatedAt?: OutreachBatchFilterValueInput;
	owner?: OutreachBatchFilterValueInput;
};

export type OutreachBatchFilterValueInput =
	| string
	| number
	| boolean
	| Array<string | number>
	| Record<string, string | number | boolean | Array<string | number>>;

/** The prospects to act on, written like the prospect list filter (`{"id": [1, 2, 3]}`, `{"owner": {"id": 123}}`); its keys are the list's filterable attributes and relationships. A filter or `attributes.ids` is required unless `allRecords` is true. */
export type OutreachProspectBatchFilterInput = {
	id?: OutreachBatchFilterValueInput;
	createdAt?: OutreachBatchFilterValueInput;
	emails?: OutreachBatchFilterValueInput;
	engagedAt?: OutreachBatchFilterValueInput;
	engagedScore?: OutreachBatchFilterValueInput;
	externalSource?: OutreachBatchFilterValueInput;
	firstName?: OutreachBatchFilterValueInput;
	githubUsername?: OutreachBatchFilterValueInput;
	lastName?: OutreachBatchFilterValueInput;
	linkedInId?: OutreachBatchFilterValueInput;
	linkedInSlug?: OutreachBatchFilterValueInput;
	sharingTeamId?: OutreachBatchFilterValueInput;
	stackOverflowId?: OutreachBatchFilterValueInput;
	timeZone?: OutreachBatchFilterValueInput;
	title?: OutreachBatchFilterValueInput;
	touchedAt?: OutreachBatchFilterValueInput;
	twitterUsername?: OutreachBatchFilterValueInput;
	updatedAt?: OutreachBatchFilterValueInput;
	account?: OutreachBatchFilterValueInput;
	activeSequenceStates?: OutreachBatchFilterValueInput;
	opportunities?: OutreachBatchFilterValueInput;
	owner?: OutreachBatchFilterValueInput;
	persona?: OutreachBatchFilterValueInput;
	sequenceStates?: OutreachBatchFilterValueInput;
	stage?: OutreachBatchFilterValueInput;
};

export type OutreachAccountAttributesInputInput = {
	/** Define the annual revenue range */
	annualRevenueRange?: string | null;
	/** A custom score given to measure the quality of the account. */
	buyerIntentScore?: number | null;
	/** A description of the company’s type (e.g. "Public Company"). */
	companyType?: string | null;
	/** The value of the account’s first custom field. */
	custom1?: string | null;
	/** The value of the account’s second custom field. */
	custom2?: string | null;
	/** The value of the account’s third custom field. */
	custom3?: string | null;
	/** The value of the account’s fourth custom field. */
	custom4?: string | null;
	/** The value of the account’s fifth custom field. */
	custom5?: string | null;
	/** The value of the account’s sixth custom field. */
	custom6?: string | null;
	/** The value of the account’s seventh custom field. */
	custom7?: string | null;
	/** The value of the account’s eight custom field. */
	custom8?: string | null;
	/** The value of the account’s ninth custom field. */
	custom9?: string | null;
	/** The value of the account’s 10th custom field. */
	custom10?: string | null;
	/** The value of the account’s 11th custom field. */
	custom11?: string | null;
	/** The value of the account’s 12th custom field. */
	custom12?: string | null;
	/** The value of the account’s 13th custom field. */
	custom13?: string | null;
	/** The value of the account’s 14th custom field. */
	custom14?: string | null;
	/** The value of the account’s 15th custom field. */
	custom15?: string | null;
	/** The value of the account’s 16th custom field. */
	custom16?: string | null;
	/** The value of the account’s 17th custom field. */
	custom17?: string | null;
	/** The value of the account’s 18th custom field. */
	custom18?: string | null;
	/** The value of the account’s 19th custom field. */
	custom19?: string | null;
	/** The value of the account’s 20th custom field. */
	custom20?: string | null;
	/** The value of the account’s 21st custom field. */
	custom21?: string | null;
	/** The value of the account’s 22nd custom field. */
	custom22?: string | null;
	/** The value of the account’s 23rd custom field. */
	custom23?: string | null;
	/** The value of the account’s 24th custom field. */
	custom24?: string | null;
	/** The value of the account’s 25th custom field. */
	custom25?: string | null;
	/** The value of the account’s 26th custom field. */
	custom26?: string | null;
	/** The value of the account’s 27th custom field. */
	custom27?: string | null;
	/** The value of the account’s 28th custom field. */
	custom28?: string | null;
	/** The value of the account’s 29th custom field. */
	custom29?: string | null;
	/** The value of the account’s 30th custom field. */
	custom30?: string | null;
	/** The value of the account’s 31st custom field. */
	custom31?: string | null;
	/** The value of the account’s 32nd custom field. */
	custom32?: string | null;
	/** The value of the account’s 33rd custom field. */
	custom33?: string | null;
	/** The value of the account’s 34th custom field. */
	custom34?: string | null;
	/** The value of the account’s 35th custom field. */
	custom35?: string | null;
	/** The value of the account's 36th custom field. */
	custom36?: string | null;
	/** The value of the account's 37th custom field. */
	custom37?: string | null;
	/** The value of the account's 38th custom field. */
	custom38?: string | null;
	/** The value of the account's 39th custom field. */
	custom39?: string | null;
	/** The value of the account's 40th custom field. */
	custom40?: string | null;
	/** The value of the account's 41st custom field. */
	custom41?: string | null;
	/** The value of the account's 42nd custom field. */
	custom42?: string | null;
	/** The value of the account's 43rd custom field. */
	custom43?: string | null;
	/** The value of the account's 44th custom field. */
	custom44?: string | null;
	/** The value of the account's 45th custom field. */
	custom45?: string | null;
	/** The value of the account's 46th custom field. */
	custom46?: string | null;
	/** The value of the account's 47th custom field. */
	custom47?: string | null;
	/** The value of the account's 48th custom field. */
	custom48?: string | null;
	/** The value of the account's 49th custom field. */
	custom49?: string | null;
	/** The value of the account's 50th custom field. */
	custom50?: string | null;
	/** The value of the account's 51st custom field. */
	custom51?: string | null;
	/** The value of the account's 52nd custom field. */
	custom52?: string | null;
	/** The value of the account's 53rd custom field. */
	custom53?: string | null;
	/** The value of the account's 54th custom field. */
	custom54?: string | null;
	/** The value of the account's 55th custom field. */
	custom55?: string | null;
	/** The value of the account's 56th custom field. */
	custom56?: string | null;
	/** The value of the account's 57th custom field. */
	custom57?: string | null;
	/** The value of the account's 58th custom field. */
	custom58?: string | null;
	/** The value of the account's 59th custom field. */
	custom59?: string | null;
	/** The value of the account's 60th custom field. */
	custom60?: string | null;
	/** The value of the account's 61st custom field. */
	custom61?: string | null;
	/** The value of the account's 62nd custom field. */
	custom62?: string | null;
	/** The value of the account's 63rd custom field. */
	custom63?: string | null;
	/** The value of the account's 64th custom field. */
	custom64?: string | null;
	/** The value of the account's 65th custom field. */
	custom65?: string | null;
	/** The value of the account's 66th custom field. */
	custom66?: string | null;
	/** The value of the account's 67th custom field. */
	custom67?: string | null;
	/** The value of the account's 68th custom field. */
	custom68?: string | null;
	/** The value of the account's 69th custom field. */
	custom69?: string | null;
	/** The value of the account's 70th custom field. */
	custom70?: string | null;
	/** The value of the account's 71st custom field. */
	custom71?: string | null;
	/** The value of the account's 72nd custom field. */
	custom72?: string | null;
	/** The value of the account's 73rd custom field. */
	custom73?: string | null;
	/** The value of the account's 74th custom field. */
	custom74?: string | null;
	/** The value of the account's 75th custom field. */
	custom75?: string | null;
	/** The value of the account's 76th custom field. */
	custom76?: string | null;
	/** The value of the account's 77th custom field. */
	custom77?: string | null;
	/** The value of the account's 78th custom field. */
	custom78?: string | null;
	/** The value of the account's 79th custom field. */
	custom79?: string | null;
	/** The value of the account's 80th custom field. */
	custom80?: string | null;
	/** The value of the account's 81st custom field. */
	custom81?: string | null;
	/** The value of the account's 82nd custom field. */
	custom82?: string | null;
	/** The value of the account's 83rd custom field. */
	custom83?: string | null;
	/** The value of the account's 84th custom field. */
	custom84?: string | null;
	/** The value of the account's 85th custom field. */
	custom85?: string | null;
	/** The value of the account's 86th custom field. */
	custom86?: string | null;
	/** The value of the account's 87th custom field. */
	custom87?: string | null;
	/** The value of the account's 88th custom field. */
	custom88?: string | null;
	/** The value of the account's 89th custom field. */
	custom89?: string | null;
	/** The value of the account's 90th custom field. */
	custom90?: string | null;
	/** The value of the account's 91st custom field. */
	custom91?: string | null;
	/** The value of the account's 92nd custom field. */
	custom92?: string | null;
	/** The value of the account's 93rd custom field. */
	custom93?: string | null;
	/** The value of the account's 94th custom field. */
	custom94?: string | null;
	/** The value of the account's 95th custom field. */
	custom95?: string | null;
	/** The value of the account's 96th custom field. */
	custom96?: string | null;
	/** The value of the account's 97th custom field. */
	custom97?: string | null;
	/** The value of the account's 98th custom field. */
	custom98?: string | null;
	/** The value of the account's 99th custom field. */
	custom99?: string | null;
	/** The value of the account’s 100th custom field. */
	custom100?: string | null;
	/** The value of the account’s 101st custom field. */
	custom101?: string | null;
	/** The value of the account’s 102nd custom field. */
	custom102?: string | null;
	/** The value of the account’s 103rd custom field. */
	custom103?: string | null;
	/** The value of the account’s 104th custom field. */
	custom104?: string | null;
	/** The value of the account’s 105th custom field. */
	custom105?: string | null;
	/** The value of the account’s 106th custom field. */
	custom106?: string | null;
	/** The value of the account’s 107th custom field. */
	custom107?: string | null;
	/** The value of the account’s 108th custom field. */
	custom108?: string | null;
	/** The value of the account’s 109th custom field. */
	custom109?: string | null;
	/** The value of the account’s 110th custom field. */
	custom110?: string | null;
	/** The value of the account’s 111th custom field. */
	custom111?: string | null;
	/** The value of the account’s 112th custom field. */
	custom112?: string | null;
	/** The value of the account’s 113th custom field. */
	custom113?: string | null;
	/** The value of the account’s 114th custom field. */
	custom114?: string | null;
	/** The value of the account’s 115th custom field. */
	custom115?: string | null;
	/** The value of the account’s 116th custom field. */
	custom116?: string | null;
	/** The value of the account’s 117th custom field. */
	custom117?: string | null;
	/** The value of the account’s 118th custom field. */
	custom118?: string | null;
	/** The value of the account’s 119th custom field. */
	custom119?: string | null;
	/** The value of the account’s 120th custom field. */
	custom120?: string | null;
	/** The value of the account’s 121st custom field. */
	custom121?: string | null;
	/** The value of the account’s 122nd custom field. */
	custom122?: string | null;
	/** The value of the account’s 123rd custom field. */
	custom123?: string | null;
	/** The value of the account’s 124th custom field. */
	custom124?: string | null;
	/** The value of the account’s 125th custom field. */
	custom125?: string | null;
	/** The value of the account’s 126th custom field. */
	custom126?: string | null;
	/** The value of the account’s 127th custom field. */
	custom127?: string | null;
	/** The value of the account’s 128th custom field. */
	custom128?: string | null;
	/** The value of the account’s 129th custom field. */
	custom129?: string | null;
	/** The value of the account’s 130th custom field. */
	custom130?: string | null;
	/** The value of the account’s 131st custom field. */
	custom131?: string | null;
	/** The value of the account’s 132nd custom field. */
	custom132?: string | null;
	/** The value of the account’s 133rd custom field. */
	custom133?: string | null;
	/** The value of the account’s 134th custom field. */
	custom134?: string | null;
	/** The value of the account’s 135th custom field. */
	custom135?: string | null;
	/** The value of the account’s 136th custom field. */
	custom136?: string | null;
	/** The value of the account’s 137th custom field. */
	custom137?: string | null;
	/** The value of the account’s 138th custom field. */
	custom138?: string | null;
	/** The value of the account’s 139th custom field. */
	custom139?: string | null;
	/** The value of the account’s 140th custom field. */
	custom140?: string | null;
	/** The value of the account’s 141st custom field. */
	custom141?: string | null;
	/** The value of the account’s 142nd custom field. */
	custom142?: string | null;
	/** The value of the account’s 143rd custom field. */
	custom143?: string | null;
	/** The value of the account’s 144th custom field. */
	custom144?: string | null;
	/** The value of the account’s 145th custom field. */
	custom145?: string | null;
	/** The value of the account’s 146th custom field. */
	custom146?: string | null;
	/** The value of the account’s 147th custom field. */
	custom147?: string | null;
	/** The value of the account’s 148th custom field. */
	custom148?: string | null;
	/** The value of the account’s 149th custom field. */
	custom149?: string | null;
	/** The value of the account’s 150th custom field. */
	custom150?: string | null;
	/** A custom ID for the account, often referencing an ID in an external system. */
	customId?: string | null;
	/** A custom description of the account. */
	description?: string | null;
	/** The company’s website domain (e.g. "`www.acme.com`"). */
	domain?: string | null;
	/** The source of the resource’s creation (e.g. "outreach-api"). */
	externalSource?: string | null;
	/** The number of followers the company has listed on social media. */
	followers?: number | null;
	/** The founding date of the company. */
	foundedAt?: string | null;
	/** A description of the company’s industry (e.g. "Manufacturing"). */
	industry?: string | null;
	/** The number of employees listed on the company’s LinkedIn URL. */
	linkedInEmployees?: number | null;
	/** The company’s LinkedIn URL. */
	linkedInUrl?: string | null;
	/** The company’s primary geographic region (e.g. "Eastern USA"). */
	locality?: string | null;
	/** Define codes used to classify businesses by industry */
	naicsCodes?: Array<string> | null;
	/** The name of the company (e.g. "Acme Corporation"). */
	name?: string | null;
	/** A boolean value determining whether this is a "named" account or not. Only named accounts will show up on the collection index. */
	named?: boolean | null;
	/** The natural name of the company (e.g. "Acme"). */
	naturalName?: string | null;
	/** The number of employees working at the company. */
	numberOfEmployees?: number | null;
	/** The ID of the sharing team associated with this object. Access is currently in beta. */
	sharingTeamId?: string | null;
	/** Define codes that categorize business activities */
	sicCodes?: Array<string> | null;
	/** A list of tag values associated with the account (e.g. ["Enterprise", "Tier 1"]). */
	tags?: Array<string> | null;
	/** Define the ticker symbol */
	tickerSymbol?: string | null;
	/** The company’s website URL (e.g. "`https://www.acme.com/contact`"). */
	websiteUrl?: string | null;
};

export type OutreachAccountNoteAttributesInputInput = {
	/** The text content of this account note. */
	message?: string | null;
	/** The context of this account note, one of {note,call,coffee,beer,meeting}. */
	noteType?: 'note' | 'call' | 'coffee' | 'beer' | 'meeting' | null;
	/** The rule used to associate the account note with an opportunity, one of {recent_created,recent_updated}. */
	opportunityAssociationRule?: 'recent_created' | 'recent_updated' | null;
	/** A boolean value indicating whether this account note is pinned. */
	pinned?: boolean | null;
};

export type OutreachAccountNoteRelationshipsInputInput = {
	/** The account this account note is related to. You can use only the attribute id to filter accountNotes by account (e.g. filter[account][id]=X). */
	account?: {
		data: {
			id?: number;
			type?: 'account';
		} | null;
	};
};

export type OutreachAccountRelationshipsInputInput = {
	/** The owner of the account. You can use only the attribute id to filter accounts by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachCallAttributesInputInput = {
	/** The date and time the call was answered. */
	answeredAt?: string | null;
	/** The date and time the call was completed. */
	completedAt?: string | null;
	/** The date and time the call was dialed. */
	dialedAt?: string | null;
	/** The call direction from the user’s point of view; must be either "inbound" or "outbound". */
	direction?: 'inbound' | 'outbound' | null;
	/** The voice provider of the call. Can be blank. */
	externalVendor?: string | null;
	/** The phone number used to place the call. */
	from?: string | null;
	/** A custom note associated with this call. */
	note?: string | null;
	/** The call’s outcome; must be either "Answered" or "Not Answered". */
	outcome?: string | null;
	/** The URL of the call's audio recording. This field only accepts HTTP and HTTPS values. */
	recordingUrl?: string | null;
	/** The date and time the call was returned. */
	returnedAt?: string | null;
	/** The action to take on the associated sequence; must be either "Advance", "Finish", "Finish - No Reply", or "Finish - Replied". */
	sequenceAction?:
		| 'Advance'
		| 'Finish'
		| 'Finish - No Reply'
		| 'Finish - Replied'
		| null;
	/** Indicated whether or not the call is recorded. */
	shouldRecordCall?: boolean | null;
	/** A list of tag values associated with the call (e.g. ["Interested", "Meeting Booked"]). */
	tags?: Array<string> | null;
	/** The phone number that the call was placed to. */
	to?: string | null;
	/** The type of call placed within the Outreach client; must be either "bridge" or "voip". */
	userCallType?: 'bridge' | 'voip' | null;
	/** The call-id as recorded by the voice provider. Can be blank. */
	vendorCallId?: string | null;
};

export type OutreachCallDispositionAttributesInputInput = {
	/** The disposition’s name (e.g. "Meeting Scheduled"). */
	name?: string | null;
	/** The disposition’s display order within the collection. */
	order?: number | null;
	/** The disposition’s call outcome; must be either "Answered" or "Not Answered". */
	outcome?: 'Answered' | 'Not Answered' | null;
};

export type OutreachCallDispositionRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachCallPurposeAttributesInputInput = {
	/** The purpose’s name (e.g. "Initial Contact"). */
	name?: string | null;
	/** The purpose’s display order within the collection. */
	order?: number | null;
};

export type OutreachCallPurposeRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachCallRelationshipsInputInput = {
	/** The associated call disposition. You can use only the attribute id to filter calls by callDisposition (e.g. filter[callDisposition][id]=X). */
	callDisposition?: {
		data: {
			id?: number;
			type?: 'callDisposition';
		} | null;
	};
	/** The associated call purpose. You can use only the attribute id to filter calls by callPurpose (e.g. filter[callPurpose][id]=X). */
	callPurpose?: {
		data: {
			id?: number;
			type?: 'callPurpose';
		} | null;
	};
	/** The associated opportunity. You can use only the attribute id to filter calls by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data: {
			id?: number;
			type?: 'opportunity';
		} | null;
	};
	/** The associated phone number of the prospect. You can use only the attribute id to filter calls by phoneNumber (e.g. filter[phoneNumber][id]=X). */
	phoneNumber?: {
		data: {
			id?: number;
			type?: 'phoneNumber';
		} | null;
	};
	/** The associated prospect. You can use only the attribute id to filter calls by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
	/** The associated sequence. You can use only the attribute id to filter calls by sequence (e.g. filter[sequence][id]=X). */
	sequence?: {
		data: {
			id?: number;
			type?: 'sequence';
		} | null;
	};
	/** The associated sequence state. You can use only the attribute id to filter calls by sequenceState (e.g. filter[sequenceState][id]=X). */
	sequenceState?: {
		data: {
			id?: number;
			type?: 'sequenceState';
		} | null;
	};
	/** The associated sequence step. You can use only the attribute id to filter calls by sequenceStep (e.g. filter[sequenceStep][id]=X). */
	sequenceStep?: {
		data: {
			id?: number;
			type?: 'sequenceStep';
		} | null;
	};
	/** The associated task. You can use only the attribute id to filter calls by task (e.g. filter[task][id]=X). */
	task?: {
		data: {
			id?: number;
			type?: 'task';
		} | null;
		meta?: {
			/** true marks the related task completed. */
			complete?: boolean;
		};
	};
	/** The associated user. You can use only the attribute id to filter calls by user (e.g. filter[user][id]=X). */
	user?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachContentCategoryAttributesInputInput = {
	/** Can this category be used to group sequences? */
	allowSequences?: boolean | null;
	/** Can this category be used to group snippets? */
	allowSnippets?: boolean | null;
	/** Can this category be used to group templates? */
	allowTemplates?: boolean | null;
	/** Color of the content category to be used as a background */
	color?: string | null;
	/** The name of the content category. */
	name?: string | null;
};

export type OutreachContentCategoryMembershipAttributesInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachContentCategoryMembershipRelationshipsInputInput = {
	/** The record in the content category. Must be a sequence, snippet, or template. Relationship content cannot be used as a filter. */
	content?: {
		data: {
			id?: number;
			type?: 'sequence' | 'snippet' | 'template';
		} | null;
	};
	/** The content category the record is part of. You can use only the attribute id to filter contentCategoryMemberships by contentCategory (e.g. filter[contentCategory][id]=X). */
	contentCategory?: {
		data: {
			id?: number;
			type?: 'contentCategory';
		} | null;
	};
};

export type OutreachContentCategoryOwnershipAttributesInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachContentCategoryOwnershipRelationshipsInputInput = {
	/** The content category the owner is linked to. You can use only the attribute id to filter contentCategoryOwnerships by contentCategory (e.g. filter[contentCategory][id]=X). */
	contentCategory?: {
		data: {
			id?: number;
			type?: 'contentCategory';
		} | null;
	};
	/** The record the content category is tied to. Must a team for now. Relationship owner cannot be used as a filter. */
	owner?: {
		data: {
			id?: number;
			type?: 'team';
		} | null;
	};
};

export type OutreachContentCategoryRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachEmailAddressAttributesInputInput = {
	/** The raw email address value */
	email?: string | null;
	/** Type of email address (work or personal) */
	emailType?: string | null;
	/** Ordered position in list of emails */
	order?: number | null;
	/** The status of the email */
	status?: string | null;
};

export type OutreachEmailAddressRelationshipsInputInput = {
	/** The owning prospect You can use only the attribute id to filter emailAddresses by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
};

export type OutreachFavoriteAttributesInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachFavoriteRelationshipsInputInput = {
	/** The user who's favorite this is. You can use only the attribute id to filter favorites by user (e.g. filter[user][id]=X). */
	user?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachKaiaVoiceImportAttributesInputInput = {
	/** Required: call_id from Create Call Record API. */
	callId?: string | null;
	/** Optional: partner metadata in JSON format identifying which audio channel is the seller/agent. Channel 0 is assumed to be the buyer and channel 1 the seller by default (the convention used by Orum and Twilio) — set sellerChannel only if your recording uses the opposite assignment. For example,… */
	metadata?: string | null;
	/** Required: signed recording URL. The recording URL in import request should be valid for at least 8 hours. The audio must be a 2-channel (stereo) WAV file — one channel per speaker. Mono recordings (for example, a raw Zoom Phone recording) are not supported; merge the call's two sides into a… */
	recordingUrl?: string | null;
};

export type OutreachKaiaVoiceImportRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachMailboxAttributesInputInput = {
	/** The auth id associated with the mailbox. */
	authId?: number | null;
	/** The email address of the mailbox. */
	email?: string | null;
	/** Hashed email address of the mailbox. */
	emailHash?: string | null;
	/** The mail service provider. While not a required field, it is strongly recommended to use one of 'exchange_online', 'exchange_server', 'gmail', 'gmail_api', 'google_oauth2', 'intermedia', 'office365_oauth2', 'microsoft_hma_oauth2', 'office_365', 'rackspace'. If no value is provided, send and sync… */
	emailProvider?: string | null;
	/** The default signature, in HTML, to be appended to sent email messages. */
	emailSignature?: string | null;
	/** The url of the Exchange Web Service. */
	ewsEndpoint?: string | null;
	/** The SSL verify mode, represented as an integer, the EWS connection will used. (verify none=0, verify peer=1, verify client once=4, verify fail if no peer cert=2) */
	ewsSslVerifyMode?: number | null;
	/** The version of Exchange. Must be one of 'Exchange2007', 'Exchange2007_SP1', 'Exchange2010', 'Exchange2010_SP1', 'Exchange2010_SP2', 'Exchange2013', 'Exchange2013_SP1'. */
	exchangeVersion?:
		| 'Exchange2007'
		| 'Exchange2007_SP1'
		| 'Exchange2010'
		| 'Exchange2010_SP1'
		| 'Exchange2010_SP2'
		| 'Exchange2013'
		| 'Exchange2013_SP1'
		| null;
	/** The address of the IMAP host, used for syncing (e.g. 'imap.gmail.com'). */
	imapHost?: string | null;
	/** The port number the IMAP server is using (e.g. '993'). */
	imapPort?: number | null;
	/** A boolean value whether the IMAP connection will use SSL. */
	imapSsl?: boolean | null;
	/** The maximum number of in/out emails per day. */
	maxEmailsPerDay?: number | null;
	/** The maximum number of emails the application can send in a day from this mailbox. Recommended value is 500. */
	maxMailingsPerDay?: number | null;
	/** The maximum number of emails the application can send within a week from this mailbox. Recommended value is 5000. */
	maxMailingsPerWeek?: number | null;
	/** The message displayed on the unsubscribe confirmation page, seen after clicking the unsubscribe link in the email (e.g. "To unsubscribe, click the button below."). */
	optOutMessage?: string | null;
	/** The message below the signature, in HTML, when the sequence requires an unsubscribe link (e.g. "If you'd like me to stop sending you emails, please `<a href='%unsubscribe_url%'>click here</a>`"). */
	optOutSignature?: string | null;
	/** The password of the mailbox. This attribute can be used to set the password, but is not available for read. */
	password?: string | null;
	/** A list (provided as a string, newline-delimited) of email address patterns to be excluded from syncing (e.g. "`*@outreach.io daniel@example.com`"). */
	prospectEmailExclusions?: string | null;
	/** A boolean value whether sending is disabled from this mailbox. */
	sendDisabled?: boolean | null;
	/** The maximum number of times to auto-retry a delivery when it fails. */
	sendMaxRetries?: number | null;
	/** The method used for sending email. Must be either 'ews', 'sendgrid', or 'smtp'. */
	sendMethod?: 'ews' | 'sendgrid' | 'smtp' | null;
	/** The amount of time in seconds that the number of sendThreshold emails can be sent. Recommended value is two deliveries per minute (sendPeriod is 60). */
	sendPeriod?: number | null;
	/** A boolean value whether the mailbox is required to be recently synced before sending. */
	sendRequiresSync?: boolean | null;
	/** The maximum number of email sends per the sendPeriod amount of time. Recommended value is two deliveries per minute (sendThreshold is 2). */
	sendThreshold?: number | null;
	/** The api key of the SendGrid account used for sending. */
	sendgridApiKey?: string | null;
	/** The address of the SMTP host, used for sending (e.g. 'smtp.gmail.com'). */
	smtpHost?: string | null;
	/** The password for the SMTP account. This value should be left blank unless a separate SMTP account is being used for sending (i.e. not the mailbox's main username/password). */
	smtpPassword?: string | null;
	/** The port number the SMTP server is using (e.g. '587'). */
	smtpPort?: number | null;
	/** A boolean value whether the SMTP connection will use SSL. */
	smtpSsl?: boolean | null;
	/** The username for the SMTP account. This value should be left blank unless a separate SMTP account is being used for sending (i.e. not the mailbox's main username/password). */
	smtpUsername?: string | null;
	/** The amount of time in seconds between syncing when the user is actively using the application. */
	syncActiveFrequency?: number | null;
	/** A boolean value whether syncing is disabled from this mailbox. */
	syncDisabled?: boolean | null;
	/** The method used for syncing email. Must be either 'ews', 'gmail_api', or 'imap'. */
	syncMethod?: 'ews' | 'gmail_api' | 'imap' | null;
	/** A boolean value whether the folder for syncing is named 'Outreach' instead of 'Inbox'. Only available for Exchange version 'Exchange2007_SP1'. */
	syncOutreachFolder?: boolean | null;
	/** The amount of time in seconds between syncing when the user is not actively using the application. */
	syncPassiveFrequency?: number | null;
	/** The username of the email account. While not a required field, a username is necessary for most email providers outside of OAuth. This value is normally the same as the email address. */
	username?: string | null;
	/** If this is set to true then the record will only save successfully if the mailbox is properly configured to send emails. */
	validateSend?: boolean | null;
	/** If this is set to true then the record will only save successfully if the mailbox is properly configured to sync emails. */
	validateSync?: boolean | null;
};

export type OutreachMailboxRelationshipsInputInput = {
	/** The user owning this mailbox. You can use only the attribute id to filter mailboxes by user (e.g. filter[user][id]=X). */
	user?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachMailingAttributesInputInput = {
	/** The mailing's custom email body, represented in HTML. If provided this field will override any associated template. */
	bodyHtml?: string | null;
	/** The date and time of when a follow-up task should be due for this mailing. */
	followUpTaskScheduledAt?: string | null;
	/** The type of follow-up task to create. Possible values are 'follow_up' or 'no_reply'. */
	followUpTaskType?: 'follow_up' | 'no_reply' | null;
	/** The date and time the email is scheduled to send. */
	scheduledAt?: string | null;
	/** The current state of the mailing. Can be 'bounced', 'delivered', 'delivering', 'drafted', 'failed', 'opened', 'placeholder', 'queued', 'replied', or 'scheduled'. */
	state?:
		| 'bounced'
		| 'delivered'
		| 'delivering'
		| 'drafted'
		| 'failed'
		| 'opened'
		| 'placeholder'
		| 'queued'
		| 'replied'
		| 'scheduled'
		| null;
	/** The subject line of the email. */
	subject?: string | null;
	/** A boolean value whether the mailing is tracking link clicks. */
	trackLinks?: boolean | null;
	/** A boolean value whether the mailing is tracking email opens. */
	trackOpens?: boolean | null;
};

export type OutreachMailingRelationshipsInputInput = {
	/** The followup sequence associated with this mailing. You can use only the attribute id to filter mailings by followUpSequence (e.g. filter[followUpSequence][id]=X). */
	followUpSequence?: {
		data: {
			id?: number;
			type?: 'sequence';
		} | null;
	};
	/** The mailbox associated with this mailing. You can use only the attribute id to filter mailings by mailbox (e.g. filter[mailbox][id]=X). */
	mailbox?: {
		data: {
			id?: number;
			type?: 'mailbox';
		} | null;
	};
	/** The prospect associated with this mailing. You can use only the attribute id to filter mailings by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
	/** Recipients of the mailing. Relationship recipients cannot be used as a filter. */
	recipients?: {
		data: Array<{
			id?: number;
			type?: 'recipient';
		}>;
	};
	/** The task this mailing will or did complete upon sending. You can use only the attribute id to filter mailings by task (e.g. filter[task][id]=X). */
	task?: {
		data: {
			id?: number;
			type?: 'task';
		} | null;
	};
	/** The template associated with this mailing. You can use only the attribute id to filter mailings by template (e.g. filter[template][id]=X). */
	template?: {
		data: {
			id?: number;
			type?: 'template';
		} | null;
	};
};

export type OutreachOpportunityAttributesInputInput = {
	/** The amount the opportunity is worth. */
	amount?: number | null;
	/** The precise amount that the opportunity is worth. */
	amountPrecise?: string | null;
	/** The date the opportunity is expected to close. */
	closeDate?: string | null;
	/** The ISO code of the currency this opportunity is in. */
	currencyType?: string | null;
	/** The value of the opportunity's first custom field. */
	custom1?: string | null;
	/** The value of the opportunity's second custom field. */
	custom2?: string | null;
	/** The value of the opportunity's third custom field. */
	custom3?: string | null;
	/** The value of the opportunity's fourth custom field. */
	custom4?: string | null;
	/** The value of the opportunity's fifth custom field. */
	custom5?: string | null;
	/** The value of the opportunity's sixth custom field. */
	custom6?: string | null;
	/** The value of the opportunity's seventh custom field. */
	custom7?: string | null;
	/** The value of the opportunity's eighth custom field. */
	custom8?: string | null;
	/** The value of the opportunity's ninth custom field. */
	custom9?: string | null;
	/** The value of the opportunity's 10th custom field. */
	custom10?: string | null;
	/** The value of the opportunity's 11th custom field. */
	custom11?: string | null;
	/** The value of the opportunity's 12th custom field. */
	custom12?: string | null;
	/** The value of the opportunity's 13th custom field. */
	custom13?: string | null;
	/** The value of the opportunity's 14th custom field. */
	custom14?: string | null;
	/** The value of the opportunity's 15th custom field. */
	custom15?: string | null;
	/** The value of the opportunity's 16th custom field. */
	custom16?: string | null;
	/** The value of the opportunity's 17th custom field. */
	custom17?: string | null;
	/** The value of the opportunity's 18th custom field. */
	custom18?: string | null;
	/** The value of the opportunity's 19th custom field. */
	custom19?: string | null;
	/** The value of the opportunity's 20th custom field. */
	custom20?: string | null;
	/** The value of the opportunity's 21st custom field. */
	custom21?: string | null;
	/** The value of the opportunity's 22nd custom field. */
	custom22?: string | null;
	/** The value of the opportunity's 23rd custom field. */
	custom23?: string | null;
	/** The value of the opportunity's 24th custom field. */
	custom24?: string | null;
	/** The value of the opportunity's 25th custom field. */
	custom25?: string | null;
	/** The value of the opportunity's 26th custom field. */
	custom26?: string | null;
	/** The value of the opportunity's 27th custom field. */
	custom27?: string | null;
	/** The value of the opportunity's 28th custom field. */
	custom28?: string | null;
	/** The value of the opportunity's 29th custom field. */
	custom29?: string | null;
	/** The value of the opportunity's 30th custom field. */
	custom30?: string | null;
	/** The value of the opportunity's 31st custom field. */
	custom31?: string | null;
	/** The value of the opportunity's 32nd custom field. */
	custom32?: string | null;
	/** The value of the opportunity's 33rd custom field. */
	custom33?: string | null;
	/** The value of the opportunity's 34th custom field. */
	custom34?: string | null;
	/** The value of the opportunity's 35th custom field. */
	custom35?: string | null;
	/** The value of the opportunity's 36th custom field. */
	custom36?: string | null;
	/** The value of the opportunity's 37th custom field. */
	custom37?: string | null;
	/** The value of the opportunity's 38th custom field. */
	custom38?: string | null;
	/** The value of the opportunity's 39th custom field. */
	custom39?: string | null;
	/** The value of the opportunity's 40th custom field. */
	custom40?: string | null;
	/** The value of the opportunity's 41st custom field. */
	custom41?: string | null;
	/** The value of the opportunity's 42nd custom field. */
	custom42?: string | null;
	/** The value of the opportunity's 43rd custom field. */
	custom43?: string | null;
	/** The value of the opportunity's 44th custom field. */
	custom44?: string | null;
	/** The value of the opportunity's 45th custom field. */
	custom45?: string | null;
	/** The value of the opportunity's 46th custom field. */
	custom46?: string | null;
	/** The value of the opportunity's 47th custom field. */
	custom47?: string | null;
	/** The value of the opportunity's 48th custom field. */
	custom48?: string | null;
	/** The value of the opportunity's 49th custom field. */
	custom49?: string | null;
	/** The value of the opportunity's 50th custom field. */
	custom50?: string | null;
	/** The value of the opportunity's 51st custom field. */
	custom51?: string | null;
	/** The value of the opportunity's 52nd custom field. */
	custom52?: string | null;
	/** The value of the opportunity's 53rd custom field. */
	custom53?: string | null;
	/** The value of the opportunity's 54th custom field. */
	custom54?: string | null;
	/** The value of the opportunity's 55th custom field. */
	custom55?: string | null;
	/** The value of the opportunity's 56th custom field. */
	custom56?: string | null;
	/** The value of the opportunity's 57th custom field. */
	custom57?: string | null;
	/** The value of the opportunity's 58th custom field. */
	custom58?: string | null;
	/** The value of the opportunity's 59th custom field. */
	custom59?: string | null;
	/** The value of the opportunity's 60th custom field. */
	custom60?: string | null;
	/** The value of the opportunity's 61st custom field. */
	custom61?: string | null;
	/** The value of the opportunity's 62nd custom field. */
	custom62?: string | null;
	/** The value of the opportunity's 63rd custom field. */
	custom63?: string | null;
	/** The value of the opportunity's 64th custom field. */
	custom64?: string | null;
	/** The value of the opportunity's 65th custom field. */
	custom65?: string | null;
	/** The value of the opportunity's 66th custom field. */
	custom66?: string | null;
	/** The value of the opportunity's 67th custom field. */
	custom67?: string | null;
	/** The value of the opportunity's 68th custom field. */
	custom68?: string | null;
	/** The value of the opportunity's 69th custom field. */
	custom69?: string | null;
	/** The value of the opportunity's 70th custom field. */
	custom70?: string | null;
	/** The value of the opportunity's 71st custom field. */
	custom71?: string | null;
	/** The value of the opportunity's 72nd custom field. */
	custom72?: string | null;
	/** The value of the opportunity's 73rd custom field. */
	custom73?: string | null;
	/** The value of the opportunity's 74th custom field. */
	custom74?: string | null;
	/** The value of the opportunity's 75th custom field. */
	custom75?: string | null;
	/** The value of the opportunity's 76th custom field. */
	custom76?: string | null;
	/** The value of the opportunity's 77th custom field. */
	custom77?: string | null;
	/** The value of the opportunity's 78th custom field. */
	custom78?: string | null;
	/** The value of the opportunity's 79th custom field. */
	custom79?: string | null;
	/** The value of the opportunity's 80th custom field. */
	custom80?: string | null;
	/** The value of the opportunity's 81st custom field. */
	custom81?: string | null;
	/** The value of the opportunity's 82nd custom field. */
	custom82?: string | null;
	/** The value of the opportunity's 83rd custom field. */
	custom83?: string | null;
	/** The value of the opportunity's 84th custom field. */
	custom84?: string | null;
	/** The value of the opportunity's 85th custom field. */
	custom85?: string | null;
	/** The value of the opportunity's 86th custom field. */
	custom86?: string | null;
	/** The value of the opportunity's 87th custom field. */
	custom87?: string | null;
	/** The value of the opportunity's 88th custom field. */
	custom88?: string | null;
	/** The value of the opportunity's 89th custom field. */
	custom89?: string | null;
	/** The value of the opportunity's 90th custom field. */
	custom90?: string | null;
	/** The value of the opportunity's 91st custom field. */
	custom91?: string | null;
	/** The value of the opportunity's 92nd custom field. */
	custom92?: string | null;
	/** The value of the opportunity's 93rd custom field. */
	custom93?: string | null;
	/** The value of the opportunity's 94th custom field. */
	custom94?: string | null;
	/** The value of the opportunity's 95th custom field. */
	custom95?: string | null;
	/** The value of the opportunity's 96th custom field. */
	custom96?: string | null;
	/** The value of the opportunity's 97th custom field. */
	custom97?: string | null;
	/** The value of the opportunity's 98th custom field. */
	custom98?: string | null;
	/** The value of the opportunity's 99th custom field. */
	custom99?: string | null;
	/** The value of the opportunity's 100th custom field. */
	custom100?: string | null;
	/** The value of the opportunity’s 101st custom field. */
	custom101?: string | null;
	/** The value of the opportunity’s 102nd custom field. */
	custom102?: string | null;
	/** The value of the opportunity’s 103rd custom field. */
	custom103?: string | null;
	/** The value of the opportunity’s 104th custom field. */
	custom104?: string | null;
	/** The value of the opportunity’s 105th custom field. */
	custom105?: string | null;
	/** The value of the opportunity’s 106th custom field. */
	custom106?: string | null;
	/** The value of the opportunity’s 107th custom field. */
	custom107?: string | null;
	/** The value of the opportunity’s 108th custom field. */
	custom108?: string | null;
	/** The value of the opportunity’s 109th custom field. */
	custom109?: string | null;
	/** The value of the opportunity’s 110th custom field. */
	custom110?: string | null;
	/** The value of the opportunity’s 111th custom field. */
	custom111?: string | null;
	/** The value of the opportunity’s 112th custom field. */
	custom112?: string | null;
	/** The value of the opportunity’s 113th custom field. */
	custom113?: string | null;
	/** The value of the opportunity’s 114th custom field. */
	custom114?: string | null;
	/** The value of the opportunity’s 115th custom field. */
	custom115?: string | null;
	/** The value of the opportunity’s 116th custom field. */
	custom116?: string | null;
	/** The value of the opportunity’s 117th custom field. */
	custom117?: string | null;
	/** The value of the opportunity’s 118th custom field. */
	custom118?: string | null;
	/** The value of the opportunity’s 119th custom field. */
	custom119?: string | null;
	/** The value of the opportunity’s 120th custom field. */
	custom120?: string | null;
	/** The value of the opportunity’s 121st custom field. */
	custom121?: string | null;
	/** The value of the opportunity’s 122nd custom field. */
	custom122?: string | null;
	/** The value of the opportunity’s 123rd custom field. */
	custom123?: string | null;
	/** The value of the opportunity’s 124th custom field. */
	custom124?: string | null;
	/** The value of the opportunity’s 125th custom field. */
	custom125?: string | null;
	/** The value of the opportunity’s 126th custom field. */
	custom126?: string | null;
	/** The value of the opportunity’s 127th custom field. */
	custom127?: string | null;
	/** The value of the opportunity’s 128th custom field. */
	custom128?: string | null;
	/** The value of the opportunity’s 129th custom field. */
	custom129?: string | null;
	/** The value of the opportunity’s 130th custom field. */
	custom130?: string | null;
	/** The value of the opportunity’s 131st custom field. */
	custom131?: string | null;
	/** The value of the opportunity’s 132nd custom field. */
	custom132?: string | null;
	/** The value of the opportunity’s 133rd custom field. */
	custom133?: string | null;
	/** The value of the opportunity’s 134th custom field. */
	custom134?: string | null;
	/** The value of the opportunity’s 135th custom field. */
	custom135?: string | null;
	/** The value of the opportunity’s 136th custom field. */
	custom136?: string | null;
	/** The value of the opportunity’s 137th custom field. */
	custom137?: string | null;
	/** The value of the opportunity’s 138th custom field. */
	custom138?: string | null;
	/** The value of the opportunity’s 139th custom field. */
	custom139?: string | null;
	/** The value of the opportunity’s 140th custom field. */
	custom140?: string | null;
	/** The value of the opportunity’s 141st custom field. */
	custom141?: string | null;
	/** The value of the opportunity’s 142nd custom field. */
	custom142?: string | null;
	/** The value of the opportunity’s 143rd custom field. */
	custom143?: string | null;
	/** The value of the opportunity’s 144th custom field. */
	custom144?: string | null;
	/** The value of the opportunity’s 145th custom field. */
	custom145?: string | null;
	/** The value of the opportunity’s 146th custom field. */
	custom146?: string | null;
	/** The value of the opportunity’s 147th custom field. */
	custom147?: string | null;
	/** The value of the opportunity’s 148th custom field. */
	custom148?: string | null;
	/** The value of the opportunity’s 149th custom field. */
	custom149?: string | null;
	/** The value of the opportunity’s 150th custom field. */
	custom150?: string | null;
	/** A custom ID for the opportunity, often referencing an ID in an external system. */
	customId?: string | null;
	/** A description of the opportunity. */
	description?: string | null;
	/** The date the opportunity was created in the external system. */
	externalCreatedAt?: string | null;
	/** The date the opportunity was last updated in the external system. */
	externalUpdatedAt?: string | null;
	/** The category or classification used to predict the likelihood of closing an opportunity. */
	forecastCategory?: string | null;
	/** Source of this opportunity, such as Advertisement or Trade Show */
	leadSource?: string | null;
	/** The reason why an opportunity or deal was lost. */
	lostReason?: string | null;
	/** A link to the SamePlan MAP (Mutual Action Plan) associated with this opportunity. */
	mapLink?: string | null;
	/** The next event in the timeline that has yet to be completed for the SamePlan MAP (Mutual Action Plan). */
	mapNextSteps?: string | null;
	/** The status of the SamePlan MAP (Mutual Action Plan) based on how well both parties are trending towards the plan. */
	mapStatus?: string | null;
	/** The name of the opportunity. */
	name?: string | null;
	/** The next step to take for the opportunity. */
	nextStep?: string | null;
	/** The type of opportunity. */
	opportunityType?: string | null;
	/** The chances of the opportunity succeeding, represented as a percentage. */
	probability?: number | null;
	/** The ID of the sales rep that prospects the opportunity. */
	prospectingRepId?: string | null;
	/** The type or category of the record, such as Opportunity, Lead, or Deal, used to classify and organize different stages in the sales process */
	recordType?: string | null;
	/** The ID of the sharing team associated with this object. Access is currently in beta. */
	sharingTeamId?: string | null;
	/** Tags associated with the opportunity. */
	tags?: Array<string> | null;
	/** The date a prospect was soft deleted. */
	trashedAt?: string | null;
};

export type OutreachOpportunityProspectRoleAttributesInputInput = {
	/** A boolean value indicating if this prospect is the primary contact within an opportunity. */
	primary?: boolean | null;
	/** A string value representing the role. */
	role?: string | null;
};

export type OutreachOpportunityProspectRoleRelationshipsInputInput = {
	/** The opportunity associated with the role. You can use only the attribute id to filter opportunityProspectRoles by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data: {
			id?: number;
			type?: 'opportunity';
		} | null;
	};
	/** The prospect associated with the role. You can use only the attribute id to filter opportunityProspectRoles by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
};

export type OutreachOpportunityRelationshipsInputInput = {
	/** The account the opportunity is for. You can use attributes id and name to filter opportunities by account (e.g. filter[account][id]=X). */
	account?: {
		data: {
			id?: number;
			type?: 'account';
		} | null;
	};
	/** The current stage of the opportunity. You can use only the attribute id to filter opportunities by stage (e.g. filter[stage][id]=X). */
	opportunityStage?: {
		data: {
			id?: number;
			type?: 'opportunityStage';
		} | null;
	};
	/** The user who owns the opportunity. You can use only the attribute id to filter opportunities by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachOpportunityStageAttributesInputInput = {
	/** The color used to label and highlight the opportunity stage. */
	color?: string | null;
	/** Either true or flase, whether or not the opportunity stage represents an open or closed state of an opportunity. */
	isClosed?: boolean | null;
	/** The name of the opportunity stage. */
	name?: string | null;
	/** The order of the opportunity stage. */
	order?: number | null;
};

export type OutreachOpportunityStageRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachOrgSettingAttributesInputInput = {
	/** Comma separated list of contact email addresses that are blocked. */
	contactExclusions?: string | null;
	/** Comma separated list of prospect email addresses blocked */
	prospectEmailExclusions?: string | null;
	/** Comma separated list of email addresses that are blocked */
	sendExclusions?: string | null;
};

export type OutreachOrgSettingRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachPersonaAttributesInputInput = {
	/** A description of the persona. */
	description?: string | null;
	/** The name of the persona (e.g. "Sales Rep"). */
	name?: string | null;
};

export type OutreachPersonaRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachPhoneNumberAttributesInputInput = {
	/** The country code (e.g. US) */
	countryCode?: string | null;
	/** Phone number extension (e.g. 123) */
	extension?: string | null;
	/** The phone number (e.g. +18889387356) */
	number?: string | null;
	/** Ordered position in list of numbers */
	order?: number | null;
	/** Type of phone (mobile, work, home, voip, and other) */
	phoneType?: string | null;
	/** Unformatted phone number */
	rawNumber?: string | null;
	/** The status of the number */
	status?: string | null;
};

export type OutreachPhoneNumberRelationshipsInputInput = {
	/** The owning prospect You can use only the attribute id to filter phoneNumbers by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
};

export type OutreachProductAttributesInputInput = {
	/** The Type of Product. Options Include: Own, Competitor, Complimentary. */
	classification?: string | null;
	/** Unique code of a product. */
	code?: string | null;
	/** The value of the product's first custom field. */
	custom1?: string | null;
	/** The value of the product's second custom field. */
	custom2?: string | null;
	/** The value of the product's third custom field. */
	custom3?: string | null;
	/** The value of the product's fourth custom field. */
	custom4?: string | null;
	/** The value of the product's fifth custom field. */
	custom5?: string | null;
	/** The value of the product's sixth custom field. */
	custom6?: string | null;
	/** The value of the product's seventh custom field. */
	custom7?: string | null;
	/** The value of the product's eight custom field. */
	custom8?: string | null;
	/** The value of the product's ninth custom field. */
	custom9?: string | null;
	/** The value of the product's 10th custom field. */
	custom10?: string | null;
	/** The value of the product's 11th custom field. */
	custom11?: string | null;
	/** The value of the product's 12th custom field. */
	custom12?: string | null;
	/** The value of the product's 13th custom field. */
	custom13?: string | null;
	/** The value of the product's 14th custom field. */
	custom14?: string | null;
	/** The value of the product's 15th custom field. */
	custom15?: string | null;
	/** The value of the product's 16th custom field. */
	custom16?: string | null;
	/** The value of the product's 17th custom field. */
	custom17?: string | null;
	/** The value of the product's 18th custom field. */
	custom18?: string | null;
	/** The value of the product's 19th custom field. */
	custom19?: string | null;
	/** The value of the product's 20th custom field. */
	custom20?: string | null;
	/** The value of the product's 21st custom field. */
	custom21?: string | null;
	/** The value of the product's 22nd custom field. */
	custom22?: string | null;
	/** The value of the product's 23rd custom field. */
	custom23?: string | null;
	/** The value of the product's 24th custom field. */
	custom24?: string | null;
	/** The value of the product's 25th custom field. */
	custom25?: string | null;
	/** The value of the product's 26th custom field. */
	custom26?: string | null;
	/** The value of the product's 27th custom field. */
	custom27?: string | null;
	/** The value of the product's 28th custom field. */
	custom28?: string | null;
	/** The value of the product's 29th custom field. */
	custom29?: string | null;
	/** The value of the product's 30th custom field. */
	custom30?: string | null;
	/** The value of the product's 31st custom field. */
	custom31?: string | null;
	/** The value of the product's 32nd custom field. */
	custom32?: string | null;
	/** The value of the product's 33rd custom field. */
	custom33?: string | null;
	/** The value of the product's 34th custom field. */
	custom34?: string | null;
	/** The value of the product's 35th custom field. */
	custom35?: string | null;
	/** The value of the product's 36th custom field. */
	custom36?: string | null;
	/** The value of the product's 37th custom field. */
	custom37?: string | null;
	/** The value of the product's 38th custom field. */
	custom38?: string | null;
	/** The value of the product's 39th custom field. */
	custom39?: string | null;
	/** The value of the product's 40th custom field. */
	custom40?: string | null;
	/** The value of the product's 41st custom field. */
	custom41?: string | null;
	/** The value of the product's 42nd custom field. */
	custom42?: string | null;
	/** The value of the product's 43rd custom field. */
	custom43?: string | null;
	/** The value of the product's 44th custom field. */
	custom44?: string | null;
	/** The value of the product's 45th custom field. */
	custom45?: string | null;
	/** The value of the product's 46th custom field. */
	custom46?: string | null;
	/** The value of the product's 47th custom field. */
	custom47?: string | null;
	/** The value of the product's 48th custom field. */
	custom48?: string | null;
	/** The value of the product's 49th custom field. */
	custom49?: string | null;
	/** The value of the product's 50th custom field. */
	custom50?: string | null;
	/** The value of the product's 51st custom field. */
	custom51?: string | null;
	/** The value of the product's 52nd custom field. */
	custom52?: string | null;
	/** The value of the product's 53rd custom field. */
	custom53?: string | null;
	/** The value of the product's 54th custom field. */
	custom54?: string | null;
	/** The value of the product's 55th custom field. */
	custom55?: string | null;
	/** The value of the product's 56th custom field. */
	custom56?: string | null;
	/** The value of the product's 57th custom field. */
	custom57?: string | null;
	/** The value of the product's 58th custom field. */
	custom58?: string | null;
	/** The value of the product's 59th custom field. */
	custom59?: string | null;
	/** The value of the product's 60th custom field. */
	custom60?: string | null;
	/** The value of the product's 61st custom field. */
	custom61?: string | null;
	/** The value of the product's 62nd custom field. */
	custom62?: string | null;
	/** The value of the product's 63rd custom field. */
	custom63?: string | null;
	/** The value of the product's 64th custom field. */
	custom64?: string | null;
	/** The value of the product's 65th custom field. */
	custom65?: string | null;
	/** The value of the product's 66th custom field. */
	custom66?: string | null;
	/** The value of the product's 67th custom field. */
	custom67?: string | null;
	/** The value of the product's 68th custom field. */
	custom68?: string | null;
	/** The value of the product's 69th custom field. */
	custom69?: string | null;
	/** The value of the product's 70th custom field. */
	custom70?: string | null;
	/** The value of the product's 71st custom field. */
	custom71?: string | null;
	/** The value of the product's 72nd custom field. */
	custom72?: string | null;
	/** The value of the product's 73rd custom field. */
	custom73?: string | null;
	/** The value of the product's 74th custom field. */
	custom74?: string | null;
	/** The value of the product's 75th custom field. */
	custom75?: string | null;
	/** The value of the product's 76th custom field. */
	custom76?: string | null;
	/** The value of the product's 77th custom field. */
	custom77?: string | null;
	/** The value of the product's 78th custom field. */
	custom78?: string | null;
	/** The value of the product's 79th custom field. */
	custom79?: string | null;
	/** The value of the product's 80th custom field. */
	custom80?: string | null;
	/** The value of the product's 81st custom field. */
	custom81?: string | null;
	/** The value of the product's 82nd custom field. */
	custom82?: string | null;
	/** The value of the product's 83rd custom field. */
	custom83?: string | null;
	/** The value of the product's 84th custom field. */
	custom84?: string | null;
	/** The value of the product's 85th custom field. */
	custom85?: string | null;
	/** The value of the product's 86th custom field. */
	custom86?: string | null;
	/** The value of the product's 87th custom field. */
	custom87?: string | null;
	/** The value of the product's 88th custom field. */
	custom88?: string | null;
	/** The value of the product's 89th custom field. */
	custom89?: string | null;
	/** The value of the product's 90th custom field. */
	custom90?: string | null;
	/** The value of the product's 91st custom field. */
	custom91?: string | null;
	/** The value of the product's 92nd custom field. */
	custom92?: string | null;
	/** The value of the product's 93rd custom field. */
	custom93?: string | null;
	/** The value of the product's 94th custom field. */
	custom94?: string | null;
	/** The value of the product's 95th custom field. */
	custom95?: string | null;
	/** The value of the product's 96th custom field. */
	custom96?: string | null;
	/** The value of the product's 97th custom field. */
	custom97?: string | null;
	/** The value of the product's 98th custom field. */
	custom98?: string | null;
	/** The value of the product's 99th custom field. */
	custom99?: string | null;
	/** The value of the product's 100th custom field. */
	custom100?: string | null;
	/** The value of the product's 101st custom field. */
	custom101?: string | null;
	/** The value of the product's 102nd custom field. */
	custom102?: string | null;
	/** The value of the product's 103rd custom field. */
	custom103?: string | null;
	/** The value of the product's 104th custom field. */
	custom104?: string | null;
	/** The value of the product's 105th custom field. */
	custom105?: string | null;
	/** The value of the product's 106th custom field. */
	custom106?: string | null;
	/** The value of the product's 107th custom field. */
	custom107?: string | null;
	/** The value of the product's 108th custom field. */
	custom108?: string | null;
	/** The value of the product's 109th custom field. */
	custom109?: string | null;
	/** The value of the product's 110th custom field. */
	custom110?: string | null;
	/** The value of the product's 111th custom field. */
	custom111?: string | null;
	/** The value of the product's 112th custom field. */
	custom112?: string | null;
	/** The value of the product's 113th custom field. */
	custom113?: string | null;
	/** The value of the product's 114th custom field. */
	custom114?: string | null;
	/** The value of the product's 115th custom field. */
	custom115?: string | null;
	/** The value of the product's 116th custom field. */
	custom116?: string | null;
	/** The value of the product's 117th custom field. */
	custom117?: string | null;
	/** The value of the product's 118th custom field. */
	custom118?: string | null;
	/** The value of the product's 119th custom field. */
	custom119?: string | null;
	/** The value of the product's 120th custom field. */
	custom120?: string | null;
	/** The value of the product's 121st custom field. */
	custom121?: string | null;
	/** The value of the product's 122nd custom field. */
	custom122?: string | null;
	/** The value of the product's 123rd custom field. */
	custom123?: string | null;
	/** The value of the product's 124th custom field. */
	custom124?: string | null;
	/** The value of the product's 125th custom field. */
	custom125?: string | null;
	/** The value of the product's 126th custom field. */
	custom126?: string | null;
	/** The value of the product's 127th custom field. */
	custom127?: string | null;
	/** The value of the product's 128th custom field. */
	custom128?: string | null;
	/** The value of the product's 129th custom field. */
	custom129?: string | null;
	/** The value of the product's 130th custom field. */
	custom130?: string | null;
	/** The value of the product's 131st custom field. */
	custom131?: string | null;
	/** The value of the product's 132nd custom field. */
	custom132?: string | null;
	/** The value of the product's 133rd custom field. */
	custom133?: string | null;
	/** The value of the product's 134th custom field. */
	custom134?: string | null;
	/** The value of the product's 135th custom field. */
	custom135?: string | null;
	/** The value of the product's 136th custom field. */
	custom136?: string | null;
	/** The value of the product's 137th custom field. */
	custom137?: string | null;
	/** The value of the product's 138th custom field. */
	custom138?: string | null;
	/** The value of the product's 139th custom field. */
	custom139?: string | null;
	/** The value of the product's 140th custom field. */
	custom140?: string | null;
	/** The value of the product's 141st custom field. */
	custom141?: string | null;
	/** The value of the product's 142nd custom field. */
	custom142?: string | null;
	/** The value of the product's 143rd custom field. */
	custom143?: string | null;
	/** The value of the product's 144th custom field. */
	custom144?: string | null;
	/** The value of the product's 145th custom field. */
	custom145?: string | null;
	/** The value of the product's 146th custom field. */
	custom146?: string | null;
	/** The value of the product's 147th custom field. */
	custom147?: string | null;
	/** The value of the product's 148th custom field. */
	custom148?: string | null;
	/** The value of the product's 149th custom field. */
	custom149?: string | null;
	/** The value of the product's 150th custom field. */
	custom150?: string | null;
	/** A boolean value whether the product has deleted or not. */
	deleted?: boolean | null;
	/** A custom description of the product. */
	description?: string | null;
	/** Name of a product. */
	name?: string | null;
	/** Name of Product Family associated with the Product. */
	productFamily?: string | null;
	/** A boolean value whether the product is active or not. */
	status?: boolean | null;
	/** Unit of the product; for example, kilograms, liters, or cases. */
	unitOfMeasure?: string | null;
	/** Website URL of this product. */
	website?: string | null;
};

export type OutreachProductRelationshipsInputInput = {
	/** The owner of this task. */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachProfileAttributesInputInput = {
	/** The name of the profile (e.g. "Admin"). */
	name?: string | null;
};

export type OutreachProfileRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachProspectAttributesInputInput = {
	/** The date and time the prospect was added to any system. */
	addedAt?: string | null;
	/** The prospect’s city (e.g. "Seattle"). */
	addressCity?: string | null;
	/** The prospect’s country (e.g. "USA"). */
	addressCountry?: string | null;
	/** The prospect’s state (e.g. "Washington"). */
	addressState?: string | null;
	/** The prospect’s street address (e.g. "1441 N 34th St"). */
	addressStreet?: string | null;
	/** The prospect’s second street address, if applicable. */
	addressStreet2?: string | null;
	/** The prospect’s postal code (e.g. "98103"). */
	addressZip?: string | null;
	/** The prospect’s AngelList URL. */
	angelListUrl?: string | null;
	/** The date and time the prospect is available to contact again. */
	availableAt?: string | null;
	/** Whether the prospect is opted out of calling, or opted out in general if granular opt-out is not enabled. */
	callOptedOut?: boolean | null;
	/** A string ("opted_in", "opted_out", "null") that represents whether a prospect has opted into or out of calls. */
	callsOptStatus?: 'opted_in' | 'opted_out' | 'null' | null;
	/** The name of the campaign the prospect is associated with. */
	campaignName?: string | null;
	/** The name of the company the prospect works at. If associated with an account, this is the name of the account. (e.g. Acme International). */
	company?: string | null;
	/** The value of the prospect’s first custom field. */
	custom1?: string | null;
	/** The value of the prospect’s second custom field. */
	custom2?: string | null;
	/** The value of the prospect’s third custom field. */
	custom3?: string | null;
	/** The value of the prospect’s fourth custom field. */
	custom4?: string | null;
	/** The value of the prospect’s fifth custom field. */
	custom5?: string | null;
	/** The value of the prospect’s sixth custom field. */
	custom6?: string | null;
	/** The value of the prospect’s seventh custom field. */
	custom7?: string | null;
	/** The value of the prospect’s eight custom field. */
	custom8?: string | null;
	/** The value of the prospect’s ninth custom field. */
	custom9?: string | null;
	/** The value of the prospect’s 10th custom field. */
	custom10?: string | null;
	/** The value of the prospect’s 11th custom field. */
	custom11?: string | null;
	/** The value of the prospect’s 12th custom field. */
	custom12?: string | null;
	/** The value of the prospect’s 13th custom field. */
	custom13?: string | null;
	/** The value of the prospect’s 14th custom field. */
	custom14?: string | null;
	/** The value of the prospect’s 15th custom field. */
	custom15?: string | null;
	/** The value of the prospect’s 16th custom field. */
	custom16?: string | null;
	/** The value of the prospect’s 17th custom field. */
	custom17?: string | null;
	/** The value of the prospect’s 18th custom field. */
	custom18?: string | null;
	/** The value of the prospect’s 19th custom field. */
	custom19?: string | null;
	/** The value of the prospect’s 20th custom field. */
	custom20?: string | null;
	/** The value of the prospect’s 21st custom field. */
	custom21?: string | null;
	/** The value of the prospect’s 22nd custom field. */
	custom22?: string | null;
	/** The value of the prospect’s 23rd custom field. */
	custom23?: string | null;
	/** The value of the prospect’s 24th custom field. */
	custom24?: string | null;
	/** The value of the prospect’s 25th custom field. */
	custom25?: string | null;
	/** The value of the prospect’s 26th custom field. */
	custom26?: string | null;
	/** The value of the prospect’s 27th custom field. */
	custom27?: string | null;
	/** The value of the prospect’s 28th custom field. */
	custom28?: string | null;
	/** The value of the prospect’s 29th custom field. */
	custom29?: string | null;
	/** The value of the prospect’s 30th custom field. */
	custom30?: string | null;
	/** The value of the prospect’s 31st custom field. */
	custom31?: string | null;
	/** The value of the prospect’s 32nd custom field. */
	custom32?: string | null;
	/** The value of the prospect’s 33rd custom field. */
	custom33?: string | null;
	/** The value of the prospect’s 34th custom field. */
	custom34?: string | null;
	/** The value of the prospect’s 35th custom field. */
	custom35?: string | null;
	/** The value of the prospect’s 36th custom field. */
	custom36?: string | null;
	/** The value of the prospect’s 37th custom field. */
	custom37?: string | null;
	/** The value of the prospect’s 38th custom field. */
	custom38?: string | null;
	/** The value of the prospect’s 39th custom field. */
	custom39?: string | null;
	/** The value of the prospect’s 40th custom field. */
	custom40?: string | null;
	/** The value of the prospect’s 41st custom field. */
	custom41?: string | null;
	/** The value of the prospect’s 42nd custom field. */
	custom42?: string | null;
	/** The value of the prospect’s 43rd custom field. */
	custom43?: string | null;
	/** The value of the prospect’s 44th custom field. */
	custom44?: string | null;
	/** The value of the prospect’s 45th custom field. */
	custom45?: string | null;
	/** The value of the prospect’s 46th custom field. */
	custom46?: string | null;
	/** The value of the prospect’s 47th custom field. */
	custom47?: string | null;
	/** The value of the prospect’s 48th custom field. */
	custom48?: string | null;
	/** The value of the prospect’s 49th custom field. */
	custom49?: string | null;
	/** The value of the prospect’s 50th custom field. */
	custom50?: string | null;
	/** The value of the prospect’s 51st custom field. */
	custom51?: string | null;
	/** The value of the prospect’s 52nd custom field. */
	custom52?: string | null;
	/** The value of the prospect’s 53rd custom field. */
	custom53?: string | null;
	/** The value of the prospect’s 54th custom field. */
	custom54?: string | null;
	/** The value of the prospect’s 55th custom field. */
	custom55?: string | null;
	/** The value of the prospect’s 56th custom field. */
	custom56?: string | null;
	/** The value of the prospect’s 57th custom field. */
	custom57?: string | null;
	/** The value of the prospect’s 58th custom field. */
	custom58?: string | null;
	/** The value of the prospect’s 59th custom field. */
	custom59?: string | null;
	/** The value of the prospect’s 60th custom field. */
	custom60?: string | null;
	/** The value of the prospect’s 61st custom field. */
	custom61?: string | null;
	/** The value of the prospect’s 62nd custom field. */
	custom62?: string | null;
	/** The value of the prospect’s 63rd custom field. */
	custom63?: string | null;
	/** The value of the prospect’s 64th custom field. */
	custom64?: string | null;
	/** The value of the prospect’s 65th custom field. */
	custom65?: string | null;
	/** The value of the prospect’s 66th custom field. */
	custom66?: string | null;
	/** The value of the prospect’s 67th custom field. */
	custom67?: string | null;
	/** The value of the prospect’s 68th custom field. */
	custom68?: string | null;
	/** The value of the prospect’s 69th custom field. */
	custom69?: string | null;
	/** The value of the prospect’s 70th custom field. */
	custom70?: string | null;
	/** The value of the prospect’s 71st custom field. */
	custom71?: string | null;
	/** The value of the prospect’s 72nd custom field. */
	custom72?: string | null;
	/** The value of the prospect’s 73rd custom field. */
	custom73?: string | null;
	/** The value of the prospect’s 74th custom field. */
	custom74?: string | null;
	/** The value of the prospect’s 75th custom field. */
	custom75?: string | null;
	/** The value of the prospect’s 76th custom field. */
	custom76?: string | null;
	/** The value of the prospect’s 77th custom field. */
	custom77?: string | null;
	/** The value of the prospect’s 78th custom field. */
	custom78?: string | null;
	/** The value of the prospect’s 79th custom field. */
	custom79?: string | null;
	/** The value of the prospect’s 80th custom field. */
	custom80?: string | null;
	/** The value of the prospect’s 81st custom field. */
	custom81?: string | null;
	/** The value of the prospect’s 82nd custom field. */
	custom82?: string | null;
	/** The value of the prospect’s 83rd custom field. */
	custom83?: string | null;
	/** The value of the prospect’s 84th custom field. */
	custom84?: string | null;
	/** The value of the prospect’s 85th custom field. */
	custom85?: string | null;
	/** The value of the prospect’s 86th custom field. */
	custom86?: string | null;
	/** The value of the prospect’s 87th custom field. */
	custom87?: string | null;
	/** The value of the prospect’s 88th custom field. */
	custom88?: string | null;
	/** The value of the prospect’s 89th custom field. */
	custom89?: string | null;
	/** The value of the prospect’s 90th custom field. */
	custom90?: string | null;
	/** The value of the prospect’s 91st custom field. */
	custom91?: string | null;
	/** The value of the prospect’s 92nd custom field. */
	custom92?: string | null;
	/** The value of the prospect’s 93rd custom field. */
	custom93?: string | null;
	/** The value of the prospect’s 94th custom field. */
	custom94?: string | null;
	/** The value of the prospect’s 95th custom field. */
	custom95?: string | null;
	/** The value of the prospect’s 96th custom field. */
	custom96?: string | null;
	/** The value of the prospect’s 97th custom field. */
	custom97?: string | null;
	/** The value of the prospect’s 98th custom field. */
	custom98?: string | null;
	/** The value of the prospect’s 99th custom field. */
	custom99?: string | null;
	/** The value of the prospect’s 100th custom field. */
	custom100?: string | null;
	/** The value of the prospect’s 101st custom field. */
	custom101?: string | null;
	/** The value of the prospect’s 102nd custom field. */
	custom102?: string | null;
	/** The value of the prospect’s 103rd custom field. */
	custom103?: string | null;
	/** The value of the prospect’s 104th custom field. */
	custom104?: string | null;
	/** The value of the prospect’s 105th custom field. */
	custom105?: string | null;
	/** The value of the prospect’s 106th custom field. */
	custom106?: string | null;
	/** The value of the prospect’s 107th custom field. */
	custom107?: string | null;
	/** The value of the prospect’s 108th custom field. */
	custom108?: string | null;
	/** The value of the prospect’s 109th custom field. */
	custom109?: string | null;
	/** The value of the prospect’s 110th custom field. */
	custom110?: string | null;
	/** The value of the prospect’s 111th custom field. */
	custom111?: string | null;
	/** The value of the prospect’s 112th custom field. */
	custom112?: string | null;
	/** The value of the prospect’s 113th custom field. */
	custom113?: string | null;
	/** The value of the prospect’s 114th custom field. */
	custom114?: string | null;
	/** The value of the prospect’s 115th custom field. */
	custom115?: string | null;
	/** The value of the prospect’s 116th custom field. */
	custom116?: string | null;
	/** The value of the prospect’s 117th custom field. */
	custom117?: string | null;
	/** The value of the prospect’s 118th custom field. */
	custom118?: string | null;
	/** The value of the prospect’s 119th custom field. */
	custom119?: string | null;
	/** The value of the prospect’s 120th custom field. */
	custom120?: string | null;
	/** The value of the prospect’s 121st custom field. */
	custom121?: string | null;
	/** The value of the prospect’s 122nd custom field. */
	custom122?: string | null;
	/** The value of the prospect’s 123rd custom field. */
	custom123?: string | null;
	/** The value of the prospect’s 124th custom field. */
	custom124?: string | null;
	/** The value of the prospect’s 125th custom field. */
	custom125?: string | null;
	/** The value of the prospect’s 126th custom field. */
	custom126?: string | null;
	/** The value of the prospect’s 127th custom field. */
	custom127?: string | null;
	/** The value of the prospect’s 128th custom field. */
	custom128?: string | null;
	/** The value of the prospect’s 129th custom field. */
	custom129?: string | null;
	/** The value of the prospect’s 130th custom field. */
	custom130?: string | null;
	/** The value of the prospect’s 131st custom field. */
	custom131?: string | null;
	/** The value of the prospect’s 132nd custom field. */
	custom132?: string | null;
	/** The value of the prospect’s 133rd custom field. */
	custom133?: string | null;
	/** The value of the prospect’s 134th custom field. */
	custom134?: string | null;
	/** The value of the prospect’s 135th custom field. */
	custom135?: string | null;
	/** The value of the prospect’s 136th custom field. */
	custom136?: string | null;
	/** The value of the prospect’s 137th custom field. */
	custom137?: string | null;
	/** The value of the prospect’s 138th custom field. */
	custom138?: string | null;
	/** The value of the prospect’s 139th custom field. */
	custom139?: string | null;
	/** The value of the prospect’s 140th custom field. */
	custom140?: string | null;
	/** The value of the prospect’s 141st custom field. */
	custom141?: string | null;
	/** The value of the prospect’s 142nd custom field. */
	custom142?: string | null;
	/** The value of the prospect’s 143rd custom field. */
	custom143?: string | null;
	/** The value of the prospect’s 144th custom field. */
	custom144?: string | null;
	/** The value of the prospect’s 145th custom field. */
	custom145?: string | null;
	/** The value of the prospect’s 146th custom field. */
	custom146?: string | null;
	/** The value of the prospect’s 147th custom field. */
	custom147?: string | null;
	/** The value of the prospect’s 148th custom field. */
	custom148?: string | null;
	/** The value of the prospect’s 149th custom field. */
	custom149?: string | null;
	/** The value of the prospect’s 150th custom field. */
	custom150?: string | null;
	/** The date the prospect was born. */
	dateOfBirth?: string | null;
	/** The degree(s) the prospect has received. */
	degree?: string | null;
	/** Whether the prospect is opted out of email, or opted out in general if granular opt-out is not enabled. */
	emailOptedOut?: boolean | null;
	/** A list of email addresses associated with the prospect. */
	emails?: Array<string> | null;
	/** A string ("opted_in", "opted_out", "null") that represents whether a prospect has opted into or out of emails. */
	emailsOptStatus?: 'opted_in' | 'opted_out' | 'null' | null;
	/** The name of the event the prospect was met at. */
	eventName?: string | null;
	/** A custom ID for the prospect, often referencing an ID in an external system. */
	externalId?: string | null;
	/** A custom owner for the prospect, often referencing an ownering in an external system. */
	externalOwner?: string | null;
	/** The source of the resource’s creation (e.g. "outreach-api"). */
	externalSource?: string | null;
	/** The prospect’s Facebook URL. */
	facebookUrl?: string | null;
	/** The first name of the prospect. */
	firstName?: string | null;
	/** The gender of the prospect. */
	gender?: string | null;
	/** The prospect’s GitHub URL. */
	githubUrl?: string | null;
	/** The prospect’s GitHub username. */
	githubUsername?: string | null;
	/** The prospect’s Google+ URL. */
	googlePlusUrl?: string | null;
	/** The graduation date of the prospect. */
	graduationDate?: string | null;
	/** A list of home phone numbers associated with the prospect. */
	homePhones?: Array<string> | null;
	/** The starting date of the prospect’s current job. */
	jobStartDate?: string | null;
	/** The last name of the prospect. */
	lastName?: string | null;
	/** The number of connections on the prospect’s LinkedIn profile. */
	linkedInConnections?: number | null;
	/** The prospect’s LinkedIn ID. */
	linkedInId?: string | null;
	/** The prospect’s LinkedIn URL. */
	linkedInUrl?: string | null;
	/** The middle name of the prospect. */
	middleName?: string | null;
	/** A list of mobile phone numbers associated with the prospect. */
	mobilePhones?: Array<string> | null;
	/** The nickname of the prospect. */
	nickname?: string | null;
	/** The occupation of the prospect (e.g. "Purchasing Manager"). */
	occupation?: string | null;
	/** A boolean value representing whether this prospect is currently opted out of all mailings. Set this value to true to opt out the prospect; the 'opted_out' timestamp will be updated to the time of the request. Set this value to false to revert the opt at and clear the opted out timestamp. */
	optedOut?: boolean | null;
	/** A list of other phone numbers associated with the prospect. */
	otherPhones?: Array<string> | null;
	/** A custom note field related to the prospect. */
	personalNote1?: string | null;
	/** A second note field related to the prospect. */
	personalNote2?: string | null;
	/** The preferred contact method for the prospect. */
	preferredContact?: string | null;
	/** The prospect’s Quora URL. */
	quoraUrl?: string | null;
	/** The primary geographic region of the prospect. */
	region?: string | null;
	/** The school(s) the prospect has attended. */
	school?: string | null;
	/** A custom score given to measure the quality of the lead. */
	score?: number | null;
	/** The ID of the sharing team associated with this object. Access is currently in beta. */
	sharingTeamId?: string | null;
	/** A custom source representing where the lead was first acquired. */
	source?: string | null;
	/** A description of the prospect’s specialties. */
	specialties?: string | null;
	/** The prospect’s StackOverflow ID. */
	stackOverflowId?: string | null;
	/** The prospect’s StackOverflow URL. */
	stackOverflowUrl?: string | null;
	/** A list of tag values associated with the account (e.g. ["Interested", "2017 Expo"]). */
	tags?: Array<string> | null;
	/** The prospect’s current timezone, preferably in the IANA format (e.g. "America/LosAngeles"). */
	timeZone?: string | null;
	/** The title of the prospect. */
	title?: string | null;
	/** The date a prospect was soft deleted. */
	trashedAt?: string | null;
	/** The prospect’s Twitter URL. */
	twitterUrl?: string | null;
	/** The prospect’s Twitter username. */
	twitterUsername?: string | null;
	/** A list of voip phone numbers associated with the prospect. */
	voipPhones?: Array<string> | null;
	/** The URL of the prospect’s website. */
	websiteUrl1?: string | null;
	/** The value of the prospect’s second website URL field. */
	websiteUrl2?: string | null;
	/** The value of the prospect’s third website URL field. */
	websiteUrl3?: string | null;
	/** A list of work phone numbers associated with the prospect. */
	workPhones?: Array<string> | null;
};

export type OutreachProspectNoteAttributesInputInput = {
	/** The text content of this prospect note. */
	message?: string | null;
	/** The context of this prospect note, one of {note,call,coffee,beer,meeting}. */
	noteType?: 'note' | 'call' | 'coffee' | 'beer' | 'meeting' | null;
	/** The rule used to associate the account note with an opportunity, one of {recent_created,recent_updated}. */
	opportunityAssociationRule?: 'recent_created' | 'recent_updated' | null;
	/** A boolean value indicating whether this prospect note is pinned. */
	pinned?: boolean | null;
};

export type OutreachProspectNoteRelationshipsInputInput = {
	/** The prospect this prospect note is related to. You can use only the attribute id to filter prospectNotes by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
};

export type OutreachProspectRelationshipsInputInput = {
	/** The prospect's associated account. You can use attributes id, customId, name, named and updatedAt to filter prospects by account (e.g. filter[account][id]=X). You can force a null return on unnamed account by adding in the request actionParams[withUnnamedAccount]=false. */
	account?: {
		data: {
			id?: number;
			type?: 'account';
		} | null;
	};
	/** The prospect's email addresses. Relationship emailAddresses cannot be used as a filter. */
	emailAddresses?: {
		data: Array<{
			id?: number;
			type?: 'emailAddress';
		}>;
	};
	/** The prospect's favorites. Relationship favorites cannot be used as a filter. */
	favorites?: {
		data: Array<{
			id?: number;
			type?: 'favorite';
		}>;
	};
	/** The opportunities associated with the prospect. Requires the Opportunities SKU to be enabled in order to have access. Please contact support@outreach.io for more assistance. You can use only the attribute id to filter prospects by opportunities (e.g. filter[opportunities][id]=X). */
	opportunities?: {
		data: Array<{
			id?: number;
			type?: 'opportunity';
		}>;
	};
	/** The roles that associate the prospect with opportunities. Relationship opportunityProspectRoles cannot be used as a filter. */
	opportunityProspectRoles?: {
		data: Array<{
			id?: number;
			type?: 'opportunityProspectRole';
		}>;
	};
	/** The owner of the prospect. You can use only the attribute id to filter prospects by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
	/** The persona of the prospect, if it has one. You can use only the attribute id to filter prospects by persona (e.g. filter[persona][id]=X). */
	persona?: {
		data: {
			id?: number;
			type?: 'persona';
		} | null;
	};
	/** The prospect's phone numbers Relationship phoneNumbers cannot be used as a filter. */
	phoneNumbers?: {
		data: Array<{
			id?: number;
			type?: 'phoneNumber';
		}>;
	};
	/** The stage the prospect is in. You can use attributes id and name to filter prospects by stage (e.g. filter[stage][id]=X). */
	stage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
};

export type OutreachPurchaseAttributesInputInput = {
	/** It tells you what type of currency we are using to purchase */
	currency?: string | null;
	/** The value of the purchases first custom field. */
	custom1?: string | null;
	/** The value of the purchases second custom field. */
	custom2?: string | null;
	/** The value of the purchases third custom field. */
	custom3?: string | null;
	/** The value of the purchases fourth custom field. */
	custom4?: string | null;
	/** The value of the purchases fifth custom field. */
	custom5?: string | null;
	/** The value of the purchases sixth custom field. */
	custom6?: string | null;
	/** The value of the purchases seventh custom field. */
	custom7?: string | null;
	/** The value of the purchases eight custom field. */
	custom8?: string | null;
	/** The value of the purchases ninth custom field. */
	custom9?: string | null;
	/** The value of the purchases 10th custom field. */
	custom10?: string | null;
	/** The value of the purchases 11th custom field. */
	custom11?: string | null;
	/** The value of the purchases 12th custom field. */
	custom12?: string | null;
	/** The value of the purchases 13th custom field. */
	custom13?: string | null;
	/** The value of the purchases 14th custom field. */
	custom14?: string | null;
	/** The value of the purchases 15th custom field. */
	custom15?: string | null;
	/** The value of the purchases 16th custom field. */
	custom16?: string | null;
	/** The value of the purchases 17th custom field. */
	custom17?: string | null;
	/** The value of the purchases 18th custom field. */
	custom18?: string | null;
	/** The value of the purchases 19th custom field. */
	custom19?: string | null;
	/** The value of the purchases 20th custom field. */
	custom20?: string | null;
	/** The value of the purchases 21st custom field. */
	custom21?: string | null;
	/** The value of the purchases 22nd custom field. */
	custom22?: string | null;
	/** The value of the purchases 23rd custom field. */
	custom23?: string | null;
	/** The value of the purchases 24th custom field. */
	custom24?: string | null;
	/** The value of the purchases 25th custom field. */
	custom25?: string | null;
	/** The value of the purchases 26th custom field. */
	custom26?: string | null;
	/** The value of the purchases 27th custom field. */
	custom27?: string | null;
	/** The value of the purchases 28th custom field. */
	custom28?: string | null;
	/** The value of the purchases 29th custom field. */
	custom29?: string | null;
	/** The value of the purchases 30th custom field. */
	custom30?: string | null;
	/** The value of the purchases 31st custom field. */
	custom31?: string | null;
	/** The value of the purchases 32nd custom field. */
	custom32?: string | null;
	/** The value of the purchases 33rd custom field. */
	custom33?: string | null;
	/** The value of the purchases 34th custom field. */
	custom34?: string | null;
	/** The value of the purchases 35th custom field. */
	custom35?: string | null;
	/** The value of the purchases 36th custom field. */
	custom36?: string | null;
	/** The value of the purchases 37th custom field. */
	custom37?: string | null;
	/** The value of the purchases 38th custom field. */
	custom38?: string | null;
	/** The value of the purchases 39th custom field. */
	custom39?: string | null;
	/** The value of the purchases 40th custom field. */
	custom40?: string | null;
	/** The value of the purchases 41st custom field. */
	custom41?: string | null;
	/** The value of the purchases 42nd custom field. */
	custom42?: string | null;
	/** The value of the purchases 43rd custom field. */
	custom43?: string | null;
	/** The value of the purchases 44th custom field. */
	custom44?: string | null;
	/** The value of the purchases 45th custom field. */
	custom45?: string | null;
	/** The value of the purchases 46th custom field. */
	custom46?: string | null;
	/** The value of the purchases 47th custom field. */
	custom47?: string | null;
	/** The value of the purchases 48th custom field. */
	custom48?: string | null;
	/** The value of the purchases 49th custom field. */
	custom49?: string | null;
	/** The value of the purchases 50th custom field. */
	custom50?: string | null;
	/** The value of the purchases 51st custom field. */
	custom51?: string | null;
	/** The value of the purchases 52nd custom field. */
	custom52?: string | null;
	/** The value of the purchases 53rd custom field. */
	custom53?: string | null;
	/** The value of the purchases 54th custom field. */
	custom54?: string | null;
	/** The value of the purchases 55th custom field. */
	custom55?: string | null;
	/** The value of the purchases 56th custom field. */
	custom56?: string | null;
	/** The value of the purchases 57th custom field. */
	custom57?: string | null;
	/** The value of the purchases 58th custom field. */
	custom58?: string | null;
	/** The value of the purchases 59th custom field. */
	custom59?: string | null;
	/** The value of the purchases 60th custom field. */
	custom60?: string | null;
	/** The value of the purchases 61st custom field. */
	custom61?: string | null;
	/** The value of the purchases 62nd custom field. */
	custom62?: string | null;
	/** The value of the purchases 63rd custom field. */
	custom63?: string | null;
	/** The value of the purchases 64th custom field. */
	custom64?: string | null;
	/** The value of the purchases 65th custom field. */
	custom65?: string | null;
	/** The value of the purchases 66th custom field. */
	custom66?: string | null;
	/** The value of the purchases 67th custom field. */
	custom67?: string | null;
	/** The value of the purchases 68th custom field. */
	custom68?: string | null;
	/** The value of the purchases 69th custom field. */
	custom69?: string | null;
	/** The value of the purchases 70th custom field. */
	custom70?: string | null;
	/** The value of the purchases 71st custom field. */
	custom71?: string | null;
	/** The value of the purchases 72nd custom field. */
	custom72?: string | null;
	/** The value of the purchases 73rd custom field. */
	custom73?: string | null;
	/** The value of the purchases 74th custom field. */
	custom74?: string | null;
	/** The value of the purchases 75th custom field. */
	custom75?: string | null;
	/** The value of the purchases 76th custom field. */
	custom76?: string | null;
	/** The value of the purchases 77th custom field. */
	custom77?: string | null;
	/** The value of the purchases 78th custom field. */
	custom78?: string | null;
	/** The value of the purchases 79th custom field. */
	custom79?: string | null;
	/** The value of the purchases 80th custom field. */
	custom80?: string | null;
	/** The value of the purchases 81st custom field. */
	custom81?: string | null;
	/** The value of the purchases 82nd custom field. */
	custom82?: string | null;
	/** The value of the purchases 83rd custom field. */
	custom83?: string | null;
	/** The value of the purchases 84th custom field. */
	custom84?: string | null;
	/** The value of the purchases 85th custom field. */
	custom85?: string | null;
	/** The value of the purchases 86th custom field. */
	custom86?: string | null;
	/** The value of the purchases 87th custom field. */
	custom87?: string | null;
	/** The value of the purchases 88th custom field. */
	custom88?: string | null;
	/** The value of the purchases 89th custom field. */
	custom89?: string | null;
	/** The value of the purchases 90th custom field. */
	custom90?: string | null;
	/** The value of the purchases 91st custom field. */
	custom91?: string | null;
	/** The value of the purchases 92nd custom field. */
	custom92?: string | null;
	/** The value of the purchases 93rd custom field. */
	custom93?: string | null;
	/** The value of the purchases 94th custom field. */
	custom94?: string | null;
	/** The value of the purchases 95th custom field. */
	custom95?: string | null;
	/** The value of the purchases 96th custom field. */
	custom96?: string | null;
	/** The value of the purchases 97th custom field. */
	custom97?: string | null;
	/** The value of the purchases 98th custom field. */
	custom98?: string | null;
	/** The value of the purchases 99th custom field. */
	custom99?: string | null;
	/** The value of the purchases 100th custom field. */
	custom100?: string | null;
	/** The value of the purchases 101st custom field. */
	custom101?: string | null;
	/** The value of the purchases 102nd custom field. */
	custom102?: string | null;
	/** The value of the purchases 103rd custom field. */
	custom103?: string | null;
	/** The value of the purchases 104th custom field. */
	custom104?: string | null;
	/** The value of the purchases 105th custom field. */
	custom105?: string | null;
	/** The value of the purchases 106th custom field. */
	custom106?: string | null;
	/** The value of the purchases 107th custom field. */
	custom107?: string | null;
	/** The value of the purchases 108th custom field. */
	custom108?: string | null;
	/** The value of the purchases 109th custom field. */
	custom109?: string | null;
	/** The value of the purchases 110th custom field. */
	custom110?: string | null;
	/** The value of the purchases 111th custom field. */
	custom111?: string | null;
	/** The value of the purchases 112th custom field. */
	custom112?: string | null;
	/** The value of the purchases 113th custom field. */
	custom113?: string | null;
	/** The value of the purchases 114th custom field. */
	custom114?: string | null;
	/** The value of the purchases 115th custom field. */
	custom115?: string | null;
	/** The value of the purchases 116th custom field. */
	custom116?: string | null;
	/** The value of the purchases 117th custom field. */
	custom117?: string | null;
	/** The value of the purchases 118th custom field. */
	custom118?: string | null;
	/** The value of the purchases 119th custom field. */
	custom119?: string | null;
	/** The value of the purchases 120th custom field. */
	custom120?: string | null;
	/** The value of the purchases 121st custom field. */
	custom121?: string | null;
	/** The value of the purchases 122nd custom field. */
	custom122?: string | null;
	/** The value of the purchases 123rd custom field. */
	custom123?: string | null;
	/** The value of the purchases 124th custom field. */
	custom124?: string | null;
	/** The value of the purchases 125th custom field. */
	custom125?: string | null;
	/** The value of the purchases 126th custom field. */
	custom126?: string | null;
	/** The value of the purchases 127th custom field. */
	custom127?: string | null;
	/** The value of the purchases 128th custom field. */
	custom128?: string | null;
	/** The value of the purchases 129th custom field. */
	custom129?: string | null;
	/** The value of the purchases 130th custom field. */
	custom130?: string | null;
	/** The value of the purchases 131st custom field. */
	custom131?: string | null;
	/** The value of the purchases 132nd custom field. */
	custom132?: string | null;
	/** The value of the purchases 133rd custom field. */
	custom133?: string | null;
	/** The value of the purchases 134th custom field. */
	custom134?: string | null;
	/** The value of the purchases 135th custom field. */
	custom135?: string | null;
	/** The value of the purchases 136th custom field. */
	custom136?: string | null;
	/** The value of the purchases 137th custom field. */
	custom137?: string | null;
	/** The value of the purchases 138th custom field. */
	custom138?: string | null;
	/** The value of the purchases 139th custom field. */
	custom139?: string | null;
	/** The value of the purchases 140th custom field. */
	custom140?: string | null;
	/** The value of the purchases 141st custom field. */
	custom141?: string | null;
	/** The value of the purchases 142nd custom field. */
	custom142?: string | null;
	/** The value of the purchases 143rd custom field. */
	custom143?: string | null;
	/** The value of the purchases 144th custom field. */
	custom144?: string | null;
	/** The value of the purchases 145th custom field. */
	custom145?: string | null;
	/** The value of the purchases 146th custom field. */
	custom146?: string | null;
	/** The value of the purchases 147th custom field. */
	custom147?: string | null;
	/** The value of the purchases 148th custom field. */
	custom148?: string | null;
	/** The value of the purchases 149th custom field. */
	custom149?: string | null;
	/** The value of the purchases 150th custom field. */
	custom150?: string | null;
	/** A description of the purchase. */
	description?: string | null;
	/** End Date of Contract. */
	endDate?: string | null;
	/** Net Potential within an Account. */
	potentialQuantity?: number | null;
	/** Net Potential Revenue within an Account. */
	potentialValue?: number | null;
	/** Contract seat as a % of potential. */
	saturation?: number | null;
	/** It tells how the purchase record was populated. Either is it manual or some API or some other source */
	source?: string | null;
	/** Start Date of Contract. */
	startDate?: string | null;
	/** A boolean value whether the product is active or not. */
	status?: boolean | null;
	/** Net Contracted Quantity (Always less than or equal to the potential) */
	totalQuantity?: number | null;
	/** Net Current Revenue Sold. */
	totalValue?: number | null;
};

export type OutreachPurchaseRelationshipsInputInput = {
	/** The associated account. You can use only the attribute id to filter purcahses by account id (e.g. filter[account][id]=X). */
	account?: {
		data: {
			id?: number;
			type?: 'account';
		} | null;
	};
	/** The owner of the purchase. You can use only the attribute id to filter purchases by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
	/** The associated product. You can use only the attribute id to filter purcahses by product id (e.g. filter[product][id]=X). */
	product?: {
		data: {
			id?: number;
			type?: 'product';
		} | null;
	};
};

export type OutreachRecipientAttributesInputInput = {
	/** Hash of email for recipient. */
	emailHash?: string | null;
	/** True when the recipient is the primary recipient. */
	primary?: boolean | null;
	/** The type of action for the communcation to the recipient. Must be one of 'bcc', 'cc', or 'to'. */
	recipientType?: 'bcc' | 'cc' | 'to' | null;
	/** The recipient contact information (i.e. email address) */
	value?: string | null;
};

export type OutreachRecipientRelationshipsInputInput = {
	/** The prospect entity relation. */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
	/** The user entity relation. */
	user?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachRoleAttributesInputInput = {
	/** The permanent, immutable identifier of the role. */
	externalId?: string | null;
	/** The name of the role (e.g. "Vice-President"). */
	name?: string | null;
};

export type OutreachRoleRelationshipsInputInput = {
	/** Roles are heirarchical. This is the parent of the current role. You can use only the attribute id to filter roles by parentRole (e.g. filter[parentRole][id]=X). */
	parentRole?: {
		data: {
			id?: number;
			type?: 'role';
		} | null;
	};
};

export type OutreachRulesetAttributesInputInput = {
	/** The amount of time in seconds after the sequence has completed before the "completedStage" will be applied to the Prospect. */
	applyCompletedStageIn?: number | null;
	/** A boolean value whether out-of-the-office Prospects will be automatically resumed. See "autoResumeOotoProspectsIn" and "autoResumeOotoProspectsExpiresIn" for more information. */
	autoResumeOotoProspects?: boolean | null;
	/** The maximum amount of time in seconds to wait before opted-out Prospect will be resumed. */
	autoResumeOotoProspectsExpiresIn?: number | null;
	/** The default amount of time in seconds to wait before opted-out Prospects will be resumed. */
	autoResumeOotoProspectsIn?: number | null;
	/** Determines if prospect can be added to sequences if they are opted out of calling. */
	callOptOutAction?: string | null;
	/** The number of email clicks needed before a call task will be automatically created. This feature will be disabled unless a value is set. */
	clicksNeededBeforeCallTaskCreated?: number | null;
	/** Determines if prospect can be added to sequences if they are opted out of emails. */
	emailOptOutAction?: string | null;
	/** A boolean value whether to include unsubscribe links within emails. */
	includeUnsubscribeLinks?: boolean | null;
	/** Determines if a prospect is marked as finished when a meeting is booked. */
	meetingBookedAction?: string | null;
	/** The minimum number of seconds that must elapse between when a Prospect was last contacted and when they may be added to a sequnce. This feature will be disabled unless a value is set. */
	minimumProspectTouchedInterval?: number | null;
	/** The name of the ruleset. */
	name?: string | null;
	/** A boolean value determining whether to use out of the office return date auto extraction. */
	ootoAutoExtractionEnabled?: boolean | null;
	/** The number of email opens needed before a call task will be automatically created. This feature will be disabled unless a value is set. */
	opensNeededBeforeCallTaskCreated?: number | null;
	/** A value determining whether a Prospect may be added to this Sequence multiple times or not. Permitted values include "allow", "disallow" (the default) and "only_if_inactive", which indicates that Prospects may be re-added to this sequence if their existing SequenceState is inactive. */
	permitDuplicateProspects?: string | null;
	/** A value determining whether Prospects may be added to multiple different Sequences. Permitted values include "all_sequences", "exclusive_sequences" and "none" (the default). If the value is "all_sequences", then Prospects may only be added if they are not active in any other Sequence; likewise,… */
	sequenceExclusivity?: 'all_sequences' | 'exclusive_sequences' | 'none' | null;
	/** Determines if prospect can be added to sequences if they are opted out of SMS. */
	smsOptOutAction?: string | null;
	/** Determines if a prospect is marked as finished when a text message is received */
	smsReceivedAction?: string | null;
	/** A boolean value determining whether to allow users to customize step templates when adding to sequence. */
	stepOverridesEnabled?: boolean | null;
};

export type OutreachRulesetRelationshipsInputInput = {
	/** The stage to assign to the prospect when a mailing in this sequence bounces. You can use only the attribute id to filter rulesets by bouncedStage (e.g. filter[bouncedStage][id]=X). */
	bouncedStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
	/** The task priority to use when creating call tasks based on mail opens. You can use only the attribute id to filter rulesets by callTaskPriorityFromOpens (e.g. filter[callTaskPriorityFromOpens][id]=X). */
	callTaskPriority?: {
		data: {
			id?: number;
			type?: 'taskPriority';
		} | null;
	};
	/** The task priority to use when creating call tasks based on mail clicks. You can use only the attribute id to filter rulesets by callTaskPriorityFromClicks (e.g. filter[callTaskPriorityFromClicks][id]=X). */
	callTaskPriorityFromClicks?: {
		data: {
			id?: number;
			type?: 'taskPriority';
		} | null;
	};
	/** The task priority to use when creating call tasks based on mail opens. You can use only the attribute id to filter rulesets by callTaskPriorityFromOpens (e.g. filter[callTaskPriorityFromOpens][id]=X). */
	callTaskPriorityFromOpens?: {
		data: {
			id?: number;
			type?: 'taskPriority';
		} | null;
	};
	/** The stage to assign to the prospect when this sequence completes. You can use only the attribute id to filter rulesets by completedStage (e.g. filter[completedStage][id]=X). */
	completedStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
	/** The stage to assign to the prospect when a mailing in this sequence is delivered. You can use only the attribute id to filter rulesets by deliveredStage (e.g. filter[deliveredStage][id]=X). */
	deliveredStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
	/** The stage to assign to the prospect when this sequence finishes. You can use only the attribute id to filter rulesets by finishedStage (e.g. filter[finishedStage][id]=X). */
	finishedStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
	/** The stage to assign to the prospect when they opt out of this sequence. You can use only the attribute id to filter rulesets by optedOutStage (e.g. filter[optedOutStage][id]=X). */
	optedOutStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
	/** The owner of the ruleset. You can use only the attribute id to filter rulesets by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
	/** The stage to assign to the prospect when a mailing in this sequence is replied to. You can use only the attribute id to filter rulesets by repliedStage (e.g. filter[repliedStage][id]=X). */
	repliedStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
	/** The stage to assign to the prospect when this sequence starts. You can use only the attribute id to filter rulesets by startedStage (e.g. filter[startedStage][id]=X). */
	startedStage?: {
		data: {
			id?: number;
			type?: 'stage';
		} | null;
	};
};

export type OutreachSequenceAttributesInputInput = {
	/** A custom description for the sequence. */
	description?: string | null;
	/** Deprecated. This boolean value exists only to maintain backward compatibility and primaryReplyAction should be used instead. True if primaryReplyAction is "finish", false otherwise. */
	finishOnReply?: boolean | null;
	/** The maximum number of prospects that can be associated with the sequence. Only applies if the sequence type is "date". */
	maxActivations?: number | null;
	/** The name or the sequence. */
	name?: string | null;
	/** The action to take when the primary prospect replies. Must be one of "finish", "continue", or "pause". */
	primaryReplyAction?: 'finish' | 'continue' | 'pause' | null;
	/** The duration in seconds to pause for (before automatically finishing) after a reply from the primary prospect if the primaryReplyAction is "pause". */
	primaryReplyPauseDuration?: number | null;
	/** The sales engagement type of the sequence. */
	salesMotion?: string | null;
	/** The schedule interval type must be either "calendar" or "schedule" */
	scheduleIntervalType?: 'calendar' | 'schedule' | null;
	/** The action to take when someone other than the primary prospect replies. Must be one of "finish", "continue", or "pause". */
	secondaryReplyAction?: 'finish' | 'continue' | 'pause' | null;
	/** The duration in seconds to pause for (before automatically finishing) after a reply from anyone other than the primary prospect if the secondaryReplyAction is "pause". */
	secondaryReplyPauseDuration?: number | null;
	/** The sequence type must be either "date" or "interval". */
	sequenceType?: 'date' | 'interval' | null;
	/** The sequence share type must be either "private", "read_only" or "shared". */
	shareType?: 'private' | 'read_only' | 'shared' | null;
	/** A list of tag values associated with the sequence (e.g. ["Tier 1", "Inbound Leads"]) */
	tags?: Array<string> | null;
	/** The maximum number of associated sequence states per user that can be active at a one time. */
	throttleCapacity?: number | null;
	/** The maximum number of associated sequence states per user that can be added to the sequence each day. */
	throttleMaxAddsPerDay?: number | null;
	/** A boolean value determining whether the throttling of sequence states is paused or not. */
	throttlePaused?: boolean | null;
	/** A boolean value determining whether prospect opt out preferences are respected. Intended only for non-marketing sequences. */
	transactional?: boolean | null;
};

export type OutreachSequenceRelationshipsInputInput = {
	/** The owner of the sequence. You can use attributes id, email, firstName and lastName to filter sequences by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
	/** The associated ruleset. You can use only the attribute id to filter sequences by ruleset (e.g. filter[ruleset][id]=X). */
	ruleset?: {
		data: {
			id?: number;
			type?: 'ruleset';
		} | null;
	};
	/** The associated sequence steps. You can use only the attribute id to filter sequences by sequenceSteps (e.g. filter[sequenceSteps][id]=X). */
	sequenceSteps?: {
		data: Array<{
			id?: number;
			type?: 'sequenceStep';
		}>;
	};
};

export type OutreachSequenceStateAttributesInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachSequenceStateRelationshipsInputInput = {
	/** The mailbox to use for mailing steps. You can use attributes id and email to filter sequenceStates by mailbox (e.g. filter[mailbox][id]=X). */
	mailbox?: {
		data: {
			id?: number;
			type?: 'mailbox';
		} | null;
	};
	/** The primary prospect this sequence state is targeting. You can use attributes id and emails to filter sequenceStates by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data: {
			id?: number;
			type?: 'prospect';
		} | null;
	};
	/** The sequence this prospect is engaged in. You can use any filterable attribute of sequence. */
	sequence?: {
		data: {
			id?: number;
			type?: 'sequence';
		} | null;
	};
};

export type OutreachSequenceStepAttributesInputInput = {
	/** The date this step will activate; only applicable to date-based sequences. */
	date?: string | null;
	/** The interval (in seconds) until this step will activate; only applicable to interval-based sequences. */
	interval?: number | null;
	/** The step’s display order within its sequence. */
	order?: number | null;
	/** The step’s type; must be "auto_email", "manual_email", "call" or "task". */
	stepType?: 'auto_email' | 'manual_email' | 'call' | 'task' | null;
	/** The optional interval (in seconds) from when tasks created by this sequence step are overdue until they are automatically skipped. */
	taskAutoskipDelay?: number | null;
	/** An optional note to associate with created tasks. */
	taskNote?: string | null;
};

export type OutreachSequenceStepRelationshipsInputInput = {
	/** The default call purpose associated with the sequence step. You can use only the attribute id to filter sequenceSteps by callPurpose (e.g. filter[callPurpose][id]=X). */
	callPurpose?: {
		data: {
			id?: number;
			type?: 'callPurpose';
		} | null;
	};
	/** The associated sequence. You can use attributes id, enabledAt and name to filter sequenceSteps by sequence (e.g. filter[sequence][id]=X). */
	sequence?: {
		data: {
			id?: number;
			type?: 'sequence';
		} | null;
	};
	/** The associated task priority. You can use only the attribute id to filter sequenceSteps by taskPriority (e.g. filter[taskPriority][id]=X). */
	taskPriority?: {
		data: {
			id?: number;
			type?: 'taskPriority';
		} | null;
	};
};

export type OutreachSequenceTemplateAttributesInputInput = {
	/** Boolean indicating if the sequence template should be a reply email or a new thread. */
	isReply?: boolean | null;
};

export type OutreachSequenceTemplateRelationshipsInputInput = {
	/** The sequence step that uses the sequence template. You can use any filterable attribute of sequenceStep. */
	sequenceStep?: {
		data: {
			id?: number;
			type?: 'sequenceStep';
		} | null;
	};
	/** The template used for this sequence template. You can use only the attribute id to filter sequenceTemplates by template (e.g. filter[template][id]=X). */
	template?: {
		data: {
			id?: number;
			type?: 'template';
		} | null;
	};
};

export type OutreachSnippetAttributesInputInput = {
	/** The HTML of the snippet. */
	bodyHtml?: string | null;
	/** The name of the snippet. */
	name?: string | null;
	/** The permissions for sharing the snippet; must be "private" or "shared." */
	shareType?: string | null;
	/** A list of tags associated with the snippet (e.g. ["Useful", "Prospecting"]). */
	tags?: Array<string> | null;
};

export type OutreachSnippetRelationshipsInputInput = {
	/** The content categories (collections) of the snippet. You can use only the attribute id to filter snippets by contentCategoryMemberships (e.g. filter[contentCategoryMemberships][id]=X). */
	contentCategoryMemberships?: {
		data: Array<{
			id?: number;
			type?: 'contentCategoryMembership';
		}>;
	};
	/** The owner of the snippet. You can use only the attribute id to filter snippets by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachStageAttributesInputInput = {
	/** The color the stage label will be highlighted in the interface, specified as a hexidecimal value (e.g. "#5951ff"). */
	color?: string | null;
	/** The name of the stage (e.g. "Qualified Lead"). */
	name?: string | null;
	/** The stage's display order within the collection. */
	order?: number | null;
};

export type OutreachStageRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachTaskAttributesInputInput = {
	/** The action type of the task. Can be 'action_item', 'call', 'email', or 'in_person'. */
	action?: 'action_item' | 'call' | 'email' | 'in_person' | null;
	/** The optional date and time when the task will automatically be skipped. Tasks with an empty autoskip_at will never be autoskipped. */
	autoskipAt?: string | null;
	/** The date and time the task is due. */
	dueAt?: string | null;
	/** An optional note for the task. */
	note?: string | null;
	/** The optional opportunity rule associated with the task. Can be 'recent_created', 'recent_updated', 'noop'. */
	opportunityAssociation?: 'recent_created' | 'recent_updated' | 'noop' | null;
};

export type OutreachTaskDispositionAttributesInputInput = {
	/** The disposition’s name (e.g. "Initial Contact"). */
	name?: string | null;
	/** The disposition’s display order within the collection. */
	order?: number | null;
	/** The disposition’s task type (e.g. "Meeting in Person"). */
	taskType?: string | null;
	/** The disposition’s value. */
	value?: string | null;
};

export type OutreachTaskDispositionRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachTaskPurposeAttributesInputInput = {
	/** The purpose’s name (e.g. "Initial Contact"). */
	name?: string | null;
	/** The purpose’s display order within the collection. */
	order?: number | null;
	/** The purpose’s task type (e.g. "Meeting in Person"). */
	taskType?: string | null;
};

export type OutreachTaskPurposeRelationshipsInputInput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachTaskRelationshipsInputInput = {
	/** The owner of this task. You can use attributes id, email and firstName to filter tasks by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
	/** The task's subject, either an account or prospect. Relationship subject cannot be used as a filter. */
	subject?: {
		data: {
			id?: number;
			type?: 'account' | 'opportunity' | 'prospect';
		} | null;
	};
	/** The associated task disposition. */
	taskDisposition?: {
		data: {
			id?: number;
			type?: 'taskDisposition';
		} | null;
	};
	/** The associated task priority. You can use attributes id and name to filter tasks by taskPriority (e.g. filter[taskPriority][id]=X). */
	taskPriority?: {
		data: {
			id?: number;
			type?: 'taskPriority';
		} | null;
	};
	/** The associated task purpose. */
	taskPurpose?: {
		data: {
			id?: number;
			type?: 'taskPurpose';
		} | null;
	};
};

export type OutreachTeamAttributesInputInput = {
	/** The color used to label and highlight the team. */
	color?: string | null;
	/** The name of the team (e.g. "SDRs"). */
	name?: string | null;
	/** The ID from the SCIM provisioning service used to create the team. */
	scimExternalId?: string | null;
	/** The name of the SCIM provisioning source used to create the team. */
	scimSource?: string | null;
};

export type OutreachTeamRelationshipsInputInput = {
	/** The content categories that are assigned to the team. Relationship contentCategories cannot be used as a filter. */
	contentCategories?: {
		data: Array<{
			id?: number;
			type?: 'contentCategory';
		}>;
	};
	/** The users associated with the team. You can use only the attribute id to filter teams by users (e.g. filter[users][id]=X). */
	users?: {
		data: Array<{
			id?: number;
			type?: 'user';
		}>;
	};
};

export type OutreachTemplateAttributesInputInput = {
	/** Boolean value indicating if the template has been archived. */
	archived?: boolean | null;
	/** A list of default person and email address pairs to receive this template in the "bcc" field (e.g. [Billy Bob `<billy.bob@seattle.city>`]) */
	bccRecipients?: Array<string> | null;
	/** The body HTML of the template. */
	bodyHtml?: string | null;
	/** A list of default person and email address pairs to receive this template in the "cc" field (e.g. [Billy Bob `<billy.bob@seattle.city>`]) */
	ccRecipients?: Array<string> | null;
	/** The name of the template. */
	name?: string | null;
	/** The share type must be one of "read_only," "private," or "shared". */
	shareType?: 'read_only' | 'private' | 'shared' | null;
	/** The subject line for the email to be sent. */
	subject?: string | null;
	/** A list of tag values associated with the template (e.g. ["Sequencing", "Quick Response"]). */
	tags?: Array<string> | null;
	/** A list of default person and email address pairs to receive this template in the "to" field (e.g. ["Billy Bob <billy.bob@seattle.city>"]) */
	toRecipients?: Array<string> | null;
	/** Boolean value indicating if link tracking is on for the template. */
	trackLinks?: boolean | null;
	/** Boolean value indicating if open tracking is on for the template. */
	trackOpens?: boolean | null;
};

export type OutreachTemplateRelationshipsInputInput = {
	/** The content cateogories with which this template is associated. Relationship contentCategoryMemberships cannot be used as a filter. */
	contentCategoryMemberships?: {
		data: Array<{
			id?: number;
			type?: 'contentCategoryMembership';
		}>;
	};
	/** The owner of the template. You can use only the attribute id to filter templates by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachUserAttributesInputInput = {
	/** The default smart view to load on the account index view. */
	accountsViewId?: number | null;
	/** A boolean value whether the user's activity notifications are disabled. */
	activityNotificationsDisabled?: boolean | null;
	/** A boolean value whether the user's bounce warning emails are enabled. */
	bounceWarningEmailEnabled?: boolean | null;
	/** The telephone number of the user's outbound bridge phone. */
	bridgePhone?: string | null;
	/** The extension number of the user's outbound bridge phone. */
	bridgePhoneExtension?: string | null;
	/** The default smart view to load on the calls view. */
	callsViewId?: number | null;
	/** The user's preferred default tab to open when in task flow. */
	controlledTabDefault?: string | null;
	/** The value of the user's first custom field. */
	custom1?: string | null;
	/** The value of the user's second custom field. */
	custom2?: string | null;
	/** The value of the user's third custom field. */
	custom3?: string | null;
	/** The value of the user's fourth custom field. */
	custom4?: string | null;
	/** The value of the user's fifth custom field. */
	custom5?: string | null;
	/** A boolean value whether the user's daily digest emails are enabled. */
	dailyDigestEmailEnabled?: boolean | null;
	/** The id of the default ruleset assigned to the user. */
	defaultRulesetId?: number | null;
	/** A collection of the user's work roles. */
	duties?: Record<string, OutreachJsonValue> | null;
	/** The email address of the user. Cannot be updated via the API. */
	email?: string | null;
	/** A boolean value whether the user has voice recordings enabled. */
	enableVoiceRecordings?: boolean | null;
	/** A boolean value whether the user has engagement emails enabled. */
	engagementEmailsEnabled?: boolean | null;
	/** The first name of the user. */
	firstName?: string | null;
	/** The telephone number of the user's inbound bridge phone. */
	inboundBridgePhone?: string | null;
	/** The extension number of the user's inbound bridge phone. */
	inboundBridgePhoneExtension?: string | null;
	/** The behavior of inbound calls. Must be either "inbound_bridge" or "inbound_voicemail". */
	inboundCallBehavior?: 'inbound_bridge' | 'inbound_voicemail' | null;
	/** The user's type of telephone for inbound calls. Must be either "bridge", "voip" or "bridge_and_voip". */
	inboundPhoneType?: 'bridge' | 'voip' | 'bridge_and_voip' | null;
	/** The message for inbound voicemails (e.g. "Please leave a message and I will get back to you as soon I can"). */
	inboundVoicemailCustomMessageText?: string | null;
	/** The gender of the voice that reads the voicemail message. Must be either "man" or "woman". */
	inboundVoicemailMessageTextVoice?: 'man' | 'woman' | null;
	/** The type of inbound voicemail to use. Must be either "automated", "recorded", or "off". */
	inboundVoicemailPromptType?: 'automated' | 'recorded' | 'off' | null;
	/** The name of the job role (e.g. "SDR"). */
	jobRoleByName?: string | null;
	/** The default smart view to load on the kaia recordings view. */
	kaiaRecordingsViewId?: number | null;
	/** Whether to keep the user's bridge phone connected in-between outbound calls. */
	keepBridgePhoneConnected?: boolean | null;
	/** The last name of the user. */
	lastName?: string | null;
	/** A boolean value whether the user is locked out of the application. */
	locked?: boolean | null;
	/** A boolean value whether the user's mailbox error emails are enabled. */
	mailboxErrorEmailEnabled?: boolean | null;
	/** A boolean value whether the user's meeting engagement notifications are enabled. */
	meetingEngagementNotificationEnabled?: boolean | null;
	/** A boolean value whether the user's notifications are enabled. */
	notificationsEnabled?: boolean | null;
	/** A boolean value indicating if phone calls will launch a call from Outreach (Salesforce, Github, Gmail, LinkedIn, and Twitter). */
	oceClickToDialEverywhere?: boolean | null;
	/** A boolean value indicating whether the Outreach Gmail toolbar is enabled. */
	oceGmailToolbar?: boolean | null;
	/** The user's current email tracking settings when using Outreach Everywhere with GMail. */
	oceGmailTrackingState?: string | null;
	/** A boolean value indicating if emails are enabled in Outreach Everywhere with Salesforce. */
	oceSalesforceEmailDecorating?: boolean | null;
	/** A boolean value indicating if phone calls are enabled in Outreach Everywhere with Salesforce. */
	oceSalesforcePhoneDecorating?: boolean | null;
	/** A boolean value indicating whether Outreach Everywhere universal task flow is enabled. */
	oceUniversalTaskFlow?: boolean | null;
	/** A boolean value indicating whether Outreach Everywhere window mode is enabled. */
	oceWindowMode?: boolean | null;
	/** The default smart view to load on the opportunity index view. */
	opportunitiesViewId?: number | null;
	/** The country code of the user's phone. */
	phoneCountryCode?: string | null;
	/** The telephone number of the user's phone. */
	phoneNumber?: string | null;
	/** The user's type of telephone for outbound calls. Must be either "bridge" or "voip". */
	phoneType?: 'bridge' | 'voip' | null;
	/** A boolean value whether the user's plugin related error notifications are enabled. */
	pluginAlertNotificationEnabled?: boolean | null;
	/** A string that represents Twilio data center used to connect to Twilio. */
	preferredVoiceRegion?: string | null;
	/** A boolean value whether the user prefers that a voice call comes from a local phone number. */
	prefersLocalPresence?: boolean | null;
	/** The default smart view to load on the prospect index view. */
	prospectsViewId?: number | null;
	/** The default smart view to load on the team performance reports view. */
	reportsTeamPerfViewId?: number | null;
	/** The default smart view to load on the reports view. */
	reportsViewId?: number | null;
	/** The ID from the SCIM provisioning service used to create the user. */
	scimExternalId?: string | null;
	/** The name of the SCIM provisioning source used to create the user. */
	scimSource?: string | null;
	/** A boolean value whether the user's sender notifications are excluded. */
	senderNotificationsExcluded?: boolean | null;
	/** The default smart view to load on the tasks index view. */
	tasksViewId?: number | null;
	/** The default smart view to load on the teams index view. */
	teamsViewId?: number | null;
	/** A boolean value whether to send the user email notifications when a text message is missed. */
	textingEmailNotifications?: boolean | null;
	/** The user's job title (e.g. "Staff Accountant"). */
	title?: string | null;
	/** A boolean value whether the user's unknown reply emails are enabled. */
	unknownReplyEmailEnabled?: boolean | null;
	/** A reader friendly unique identifier of the user. */
	username?: string | null;
	/** The default smart view to load on the users index view. */
	usersViewId?: number | null;
	/** A boolean value whether the user's voicemail notifications are enabled. */
	voicemailNotificationEnabled?: boolean | null;
	/** A boolean value whether the user's weekly digest email are enabled. */
	weeklyDigestEmailEnabled?: boolean | null;
};

export type OutreachUserRelationshipsInputInput = {
	/** The groupings of sequences, snippets and templates that this user has access to. Relationship contentCategories cannot be used as a filter. */
	contentCategories?: {
		data: Array<{
			id?: number;
			type?: 'contentCategory';
		}>;
	};
	/** The default mailbox associated with the user. Relationship mailbox cannot be used as a filter. */
	mailbox?: {
		data: {
			id?: number;
			type?: 'mailbox';
		} | null;
	};
	/** All mailboxes associated with the user. Relationship mailboxes cannot be used as a filter. */
	mailboxes?: {
		data: Array<{
			id?: number;
			type?: 'mailbox';
		}>;
	};
	/** The user's profile in Outreach. You can use only the attribute id to filter users by profile (e.g. filter[profile][id]=X). */
	profile?: {
		data: {
			id?: number;
			type?: 'profile';
		} | null;
	};
	/** Recipients that will be included by default in all emails composed by user. Relationship recipients cannot be used as a filter. */
	recipients?: {
		data: Array<{
			id?: number;
			type?: 'recipient';
		}>;
	};
	/** The role associated with the user. You can use only the attribute id to filter users by role (e.g. filter[role][id]=X). */
	role?: {
		data: {
			id?: number;
			type?: 'role';
		} | null;
	};
	/** The teams the user belongs to. You can use only the attribute id to filter users by teams (e.g. filter[teams][id]=X). */
	teams?: {
		data: Array<{
			id?: number;
			type?: 'team';
		}>;
	};
};

export type OutreachWebhookAttributesInputInput = {
	/** The action that will trigger this webhook (e.g. "*", "created", "updated", "destroyed"). Webhooks will only execute if both the action and resource match. */
	action?: string | null;
	/** A boolean value indicating whether the webhook is active. */
	active?: boolean | null;
	/** Format of the body data sent when the webhook makes a request. Valid values are 1 or 2. */
	payloadVersion?: 1 | 2 | null;
	/** The resource that will trigger this webhook (e.g. "*", "prospect", "sequenceState"). Webhooks will only execute if both the action and resource match. */
	resource?: string | null;
	/** The URL where the webhook will route its POST HTTP request. */
	url?: string | null;
};

export type OutreachWebhookRelationshipsInputInput = {
	/** The authorizer of the webhook. The webhook will not deliver results if the authorizer does not have permission to read the resource being returned. Relationship authorizer cannot be used as a filter. */
	authorizer?: {
		data: {
			id?: number;
			type?: 'user';
		} | null;
	};
};

export type OutreachAccountAttributesOutput = {
	/** Define the annual revenue range */
	annualRevenueRange?: string | null;
	/** A custom score given to measure the quality of the account. */
	buyerIntentScore?: number | null;
	/** A description of the company’s type (e.g. "Public Company"). */
	companyType?: string | null;
	/** The date and time the account was created. */
	createdAt?: string | null;
	/** The value of the account’s first custom field. */
	custom1?: string | null;
	/** The value of the account’s second custom field. */
	custom2?: string | null;
	/** The value of the account’s third custom field. */
	custom3?: string | null;
	/** The value of the account’s fourth custom field. */
	custom4?: string | null;
	/** The value of the account’s fifth custom field. */
	custom5?: string | null;
	/** The value of the account’s sixth custom field. */
	custom6?: string | null;
	/** The value of the account’s seventh custom field. */
	custom7?: string | null;
	/** The value of the account’s eight custom field. */
	custom8?: string | null;
	/** The value of the account’s ninth custom field. */
	custom9?: string | null;
	/** The value of the account’s 10th custom field. */
	custom10?: string | null;
	/** The value of the account’s 11th custom field. */
	custom11?: string | null;
	/** The value of the account’s 12th custom field. */
	custom12?: string | null;
	/** The value of the account’s 13th custom field. */
	custom13?: string | null;
	/** The value of the account’s 14th custom field. */
	custom14?: string | null;
	/** The value of the account’s 15th custom field. */
	custom15?: string | null;
	/** The value of the account’s 16th custom field. */
	custom16?: string | null;
	/** The value of the account’s 17th custom field. */
	custom17?: string | null;
	/** The value of the account’s 18th custom field. */
	custom18?: string | null;
	/** The value of the account’s 19th custom field. */
	custom19?: string | null;
	/** The value of the account’s 20th custom field. */
	custom20?: string | null;
	/** The value of the account’s 21st custom field. */
	custom21?: string | null;
	/** The value of the account’s 22nd custom field. */
	custom22?: string | null;
	/** The value of the account’s 23rd custom field. */
	custom23?: string | null;
	/** The value of the account’s 24th custom field. */
	custom24?: string | null;
	/** The value of the account’s 25th custom field. */
	custom25?: string | null;
	/** The value of the account’s 26th custom field. */
	custom26?: string | null;
	/** The value of the account’s 27th custom field. */
	custom27?: string | null;
	/** The value of the account’s 28th custom field. */
	custom28?: string | null;
	/** The value of the account’s 29th custom field. */
	custom29?: string | null;
	/** The value of the account’s 30th custom field. */
	custom30?: string | null;
	/** The value of the account’s 31st custom field. */
	custom31?: string | null;
	/** The value of the account’s 32nd custom field. */
	custom32?: string | null;
	/** The value of the account’s 33rd custom field. */
	custom33?: string | null;
	/** The value of the account’s 34th custom field. */
	custom34?: string | null;
	/** The value of the account’s 35th custom field. */
	custom35?: string | null;
	/** The value of the account's 36th custom field. */
	custom36?: string | null;
	/** The value of the account's 37th custom field. */
	custom37?: string | null;
	/** The value of the account's 38th custom field. */
	custom38?: string | null;
	/** The value of the account's 39th custom field. */
	custom39?: string | null;
	/** The value of the account's 40th custom field. */
	custom40?: string | null;
	/** The value of the account's 41st custom field. */
	custom41?: string | null;
	/** The value of the account's 42nd custom field. */
	custom42?: string | null;
	/** The value of the account's 43rd custom field. */
	custom43?: string | null;
	/** The value of the account's 44th custom field. */
	custom44?: string | null;
	/** The value of the account's 45th custom field. */
	custom45?: string | null;
	/** The value of the account's 46th custom field. */
	custom46?: string | null;
	/** The value of the account's 47th custom field. */
	custom47?: string | null;
	/** The value of the account's 48th custom field. */
	custom48?: string | null;
	/** The value of the account's 49th custom field. */
	custom49?: string | null;
	/** The value of the account's 50th custom field. */
	custom50?: string | null;
	/** The value of the account's 51st custom field. */
	custom51?: string | null;
	/** The value of the account's 52nd custom field. */
	custom52?: string | null;
	/** The value of the account's 53rd custom field. */
	custom53?: string | null;
	/** The value of the account's 54th custom field. */
	custom54?: string | null;
	/** The value of the account's 55th custom field. */
	custom55?: string | null;
	/** The value of the account's 56th custom field. */
	custom56?: string | null;
	/** The value of the account's 57th custom field. */
	custom57?: string | null;
	/** The value of the account's 58th custom field. */
	custom58?: string | null;
	/** The value of the account's 59th custom field. */
	custom59?: string | null;
	/** The value of the account's 60th custom field. */
	custom60?: string | null;
	/** The value of the account's 61st custom field. */
	custom61?: string | null;
	/** The value of the account's 62nd custom field. */
	custom62?: string | null;
	/** The value of the account's 63rd custom field. */
	custom63?: string | null;
	/** The value of the account's 64th custom field. */
	custom64?: string | null;
	/** The value of the account's 65th custom field. */
	custom65?: string | null;
	/** The value of the account's 66th custom field. */
	custom66?: string | null;
	/** The value of the account's 67th custom field. */
	custom67?: string | null;
	/** The value of the account's 68th custom field. */
	custom68?: string | null;
	/** The value of the account's 69th custom field. */
	custom69?: string | null;
	/** The value of the account's 70th custom field. */
	custom70?: string | null;
	/** The value of the account's 71st custom field. */
	custom71?: string | null;
	/** The value of the account's 72nd custom field. */
	custom72?: string | null;
	/** The value of the account's 73rd custom field. */
	custom73?: string | null;
	/** The value of the account's 74th custom field. */
	custom74?: string | null;
	/** The value of the account's 75th custom field. */
	custom75?: string | null;
	/** The value of the account's 76th custom field. */
	custom76?: string | null;
	/** The value of the account's 77th custom field. */
	custom77?: string | null;
	/** The value of the account's 78th custom field. */
	custom78?: string | null;
	/** The value of the account's 79th custom field. */
	custom79?: string | null;
	/** The value of the account's 80th custom field. */
	custom80?: string | null;
	/** The value of the account's 81st custom field. */
	custom81?: string | null;
	/** The value of the account's 82nd custom field. */
	custom82?: string | null;
	/** The value of the account's 83rd custom field. */
	custom83?: string | null;
	/** The value of the account's 84th custom field. */
	custom84?: string | null;
	/** The value of the account's 85th custom field. */
	custom85?: string | null;
	/** The value of the account's 86th custom field. */
	custom86?: string | null;
	/** The value of the account's 87th custom field. */
	custom87?: string | null;
	/** The value of the account's 88th custom field. */
	custom88?: string | null;
	/** The value of the account's 89th custom field. */
	custom89?: string | null;
	/** The value of the account's 90th custom field. */
	custom90?: string | null;
	/** The value of the account's 91st custom field. */
	custom91?: string | null;
	/** The value of the account's 92nd custom field. */
	custom92?: string | null;
	/** The value of the account's 93rd custom field. */
	custom93?: string | null;
	/** The value of the account's 94th custom field. */
	custom94?: string | null;
	/** The value of the account's 95th custom field. */
	custom95?: string | null;
	/** The value of the account's 96th custom field. */
	custom96?: string | null;
	/** The value of the account's 97th custom field. */
	custom97?: string | null;
	/** The value of the account's 98th custom field. */
	custom98?: string | null;
	/** The value of the account's 99th custom field. */
	custom99?: string | null;
	/** The value of the account’s 100th custom field. */
	custom100?: string | null;
	/** The value of the account’s 101st custom field. */
	custom101?: string | null;
	/** The value of the account’s 102nd custom field. */
	custom102?: string | null;
	/** The value of the account’s 103rd custom field. */
	custom103?: string | null;
	/** The value of the account’s 104th custom field. */
	custom104?: string | null;
	/** The value of the account’s 105th custom field. */
	custom105?: string | null;
	/** The value of the account’s 106th custom field. */
	custom106?: string | null;
	/** The value of the account’s 107th custom field. */
	custom107?: string | null;
	/** The value of the account’s 108th custom field. */
	custom108?: string | null;
	/** The value of the account’s 109th custom field. */
	custom109?: string | null;
	/** The value of the account’s 110th custom field. */
	custom110?: string | null;
	/** The value of the account’s 111th custom field. */
	custom111?: string | null;
	/** The value of the account’s 112th custom field. */
	custom112?: string | null;
	/** The value of the account’s 113th custom field. */
	custom113?: string | null;
	/** The value of the account’s 114th custom field. */
	custom114?: string | null;
	/** The value of the account’s 115th custom field. */
	custom115?: string | null;
	/** The value of the account’s 116th custom field. */
	custom116?: string | null;
	/** The value of the account’s 117th custom field. */
	custom117?: string | null;
	/** The value of the account’s 118th custom field. */
	custom118?: string | null;
	/** The value of the account’s 119th custom field. */
	custom119?: string | null;
	/** The value of the account’s 120th custom field. */
	custom120?: string | null;
	/** The value of the account’s 121st custom field. */
	custom121?: string | null;
	/** The value of the account’s 122nd custom field. */
	custom122?: string | null;
	/** The value of the account’s 123rd custom field. */
	custom123?: string | null;
	/** The value of the account’s 124th custom field. */
	custom124?: string | null;
	/** The value of the account’s 125th custom field. */
	custom125?: string | null;
	/** The value of the account’s 126th custom field. */
	custom126?: string | null;
	/** The value of the account’s 127th custom field. */
	custom127?: string | null;
	/** The value of the account’s 128th custom field. */
	custom128?: string | null;
	/** The value of the account’s 129th custom field. */
	custom129?: string | null;
	/** The value of the account’s 130th custom field. */
	custom130?: string | null;
	/** The value of the account’s 131st custom field. */
	custom131?: string | null;
	/** The value of the account’s 132nd custom field. */
	custom132?: string | null;
	/** The value of the account’s 133rd custom field. */
	custom133?: string | null;
	/** The value of the account’s 134th custom field. */
	custom134?: string | null;
	/** The value of the account’s 135th custom field. */
	custom135?: string | null;
	/** The value of the account’s 136th custom field. */
	custom136?: string | null;
	/** The value of the account’s 137th custom field. */
	custom137?: string | null;
	/** The value of the account’s 138th custom field. */
	custom138?: string | null;
	/** The value of the account’s 139th custom field. */
	custom139?: string | null;
	/** The value of the account’s 140th custom field. */
	custom140?: string | null;
	/** The value of the account’s 141st custom field. */
	custom141?: string | null;
	/** The value of the account’s 142nd custom field. */
	custom142?: string | null;
	/** The value of the account’s 143rd custom field. */
	custom143?: string | null;
	/** The value of the account’s 144th custom field. */
	custom144?: string | null;
	/** The value of the account’s 145th custom field. */
	custom145?: string | null;
	/** The value of the account’s 146th custom field. */
	custom146?: string | null;
	/** The value of the account’s 147th custom field. */
	custom147?: string | null;
	/** The value of the account’s 148th custom field. */
	custom148?: string | null;
	/** The value of the account’s 149th custom field. */
	custom149?: string | null;
	/** The value of the account’s 150th custom field. */
	custom150?: string | null;
	/** A custom ID for the account, often referencing an ID in an external system. */
	customId?: string | null;
	/** A custom description of the account. */
	description?: string | null;
	/** The company’s website domain (e.g. "`www.acme.com`"). */
	domain?: string | null;
	/** The source of the resource’s creation (e.g. "outreach-api"). */
	externalSource?: string | null;
	/** The number of followers the company has listed on social media. */
	followers?: number | null;
	/** The founding date of the company. */
	foundedAt?: string | null;
	/** A description of the company’s industry (e.g. "Manufacturing"). */
	industry?: string | null;
	/** The number of employees listed on the company’s LinkedIn URL. */
	linkedInEmployees?: number | null;
	/** The company’s LinkedIn URL. */
	linkedInUrl?: string | null;
	/** The company’s primary geographic region (e.g. "Eastern USA"). */
	locality?: string | null;
	/** Define codes used to classify businesses by industry */
	naicsCodes?: Array<string> | null;
	/** The name of the company (e.g. "Acme Corporation"). */
	name?: string | null;
	/** A boolean value determining whether this is a "named" account or not. Only named accounts will show up on the collection index. */
	named?: boolean | null;
	/** The natural name of the company (e.g. "Acme"). */
	naturalName?: string | null;
	/** The number of employees working at the company. */
	numberOfEmployees?: number | null;
	/** The ID of the sharing team associated with this object. Access is currently in beta. */
	sharingTeamId?: string | null;
	/** Define codes that categorize business activities */
	sicCodes?: Array<string> | null;
	/** A list of tag values associated with the account (e.g. ["Enterprise", "Tier 1"]). */
	tags?: Array<string> | null;
	/** Define the ticker symbol */
	tickerSymbol?: string | null;
	/** The date and time the account was last touched. */
	touchedAt?: string | null;
	/** The date and time the account was last updated. */
	updatedAt?: string | null;
	/** The company’s website URL (e.g. "`https://www.acme.com/contact`"). */
	websiteUrl?: string | null;
};

export type OutreachAccountNoteAttributesOutput = {
	/** The date and time the account note was created. */
	createdAt?: string | null;
	/** The text content of this account note. */
	message?: string | null;
	/** The context of this account note, one of {note,call,coffee,beer,meeting}. */
	noteType?: string | null;
	/** A boolean value indicating whether this account note is pinned. */
	pinned?: boolean | null;
};

export type OutreachAccountNoteRelationshipsOutput = {
	/** The account this account note is related to. You can use only the attribute id to filter accountNotes by account (e.g. filter[account][id]=X). */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the account note. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Notes related to accounts */
export type OutreachAccountNoteResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachAccountNoteAttributesOutput | null;
	relationships?: OutreachAccountNoteRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachAccountRelationshipsOutput = {
	/** The creator of the account. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the account. You can use only the attribute id to filter accounts by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The account's associated prospects. Relationship prospects cannot be used as a filter. */
	prospects?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	purchases?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated tasks. Relationship tasks cannot be used as a filter. */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the account. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of a named company used to categorize prospects within an account-based sales approach. */
export type OutreachAccountResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachAccountAttributesOutput | null;
	relationships?: OutreachAccountRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachAuditLogAttributesOutput = {
	/** The action taken. */
	action?: string | null;
	/** Additional information related to the action. */
	additionalInfo?: Array<Record<string, OutreachJsonValue>> | null;
	/** Details about the agent involved in the action. */
	agent?: Record<string, OutreachJsonValue> | null;
	/** The list of changes made. */
	changes?: Array<Record<string, OutreachJsonValue>> | null;
	/** Audit event name. */
	eventName?: string | null;
	/** The global UUID. */
	globalId?: string | null;
	/** The orgId UUID. */
	orgId?: string | null;
	/** The UUID of the request. RequestId groups dependent events. */
	requestId?: string | null;
	/** The result of the action: `completed`. `pending` or `failed`. */
	result?: string | null;
	/** The timestamp of the action. */
	timestamp?: string | null;
};

export type OutreachAuditLogRelationshipsOutput = Record<
	string,
	OutreachJsonValue
>;

/** Audit log events are usually kept for 90 days. Based on your Outreach usage, configuration and licence type, you might encounter the following event types: | eventName | description | action | | --- | --- | --- | | content_card | A content card shown during a Kaia call was created, updated, or… */
export type OutreachAuditLogResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachAuditLogAttributesOutput | null;
	relationships?: OutreachAuditLogRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachBatchAttributesOutput = {
	/** Action performed on the batch. */
	action?: string | null;
	/** The date and time the batch was canceled. */
	canceledAt?: string | null;
	/** The number of items in the batch to be confirmed. */
	confirmCount?: number | null;
	/** The date and time the batch was confirmed. */
	confirmedAt?: string | null;
	/** Require the user to explicitly confirm the confirm_count. */
	confirmedCountRequired?: boolean | null;
	/** The date and time the batch was created. */
	createdAt?: string | null;
	/** Optional parameter used to handle external batch operations */
	externalStartPayload?: string | null;
	/** The number of failed batch items associated with this batch. */
	failures?: number | null;
	/** The date and time the batch was finished. */
	finishedAt?: string | null;
	/** The input payload for the batch operation. */
	payload?: Record<string, OutreachJsonValue> | null;
	/** The number of pending batch items associated with this batch. */
	pending?: number | null;
	/** The date and time the batch was started. */
	startedAt?: string | null;
	/** The current state of the batch. */
	state?: string | null;
	/** The summary of the batch including failure information. */
	summary?: Record<string, OutreachJsonValue> | null;
	/** The total number of batch items associated with this batch. */
	total?: number | null;
	/** The date and time the batch was last updated. */
	updatedAt?: string | null;
};

export type OutreachBatchItemAttributesOutput = {
	/** The id of the batch this item belongs to. */
	batchId?: number | null;
	/** The time the batch_item was created at. */
	createdAt?: string | null;
	/** The data requested to execute the batch item. */
	data?: string | null;
	/** Whether this batch item failed during processing. */
	failed?: boolean | null;
	/** A description of the failure if one exists. */
	info?: string | null;
	/** The current state of the batch item. */
	state?: string | null;
};

export type OutreachBatchItemRelationshipsOutput = {
	/** The batch associated with this record. */
	batch?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A record associated with a batch in which a particular action was performed. */
export type OutreachBatchItemResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachBatchItemAttributesOutput | null;
	relationships?: OutreachBatchItemRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachBatchRelationshipsOutput = {
	/** The batch items associated with this batch. */
	batchItems?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A group of records (Prospect, Account, etc.) in which the same particular action was performed. */
export type OutreachBatchResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachBatchAttributesOutput | null;
	relationships?: OutreachBatchRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachCallAttributesOutput = {
	/** The date and time the call was answered. */
	answeredAt?: string | null;
	/** The date and time the call was completed. */
	completedAt?: string | null;
	/** The date and time the call record was created in database. This does not necessarily indicate the time the call was made. If you need the time the call was made, please use either dialedAt or answeredAt. */
	createdAt?: string | null;
	/** The date and time the call was dialed. */
	dialedAt?: string | null;
	/** The call direction from the user’s point of view; must be either "inbound" or "outbound". */
	direction?: string | null;
	/** The voice provider of the call. Can be blank. */
	externalVendor?: string | null;
	/** The phone number used to place the call. */
	from?: string | null;
	/** A custom note associated with this call. */
	note?: string | null;
	/** The call’s outcome; must be either "Answered" or "Not Answered". */
	outcome?: string | null;
	/** The date and time the call was returned. */
	returnedAt?: string | null;
	/** The action to take on the associated sequence; must be either "Advance", "Finish", "Finish - No Reply", or "Finish - Replied". */
	sequenceAction?: string | null;
	/** Indicated whether or not the call is recorded. */
	shouldRecordCall?: boolean | null;
	/** The call’s current state. */
	state?: string | null;
	/** The date and time the call’s state last changed. */
	stateChangedAt?: string | null;
	/** A list of tag values associated with the call (e.g. ["Interested", "Meeting Booked"]). */
	tags?: Array<string> | null;
	/** The phone number that the call was placed to. */
	to?: string | null;
	/** The Outreach voice trace id. */
	uid?: string | null;
	/** The date and time the call was last updated. */
	updatedAt?: string | null;
	/** The type of call placed within the Outreach client; must be either "bridge" or "voip". */
	userCallType?: string | null;
	/** The call-id as recorded by the voice provider. Can be blank. */
	vendorCallId?: string | null;
};

export type OutreachCallDispositionAttributesOutput = {
	/** The date and time the call disposition was created. */
	createdAt?: string | null;
	/** The disposition’s name (e.g. "Meeting Scheduled"). */
	name?: string | null;
	/** The disposition’s display order within the collection. */
	order?: number | null;
	/** The disposition’s call outcome; must be either "Answered" or "Not Answered". */
	outcome?: string | null;
	/** The date and time the call disposition was last updated. */
	updatedAt?: string | null;
};

export type OutreachCallDispositionRelationshipsOutput = {
	/** The calls made with this disposition. Relationship calls cannot be used as a filter. */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the call disposition. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A ready-made collection of call dispositions that help categorize your call logs. */
export type OutreachCallDispositionResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachCallDispositionAttributesOutput | null;
	relationships?: OutreachCallDispositionRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachCallPurposeAttributesOutput = {
	/** The date and time the call purpose was created. */
	createdAt?: string | null;
	/** The purpose’s name (e.g. "Initial Contact"). */
	name?: string | null;
	/** The purpose’s display order within the collection. */
	order?: number | null;
	/** The date and time the call purpose was last updated. */
	updatedAt?: string | null;
};

export type OutreachCallPurposeRelationshipsOutput = {
	/** The calls made with this purpose. Relationship calls cannot be used as a filter. */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the call purpose. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A ready-made collection of call purposes that help categorize your call logs. */
export type OutreachCallPurposeResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachCallPurposeAttributesOutput | null;
	relationships?: OutreachCallPurposeRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachCallRelationshipsOutput = {
	/** The associated object for this call, either an account or opportunity. Relationship associatedId cannot be used as a filter. */
	associatedId?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated call disposition. You can use only the attribute id to filter calls by callDisposition (e.g. filter[callDisposition][id]=X). */
	callDisposition?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated call purpose. You can use only the attribute id to filter calls by callPurpose (e.g. filter[callPurpose][id]=X). */
	callPurpose?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated opportunity. You can use only the attribute id to filter calls by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated phone number of the prospect. You can use only the attribute id to filter calls by phoneNumber (e.g. filter[phoneNumber][id]=X). */
	phoneNumber?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated prospect. You can use only the attribute id to filter calls by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence. You can use only the attribute id to filter calls by sequence (e.g. filter[sequence][id]=X). */
	sequence?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence state. You can use only the attribute id to filter calls by sequenceState (e.g. filter[sequenceState][id]=X). */
	sequenceState?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence step. You can use only the attribute id to filter calls by sequenceStep (e.g. filter[sequenceStep][id]=X). */
	sequenceStep?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated task. You can use only the attribute id to filter calls by task (e.g. filter[task][id]=X). */
	task?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated user. You can use only the attribute id to filter calls by user (e.g. filter[user][id]=X). */
	user?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A log of an inbound or outbound call made with a prospect. */
export type OutreachCallResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachCallAttributesOutput | null;
	relationships?: OutreachCallRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

/** Cursor links: pass the `page[after]` value of `next` as `pageAfter` to read the next page. */
export type OutreachCollectionLinks = {
	first?: string | null;
	prev?: string | null;
	next?: string | null;
	last?: string | null;
};

export type OutreachCollectionMeta = {
	count?: number | null;
	count_truncated?: boolean | null;
};

export type OutreachComplianceRequestAttributesOutput = {
	/** The UUID of the batch the compliance request belongs to. */
	batchComplianceRequestUuid?: string | null;
	/** The date and time the compliance request was created. */
	createdAt?: string | null;
	/** The type of record to process, can be 'Prospect' or 'Recipient' for e-mail addresses unassociated with a prospect. */
	objectType?: string | null;
	/** A JSON object of personal information required for processing the compliance request. */
	pii?: Record<string, OutreachJsonValue> | null;
	/** The identifier for the record processed, for Prospects this is the Prospect ID, for Recipients this is an e-mail address. */
	requestObjectId?: string | null;
	/** The type of compliance request (only 'Delete' is supported at this time). */
	requestType?: string | null;
	/** The ID of the Outreach user who submitted the compliance request. */
	requesterId?: number | null;
	/** The current state of the compliance request, can be 'pending', 'running', 'failed', or 'done'. The states on the higher level abstraction, the batch compliance request, do not map 1:1 to these states. The only states that the batch compliance request will report are either 'pending' or 'done'. */
	state?: string | null;
	/** The date and time at which the compliance request was last updated. */
	updatedAt?: string | null;
	/** The UUID of the compliance request. */
	uuid?: string | null;
};

export type OutreachComplianceRequestRelationshipsOutput = {
	/** The Outreach user who submitted the compliance request. Relationship requester cannot be used as a filter. */
	requester?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A regulatory request to delete or export an individual's PII. */
export type OutreachComplianceRequestResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachComplianceRequestAttributesOutput | null;
	relationships?: OutreachComplianceRequestRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachContentCategoryAttributesOutput = {
	/** Can this category be used to group sequences? */
	allowSequences?: boolean | null;
	/** Can this category be used to group snippets? */
	allowSnippets?: boolean | null;
	/** Can this category be used to group templates? */
	allowTemplates?: boolean | null;
	/** Color of the content category to be used as a background */
	color?: string | null;
	/** The date and time the content category was created. */
	createdAt?: string | null;
	/** The name of the content category. */
	name?: string | null;
	/** The date and time the content category was last updated. */
	updatedAt?: string | null;
};

export type OutreachContentCategoryMembershipAttributesOutput = {
	/** The date and time the content category membership was created. */
	createdAt?: string | null;
	/** The date and time the content category membership was last updated. */
	updatedAt?: string | null;
};

export type OutreachContentCategoryMembershipRelationshipsOutput = {
	/** The record in the content category. Must be a sequence, snippet, or template. Relationship content cannot be used as a filter. */
	content?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The content category the record is part of. You can use only the attribute id to filter contentCategoryMemberships by contentCategory (e.g. filter[contentCategory][id]=X). */
	contentCategory?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the content category membership. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A record that maps content (e.g. a sequence) to a content category. */
export type OutreachContentCategoryMembershipResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachContentCategoryMembershipAttributesOutput | null;
	relationships?: OutreachContentCategoryMembershipRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachContentCategoryOwnershipAttributesOutput = {
	/** The date and time the content category ownership was created. */
	createdAt?: string | null;
	/** The date and time the content category ownership was last updated. */
	updatedAt?: string | null;
};

export type OutreachContentCategoryOwnershipRelationshipsOutput = {
	/** The content category the owner is linked to. You can use only the attribute id to filter contentCategoryOwnerships by contentCategory (e.g. filter[contentCategory][id]=X). */
	contentCategory?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the content category ownership. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The record the content category is tied to. Must a team for now. Relationship owner cannot be used as a filter. */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A record that maps content categories to owners. This allows categories to be linked to one or more teams. */
export type OutreachContentCategoryOwnershipResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachContentCategoryOwnershipAttributesOutput | null;
	relationships?: OutreachContentCategoryOwnershipRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachContentCategoryRelationshipsOutput = {
	/** The creator of the content category. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Content can be grouped into content categories to help discoverability. */
export type OutreachContentCategoryResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachContentCategoryAttributesOutput | null;
	relationships?: OutreachContentCategoryRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

/** A custom object record: its type is the custom object's internal name. */
export type OutreachCustomObjectResource = {
	type?: string | null;
	id?: number | null;
	/** The record's fields by internal name, plus createdAt and updatedAt. */
	attributes?: Record<string, OutreachJsonValue> | null;
	/** Reference fields by internal name, each `{data: {type, id}}`. */
	relationships?: Record<string, OutreachJsonValue> | null;
	links?: {
		self?: string | null;
	} | null;
};

export type OutreachDutyAttributesOutput = {
	/** The polymorphic type of the duty (not the Ruby type, the duty type). */
	dutyType?: string | null;
	/** The string constant used to refer to this duty which can be internationalized on the client. */
	symbolicName?: string | null;
};

export type OutreachDutyRelationshipsOutput = Record<string, OutreachJsonValue>;

/** An Outreach-suggested role or job duty played by a user in their organization. */
export type OutreachDutyResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachDutyAttributesOutput | null;
	relationships?: OutreachDutyRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachEmailAddressAttributesOutput = {
	/** The date and time the email address was created. */
	createdAt?: string | null;
	/** The raw email address value */
	email?: string | null;
	/** Type of email address (work or personal) */
	emailType?: string | null;
	/** Ordered position in list of emails */
	order?: number | null;
	/** The status of the email */
	status?: string | null;
	/** Time the status was updated */
	statusChangedAt?: string | null;
	/** Time a mailing was unsubscribed using this address */
	unsubscribedAt?: string | null;
	/** The date and time the email address was last updated. */
	updatedAt?: string | null;
};

export type OutreachEmailAddressRelationshipsOutput = {
	/** The owning prospect You can use only the attribute id to filter emailAddresses by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A prospect's email address */
export type OutreachEmailAddressResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachEmailAddressAttributesOutput | null;
	relationships?: OutreachEmailAddressRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachEventAttributesOutput = {
	/** The event body (for external events only) */
	body?: string | null;
	/** The date and time the event was created. */
	createdAt?: string | null;
	/** The date and time the event occurred. */
	eventAt?: string | null;
	/** The external URL associated with this event (for external events only) */
	externalUrl?: string | null;
	/** The name of the event that took place (e.g. "mailbox_created"). */
	name?: string | null;
	/** The transmitted data for the event (cannot be updated once an event has been created) */
	payload?: Record<string, OutreachJsonValue> | null;
	/** The city where the request that created the event was made. */
	requestCity?: string | null;
	/** The type of device on which the request that created the event was made. */
	requestDevice?: string | null;
	/** Name of the host from which the request was made. */
	requestHost?: string | null;
	/** A boolean value whether the request was proxied. For example, when true the request city refers to the location of the email server and not the prospect. */
	requestProxied?: boolean | null;
	/** Name of the region from which the request was made. */
	requestRegion?: string | null;
};

export type OutreachEventRelationshipsOutput = {
	/** The account associated with this event. You can use only the attribute id to filter events by account (e.g. filter[account][id]=X). */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The call associated with this event. You can use only the attribute id to filter events by call (e.g. filter[call][id]=X). */
	call?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailing associated with this event. You can use only the attribute id to filter events by mailing (e.g. filter[mailing][id]=X). */
	mailing?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The opportunity associated with this event. You can use only the attribute id to filter events by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect associated with this event. You can use only the attribute id to filter events by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The task associated with this event. You can use only the attribute id to filter events by task (e.g. filter[task][id]=X). */
	task?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user associated with this event. You can use only the attribute id to filter events by user (e.g. filter[user][id]=X). */
	user?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Application events, capturing details around the initiator, recipient, etc. | name | description | | --- | --- | | account_assignment_created | A user or team was assigned a role on an account. | | account_assignment_destroyed | A user or team role assignment was removed from an account. | |… */
export type OutreachEventResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachEventAttributesOutput | null;
	relationships?: OutreachEventRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachFavoriteAttributesOutput = {
	/** The date and time the favorite was created. */
	createdAt?: string | null;
	/** The ID of record that was favorited. */
	targetId?: number | null;
	/** The type of record that was favorited. */
	targetType?: string | null;
	/** The date and time the favorite was last updated. */
	updatedAt?: string | null;
};

export type OutreachFavoriteRelationshipsOutput = {
	/** The user who created the favorite. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user who's favorite this is. You can use only the attribute id to filter favorites by user (e.g. filter[user][id]=X). */
	user?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A record (Prospect, Account, Sequence, etc.) favorited by a particular user. */
export type OutreachFavoriteResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachFavoriteAttributesOutput | null;
	relationships?: OutreachFavoriteRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachImportAttributesOutput = {
	/** The date and time the import was created. */
	createdAt?: string | null;
	/** The type of deduplication strategy, skip, missing or overwrite. */
	dupeMethod?: string | null;
	/** The number of dupes for the import. */
	dupes?: number | null;
	/** The reason for the failure of an import. */
	errorReason?: string | null;
	/** The ID of a Report in a CRM for ReportImport (is not related to external/external_input_payload) */
	externalId?: string | null;
	/** The name of a Report in a CRM for ReportImport (is not related to external/external_input_payload) */
	externalName?: string | null;
	/** The Type of a Report in a CRM for ReportImport (is not related to external/external_input_payload) */
	externalType?: string | null;
	/** The total number of failures associated with this import. */
	failures?: number | null;
	/** The file name for the import. */
	fileName?: string | null;
	/** The size of the file for the import */
	fileSize?: number | null;
	/** The frequency an import will recur on (once, hourly, daily) */
	frequency?: string | null;
	/** The type of import. */
	importType?: string | null;
	/** Indicates if the import leverages load_from_crm or is a ReportImport */
	loadFromPlugin?: boolean | null;
	/** The mapping of rows to properties of the item. */
	mappings?: Record<string, OutreachJsonValue> | null;
	/** The ID of the Outreach Plugin powering the load_from_crm or ReportImport functionality */
	pluginId?: number | null;
	/** Owner ID to override during import (applies to prospects, accounts, and opportunities) */
	prospectOwnerId?: number | null;
	/** Whether or not the import is a recurring import */
	recurring?: boolean | null;
	/** The ID of the salesforce report import */
	reportInstanceId?: string | null;
	/** The next scheduled run for a recurring import */
	scheduledAt?: string | null;
	/** Source to override during prospect import */
	source?: string | null;
	/** Stage ID to override to during import */
	stageId?: number | null;
	/** The state of the import. */
	state?: string | null;
	/** Indicates the last mutation to the state field */
	stateChangedAt?: string | null;
	/** The point in time this report is synced to */
	syncedUntil?: string | null;
	/** TimeZone to override during prospect import */
	timeZone?: string | null;
	/** The total number of items associated with this import. */
	total?: number | null;
	/** The date and time the import was last updated. */
	updatedAt?: string | null;
};

export type OutreachImportRelationshipsOutput = {
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** An operation that imports data into Outreach */
export type OutreachImportResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachImportAttributesOutput | null;
	relationships?: OutreachImportRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

/** A related resource named in `include` (any type). */
export type OutreachIncludedResource = {
	type?: string | null;
	id?: number | null;
	attributes?: Record<string, OutreachJsonValue> | null;
	relationships?: Record<string, OutreachJsonValue> | null;
	links?: Record<string, OutreachJsonValue> | null;
};

export type OutreachKaiaRecordingAttributesOutput = {
	/** Time the recording bot spent in the meeting, in seconds (calculated from endTime - startTime) */
	botInMeetingSeconds?: string | null;
	/** The creation timestamp of the recording (ISO 8601) */
	createdAt?: string | null;
	/** The end time of the recording (ISO 8601) */
	endTime?: string | null;
	/** The recording format: meeting or call */
	format?: string | null;
	/** Meeting host/organizer with full participant info */
	host?: Record<string, OutreachJsonValue> | null;
	/** The unique instance identifier (UUID) for the recording */
	instanceId?: string | null;
	/** Actual media duration in seconds, extracted from the video file. Null if unavailable. */
	mediaDurationSeconds?: string | null;
	/** The number of participants in the recording */
	participantCount?: number | null;
	/** Polymorphic array of meeting participants with type (user/prospect/external), id, displayName, etc. */
	participants?: Array<Record<string, OutreachJsonValue>> | null;
	/** The meeting provider (zoom, teams, etc.) */
	provider?: string | null;
	/** Source ID from originating system. format=call: Call ID for /api/v2/calls. format=meeting: calendar event ID. */
	sourceId?: string | null;
	/** The start time of the recording (ISO 8601) */
	startTime?: string | null;
	/** Recording state: UNKNOWN, CREATED, STARTED, ENDED, DROPPED, or DELETED */
	state?: string | null;
	/** Recording title (may be null for untitled meetings) */
	title?: string | null;
	/** Aggregated topics discussed in the recording. Hidden by default; request explicitly. */
	topics?: Array<Record<string, OutreachJsonValue>> | null;
	/** The last update timestamp (ISO 8601). Use for incremental sync with filter[updatedAt]>= */
	updatedAt?: string | null;
};

export type OutreachKaiaRecordingRelationshipsOutput = {
	/** The account associated with the recording */
	account?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The opportunity associated with the recording */
	opportunity?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The recording owner/organizer */
	owner?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

export type OutreachKaiaRecordingResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachKaiaRecordingAttributesOutput | null;
	relationships?: OutreachKaiaRecordingRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachKaiaVoiceImportAttributesOutput = {
	/** Required: call_id from Create Call Record API. */
	callId?: string | null;
	/** Unique identifier for the voice import instance. */
	instanceId?: string | null;
	/** Optional: partner metadata in JSON format identifying which audio channel is the seller/agent. Channel 0 is assumed to be the buyer and channel 1 the seller by default (the convention used by Orum and Twilio) — set sellerChannel only if your recording uses the opposite assignment. For example,… */
	metadata?: string | null;
};

export type OutreachKaiaVoiceImportRelationshipsOutput = Record<
	string,
	OutreachJsonValue
>;

/** Import third party recording. Prerequisite is CreateCall API should be called before. The recording must be a 2-channel (stereo) WAV file — mono audio is not supported. See the `metadata` attribute for how to specify which channel is the seller vs. the buyer. */
export type OutreachKaiaVoiceImportResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachKaiaVoiceImportAttributesOutput | null;
	relationships?: OutreachKaiaVoiceImportRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachMailAliasAttributesOutput = {
	/** Can this alias send email. */
	canSend?: boolean | null;
	/** The date the alias was created. */
	createdAt?: string | null;
	/** The email alias. */
	email?: string | null;
	/** Hashed email address of the alias. */
	emailHash?: string | null;
	/** The date the alias was last updated. */
	updatedAt?: string | null;
};

export type OutreachMailAliasRelationshipsOutput = {
	/** The parent mailbox for this alias. You can use only the attribute id to filter mailAliases by mailbox (e.g. filter[mailbox][id]=X). */
	mailbox?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Alternative email name for a mailbox. */
export type OutreachMailAliasResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachMailAliasAttributesOutput | null;
	relationships?: OutreachMailAliasRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachMailboxAttributesOutput = {
	/** The auth id associated with the mailbox. */
	authId?: number | null;
	/** The date and time the mailbox was created. */
	createdAt?: string | null;
	/** A boolean value to indicate if the user has the permission to edit mailbox fields. */
	editable?: boolean | null;
	/** The email address of the mailbox. */
	email?: string | null;
	/** Hashed email address of the mailbox. */
	emailHash?: string | null;
	/** The mail service provider. While not a required field, it is strongly recommended to use one of 'exchange_online', 'exchange_server', 'gmail', 'gmail_api', 'google_oauth2', 'intermedia', 'office365_oauth2', 'microsoft_hma_oauth2', 'office_365', 'rackspace'. If no value is provided, send and sync… */
	emailProvider?: string | null;
	/** The default signature, in HTML, to be appended to sent email messages. */
	emailSignature?: string | null;
	/** The url of the Exchange Web Service. */
	ewsEndpoint?: string | null;
	/** The SSL verify mode, represented as an integer, the EWS connection will used. (verify none=0, verify peer=1, verify client once=4, verify fail if no peer cert=2) */
	ewsSslVerifyMode?: number | null;
	/** The version of Exchange. Must be one of 'Exchange2007', 'Exchange2007_SP1', 'Exchange2010', 'Exchange2010_SP1', 'Exchange2010_SP2', 'Exchange2013', 'Exchange2013_SP1'. */
	exchangeVersion?: string | null;
	/** The address of the IMAP host, used for syncing (e.g. 'imap.gmail.com'). */
	imapHost?: string | null;
	/** The port number the IMAP server is using (e.g. '993'). */
	imapPort?: number | null;
	/** A boolean value whether the IMAP connection will use SSL. */
	imapSsl?: boolean | null;
	/** The maximum number of in/out emails per day. */
	maxEmailsPerDay?: number | null;
	/** The maximum number of emails the application can send in a day from this mailbox. Recommended value is 500. */
	maxMailingsPerDay?: number | null;
	/** The maximum number of emails the application can send within a week from this mailbox. Recommended value is 5000. */
	maxMailingsPerWeek?: number | null;
	/** The message displayed on the unsubscribe confirmation page, seen after clicking the unsubscribe link in the email (e.g. "To unsubscribe, click the button below."). */
	optOutMessage?: string | null;
	/** The message below the signature, in HTML, when the sequence requires an unsubscribe link (e.g. "If you'd like me to stop sending you emails, please `<a href='%unsubscribe_url%'>click here</a>`"). */
	optOutSignature?: string | null;
	/** A list (provided as a string, newline-delimited) of email address patterns to be excluded from syncing (e.g. "`*@outreach.io daniel@example.com`"). */
	prospectEmailExclusions?: string | null;
	/** The id of the provider associated with this calendar. */
	providerId?: number | null;
	/** Email provider type. */
	providerType?: string | null;
	/** A boolean value whether sending is disabled from this mailbox. */
	sendDisabled?: boolean | null;
	/** The date and time the most recent send error occurred. */
	sendErroredAt?: string | null;
	/** The maximum number of times to auto-retry a delivery when it fails. */
	sendMaxRetries?: number | null;
	/** The method used for sending email. Must be either 'ews', 'sendgrid', or 'smtp'. */
	sendMethod?: string | null;
	/** The amount of time in seconds that the number of sendThreshold emails can be sent. Recommended value is two deliveries per minute (sendPeriod is 60). */
	sendPeriod?: number | null;
	/** A boolean value whether the mailbox is required to be recently synced before sending. */
	sendRequiresSync?: boolean | null;
	/** The date and time the most recent successful email send occurred. */
	sendSuccessAt?: string | null;
	/** The maximum number of email sends per the sendPeriod amount of time. Recommended value is two deliveries per minute (sendThreshold is 2). */
	sendThreshold?: number | null;
	/** The address of the SMTP host, used for sending (e.g. 'smtp.gmail.com'). */
	smtpHost?: string | null;
	/** The port number the SMTP server is using (e.g. '587'). */
	smtpPort?: number | null;
	/** A boolean value whether the SMTP connection will use SSL. */
	smtpSsl?: boolean | null;
	/** The username for the SMTP account. This value should be left blank unless a separate SMTP account is being used for sending (i.e. not the mailbox's main username/password). */
	smtpUsername?: string | null;
	/** The amount of time in seconds between syncing when the user is actively using the application. */
	syncActiveFrequency?: number | null;
	/** A boolean value whether syncing is disabled from this mailbox. */
	syncDisabled?: boolean | null;
	/** The date and time the most recent sync error occurred. */
	syncErroredAt?: string | null;
	/** The date and time the most recent sync finished. */
	syncFinishedAt?: string | null;
	/** The method used for syncing email. Must be either 'ews', 'gmail_api', or 'imap'. */
	syncMethod?: string | null;
	/** A boolean value whether the folder for syncing is named 'Outreach' instead of 'Inbox'. Only available for Exchange version 'Exchange2007_SP1'. */
	syncOutreachFolder?: boolean | null;
	/** The amount of time in seconds between syncing when the user is not actively using the application. */
	syncPassiveFrequency?: number | null;
	/** The date and time the most recent successful email sync occurred. */
	syncSuccessAt?: string | null;
	/** The date and time the mailbox was last updated. */
	updatedAt?: string | null;
	/** The id of the user associated with this mailbox. */
	userId?: number | null;
	/** The username of the email account. While not a required field, a username is necessary for most email providers outside of OAuth. This value is normally the same as the email address. */
	username?: string | null;
};

export type OutreachMailboxRelationshipsOutput = {
	/** The creator of the mailbox. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The email aliases associated with this mailbox Relationship mailAliases cannot be used as a filter. */
	mailAliases?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailings sent via this mailbox. Relationship mailings cannot be used as a filter. */
	mailings?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the mailbox. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user owning this mailbox. You can use only the attribute id to filter mailboxes by user (e.g. filter[user][id]=X). */
	user?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A representation of an email mailbox, used within the application for sending and syncing emails. */
export type OutreachMailboxResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachMailboxAttributesOutput | null;
	relationships?: OutreachMailboxRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachMailingAttributesOutput = {
	/** The mailing's custom email body, represented in HTML. If provided this field will override any associated template. */
	bodyHtml?: string | null;
	/** The plain-text representation of the 'bodyHTML' field. */
	bodyText?: string | null;
	/** The date and time the email was bounced. */
	bouncedAt?: string | null;
	/** The total number of times links within the email were clicked (if the message is tracking links). */
	clickCount?: number | null;
	/** The most recent date and time a link was clicked (if the message is tracking links). */
	clickedAt?: string | null;
	/** The date and time the mailing was created. */
	createdAt?: string | null;
	/** The date and time the email was delivered. */
	deliveredAt?: string | null;
	/** Technical details explaining the mailing's error. */
	errorBacktrace?: string | null;
	/** A summary explaining the mailing's error. */
	errorReason?: string | null;
	/** The date and time of when a follow-up task should be due for this mailing. */
	followUpTaskScheduledAt?: string | null;
	/** The type of follow-up task to create. Possible values are 'follow_up' or 'no_reply'. */
	followUpTaskType?: string | null;
	/** The email address the mailing was sent from. */
	mailboxAddress?: string | null;
	/** A description of the type of the emailing (e.g. "sequence", "single", "campaign"). */
	mailingType?: string | null;
	/** The date and time the email was marked as spam. */
	markedAsSpamAt?: string | null;
	/** The MIME content Message-ID of the delivered message. */
	messageId?: string | null;
	/** The condition of when to bump this mailing to the top of the user's inbox. Possible values are 'always' or 'no_reply'. */
	notifyThreadCondition?: string | null;
	/** The date and time of when this mailing should be bumped to the top of the user's inbox. */
	notifyThreadScheduledAt?: string | null;
	/** The status of the bump. Possible values are 'pending', 'sent' or 'skipped'. */
	notifyThreadStatus?: string | null;
	/** The total number of times the email was opened (if the message is tracking opens). */
	openCount?: number | null;
	/** The most recent date and time the email was opened (if the message is tracking opens). */
	openedAt?: string | null;
	/** A boolean value whether users can override submission if template variables have not all been replaced. */
	overrideSafetySettings?: boolean | null;
	/** A list of references for the mailing taken from the email header. */
	references?: Array<string> | null;
	/** The date and time the email was replied to. */
	repliedAt?: string | null;
	/** The date and time the email will rety to send. */
	retryAt?: string | null;
	/** The number of times the email has been retried to send. */
	retryCount?: number | null;
	/** The amount of time in seconds between retry attempts. */
	retryInterval?: number | null;
	/** The date and time the email is scheduled to send. */
	scheduledAt?: string | null;
	/** The current state of the mailing. Can be 'bounced', 'delivered', 'delivering', 'drafted', 'failed', 'opened', 'placeholder', 'queued', 'replied', or 'scheduled'. */
	state?: string | null;
	/** The date and time the state last changed. */
	stateChangedAt?: string | null;
	/** The subject line of the email. */
	subject?: string | null;
	/** A boolean value whether the mailing is tracking link clicks. */
	trackLinks?: boolean | null;
	/** A boolean value whether the mailing is tracking email opens. */
	trackOpens?: boolean | null;
	/** The date and time the recepient unsubscribed from the mailing's sequence. */
	unsubscribedAt?: string | null;
	/** The date and time the mailing was last updated. */
	updatedAt?: string | null;
};

export type OutreachMailingRelationshipsOutput = {
	/** The followup sequence associated with this mailing. You can use only the attribute id to filter mailings by followUpSequence (e.g. filter[followUpSequence][id]=X). */
	followUpSequence?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailbox associated with this mailing. You can use only the attribute id to filter mailings by mailbox (e.g. filter[mailbox][id]=X). */
	mailbox?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated opportunity. You can use only the attribute id to filter mailings by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect associated with this mailing. You can use only the attribute id to filter mailings by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** Recipients of the mailing. Relationship recipients cannot be used as a filter. */
	recipients?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence. You can use only the attribute id to filter mailings by sequence (e.g. filter[sequence][id]=X). */
	sequence?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence state. You can use only the attribute id to filter mailings by sequenceState (e.g. filter[sequenceState][id]=X). */
	sequenceState?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence step. You can use only the attribute id to filter mailings by sequenceStep (e.g. filter[sequenceStep][id]=X). */
	sequenceStep?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The task this mailing will or did complete upon sending. You can use only the attribute id to filter mailings by task (e.g. filter[task][id]=X). */
	task?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** All tasks associated with this mailing, such as a follow-up task. Relationship tasks cannot be used as a filter. */
	tasks?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The template associated with this mailing. You can use only the attribute id to filter mailings by template (e.g. filter[template][id]=X). */
	template?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user associated with this mailing. You can use only the attribute id to filter mailings by user (e.g. filter[user][id]=X). */
	user?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A representation of a platform-related email. */
export type OutreachMailingResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachMailingAttributesOutput | null;
	relationships?: OutreachMailingRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachOpportunityAttributesOutput = {
	/** The amount the opportunity is worth. */
	amount?: number | null;
	/** The precise amount that the opportunity is worth. */
	amountPrecise?: string | null;
	/** The date the opportunity is expected to close. */
	closeDate?: string | null;
	/** The date the opportunity was created. */
	createdAt?: string | null;
	/** The ISO code of the currency this opportunity is in. */
	currencyType?: string | null;
	/** The value of the opportunity's first custom field. */
	custom1?: string | null;
	/** The value of the opportunity's second custom field. */
	custom2?: string | null;
	/** The value of the opportunity's third custom field. */
	custom3?: string | null;
	/** The value of the opportunity's fourth custom field. */
	custom4?: string | null;
	/** The value of the opportunity's fifth custom field. */
	custom5?: string | null;
	/** The value of the opportunity's sixth custom field. */
	custom6?: string | null;
	/** The value of the opportunity's seventh custom field. */
	custom7?: string | null;
	/** The value of the opportunity's eighth custom field. */
	custom8?: string | null;
	/** The value of the opportunity's ninth custom field. */
	custom9?: string | null;
	/** The value of the opportunity's 10th custom field. */
	custom10?: string | null;
	/** The value of the opportunity's 11th custom field. */
	custom11?: string | null;
	/** The value of the opportunity's 12th custom field. */
	custom12?: string | null;
	/** The value of the opportunity's 13th custom field. */
	custom13?: string | null;
	/** The value of the opportunity's 14th custom field. */
	custom14?: string | null;
	/** The value of the opportunity's 15th custom field. */
	custom15?: string | null;
	/** The value of the opportunity's 16th custom field. */
	custom16?: string | null;
	/** The value of the opportunity's 17th custom field. */
	custom17?: string | null;
	/** The value of the opportunity's 18th custom field. */
	custom18?: string | null;
	/** The value of the opportunity's 19th custom field. */
	custom19?: string | null;
	/** The value of the opportunity's 20th custom field. */
	custom20?: string | null;
	/** The value of the opportunity's 21st custom field. */
	custom21?: string | null;
	/** The value of the opportunity's 22nd custom field. */
	custom22?: string | null;
	/** The value of the opportunity's 23rd custom field. */
	custom23?: string | null;
	/** The value of the opportunity's 24th custom field. */
	custom24?: string | null;
	/** The value of the opportunity's 25th custom field. */
	custom25?: string | null;
	/** The value of the opportunity's 26th custom field. */
	custom26?: string | null;
	/** The value of the opportunity's 27th custom field. */
	custom27?: string | null;
	/** The value of the opportunity's 28th custom field. */
	custom28?: string | null;
	/** The value of the opportunity's 29th custom field. */
	custom29?: string | null;
	/** The value of the opportunity's 30th custom field. */
	custom30?: string | null;
	/** The value of the opportunity's 31st custom field. */
	custom31?: string | null;
	/** The value of the opportunity's 32nd custom field. */
	custom32?: string | null;
	/** The value of the opportunity's 33rd custom field. */
	custom33?: string | null;
	/** The value of the opportunity's 34th custom field. */
	custom34?: string | null;
	/** The value of the opportunity's 35th custom field. */
	custom35?: string | null;
	/** The value of the opportunity's 36th custom field. */
	custom36?: string | null;
	/** The value of the opportunity's 37th custom field. */
	custom37?: string | null;
	/** The value of the opportunity's 38th custom field. */
	custom38?: string | null;
	/** The value of the opportunity's 39th custom field. */
	custom39?: string | null;
	/** The value of the opportunity's 40th custom field. */
	custom40?: string | null;
	/** The value of the opportunity's 41st custom field. */
	custom41?: string | null;
	/** The value of the opportunity's 42nd custom field. */
	custom42?: string | null;
	/** The value of the opportunity's 43rd custom field. */
	custom43?: string | null;
	/** The value of the opportunity's 44th custom field. */
	custom44?: string | null;
	/** The value of the opportunity's 45th custom field. */
	custom45?: string | null;
	/** The value of the opportunity's 46th custom field. */
	custom46?: string | null;
	/** The value of the opportunity's 47th custom field. */
	custom47?: string | null;
	/** The value of the opportunity's 48th custom field. */
	custom48?: string | null;
	/** The value of the opportunity's 49th custom field. */
	custom49?: string | null;
	/** The value of the opportunity's 50th custom field. */
	custom50?: string | null;
	/** The value of the opportunity's 51st custom field. */
	custom51?: string | null;
	/** The value of the opportunity's 52nd custom field. */
	custom52?: string | null;
	/** The value of the opportunity's 53rd custom field. */
	custom53?: string | null;
	/** The value of the opportunity's 54th custom field. */
	custom54?: string | null;
	/** The value of the opportunity's 55th custom field. */
	custom55?: string | null;
	/** The value of the opportunity's 56th custom field. */
	custom56?: string | null;
	/** The value of the opportunity's 57th custom field. */
	custom57?: string | null;
	/** The value of the opportunity's 58th custom field. */
	custom58?: string | null;
	/** The value of the opportunity's 59th custom field. */
	custom59?: string | null;
	/** The value of the opportunity's 60th custom field. */
	custom60?: string | null;
	/** The value of the opportunity's 61st custom field. */
	custom61?: string | null;
	/** The value of the opportunity's 62nd custom field. */
	custom62?: string | null;
	/** The value of the opportunity's 63rd custom field. */
	custom63?: string | null;
	/** The value of the opportunity's 64th custom field. */
	custom64?: string | null;
	/** The value of the opportunity's 65th custom field. */
	custom65?: string | null;
	/** The value of the opportunity's 66th custom field. */
	custom66?: string | null;
	/** The value of the opportunity's 67th custom field. */
	custom67?: string | null;
	/** The value of the opportunity's 68th custom field. */
	custom68?: string | null;
	/** The value of the opportunity's 69th custom field. */
	custom69?: string | null;
	/** The value of the opportunity's 70th custom field. */
	custom70?: string | null;
	/** The value of the opportunity's 71st custom field. */
	custom71?: string | null;
	/** The value of the opportunity's 72nd custom field. */
	custom72?: string | null;
	/** The value of the opportunity's 73rd custom field. */
	custom73?: string | null;
	/** The value of the opportunity's 74th custom field. */
	custom74?: string | null;
	/** The value of the opportunity's 75th custom field. */
	custom75?: string | null;
	/** The value of the opportunity's 76th custom field. */
	custom76?: string | null;
	/** The value of the opportunity's 77th custom field. */
	custom77?: string | null;
	/** The value of the opportunity's 78th custom field. */
	custom78?: string | null;
	/** The value of the opportunity's 79th custom field. */
	custom79?: string | null;
	/** The value of the opportunity's 80th custom field. */
	custom80?: string | null;
	/** The value of the opportunity's 81st custom field. */
	custom81?: string | null;
	/** The value of the opportunity's 82nd custom field. */
	custom82?: string | null;
	/** The value of the opportunity's 83rd custom field. */
	custom83?: string | null;
	/** The value of the opportunity's 84th custom field. */
	custom84?: string | null;
	/** The value of the opportunity's 85th custom field. */
	custom85?: string | null;
	/** The value of the opportunity's 86th custom field. */
	custom86?: string | null;
	/** The value of the opportunity's 87th custom field. */
	custom87?: string | null;
	/** The value of the opportunity's 88th custom field. */
	custom88?: string | null;
	/** The value of the opportunity's 89th custom field. */
	custom89?: string | null;
	/** The value of the opportunity's 90th custom field. */
	custom90?: string | null;
	/** The value of the opportunity's 91st custom field. */
	custom91?: string | null;
	/** The value of the opportunity's 92nd custom field. */
	custom92?: string | null;
	/** The value of the opportunity's 93rd custom field. */
	custom93?: string | null;
	/** The value of the opportunity's 94th custom field. */
	custom94?: string | null;
	/** The value of the opportunity's 95th custom field. */
	custom95?: string | null;
	/** The value of the opportunity's 96th custom field. */
	custom96?: string | null;
	/** The value of the opportunity's 97th custom field. */
	custom97?: string | null;
	/** The value of the opportunity's 98th custom field. */
	custom98?: string | null;
	/** The value of the opportunity's 99th custom field. */
	custom99?: string | null;
	/** The value of the opportunity's 100th custom field. */
	custom100?: string | null;
	/** The value of the opportunity’s 101st custom field. */
	custom101?: string | null;
	/** The value of the opportunity’s 102nd custom field. */
	custom102?: string | null;
	/** The value of the opportunity’s 103rd custom field. */
	custom103?: string | null;
	/** The value of the opportunity’s 104th custom field. */
	custom104?: string | null;
	/** The value of the opportunity’s 105th custom field. */
	custom105?: string | null;
	/** The value of the opportunity’s 106th custom field. */
	custom106?: string | null;
	/** The value of the opportunity’s 107th custom field. */
	custom107?: string | null;
	/** The value of the opportunity’s 108th custom field. */
	custom108?: string | null;
	/** The value of the opportunity’s 109th custom field. */
	custom109?: string | null;
	/** The value of the opportunity’s 110th custom field. */
	custom110?: string | null;
	/** The value of the opportunity’s 111th custom field. */
	custom111?: string | null;
	/** The value of the opportunity’s 112th custom field. */
	custom112?: string | null;
	/** The value of the opportunity’s 113th custom field. */
	custom113?: string | null;
	/** The value of the opportunity’s 114th custom field. */
	custom114?: string | null;
	/** The value of the opportunity’s 115th custom field. */
	custom115?: string | null;
	/** The value of the opportunity’s 116th custom field. */
	custom116?: string | null;
	/** The value of the opportunity’s 117th custom field. */
	custom117?: string | null;
	/** The value of the opportunity’s 118th custom field. */
	custom118?: string | null;
	/** The value of the opportunity’s 119th custom field. */
	custom119?: string | null;
	/** The value of the opportunity’s 120th custom field. */
	custom120?: string | null;
	/** The value of the opportunity’s 121st custom field. */
	custom121?: string | null;
	/** The value of the opportunity’s 122nd custom field. */
	custom122?: string | null;
	/** The value of the opportunity’s 123rd custom field. */
	custom123?: string | null;
	/** The value of the opportunity’s 124th custom field. */
	custom124?: string | null;
	/** The value of the opportunity’s 125th custom field. */
	custom125?: string | null;
	/** The value of the opportunity’s 126th custom field. */
	custom126?: string | null;
	/** The value of the opportunity’s 127th custom field. */
	custom127?: string | null;
	/** The value of the opportunity’s 128th custom field. */
	custom128?: string | null;
	/** The value of the opportunity’s 129th custom field. */
	custom129?: string | null;
	/** The value of the opportunity’s 130th custom field. */
	custom130?: string | null;
	/** The value of the opportunity’s 131st custom field. */
	custom131?: string | null;
	/** The value of the opportunity’s 132nd custom field. */
	custom132?: string | null;
	/** The value of the opportunity’s 133rd custom field. */
	custom133?: string | null;
	/** The value of the opportunity’s 134th custom field. */
	custom134?: string | null;
	/** The value of the opportunity’s 135th custom field. */
	custom135?: string | null;
	/** The value of the opportunity’s 136th custom field. */
	custom136?: string | null;
	/** The value of the opportunity’s 137th custom field. */
	custom137?: string | null;
	/** The value of the opportunity’s 138th custom field. */
	custom138?: string | null;
	/** The value of the opportunity’s 139th custom field. */
	custom139?: string | null;
	/** The value of the opportunity’s 140th custom field. */
	custom140?: string | null;
	/** The value of the opportunity’s 141st custom field. */
	custom141?: string | null;
	/** The value of the opportunity’s 142nd custom field. */
	custom142?: string | null;
	/** The value of the opportunity’s 143rd custom field. */
	custom143?: string | null;
	/** The value of the opportunity’s 144th custom field. */
	custom144?: string | null;
	/** The value of the opportunity’s 145th custom field. */
	custom145?: string | null;
	/** The value of the opportunity’s 146th custom field. */
	custom146?: string | null;
	/** The value of the opportunity’s 147th custom field. */
	custom147?: string | null;
	/** The value of the opportunity’s 148th custom field. */
	custom148?: string | null;
	/** The value of the opportunity’s 149th custom field. */
	custom149?: string | null;
	/** The value of the opportunity’s 150th custom field. */
	custom150?: string | null;
	/** A custom ID for the opportunity, often referencing an ID in an external system. */
	customId?: string | null;
	/** A description of the opportunity. */
	description?: string | null;
	/** The date the opportunity was created in the external system. */
	externalCreatedAt?: string | null;
	/** The date the opportunity was last updated in the external system. */
	externalUpdatedAt?: string | null;
	/** The category or classification used to predict the likelihood of closing an opportunity. */
	forecastCategory?: string | null;
	/** Source of this opportunity, such as Advertisement or Trade Show */
	leadSource?: string | null;
	/** The reason why an opportunity or deal was lost. */
	lostReason?: string | null;
	/** A link to the SamePlan MAP (Mutual Action Plan) associated with this opportunity. */
	mapLink?: string | null;
	/** The next event in the timeline that has yet to be completed for the SamePlan MAP (Mutual Action Plan). */
	mapNextSteps?: string | null;
	/** The status of the SamePlan MAP (Mutual Action Plan) based on how well both parties are trending towards the plan. */
	mapStatus?: string | null;
	/** The name of the opportunity. */
	name?: string | null;
	/** The next step to take for the opportunity. */
	nextStep?: string | null;
	/** The type of opportunity. */
	opportunityType?: string | null;
	/** The chances of the opportunity succeeding, represented as a percentage. */
	probability?: number | null;
	/** The ID of the sales rep that prospects the opportunity. */
	prospectingRepId?: string | null;
	/** The type or category of the record, such as Opportunity, Lead, or Deal, used to classify and organize different stages in the sales process */
	recordType?: string | null;
	/** The ID of the sharing team associated with this object. Access is currently in beta. */
	sharingTeamId?: string | null;
	/** Tags associated with the opportunity. */
	tags?: Array<string> | null;
	/** The last time an event happened for an opportunity. */
	touchedAt?: string | null;
	/** The date a prospect was soft deleted. */
	trashedAt?: string | null;
	/** The date the opportunity was last updated. */
	updatedAt?: string | null;
};

export type OutreachOpportunityProspectRoleAttributesOutput = {
	/** The date and time the role was created. */
	createdAt?: string | null;
	/** A boolean value indicating if this prospect is the primary contact within an opportunity. */
	primary?: boolean | null;
	/** A string value representing the role. */
	role?: string | null;
	/** The date and time the role was last updated. */
	updatedAt?: string | null;
};

export type OutreachOpportunityProspectRoleRelationshipsOutput = {
	/** The opportunity associated with the role. You can use only the attribute id to filter opportunityProspectRoles by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect associated with the role. You can use only the attribute id to filter opportunityProspectRoles by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A prospect's role and association with an opportunity */
export type OutreachOpportunityProspectRoleResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachOpportunityProspectRoleAttributesOutput | null;
	relationships?: OutreachOpportunityProspectRoleRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachOpportunityRelationshipsOutput = {
	/** The account the opportunity is for. You can use attributes id and name to filter opportunities by account (e.g. filter[account][id]=X). */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the opportunity. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The current stage of the opportunity. You can use only the attribute id to filter opportunities by stage (e.g. filter[stage][id]=X). */
	opportunityStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user who owns the opportunity. You can use only the attribute id to filter opportunities by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospects associated with this opportunity. You can use only the attribute id to filter opportunities by prospects (e.g. filter[prospects][id]=X). */
	prospects?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The current stage of the opportunity. You can use only the attribute id to filter opportunities by stage (e.g. filter[stage][id]=X). */
	stage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The updater of the opportunity. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. */
export type OutreachOpportunityResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachOpportunityAttributesOutput | null;
	relationships?: OutreachOpportunityRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachOpportunityStageAttributesOutput = {
	/** The color used to label and highlight the opportunity stage. */
	color?: string | null;
	/** The date and time the opportunity stage was created. */
	createdAt?: string | null;
	/** Either true or flase, whether or not the opportunity stage represents an open or closed state of an opportunity. */
	isClosed?: boolean | null;
	/** The name of the opportunity stage. */
	name?: string | null;
	/** The order of the opportunity stage. */
	order?: number | null;
	/** The date and time the opportunity stage was last updated. */
	updatedAt?: string | null;
};

export type OutreachOpportunityStageRelationshipsOutput = {
	/** The creator of the opportunity. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The opportunities currently associated with the opportunity stage. Relationship opportunities cannot be used as a filter. */
	opportunities?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance. */
export type OutreachOpportunityStageResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachOpportunityStageAttributesOutput | null;
	relationships?: OutreachOpportunityStageRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachOrgSettingAttributesOutput = {
	/** Comma separated list of contact email addresses that are blocked. */
	contactExclusions?: string | null;
	/** Comma separated list of prospect email addresses blocked */
	prospectEmailExclusions?: string | null;
	/** Comma separated list of email addresses that are blocked */
	sendExclusions?: string | null;
};

export type OutreachOrgSettingRelationshipsOutput = Record<
	string,
	OutreachJsonValue
>;

/** The collection of settings for an Org. */
export type OutreachOrgSettingResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachOrgSettingAttributesOutput | null;
	relationships?: OutreachOrgSettingRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachPersonaAttributesOutput = {
	/** The date and time the persona was created. */
	createdAt?: string | null;
	/** A description of the persona. */
	description?: string | null;
	/** The name of the persona (e.g. "Sales Rep"). */
	name?: string | null;
	/** The date and time the persona was last updated. */
	updatedAt?: string | null;
};

export type OutreachPersonaRelationshipsOutput = {
	/** The prospects with this persona. Relationship prospects cannot be used as a filter. */
	prospects?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of a person, used for categorizing Prospects. */
export type OutreachPersonaResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachPersonaAttributesOutput | null;
	relationships?: OutreachPersonaRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachPhoneNumberAttributesOutput = {
	/** The country code (e.g. US) */
	countryCode?: string | null;
	/** The date and time the phone number was created. */
	createdAt?: string | null;
	/** Phone number extension (e.g. 123) */
	extension?: string | null;
	/** The phone number (e.g. +18889387356) */
	number?: string | null;
	/** Ordered position in list of numbers */
	order?: number | null;
	/** Type of phone (mobile, work, home, voip, and other) */
	phoneType?: string | null;
	/** Unformatted phone number */
	rawNumber?: string | null;
	/** The status of the number */
	status?: string | null;
	/** Time the status was updated */
	statusChangedAt?: string | null;
	/** The date and time the phone number was last updated. */
	updatedAt?: string | null;
};

export type OutreachPhoneNumberRelationshipsOutput = {
	/** The owning prospect You can use only the attribute id to filter phoneNumbers by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A prospect's phone number */
export type OutreachPhoneNumberResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachPhoneNumberAttributesOutput | null;
	relationships?: OutreachPhoneNumberRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachProductAttributesOutput = {
	/** The Type of Product. Options Include: Own, Competitor, Complimentary. */
	classification?: string | null;
	/** Unique code of a product. */
	code?: string | null;
	/** The date and time the task was created. */
	createdAt?: string | null;
	/** The value of the product's first custom field. */
	custom1?: string | null;
	/** The value of the product's second custom field. */
	custom2?: string | null;
	/** The value of the product's third custom field. */
	custom3?: string | null;
	/** The value of the product's fourth custom field. */
	custom4?: string | null;
	/** The value of the product's fifth custom field. */
	custom5?: string | null;
	/** The value of the product's sixth custom field. */
	custom6?: string | null;
	/** The value of the product's seventh custom field. */
	custom7?: string | null;
	/** The value of the product's eight custom field. */
	custom8?: string | null;
	/** The value of the product's ninth custom field. */
	custom9?: string | null;
	/** The value of the product's 10th custom field. */
	custom10?: string | null;
	/** The value of the product's 11th custom field. */
	custom11?: string | null;
	/** The value of the product's 12th custom field. */
	custom12?: string | null;
	/** The value of the product's 13th custom field. */
	custom13?: string | null;
	/** The value of the product's 14th custom field. */
	custom14?: string | null;
	/** The value of the product's 15th custom field. */
	custom15?: string | null;
	/** The value of the product's 16th custom field. */
	custom16?: string | null;
	/** The value of the product's 17th custom field. */
	custom17?: string | null;
	/** The value of the product's 18th custom field. */
	custom18?: string | null;
	/** The value of the product's 19th custom field. */
	custom19?: string | null;
	/** The value of the product's 20th custom field. */
	custom20?: string | null;
	/** The value of the product's 21st custom field. */
	custom21?: string | null;
	/** The value of the product's 22nd custom field. */
	custom22?: string | null;
	/** The value of the product's 23rd custom field. */
	custom23?: string | null;
	/** The value of the product's 24th custom field. */
	custom24?: string | null;
	/** The value of the product's 25th custom field. */
	custom25?: string | null;
	/** The value of the product's 26th custom field. */
	custom26?: string | null;
	/** The value of the product's 27th custom field. */
	custom27?: string | null;
	/** The value of the product's 28th custom field. */
	custom28?: string | null;
	/** The value of the product's 29th custom field. */
	custom29?: string | null;
	/** The value of the product's 30th custom field. */
	custom30?: string | null;
	/** The value of the product's 31st custom field. */
	custom31?: string | null;
	/** The value of the product's 32nd custom field. */
	custom32?: string | null;
	/** The value of the product's 33rd custom field. */
	custom33?: string | null;
	/** The value of the product's 34th custom field. */
	custom34?: string | null;
	/** The value of the product's 35th custom field. */
	custom35?: string | null;
	/** The value of the product's 36th custom field. */
	custom36?: string | null;
	/** The value of the product's 37th custom field. */
	custom37?: string | null;
	/** The value of the product's 38th custom field. */
	custom38?: string | null;
	/** The value of the product's 39th custom field. */
	custom39?: string | null;
	/** The value of the product's 40th custom field. */
	custom40?: string | null;
	/** The value of the product's 41st custom field. */
	custom41?: string | null;
	/** The value of the product's 42nd custom field. */
	custom42?: string | null;
	/** The value of the product's 43rd custom field. */
	custom43?: string | null;
	/** The value of the product's 44th custom field. */
	custom44?: string | null;
	/** The value of the product's 45th custom field. */
	custom45?: string | null;
	/** The value of the product's 46th custom field. */
	custom46?: string | null;
	/** The value of the product's 47th custom field. */
	custom47?: string | null;
	/** The value of the product's 48th custom field. */
	custom48?: string | null;
	/** The value of the product's 49th custom field. */
	custom49?: string | null;
	/** The value of the product's 50th custom field. */
	custom50?: string | null;
	/** The value of the product's 51st custom field. */
	custom51?: string | null;
	/** The value of the product's 52nd custom field. */
	custom52?: string | null;
	/** The value of the product's 53rd custom field. */
	custom53?: string | null;
	/** The value of the product's 54th custom field. */
	custom54?: string | null;
	/** The value of the product's 55th custom field. */
	custom55?: string | null;
	/** The value of the product's 56th custom field. */
	custom56?: string | null;
	/** The value of the product's 57th custom field. */
	custom57?: string | null;
	/** The value of the product's 58th custom field. */
	custom58?: string | null;
	/** The value of the product's 59th custom field. */
	custom59?: string | null;
	/** The value of the product's 60th custom field. */
	custom60?: string | null;
	/** The value of the product's 61st custom field. */
	custom61?: string | null;
	/** The value of the product's 62nd custom field. */
	custom62?: string | null;
	/** The value of the product's 63rd custom field. */
	custom63?: string | null;
	/** The value of the product's 64th custom field. */
	custom64?: string | null;
	/** The value of the product's 65th custom field. */
	custom65?: string | null;
	/** The value of the product's 66th custom field. */
	custom66?: string | null;
	/** The value of the product's 67th custom field. */
	custom67?: string | null;
	/** The value of the product's 68th custom field. */
	custom68?: string | null;
	/** The value of the product's 69th custom field. */
	custom69?: string | null;
	/** The value of the product's 70th custom field. */
	custom70?: string | null;
	/** The value of the product's 71st custom field. */
	custom71?: string | null;
	/** The value of the product's 72nd custom field. */
	custom72?: string | null;
	/** The value of the product's 73rd custom field. */
	custom73?: string | null;
	/** The value of the product's 74th custom field. */
	custom74?: string | null;
	/** The value of the product's 75th custom field. */
	custom75?: string | null;
	/** The value of the product's 76th custom field. */
	custom76?: string | null;
	/** The value of the product's 77th custom field. */
	custom77?: string | null;
	/** The value of the product's 78th custom field. */
	custom78?: string | null;
	/** The value of the product's 79th custom field. */
	custom79?: string | null;
	/** The value of the product's 80th custom field. */
	custom80?: string | null;
	/** The value of the product's 81st custom field. */
	custom81?: string | null;
	/** The value of the product's 82nd custom field. */
	custom82?: string | null;
	/** The value of the product's 83rd custom field. */
	custom83?: string | null;
	/** The value of the product's 84th custom field. */
	custom84?: string | null;
	/** The value of the product's 85th custom field. */
	custom85?: string | null;
	/** The value of the product's 86th custom field. */
	custom86?: string | null;
	/** The value of the product's 87th custom field. */
	custom87?: string | null;
	/** The value of the product's 88th custom field. */
	custom88?: string | null;
	/** The value of the product's 89th custom field. */
	custom89?: string | null;
	/** The value of the product's 90th custom field. */
	custom90?: string | null;
	/** The value of the product's 91st custom field. */
	custom91?: string | null;
	/** The value of the product's 92nd custom field. */
	custom92?: string | null;
	/** The value of the product's 93rd custom field. */
	custom93?: string | null;
	/** The value of the product's 94th custom field. */
	custom94?: string | null;
	/** The value of the product's 95th custom field. */
	custom95?: string | null;
	/** The value of the product's 96th custom field. */
	custom96?: string | null;
	/** The value of the product's 97th custom field. */
	custom97?: string | null;
	/** The value of the product's 98th custom field. */
	custom98?: string | null;
	/** The value of the product's 99th custom field. */
	custom99?: string | null;
	/** The value of the product's 100th custom field. */
	custom100?: string | null;
	/** The value of the product's 101st custom field. */
	custom101?: string | null;
	/** The value of the product's 102nd custom field. */
	custom102?: string | null;
	/** The value of the product's 103rd custom field. */
	custom103?: string | null;
	/** The value of the product's 104th custom field. */
	custom104?: string | null;
	/** The value of the product's 105th custom field. */
	custom105?: string | null;
	/** The value of the product's 106th custom field. */
	custom106?: string | null;
	/** The value of the product's 107th custom field. */
	custom107?: string | null;
	/** The value of the product's 108th custom field. */
	custom108?: string | null;
	/** The value of the product's 109th custom field. */
	custom109?: string | null;
	/** The value of the product's 110th custom field. */
	custom110?: string | null;
	/** The value of the product's 111th custom field. */
	custom111?: string | null;
	/** The value of the product's 112th custom field. */
	custom112?: string | null;
	/** The value of the product's 113th custom field. */
	custom113?: string | null;
	/** The value of the product's 114th custom field. */
	custom114?: string | null;
	/** The value of the product's 115th custom field. */
	custom115?: string | null;
	/** The value of the product's 116th custom field. */
	custom116?: string | null;
	/** The value of the product's 117th custom field. */
	custom117?: string | null;
	/** The value of the product's 118th custom field. */
	custom118?: string | null;
	/** The value of the product's 119th custom field. */
	custom119?: string | null;
	/** The value of the product's 120th custom field. */
	custom120?: string | null;
	/** The value of the product's 121st custom field. */
	custom121?: string | null;
	/** The value of the product's 122nd custom field. */
	custom122?: string | null;
	/** The value of the product's 123rd custom field. */
	custom123?: string | null;
	/** The value of the product's 124th custom field. */
	custom124?: string | null;
	/** The value of the product's 125th custom field. */
	custom125?: string | null;
	/** The value of the product's 126th custom field. */
	custom126?: string | null;
	/** The value of the product's 127th custom field. */
	custom127?: string | null;
	/** The value of the product's 128th custom field. */
	custom128?: string | null;
	/** The value of the product's 129th custom field. */
	custom129?: string | null;
	/** The value of the product's 130th custom field. */
	custom130?: string | null;
	/** The value of the product's 131st custom field. */
	custom131?: string | null;
	/** The value of the product's 132nd custom field. */
	custom132?: string | null;
	/** The value of the product's 133rd custom field. */
	custom133?: string | null;
	/** The value of the product's 134th custom field. */
	custom134?: string | null;
	/** The value of the product's 135th custom field. */
	custom135?: string | null;
	/** The value of the product's 136th custom field. */
	custom136?: string | null;
	/** The value of the product's 137th custom field. */
	custom137?: string | null;
	/** The value of the product's 138th custom field. */
	custom138?: string | null;
	/** The value of the product's 139th custom field. */
	custom139?: string | null;
	/** The value of the product's 140th custom field. */
	custom140?: string | null;
	/** The value of the product's 141st custom field. */
	custom141?: string | null;
	/** The value of the product's 142nd custom field. */
	custom142?: string | null;
	/** The value of the product's 143rd custom field. */
	custom143?: string | null;
	/** The value of the product's 144th custom field. */
	custom144?: string | null;
	/** The value of the product's 145th custom field. */
	custom145?: string | null;
	/** The value of the product's 146th custom field. */
	custom146?: string | null;
	/** The value of the product's 147th custom field. */
	custom147?: string | null;
	/** The value of the product's 148th custom field. */
	custom148?: string | null;
	/** The value of the product's 149th custom field. */
	custom149?: string | null;
	/** The value of the product's 150th custom field. */
	custom150?: string | null;
	/** A boolean value whether the product has deleted or not. */
	deleted?: boolean | null;
	/** A custom description of the product. */
	description?: string | null;
	/** Name of a product. */
	name?: string | null;
	/** Name of Product Family associated with the Product. */
	productFamily?: string | null;
	/** A boolean value whether the product is active or not. */
	status?: boolean | null;
	/** Unit of the product; for example, kilograms, liters, or cases. */
	unitOfMeasure?: string | null;
	/** The date and time the task was last updated. */
	updatedAt?: string | null;
	/** Website URL of this product. */
	website?: string | null;
};

export type OutreachProductRelationshipsOutput = {
	/** The creator of this task. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of this task. */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	purchases?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Contains all the list of products and maintained by the admin. */
export type OutreachProductResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachProductAttributesOutput | null;
	relationships?: OutreachProductRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachProfileAttributesOutput = {
	/** The date and time the team was created. */
	createdAt?: string | null;
	/** Flag that indicates whether the profile provides admin access. */
	isAdmin?: boolean | null;
	/** The name of the profile (e.g. "Admin"). */
	name?: string | null;
	/** The special id flag assigned to the profile (i.e. admin or default) */
	specialId?: string | null;
	/** The date and time the team was last updated. */
	updatedAt?: string | null;
};

export type OutreachProfileRelationshipsOutput = Record<
	string,
	OutreachJsonValue
>;

/** Controls what you can see and do within Outreach */
export type OutreachProfileResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachProfileAttributesOutput | null;
	relationships?: OutreachProfileRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachProspectAttributesOutput = {
	/** The date and time the prospect was added to any system. */
	addedAt?: string | null;
	/** The prospect’s city (e.g. "Seattle"). */
	addressCity?: string | null;
	/** The prospect’s country (e.g. "USA"). */
	addressCountry?: string | null;
	/** The prospect’s state (e.g. "Washington"). */
	addressState?: string | null;
	/** The prospect’s street address (e.g. "1441 N 34th St"). */
	addressStreet?: string | null;
	/** The prospect’s second street address, if applicable. */
	addressStreet2?: string | null;
	/** The prospect’s postal code (e.g. "98103"). */
	addressZip?: string | null;
	/** The prospect’s AngelList URL. */
	angelListUrl?: string | null;
	/** The date and time the prospect is available to contact again. */
	availableAt?: string | null;
	/** Whether the prospect is opted out of calling, or opted out in general if granular opt-out is not enabled. */
	callOptedOut?: boolean | null;
	/** A string ("opted_in", "opted_out", "null") that represents whether a prospect has opted into or out of calls. */
	callsOptStatus?: string | null;
	/** The date and time the prospect opted in/out of calls. */
	callsOptedAt?: string | null;
	/** The name of the campaign the prospect is associated with. */
	campaignName?: string | null;
	/** The number of clicks the prospect has made since the last touch point. */
	clickCount?: number | null;
	/** The name of the company the prospect works at. If associated with an account, this is the name of the account. (e.g. Acme International). */
	company?: string | null;
	/** The last 12 months of email contact history with the prospect, with the current month being the last element. The format for each month is '[inboundCount, outboundCount]'. Note: Retrieving this field will slow down the queries. Unless this field is required, it is best to filter it out. See… */
	contactHistogram?: Array<OutreachJsonValue> | null;
	/** The date and time the prospect was created. */
	createdAt?: string | null;
	/** The value of the prospect’s first custom field. */
	custom1?: string | null;
	/** The value of the prospect’s second custom field. */
	custom2?: string | null;
	/** The value of the prospect’s third custom field. */
	custom3?: string | null;
	/** The value of the prospect’s fourth custom field. */
	custom4?: string | null;
	/** The value of the prospect’s fifth custom field. */
	custom5?: string | null;
	/** The value of the prospect’s sixth custom field. */
	custom6?: string | null;
	/** The value of the prospect’s seventh custom field. */
	custom7?: string | null;
	/** The value of the prospect’s eight custom field. */
	custom8?: string | null;
	/** The value of the prospect’s ninth custom field. */
	custom9?: string | null;
	/** The value of the prospect’s 10th custom field. */
	custom10?: string | null;
	/** The value of the prospect’s 11th custom field. */
	custom11?: string | null;
	/** The value of the prospect’s 12th custom field. */
	custom12?: string | null;
	/** The value of the prospect’s 13th custom field. */
	custom13?: string | null;
	/** The value of the prospect’s 14th custom field. */
	custom14?: string | null;
	/** The value of the prospect’s 15th custom field. */
	custom15?: string | null;
	/** The value of the prospect’s 16th custom field. */
	custom16?: string | null;
	/** The value of the prospect’s 17th custom field. */
	custom17?: string | null;
	/** The value of the prospect’s 18th custom field. */
	custom18?: string | null;
	/** The value of the prospect’s 19th custom field. */
	custom19?: string | null;
	/** The value of the prospect’s 20th custom field. */
	custom20?: string | null;
	/** The value of the prospect’s 21st custom field. */
	custom21?: string | null;
	/** The value of the prospect’s 22nd custom field. */
	custom22?: string | null;
	/** The value of the prospect’s 23rd custom field. */
	custom23?: string | null;
	/** The value of the prospect’s 24th custom field. */
	custom24?: string | null;
	/** The value of the prospect’s 25th custom field. */
	custom25?: string | null;
	/** The value of the prospect’s 26th custom field. */
	custom26?: string | null;
	/** The value of the prospect’s 27th custom field. */
	custom27?: string | null;
	/** The value of the prospect’s 28th custom field. */
	custom28?: string | null;
	/** The value of the prospect’s 29th custom field. */
	custom29?: string | null;
	/** The value of the prospect’s 30th custom field. */
	custom30?: string | null;
	/** The value of the prospect’s 31st custom field. */
	custom31?: string | null;
	/** The value of the prospect’s 32nd custom field. */
	custom32?: string | null;
	/** The value of the prospect’s 33rd custom field. */
	custom33?: string | null;
	/** The value of the prospect’s 34th custom field. */
	custom34?: string | null;
	/** The value of the prospect’s 35th custom field. */
	custom35?: string | null;
	/** The value of the prospect’s 36th custom field. */
	custom36?: string | null;
	/** The value of the prospect’s 37th custom field. */
	custom37?: string | null;
	/** The value of the prospect’s 38th custom field. */
	custom38?: string | null;
	/** The value of the prospect’s 39th custom field. */
	custom39?: string | null;
	/** The value of the prospect’s 40th custom field. */
	custom40?: string | null;
	/** The value of the prospect’s 41st custom field. */
	custom41?: string | null;
	/** The value of the prospect’s 42nd custom field. */
	custom42?: string | null;
	/** The value of the prospect’s 43rd custom field. */
	custom43?: string | null;
	/** The value of the prospect’s 44th custom field. */
	custom44?: string | null;
	/** The value of the prospect’s 45th custom field. */
	custom45?: string | null;
	/** The value of the prospect’s 46th custom field. */
	custom46?: string | null;
	/** The value of the prospect’s 47th custom field. */
	custom47?: string | null;
	/** The value of the prospect’s 48th custom field. */
	custom48?: string | null;
	/** The value of the prospect’s 49th custom field. */
	custom49?: string | null;
	/** The value of the prospect’s 50th custom field. */
	custom50?: string | null;
	/** The value of the prospect’s 51st custom field. */
	custom51?: string | null;
	/** The value of the prospect’s 52nd custom field. */
	custom52?: string | null;
	/** The value of the prospect’s 53rd custom field. */
	custom53?: string | null;
	/** The value of the prospect’s 54th custom field. */
	custom54?: string | null;
	/** The value of the prospect’s 55th custom field. */
	custom55?: string | null;
	/** The value of the prospect’s 56th custom field. */
	custom56?: string | null;
	/** The value of the prospect’s 57th custom field. */
	custom57?: string | null;
	/** The value of the prospect’s 58th custom field. */
	custom58?: string | null;
	/** The value of the prospect’s 59th custom field. */
	custom59?: string | null;
	/** The value of the prospect’s 60th custom field. */
	custom60?: string | null;
	/** The value of the prospect’s 61st custom field. */
	custom61?: string | null;
	/** The value of the prospect’s 62nd custom field. */
	custom62?: string | null;
	/** The value of the prospect’s 63rd custom field. */
	custom63?: string | null;
	/** The value of the prospect’s 64th custom field. */
	custom64?: string | null;
	/** The value of the prospect’s 65th custom field. */
	custom65?: string | null;
	/** The value of the prospect’s 66th custom field. */
	custom66?: string | null;
	/** The value of the prospect’s 67th custom field. */
	custom67?: string | null;
	/** The value of the prospect’s 68th custom field. */
	custom68?: string | null;
	/** The value of the prospect’s 69th custom field. */
	custom69?: string | null;
	/** The value of the prospect’s 70th custom field. */
	custom70?: string | null;
	/** The value of the prospect’s 71st custom field. */
	custom71?: string | null;
	/** The value of the prospect’s 72nd custom field. */
	custom72?: string | null;
	/** The value of the prospect’s 73rd custom field. */
	custom73?: string | null;
	/** The value of the prospect’s 74th custom field. */
	custom74?: string | null;
	/** The value of the prospect’s 75th custom field. */
	custom75?: string | null;
	/** The value of the prospect’s 76th custom field. */
	custom76?: string | null;
	/** The value of the prospect’s 77th custom field. */
	custom77?: string | null;
	/** The value of the prospect’s 78th custom field. */
	custom78?: string | null;
	/** The value of the prospect’s 79th custom field. */
	custom79?: string | null;
	/** The value of the prospect’s 80th custom field. */
	custom80?: string | null;
	/** The value of the prospect’s 81st custom field. */
	custom81?: string | null;
	/** The value of the prospect’s 82nd custom field. */
	custom82?: string | null;
	/** The value of the prospect’s 83rd custom field. */
	custom83?: string | null;
	/** The value of the prospect’s 84th custom field. */
	custom84?: string | null;
	/** The value of the prospect’s 85th custom field. */
	custom85?: string | null;
	/** The value of the prospect’s 86th custom field. */
	custom86?: string | null;
	/** The value of the prospect’s 87th custom field. */
	custom87?: string | null;
	/** The value of the prospect’s 88th custom field. */
	custom88?: string | null;
	/** The value of the prospect’s 89th custom field. */
	custom89?: string | null;
	/** The value of the prospect’s 90th custom field. */
	custom90?: string | null;
	/** The value of the prospect’s 91st custom field. */
	custom91?: string | null;
	/** The value of the prospect’s 92nd custom field. */
	custom92?: string | null;
	/** The value of the prospect’s 93rd custom field. */
	custom93?: string | null;
	/** The value of the prospect’s 94th custom field. */
	custom94?: string | null;
	/** The value of the prospect’s 95th custom field. */
	custom95?: string | null;
	/** The value of the prospect’s 96th custom field. */
	custom96?: string | null;
	/** The value of the prospect’s 97th custom field. */
	custom97?: string | null;
	/** The value of the prospect’s 98th custom field. */
	custom98?: string | null;
	/** The value of the prospect’s 99th custom field. */
	custom99?: string | null;
	/** The value of the prospect’s 100th custom field. */
	custom100?: string | null;
	/** The value of the prospect’s 101st custom field. */
	custom101?: string | null;
	/** The value of the prospect’s 102nd custom field. */
	custom102?: string | null;
	/** The value of the prospect’s 103rd custom field. */
	custom103?: string | null;
	/** The value of the prospect’s 104th custom field. */
	custom104?: string | null;
	/** The value of the prospect’s 105th custom field. */
	custom105?: string | null;
	/** The value of the prospect’s 106th custom field. */
	custom106?: string | null;
	/** The value of the prospect’s 107th custom field. */
	custom107?: string | null;
	/** The value of the prospect’s 108th custom field. */
	custom108?: string | null;
	/** The value of the prospect’s 109th custom field. */
	custom109?: string | null;
	/** The value of the prospect’s 110th custom field. */
	custom110?: string | null;
	/** The value of the prospect’s 111th custom field. */
	custom111?: string | null;
	/** The value of the prospect’s 112th custom field. */
	custom112?: string | null;
	/** The value of the prospect’s 113th custom field. */
	custom113?: string | null;
	/** The value of the prospect’s 114th custom field. */
	custom114?: string | null;
	/** The value of the prospect’s 115th custom field. */
	custom115?: string | null;
	/** The value of the prospect’s 116th custom field. */
	custom116?: string | null;
	/** The value of the prospect’s 117th custom field. */
	custom117?: string | null;
	/** The value of the prospect’s 118th custom field. */
	custom118?: string | null;
	/** The value of the prospect’s 119th custom field. */
	custom119?: string | null;
	/** The value of the prospect’s 120th custom field. */
	custom120?: string | null;
	/** The value of the prospect’s 121st custom field. */
	custom121?: string | null;
	/** The value of the prospect’s 122nd custom field. */
	custom122?: string | null;
	/** The value of the prospect’s 123rd custom field. */
	custom123?: string | null;
	/** The value of the prospect’s 124th custom field. */
	custom124?: string | null;
	/** The value of the prospect’s 125th custom field. */
	custom125?: string | null;
	/** The value of the prospect’s 126th custom field. */
	custom126?: string | null;
	/** The value of the prospect’s 127th custom field. */
	custom127?: string | null;
	/** The value of the prospect’s 128th custom field. */
	custom128?: string | null;
	/** The value of the prospect’s 129th custom field. */
	custom129?: string | null;
	/** The value of the prospect’s 130th custom field. */
	custom130?: string | null;
	/** The value of the prospect’s 131st custom field. */
	custom131?: string | null;
	/** The value of the prospect’s 132nd custom field. */
	custom132?: string | null;
	/** The value of the prospect’s 133rd custom field. */
	custom133?: string | null;
	/** The value of the prospect’s 134th custom field. */
	custom134?: string | null;
	/** The value of the prospect’s 135th custom field. */
	custom135?: string | null;
	/** The value of the prospect’s 136th custom field. */
	custom136?: string | null;
	/** The value of the prospect’s 137th custom field. */
	custom137?: string | null;
	/** The value of the prospect’s 138th custom field. */
	custom138?: string | null;
	/** The value of the prospect’s 139th custom field. */
	custom139?: string | null;
	/** The value of the prospect’s 140th custom field. */
	custom140?: string | null;
	/** The value of the prospect’s 141st custom field. */
	custom141?: string | null;
	/** The value of the prospect’s 142nd custom field. */
	custom142?: string | null;
	/** The value of the prospect’s 143rd custom field. */
	custom143?: string | null;
	/** The value of the prospect’s 144th custom field. */
	custom144?: string | null;
	/** The value of the prospect’s 145th custom field. */
	custom145?: string | null;
	/** The value of the prospect’s 146th custom field. */
	custom146?: string | null;
	/** The value of the prospect’s 147th custom field. */
	custom147?: string | null;
	/** The value of the prospect’s 148th custom field. */
	custom148?: string | null;
	/** The value of the prospect’s 149th custom field. */
	custom149?: string | null;
	/** The value of the prospect’s 150th custom field. */
	custom150?: string | null;
	/** The date the prospect was born. */
	dateOfBirth?: string | null;
	/** The degree(s) the prospect has received. */
	degree?: string | null;
	/** Whether the prospect is opted out of email, or opted out in general if granular opt-out is not enabled. */
	emailOptedOut?: boolean | null;
	/** A list of email addresses associated with the prospect. */
	emails?: Array<string> | null;
	/** A string ("opted_in", "opted_out", "null") that represents whether a prospect has opted into or out of emails. */
	emailsOptStatus?: string | null;
	/** The date and time the prospect opted in/out of emails. */
	emailsOptedAt?: string | null;
	/** The date and time the prospect last engaged. */
	engagedAt?: string | null;
	/** A number representing the quality of the lead, based on the number of the prospect’s opens, clicks and mailing replies. */
	engagedScore?: number | null;
	/** The name of the event the prospect was met at. */
	eventName?: string | null;
	/** A custom ID for the prospect, often referencing an ID in an external system. */
	externalId?: string | null;
	/** A custom owner for the prospect, often referencing an ownering in an external system. */
	externalOwner?: string | null;
	/** The source of the resource’s creation (e.g. "outreach-api"). */
	externalSource?: string | null;
	/** The prospect’s Facebook URL. */
	facebookUrl?: string | null;
	/** The first name of the prospect. */
	firstName?: string | null;
	/** The gender of the prospect. */
	gender?: string | null;
	/** The prospect’s GitHub URL. */
	githubUrl?: string | null;
	/** The prospect’s GitHub username. */
	githubUsername?: string | null;
	/** The prospect’s Google+ URL. */
	googlePlusUrl?: string | null;
	/** The graduation date of the prospect. */
	graduationDate?: string | null;
	/** A list of home phone numbers associated with the prospect. */
	homePhones?: Array<string> | null;
	/** The starting date of the prospect’s current job. */
	jobStartDate?: string | null;
	/** The last name of the prospect. */
	lastName?: string | null;
	/** The number of connections on the prospect’s LinkedIn profile. */
	linkedInConnections?: number | null;
	/** The prospect’s LinkedIn ID. */
	linkedInId?: string | null;
	/** The prospect’s LinkedIn slug. */
	linkedInSlug?: string | null;
	/** The prospect’s LinkedIn URL. */
	linkedInUrl?: string | null;
	/** The middle name of the prospect. */
	middleName?: string | null;
	/** A list of mobile phone numbers associated with the prospect. */
	mobilePhones?: Array<string> | null;
	/** The full name of the prospect. */
	name?: string | null;
	/** The nickname of the prospect. */
	nickname?: string | null;
	/** The occupation of the prospect (e.g. "Purchasing Manager"). */
	occupation?: string | null;
	/** The number of opens the prospect has made since the last touch point. */
	openCount?: number | null;
	/** A boolean value representing whether this prospect is currently opted out of all mailings. Set this value to true to opt out the prospect; the 'opted_out' timestamp will be updated to the time of the request. Set this value to false to revert the opt at and clear the opted out timestamp. */
	optedOut?: boolean | null;
	/** The date and time the prospect opted out of emails. */
	optedOutAt?: string | null;
	/** A list of other phone numbers associated with the prospect. */
	otherPhones?: Array<string> | null;
	/** A custom note field related to the prospect. */
	personalNote1?: string | null;
	/** A second note field related to the prospect. */
	personalNote2?: string | null;
	/** The preferred contact method for the prospect. */
	preferredContact?: string | null;
	/** The prospect’s Quora URL. */
	quoraUrl?: string | null;
	/** The primary geographic region of the prospect. */
	region?: string | null;
	/** The number of replies the prospect has made since the last touch point. */
	replyCount?: number | null;
	/** The school(s) the prospect has attended. */
	school?: string | null;
	/** A custom score given to measure the quality of the lead. */
	score?: number | null;
	/** The ID of the sharing team associated with this object. Access is currently in beta. */
	sharingTeamId?: string | null;
	/** A custom source representing where the lead was first acquired. */
	source?: string | null;
	/** A description of the prospect’s specialties. */
	specialties?: string | null;
	/** The prospect’s StackOverflow ID. */
	stackOverflowId?: string | null;
	/** The prospect’s StackOverflow URL. */
	stackOverflowUrl?: string | null;
	/** A list of tag values associated with the account (e.g. ["Interested", "2017 Expo"]). */
	tags?: Array<string> | null;
	/** The prospect’s current timezone, preferably in the IANA format (e.g. "America/LosAngeles"). */
	timeZone?: string | null;
	/** The prospect’s current IANA timezone, if available. */
	timeZoneIana?: string | null;
	/** The prospect’s current inferred IANA timezone, if available. */
	timeZoneInferred?: string | null;
	/** The title of the prospect. */
	title?: string | null;
	/** The date and time the prospect was last touched. */
	touchedAt?: string | null;
	/** The date a prospect was soft deleted. */
	trashedAt?: string | null;
	/** The prospect’s Twitter URL. */
	twitterUrl?: string | null;
	/** The prospect’s Twitter username. */
	twitterUsername?: string | null;
	/** The date and time the prospect was last updated. */
	updatedAt?: string | null;
	/** A list of voip phone numbers associated with the prospect. */
	voipPhones?: Array<string> | null;
	/** The URL of the prospect’s website. */
	websiteUrl1?: string | null;
	/** The value of the prospect’s second website URL field. */
	websiteUrl2?: string | null;
	/** The value of the prospect’s third website URL field. */
	websiteUrl3?: string | null;
	/** A list of work phone numbers associated with the prospect. */
	workPhones?: Array<string> | null;
};

export type OutreachProspectNoteAttributesOutput = {
	/** The date and time the prospect note was created. */
	createdAt?: string | null;
	/** The text content of this prospect note. */
	message?: string | null;
	/** The context of this prospect note, one of {note,call,coffee,beer,meeting}. */
	noteType?: string | null;
	/** A boolean value indicating whether this prospect note is pinned. */
	pinned?: boolean | null;
};

export type OutreachProspectNoteRelationshipsOutput = {
	/** The creator of the prospect note. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect this prospect note is related to. You can use only the attribute id to filter prospectNotes by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Notes related to prospects */
export type OutreachProspectNoteResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachProspectNoteAttributesOutput | null;
	relationships?: OutreachProspectNoteRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachProspectRelationshipsOutput = {
	/** The prospect's associated account. You can use attributes id, customId, name, named and updatedAt to filter prospects by account (e.g. filter[account][id]=X). You can force a null return on unnamed account by adding in the request actionParams[withUnnamedAccount]=false. */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The non-finished sequence states where this prospect is the primary recipient. This includes states of "active", "paused", "failed", "bounced", "pending" and "disabled." You can use attributes id and state to filter prospects by activeSequenceStates (e.g. filter[activeSequenceStates][id]=X). */
	activeSequenceStates?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The batches associated with the prospect. */
	batches?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The calls associated with the prospect. Relationship calls cannot be used as a filter. */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creater of the prospect. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect's email addresses. Relationship emailAddresses cannot be used as a filter. */
	emailAddresses?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect's favorites. Relationship favorites cannot be used as a filter. */
	favorites?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailings associated with the prospect. Relationship mailings cannot be used as a filter. */
	mailings?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The opportunities associated with the prospect. Requires the Opportunities SKU to be enabled in order to have access. Please contact support@outreach.io for more assistance. You can use only the attribute id to filter prospects by opportunities (e.g. filter[opportunities][id]=X). */
	opportunities?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The roles that associate the prospect with opportunities. Relationship opportunityProspectRoles cannot be used as a filter. */
	opportunityProspectRoles?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the prospect. You can use only the attribute id to filter prospects by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The persona of the prospect, if it has one. You can use only the attribute id to filter prospects by persona (e.g. filter[persona][id]=X). */
	persona?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospect's phone numbers Relationship phoneNumbers cannot be used as a filter. */
	phoneNumbers?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequence states where this prospect is the primary recipient. You can use attributes id and state to filter prospects by sequenceStates (e.g. filter[sequenceStates][id]=X). */
	sequenceStates?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage the prospect is in. You can use attributes id and name to filter prospects by stage (e.g. filter[stage][id]=X). */
	stage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The tasks associated with the prospect. Relationship tasks cannot be used as a filter. */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the prospect. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of a person. */
export type OutreachProspectResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachProspectAttributesOutput | null;
	relationships?: OutreachProspectRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachPurchaseAttributesOutput = {
	/** The date and time the task was created. */
	createdAt?: string | null;
	/** It tells you what type of currency we are using to purchase */
	currency?: string | null;
	/** The value of the purchases first custom field. */
	custom1?: string | null;
	/** The value of the purchases second custom field. */
	custom2?: string | null;
	/** The value of the purchases third custom field. */
	custom3?: string | null;
	/** The value of the purchases fourth custom field. */
	custom4?: string | null;
	/** The value of the purchases fifth custom field. */
	custom5?: string | null;
	/** The value of the purchases sixth custom field. */
	custom6?: string | null;
	/** The value of the purchases seventh custom field. */
	custom7?: string | null;
	/** The value of the purchases eight custom field. */
	custom8?: string | null;
	/** The value of the purchases ninth custom field. */
	custom9?: string | null;
	/** The value of the purchases 10th custom field. */
	custom10?: string | null;
	/** The value of the purchases 11th custom field. */
	custom11?: string | null;
	/** The value of the purchases 12th custom field. */
	custom12?: string | null;
	/** The value of the purchases 13th custom field. */
	custom13?: string | null;
	/** The value of the purchases 14th custom field. */
	custom14?: string | null;
	/** The value of the purchases 15th custom field. */
	custom15?: string | null;
	/** The value of the purchases 16th custom field. */
	custom16?: string | null;
	/** The value of the purchases 17th custom field. */
	custom17?: string | null;
	/** The value of the purchases 18th custom field. */
	custom18?: string | null;
	/** The value of the purchases 19th custom field. */
	custom19?: string | null;
	/** The value of the purchases 20th custom field. */
	custom20?: string | null;
	/** The value of the purchases 21st custom field. */
	custom21?: string | null;
	/** The value of the purchases 22nd custom field. */
	custom22?: string | null;
	/** The value of the purchases 23rd custom field. */
	custom23?: string | null;
	/** The value of the purchases 24th custom field. */
	custom24?: string | null;
	/** The value of the purchases 25th custom field. */
	custom25?: string | null;
	/** The value of the purchases 26th custom field. */
	custom26?: string | null;
	/** The value of the purchases 27th custom field. */
	custom27?: string | null;
	/** The value of the purchases 28th custom field. */
	custom28?: string | null;
	/** The value of the purchases 29th custom field. */
	custom29?: string | null;
	/** The value of the purchases 30th custom field. */
	custom30?: string | null;
	/** The value of the purchases 31st custom field. */
	custom31?: string | null;
	/** The value of the purchases 32nd custom field. */
	custom32?: string | null;
	/** The value of the purchases 33rd custom field. */
	custom33?: string | null;
	/** The value of the purchases 34th custom field. */
	custom34?: string | null;
	/** The value of the purchases 35th custom field. */
	custom35?: string | null;
	/** The value of the purchases 36th custom field. */
	custom36?: string | null;
	/** The value of the purchases 37th custom field. */
	custom37?: string | null;
	/** The value of the purchases 38th custom field. */
	custom38?: string | null;
	/** The value of the purchases 39th custom field. */
	custom39?: string | null;
	/** The value of the purchases 40th custom field. */
	custom40?: string | null;
	/** The value of the purchases 41st custom field. */
	custom41?: string | null;
	/** The value of the purchases 42nd custom field. */
	custom42?: string | null;
	/** The value of the purchases 43rd custom field. */
	custom43?: string | null;
	/** The value of the purchases 44th custom field. */
	custom44?: string | null;
	/** The value of the purchases 45th custom field. */
	custom45?: string | null;
	/** The value of the purchases 46th custom field. */
	custom46?: string | null;
	/** The value of the purchases 47th custom field. */
	custom47?: string | null;
	/** The value of the purchases 48th custom field. */
	custom48?: string | null;
	/** The value of the purchases 49th custom field. */
	custom49?: string | null;
	/** The value of the purchases 50th custom field. */
	custom50?: string | null;
	/** The value of the purchases 51st custom field. */
	custom51?: string | null;
	/** The value of the purchases 52nd custom field. */
	custom52?: string | null;
	/** The value of the purchases 53rd custom field. */
	custom53?: string | null;
	/** The value of the purchases 54th custom field. */
	custom54?: string | null;
	/** The value of the purchases 55th custom field. */
	custom55?: string | null;
	/** The value of the purchases 56th custom field. */
	custom56?: string | null;
	/** The value of the purchases 57th custom field. */
	custom57?: string | null;
	/** The value of the purchases 58th custom field. */
	custom58?: string | null;
	/** The value of the purchases 59th custom field. */
	custom59?: string | null;
	/** The value of the purchases 60th custom field. */
	custom60?: string | null;
	/** The value of the purchases 61st custom field. */
	custom61?: string | null;
	/** The value of the purchases 62nd custom field. */
	custom62?: string | null;
	/** The value of the purchases 63rd custom field. */
	custom63?: string | null;
	/** The value of the purchases 64th custom field. */
	custom64?: string | null;
	/** The value of the purchases 65th custom field. */
	custom65?: string | null;
	/** The value of the purchases 66th custom field. */
	custom66?: string | null;
	/** The value of the purchases 67th custom field. */
	custom67?: string | null;
	/** The value of the purchases 68th custom field. */
	custom68?: string | null;
	/** The value of the purchases 69th custom field. */
	custom69?: string | null;
	/** The value of the purchases 70th custom field. */
	custom70?: string | null;
	/** The value of the purchases 71st custom field. */
	custom71?: string | null;
	/** The value of the purchases 72nd custom field. */
	custom72?: string | null;
	/** The value of the purchases 73rd custom field. */
	custom73?: string | null;
	/** The value of the purchases 74th custom field. */
	custom74?: string | null;
	/** The value of the purchases 75th custom field. */
	custom75?: string | null;
	/** The value of the purchases 76th custom field. */
	custom76?: string | null;
	/** The value of the purchases 77th custom field. */
	custom77?: string | null;
	/** The value of the purchases 78th custom field. */
	custom78?: string | null;
	/** The value of the purchases 79th custom field. */
	custom79?: string | null;
	/** The value of the purchases 80th custom field. */
	custom80?: string | null;
	/** The value of the purchases 81st custom field. */
	custom81?: string | null;
	/** The value of the purchases 82nd custom field. */
	custom82?: string | null;
	/** The value of the purchases 83rd custom field. */
	custom83?: string | null;
	/** The value of the purchases 84th custom field. */
	custom84?: string | null;
	/** The value of the purchases 85th custom field. */
	custom85?: string | null;
	/** The value of the purchases 86th custom field. */
	custom86?: string | null;
	/** The value of the purchases 87th custom field. */
	custom87?: string | null;
	/** The value of the purchases 88th custom field. */
	custom88?: string | null;
	/** The value of the purchases 89th custom field. */
	custom89?: string | null;
	/** The value of the purchases 90th custom field. */
	custom90?: string | null;
	/** The value of the purchases 91st custom field. */
	custom91?: string | null;
	/** The value of the purchases 92nd custom field. */
	custom92?: string | null;
	/** The value of the purchases 93rd custom field. */
	custom93?: string | null;
	/** The value of the purchases 94th custom field. */
	custom94?: string | null;
	/** The value of the purchases 95th custom field. */
	custom95?: string | null;
	/** The value of the purchases 96th custom field. */
	custom96?: string | null;
	/** The value of the purchases 97th custom field. */
	custom97?: string | null;
	/** The value of the purchases 98th custom field. */
	custom98?: string | null;
	/** The value of the purchases 99th custom field. */
	custom99?: string | null;
	/** The value of the purchases 100th custom field. */
	custom100?: string | null;
	/** The value of the purchases 101st custom field. */
	custom101?: string | null;
	/** The value of the purchases 102nd custom field. */
	custom102?: string | null;
	/** The value of the purchases 103rd custom field. */
	custom103?: string | null;
	/** The value of the purchases 104th custom field. */
	custom104?: string | null;
	/** The value of the purchases 105th custom field. */
	custom105?: string | null;
	/** The value of the purchases 106th custom field. */
	custom106?: string | null;
	/** The value of the purchases 107th custom field. */
	custom107?: string | null;
	/** The value of the purchases 108th custom field. */
	custom108?: string | null;
	/** The value of the purchases 109th custom field. */
	custom109?: string | null;
	/** The value of the purchases 110th custom field. */
	custom110?: string | null;
	/** The value of the purchases 111th custom field. */
	custom111?: string | null;
	/** The value of the purchases 112th custom field. */
	custom112?: string | null;
	/** The value of the purchases 113th custom field. */
	custom113?: string | null;
	/** The value of the purchases 114th custom field. */
	custom114?: string | null;
	/** The value of the purchases 115th custom field. */
	custom115?: string | null;
	/** The value of the purchases 116th custom field. */
	custom116?: string | null;
	/** The value of the purchases 117th custom field. */
	custom117?: string | null;
	/** The value of the purchases 118th custom field. */
	custom118?: string | null;
	/** The value of the purchases 119th custom field. */
	custom119?: string | null;
	/** The value of the purchases 120th custom field. */
	custom120?: string | null;
	/** The value of the purchases 121st custom field. */
	custom121?: string | null;
	/** The value of the purchases 122nd custom field. */
	custom122?: string | null;
	/** The value of the purchases 123rd custom field. */
	custom123?: string | null;
	/** The value of the purchases 124th custom field. */
	custom124?: string | null;
	/** The value of the purchases 125th custom field. */
	custom125?: string | null;
	/** The value of the purchases 126th custom field. */
	custom126?: string | null;
	/** The value of the purchases 127th custom field. */
	custom127?: string | null;
	/** The value of the purchases 128th custom field. */
	custom128?: string | null;
	/** The value of the purchases 129th custom field. */
	custom129?: string | null;
	/** The value of the purchases 130th custom field. */
	custom130?: string | null;
	/** The value of the purchases 131st custom field. */
	custom131?: string | null;
	/** The value of the purchases 132nd custom field. */
	custom132?: string | null;
	/** The value of the purchases 133rd custom field. */
	custom133?: string | null;
	/** The value of the purchases 134th custom field. */
	custom134?: string | null;
	/** The value of the purchases 135th custom field. */
	custom135?: string | null;
	/** The value of the purchases 136th custom field. */
	custom136?: string | null;
	/** The value of the purchases 137th custom field. */
	custom137?: string | null;
	/** The value of the purchases 138th custom field. */
	custom138?: string | null;
	/** The value of the purchases 139th custom field. */
	custom139?: string | null;
	/** The value of the purchases 140th custom field. */
	custom140?: string | null;
	/** The value of the purchases 141st custom field. */
	custom141?: string | null;
	/** The value of the purchases 142nd custom field. */
	custom142?: string | null;
	/** The value of the purchases 143rd custom field. */
	custom143?: string | null;
	/** The value of the purchases 144th custom field. */
	custom144?: string | null;
	/** The value of the purchases 145th custom field. */
	custom145?: string | null;
	/** The value of the purchases 146th custom field. */
	custom146?: string | null;
	/** The value of the purchases 147th custom field. */
	custom147?: string | null;
	/** The value of the purchases 148th custom field. */
	custom148?: string | null;
	/** The value of the purchases 149th custom field. */
	custom149?: string | null;
	/** The value of the purchases 150th custom field. */
	custom150?: string | null;
	/** A description of the purchase. */
	description?: string | null;
	/** End Date of Contract. */
	endDate?: string | null;
	/** Net Potential within an Account. */
	potentialQuantity?: number | null;
	/** Net Potential Revenue within an Account. */
	potentialValue?: number | null;
	/** Contract seat as a % of potential. */
	saturation?: number | null;
	/** It tells how the purchase record was populated. Either is it manual or some API or some other source */
	source?: string | null;
	/** Start Date of Contract. */
	startDate?: string | null;
	/** A boolean value whether the product is active or not. */
	status?: boolean | null;
	/** Net Contracted Quantity (Always less than or equal to the potential) */
	totalQuantity?: number | null;
	/** Net Current Revenue Sold. */
	totalValue?: number | null;
	/** The date and time the task was last updated. */
	updatedAt?: string | null;
};

export type OutreachPurchaseRelationshipsOutput = {
	/** The associated account. You can use only the attribute id to filter purcahses by account id (e.g. filter[account][id]=X). */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of this task. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the purchase. You can use only the attribute id to filter purchases by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated product. You can use only the attribute id to filter purcahses by product id (e.g. filter[product][id]=X). */
	product?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Contains all the list of products which are related to the accounts. */
export type OutreachPurchaseResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachPurchaseAttributesOutput | null;
	relationships?: OutreachPurchaseRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachRecipientAttributesOutput = {
	/** The date and time the team was created. */
	createdAt?: string | null;
	/** Hash of email for recipient. */
	emailHash?: string | null;
	/** True when the recipient is the primary recipient. */
	primary?: boolean | null;
	/** The type of action for the communcation to the recipient. Must be one of 'bcc', 'cc', or 'to'. */
	recipientType?: string | null;
	/** The date and time the team was last updated. */
	updatedAt?: string | null;
	/** The recipient contact information (i.e. email address) */
	value?: string | null;
};

export type OutreachRecipientRelationshipsOutput = {
	/** The prospect entity relation. */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user entity relation. */
	user?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Record for a recipient for some communication, such as email */
export type OutreachRecipientResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachRecipientAttributesOutput | null;
	relationships?: OutreachRecipientRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachRoleAttributesOutput = {
	/** The date and time the team was created. */
	createdAt?: string | null;
	/** The permanent, immutable identifier of the role. */
	externalId?: string | null;
	/** The name of the role (e.g. "Vice-President"). */
	name?: string | null;
	/** The date and time the team was last updated. */
	updatedAt?: string | null;
};

export type OutreachRoleRelationshipsOutput = {
	/** Roles are heirarchical. This is the parent of the current role. You can use only the attribute id to filter roles by parentRole (e.g. filter[parentRole][id]=X). */
	parentRole?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Where you fall within your organization's structure. */
export type OutreachRoleResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachRoleAttributesOutput | null;
	relationships?: OutreachRoleRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachRulesetAttributesOutput = {
	/** The amount of time in seconds after the sequence has completed before the "completedStage" will be applied to the Prospect. */
	applyCompletedStageIn?: number | null;
	/** A boolean value whether out-of-the-office Prospects will be automatically resumed. See "autoResumeOotoProspectsIn" and "autoResumeOotoProspectsExpiresIn" for more information. */
	autoResumeOotoProspects?: boolean | null;
	/** The maximum amount of time in seconds to wait before opted-out Prospect will be resumed. */
	autoResumeOotoProspectsExpiresIn?: number | null;
	/** The default amount of time in seconds to wait before opted-out Prospects will be resumed. */
	autoResumeOotoProspectsIn?: number | null;
	/** Determines if prospect can be added to sequences if they are opted out of calling. */
	callOptOutAction?: string | null;
	/** The number of email clicks needed before a call task will be automatically created. This feature will be disabled unless a value is set. */
	clicksNeededBeforeCallTaskCreated?: number | null;
	/** The date and time the ruleset was created. */
	createdAt?: string | null;
	/** Determines if prospect can be added to sequences if they are opted out of emails. */
	emailOptOutAction?: string | null;
	/** A boolean value whether to include unsubscribe links within emails. */
	includeUnsubscribeLinks?: boolean | null;
	/** Determines if a prospect is marked as finished when a meeting is booked. */
	meetingBookedAction?: string | null;
	/** The minimum number of seconds that must elapse between when a Prospect was last contacted and when they may be added to a sequnce. This feature will be disabled unless a value is set. */
	minimumProspectTouchedInterval?: number | null;
	/** The name of the ruleset. */
	name?: string | null;
	/** A boolean value determining whether to use out of the office return date auto extraction. */
	ootoAutoExtractionEnabled?: boolean | null;
	/** The number of email opens needed before a call task will be automatically created. This feature will be disabled unless a value is set. */
	opensNeededBeforeCallTaskCreated?: number | null;
	/** A value determining whether a Prospect may be added to this Sequence multiple times or not. Permitted values include "allow", "disallow" (the default) and "only_if_inactive", which indicates that Prospects may be re-added to this sequence if their existing SequenceState is inactive. */
	permitDuplicateProspects?: string | null;
	/** A value determining whether Prospects may be added to multiple different Sequences. Permitted values include "all_sequences", "exclusive_sequences" and "none" (the default). If the value is "all_sequences", then Prospects may only be added if they are not active in any other Sequence; likewise,… */
	sequenceExclusivity?: string | null;
	/** Determines if prospect can be added to sequences if they are opted out of SMS. */
	smsOptOutAction?: string | null;
	/** Determines if a prospect is marked as finished when a text message is received */
	smsReceivedAction?: string | null;
	/** A boolean value determining whether to allow users to customize step templates when adding to sequence. */
	stepOverridesEnabled?: boolean | null;
	/** The date and time the ruleset was last updated. */
	updatedAt?: string | null;
};

export type OutreachRulesetRelationshipsOutput = {
	/** The stage to assign to the prospect when a mailing in this sequence bounces. You can use only the attribute id to filter rulesets by bouncedStage (e.g. filter[bouncedStage][id]=X). */
	bouncedStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The task priority to use when creating call tasks based on mail opens. You can use only the attribute id to filter rulesets by callTaskPriorityFromOpens (e.g. filter[callTaskPriorityFromOpens][id]=X). */
	callTaskPriority?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The task priority to use when creating call tasks based on mail clicks. You can use only the attribute id to filter rulesets by callTaskPriorityFromClicks (e.g. filter[callTaskPriorityFromClicks][id]=X). */
	callTaskPriorityFromClicks?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The task priority to use when creating call tasks based on mail opens. You can use only the attribute id to filter rulesets by callTaskPriorityFromOpens (e.g. filter[callTaskPriorityFromOpens][id]=X). */
	callTaskPriorityFromOpens?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage to assign to the prospect when this sequence completes. You can use only the attribute id to filter rulesets by completedStage (e.g. filter[completedStage][id]=X). */
	completedStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage to assign to the prospect when a mailing in this sequence is delivered. You can use only the attribute id to filter rulesets by deliveredStage (e.g. filter[deliveredStage][id]=X). */
	deliveredStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage to assign to the prospect when this sequence finishes. You can use only the attribute id to filter rulesets by finishedStage (e.g. filter[finishedStage][id]=X). */
	finishedStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage to assign to the prospect when they opt out of this sequence. You can use only the attribute id to filter rulesets by optedOutStage (e.g. filter[optedOutStage][id]=X). */
	optedOutStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the ruleset. You can use only the attribute id to filter rulesets by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage to assign to the prospect when a mailing in this sequence is replied to. You can use only the attribute id to filter rulesets by repliedStage (e.g. filter[repliedStage][id]=X). */
	repliedStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequences associated with this ruleset. You can use only the attribute id to filter rulesets by sequences (e.g. filter[sequences][id]=X). */
	sequences?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The stage to assign to the prospect when this sequence starts. You can use only the attribute id to filter rulesets by startedStage (e.g. filter[startedStage][id]=X). */
	startedStage?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A reusable set of behaviors to be applied to Sequences */
export type OutreachRulesetResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachRulesetAttributesOutput | null;
	relationships?: OutreachRulesetRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachSequenceAttributesOutput = {
	/** The percentage of "auto_email" sequence steps in this sequence. */
	automationPercentage?: number | null;
	/** The total count of bounced mailings during this sequence. */
	bounceCount?: number | null;
	/** The total count of clicked mailings from this sequence. */
	clickCount?: number | null;
	/** The date and time the sequence was created. */
	createdAt?: string | null;
	/** The total count of delivered mailings from this sequence. */
	deliverCount?: number | null;
	/** A custom description for the sequence. */
	description?: string | null;
	/** The total number of days it takes to get through this sequence. */
	durationInDays?: number | null;
	/** A boolean value determining whether the sequence is enabled or not. */
	enabled?: boolean | null;
	/** The date and time the sequence was enabled, or null if currently disabled. */
	enabledAt?: string | null;
	/** The total count of failed mailings from this sequence. */
	failureCount?: number | null;
	/** Deprecated. This boolean value exists only to maintain backward compatibility and primaryReplyAction should be used instead. True if primaryReplyAction is "finish", false otherwise. */
	finishOnReply?: boolean | null;
	/** The date and time the sequence was last used. */
	lastUsedAt?: string | null;
	/** A boolean value determining whether the sequence is locked or not. */
	locked?: boolean | null;
	/** The date and time the sequence was locked, or null if currently unlocked. */
	lockedAt?: string | null;
	/** The maximum number of prospects that can be associated with the sequence. Only applies if the sequence type is "date". */
	maxActivations?: number | null;
	/** The name or the sequence. */
	name?: string | null;
	/** The total count of negative reply mailings from this sequence. */
	negativeReplyCount?: number | null;
	/** The total count of neutral reply mailings from this sequence. */
	neutralReplyCount?: number | null;
	/** The total count of prospects who have been either called or emailed. */
	numContactedProspects?: number | null;
	/** The total count of prospects who have been marked as replied. */
	numRepliedProspects?: number | null;
	/** The total count of opened mailings from this sequence. */
	openCount?: number | null;
	/** The total count of opted out mailings from this sequence. */
	optOutCount?: number | null;
	/** The total count of positive reply mailings from this sequence. */
	positiveReplyCount?: number | null;
	/** The action to take when the primary prospect replies. Must be one of "finish", "continue", or "pause". */
	primaryReplyAction?: string | null;
	/** The duration in seconds to pause for (before automatically finishing) after a reply from the primary prospect if the primaryReplyAction is "pause". */
	primaryReplyPauseDuration?: number | null;
	/** The total count of replied mailings from this sequence. */
	replyCount?: number | null;
	/** The sales engagement type of the sequence. */
	salesMotion?: string | null;
	/** The total count of scheduled mailings from this sequence. */
	scheduleCount?: number | null;
	/** The schedule interval type must be either "calendar" or "schedule" */
	scheduleIntervalType?: string | null;
	/** The action to take when someone other than the primary prospect replies. Must be one of "finish", "continue", or "pause". */
	secondaryReplyAction?: string | null;
	/** The duration in seconds to pause for (before automatically finishing) after a reply from anyone other than the primary prospect if the secondaryReplyAction is "pause". */
	secondaryReplyPauseDuration?: number | null;
	/** The total number of sequence steps in this sequence. */
	sequenceStepCount?: number | null;
	/** The sequence type must be either "date" or "interval". */
	sequenceType?: string | null;
	/** The sequence share type must be either "private", "read_only" or "shared". */
	shareType?: string | null;
	/** A list of tag values associated with the sequence (e.g. ["Tier 1", "Inbound Leads"]) */
	tags?: Array<string> | null;
	/** The maximum number of associated sequence states per user that can be active at a one time. */
	throttleCapacity?: number | null;
	/** The maximum number of associated sequence states per user that can be added to the sequence each day. */
	throttleMaxAddsPerDay?: number | null;
	/** A boolean value determining whether the throttling of sequence states is paused or not. */
	throttlePaused?: boolean | null;
	/** The date and time the sequence state throttling was paused, or null if not currently paused. */
	throttlePausedAt?: string | null;
	/** A boolean value determining whether prospect opt out preferences are respected. Intended only for non-marketing sequences. */
	transactional?: boolean | null;
	/** The date and time the sequence was last updated. */
	updatedAt?: string | null;
};

export type OutreachSequenceRelationshipsOutput = {
	/** The associated calls. You can use only the attribute id to filter sequences by calls (e.g. filter[calls][id]=X). */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The content categories (collections) of the sequence. You can use only the attribute id to filter sequences by contentCategoryMemberships (e.g. filter[contentCategoryMemberships][id]=X). */
	contentCategoryMemberships?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creater of the sequence. You can use only the attribute id to filter sequences by creator (e.g. filter[creator][id]=X). */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated mailings. Relationship mailings cannot be used as a filter. */
	mailings?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the sequence. You can use attributes id, email, firstName and lastName to filter sequences by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated ruleset. You can use only the attribute id to filter sequences by ruleset (e.g. filter[ruleset][id]=X). */
	ruleset?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence states. You can use only the attribute id to filter sequences by sequenceStates (e.g. filter[sequenceStates][id]=X). */
	sequenceStates?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence steps. You can use only the attribute id to filter sequences by sequenceSteps (e.g. filter[sequenceSteps][id]=X). */
	sequenceSteps?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated tasks. You can use only the attribute id to filter sequences by tasks (e.g. filter[tasks][id]=X). */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the sequence. You can use only the attribute id to filter sequences by updater (e.g. filter[updater][id]=X). */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time. */
export type OutreachSequenceResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachSequenceAttributesOutput | null;
	relationships?: OutreachSequenceRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachSequenceStateAttributesOutput = {
	/** The date and time the sequence state was last active. */
	activeAt?: string | null;
	/** The total count of bounced mailings during this sequence state. */
	bounceCount?: number | null;
	/** The date and time the sequence state last had a call completed. */
	callCompletedAt?: string | null;
	/** The total count of clicked mailings from this sequence state. */
	clickCount?: number | null;
	/** The date and time the sequence state was created. */
	createdAt?: string | null;
	/** The total count of delivered mailings from this sequence state. */
	deliverCount?: number | null;
	/** The reason for the most recent error. */
	errorReason?: string | null;
	/** The total count of failed mailings from this sequence state. */
	failureCount?: number | null;
	/** The total count of negative reply mailings from this sequence state. */
	negativeReplyCount?: number | null;
	/** The total count of neutral reply mailings from this sequence state. */
	neutralReplyCount?: number | null;
	/** The total count of opened mailings from this sequence state. */
	openCount?: number | null;
	/** The total count of opted out mailings from this sequence state. */
	optOutCount?: number | null;
	/** The reason for the most recent pause. */
	pauseReason?: string | null;
	/** The total count of positive reply mailings from this sequence state. */
	positiveReplyCount?: number | null;
	/** The date and time the sequence state last had a mailing reply. */
	repliedAt?: string | null;
	/** The total count of replied mailings from this sequence state. */
	replyCount?: number | null;
	/** The total count of scheduled mailings from this sequence state. */
	scheduleCount?: number | null;
	/** The current state of the sequence state. */
	state?: string | null;
	/** The date and time the sequence state’s state last changed. */
	stateChangedAt?: string | null;
	/** The date and time the sequence state was last updated. */
	updatedAt?: string | null;
};

export type OutreachSequenceStateRelationshipsOutput = {
	/** The account associated with the prospect the sequence state is targeting. You can use only the attribute id to filter sequenceStates by account (e.g. filter[account][id]=X). */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** Any undelivered mailings associated with the current sequence step. Relationship activeStepMailings cannot be used as a filter. */
	activeStepMailings?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** Any incomplete tasks associated with the current sequence step. Relationship activeStepTasks cannot be used as a filter. */
	activeStepTasks?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The batch item associated with this creation, if one exists. */
	batchItemCreator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The calls associated with the sequence state. You can use only the attribute id to filter sequenceStates by calls (e.g. filter[calls][id]=X). */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the sequence state. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailbox to use for mailing steps. You can use attributes id and email to filter sequenceStates by mailbox (e.g. filter[mailbox][id]=X). */
	mailbox?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailings associated with the sequence state. Relationship mailings cannot be used as a filter. */
	mailings?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated opportunity. You can use only the attribute id to filter sequenceStates by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The primary prospect this sequence state is targeting. You can use attributes id and emails to filter sequenceStates by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequence this prospect is engaged in. You can use any filterable attribute of sequence. */
	sequence?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The current sequence step the prospect is in. You can use any filterable attribute of sequenceStep. */
	sequenceStep?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The tasks associated with the sequence state. You can use attributes id and dueAt to filter sequenceStates by tasks (e.g. filter[tasks][id]=X). */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user. */
export type OutreachSequenceStateResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachSequenceStateAttributesOutput | null;
	relationships?: OutreachSequenceStateRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachSequenceStepAttributesOutput = {
	/** The total count of bounced mailings during this sequence step. */
	bounceCount?: number | null;
	/** The total count of clicked mailings from this sequence step. */
	clickCount?: number | null;
	/** The date and time the sequence step was created. */
	createdAt?: string | null;
	/** The date this step will activate; only applicable to date-based sequences. */
	date?: string | null;
	/** The total count of delivered mailings from this sequence step. */
	deliverCount?: number | null;
	/** A human-readable display name that captures the step’s type and order. */
	displayName?: string | null;
	/** The total count of failed mailings from this sequence step. */
	failureCount?: number | null;
	/** The interval (in seconds) until this step will activate; only applicable to interval-based sequences. */
	interval?: number | null;
	/** The total count of negative reply mailings from this sequence step. */
	negativeReplyCount?: number | null;
	/** The total count of neutral reply mailings from this sequence step. */
	neutralReplyCount?: number | null;
	/** The total count of opened mailings from this sequence step. */
	openCount?: number | null;
	/** The total count of opted out mailings from this sequence step. */
	optOutCount?: number | null;
	/** The step’s display order within its sequence. */
	order?: number | null;
	/** The total count of positive reply mailings from this sequence step. */
	positiveReplyCount?: number | null;
	/** The total count of replied mailings from this sequence step. */
	replyCount?: number | null;
	/** The total count of scheduled mailings from this sequence step. */
	scheduleCount?: number | null;
	/** The step’s type; must be "auto_email", "manual_email", "call" or "task". */
	stepType?: string | null;
	/** The optional interval (in seconds) from when tasks created by this sequence step are overdue until they are automatically skipped. */
	taskAutoskipDelay?: number | null;
	/** An optional note to associate with created tasks. */
	taskNote?: string | null;
	/** The date and time the sequence step was last updated. */
	updatedAt?: string | null;
};

export type OutreachSequenceStepRelationshipsOutput = {
	/** The default call purpose associated with the sequence step. You can use only the attribute id to filter sequenceSteps by callPurpose (e.g. filter[callPurpose][id]=X). */
	callPurpose?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The calls associated with the sequence step. You can use only the attribute id to filter sequenceSteps by calls (e.g. filter[calls][id]=X). */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the sequence step. You can use only the attribute id to filter sequenceSteps by creator (e.g. filter[creator][id]=X). */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The mailings associated with the sequence step. Relationship mailings cannot be used as a filter. */
	mailings?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence. You can use attributes id, enabledAt and name to filter sequenceSteps by sequence (e.g. filter[sequence][id]=X). */
	sequence?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequence templates in use by this sequence step. You can use any filterable attribute of sequenceTemplates. */
	sequenceTemplates?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated task priority. You can use only the attribute id to filter sequenceSteps by taskPriority (e.g. filter[taskPriority][id]=X). */
	taskPriority?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The tasks associated with the sequence step. You can use only the attribute id to filter sequenceSteps by tasks (e.g. filter[tasks][id]=X). */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the sequence step. You can use only the attribute id to filter sequenceSteps by updater (e.g. filter[updater][id]=X). */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of a single step within an automated sequence. */
export type OutreachSequenceStepResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachSequenceStepAttributesOutput | null;
	relationships?: OutreachSequenceStepRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachSequenceTemplateAttributesOutput = {
	/** The total count of bounced mailings during this sequence template. */
	bounceCount?: number | null;
	/** The total count of clicked mailings from this sequence template. */
	clickCount?: number | null;
	/** The date and time the sequence template was created. */
	createdAt?: string | null;
	/** The total count of delivered mailings from this sequence template. */
	deliverCount?: number | null;
	/** Boolean indicating if the sequence template is currently enabled. */
	enabled?: boolean | null;
	/** Datetime for when the sequence template was enabled. */
	enabledAt?: string | null;
	/** The total count of failed mailings from this sequence template. */
	failureCount?: number | null;
	/** Boolean indicating if the sequence template should be a reply email or a new thread. */
	isReply?: boolean | null;
	/** The total count of negative reply mailings from this sequence template. */
	negativeReplyCount?: number | null;
	/** The total count of neutral reply mailings from this sequence template. */
	neutralReplyCount?: number | null;
	/** The total count of opened mailings from this sequence template. */
	openCount?: number | null;
	/** The total count of opted out mailings from this sequence template. */
	optOutCount?: number | null;
	/** The total count of positive reply mailings from this sequence template. */
	positiveReplyCount?: number | null;
	/** The total count of replied mailings from this sequence template. */
	replyCount?: number | null;
	/** The total count of scheduled mailings from this sequence template. */
	scheduleCount?: number | null;
	/** The date and time the sequence template was last updated. */
	updatedAt?: string | null;
};

export type OutreachSequenceTemplateRelationshipsOutput = {
	/** User that created the sequence template. You can use only the attribute id to filter sequenceTemplates by creator (e.g. filter[creator][id]=X). */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequence step that uses the sequence template. You can use any filterable attribute of sequenceStep. */
	sequenceStep?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The template used for this sequence template. You can use only the attribute id to filter sequenceTemplates by template (e.g. filter[template][id]=X). */
	template?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** User that last updated the sequence template. You can use only the attribute id to filter sequenceTemplates by updater (e.g. filter[updater][id]=X). */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** An object used to track which templates are in use by which sequence steps. */
export type OutreachSequenceTemplateResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachSequenceTemplateAttributesOutput | null;
	relationships?: OutreachSequenceTemplateRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachSnippetAttributesOutput = {
	/** The HTML of the snippet. */
	bodyHtml?: string | null;
	/** The text of the snippet. */
	bodyText?: string | null;
	/** The date and time the snippet was created. */
	createdAt?: string | null;
	/** The name of the snippet. */
	name?: string | null;
	/** The permissions for sharing the snippet; must be "private" or "shared." */
	shareType?: string | null;
	/** A list of tags associated with the snippet (e.g. ["Useful", "Prospecting"]). */
	tags?: Array<string> | null;
	/** The date and time the snippet was last updated. */
	updatedAt?: string | null;
};

export type OutreachSnippetRelationshipsOutput = {
	/** The content categories (collections) of the snippet. You can use only the attribute id to filter snippets by contentCategoryMemberships (e.g. filter[contentCategoryMemberships][id]=X). */
	contentCategoryMemberships?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the snippet. You can use only the attribute id to filter snippets by creator (e.g. filter[creator][id]=X). */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the snippet. You can use only the attribute id to filter snippets by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The updater of the snippet. You can use only the attribute id to filter snippets by updater (e.g. filter[updater][id]=X). */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A piece of an email to be reused in multiple messages. */
export type OutreachSnippetResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachSnippetAttributesOutput | null;
	relationships?: OutreachSnippetRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachStageAttributesOutput = {
	/** The color the stage label will be highlighted in the interface, specified as a hexidecimal value (e.g. "#5951ff"). */
	color?: string | null;
	/** The date and time the stage was created. */
	createdAt?: string | null;
	/** The name of the stage (e.g. "Qualified Lead"). */
	name?: string | null;
	/** The stage's display order within the collection. */
	order?: number | null;
	/** The date and time the stage was last updated. */
	updatedAt?: string | null;
};

export type OutreachStageRelationshipsOutput = {
	/** The creator of the stage. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The prospects associated to the stage. You can use only the attribute id to filter stages by prospects (e.g. filter[prospects][id]=X). */
	prospects?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the stage. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of the point in the process, used for categorizing Prospects. */
export type OutreachStageResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachStageAttributesOutput | null;
	relationships?: OutreachStageRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachTaskAttributesOutput = {
	/** The action type of the task. Can be 'action_item', 'call', 'email', or 'in_person'. */
	action?: string | null;
	/** The optional date and time when the task will automatically be skipped. Tasks with an empty autoskip_at will never be autoskipped. */
	autoskipAt?: string | null;
	/** The compiled template HTML of incomplete SMS or LinkedIn tasks associated with a sequence. */
	compiledSequenceTemplateHtml?: string | null;
	/** A boolean value whether the task has been completed. */
	completed?: boolean | null;
	/** The date and time the task was completed. */
	completedAt?: string | null;
	/** The date and time the task was created. */
	createdAt?: string | null;
	/** The date and time the task is due. */
	dueAt?: string | null;
	/** An optional note for the task. */
	note?: string | null;
	/** The optional opportunity rule associated with the task. Can be 'recent_created', 'recent_updated', 'noop'. */
	opportunityAssociation?: string | null;
	/** The date and time the pending task is scheduled for. */
	scheduledAt?: string | null;
	/** The current state of the task. Can be 'pending', 'incomplete', or 'complete'. */
	state?: string | null;
	/** The date and time the state last changed. */
	stateChangedAt?: string | null;
	/** The type of task. Can be 'follow_up', 'manual', 'no_reply', 'sequence_open', 'sequence_click', 'sequence_step_call', 'sequence_step_email', 'sequence_step_linkedin_interact_with_post', 'sequence_step_linkedin_other', 'sequence_step_linkedin_send_connection_request',… */
	taskType?: string | null;
	/** The date and time the task was last updated. */
	updatedAt?: string | null;
};

export type OutreachTaskDispositionAttributesOutput = {
	/** The date and time the task disposition was created. */
	createdAt?: string | null;
	/** The disposition’s name (e.g. "Initial Contact"). */
	name?: string | null;
	/** The disposition’s display order within the collection. */
	order?: number | null;
	/** The disposition’s task type (e.g. "Meeting in Person"). */
	taskType?: string | null;
	/** The date and time the task disposition was last updated. */
	updatedAt?: string | null;
	/** The disposition’s value. */
	value?: string | null;
};

export type OutreachTaskDispositionRelationshipsOutput = {
	/** The creator of the task disposition. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The tasks made with this disposition. Relationship tasks cannot be used as a filter. */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A collection of task dispositions that help categorize your tasks. */
export type OutreachTaskDispositionResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachTaskDispositionAttributesOutput | null;
	relationships?: OutreachTaskDispositionRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachTaskPriorityAttributesOutput = {
	/** The color the task priority label will be highlighted in the interface, specified as a hexadecimal value (e.g. "0xFF5951FF"). */
	color?: number | null;
	/** The date and time the task priority was created. */
	createdAt?: string | null;
	/** The name of the task priority (e.g. "High"). */
	name?: string | null;
	/** The date and time the task priority was last updated. */
	updatedAt?: string | null;
	/** A relative value used for display order. Task priorities are listed from lowest to highest weight. */
	weight?: number | null;
};

export type OutreachTaskPriorityRelationshipsOutput = {
	/** The associated sequence steps. Relationship sequenceSteps cannot be used as a filter. */
	sequenceSteps?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated tasks. Relationship tasks cannot be used as a filter. */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of importance used for categorizing Tasks. */
export type OutreachTaskPriorityResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachTaskPriorityAttributesOutput | null;
	relationships?: OutreachTaskPriorityRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachTaskPurposeAttributesOutput = {
	/** The date and time the task purpose was created. */
	createdAt?: string | null;
	/** The purpose’s name (e.g. "Initial Contact"). */
	name?: string | null;
	/** The purpose’s display order within the collection. */
	order?: number | null;
	/** The purpose’s task type (e.g. "Meeting in Person"). */
	taskType?: string | null;
	/** The date and time the task purpose was last updated. */
	updatedAt?: string | null;
};

export type OutreachTaskPurposeRelationshipsOutput = {
	/** The creator of the task purpose. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The tasks made with this purpose. Relationship tasks cannot be used as a filter. */
	tasks?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A collection of task purposes that help categorize your tasks. */
export type OutreachTaskPurposeResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachTaskPurposeAttributesOutput | null;
	relationships?: OutreachTaskPurposeRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachTaskRelationshipsOutput = {
	/** The associated account. You can use only the attribute id to filter tasks by account (e.g. filter[account][id]=X). */
	account?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated call, if a call task. You can use only the attribute id to filter tasks by call (e.g. filter[call][id]=X). */
	call?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated calls, if a call task. You can use only the attribute id to filter tasks by calls (e.g. filter[calls][id]=X). */
	calls?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The completer of this task. You can use only the attribute id to filter tasks by completer (e.g. filter[completer][id]=X). */
	completer?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of this task. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated mailing, if a mailing task. You can use only the attribute id to filter tasks by mailing (e.g. filter[mailing][id]=X). */
	mailing?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated mailings, if a mailing task. You can use only the attribute id to filter tasks by mailings (e.g. filter[mailings][id]=X). */
	mailings?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated opportunity. You can use only the attribute id to filter tasks by opportunity (e.g. filter[opportunity][id]=X). */
	opportunity?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of this task. You can use attributes id, email and firstName to filter tasks by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated prospect. You can use attributes id, byPersonaId, byStageId, createdAt, firstName, tags, title and updatedAt to filter tasks by prospect (e.g. filter[prospect][id]=X). */
	prospect?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence. You can use attributes id and tags to filter tasks by sequence (e.g. filter[sequence][id]=X). */
	sequence?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequence steps of the associated sequence. You can use only the attribute id to filter tasks by sequenceSequenceSteps (e.g. filter[sequenceSequenceSteps][id]=X). */
	sequenceSequenceSteps?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence state. You can use only the attribute id to filter tasks by sequenceState (e.g. filter[sequenceState][id]=X). */
	sequenceState?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence step. You can use attributes id and stepType to filter tasks by sequenceStep (e.g. filter[sequenceStep][id]=X). */
	sequenceStep?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated sequence template. You can use only the attribute id to filter tasks by sequenceTemplate (e.g. filter[sequenceTemplate][id]=X). */
	sequenceTemplate?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The task's subject, either an account or prospect. Relationship subject cannot be used as a filter. */
	subject?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated task disposition. */
	taskDisposition?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated task priority. You can use attributes id and name to filter tasks by taskPriority (e.g. filter[taskPriority][id]=X). */
	taskPriority?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated task purpose. */
	taskPurpose?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The associated template. You can use only the attribute id to filter tasks by template (e.g. filter[template][id]=X). */
	template?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** An item that requires action to complete. */
export type OutreachTaskResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachTaskAttributesOutput | null;
	relationships?: OutreachTaskRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachTeamAttributesOutput = {
	/** The color used to label and highlight the team. */
	color?: string | null;
	/** The date and time the team was created. */
	createdAt?: string | null;
	/** The name of the team (e.g. "SDRs"). */
	name?: string | null;
	/** The ID from the SCIM provisioning service used to create the team. */
	scimExternalId?: string | null;
	/** The name of the SCIM provisioning source used to create the team. */
	scimSource?: string | null;
	/** The date and time the team was last updated. */
	updatedAt?: string | null;
};

export type OutreachTeamRelationshipsOutput = {
	batches?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The content categories that are assigned to the team. Relationship contentCategories cannot be used as a filter. */
	contentCategories?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the team. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the team. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The users associated with the team. You can use only the attribute id to filter teams by users (e.g. filter[users][id]=X). */
	users?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A descriptor of a group of users. */
export type OutreachTeamResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachTeamAttributesOutput | null;
	relationships?: OutreachTeamRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachTemplateAttributesOutput = {
	/** Boolean value indicating if the template has been archived. */
	archived?: boolean | null;
	/** The date and time the template was archived. */
	archivedAt?: string | null;
	/** A list of default person and email address pairs to receive this template in the "bcc" field (e.g. [Billy Bob `<billy.bob@seattle.city>`]) */
	bccRecipients?: Array<string> | null;
	/** The body HTML of the template. */
	bodyHtml?: string | null;
	/** The body text of the template. */
	bodyText?: string | null;
	/** The total count of bounced mailings during this template. */
	bounceCount?: number | null;
	/** A list of default person and email address pairs to receive this template in the "cc" field (e.g. [Billy Bob `<billy.bob@seattle.city>`]) */
	ccRecipients?: Array<string> | null;
	/** The total count of clicked mailings from this template. */
	clickCount?: number | null;
	/** The date and time the template was created. */
	createdAt?: string | null;
	/** The total count of delivered mailings from this template. */
	deliverCount?: number | null;
	/** The total count of failed mailings from this template. */
	failureCount?: number | null;
	/** The last time the template was used. */
	lastUsedAt?: string | null;
	/** The name of the template. */
	name?: string | null;
	/** The total count of negative reply mailings from this template. */
	negativeReplyCount?: number | null;
	/** The total count of neutral reply mailings from this template. */
	neutralReplyCount?: number | null;
	/** The total count of opened mailings from this template. */
	openCount?: number | null;
	/** The total count of opted out mailings from this template. */
	optOutCount?: number | null;
	/** The total count of positive reply mailings from this template. */
	positiveReplyCount?: number | null;
	/** The total count of replied mailings from this template. */
	replyCount?: number | null;
	/** The total count of scheduled mailings from this template. */
	scheduleCount?: number | null;
	/** The share type must be one of "read_only," "private," or "shared". */
	shareType?: string | null;
	/** The subject line for the email to be sent. */
	subject?: string | null;
	/** A list of tag values associated with the template (e.g. ["Sequencing", "Quick Response"]). */
	tags?: Array<string> | null;
	/** A list of default person and email address pairs to receive this template in the "to" field (e.g. ["Billy Bob <billy.bob@seattle.city>"]) */
	toRecipients?: Array<string> | null;
	/** Boolean value indicating if link tracking is on for the template. */
	trackLinks?: boolean | null;
	/** Boolean value indicating if open tracking is on for the template. */
	trackOpens?: boolean | null;
	/** The date and time the template was last updated. */
	updatedAt?: string | null;
};

export type OutreachTemplateRelationshipsOutput = {
	/** The content cateogories with which this template is associated. Relationship contentCategoryMemberships cannot be used as a filter. */
	contentCategoryMemberships?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the template. You can use only the attribute id to filter templates by creator (e.g. filter[creator][id]=X). */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The owner of the template. You can use only the attribute id to filter templates by owner (e.g. filter[owner][id]=X). */
	owner?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** A list of default email addresses to receive this template. You can use only the attribute id to filter templates by recipients (e.g. filter[recipients][id]=X). */
	recipients?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The sequence templates using the template for their content. Relationship sequenceTemplates cannot be used as a filter. */
	sequenceTemplates?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the template. You can use only the attribute id to filter templates by updater (e.g. filter[updater][id]=X). */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A reusable template for building emails. */
export type OutreachTemplateResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachTemplateAttributesOutput | null;
	relationships?: OutreachTemplateRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachUploadAttributesOutput = Record<string, OutreachJsonValue>;

export type OutreachUploadRelationshipsOutput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachUploadResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachUploadAttributesOutput | null;
	relationships?: OutreachUploadRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachUserAttributesOutput = {
	/** The default smart view to load on the account index view. */
	accountsViewId?: number | null;
	/** A boolean value whether the user's activity notifications are disabled. */
	activityNotificationsDisabled?: boolean | null;
	/** A boolean value whether the user's bounce warning emails are enabled. */
	bounceWarningEmailEnabled?: boolean | null;
	/** The telephone number of the user's outbound bridge phone. */
	bridgePhone?: string | null;
	/** The extension number of the user's outbound bridge phone. */
	bridgePhoneExtension?: string | null;
	/** The default smart view to load on the calls view. */
	callsViewId?: number | null;
	/** The user's preferred default tab to open when in task flow. */
	controlledTabDefault?: string | null;
	/** The date and time the user was created. */
	createdAt?: string | null;
	/** The date and time the user most recently signed in. */
	currentSignInAt?: string | null;
	/** The value of the user's first custom field. */
	custom1?: string | null;
	/** The value of the user's second custom field. */
	custom2?: string | null;
	/** The value of the user's third custom field. */
	custom3?: string | null;
	/** The value of the user's fourth custom field. */
	custom4?: string | null;
	/** The value of the user's fifth custom field. */
	custom5?: string | null;
	/** A boolean value whether the user's daily digest emails are enabled. */
	dailyDigestEmailEnabled?: boolean | null;
	/** The id of the default ruleset assigned to the user. */
	defaultRulesetId?: number | null;
	/** A collection of the user's work roles. */
	duties?: Record<string, OutreachJsonValue> | null;
	/** The email address of the user. Cannot be updated via the API. */
	email?: string | null;
	/** A boolean value whether the user has voice recordings enabled. */
	enableVoiceRecordings?: boolean | null;
	/** A boolean value whether the user has engagement emails enabled. */
	engagementEmailsEnabled?: boolean | null;
	/** The first name of the user. */
	firstName?: string | null;
	/** The telephone number of the user's inbound bridge phone. */
	inboundBridgePhone?: string | null;
	/** The extension number of the user's inbound bridge phone. */
	inboundBridgePhoneExtension?: string | null;
	/** The behavior of inbound calls. Must be either "inbound_bridge" or "inbound_voicemail". */
	inboundCallBehavior?: string | null;
	/** The user's type of telephone for inbound calls. Must be either "bridge", "voip" or "bridge_and_voip". */
	inboundPhoneType?: string | null;
	/** The message for inbound voicemails (e.g. "Please leave a message and I will get back to you as soon I can"). */
	inboundVoicemailCustomMessageText?: string | null;
	/** The gender of the voice that reads the voicemail message. Must be either "man" or "woman". */
	inboundVoicemailMessageTextVoice?: string | null;
	/** The type of inbound voicemail to use. Must be either "automated", "recorded", or "off". */
	inboundVoicemailPromptType?: string | null;
	/** The default smart view to load on the kaia recordings view. */
	kaiaRecordingsViewId?: number | null;
	/** Whether to keep the user's bridge phone connected in-between outbound calls. */
	keepBridgePhoneConnected?: boolean | null;
	/** The last name of the user. */
	lastName?: string | null;
	/** The date and time the user previously signed in. */
	lastSignInAt?: string | null;
	/** A boolean value whether the user is locked out of the application. */
	locked?: boolean | null;
	/** A boolean value whether the user's mailbox error emails are enabled. */
	mailboxErrorEmailEnabled?: boolean | null;
	/** A boolean value whether the user's meeting engagement notifications are enabled. */
	meetingEngagementNotificationEnabled?: boolean | null;
	/** The full name of the user. */
	name?: string | null;
	/** A boolean value whether the user's notifications are enabled. */
	notificationsEnabled?: boolean | null;
	/** A boolean value indicating if phone calls will launch a call from Outreach (Salesforce, Github, Gmail, LinkedIn, and Twitter). */
	oceClickToDialEverywhere?: boolean | null;
	/** A boolean value indicating whether the Outreach Gmail toolbar is enabled. */
	oceGmailToolbar?: boolean | null;
	/** The user's current email tracking settings when using Outreach Everywhere with GMail. */
	oceGmailTrackingState?: string | null;
	/** A boolean value indicating if emails are enabled in Outreach Everywhere with Salesforce. */
	oceSalesforceEmailDecorating?: boolean | null;
	/** A boolean value indicating if phone calls are enabled in Outreach Everywhere with Salesforce. */
	oceSalesforcePhoneDecorating?: boolean | null;
	/** A boolean value indicating whether Outreach Everywhere universal task flow is enabled. */
	oceUniversalTaskFlow?: boolean | null;
	/** A boolean value indicating whether Outreach Everywhere window mode is enabled. */
	oceWindowMode?: boolean | null;
	/** The default smart view to load on the opportunity index view. */
	opportunitiesViewId?: number | null;
	/** The date and time the current password expires. */
	passwordExpiresAt?: string | null;
	/** The country code of the user's phone. */
	phoneCountryCode?: string | null;
	/** The telephone number of the user's phone. */
	phoneNumber?: string | null;
	/** The user's type of telephone for outbound calls. Must be either "bridge" or "voip". */
	phoneType?: string | null;
	/** A boolean value whether the user's plugin related error notifications are enabled. */
	pluginAlertNotificationEnabled?: boolean | null;
	/** A string that represents Twilio data center used to connect to Twilio. */
	preferredVoiceRegion?: string | null;
	/** A boolean value whether the user prefers that a voice call comes from a local phone number. */
	prefersLocalPresence?: boolean | null;
	/** The default smart view to load on the prospect index view. */
	prospectsViewId?: number | null;
	/** The default smart view to load on the team performance reports view. */
	reportsTeamPerfViewId?: number | null;
	/** The default smart view to load on the reports view. */
	reportsViewId?: number | null;
	/** The ID from the SCIM provisioning service used to create the user. */
	scimExternalId?: string | null;
	/** The name of the SCIM provisioning source used to create the user. */
	scimSource?: string | null;
	/** A boolean value whether the user's sender notifications are excluded. */
	senderNotificationsExcluded?: boolean | null;
	/** The default smart view to load on the tasks index view. */
	tasksViewId?: number | null;
	/** The default smart view to load on the teams index view. */
	teamsViewId?: number | null;
	/** A boolean value whether to send the user email notifications when a text message is missed. */
	textingEmailNotifications?: boolean | null;
	/** The user's job title (e.g. "Staff Accountant"). */
	title?: string | null;
	/** A boolean value whether the user's unknown reply emails are enabled. */
	unknownReplyEmailEnabled?: boolean | null;
	/** The date and time the user was last updated. */
	updatedAt?: string | null;
	/** The globally unique ID (GUID) assigned to the user. */
	userGuid?: string | null;
	/** A reader friendly unique identifier of the user. */
	username?: string | null;
	/** The default smart view to load on the users index view. */
	usersViewId?: number | null;
	/** A boolean value whether the user's voicemail notifications are enabled. */
	voicemailNotificationEnabled?: boolean | null;
	/** A boolean value whether the user's weekly digest email are enabled. */
	weeklyDigestEmailEnabled?: boolean | null;
};

export type OutreachUserRelationshipsOutput = {
	batches?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The groupings of sequences, snippets and templates that this user has access to. Relationship contentCategories cannot be used as a filter. */
	contentCategories?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the user. Relationship creator cannot be used as a filter. */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The default mailbox associated with the user. Relationship mailbox cannot be used as a filter. */
	mailbox?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** All mailboxes associated with the user. Relationship mailboxes cannot be used as a filter. */
	mailboxes?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The user's profile in Outreach. You can use only the attribute id to filter users by profile (e.g. filter[profile][id]=X). */
	profile?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** Recipients that will be included by default in all emails composed by user. Relationship recipients cannot be used as a filter. */
	recipients?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The role associated with the user. You can use only the attribute id to filter users by role (e.g. filter[role][id]=X). */
	role?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The teams the user belongs to. You can use only the attribute id to filter users by teams (e.g. filter[teams][id]=X). */
	teams?: {
		data?: Array<{
			id?: number | null;
			type?: string | null;
		}> | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the user. Relationship updater cannot be used as a filter. */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users. */
export type OutreachUserResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachUserAttributesOutput | null;
	relationships?: OutreachUserRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachValidateUploadAttributesOutput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachValidateUploadRelationshipsOutput = Record<
	string,
	OutreachJsonValue
>;

export type OutreachValidateUploadResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachValidateUploadAttributesOutput | null;
	relationships?: OutreachValidateUploadRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachWebhookAttributesOutput = {
	/** The action that will trigger this webhook (e.g. "*", "created", "updated", "destroyed"). Webhooks will only execute if both the action and resource match. */
	action?: string | null;
	/** A boolean value indicating whether the webhook is active. */
	active?: boolean | null;
	/** The date and time the webhook was created. */
	createdAt?: string | null;
	/** The reason why webhook got temporarily disabled. Any update to a webhook resets this to a null value. */
	disabledReason?: string | null;
	/** The date and time when the webhook got temporarily disabled for the first time. Any update to a webhook resets this to a null value. */
	disabledSince?: string | null;
	/** The date and time till when the webhook got temporarily disabled. Any update to a webhook resets this to a null value. */
	disabledUntil?: string | null;
	/** Format of the body data sent when the webhook makes a request. Valid values are 1 or 2. */
	payloadVersion?: number | null;
	/** The resource that will trigger this webhook (e.g. "*", "prospect", "sequenceState"). Webhooks will only execute if both the action and resource match. */
	resource?: string | null;
	/** The date and time the webhook was last updated. */
	updatedAt?: string | null;
	/** The URL where the webhook will route its POST HTTP request. */
	url?: string | null;
};

export type OutreachWebhookRelationshipsOutput = {
	/** The authorizer of the webhook. The webhook will not deliver results if the authorizer does not have permission to read the resource being returned. Relationship authorizer cannot be used as a filter. */
	authorizer?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The creator of the webhook. You can use only the attribute id to filter webhooks by creator (e.g. filter[creator][id]=X). */
	creator?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** The most recent updater of the webhook. You can use only the attribute id to filter webhooks by updater (e.g. filter[updater][id]=X). */
	updater?: {
		data?: {
			id?: number | null;
			type?: string | null;
		} | null;
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified. */
export type OutreachWebhookResource = {
	type?: string | null;
	id?: number | null;
	attributes?: OutreachWebhookAttributesOutput | null;
	relationships?: OutreachWebhookRelationshipsOutput | null;
	links?: {
		self?: string | null;
	} | null;
	meta?: Record<string, OutreachJsonValue> | null;
};

export type OutreachOperationInputs = {
	'accountNotes.create': {
		attributes?: OutreachAccountNoteAttributesInputInput;
		relationships?: OutreachAccountNoteRelationshipsInputInput;
	};
	'accountNotes.delete': {
		id: number;
	};
	'accountNotes.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'accountNotes.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'accountNotes.update': {
		id: number;
		attributes?: OutreachAccountNoteAttributesInputInput;
		relationships?: OutreachAccountNoteRelationshipsInputInput;
	};
	'accounts.create': {
		attributes?: OutreachAccountAttributesInputInput;
		relationships?: OutreachAccountRelationshipsInputInput;
	};
	'accounts.delete': {
		id: number;
	};
	'accounts.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'accounts.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: buyerIntentScore, createdAt, customId, domain, name, named, touchedAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'accounts.update': {
		id: number;
		attributes?: OutreachAccountAttributesInputInput;
		relationships?: OutreachAccountRelationshipsInputInput;
	};
	'auditLogs.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: action, eventName, requestId, result, timestamp. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'batchItems.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'batchItems.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: batchId, failed, state. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'batches.addAccountAssignments': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** A list of assignments to add. */
			userIds?: Array<string>;
		};
	};
	'batches.addAccountTags': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			tags?: Array<string>;
		};
	};
	'batches.addProspectAssignments': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** A list of assignments to add. */
			userIds?: Array<string>;
		};
	};
	'batches.addProspectTags': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** A list of tags to add. */
			tags?: Array<string>;
		};
	};
	'batches.addProspectsToSequence': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** The ID of the mailbox of the sequencer. */
			mailboxId?: number;
			/** The ID of the active sequence associated with the prospects. */
			sequenceId?: number;
			/** The array of object with stepOverrides attributes. */
			stepOverrides?: Array<Record<string, OutreachJsonValue>>;
		};
	};
	'batches.assignAccountOwner': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** The ID of the owner */
			ownerId?: number;
		};
	};
	'batches.assignProspectAccount': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** The account ID to associate with the prospects */
			accountId?: string;
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.assignProspectOpportunity': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** The opportunity ID to associate with the prospects */
			opportunityId?: string;
		};
	};
	'batches.assignProspectOwner': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** The ID of the owner */
			ownerId?: number;
		};
	};
	'batches.cancel': {
		id: number;
	};
	'batches.confirm': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			confirmedCount?: number;
		};
	};
	'batches.deleteAccounts': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.deleteCustomObjects': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The records to act on, written like the custom object's list filter (`{"id": [1, 2, 3]}`). A filter or `attributes.ids` is required unless `allRecords` is true. */
			filter?: Record<
				string,
				| string
				| number
				| boolean
				| Array<string | number>
				| Record<string, string | number | boolean | Array<string | number>>
			>;
			/** name of the object type to which the records belong */
			objectName?: string;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.deleteProspects': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.finishProspectSequences': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'batches.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, finishedAt, state, total. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'batches.modifyAccounts': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		/** The fields to set on every matched record and their values (e.g. `{"companyType": "Public Company", "custom1": "edit from bulk"}`); `ids` (a list of record ids) limits the action to those records. */
		attributes?: Record<
			string,
			(string | number | boolean | Array<string | number>) | null
		>;
	};
	'batches.modifyCustomObjects': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The records to act on, written like the custom object's list filter (`{"id": [1, 2, 3]}`). A filter or `attributes.ids` is required unless `allRecords` is true. */
			filter?: Record<
				string,
				| string
				| number
				| boolean
				| Array<string | number>
				| Record<string, string | number | boolean | Array<string | number>>
			>;
			/** name of the object type to which the records belong */
			objectName?: string;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		/** The fields to set on every matched record and their values (e.g. `{"companyType": "Public Company", "custom1": "edit from bulk"}`); `ids` (a list of record ids) limits the action to those records. */
		attributes?: Record<
			string,
			(string | number | boolean | Array<string | number>) | null
		>;
	};
	'batches.modifyProspects': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		/** The fields to set on every matched record and their values (e.g. `{"companyType": "Public Company", "custom1": "edit from bulk"}`); `ids` (a list of record ids) limits the action to those records. */
		attributes?: Record<
			string,
			(string | number | boolean | Array<string | number>) | null
		>;
	};
	'batches.pauseProspectSequences': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.removeAccountAssignments': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** A list of assignments to remove. */
			userIds?: Array<string>;
		};
	};
	'batches.removeAccountTags': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			tags?: Array<string>;
		};
	};
	'batches.removeAllAccountAssignments': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachAccountBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.removeAllProspectAssignments': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
		};
	};
	'batches.removeProspectAssignments': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** A list of assignments to remove. */
			userIds?: Array<string>;
		};
	};
	'batches.removeProspectTags': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			filter?: OutreachProspectBatchFilterInput;
			/** Boolean to specify whether or not the confirmation stop should be skipped */
			skipConfirmation?: boolean;
		};
		/** Set true to run the action on ALL records it applies to when no `actionParams.filter` or `attributes.ids` is given. The plugin refuses such a call otherwise; this flag is not sent to Outreach. */
		allRecords?: boolean;
		attributes?: {
			/** List of IDs to apply the action to */
			ids?: Array<number>;
			/** A list of tags to remove. */
			tags?: Array<string>;
		};
	};
	'callDispositions.create': {
		attributes?: OutreachCallDispositionAttributesInputInput;
		relationships?: OutreachCallDispositionRelationshipsInputInput;
	};
	'callDispositions.delete': {
		id: number;
	};
	'callDispositions.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'callDispositions.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, order, outcome, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'callDispositions.update': {
		id: number;
		attributes?: OutreachCallDispositionAttributesInputInput;
		relationships?: OutreachCallDispositionRelationshipsInputInput;
	};
	'callPurposes.create': {
		attributes?: OutreachCallPurposeAttributesInputInput;
		relationships?: OutreachCallPurposeRelationshipsInputInput;
	};
	'callPurposes.delete': {
		id: number;
	};
	'callPurposes.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'callPurposes.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, order, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'callPurposes.update': {
		id: number;
		attributes?: OutreachCallPurposeAttributesInputInput;
		relationships?: OutreachCallPurposeRelationshipsInputInput;
	};
	'calls.create': {
		attributes?: OutreachCallAttributesInputInput;
		relationships?: OutreachCallRelationshipsInputInput;
	};
	'calls.delete': {
		id: number;
	};
	'calls.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'calls.getRecordingLinks': {
		id: number;
	};
	'calls.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, from, outcome, recordingUrl, state, to, updatedAt, userCallType. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'complianceRequests.create': {
		attributes: {
			/** 'Prospect', or 'Recipient' for an email address not linked to a prospect. */
			object_type: 'Prospect' | 'Recipient';
			/** Email of the prospect (or recipient) whose data is deleted. */
			request_object_email: string;
			/** Always 'Delete'. */
			request_type: 'Delete';
			/** Email of the Outreach user making the request. */
			requester_email: string;
		};
	};
	'complianceRequests.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'complianceRequests.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: state, uuid. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'contentCategories.create': {
		attributes?: OutreachContentCategoryAttributesInputInput;
		relationships?: OutreachContentCategoryRelationshipsInputInput;
	};
	'contentCategories.delete': {
		id: number;
	};
	'contentCategories.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'contentCategories.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'contentCategories.update': {
		id: number;
		attributes?: OutreachContentCategoryAttributesInputInput;
		relationships?: OutreachContentCategoryRelationshipsInputInput;
	};
	'contentCategoryMemberships.create': {
		attributes?: OutreachContentCategoryMembershipAttributesInputInput;
		relationships?: OutreachContentCategoryMembershipRelationshipsInputInput;
	};
	'contentCategoryMemberships.delete': {
		id: number;
	};
	'contentCategoryMemberships.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'contentCategoryMemberships.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'contentCategoryOwnerships.create': {
		attributes?: OutreachContentCategoryOwnershipAttributesInputInput;
		relationships?: OutreachContentCategoryOwnershipRelationshipsInputInput;
	};
	'contentCategoryOwnerships.delete': {
		id: number;
	};
	'contentCategoryOwnerships.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'customObjects.create': {
		/** The custom object's internal name (e.g. `vehicles`), chosen by your Outreach admin; `schema.get` lists every custom object with its fields. */
		objectName: string;
		/** Field values by internal name (e.g. `{"vehicle_name": "Ford T", "speed": "45mph"}`). */
		attributes?: Record<string, OutreachJsonValue>;
		/** Reference fields by internal name, each `{data: {type, id}}` (e.g. `{"main_driver": {"data": {"type": "prospect", "id": 4321}}}`); `data: null` clears one. */
		relationships?: Record<
			string,
			{
				data: {
					type: string;
					id: number;
				} | null;
			}
		>;
	};
	'customObjects.delete': {
		/** The custom object's internal name (e.g. `vehicles`), chosen by your Outreach admin; `schema.get` lists every custom object with its fields. */
		objectName: string;
		/** The record id. */
		id: number;
	};
	'customObjects.get': {
		/** The custom object's internal name (e.g. `vehicles`), chosen by your Outreach admin; `schema.get` lists every custom object with its fields. */
		objectName: string;
		/** The record id. */
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'customObjects.list': {
		/** The custom object's internal name (e.g. `vehicles`), chosen by your Outreach admin; `schema.get` lists every custom object with its fields. */
		objectName: string;
		/** Filters on the custom object's fields, as for standard resources: `{"age": "0..10"}`, `{"main_driver": {"id": 123}}`; a reference to another custom object also filters on that object's display-name field (`{"brand": {"name": "DMC"}}`). A list or `{gte, lte}` object switches the request to the… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated fields, `-` for descending (e.g. `-vehicle_name`). */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'customObjects.update': {
		/** The custom object's internal name (e.g. `vehicles`), chosen by your Outreach admin; `schema.get` lists every custom object with its fields. */
		objectName: string;
		/** The record id. */
		id: number;
		/** Field values by internal name (e.g. `{"vehicle_name": "Ford T", "speed": "45mph"}`). */
		attributes?: Record<string, OutreachJsonValue>;
		/** Reference fields by internal name, each `{data: {type, id}}` (e.g. `{"main_driver": {"data": {"type": "prospect", "id": 4321}}}`); `data: null` clears one. */
		relationships?: Record<
			string,
			{
				data: {
					type: string;
					id: number;
				} | null;
			}
		>;
	};
	'duties.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: none documented. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'emailAddresses.create': {
		attributes?: OutreachEmailAddressAttributesInputInput;
		relationships?: OutreachEmailAddressRelationshipsInputInput;
	};
	'emailAddresses.delete': {
		id: number;
	};
	'emailAddresses.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'emailAddresses.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: email, emailType, order, status, statusChangedAt, unsubscribedAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'emailAddresses.update': {
		id: number;
		attributes?: OutreachEmailAddressAttributesInputInput;
		relationships?: OutreachEmailAddressRelationshipsInputInput;
	};
	'events.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'events.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, eventAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'favorites.create': {
		attributes?: OutreachFavoriteAttributesInputInput;
		relationships?: OutreachFavoriteRelationshipsInputInput;
	};
	'favorites.delete': {
		id: number;
	};
	'favorites.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'favorites.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'imports.bulkUpsert': {
		attributes?: {
			/** Method used to treat duplicated records (overwriteNoCreate | overwrite | skip | missing). */
			dupeMethod?: 'overwriteNoCreate' | 'overwrite' | 'skip' | 'missing';
			/** The filename Outreach is going to use to store records during processing. */
			fileName?: string;
			/** The collection of API v2 resource objects to upsert. */
			records?: Array<Record<string, OutreachJsonValue>>;
		};
	};
	'imports.generateUploadLink': Record<string, never>;
	'imports.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'imports.importAccounts': {
		attributes?: {
			/** Method used to treat duplicated records (overwrite | skip | missing). */
			dupeMethod?: 'overwrite' | 'skip' | 'missing';
			/** Name of the file from which the data comes from. */
			fileName?: string;
			/** Mappings of the import represented as {"source": "destination"}. */
			mappings?: Record<string, string>;
			/** The number of rows in the import file. A number or a digit string (as validateUpload answers it). */
			recordCount?: number | string;
			/** Reference of the storage where the file was uploaded. This can was obtained using /api/v2/imports/actions/generateUploadLink */
			storageKey?: string;
		};
	};
	'imports.importProspects': {
		attributes?: {
			/** Method used to treat duplicated records (overwrite | skip | missing). */
			dupeMethod?: 'overwrite' | 'skip' | 'missing';
			/** Name of the file from which the data comes from. */
			fileName?: string;
			/** Mappings of the import represented as {"source": "destination"}. */
			mappings?: Record<string, string>;
			/** The number of rows in the import file. A number or a digit string (as validateUpload answers it). */
			recordCount?: number | string;
			/** Reference of the storage where the file was uploaded. This can was obtained using /api/v2/imports/actions/generateUploadLink */
			storageKey?: string;
		};
	};
	'imports.upsertCustomObjects': {
		attributes?: {
			/** Method used to treat duplicated records (overwrite | skip | missing | overwriteNoCreate). */
			dupeMethod?: 'overwrite' | 'skip' | 'missing' | 'overwriteNoCreate';
			/** The filename Outreach is to use to store records during processing. */
			fileName?: string;
			/** The collection of custom object records to upsert. */
			records?: Array<Record<string, OutreachJsonValue>>;
		};
	};
	'imports.validateUpload': {
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The hash of the uploaded file */
			hash?: string;
			/** The storage key of the uploaded file */
			storageKey?: string;
		};
	};
	'kaiaRecordings.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'kaiaRecordings.getLinks': {
		id: number;
	};
	'kaiaRecordings.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, endTime, startTime, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'kaiaVoiceImports.create': {
		attributes?: OutreachKaiaVoiceImportAttributesInputInput;
		relationships?: OutreachKaiaVoiceImportRelationshipsInputInput;
	};
	'mailAliases.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'mailAliases.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'mailboxes.create': {
		attributes?: OutreachMailboxAttributesInputInput;
		relationships?: OutreachMailboxRelationshipsInputInput;
	};
	'mailboxes.delete': {
		id: number;
	};
	'mailboxes.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'mailboxes.linkEwsMasterAccount': {
		id: number;
	};
	'mailboxes.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, email, updatedAt, userId. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'mailboxes.testSend': {
		id: number;
	};
	'mailboxes.testSync': {
		id: number;
	};
	'mailboxes.unlinkEwsMasterAccount': {
		id: number;
	};
	'mailboxes.update': {
		id: number;
		attributes?: OutreachMailboxAttributesInputInput;
		relationships?: OutreachMailboxRelationshipsInputInput;
	};
	'mailings.create': {
		attributes?: OutreachMailingAttributesInputInput;
		relationships?: OutreachMailingRelationshipsInputInput;
	};
	'mailings.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'mailings.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: bouncedAt, clickedAt, createdAt, deliveredAt, mailingType, messageId, notifyThreadScheduledAt, notifyThreadStatus, openedAt, repliedAt, retryAt, scheduledAt, state, stateChangedAt, unsubscribedAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'opportunities.create': {
		attributes?: OutreachOpportunityAttributesInputInput;
		relationships?: OutreachOpportunityRelationshipsInputInput;
	};
	'opportunities.delete': {
		id: number;
	};
	'opportunities.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'opportunities.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: amount, amountPrecise, closeDate, createdAt, customId, forecastCategory, leadSource, lostReason, mapStatus, name, probability, recordType, touchedAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'opportunities.update': {
		id: number;
		attributes?: OutreachOpportunityAttributesInputInput;
		relationships?: OutreachOpportunityRelationshipsInputInput;
	};
	'opportunityProspectRoles.create': {
		attributes?: OutreachOpportunityProspectRoleAttributesInputInput;
		relationships?: OutreachOpportunityProspectRoleRelationshipsInputInput;
	};
	'opportunityProspectRoles.delete': {
		id: number;
	};
	'opportunityProspectRoles.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'opportunityProspectRoles.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, role, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'opportunityProspectRoles.update': {
		id: number;
		attributes?: OutreachOpportunityProspectRoleAttributesInputInput;
		relationships?: OutreachOpportunityProspectRoleRelationshipsInputInput;
	};
	'opportunityStages.create': {
		attributes?: OutreachOpportunityStageAttributesInputInput;
		relationships?: OutreachOpportunityStageRelationshipsInputInput;
	};
	'opportunityStages.delete': {
		id: number;
	};
	'opportunityStages.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'opportunityStages.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, isClosed, name, order, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'opportunityStages.update': {
		id: number;
		attributes?: OutreachOpportunityStageAttributesInputInput;
		relationships?: OutreachOpportunityStageRelationshipsInputInput;
	};
	'orgSettings.get': {
		/** As a UUID */
		id: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'orgSettings.update': {
		/** As a UUID */
		id: string;
		attributes?: OutreachOrgSettingAttributesInputInput;
		relationships?: OutreachOrgSettingRelationshipsInputInput;
	};
	'personas.create': {
		attributes?: OutreachPersonaAttributesInputInput;
		relationships?: OutreachPersonaRelationshipsInputInput;
	};
	'personas.delete': {
		id: number;
	};
	'personas.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'personas.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'personas.update': {
		id: number;
		attributes?: OutreachPersonaAttributesInputInput;
		relationships?: OutreachPersonaRelationshipsInputInput;
	};
	'phoneNumbers.create': {
		attributes?: OutreachPhoneNumberAttributesInputInput;
		relationships?: OutreachPhoneNumberRelationshipsInputInput;
	};
	'phoneNumbers.delete': {
		id: number;
	};
	'phoneNumbers.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'phoneNumbers.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: number, order, phoneType, status, statusChangedAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'phoneNumbers.update': {
		id: number;
		attributes?: OutreachPhoneNumberAttributesInputInput;
		relationships?: OutreachPhoneNumberRelationshipsInputInput;
	};
	'products.create': {
		attributes?: OutreachProductAttributesInputInput;
		relationships?: OutreachProductRelationshipsInputInput;
	};
	'products.delete': {
		id: number;
	};
	'products.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'products.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: code, createdAt, name, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'products.update': {
		id: number;
		attributes?: OutreachProductAttributesInputInput;
		relationships?: OutreachProductRelationshipsInputInput;
	};
	'profiles.create': {
		attributes?: OutreachProfileAttributesInputInput;
		relationships?: OutreachProfileRelationshipsInputInput;
	};
	'profiles.delete': {
		id: number;
	};
	'profiles.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'profiles.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'profiles.update': {
		id: number;
		attributes?: OutreachProfileAttributesInputInput;
		relationships?: OutreachProfileRelationshipsInputInput;
	};
	'prospectNotes.create': {
		attributes?: OutreachProspectNoteAttributesInputInput;
		relationships?: OutreachProspectNoteRelationshipsInputInput;
	};
	'prospectNotes.delete': {
		id: number;
	};
	'prospectNotes.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'prospectNotes.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'prospectNotes.update': {
		id: number;
		attributes?: OutreachProspectNoteAttributesInputInput;
		relationships?: OutreachProspectNoteRelationshipsInputInput;
	};
	'prospects.create': {
		attributes?: OutreachProspectAttributesInputInput;
		relationships?: OutreachProspectRelationshipsInputInput;
	};
	'prospects.delete': {
		id: number;
	};
	'prospects.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'prospects.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, engagedAt, engagedScore, externalSource, firstName, githubUsername, lastName, linkedInId, linkedInSlug, stackOverflowId, title, touchedAt, twitterUsername, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'prospects.update': {
		id: number;
		attributes?: OutreachProspectAttributesInputInput;
		relationships?: OutreachProspectRelationshipsInputInput;
	};
	'purchases.create': {
		attributes?: OutreachPurchaseAttributesInputInput;
		relationships?: OutreachPurchaseRelationshipsInputInput;
	};
	'purchases.delete': {
		id: number;
	};
	'purchases.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'purchases.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, endDate, startDate, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'purchases.update': {
		id: number;
		attributes?: OutreachPurchaseAttributesInputInput;
		relationships?: OutreachPurchaseRelationshipsInputInput;
	};
	'recipients.create': {
		attributes?: OutreachRecipientAttributesInputInput;
		relationships?: OutreachRecipientRelationshipsInputInput;
	};
	'recipients.delete': {
		id: number;
	};
	'recipients.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'recipients.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: none documented. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'recipients.update': {
		id: number;
		attributes?: OutreachRecipientAttributesInputInput;
		relationships?: OutreachRecipientRelationshipsInputInput;
	};
	'roles.create': {
		attributes?: OutreachRoleAttributesInputInput;
		relationships?: OutreachRoleRelationshipsInputInput;
	};
	'roles.delete': {
		id: number;
	};
	'roles.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'roles.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, externalId, name, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'roles.update': {
		id: number;
		attributes?: OutreachRoleAttributesInputInput;
		relationships?: OutreachRoleRelationshipsInputInput;
	};
	'rulesets.create': {
		attributes?: OutreachRulesetAttributesInputInput;
		relationships?: OutreachRulesetRelationshipsInputInput;
	};
	'rulesets.delete': {
		id: number;
	};
	'rulesets.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'rulesets.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: autoResumeOotoProspects, createdAt, includeUnsubscribeLinks, name, permitDuplicateProspects, sequenceExclusivity, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'rulesets.update': {
		id: number;
		attributes?: OutreachRulesetAttributesInputInput;
		relationships?: OutreachRulesetRelationshipsInputInput;
	};
	'schema.customFields': Record<string, never>;
	'schema.get': Record<string, never>;
	'sequenceStates.create': {
		attributes?: OutreachSequenceStateAttributesInputInput;
		relationships?: OutreachSequenceStateRelationshipsInputInput;
	};
	'sequenceStates.delete': {
		id: number;
	};
	'sequenceStates.finish': {
		id: number;
	};
	'sequenceStates.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'sequenceStates.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: callCompletedAt, clickCount, createdAt, deliverCount, openCount, pauseReason, repliedAt, replyCount, state, stateChangedAt, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'sequenceStates.pause': {
		id: number;
	};
	'sequenceStates.resume': {
		id: number;
	};
	'sequenceSteps.create': {
		attributes?: OutreachSequenceStepAttributesInputInput;
		relationships?: OutreachSequenceStepRelationshipsInputInput;
	};
	'sequenceSteps.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'sequenceSteps.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, date, order, stepType, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'sequenceSteps.update': {
		id: number;
		attributes?: OutreachSequenceStepAttributesInputInput;
		relationships?: OutreachSequenceStepRelationshipsInputInput;
	};
	'sequenceTemplates.activate': {
		id: number;
	};
	'sequenceTemplates.create': {
		attributes?: OutreachSequenceTemplateAttributesInputInput;
		relationships?: OutreachSequenceTemplateRelationshipsInputInput;
	};
	'sequenceTemplates.deactivate': {
		id: number;
	};
	'sequenceTemplates.delete': {
		id: number;
	};
	'sequenceTemplates.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'sequenceTemplates.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: none documented. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'sequenceTemplates.update': {
		id: number;
		attributes?: OutreachSequenceTemplateAttributesInputInput;
		relationships?: OutreachSequenceTemplateRelationshipsInputInput;
	};
	'sequences.activate': {
		id: number;
	};
	'sequences.create': {
		attributes?: OutreachSequenceAttributesInputInput;
		relationships?: OutreachSequenceRelationshipsInputInput;
	};
	'sequences.deactivate': {
		id: number;
	};
	'sequences.delete': {
		id: number;
	};
	'sequences.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'sequences.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: clickCount, createdAt, deliverCount, enabledAt, lastUsedAt, lockedAt, name, openCount, replyCount, shareType, throttleCapacity, throttleMaxAddsPerDay, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'sequences.lock': {
		id: number;
	};
	'sequences.unlock': {
		id: number;
	};
	'sequences.update': {
		id: number;
		attributes?: OutreachSequenceAttributesInputInput;
		relationships?: OutreachSequenceRelationshipsInputInput;
	};
	'snippets.create': {
		attributes?: OutreachSnippetAttributesInputInput;
		relationships?: OutreachSnippetRelationshipsInputInput;
	};
	'snippets.delete': {
		id: number;
	};
	'snippets.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'snippets.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, shareType, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'snippets.update': {
		id: number;
		attributes?: OutreachSnippetAttributesInputInput;
		relationships?: OutreachSnippetRelationshipsInputInput;
	};
	'stages.create': {
		attributes?: OutreachStageAttributesInputInput;
		relationships?: OutreachStageRelationshipsInputInput;
	};
	'stages.delete': {
		id: number;
	};
	'stages.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'stages.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, order, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'stages.update': {
		id: number;
		attributes?: OutreachStageAttributesInputInput;
		relationships?: OutreachStageRelationshipsInputInput;
	};
	'taskDispositions.create': {
		attributes?: OutreachTaskDispositionAttributesInputInput;
		relationships?: OutreachTaskDispositionRelationshipsInputInput;
	};
	'taskDispositions.delete': {
		id: number;
	};
	'taskDispositions.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'taskDispositions.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, order, taskType, updatedAt, value. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'taskDispositions.update': {
		id: number;
		attributes?: OutreachTaskDispositionAttributesInputInput;
		relationships?: OutreachTaskDispositionRelationshipsInputInput;
	};
	'taskPriorities.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'taskPriorities.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, updatedAt, weight. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'taskPurposes.create': {
		attributes?: OutreachTaskPurposeAttributesInputInput;
		relationships?: OutreachTaskPurposeRelationshipsInputInput;
	};
	'taskPurposes.delete': {
		id: number;
	};
	'taskPurposes.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'taskPurposes.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, order, taskType, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'taskPurposes.update': {
		id: number;
		attributes?: OutreachTaskPurposeAttributesInputInput;
		relationships?: OutreachTaskPurposeRelationshipsInputInput;
	};
	'tasks.advance': {
		id: number;
	};
	'tasks.create': {
		attributes?: OutreachTaskAttributesInputInput;
		relationships?: OutreachTaskRelationshipsInputInput;
	};
	'tasks.delete': {
		id: number;
	};
	'tasks.deliver': {
		id: number;
	};
	'tasks.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'tasks.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: autoskipAt, createdAt, dueAt, scheduledAt, state, stateChangedAt, taskType, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'tasks.logMeetInPerson': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** A note to attach to the associated prospect, if there is one. */
			completionNote?: string;
			/** Id of the task disposition */
			taskDispositionId?: string;
			/** Id of the task purpose, if there is one. */
			taskPurposeId?: string;
		};
	};
	'tasks.markComplete': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** For sequence step tasks, this specifies how to finish the sequence state. Possible values are: 'finish_no_reply' to finish the sequence, 'finish_replied' to set the sequence as replied, and anything else (including leaving it blank) will advance the sequence state. */
			completionAction?: 'finish_no_reply' | 'finish_replied';
			/** A note to attach to the associated prospect, if there is one. */
			completionNote?: string;
		};
	};
	'tasks.reassignOwner': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The id of the new owner of the task */
			ownerId?: number;
		};
	};
	'tasks.reschedule': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The new time for the task to be due. */
			dueAt?: string;
		};
	};
	'tasks.snooze': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The new time for the task to be due. */
			dueAt?: string;
			/** Whether to mark the task as urgent or not. */
			markAsUrgent?: boolean;
		};
	};
	'tasks.update': {
		id: number;
		attributes?: OutreachTaskAttributesInputInput;
		relationships?: OutreachTaskRelationshipsInputInput;
	};
	'tasks.updateNote': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The note to set on the task. */
			note?: string;
		};
	};
	'tasks.updateOpportunityAssociation': {
		id: number;
		/** Action parameters, sent as `actionParams[<name>]`. */
		actionParams?: {
			/** The opportunity to associate with the task. */
			opportunityAssociation?: string;
		};
	};
	'teams.create': {
		attributes?: OutreachTeamAttributesInputInput;
		relationships?: OutreachTeamRelationshipsInputInput;
	};
	'teams.delete': {
		id: number;
	};
	'teams.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'teams.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, name, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'teams.update': {
		id: number;
		attributes?: OutreachTeamAttributesInputInput;
		relationships?: OutreachTeamRelationshipsInputInput;
	};
	'templates.create': {
		attributes?: OutreachTemplateAttributesInputInput;
		relationships?: OutreachTemplateRelationshipsInputInput;
	};
	'templates.delete': {
		id: number;
	};
	'templates.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'templates.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: archivedAt, clickCount, createdAt, deliverCount, lastUsedAt, name, openCount, replyCount, shareType, updatedAt. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'templates.update': {
		id: number;
		attributes?: OutreachTemplateAttributesInputInput;
		relationships?: OutreachTemplateRelationshipsInputInput;
	};
	'users.create': {
		attributes?: OutreachUserAttributesInputInput;
		relationships?: OutreachUserRelationshipsInputInput;
		/** Request metadata: `sendInvite: false` creates the user without emailing an invitation. */
		meta?: {
			/** false skips the invitation email (default true). */
			sendInvite?: boolean;
		};
	};
	'users.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'users.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: createdAt, currentSignInAt, email, firstName, lastName, locked, updatedAt, username. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'users.update': {
		id: number;
		attributes?: OutreachUserAttributesInputInput;
		relationships?: OutreachUserRelationshipsInputInput;
	};
	'webhooks.create': {
		attributes?: OutreachWebhookAttributesInputInput;
		relationships?: OutreachWebhookRelationshipsInputInput;
	};
	'webhooks.delete': {
		id: number;
	};
	'webhooks.get': {
		id: number;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
	};
	'webhooks.list': {
		/** Filters as `filter[<attribute>]=<value>`. A value can be exact (`"Sally"`), a comma list (`"1,2,3"`), a range (`"5..10"`, `"2017-01-01..inf"`, `"neginf..2017-01-01"`), `"__null__"` or `"__notnull__"`; a list (`["Sally", "Katie"]`) or `{gte, lte}` object switches the request to the new filter… */
		filter?: Record<
			string,
			| string
			| number
			| boolean
			| Array<string | number>
			| Record<string, string | number | boolean | Array<string | number>>
		>;
		/** Comma-separated attributes, `-` for descending (e.g. `-updatedAt`). Sortable: action, active, resource. */
		sort?: string;
		/** Comma-separated relationships to return in `included` (e.g. `account,owner`). */
		include?: string;
		/** Sparse fieldsets: resource type to comma-separated fields (e.g. `{"prospect": "firstName,lastName"}`). */
		fields?: Record<string, string>;
		/** Page size, 1 to 1000 (Outreach answers 50 by default). */
		pageSize?: number;
		/** The cursor from the `page[after]` value of `links.next` of the previous page. */
		pageAfter?: string;
		/** The cursor from the `page[before]` value of `links.prev`. */
		pageBefore?: string;
		/** true adds `meta.count` (the total matching records; stops at 2,000,000). false is faster. */
		count?: boolean;
	};
	'webhooks.update': {
		id: number;
		attributes?: OutreachWebhookAttributesInputInput;
		relationships?: OutreachWebhookRelationshipsInputInput;
	};
};

export type OutreachOperationOutputs = {
	'accountNotes.create': {
		data?: OutreachAccountNoteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'accountNotes.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'accountNotes.get': {
		data?: OutreachAccountNoteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'accountNotes.list': {
		data?: Array<OutreachAccountNoteResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'accountNotes.update': {
		data?: OutreachAccountNoteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'accounts.create': {
		data?: OutreachAccountResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'accounts.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'accounts.get': {
		data?: OutreachAccountResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'accounts.list': {
		data?: Array<OutreachAccountResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'accounts.update': {
		data?: OutreachAccountResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'auditLogs.list': {
		data?: Array<OutreachAuditLogResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'batchItems.get': {
		data?: OutreachBatchItemResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batchItems.list': {
		data?: Array<OutreachBatchItemResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'batches.addAccountAssignments': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.addAccountTags': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.addProspectAssignments': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.addProspectTags': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.addProspectsToSequence': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.assignAccountOwner': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.assignProspectAccount': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.assignProspectOpportunity': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.assignProspectOwner': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.cancel': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.confirm': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.deleteAccounts': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.deleteCustomObjects': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.deleteProspects': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.finishProspectSequences': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.get': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.list': {
		data?: Array<OutreachBatchResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'batches.modifyAccounts': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.modifyCustomObjects': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.modifyProspects': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.pauseProspectSequences': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.removeAccountAssignments': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.removeAccountTags': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.removeAllAccountAssignments': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.removeAllProspectAssignments': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.removeProspectAssignments': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'batches.removeProspectTags': {
		data?: OutreachBatchResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'callDispositions.create': {
		data?: OutreachCallDispositionResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'callDispositions.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'callDispositions.get': {
		data?: OutreachCallDispositionResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'callDispositions.list': {
		data?: Array<OutreachCallDispositionResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'callDispositions.update': {
		data?: OutreachCallDispositionResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'callPurposes.create': {
		data?: OutreachCallPurposeResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'callPurposes.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'callPurposes.get': {
		data?: OutreachCallPurposeResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'callPurposes.list': {
		data?: Array<OutreachCallPurposeResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'callPurposes.update': {
		data?: OutreachCallPurposeResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'calls.create': {
		data?: OutreachCallResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'calls.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'calls.get': {
		data?: OutreachCallResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'calls.getRecordingLinks': {
		data?: {
			/** `call`. */
			type?: string | null;
			id?: number | null;
			attributes?: {
				/** The URL of the call's audio recording. This field only accepts HTTP and HTTPS values. */
				recordingUrl?: string | null;
				/** The URL of the call’s voicemail audio recording. */
				voicemailRecordingUrl?: string | null;
			} | null;
			links?: {
				self?: string | null;
			} | null;
		} | null;
	};
	'calls.list': {
		data?: Array<OutreachCallResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'complianceRequests.create': {
		data?: {
			batch_compliance_request_id?: string | null;
		} | null;
	};
	'complianceRequests.get': {
		data?: OutreachComplianceRequestResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'complianceRequests.list': {
		data?: Array<OutreachComplianceRequestResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'contentCategories.create': {
		data?: OutreachContentCategoryResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'contentCategories.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'contentCategories.get': {
		data?: OutreachContentCategoryResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'contentCategories.list': {
		data?: Array<OutreachContentCategoryResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'contentCategories.update': {
		data?: OutreachContentCategoryResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'contentCategoryMemberships.create': {
		data?: OutreachContentCategoryMembershipResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'contentCategoryMemberships.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'contentCategoryMemberships.get': {
		data?: OutreachContentCategoryMembershipResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'contentCategoryMemberships.list': {
		data?: Array<OutreachContentCategoryMembershipResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'contentCategoryOwnerships.create': {
		data?: OutreachContentCategoryOwnershipResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'contentCategoryOwnerships.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'contentCategoryOwnerships.list': {
		data?: Array<OutreachContentCategoryOwnershipResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'customObjects.create': {
		data?: OutreachCustomObjectResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'customObjects.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'customObjects.get': {
		data?: OutreachCustomObjectResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'customObjects.list': {
		data?: Array<OutreachCustomObjectResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'customObjects.update': {
		data?: OutreachCustomObjectResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'duties.list': {
		data?: Array<OutreachDutyResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'emailAddresses.create': {
		data?: OutreachEmailAddressResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'emailAddresses.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'emailAddresses.get': {
		data?: OutreachEmailAddressResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'emailAddresses.list': {
		data?: Array<OutreachEmailAddressResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'emailAddresses.update': {
		data?: OutreachEmailAddressResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'events.get': {
		data?: OutreachEventResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'events.list': {
		data?: Array<OutreachEventResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'favorites.create': {
		data?: OutreachFavoriteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'favorites.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'favorites.get': {
		data?: OutreachFavoriteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'favorites.list': {
		data?: Array<OutreachFavoriteResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'imports.bulkUpsert': {
		data?: OutreachImportResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'imports.generateUploadLink': {
		data?: OutreachUploadResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'imports.get': {
		data?: OutreachImportResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'imports.importAccounts': {
		data?: OutreachImportResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'imports.importProspects': {
		data?: OutreachImportResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'imports.upsertCustomObjects': {
		data?: OutreachImportResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'imports.validateUpload': {
		data?: OutreachValidateUploadResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'kaiaRecordings.get': {
		data?: OutreachKaiaRecordingResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'kaiaRecordings.getLinks': {
		data?: {
			/** `kaiaRecording`. */
			type?: string | null;
			id?: number | null;
			attributes?: {
				/** URL to view the recording */
				recordingUrl?: string | null;
				/** Self-authenticating URL to fetch transcript JSON (2-hour expiry). Hidden field. Returns 307 to the transcript, 202 with a Retry-After header while transcription is still running, 204 when the recording has no transcript, 503 with a Retry-After header while a re-transcription is in progress, or… */
				transcriptUrl?: string | null;
			} | null;
			links?: {
				self?: string | null;
			} | null;
		} | null;
	};
	'kaiaRecordings.list': {
		data?: Array<OutreachKaiaRecordingResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'kaiaVoiceImports.create': {
		data?: OutreachKaiaVoiceImportResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailAliases.get': {
		data?: OutreachMailAliasResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailAliases.list': {
		data?: Array<OutreachMailAliasResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'mailboxes.create': {
		data?: OutreachMailboxResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailboxes.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'mailboxes.get': {
		data?: OutreachMailboxResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailboxes.linkEwsMasterAccount': Record<string, OutreachJsonValue>;
	'mailboxes.list': {
		data?: Array<OutreachMailboxResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'mailboxes.testSend': {
		data?: OutreachMailboxResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailboxes.testSync': {
		data?: OutreachMailboxResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailboxes.unlinkEwsMasterAccount': Record<string, OutreachJsonValue>;
	'mailboxes.update': {
		data?: OutreachMailboxResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailings.create': {
		data?: OutreachMailingResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailings.get': {
		data?: OutreachMailingResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'mailings.list': {
		data?: Array<OutreachMailingResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'opportunities.create': {
		data?: OutreachOpportunityResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunities.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'opportunities.get': {
		data?: OutreachOpportunityResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunities.list': {
		data?: Array<OutreachOpportunityResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'opportunities.update': {
		data?: OutreachOpportunityResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunityProspectRoles.create': {
		data?: OutreachOpportunityProspectRoleResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunityProspectRoles.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'opportunityProspectRoles.get': {
		data?: OutreachOpportunityProspectRoleResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunityProspectRoles.list': {
		data?: Array<OutreachOpportunityProspectRoleResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'opportunityProspectRoles.update': {
		data?: OutreachOpportunityProspectRoleResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunityStages.create': {
		data?: OutreachOpportunityStageResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunityStages.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'opportunityStages.get': {
		data?: OutreachOpportunityStageResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'opportunityStages.list': {
		data?: Array<OutreachOpportunityStageResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'opportunityStages.update': {
		data?: OutreachOpportunityStageResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'orgSettings.get': {
		data?: OutreachOrgSettingResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'orgSettings.update': {
		data?: OutreachOrgSettingResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'personas.create': {
		data?: OutreachPersonaResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'personas.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'personas.get': {
		data?: OutreachPersonaResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'personas.list': {
		data?: Array<OutreachPersonaResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'personas.update': {
		data?: OutreachPersonaResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'phoneNumbers.create': {
		data?: OutreachPhoneNumberResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'phoneNumbers.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'phoneNumbers.get': {
		data?: OutreachPhoneNumberResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'phoneNumbers.list': {
		data?: Array<OutreachPhoneNumberResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'phoneNumbers.update': {
		data?: OutreachPhoneNumberResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'products.create': {
		data?: OutreachProductResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'products.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'products.get': {
		data?: OutreachProductResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'products.list': {
		data?: Array<OutreachProductResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'products.update': {
		data?: OutreachProductResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'profiles.create': {
		data?: OutreachProfileResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'profiles.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'profiles.get': {
		data?: OutreachProfileResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'profiles.list': {
		data?: Array<OutreachProfileResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'profiles.update': {
		data?: OutreachProfileResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'prospectNotes.create': {
		data?: OutreachProspectNoteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'prospectNotes.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'prospectNotes.get': {
		data?: OutreachProspectNoteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'prospectNotes.list': {
		data?: Array<OutreachProspectNoteResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'prospectNotes.update': {
		data?: OutreachProspectNoteResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'prospects.create': {
		data?: OutreachProspectResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'prospects.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'prospects.get': {
		data?: OutreachProspectResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'prospects.list': {
		data?: Array<OutreachProspectResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'prospects.update': {
		data?: OutreachProspectResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'purchases.create': {
		data?: OutreachPurchaseResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'purchases.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'purchases.get': {
		data?: OutreachPurchaseResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'purchases.list': {
		data?: Array<OutreachPurchaseResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'purchases.update': {
		data?: OutreachPurchaseResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'recipients.create': {
		data?: OutreachRecipientResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'recipients.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'recipients.get': {
		data?: OutreachRecipientResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'recipients.list': {
		data?: Array<OutreachRecipientResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'recipients.update': {
		data?: OutreachRecipientResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'roles.create': {
		data?: OutreachRoleResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'roles.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'roles.get': {
		data?: OutreachRoleResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'roles.list': {
		data?: Array<OutreachRoleResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'roles.update': {
		data?: OutreachRoleResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'rulesets.create': {
		data?: OutreachRulesetResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'rulesets.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'rulesets.get': {
		data?: OutreachRulesetResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'rulesets.list': {
		data?: Array<OutreachRulesetResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'rulesets.update': {
		data?: OutreachRulesetResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'schema.customFields': {
		data?: Array<{
			/** The object the fields belong to (`prospect`). */
			type?: string | null;
			meta?: {
				/** Each custom field by name (`custom1`). */
				validations?: Record<
					string,
					{
						/** boolean, currency, date, date_time, inclusion, multi_inclusion, numerical, percentage, phone_number, string or url. */
						type?: string | null;
						required?: boolean | null;
						label?: string | null;
						/** The options of an inclusion or multi_inclusion field (a list of strings), the currency of a currency field ("USD"), or null. */
						definition?: OutreachJsonValue | null;
					}
				> | null;
			} | null;
		}> | null;
	};
	'schema.get': {
		/** Each resource's JSON schema by type name; custom objects by internal name. */
		definitions?: Record<string, OutreachJsonValue> | null;
	};
	'sequenceStates.create': {
		data?: OutreachSequenceStateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceStates.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'sequenceStates.finish': {
		data?: OutreachSequenceStateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceStates.get': {
		data?: OutreachSequenceStateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceStates.list': {
		data?: Array<OutreachSequenceStateResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'sequenceStates.pause': {
		data?: OutreachSequenceStateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceStates.resume': {
		data?: OutreachSequenceStateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceSteps.create': {
		data?: OutreachSequenceStepResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceSteps.get': {
		data?: OutreachSequenceStepResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceSteps.list': {
		data?: Array<OutreachSequenceStepResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'sequenceSteps.update': {
		data?: OutreachSequenceStepResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceTemplates.activate': {
		data?: OutreachSequenceTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceTemplates.create': {
		data?: OutreachSequenceTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceTemplates.deactivate': {
		data?: OutreachSequenceTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceTemplates.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'sequenceTemplates.get': {
		data?: OutreachSequenceTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequenceTemplates.list': {
		data?: Array<OutreachSequenceTemplateResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'sequenceTemplates.update': {
		data?: OutreachSequenceTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.activate': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.create': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.deactivate': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'sequences.get': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.list': {
		data?: Array<OutreachSequenceResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'sequences.lock': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.unlock': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'sequences.update': {
		data?: OutreachSequenceResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'snippets.create': {
		data?: OutreachSnippetResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'snippets.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'snippets.get': {
		data?: OutreachSnippetResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'snippets.list': {
		data?: Array<OutreachSnippetResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'snippets.update': {
		data?: OutreachSnippetResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'stages.create': {
		data?: OutreachStageResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'stages.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'stages.get': {
		data?: OutreachStageResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'stages.list': {
		data?: Array<OutreachStageResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'stages.update': {
		data?: OutreachStageResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskDispositions.create': {
		data?: OutreachTaskDispositionResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskDispositions.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'taskDispositions.get': {
		data?: OutreachTaskDispositionResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskDispositions.list': {
		data?: Array<OutreachTaskDispositionResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'taskDispositions.update': {
		data?: OutreachTaskDispositionResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskPriorities.get': {
		data?: OutreachTaskPriorityResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskPriorities.list': {
		data?: Array<OutreachTaskPriorityResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'taskPurposes.create': {
		data?: OutreachTaskPurposeResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskPurposes.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'taskPurposes.get': {
		data?: OutreachTaskPurposeResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'taskPurposes.list': {
		data?: Array<OutreachTaskPurposeResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'taskPurposes.update': {
		data?: OutreachTaskPurposeResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.advance': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.create': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.deliver': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.get': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.list': {
		data?: Array<OutreachTaskResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'tasks.logMeetInPerson': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.markComplete': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.reassignOwner': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.reschedule': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.snooze': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.update': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.updateNote': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'tasks.updateOpportunityAssociation': {
		data?: OutreachTaskResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'teams.create': {
		data?: OutreachTeamResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'teams.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'teams.get': {
		data?: OutreachTeamResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'teams.list': {
		data?: Array<OutreachTeamResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'teams.update': {
		data?: OutreachTeamResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'templates.create': {
		data?: OutreachTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'templates.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'templates.get': {
		data?: OutreachTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'templates.list': {
		data?: Array<OutreachTemplateResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'templates.update': {
		data?: OutreachTemplateResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'users.create': {
		data?: OutreachUserResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'users.get': {
		data?: OutreachUserResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'users.list': {
		data?: Array<OutreachUserResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'users.update': {
		data?: OutreachUserResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'webhooks.create': {
		data?: OutreachWebhookResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'webhooks.delete':
		| OutreachJsonValue
		| {
				/** Outreach accepted the call; it answered with no body. */ success: true;
		  };
	'webhooks.get': {
		data?: OutreachWebhookResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
	'webhooks.list': {
		data?: Array<OutreachWebhookResource> | null;
		included?: Array<OutreachIncludedResource> | null;
		links?: OutreachCollectionLinks | null;
		meta?: OutreachCollectionMeta | null;
	};
	'webhooks.update': {
		data?: OutreachWebhookResource | null;
		included?: Array<OutreachIncludedResource> | null;
	};
};
