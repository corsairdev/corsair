// Generated from Affinity's OpenAPI spec (https://developer.affinity.co/llms.txt (API v2 reference pages, version 2026-09-17),
// fetched 2026-12-08); affinity-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type AffinityJsonValue =
	| null
	| boolean
	| number
	| string
	| AffinityJsonValue[]
	| { [key: string]: AffinityJsonValue | undefined };

export const AFFINITY_OPERATION_IDS = [
	'auth.getCurrentUser',
	'calls.create',
	'calls.list',
	'chatMessages.create',
	'chatMessages.list',
	'companies.create',
	'companies.delete',
	'companies.fieldValues.batchUpdate',
	'companies.fieldValues.get',
	'companies.fieldValues.list',
	'companies.fieldValues.listValues',
	'companies.fieldValues.update',
	'companies.fields.create',
	'companies.fields.delete',
	'companies.fields.get',
	'companies.fields.list',
	'companies.fields.listDropdownOptions',
	'companies.fields.update',
	'companies.get',
	'companies.list',
	'companies.listDuplicateSuggestions',
	'companies.listListEntries',
	'companies.listLists',
	'companies.listNotes',
	'companies.listRelationships',
	'companies.search',
	'companyMerges.create',
	'companyMerges.get',
	'companyMerges.getTask',
	'companyMerges.list',
	'companyMerges.listTasks',
	'emails.list',
	'feedback.send',
	'fieldValueChanges.list',
	'files.get',
	'files.list',
	'files.search',
	'files.upload',
	'inferredConnections.listCoworkers',
	'inferredConnections.listInvestorExecutives',
	'introPaths.list',
	'lists.create',
	'lists.delete',
	'lists.dropdownOptions.create',
	'lists.dropdownOptions.delete',
	'lists.dropdownOptions.get',
	'lists.dropdownOptions.list',
	'lists.dropdownOptions.update',
	'lists.entries.create',
	'lists.entries.delete',
	'lists.entries.get',
	'lists.entries.list',
	'lists.entries.listBySavedView',
	'lists.entries.listFieldValueChanges',
	'lists.entries.search',
	'lists.entryFields.batchUpdate',
	'lists.entryFields.get',
	'lists.entryFields.list',
	'lists.entryFields.listValues',
	'lists.entryFields.update',
	'lists.fields.create',
	'lists.fields.delete',
	'lists.fields.get',
	'lists.fields.list',
	'lists.fields.update',
	'lists.get',
	'lists.list',
	'lists.listRequiredFieldTriggers',
	'lists.savedViews.get',
	'lists.savedViews.list',
	'lists.savedViews.listColumns',
	'lists.update',
	'meetings.create',
	'meetings.get',
	'meetings.list',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.listAttachedCompanies',
	'notes.listAttachedOpportunities',
	'notes.listAttachedPersons',
	'notes.listReplies',
	'notes.listShares',
	'notes.search',
	'notes.update',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.get',
	'opportunities.list',
	'opportunities.listNotes',
	'opportunities.update',
	'personMerges.create',
	'personMerges.get',
	'personMerges.getTask',
	'personMerges.list',
	'personMerges.listTasks',
	'persons.create',
	'persons.delete',
	'persons.fieldValues.batchUpdate',
	'persons.fieldValues.get',
	'persons.fieldValues.list',
	'persons.fieldValues.listValues',
	'persons.fieldValues.update',
	'persons.fields.create',
	'persons.fields.delete',
	'persons.fields.get',
	'persons.fields.list',
	'persons.fields.listDropdownOptions',
	'persons.fields.update',
	'persons.get',
	'persons.list',
	'persons.listDuplicateSuggestions',
	'persons.listListEntries',
	'persons.listLists',
	'persons.listNotes',
	'persons.listRelationships',
	'persons.search',
	'persons.update',
	'rateLimit.get',
	'reminders.create',
	'reminders.delete',
	'reminders.get',
	'reminders.list',
	'reminders.update',
	'semanticSearch.run',
	'suggestedFieldUpdates.decide',
	'suggestedFieldUpdates.generate',
	'suggestedFieldUpdates.get',
	'suggestedFieldUpdates.getTask',
	'suggestedFieldUpdates.list',
	'suggestedFieldUpdates.listTasks',
	'teams.get',
	'teams.list',
	'teams.listAccessibleLists',
	'teams.listMembers',
	'transcripts.delete',
	'transcripts.get',
	'transcripts.list',
	'transcripts.listFragments',
	'users.get',
	'users.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type AffinityOperationId = (typeof AFFINITY_OPERATION_IDS)[number];

/** Filter for multi-company fields */
export type AffinityCompaniesFilterInput =
	| AffinityCompaniesFilterMultiValuesInput
	| AffinityCompaniesFilterNoValueInput;

/** Filter for multi-company fields matching against one or more companies */
export type AffinityCompaniesFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'company-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'has-any-of' | 'has-none-of' | 'has-all-of';
	/** One or more companies to match against */
	value: Array<AffinityCompanyReferenceInput>;
};

/** Filter for multi-company fields based on presence or absence of a value */
export type AffinityCompaniesFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'company-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityCompaniesValueUpdateInput = {
	/** The type of value */
	type: 'company-multi';
	/** The values for many companies */
	data: Array<AffinityCompanyReferenceInput> | null;
};

/** Filter for single-company fields */
export type AffinityCompanyFilterInput =
	| AffinityCompanyFilterMultiValuesInput
	| AffinityCompanyFilterNoValueInput;

/** Filter for single-company fields matching against one or more companies */
export type AffinityCompanyFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'company';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-any-of' | 'is-none-of';
	/** One or more companies to match against */
	value: Array<AffinityCompanyReferenceInput>;
};

/** Filter for single-company fields based on presence or absence of a value */
export type AffinityCompanyFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'company';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityCompanyReferenceInput = {
	/** The company's unique identifier */
	id: number;
};

export type AffinityCompanyValueUpdateInput = {
	/** The type of value */
	type: 'company';
	data: AffinityCompanyReferenceInput | null;
};

/** Filter for date fields */
export type AffinityDateFilterInput =
	| AffinityDateFilterOneValueInput
	| AffinityDateFilterRangeInput
	| AffinityDateFilterRelativeInput
	| AffinityDateFilterRelativeRangeInput
	| AffinityDateFilterRelativeDateInput
	| AffinityDateFilterNoValueInput;

/** Filter for date fields based on presence or absence of a value */
export type AffinityDateFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'date';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

/** Filter for date fields relative to or matching a single date */
export type AffinityDateFilterOneValueInput = {
	/** The type of the field value */
	valueType: 'date';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator:
		| 'is-on'
		| 'is-not-on'
		| 'is-before'
		| 'is-on-or-before'
		| 'is-after'
		| 'is-on-or-after';
	/** The date to filter against */
	value: string;
};

/** Filter for date fields within an absolute date range (inclusive) */
export type AffinityDateFilterRangeInput = {
	/** The type of the field value */
	valueType: 'date';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-between';
	/** Two dates defining the inclusive range, start date first, end date second */
	value: Array<string>;
};

/** Filter for date fields within a relative date window */
export type AffinityDateFilterRelativeInput = {
	/** The type of the field value */
	valueType: 'date';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator:
		| 'is-within-the-last'
		| 'is-not-within-the-last'
		| 'is-within-the-next'
		| 'is-not-within-the-next';
	/** The relative date window definition, specifying an amount and unit */
	value: AffinityRelativeDatesInput;
};

/** Filter for date fields using a single relative duration threshold */
export type AffinityDateFilterRelativeDateInput = {
	/** The type of the field value */
	valueType: 'date';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator:
		| 'is-exactly-relative'
		| 'is-not-exactly-relative'
		| 'is-more-than-relative'
		| 'is-more-than-or-equal-to-relative'
		| 'is-less-than-relative'
		| 'is-less-than-or-equal-to-relative';
	/** The relative duration threshold */
	value: AffinityRelativeDateInput;
};

/** Filter for values between a start and end amount of elapsed time (e.g. between 7 and 30 days) */
export type AffinityDateFilterRelativeRangeInput = {
	/** The type of the field value */
	valueType: 'date';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-between-relative';
	/** The relative range definition, specifying a start and end amount and a unit */
	value: AffinityRelativeDateRangeInput;
};

export type AffinityDateValueInput = {
	/** The type of value */
	type: 'datetime';
	/** The value for a date */
	data: string | null;
};

/** Filter for dropdown fields */
export type AffinityDropdownFilterInput =
	| AffinityDropdownFilterMultiValuesInput
	| AffinityDropdownFilterNoValueInput;

/** Filter for dropdown fields matching against one or more dropdown options */
export type AffinityDropdownFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'dropdown';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-any-of' | 'is-none-of';
	/** One or more dropdown options to match against */
	value: Array<AffinityDropdownReferenceInput>;
};

/** Filter for dropdown fields based on presence or absence of a value */
export type AffinityDropdownFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'dropdown';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityDropdownReferenceInput = {
	/** Dropdown item's unique identifier */
	dropdownOptionId: number;
};

export type AffinityDropdownValueUpdateInput = {
	/** The type of value */
	type: 'dropdown';
	data: AffinityDropdownReferenceInput | null;
};

/** Filter for multi-dropdown fields */
export type AffinityDropdownsFilterInput =
	| AffinityDropdownsFilterMultiValuesInput
	| AffinityDropdownsFilterNoValueInput;

/** Filter for multi-dropdown fields matching against one or more dropdown options */
export type AffinityDropdownsFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'dropdown-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'has-any-of' | 'has-none-of' | 'has-all-of';
	/** One or more dropdown options to match against */
	value: Array<AffinityDropdownReferenceInput>;
};

/** Filter for multi-dropdown fields based on presence or absence of a value */
export type AffinityDropdownsFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'dropdown-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityDropdownsValueUpdateInput = {
	/** The type of value */
	type: 'dropdown-multi';
	/** The value for many dropdown items */
	data: Array<AffinityDropdownReferenceInput> | null;
};

export type AffinityFieldValueUpdateInput =
	| AffinityCompaniesValueUpdateInput
	| AffinityCompanyValueUpdateInput
	| AffinityDateValueInput
	| AffinityDropdownValueUpdateInput
	| AffinityDropdownsValueUpdateInput
	| AffinityFloatValueInput
	| AffinityFloatsValueInput
	| AffinityLocationValueInput
	| AffinityLocationsValueInput
	| AffinityPersonValueUpdateInput
	| AffinityPersonsValueUpdateInput
	| AffinityRankedDropdownValueUpdateInput
	| AffinityTextValueInput
	| AffinityTextsValueInput;

/** A logical group of filters combined with AND or OR. Groups can be nested to build complex filter trees. Each group may contain up to 50 items. Items can be individual filters or nested filter groups. */
export type AffinityFilterGroupInput = {
	/** The logical operator applied to all filters in this group */
	operator: 'and' | 'or';
	/** A list of filters or nested filter groups. */
	filters: Array<AffinityValueFilterInput | AffinityFilterGroupInput>;
};

/** Filter for filterable-text fields (single-value structured text with predefined options) */
export type AffinityFilterableTextFilterInput =
	| AffinityFilterableTextFilterMultiValuesInput
	| AffinityFilterableTextFilterNoValueInput;

/** Filter for filterable-text fields matching against one or more text values */
export type AffinityFilterableTextFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'filterable-text';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-any-of' | 'is-none-of';
	/** One or more text values to match against */
	value: Array<string>;
};

/** Filter for filterable-text fields based on presence or absence of a value */
export type AffinityFilterableTextFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'filterable-text';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

/** Filter for filterable-text-multi fields (multi-value structured text with predefined options) */
export type AffinityFilterableTextsFilterInput =
	| AffinityFilterableTextsFilterMultiValuesInput
	| AffinityFilterableTextsFilterNoValueInput;

/** Filter for filterable-text-multi fields matching against one or more text values */
export type AffinityFilterableTextsFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'filterable-text-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'has-any-of' | 'has-none-of' | 'has-all-of';
	/** One or more text values to match against */
	value: Array<string>;
};

/** Filter for filterable-text-multi fields based on presence or absence of a value */
export type AffinityFilterableTextsFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'filterable-text-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityFloatValueInput = {
	/** The type of value */
	type: 'number';
	/** The value for a number */
	data: number | null;
};

export type AffinityFloatsValueInput = {
	/** The type of value */
	type: 'number-multi';
	/** The value for many numbers */
	data: Array<number> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number;
};

export type AffinityListReferenceInput = {
	/** The list's unique identifier */
	id: number;
};

/** Filter for multi-list fields */
export type AffinityListsFilterInput =
	| AffinityListsFilterMultiValuesInput
	| AffinityListsFilterNoValueInput;

/** Filter for multi-list fields matching against one or more lists */
export type AffinityListsFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'list-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'has-any-of' | 'has-none-of' | 'has-all-of';
	/** One or more lists to match against */
	value: Array<AffinityListReferenceInput>;
};

/** Filter for multi-list fields based on presence or absence of a value */
export type AffinityListsFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'list-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityLocationInput = {
	/** Street address */
	streetAddress: string | null;
	/** City */
	city: string | null;
	/** State */
	state: string | null;
	/** Country */
	country: string | null;
	/** Continent */
	continent: string | null;
};

/** Filter for single-location fields */
export type AffinityLocationFilterInput =
	| AffinityLocationFilterMultiValuesInput
	| AffinityLocationFilterNoValueInput;

/** Filter for single-location fields matching against one or more location values */
export type AffinityLocationFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'location';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-any-of' | 'is-none-of';
	/** One or more locations to match against */
	value: Array<AffinityLocationFilterValueInput>;
};

/** Filter for single-location fields based on presence or absence of a value */
export type AffinityLocationFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'location';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityLocationFilterValueInput = {
	/** Street address */
	streetAddress?: string;
	/** City */
	city?: string;
	/** State */
	state?: string;
	/** Country */
	country?: string;
	/** Continent */
	continent?: string;
};

export type AffinityLocationValueInput = {
	/** The type of value */
	type: 'location';
	data: AffinityLocationInput | null;
};

/** Filter for multi-location fields */
export type AffinityLocationsFilterInput =
	| AffinityLocationsFilterMultiValuesInput
	| AffinityLocationsFilterNoValueInput;

/** Filter for multi-location fields matching against one or more location values */
export type AffinityLocationsFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'location-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'has-any-of' | 'has-none-of' | 'has-all-of';
	/** One or more locations to match against */
	value: Array<AffinityLocationFilterValueInput>;
};

/** Filter for multi-location fields based on presence or absence of a value */
export type AffinityLocationsFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'location-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityLocationsValueInput = {
	/** The type of value */
	type: 'location-multi';
	/** The values for many locations */
	data: Array<AffinityLocationInput> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number;
};

/** Filter for number fields */
export type AffinityNumberFilterInput =
	| AffinityNumberFilterOneValueInput
	| AffinityNumberFilterRangeInput
	| AffinityNumberFilterNoValueInput;

/** Filter for number fields based on presence or absence of a value */
export type AffinityNumberFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'number';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

/** Filter for number fields comparing against a single numeric value */
export type AffinityNumberFilterOneValueInput = {
	/** The type of the field value */
	valueType: 'number';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator:
		| 'is-equal-to'
		| 'is-not-equal-to'
		| 'is-greater-than'
		| 'is-greater-than-or-equal-to'
		| 'is-less-than'
		| 'is-less-than-or-equal-to';
	/** The number to compare against */
	value: number;
};

/** Filter for number fields within a numeric range (inclusive) */
export type AffinityNumberFilterRangeInput = {
	/** The type of the field value */
	valueType: 'number';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-between';
	/** Exactly two numbers defining the inclusive range (lower bound first, upper bound second) */
	value: Array<number>;
};

export type AffinityOpportunityReferenceInput = {
	/** The opportunity's unique identifier */
	id: number;
};

/** Filter for single-person fields */
export type AffinityPersonFilterInput =
	| AffinityPersonFilterMultiValuesInput
	| AffinityPersonFilterNoValueInput;

/** Filter for single-person fields matching against one or more persons */
export type AffinityPersonFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'person';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-any-of' | 'is-none-of';
	/** One or more persons to match against */
	value: Array<AffinityPersonReferenceInput>;
};

/** Filter for single-person fields based on presence or absence of a value */
export type AffinityPersonFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'person';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityPersonReferenceInput = {
	/** The persons's unique identifier */
	id: number;
};

export type AffinityPersonValueUpdateInput = {
	/** The type of value */
	type: 'person';
	data: AffinityPersonReferenceInput | null;
};

/** Filter for multi-person fields */
export type AffinityPersonsFilterInput =
	| AffinityPersonsFilterMultiValuesInput
	| AffinityPersonsFilterNoValueInput;

/** Filter for multi-person fields matching against one or more persons */
export type AffinityPersonsFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'person-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'has-any-of' | 'has-none-of' | 'has-all-of';
	/** One or more persons to match against */
	value: Array<AffinityPersonReferenceInput>;
};

/** Filter for multi-person fields based on presence or absence of a value */
export type AffinityPersonsFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'person-multi';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityPersonsValueUpdateInput = {
	/** The type of value */
	type: 'person-multi';
	/** The values for many persons */
	data: Array<AffinityPersonReferenceInput> | null;
};

/** Filter for ranked-dropdown fields */
export type AffinityRankedDropdownFilterInput =
	| AffinityRankedDropdownFilterMultiValuesInput
	| AffinityRankedDropdownFilterNoValueInput;

/** Filter for ranked-dropdown fields matching against one or more ranked dropdown options */
export type AffinityRankedDropdownFilterMultiValuesInput = {
	/** The type of the field value */
	valueType: 'ranked-dropdown';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-any-of' | 'is-none-of';
	/** One or more ranked dropdown options to match against */
	value: Array<AffinityRankedDropdownReferenceInput>;
};

/** Filter for ranked-dropdown fields based on presence or absence of a value */
export type AffinityRankedDropdownFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'ranked-dropdown';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

export type AffinityRankedDropdownReferenceInput = {
	/** Ranked Dropdown item's unique identifier */
	dropdownOptionId: number;
};

export type AffinityRankedDropdownValueUpdateInput = {
	/** The type of value */
	type: 'ranked-dropdown';
	data: AffinityRankedDropdownReferenceInput | null;
};

/** A single relative duration, specifying an amount and unit */
export type AffinityRelativeDateInput = {
	/** The number of units */
	amount: number;
	/** The time unit for the duration */
	unit: 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year';
};

export type AffinityRelativeDateRangeInput = {
	/** The start and end of the range in units, in that order (e.g. `[7, 30]` with unit `day` means between 7 and 30 days). */
	amount: Array<number>;
	/** The unit for the relative date filter */
	unit: 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year';
};

export type AffinityRelativeDatesInput = {
	/** The number of units for the relative date window. Provide one value (e.g. `[30]` means 30 days). For a range, provide two values where the first is the start offset and the second is the end offset from today (e.g. `[7, 30]` means between 7 and 30 days ago). */
	amount: Array<number>;
	/** The unit for the relative date filter */
	unit: 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year';
};

/** A single sort criterion. Up to 5 sorts may be specified and are applied in order. Use the relevant fields endpoint for your resource type to discover sortable fields and valid `attributeId` values. */
export type AffinitySearchSortInput = {
	/** The ID of the field to sort on */
	fieldId: string;
	/** The ID of the attribute to sort on. Required for some fields such as relationship intelligence fields. Use the relevant fields endpoint for your resource type to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The sort direction */
	direction: 'asc' | 'desc';
};

/** A single keyword or phrase to match against field values. Multiple terms or comma-separated values are not supported; use a single search string. */
export type AffinitySearchTermInput = {
	/** The text to search for. Minimum 3 characters. */
	term: string;
	/** The IDs of additional fields to match the term against, extending the default identity search. Use the relevant fields endpoint for your resource type to discover available field IDs. Supports up to 100 field IDs. Fields with a `valueType` of `datetime` are not searchable and are silently… */
	fieldIds?: Array<string>;
};

/** The record the suggestions are generated from */
export type AffinitySuggestedFieldUpdateSubjectInput = {
	/** The subject type. - `note`: a note, whose content the suggestions are generated from. - `meeting`: a meeting, whose notes and details the suggestions are generated from. */
	type: 'note' | 'meeting';
	/** The unique identifier of the note or meeting, selected by `type` */
	id: number;
};

export type AffinityTeamReferenceInput = {
	/** The team's unique identifier */
	id: number;
};

/** Filter for free-text fields */
export type AffinityTextFilterInput =
	| AffinityTextFilterOneValueInput
	| AffinityTextFilterNoValueInput;

/** Filter for free-text fields based on presence or absence of a value */
export type AffinityTextFilterNoValueInput = {
	/** The type of the field value */
	valueType: 'text';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'is-empty' | 'is-not-empty';
};

/** Filter for free-text fields using a string match against a single value */
export type AffinityTextFilterOneValueInput = {
	/** The type of the field value */
	valueType: 'text';
	/** The ID of the field to filter on */
	fieldId: string;
	/** The ID of the attribute to filter on. Required for some fields such as relationship intelligence fields. Use `GET /v2/lists/{listId}/fields?includes=filterability` to discover which fields require an `attributeId` and what values are valid. */
	attributeId?: string;
	/** The filter operator */
	operator: 'contains' | 'does-not-contain' | 'starts-with' | 'ends-with';
	/** The text string to match against */
	value: string;
};

export type AffinityTextValueInput = {
	/** The type of value */
	type: 'filterable-text' | 'text';
	/** The value for a string */
	data: string | null;
};

export type AffinityTextsValueInput = {
	/** The type of value */
	type: 'filterable-text-multi';
	/** The value for many strings */
	data: Array<string> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number;
};

/** A filter applied to a single field value. The `valueType` determines which filter variant applies and what operators and `value` shapes are valid. Each filter requires `fieldId`, `valueType`, and `operator`. The `value` field is required for most operators and absent for `is-empty` and… */
export type AffinityValueFilterInput =
	| AffinityCompanyFilterInput
	| AffinityCompaniesFilterInput
	| AffinityPersonFilterInput
	| AffinityPersonsFilterInput
	| AffinityDropdownFilterInput
	| AffinityDropdownsFilterInput
	| AffinityRankedDropdownFilterInput
	| AffinityDateFilterInput
	| AffinityNumberFilterInput
	| AffinityFilterableTextFilterInput
	| AffinityFilterableTextsFilterInput
	| AffinityTextFilterInput
	| AffinityLocationFilterInput
	| AffinityLocationsFilterInput
	| AffinityListsFilterInput;

export type AffinityFieldsFieldUpdateInput = {
	/** The field's unique identifier. */
	id: string;
	value: AffinityFieldValueUpdateInput;
};

/** A reference to an existing Call that the note will be attached to. This schema describes the request-body shape for attaching a note to a Call. It does not create or modify the Call itself. The id of the call. This is the same identifier returned as `interaction.id` on the read response and by… */
export type AffinityNotesCallReferenceInput = {
	/** The id of the Call to attach the note to */
	id: number;
	/** The interaction type. Must be `call` to reference a Call. */
	type: 'call';
};

/** A reference to an existing Chat Message (e.g. a message from a connected chat integration such as Slack) that the note will be attached to. This schema describes the request-body shape for attaching a note to a Chat Message. It does not create or modify the Chat Message itself. The id of the… */
export type AffinityNotesChatMessageReferenceInput = {
	/** The id of the Chat Message to attach the note to */
	id: number;
	/** The interaction type. Must be `chat-message` to reference a Chat Message. */
	type: 'chat-message';
};

/** The note's body content. Only `html` is supported on write; supply rendered HTML limited to the allowed tags listed below. */
export type AffinityNotesContentToBeSavedInput = {
	/** The HTML content of the note. **Allowed tags (with no attributes other than those explicitly noted):** `<p>`, `<br>`, `<strong>`, `<em>`, `<u>`, `<ol>`, `<ul>`, `<li>`, `<span>` (no attributes), `<a>` (only `href` with `http`, `https`, or `mailto` URL schemes). **Restricted (any of these will… */
	html: string;
};

/** A reference to the existing interaction that an interaction note will be attached to. Notes can be attached to a meeting, call, or chat message. */
export type AffinityNotesInteractionReferenceInput =
	| AffinityNotesMeetingReferenceInput
	| AffinityNotesCallReferenceInput
	| AffinityNotesChatMessageReferenceInput;

/** A reference to an existing Meeting (calendar event) that the note will be attached to. This schema describes the request-body shape for attaching a note to a Meeting. It does not create or modify the Meeting itself. The id of the meeting. This is the same identifier returned as `interaction.id`… */
export type AffinityNotesMeetingReferenceInput = {
	/** The id of the Meeting to attach the note to */
	id: number;
	/** The interaction type. Must be `meeting` to reference a Meeting. */
	type: 'meeting';
};

/** A reference to an existing note by its id. */
export type AffinityNotesNoteReferenceInput = {
	/** The id of the referenced note */
	id: number;
};

/** How the note is shared within your organization. Your organization's sharing settings decide which sharing types a note can use. The settings for meeting notes can be different from the settings for other notes. A sharing type that your organization restricts returns `400 Bad Request`. In an… */
export type AffinityNotesPermissionsToBeSavedInput = {
	/** How the note is shared: - `public`: everyone in your organization can read the note. - `private`: only the creator of the note can read it. On a meeting note, the internal attendees of the meeting can always read it too. `sharingType` does not change this. - `shared`: only the creator of the… */
	sharingType: 'public' | 'private' | 'shared';
};

/** A person to share the note with. */
export type AffinityNotesPersonShareToBeSavedInput = {
	/** The type of the share. Must be `person` to share the note with a person. */
	type: 'person';
	/** The person to share the note with, referenced by id. */
	person: AffinityPersonReferenceInput;
};

/** A person or team to share the note with. Each person must be an active internal person in your organization. The sharing user can always read the note, so `shares` cannot include the sharing user. On a create, the sharing user is the creator of the note. On an update, the sharing user is the… */
export type AffinityNotesShareToBeSavedInput =
	| AffinityNotesPersonShareToBeSavedInput
	| AffinityNotesTeamShareToBeSavedInput;

/** A team to share the note with. */
export type AffinityNotesTeamShareToBeSavedInput = {
	/** The type of the share. Must be `team` to share the note with a team. */
	type: 'team';
	/** The team to share the note with, referenced by id. */
	team: AffinityTeamReferenceInput;
};

/** Reference to a Company tagged on a reminder being created. */
export type AffinityRemindersTaggedCompanyInput = {
	/** Discriminator. Always `company` for this variant. */
	type: 'company';
	/** The company's unique identifier. */
	id: number;
};

/** Reference to an Opportunity tagged on a reminder being created. */
export type AffinityRemindersTaggedOpportunityInput = {
	/** Discriminator. Always `opportunity` for this variant. */
	type: 'opportunity';
	/** The opportunity's unique identifier. */
	id: number;
};

/** Reference to a Person tagged on a reminder being created. Must reference an external person or collaborator. */
export type AffinityRemindersTaggedPersonInput = {
	/** Discriminator. Always `person` for this variant. */
	type: 'person';
	/** The person's unique identifier. */
	id: number;
};

/** An event type a webhook can subscribe to. Values match the `type` field of delivered webhook payloads and are shared with the v1 webhook API. */
export type AffinityWebhooksSubscriptionTypeInput =
	| 'list.created'
	| 'list.updated'
	| 'list.deleted'
	| 'list_entry.created'
	| 'list_entry.deleted'
	| 'note.created'
	| 'note.updated'
	| 'note.deleted'
	| 'field.created'
	| 'field.updated'
	| 'field.deleted'
	| 'field_value.created'
	| 'field_value.updated'
	| 'field_value.deleted'
	| 'person.created'
	| 'person.updated'
	| 'person.deleted'
	| 'organization.created'
	| 'organization.updated'
	| 'organization.deleted'
	| 'organization.merged'
	| 'opportunity.created'
	| 'opportunity.updated'
	| 'opportunity.deleted'
	| 'file.created'
	| 'file.deleted'
	| 'smart_interaction_value.updated'
	| 'reminder.created'
	| 'reminder.updated'
	| 'reminder.deleted';

export type AffinityAttendee = {
	/** The email addresses of the attendee */
	emailAddress?: string | null;
	person?: AffinityPersonData | null;
};

export type AffinityAttendeesPreview = {
	/** A preview of Attendees */
	data?: Array<AffinityAttendee> | null;
	/** The total count of Attendees */
	totalCount?: number | null;
};

export type AffinityChatMessage = {
	/** The type of interaction */
	type?: string | null;
	/** The chat message's unique identifier */
	id?: number | null;
	/** The direction of the chat message */
	direction?: string | null;
	/** The time the chat message was sent */
	sentAt?: string | null;
	manualCreator?: AffinityPersonData | null;
	/** The participants of the chat */
	participants?: Array<AffinityPersonData> | null;
};

export type AffinityCompaniesValue = {
	/** The type of value */
	type?: string | null;
	/** The values for many companies */
	data?: Array<AffinityCompanyData> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityCompaniesValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<AffinityCompanyData> | null;
	pagination?: AffinityPagination | null;
};

/** Company model */
export type AffinityCompany = {
	/** The company's unique identifier */
	id?: number | null;
	/** The company's name */
	name?: string | null;
	/** The company's primary domain */
	domain?: string | null;
	/** All of the company's domains */
	domains?: Array<string> | null;
	/** Whether or not the company is tenant specific */
	isGlobal?: boolean | null;
	/** The fields associated with the company */
	fields?: Array<AffinityField> | null;
};

/** The response body for a single operation within a company batch request. */
export type AffinityCompanyBatchOperationResponse = {
	/** The type of batch operation that was performed on the company. */
	operation?: AffinityCompanyBatchOperations | null;
};

/** The set of supported batch operation types for companies. */
export type AffinityCompanyBatchOperations = string;

export type AffinityCompanyData = {
	/** The company's unique identifier */
	id?: number | null;
	/** The company's name */
	name?: string | null;
	/** The company's primary domain */
	domain?: string | null;
};

/** CompanyDataPaged model */
export type AffinityCompanyDataPaged = {
	/** A page of Company results */
	data?: Array<AffinityCompanyData> | null;
	pagination?: AffinityPagination | null;
};

/** A suggestion that a company profile is a duplicate of a primary company profile. Use the `id` of `primaryProfile` and the `id` of the single entry in `duplicateProfiles` with `POST /v2/company-merges` to execute a merge. */
export type AffinityCompanyDuplicateSuggestion = {
	/** A unique identifier for the duplicate company suggestion */
	id?: string | null;
	/** The recommended primary company profile that duplicates should be merged into */
	primaryProfile?: AffinityCompanyDuplicateSuggestionProfile | null;
	/** The suggested duplicate company profile that should be merged into the primary profile. Always contains exactly one entry today; modeled as an array so that the shape stays compatible if multi-way suggestions are introduced in the future. */
	duplicateProfiles?: Array<AffinityCompanyDuplicateSuggestionProfile> | null;
	/** The matching signal that produced this duplicate suggestion. - `name`: the two companies have very similar names (Low confidence) - `domain-match`: the two companies have identical domains (High confidence) - `domain-redirect`: domain associated with the two companies redirect to the same… */
	matchCriteria?: string | null;
};

/** Paginated list of company duplicate suggestions */
export type AffinityCompanyDuplicateSuggestionPaged = {
	/** Array of company duplicate suggestions */
	data?: Array<AffinityCompanyDuplicateSuggestion> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** A company profile returned as part of a company duplicate suggestion */
export type AffinityCompanyDuplicateSuggestionProfile = {
	/** The company's unique identifier */
	id?: number | null;
	/** The company's name */
	name?: string | null;
	/** The company's primary domain */
	domain?: string | null;
	/** All of the company's domains */
	domains?: Array<string> | null;
	/** Whether or not the company is a global profile shared across all organizations, as opposed to being specific to a single organization. */
	isGlobal?: boolean | null;
	/** Whether the company is enriched with data from our data providers. */
	isEnriched?: boolean | null;
};

export type AffinityCompanyListEntry = {
	/** The list entry's unique identifier */
	id?: number | null;
	/** The entity type for this list entry */
	type?: string | null;
	/** The ID of the list that this list entry belongs to */
	listId?: number | null;
	/** The date that the list entry was created */
	createdAt?: string | null;
	/** The ID of the user that created this list entry */
	creatorId?: number | null;
	entity?: AffinityCompany | null;
};

/** Response body for initiating a company merge */
export type AffinityCompanyMergeResponse = {
	/** URL to check the status of the merge task */
	taskUrl?: string | null;
};

/** Entity representing the state of an individual company merge */
export type AffinityCompanyMergeState = {
	/** The unique identifier for the merge */
	id?: number | null;
	/** Current status of the merge */
	status?: string | null;
	/** Identifier for the task this merge belongs to */
	taskId?: string | null;
	/** Timestamp when the merge started */
	startedAt?: string | null;
	/** ID of the primary company that other profiles were merged into */
	primaryCompanyId?: number | null;
	/** ID of the duplicate company that was merged into the primary company */
	duplicateCompanyId?: number | null;
	/** Timestamp when the merge completed (success or failure) */
	completedAt?: string | null;
	/** Error message if the merge failed */
	errorMessage?: string | null;
};

/** Paginated list of company merge states */
export type AffinityCompanyMergeStatePaged = {
	/** Array of company merge states */
	data?: Array<AffinityCompanyMergeState> | null;
	pagination?: AffinityPagination | null;
};

/** Company merge task details and status for batch operations */
export type AffinityCompanyMergeTask = {
	/** The unique identifier for this merge task */
	id?: string | null;
	/** The current status of the batch operation */
	status?: string | null;
	/** Summary of merges in this batch task */
	resultsSummary?: {
		/** Total number of merges in the batch */
		total?: number | null;
		/** Number of merges currently in progress */
		inProgress?: number | null;
		/** Number of successfully completed merges */
		success?: number | null;
		/** Number of failed merges */
		failed?: number | null;
	} | null;
};

/** Paginated list of company merge tasks */
export type AffinityCompanyMergeTaskPaged = {
	/** Array of company merge tasks */
	data?: Array<AffinityCompanyMergeTask> | null;
	pagination?: AffinityPagination | null;
};

/** CompanyPaged model */
export type AffinityCompanyPaged = {
	/** A page of Company results */
	data?: Array<AffinityCompany> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityCompanyReference = {
	/** The company's unique identifier */
	id?: number | null;
};

export type AffinityCompanyValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityCompanyData | null;
};

/** A single inferred connection to a target, based on shared work history. The `source` is the person in your Affinity data who might know the target; `inference` describes the shared employment behind it. */
export type AffinityCoworkerConnection = {
	/** The person in your Affinity data, whom you know. */
	source?: AffinityRelationshipPerson | null;
	/** The shared work history behind the connection. */
	inference?: AffinityCoworkerInference | null;
};

/** A target person together with every shared-work-history connection inferred to them. The same target can be reachable through several people you know, so the connections to one target are grouped here under that target. */
export type AffinityCoworkerConnectionGroup = {
	/** The person not in your Affinity data, whom you want to know. */
	target?: AffinityInferredConnectionTarget | null;
	/** The shared-work-history connections to this target, ordered strongest first. */
	connections?: Array<AffinityCoworkerConnection> | null;
};

/** A paginated list of shared-work-history connections grouped by target person. Each item is one target and the connections inferred to them. */
export type AffinityCoworkerConnectionGroupsPaged = {
	/** A page of targets, each with the shared-work-history connections to them, ordered by each target's strongest connection (strongest first). */
	data?: Array<AffinityCoworkerConnectionGroup> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** The belief that the source and target worked together: they were employed at the same company at the same time. The `sharedEmployer` is that company; `overlapStartDate` and `overlapEndDate` bound the period their employment overlapped. */
export type AffinityCoworkerInference = {
	/** The company at which the source and target were employed at the same time. */
	sharedEmployer?: AffinityInferredConnectionCompanyRef | null;
	/** The first date on which the source and target were both employed at the `sharedEmployer`. */
	overlapStartDate?: string | null;
	/** The last date on which the source and target were both employed at the `sharedEmployer`. */
	overlapEndDate?: string | null;
};

export type AffinityDateValue = {
	/** The type of value */
	type?: string | null;
	/** The value for a date */
	data?: string | null;
};

/** The deal that ties the source and target together: the funding round, the source's role as the investor, and the target's role as the executive at the company that was funded. */
export type AffinityDealContext = {
	/** The funding round behind the connection. */
	fundingEvent?: AffinityDealFundingEvent | null;
	/** The source's role as the investor, at the investing firm. */
	investor?: AffinityDealMemberRole | null;
	/** The target's role as the executive, at the company that was funded. */
	executive?: AffinityDealMemberRole | null;
};

/** The funding round behind the connection: when it happened and its size. */
export type AffinityDealFundingEvent = {
	/** The date the funding round took place. */
	date?: string | null;
	/** The funding round's series, or `null` when not known. */
	series?: string | null;
	/** The amount raised in the round, in `currencyCode`, or `null` when not known. */
	amount?: number | null;
	/** The ISO 4217 currency code for `amount`, or `null` when not known. */
	currencyCode?: string | null;
};

/** A party's role in the deal: their title and tenure at the `company` involved. For the investor this is the investing firm; for the executive it is the company they led. */
export type AffinityDealMemberRole = {
	/** The person's title in the role, or `null` when not known. */
	title?: string | null;
	/** The date the person started the role. */
	startDate?: string | null;
	/** The date the person left the role, or `null` when they are still in it. */
	endDate?: string | null;
	/** The company the person held the role at. */
	company?: AffinityInferredConnectionCompanyRef | null;
};

export type AffinityDropdown = {
	/** Dropdown item's unique identifier */
	dropdownOptionId?: number | null;
	/** Dropdown item text */
	text?: string | null;
};

export type AffinityDropdownOption =
	| AffinityDropdownOptionsDropdownOption
	| AffinityDropdownOptionsRankedDropdownOption
	| AffinityDropdownOptionsStatusDropdownOption;

export type AffinityDropdownOptionBase = {
	/** Dropdown option's unique identifier */
	id?: number | null;
	/** Dropdown option text */
	text?: string | null;
};

/** DropdownOptionPaged model */
export type AffinityDropdownOptionPaged = {
	/** A page of DropdownOption results */
	data?: Array<AffinityDropdownOption> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityDropdownValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityDropdown | null;
};

export type AffinityDropdownsValue = {
	/** The type of value */
	type?: string | null;
	/** The value for many dropdown items */
	data?: Array<AffinityDropdown> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityDropdownsValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<AffinityDropdown> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityEmail = {
	/** The type of interaction */
	type?: string | null;
	/** The email's unique identifier */
	id?: number | null;
	/** The subject of the email */
	subject?: string | null;
	/** The time the email was sent */
	sentAt?: string | null;
	from?: AffinityAttendee | null;
	/** The recipients of the email */
	to?: Array<AffinityAttendee> | null;
	/** The cc recipients of the email */
	cc?: Array<AffinityAttendee> | null;
};

export type AffinityField = {
	/** The field's unique identifier */
	id?: string | null;
	/** The field's name */
	name?: string | null;
	/** The field's category. `hidden` is a redaction state rather than a category: it signals a field on a restricted opportunity the caller cannot manage, whose value is masked. */
	type?: string | null;
	/** The source of the data in this Field (if it is enriched) */
	enrichmentSource?: string | null;
	value?: AffinityFieldValue | null;
};

/** Describes how a field can be used in filter expressions. */
export type AffinityFieldFilterability =
	| AffinityFieldFilterabilityFieldOnly
	| AffinityFieldFilterabilityAttributeOnField;

/** A field with sub-attributes that are each filtered independently using the field `id`, an attribute `id`, and an operator from that attribute's `operators` list. */
export type AffinityFieldFilterabilityAttributeOnField = {
	filterableFieldType?: string | null;
	/** The sub-attributes of this field, each with their own supported operators */
	attributes?: Array<AffinityFilterableFieldAttribute> | null;
};

/** A field that is filtered directly using the field `id` and one of the listed `operators`. */
export type AffinityFieldFilterabilityFieldOnly = {
	filterableFieldType?: string | null;
	/** The operators supported for filtering on this field */
	operators?: Array<AffinityFilterableFieldOperator> | null;
};

export type AffinityFieldMetadata = {
	/** The field's unique identifier */
	id?: string | null;
	/** The field's name */
	name?: string | null;
	/** A description of the field's purpose. `null` if no description was provided. */
	description?: string | null;
	/** The field's type */
	type?: string | null;
	/** The source of the data in this Field (if it is enriched) */
	enrichmentSource?: string | null;
	/** The type of the data in this Field */
	valueType?: string | null;
	/** Whether a value for this field is required when creating an entity or List Entry. */
	isRequired?: boolean | null;
	/** The date and time this field was created, or `null` for built-in fields that Affinity provides automatically and that therefore have no creation time (for example identity, association, interaction, and some enriched fields). */
	createdAt?: string | null;
	/** How this field can be used in filter expressions. Only present on endpoints that support the `includes` query parameter when `filterability` is requested. `null` if the field is not filterable. */
	filterability?: AffinityFieldFilterability | null;
	/** How this field can be used in sort expressions. Only present on endpoints that support the `includes` query parameter when `sortability` is requested. `null` if the field is not sortable. */
	sortability?: AffinityFieldSortability | null;
};

/** FieldMetadataPaged model */
export type AffinityFieldMetadataPaged = {
	/** A page of FieldMetadata results */
	data?: Array<AffinityFieldMetadata> | null;
	pagination?: AffinityPagination | null;
};

/** FieldPaged model */
export type AffinityFieldPaged = {
	/** A page of Field results */
	data?: Array<AffinityField> | null;
	pagination?: AffinityPagination | null;
};

/** Describes how a field can be used in sort expressions. */
export type AffinityFieldSortability =
	| AffinityFieldSortabilityFieldOnly
	| AffinityFieldSortabilityAttributeOnField;

/** A sub-attribute of a sortable field. */
export type AffinityFieldSortabilityAttribute = {
	/** The attribute identifier */
	id?: string | null;
	/** Human-readable name for the attribute */
	name?: string | null;
	/** The value type of this attribute */
	valueType?: string | null;
};

/** A field with sub-attributes that can each be sorted on independently using the field `id` and an attribute `id`. */
export type AffinityFieldSortabilityAttributeOnField = {
	sortableFieldType?: string | null;
	/** The sub-attributes that can be sorted on */
	attributes?: Array<AffinityFieldSortabilityAttribute> | null;
};

/** A field that is sorted directly by its value. Use the field `id` as `fieldId` in sort expressions. */
export type AffinityFieldSortabilityFieldOnly = {
	sortableFieldType?: string | null;
};

export type AffinityFieldValue =
	| AffinityCompaniesValue
	| AffinityCompanyValue
	| AffinityDateValue
	| AffinityDropdownsValue
	| AffinityDropdownValue
	| AffinityFloatsValue
	| AffinityFloatValue
	| AffinityFormulaValue
	| AffinityInteractionValue
	| AffinityListsValue
	| AffinityLocationsValue
	| AffinityLocationValue
	| AffinityNoteValue
	| AffinityPersonsValue
	| AffinityPersonValue
	| AffinityRankedDropdownValue
	| AffinityReminderValue
	| AffinityTextsValue
	| AffinityTextValue;

export type AffinityFieldValuesPaged =
	| AffinityCompaniesValuePaged
	| AffinityDropdownsValuePaged
	| AffinityListsValuePaged
	| AffinityLocationsValuePaged
	| AffinityPersonsValuePaged
	| AffinityRankedDropdownValuePaged
	| AffinityTextsValuePaged;

/** A sub-attribute of a filterable field, used when a field has multiple independent filterable dimensions (e.g. an interaction field with a `date-of-activity` attribute). */
export type AffinityFilterableFieldAttribute = {
	/** The attribute identifier */
	id?: string | null;
	/** Human-readable name for the attribute */
	name?: string | null;
	/** The value type of this attribute */
	valueType?: string | null;
	/** The operators supported for this attribute */
	operators?: Array<AffinityFilterableFieldOperator> | null;
};

/** An operator that can be applied to a filterable field or attribute. Use the `id` as the `operator` value in filter requests. */
export type AffinityFilterableFieldOperator = {
	/** The operator identifier */
	id?: string | null;
	/** Human-readable name for the operator */
	name?: string | null;
	/** The number of values required for this operator. `none` means no value is needed (e.g. `is-empty`). `one` means a single value. `two` means a range (e.g. `is-between`). `multi` means one or more values (e.g. `has-any-of`). */
	numberOfValuesRequired?: string | null;
	/** For relative date operators, the list of time units that can be used as the value (e.g. `days`, `weeks`, `months`). Only present on relative date operators. */
	relativeDateUnits?: Array<string> | null;
};

export type AffinityFloatValue = {
	/** The type of value */
	type?: string | null;
	/** The value for a number */
	data?: number | null;
};

export type AffinityFloatsValue = {
	/** The type of value */
	type?: string | null;
	/** The value for many numbers */
	data?: Array<number> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityFormulaNumber = {
	/** Calculated value */
	calculatedValue?: number | null;
};

export type AffinityFormulaValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityFormulaNumber | null;
};

export type AffinityGrant = {
	/** The type of grant used to authenticate */
	type?: string | null;
	/** The scopes available to the current grant */
	scopes?: Array<string> | null;
	/** When the grant was created */
	createdAt?: string | null;
};

/** A reference to a company that appears in an inferred connection. */
export type AffinityInferredConnectionCompanyRef = {
	/** The company's unique identifier. */
	id?: number | null;
	/** The company's name. */
	name?: string | null;
	/** The company's primary domain, or `null` when not known. */
	domain?: string | null;
};

/** The `target` of an inferred connection: the person who is not in your Affinity data, described only (no `id`). Includes the company they currently work at, where they are a potential contact now. */
export type AffinityInferredConnectionTarget = {
	/** The person's full name, or `null` when not known. */
	fullName?: string | null;
	/** The person's current job title, or `null` when not known. */
	title?: string | null;
	/** A link to the person's LinkedIn profile, or `null` when not known. */
	linkedinUrl?: string | null;
	/** The company the person works at today, at which they are a potential contact now. Filterable by `target.currentCompany.id`. */
	currentCompany?: AffinityInferredConnectionCompanyRef | null;
};

export type AffinityInteraction =
	| AffinityChatMessage
	| AffinityEmail
	| AffinityMeeting
	| AffinityPhoneCall;

export type AffinityInteractionValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityInteraction | null;
	/** The team member Affinity attributes the interaction to, matching the person shown for it in the CRM. `null` when no team member can be attributed. */
	internalPerson?: AffinityPersonData | null;
};

/** A ranked introduction path from an internal person to a target person. */
export type AffinityIntroPath = {
	/** The path's position among all recommended paths to this target, where `1` is the strongest. Consistent across pagination and filtering: gaps may appear when a filter excludes higher-ranked paths, but a path's rank does not change based on which page or filter is applied. */
	rank?: number | null;
	/** A qualitative strength for the path as a whole, derived from the interaction score and inferred connection confidence of its edges without exposing either value. */
	tier?: string | null;
	/** The person this path leads to, equivalent to the last edge's `to`. Filterable by `target.id` and `target.currentCompany.id`. */
	target?: AffinityIntroPathTarget | null;
	/** The one or two edges that make up this path, in order from the internal person to the target. `edges[0].from` is the internal person and the last edge's `to` is the target person. A single edge is a direct path. Two edges represent an internal person reaching the target through a bridge person,… */
	edges?: Array<AffinityIntroPathEdge> | null;
};

/** The signals connecting `from` and `to`. Any subset of properties may be present, since two people can be connected by more than one signal at once, such as an interaction history and a LinkedIn connection. */
export type AffinityIntroPathConnectionInfo = {
	/** The relationship strength between the two people from interaction history, between `0.0` and `1.0`, or `null` when there is no interaction history between them. */
	interactionScore?: number | null;
	/** The most recent interaction between the two people, or `null` when they have none. */
	lastInteraction?: AffinityIntroPathConnectionInfoLastInteraction | null;
	/** The LinkedIn connection signal between the two people, or `null` when absent. */
	linkedIn?: AffinityIntroPathConnectionInfoLinkedIn | null;
	/** Every coworker-overlap signal between the two people, from shared past employment. Empty when there is no such signal. */
	sharedWorkHistory?: Array<AffinityCoworkerInference> | null;
	/** Every investor-portfolio signal between the two people. Empty when there is no such signal. */
	investmentHistory?: Array<AffinityIntroPathConnectionInfoInvestorPortfolio> | null;
};

/** An investor and portfolio-company relationship behind an investor-portfolio signal, and the deal that ties the two people together. */
export type AffinityIntroPathConnectionInfoInvestorPortfolio = {
	/** The investor and portfolio-company relationship behind this signal. */
	inference?: AffinityInvestorExecutiveInference | null;
	/** The funding round behind this signal and each person's role in it. */
	dealContext?: AffinityDealContext | null;
};

/** The most recent interaction between an edge's two people, as evidence of how current their relationship is. `type` says which kind it was, and the properties carrying its timing follow from that: an `email` or `chat-message` has `sentAt`, a `meeting` or `call` has `startTime` and `endTime`. */
export type AffinityIntroPathConnectionInfoLastInteraction =
	| AffinityIntroPathConnectionInfoLastInteractionEmail
	| AffinityIntroPathConnectionInfoLastInteractionChatMessage
	| AffinityIntroPathConnectionInfoLastInteractionMeeting
	| AffinityIntroPathConnectionInfoLastInteractionCall;

/** The most recent interaction between an edge's two people, when it was a call. */
export type AffinityIntroPathConnectionInfoLastInteractionCall = {
	/** The kind of interaction. */
	type?: string | null;
	/** The timestamp of when the call starts. */
	startTime?: string | null;
	/** The timestamp of when the call ends, or `null` when it is not known. */
	endTime?: string | null;
};

/** The most recent interaction between an edge's two people, when it was a chat message. */
export type AffinityIntroPathConnectionInfoLastInteractionChatMessage = {
	/** The kind of interaction. */
	type?: string | null;
	/** The timestamp of when the chat message was sent. */
	sentAt?: string | null;
};

/** The most recent interaction between an edge's two people, when it was an email. */
export type AffinityIntroPathConnectionInfoLastInteractionEmail = {
	/** The kind of interaction. */
	type?: string | null;
	/** The timestamp of when the email was sent. */
	sentAt?: string | null;
};

/** The most recent interaction between an edge's two people, when it was a meeting. */
export type AffinityIntroPathConnectionInfoLastInteractionMeeting = {
	/** The kind of interaction. */
	type?: string | null;
	/** The timestamp of when the meeting starts. */
	startTime?: string | null;
	/** The timestamp of when the meeting ends, or `null` when it is not known. */
	endTime?: string | null;
};

/** A LinkedIn connection signal between two people. */
export type AffinityIntroPathConnectionInfoLinkedIn = {
	/** The date the LinkedIn connection was established. */
	connectedOn?: string | null;
};

/** One hop in an introduction path, from one person to another. */
export type AffinityIntroPathEdge = {
	/** The person at the start of this edge. */
	from?: AffinityIntroPathPerson | null;
	/** The person at the end of this edge. */
	to?: AffinityIntroPathPerson | null;
	/** A summary of how `from` and `to` are connected. */
	connectionInfo?: AffinityIntroPathConnectionInfo | null;
	/** A qualitative strength for this edge alone, derived from its own interaction score or inferred connection confidence without exposing either value. Not necessarily the same as the `tier` of the path this edge belongs to. */
	tier?: string | null;
};

/** A person on an introduction path: the internal person making the introduction, the bridge person in a two-edge path, or the target. */
export type AffinityIntroPathPerson = {
	/** The person's unique identifier. */
	id?: number | null;
	/** The person's first name, or `null` when not known. */
	firstName?: string | null;
	/** The person's last name, or `null` when not known. */
	lastName?: string | null;
	/** The person's primary email address, or `null` when not known. */
	primaryEmailAddress?: string | null;
	/** A link to the person's LinkedIn profile, or `null` when not known. */
	linkedinUrl?: string | null;
};

/** Identifies the person this path leads to, equivalent to the last edge's `to`. */
export type AffinityIntroPathTarget = {
	/** The target person's unique identifier. Filterable by `target.id`. */
	id?: number | null;
	/** The target person's full name, or `null` when not known. */
	name?: string | null;
	/** The target person's current job title, or `null` when not known. */
	title?: string | null;
	/** A link to the target person's LinkedIn profile, or `null` when not known. */
	linkedinUrl?: string | null;
	/** The company the target person currently works at, or `null` when not known. Filterable by `target.currentCompany.id`. */
	currentCompany?: AffinityInferredConnectionCompanyRef | null;
};

/** A paginated list of introduction paths. */
export type AffinityIntroPathsPaged = {
	/** A page of IntroPath objects, ordered by rank, strongest first. */
	data?: Array<AffinityIntroPath> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** A single inferred connection to a target, where the source invested in a company the target was an executive of. The `source` is the person in your Affinity data who might know the target; `inference` describes the investment behind it. */
export type AffinityInvestorExecutiveConnection = {
	/** The person in your Affinity data, whom you know. The investor in this connection. */
	source?: AffinityRelationshipPerson | null;
	/** Deprecated: use `dealContext`, which carries the investing firm and portfolio company along with the funding round and both parties' roles. This field will be removed while the API is pre-stable; it remains for now to give consumers time to migrate. The investment relationship behind the connection. */
	inference?: AffinityInvestorExecutiveInference | null;
	/** The deal behind the connection: the funding round and both parties' roles. */
	dealContext?: AffinityDealContext | null;
};

/** A target person together with every connection inferred to them where the source invested in a company the target was an executive of. The same target can be reachable through several people you know, so the connections to one target are grouped here under that target. */
export type AffinityInvestorExecutiveConnectionGroup = {
	/** The person not in your Affinity data, whom you want to know. The executive in these connections. */
	target?: AffinityInferredConnectionTarget | null;
	/** The connections to this target, ordered strongest first. */
	connections?: Array<AffinityInvestorExecutiveConnection> | null;
};

/** A paginated list of investor-executive connections grouped by target person. Each item is one target and the connections inferred to them. */
export type AffinityInvestorExecutiveConnectionGroupsPaged = {
	/** A page of targets, each with the connections to them, ordered by each target's strongest connection (strongest first). */
	data?: Array<AffinityInvestorExecutiveConnectionGroup> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** The belief that the source invested in a company where the target was an executive. The `investingFirm` is the firm the source invested through, when known; the `portfolioCompany` is the company the target was an executive at. */
export type AffinityInvestorExecutiveInference = {
	/** The firm the source invested through, or `null` when not known. */
	investingFirm?: AffinityInferredConnectionCompanyRef | null;
	/** The company the target was an executive at. */
	portfolioCompany?: AffinityInferredConnectionCompanyRef | null;
};

export type AffinityList = {
	/** The unique identifier for the list */
	id?: number | null;
	/** The name of the list */
	name?: string | null;
	/** The ID of the user that created this list */
	creatorId?: number | null;
	/** The ID of the user that owns this list */
	ownerId?: number | null;
	/** Whether or not the list is public */
	isPublic?: boolean | null;
	/** The date and time the list was created */
	createdAt?: string | null;
};

export type AffinityListData = {
	/** The list's unique identifier */
	id?: number | null;
	/** The name of the list */
	name?: string | null;
	/** The entity type for the list */
	type?: string | null;
	/** The total number of entities in the list */
	entityCount?: number | null;
};

export type AffinityListEntry = {
	/** The list entry's unique identifier */
	id?: number | null;
	/** The ID of the list that this list entry belongs to */
	listId?: number | null;
	/** The name of the list that this list entry belongs to */
	listName?: string | null;
	/** The date that the list entry was created */
	createdAt?: string | null;
	/** The ID of the user that created this list entry */
	creatorId?: number | null;
	/** The fields associated with the list entry */
	fields?: Array<AffinityField> | null;
};

export type AffinityListEntryBatchOperationResponse = {
	operation?: AffinityListEntryBatchOperations | null;
};

export type AffinityListEntryBatchOperations = string;

/** ListEntryPaged model */
export type AffinityListEntryPaged = {
	/** A page of ListEntry results */
	data?: Array<AffinityListEntry> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityListEntryWithEntity =
	| AffinityCompanyListEntry
	| AffinityOpportunityListEntry
	| AffinityPersonListEntry;

/** ListEntryWithEntityPaged model */
export type AffinityListEntryWithEntityPaged = {
	/** A page of ListEntryWithEntity results */
	data?: Array<AffinityListEntryWithEntity> | null;
	pagination?: AffinityPagination | null;
};

/** ListPaged model */
export type AffinityListPaged = {
	/** A page of List results */
	data?: Array<AffinityList> | null;
	pagination?: AffinityPagination | null;
};

/** ListWithType model */
export type AffinityListWithType = {
	/** The unique identifier for the list */
	id?: number | null;
	/** The name of the list */
	name?: string | null;
	/** The ID of the user that created this list */
	creatorId?: number | null;
	/** The ID of the user that owns this list */
	ownerId?: number | null;
	/** Whether or not the list is public */
	isPublic?: boolean | null;
	/** The entity type for this list */
	type?: string | null;
	/** The date and time the list was created */
	createdAt?: string | null;
};

/** ListWithTypePaged model */
export type AffinityListWithTypePaged = {
	/** A page of ListWithType results */
	data?: Array<AffinityListWithType> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityListsValue = {
	/** The type of value */
	type?: string | null;
	/** The value for many lists */
	data?: Array<AffinityListData> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityListsValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<AffinityListData> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityLocation = {
	/** Street address */
	streetAddress?: string | null;
	/** City */
	city?: string | null;
	/** State */
	state?: string | null;
	/** Country */
	country?: string | null;
	/** Continent */
	continent?: string | null;
};

export type AffinityLocationValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityLocation | null;
};

export type AffinityLocationsValue = {
	/** The type of value */
	type?: string | null;
	/** The values for many locations */
	data?: Array<AffinityLocation> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityLocationsValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<AffinityLocation> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityMeeting = {
	/** The type of interaction */
	type?: string | null;
	/** The meeting's unique identifier */
	id?: number | null;
	/** The meeting's title */
	title?: string | null;
	/** Whether the meeting is an all-day event */
	allDay?: boolean | null;
	/** The meeting start time */
	startTime?: string | null;
	/** The meeting end time */
	endTime?: string | null;
	/** People attending the meeting */
	attendees?: Array<AffinityAttendee> | null;
};

export type AffinityNoteValue = {
	/** The type of value */
	type?: string | null;
	/** The value for the note */
	data?: AffinityNotesBaseNote | null;
};

/** Opportunity model. */
export type AffinityOpportunity = {
	/** The unique identifier for the opportunity */
	id?: number | null;
	/** The name of the opportunity. When `isRedacted` is `true`, the real name is masked and this value is the literal string `[Hidden]`. */
	name?: string | null;
	/** The ID of the list that the opportunity belongs to */
	listId?: number | null;
	/** The name of the list that the opportunity belongs to */
	listName?: string | null;
	/** Whether the opportunity is restricted. `false` for customers without the Restricted Opportunities feature enabled. */
	isRestricted?: boolean | null;
	/** Whether the response is redacted because the requesting user does not have access to this restricted opportunity. The real name is masked as `[Hidden]` when `true`. Always `false` when `isRestricted` is `false`. */
	isRedacted?: boolean | null;
};

export type AffinityOpportunityListEntry = {
	/** The list entry's unique identifier */
	id?: number | null;
	/** The entity type for this list entry */
	type?: string | null;
	/** The ID of the list that this list entry belongs to */
	listId?: number | null;
	/** The date that the list entry was created */
	createdAt?: string | null;
	/** The ID of the user that created this list entry */
	creatorId?: number | null;
	entity?: AffinityOpportunityWithFields | null;
};

/** OpportunityPaged model */
export type AffinityOpportunityPaged = {
	/** A page of Opportunity results */
	data?: Array<AffinityOpportunity> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityOpportunityReference = {
	/** The opportunity's unique identifier */
	id?: number | null;
};

/** Opportunity model including the opportunity's fields. */
export type AffinityOpportunityWithFields = {
	/** The unique identifier for the opportunity */
	id?: number | null;
	/** The name of the opportunity. */
	name?: string | null;
	/** The ID of the list that the opportunity belongs to */
	listId?: number | null;
	/** The fields associated with the opportunity. Empty for a redacted opportunity. */
	fields?: Array<AffinityField> | null;
	/** Whether the opportunity is restricted. `false` for customers without the Restricted Opportunities feature enabled. */
	isRestricted?: boolean | null;
	/** Whether the response is redacted because the requesting user does not have access to sensitive details of this restricted opportunity. When `true`, `fields` is empty. Always `false` when `isRestricted` is `false`. */
	isRedacted?: boolean | null;
};

export type AffinityPagination = {
	/** URL for the previous page */
	prevUrl?: string | null;
	/** URL for the next page */
	nextUrl?: string | null;
};

export type AffinityPaginationWithTotalCount = AffinityPagination & {
	/** The total count of the collection. Only included if requested via the totalCount query string parameter. */
	totalCount?: number | null;
};

/** Person model */
export type AffinityPerson = {
	/** The persons's unique identifier */
	id?: number | null;
	/** The person's first name */
	firstName?: string | null;
	/** The person's last name */
	lastName?: string | null;
	/** The person's primary email address */
	primaryEmailAddress?: string | null;
	/** All of the person's email addresses */
	emailAddresses?: Array<string> | null;
	/** The person's type. `internal` - people who are users within your Affinity instance. `external` - people who are not internal. */
	type?: string | null;
	/** The person's contact status. `confirmed` - people in the CRM. `potential` - people the requesting user's organization has an inferred connection to but has not added to the CRM. Returned only when the request sets `searchPotentialContacts` to `true`. */
	contactStatus?: string | null;
	/** The fields associated with the person */
	fields?: Array<AffinityField> | null;
	/** A summary of the introductions that the person made for your organization. Only present on endpoints that support the `includes` query parameter when `introductionSummary` is requested and introduction data is enabled for your organization. */
	introductionSummary?: AffinityPersonsIntroductionSummary | null;
};

/** The response body for a single operation within a person batch request. */
export type AffinityPersonBatchOperationResponse = {
	/** The type of batch operation that was performed on the person. */
	operation?: AffinityPersonBatchOperations | null;
};

/** The set of supported batch operation types for persons. */
export type AffinityPersonBatchOperations = string;

export type AffinityPersonData = {
	/** The persons's unique identifier */
	id?: number | null;
	/** The person's first name */
	firstName?: string | null;
	/** The person's last name */
	lastName?: string | null;
	/** The person's primary email address */
	primaryEmailAddress?: string | null;
	/** The person's type. `internal` - people who are users within your Affinity instance. `collaborator` - individuals outside of your company who have read-only access to specified Affinity list views and stay updated on your firm's activities. `external` - people who are not internal nor collaborators. */
	type?: string | null;
};

/** PersonDataPaged model */
export type AffinityPersonDataPaged = {
	/** A page of Person results */
	data?: Array<AffinityPersonData> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityPersonDataPreview = {
	/** A preview of persons */
	data?: Array<AffinityPersonData> | null;
	/** The total count of persons */
	totalCount?: number | null;
};

/** A suggestion that a person profile is a duplicate of a primary person profile. Use the `id` of `primaryProfile` and the `id` of the single entry in `duplicateProfiles` with `POST /v2/person-merges` to execute a merge. */
export type AffinityPersonDuplicateSuggestion = {
	/** A unique identifier for the duplicate person suggestion */
	id?: string | null;
	/** The recommended primary person profile that duplicates should be merged into */
	primaryProfile?: AffinityPerson | null;
	/** The suggested duplicate person profile that should be merged into the primary profile. Always contains exactly one entry today; modeled as an array so that the shape stays compatible if multi-way suggestions are introduced in the future. */
	duplicateProfiles?: Array<AffinityPerson> | null;
	/** The matching signal that produced this duplicate suggestion. - `name`: the two persons have very similar names (Low confidence) - `intelligent`: the two persons were identified as duplicates across 40+ sources through email matching (Medium confidence) */
	matchCriteria?: string | null;
};

/** Paginated list of person duplicate suggestions */
export type AffinityPersonDuplicateSuggestionPaged = {
	/** Array of person duplicate suggestions */
	data?: Array<AffinityPersonDuplicateSuggestion> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

export type AffinityPersonListEntry = {
	/** The list entry's unique identifier */
	id?: number | null;
	/** The entity type for this list entry */
	type?: string | null;
	/** The ID of the list that this list entry belongs to */
	listId?: number | null;
	/** The date that the list entry was created */
	createdAt?: string | null;
	/** The ID of the user that created this list entry */
	creatorId?: number | null;
	entity?: AffinityPerson | null;
};

/** Response body for initiating a person merge */
export type AffinityPersonMergeResponse = {
	/** URL to check the status of the merge task */
	taskUrl?: string | null;
};

/** Entity representing the state of an individual person merge */
export type AffinityPersonMergeState = {
	/** The unique identifier for the merge */
	id?: number | null;
	/** Current status of the merge */
	status?: string | null;
	/** Identifier for the task this merge belongs to */
	taskId?: string | null;
	/** Timestamp when the merge started */
	startedAt?: string | null;
	/** ID of the primary person that other profiles were merged into */
	primaryPersonId?: number | null;
	/** ID of the duplicate person that was merged into the primary person */
	duplicatePersonId?: number | null;
	/** Timestamp when the merge completed (success or failure) */
	completedAt?: string | null;
	/** Error message if the merge failed */
	errorMessage?: string | null;
};

/** Paginated person merge states */
export type AffinityPersonMergeStatePaged = {
	/** Array of person merge states */
	data?: Array<AffinityPersonMergeState> | null;
	pagination?: AffinityPagination | null;
};

/** Person merge task details and status for batch operations */
export type AffinityPersonMergeTask = {
	/** The unique identifier for this merge task */
	id?: string | null;
	/** The current status of the batch operation */
	status?: string | null;
	/** Summary of merges in this batch task */
	resultsSummary?: {
		/** Total number of merges in the batch */
		total?: number | null;
		/** Number of merges currently in progress */
		inProgress?: number | null;
		/** Number of successfully completed merges */
		success?: number | null;
		/** Number of failed merges */
		failed?: number | null;
	} | null;
};

/** Paginated person merge tasks */
export type AffinityPersonMergeTaskPaged = {
	/** Array of person merge tasks */
	data?: Array<AffinityPersonMergeTask> | null;
	pagination?: AffinityPagination | null;
};

/** PersonPaged model */
export type AffinityPersonPaged = {
	/** A page of Person results */
	data?: Array<AffinityPerson> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityPersonReference = {
	/** The persons's unique identifier */
	id?: number | null;
};

export type AffinityPersonValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityPersonData | null;
};

export type AffinityPersonsValue = {
	/** The type of value */
	type?: string | null;
	/** The values for many persons */
	data?: Array<AffinityPersonData> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityPersonsValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<AffinityPersonData> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityPhoneCall = {
	/** The type of interaction */
	type?: string | null;
	/** The phone call's unique identifier */
	id?: number | null;
	/** The call start time */
	startTime?: string | null;
	/** People attending the call */
	attendees?: Array<AffinityAttendee> | null;
};

export type AffinityRankedDropdown = {
	/** Dropdown item's unique identifier */
	dropdownOptionId?: number | null;
	/** Dropdown item text */
	text?: string | null;
	/** Dropdown item rank */
	rank?: number | null;
	/** Dropdown item color */
	color?: string | null;
};

export type AffinityRankedDropdownValue = {
	/** The type of value */
	type?: string | null;
	data?: AffinityRankedDropdown | null;
};

export type AffinityRankedDropdownValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<AffinityRankedDropdown> | null;
	pagination?: AffinityPagination | null;
};

/** Rate limit usage for the authenticated caller. Contains one or two windows depending on the caller's quota configuration: `callerPerMinute` is always present (per-caller minute limit); `orgPerMonth` is present only for callers whose org has a bounded monthly quota (DEVELOPER keys and OAuth apps… */
export type AffinityRateLimit = {
	/** Rate limit window for per-caller requests within a one-minute period. */
	callerPerMinute?: AffinityRateLimitWindow | null;
	/** Rate limit window for monthly aggregate requests. Only present for callers with a monthly quota; omitted for API key types without monthly limits. */
	orgPerMonth?: AffinityRateLimitWindow | null;
};

/** A rate limit window with current usage and reset time. Each window tracks requests made within a specific time period (e.g., per minute or per month). The four fields are always present together and represent the same metrics tracked in x-ratelimit-* response headers. */
export type AffinityRateLimitWindow = {
	/** The maximum number of requests allowed in this window. */
	limit?: number | null;
	/** The number of requests still available before hitting the limit in this window. */
	remaining?: number | null;
	/** Time in seconds until this window resets. */
	reset?: number | null;
	/** The number of requests already consumed in this window. */
	used?: number | null;
};

/** Represents a relationship between two persons, including the interaction score that measures the strength of their connection based on communication patterns. */
export type AffinityRelationship = {
	/** The first person in this relationship */
	person1?: AffinityRelationshipPerson | null;
	/** The second person in this relationship */
	person2?: AffinityRelationshipPerson | null;
	/** A score between 0.0 and 1.0 representing the strength of the relationship based on communication patterns such as emails, meetings, and other interactions. Higher scores indicate stronger relationships. */
	interactionScore?: number | null;
	/** LinkedIn connection details for these two persons. Present whenever a LinkedIn connection exists between them, regardless of whether this relationship was derived from interaction data or the LinkedIn connection itself. `null` when no LinkedIn connection exists. */
	linkedIn?: AffinityRelationshipLinkedIn | null;
};

/** LinkedIn connection details for the two persons in a relationship. */
export type AffinityRelationshipLinkedIn = {
	/** The date the LinkedIn connection was established. */
	connectedOn?: string | null;
};

/** A person involved in a relationship, including basic identifying information. */
export type AffinityRelationshipPerson = {
	/** The person's unique identifier */
	id?: number | null;
	/** The person's first name */
	firstName?: string | null;
	/** The person's last name */
	lastName?: string | null;
	/** The person's primary email address */
	primaryEmailAddress?: string | null;
};

/** A paginated list of relationships */
export type AffinityRelationshipsPaged = {
	/** A page of Relationship objects */
	data?: Array<AffinityRelationship> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

export type AffinityReminderData = {
	/** The reminder's unique identifier */
	id?: number | null;
	/** The type of reminder */
	type?: string | null;
	/** Free-form text attached to the reminder */
	content?: string | null;
	/** When the reminder was created */
	createdAt?: string | null;
	/** When the reminder is next due */
	dueDate?: string | null;
};

export type AffinityReminderValue = {
	/** The type of value */
	type?: string | null;
	/** The entity's next uncompleted reminder. `null` when the entity has no uncompleted reminder, or when the reminder is not visible to the requesting user. */
	data?: AffinityReminderData | null;
};

/** A trigger that makes a set of Fields required on a List Entry when the List Entry's status is set to `dropdownOptionId`. */
export type AffinityRequiredFieldsTrigger = {
	/** The status option that fires this trigger */
	dropdownOptionId?: number | null;
	/** The IDs of the Fields that become required when this trigger fires */
	fieldIds?: Array<string> | null;
	/** The Fields that become required when this trigger fires. Only included with `includes=fields`. */
	fields?: Array<AffinityFieldMetadata> | null;
	/** The status option that fires this trigger. Only included with `includes=dropdownOption`. */
	dropdownOption?: AffinityDropdownOption | null;
};

/** RequiredFieldsTriggerPaged model */
export type AffinityRequiredFieldsTriggerPaged = {
	/** A page of RequiredFieldsTrigger results */
	data?: Array<AffinityRequiredFieldsTrigger> | null;
	pagination?: AffinityPagination | null;
};

/** SavedView model */
export type AffinitySavedView = {
	/** The saved view's unique identifier */
	id?: number | null;
	/** The saved view's name */
	name?: string | null;
	/** The type for this saved view */
	type?: string | null;
	/** The date that the saved view was created */
	createdAt?: string | null;
};

/** A visible column on a sheet-type Saved View */
export type AffinitySavedViewColumn =
	| AffinitySavedViewFieldColumn
	| AffinitySavedViewIdentityColumn;

/** SavedViewColumnPaged model */
export type AffinitySavedViewColumnPaged = {
	/** A page of SavedViewColumn results */
	data?: Array<AffinitySavedViewColumn> | null;
	pagination?: AffinityPagination | null;
};

/** A column that shows a Field's values */
export type AffinitySavedViewFieldColumn = {
	/** The type of column */
	type?: string | null;
	/** The Field shown in this column */
	field?: AffinityFieldMetadata | null;
};

/** The column that names the entity on each row, for example the company name */
export type AffinitySavedViewIdentityColumn = {
	/** The type of column */
	type?: string | null;
};

/** SavedViewPaged model */
export type AffinitySavedViewPaged = {
	/** A page of SavedView results */
	data?: Array<AffinitySavedView> | null;
	pagination?: AffinityPagination | null;
};

/** Includes the list of entities that matched the search prompt and the explanation for the search. */
export type AffinitySemanticSearchResult = {
	/** The list of entities that matched the search prompt */
	data?: Array<AffinityCompaniesSemanticSearchCompany> | null;
	/** The type of entity that was searched. */
	entityType?: string | null;
	explanation?: string | null;
};

/** Field updates an Affinity agent suggested from one note or meeting. Each suggestion waits for you to accept or reject it, and nothing is written to the CRM until you accept. */
export type AffinitySuggestedFieldUpdate = {
	/** The set's unique identifier */
	id?: string | null;
	status?: AffinitySuggestedFieldUpdateStatus | null;
	subject?: AffinitySuggestedFieldUpdateSubject | null;
	/** The number of suggestions in the set */
	suggestionCount?: number | null;
	/** The number of `pending` suggestions */
	pendingSuggestionCount?: number | null;
	/** The suggestions in the set. Empty while `status` is `pending`. */
	suggestions?: Array<AffinitySuggestedFieldUpdateSuggestion> | null;
	/** When generation was requested */
	createdAt?: string | null;
	/** When the set reached `done`, `expired`, or `failed`. `null` while `pending` or `open`. */
	resolvedAt?: string | null;
};

/** The outcome of an `apply-suggested-field-updates` operation */
export type AffinitySuggestedFieldUpdateBatchOperationApplySuggestedFieldUpdatesResult =
	{
		/** The operation performed */
		operation?: string | null;
		/** The set's status after the request. Always `done`. */
		status?: string | null;
		/** One outcome per decision in the request */
		outcomes?: Array<AffinitySuggestedFieldUpdateDecisionResult> | null;
	};

/** The outcome of a `dismiss` operation */
export type AffinitySuggestedFieldUpdateBatchOperationDismissResult = {
	/** The operation performed */
	operation?: string | null;
	/** The set's status after the request. Always `done`. */
	status?: string | null;
	/** One outcome per suggestion that was `pending` and is now `rejected` */
	outcomes?: Array<AffinitySuggestedFieldUpdateDecisionResult> | null;
};

export type AffinitySuggestedFieldUpdateBatchOperationResponse =
	| AffinitySuggestedFieldUpdateBatchOperationApplySuggestedFieldUpdatesResult
	| AffinitySuggestedFieldUpdateBatchOperationDismissResult;

/** The outcome of one decision */
export type AffinitySuggestedFieldUpdateDecisionResult = {
	/** The suggestion's unique identifier */
	id?: string | null;
	/** The suggestion's status after the request. - `accepted`: the suggested value was written. - `edited`: accepted with a different value, which was written. - `rejected`: nothing was written. - `failed`: accepted, but the value could not be written. See `failureReason`. */
	status?: string | null;
	/** Why the value could not be written. `null` unless `status` is `failed`. */
	failureReason?: AffinitySuggestedFieldUpdateFailureReason | null;
};

/** Why an accepted value could not be written. - `field-deleted`: the field was deleted. - `list-entry-deleted`: the list entry was deleted. - `person-deleted`: the target person, or a person in the value, was deleted. - `person-email-domain-not-allowed`: the value adds a person whose primary email… */
export type AffinitySuggestedFieldUpdateFailureReason = string;

/** Paginated list of suggested field update sets */
export type AffinitySuggestedFieldUpdatePaged = {
	/** Array of suggested field update sets */
	data?: Array<AffinitySuggestedFieldUpdateSummary> | null;
	pagination?: AffinityPagination | null;
};

export type AffinitySuggestedFieldUpdateReference = {
	/** The set's unique identifier */
	id?: string | null;
};

/** Response body for generating suggested field updates */
export type AffinitySuggestedFieldUpdateResponse = {
	/** URL to poll for the generation task's status */
	taskUrl?: string | null;
};

/** The status of a set of suggested field updates. - `pending`: suggestions are being generated. `suggestions` is empty. - `open`: at least one suggestion is `pending`. - `done`: every suggestion is decided, none were generated, or a newer set was generated for the same subject. - `expired`: the… */
export type AffinitySuggestedFieldUpdateStatus = string;

/** The record the suggestions are generated from */
export type AffinitySuggestedFieldUpdateSubject = {
	/** The subject type. - `note`: a note, whose content the suggestions are generated from. - `meeting`: a meeting, whose notes and details the suggestions are generated from. */
	type?: string | null;
	/** The unique identifier of the note or meeting, selected by `type` */
	id?: number | null;
};

/** A suggested value for one field on a company, person, or opportunity. Exactly one of `company`, `person`, and `opportunity` is set; the others are `null`. */
export type AffinitySuggestedFieldUpdateSuggestion = {
	/** The suggestion's unique identifier */
	id?: string | null;
	status?: AffinitySuggestedFieldUpdateSuggestionStatus | null;
	/** The company the suggestion targets, or `null` */
	company?: AffinityCompanyReference | null;
	/** The person the suggestion targets, or `null` */
	person?: AffinityPersonReference | null;
	/** The opportunity the suggestion targets, or `null` */
	opportunity?: AffinityOpportunityReference | null;
	/** The field's list. `null` for a global field. */
	list?: {
		/** The list's unique identifier */
		id?: number | null;
		/** The list's name */
		name?: string | null;
	} | null;
	/** The list entry the value is written to. `null` for a global field. */
	listEntry?: {
		/** The list entry's unique identifier */
		id?: number | null;
	} | null;
	/** The field the suggestion writes to */
	field?: {
		/** The field's unique identifier */
		id?: string | null;
		/** The field's name */
		name?: string | null;
		/** The type of the data in this field */
		valueType?: string | null;
	} | null;
	/** The field's value when the suggestion was generated. `null` when the field was empty. */
	currentValue?: AffinityFieldValue | null;
	/** The value the agent suggests */
	suggestedValue?: AffinityFieldValue | null;
	/** The value written to the CRM. Differs from `suggestedValue` when `status` is `edited`. `null` unless `status` is `accepted` or `edited`. */
	acceptedValue?: AffinityFieldValue | null;
	/** Why the value could not be written. `null` unless `status` is `failed`. */
	failureReason?: AffinitySuggestedFieldUpdateFailureReason | null;
};

/** The status of a single suggestion. - `pending`: not decided. Can be decided only while the set is `open`. - `accepted`: the suggested value was written. - `edited`: accepted with a different value, which was written. - `rejected`: nothing was written. - `failed`: accepted, but the value could… */
export type AffinitySuggestedFieldUpdateSuggestionStatus = string;

/** A set of suggested field updates without `suggestions` */
export type AffinitySuggestedFieldUpdateSummary = {
	/** The set's unique identifier */
	id?: string | null;
	status?: AffinitySuggestedFieldUpdateStatus | null;
	subject?: AffinitySuggestedFieldUpdateSubject | null;
	/** The number of suggestions in the set */
	suggestionCount?: number | null;
	/** The number of `pending` suggestions */
	pendingSuggestionCount?: number | null;
	/** When generation was requested */
	createdAt?: string | null;
	/** When the set reached `done`, `expired`, or `failed`. `null` while `pending` or `open`. */
	resolvedAt?: string | null;
};

/** Status of a suggested field update generation task */
export type AffinitySuggestedFieldUpdateTask = {
	/** The task's unique identifier. Equals the set's `id`. */
	id?: string | null;
	/** The current status of the task. - `in-progress`: suggestions are being generated. - `success`: generation finished. Retrieve the set. - `failed`: generation failed. */
	status?: string | null;
	/** The set the task generates. Retrieve it once `status` is `success`. */
	suggestedFieldUpdate?: AffinitySuggestedFieldUpdateReference | null;
};

/** Paginated list of suggested field update generation tasks */
export type AffinitySuggestedFieldUpdateTaskPaged = {
	/** Array of suggested field update generation tasks */
	data?: Array<AffinitySuggestedFieldUpdateTask> | null;
	pagination?: AffinityPagination | null;
};

/** A Team. Opt-in properties are controlled by the `includes` query parameter. */
export type AffinityTeam = AffinityTeamBase & {
	membersPreview?: AffinityTeamMembersPreview | null;
	accessibleListsPreview?: AffinityTeamAccessibleListsPreview | null;
};

/** A page of Lists a Team has access to */
export type AffinityTeamAccessibleListsPaged = {
	/** A page of ListWithType results */
	data?: Array<AffinityListWithType> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** Preview of the Lists this team has access to. Only included when `accessibleListsPreview` is requested via the `includes` query parameter. `totalCount` is the total number of Lists this team can access; full data is available via the paginated endpoint `GET /v2/teams/{teamId}/accessible-lists`. */
export type AffinityTeamAccessibleListsPreview = {
	/** Total number of Lists this team can access */
	totalCount?: number | null;
	/** A preview of the Lists this team can access */
	data?: Array<AffinityListWithType> | null;
};

/** Base properties shared by all Team representations. */
export type AffinityTeamBase = {
	/** The unique identifier for the team */
	id?: number | null;
	/** The name of the team */
	name?: string | null;
	/** Visibility policy applied to interactions belonging to this team's members. `share-subjects-bodies` exposes all interactions; `share-subjects` exposes a selective subset; `hide-subjects-bodies` hides interaction content but exposes metadata; `no-access` exposes no interactions. Only returned… */
	privacyType?: string | null;
	/** Timestamp when the team was created */
	createdAt?: string | null;
	/** Timestamp when the team was last updated, or null if never updated */
	updatedAt?: string | null;
};

/** A single member of a team */
export type AffinityTeamMember = {
	/** The unique identifier for this team membership */
	id?: number | null;
	user?: AffinityUser | null;
	/** Per-member privacy override controlling visibility of this member's interactions. Only returned when the caller has the "Manage Teams" [permission](/pages/external-api-v2/permissions) and the organization has team-based privacy controls enabled; omitted from the response otherwise. */
	privacyType?: string | null;
	/** Timestamp when the user was added to the team */
	addedAt?: string | null;
};

/** A page of TeamMembers */
export type AffinityTeamMemberPaged = {
	/** A page of TeamMember results */
	data?: Array<AffinityTeamMember> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** Preview of the team's members. Only included when `membersPreview` is requested via the `includes` query parameter. `totalCount` is the total number of members on the team; full data is available via the paginated endpoint `GET /v2/teams/{teamId}/members`. */
export type AffinityTeamMembersPreview = {
	/** Total number of members on the team */
	totalCount?: number | null;
	/** A preview of the team's members */
	data?: Array<AffinityTeamMember> | null;
};

/** A page of Teams */
export type AffinityTeamPaged = {
	/** A page of Team results */
	data?: Array<AffinityTeam> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

export type AffinityTenant = {
	/** The tenant's unique identifier */
	id?: number | null;
	/** The name of the tenant */
	name?: string | null;
	/** The tenant's subdomain under affinity.co */
	subdomain?: string | null;
};

export type AffinityTextValue = {
	/** The type of value */
	type?: string | null;
	/** The value for a string */
	data?: string | null;
};

export type AffinityTextsValue = {
	/** The type of value */
	type?: string | null;
	/** The value for many strings */
	data?: Array<string> | null;
	/** The total number of values for this field. When `totalCount` exceeds the length of `data`, additional values can be retrieved using the field values endpoint. */
	totalCount?: number | null;
};

export type AffinityTextsValuePaged = {
	/** The type of value */
	type?: string | null;
	/** A page of values for this field */
	data?: Array<string> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityUser = {
	/** The user's unique identifier */
	id?: number | null;
	/** The user's first name */
	firstName?: string | null;
	/** The user's last name */
	lastName?: string | null;
	/** The user's email address */
	emailAddress?: string | null;
};

/** An internal user in your organization, including their name, primary email address, all email addresses, photo URL, account status, and account role. */
export type AffinityUserData = {
	/** The user's unique identifier */
	id?: number | null;
	/** The user's first name */
	firstName?: string | null;
	/** The user's last name */
	lastName?: string | null;
	/** The user's primary email address */
	primaryEmailAddress?: string | null;
	/** All of the user's email addresses. Only returned when the authenticated user has the "Manage Users" [permission](/pages/external-api-v2/permissions). */
	emailAddresses?: Array<string> | null;
	/** URL of the user's profile photo */
	photoUrl?: string | null;
	/** The user's account status. - `active`: the user can sign in and use Affinity. - `invited`: the user has been invited to the product but has not yet accepted the invitation and thus cannot have taken any actions. - `deactivated`: the user was once active but has been deactivated and can no longer… */
	status?: string | null;
	/** The user's account role. Only returned when the authenticated user has the "Manage Users" [permission](/pages/external-api-v2/permissions). */
	role?: string | null;
};

/** A paginated list of Users */
export type AffinityUserDataPaged = {
	/** A page of UserData results */
	data?: Array<AffinityUserData> | null;
	pagination?: AffinityPagination | null;
};

/** WhoAmI model */
export type AffinityWhoAmI = {
	tenant?: AffinityTenant | null;
	user?: AffinityUser | null;
	grant?: AffinityGrant | null;
};

/** Semantic Search Company result */
export type AffinityCompaniesSemanticSearchCompany = {
	/** The company's unique identifier */
	id?: number | null;
	/** The company's name */
	name?: string | null;
	/** The company's primary domain */
	domain?: string | null;
	/** All of the company's domains */
	domains?: Array<string> | null;
	/** Whether or not the company is tenant specific */
	isGlobal?: boolean | null;
	/** The calculated relevance score for the company against the search prompt. */
	score?: string | null;
};

export type AffinityDropdownOptionsDropdownOption =
	AffinityDropdownOptionBase & {
		/** The type of dropdown option */
		type?: string | null;
	};

export type AffinityDropdownOptionsRankedDropdownOption =
	AffinityDropdownOptionBase & {
		/** The type of dropdown option */
		type?: string | null;
		/** Dropdown option rank (sort order) */
		rank?: number | null;
		/** Dropdown option color */
		color?: string | null;
	};

export type AffinityDropdownOptionsStatusDropdownOption =
	AffinityDropdownOptionBase & {
		/** The type of dropdown option */
		type?: string | null;
		/** Dropdown option rank (sort order) */
		rank?: number | null;
		/** Dropdown option color */
		color?: string | null;
		/** Dropdown option's status category */
		statusCategory?: string | null;
		/** The user-designated probability that an entity in this status will progress to a `won` status. Only set on options whose `statusCategory` is `open`; null otherwise. */
		winRate?: number | null;
	};

/** A live company reference in the context of a field value change. */
export type AffinityFieldValueChangesCompanyEntityData = {
	/** Indicates this is a live entity reference */
	referenceType?: string | null;
	/** The company's unique identifier */
	id?: number | null;
	/** The company's name */
	name?: string | null;
	/** The company's primary domain */
	domain?: string | null;
};

export type AffinityFieldValueChangesCompanyMultiValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The company value. When the company has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesCompanyEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

export type AffinityFieldValueChangesCompanyValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The company value. When the company has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesCompanyEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

export type AffinityFieldValueChangesDatetimeValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The datetime value. */
		value?: string | null;
	};

/** A fallback representation used when the referenced entity (person, company, dropdown option, or ranked-dropdown option) has been deleted from Affinity after the change was recorded. The `displayValue` is a text snapshot captured at the time the change occurred. */
export type AffinityFieldValueChangesDeletedEntityReference = {
	/** Indicates this is a deleted entity reference */
	referenceType?: string | null;
	/** Text representation of the referenced entity at the time the change was recorded */
	displayValue?: string | null;
};

/** A live dropdown option reference in the context of a field value change. */
export type AffinityFieldValueChangesDropdownEntityData = {
	/** Indicates this is a live entity reference */
	referenceType?: string | null;
	/** Dropdown item's unique identifier */
	dropdownOptionId?: number | null;
	/** Dropdown item text */
	text?: string | null;
};

export type AffinityFieldValueChangesDropdownMultiValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The dropdown option value. When the dropdown option has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesDropdownEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

export type AffinityFieldValueChangesDropdownValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The dropdown option value. When the dropdown option has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesDropdownEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

export type AffinityFieldValueChangesEntityReference = {
	/** The entity's unique identifier */
	id?: number | null;
};

export type AffinityFieldValueChangesField = {
	/** The unique identifier of the field */
	id?: string | null;
	/** The type of entity this field belongs to */
	entityType?: string | null;
	/** The name of the field */
	name?: string | null;
	/** Whether this field is global or list-specific */
	type?: string | null;
};

export type AffinityFieldValueChangesFieldValueChange =
	| AffinityFieldValueChangesCompanyValueChange
	| AffinityFieldValueChangesCompanyMultiValueChange
	| AffinityFieldValueChangesDatetimeValueChange
	| AffinityFieldValueChangesDropdownValueChange
	| AffinityFieldValueChangesDropdownMultiValueChange
	| AffinityFieldValueChangesFilterableTextValueChange
	| AffinityFieldValueChangesFilterableTextMultiValueChange
	| AffinityFieldValueChangesLocationValueChange
	| AffinityFieldValueChangesLocationMultiValueChange
	| AffinityFieldValueChangesNumberValueChange
	| AffinityFieldValueChangesNumberMultiValueChange
	| AffinityFieldValueChangesPersonValueChange
	| AffinityFieldValueChangesPersonMultiValueChange
	| AffinityFieldValueChangesRankedDropdownValueChange
	| AffinityFieldValueChangesTextValueChange;

export type AffinityFieldValueChangesFieldValueChangeBase = {
	/** The unique identifier of this field value change record */
	id?: number | null;
	/** The field whose value changed. */
	field?: AffinityFieldValueChangesField | null;
	/** The entity that the field value change occurred in. */
	entity?: AffinityFieldValueChangesEntityReference | null;
	/** The list entry that the field value change occurred in. */
	listEntry?: AffinityFieldValueChangesListEntry | null;
	/** The user who made this change. `null` for system-generated changes (e.g. enrichment updates). */
	changer?: AffinityUser | null;
	/** When the field value change occurred */
	changedAt?: string | null;
	/** The type of change. `add` — a value was set for the first time or added to a multi-value field. `update` — an existing single-value field was changed. `delete` — a value was cleared or removed from a multi-value field. Multi-value field types (`person-multi`, `company-multi`, `dropdown-multi`,… */
	actionType?: string | null;
};

export type AffinityFieldValueChangesFieldValueChangePaged = {
	/** The field value changes for this page */
	data?: Array<AffinityFieldValueChangesFieldValueChange> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityFieldValueChangesFilterableTextMultiValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The filterable text value. */
		value?: string | null;
	};

export type AffinityFieldValueChangesFilterableTextValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The filterable text value. */
		value?: string | null;
	};

export type AffinityFieldValueChangesListEntry = {
	/** The list entry's unique identifier */
	id?: number | null;
	/** The ID of the list that this list entry belongs to */
	listId?: number | null;
};

export type AffinityFieldValueChangesLocationMultiValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The location value. */
		value?: AffinityLocation | null;
	};

export type AffinityFieldValueChangesLocationValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The location value. */
		value?: AffinityLocation | null;
	};

export type AffinityFieldValueChangesNumberMultiValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The number value. */
		value?: number | null;
	};

export type AffinityFieldValueChangesNumberValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The number value. */
		value?: number | null;
	};

/** A live person reference in the context of a field value change. */
export type AffinityFieldValueChangesPersonEntityData = {
	/** Indicates this is a live entity reference */
	referenceType?: string | null;
	/** The person's unique identifier */
	id?: number | null;
	/** The person's first name */
	firstName?: string | null;
	/** The person's last name */
	lastName?: string | null;
	/** The person's primary email address */
	primaryEmailAddress?: string | null;
	/** The person's type. `internal` - people who are users within your Affinity instance. `collaborator` - individuals outside of your company who have read-only access to specified Affinity list views and stay updated on your firm's activities. `external` - people who are not internal nor collaborators. */
	type?: string | null;
};

export type AffinityFieldValueChangesPersonMultiValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The person value. When the person has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesPersonEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

export type AffinityFieldValueChangesPersonValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The person value. When the person has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesPersonEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

/** A live ranked dropdown option reference in the context of a field value change. */
export type AffinityFieldValueChangesRankedDropdownEntityData = {
	/** Indicates this is a live entity reference */
	referenceType?: string | null;
	/** Dropdown item's unique identifier */
	dropdownOptionId?: number | null;
	/** Dropdown item text */
	text?: string | null;
	/** Dropdown item rank */
	rank?: number | null;
	/** Dropdown item color */
	color?: string | null;
};

export type AffinityFieldValueChangesRankedDropdownValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The ranked dropdown option value. When the dropdown option has been deleted from Affinity after the change was recorded, a `DeletedEntityReference` with a `displayValue` snapshot is returned instead. */
		value?:
			| (
					| AffinityFieldValueChangesRankedDropdownEntityData
					| AffinityFieldValueChangesDeletedEntityReference
			  )
			| null;
	};

export type AffinityFieldValueChangesTextValueChange =
	AffinityFieldValueChangesFieldValueChangeBase & {
		/** The type of value */
		type?: string | null;
		/** The text value. Values longer than 2 000 characters may be truncated due to infrastructure limits. */
		value?: string | null;
	};

/** A file uploaded to a company, person, opportunity, or the organization directly. */
export type AffinityFilesFile = AffinityFilesFileBase & {
	/** A temporary signed URL to download the file's contents. Expires 60 seconds after the response is generated. */
	downloadUrl?: string | null;
};

export type AffinityFilesFileBase = {
	/** The file's unique identifier */
	id?: number | null;
	/** The file's name, including its extension. */
	name?: string | null;
	/** The file's size in bytes. */
	size?: number | null;
	/** The file's MIME content type. `null` when the content type is not recorded. */
	type?: string | null;
	/** The person who uploaded the file. `null` when the uploader is not recorded. */
	creator?: AffinityPersonReference | null;
	/** The person that the file is attached to. `null` when the file is not attached to a person. At most one of `company`, `person`, or `opportunity` is non-null on a file. */
	person?: AffinityPersonReference | null;
	/** The company that the file is attached to. `null` when the file is not attached to a company. At most one of `company`, `person`, or `opportunity` is non-null on a file. */
	company?: AffinityCompanyReference | null;
	/** The opportunity that the file is attached to. `null` when the file is not attached to an opportunity. At most one of `company`, `person`, or `opportunity` is non-null on a file. */
	opportunity?: AffinityOpportunityReference | null;
	/** When the file was uploaded. */
	createdAt?: string | null;
	/** When the file was last updated. `null` if the file has never been updated. */
	updatedAt?: string | null;
};

/** A file uploaded to a company, person, opportunity, or the organization directly. Use Get a single File to obtain a download URL. */
export type AffinityFilesFileSummary = AffinityFilesFileBase;

/** A page of FileSummary objects. */
export type AffinityFilesFileSummaryPaged = {
	/** A page of FileSummary objects. */
	data?: Array<AffinityFilesFileSummary> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** Results of a keyword search over files. */
export type AffinityFilesKeywordSearchResult = {
	/** Matching file results, one per file, ordered by relevance. */
	data?: Array<AffinityFilesSearchResult> | null;
};

/** A matched file and a matching passage. Each file appears at most once per response, regardless of how many passages matched. */
export type AffinityFilesSearchResult = {
	/** The matched file. */
	file?: {
		/** The file's unique identifier. */
		id?: number | null;
		/** The file name. */
		name?: string | null;
		/** The person that the file is attached to. `null` when the file is not attached to a person. */
		person?: AffinityPersonReference | null;
		/** The company that the file is attached to. `null` when the file is not attached to a company. */
		company?: AffinityCompanyReference | null;
		/** The opportunity that the file is attached to. `null` when the file is not attached to an opportunity. */
		opportunity?: AffinityOpportunityReference | null;
	} | null;
	/** The page where this passage was found. Null for files without page structure. */
	pageNumber?: number | null;
	/** The matching passage, up to 2,000 characters. */
	preview?: string | null;
};

export type AffinityInteractionsCall = {
	/** The call's unique identifier */
	id?: number | null;
	/** Indicates how the interaction was added to Affinity: either manually by a user ('manual') or automatically through Affinity's capture process ('automated'). Currently, calls can only be logged as 'manual'. */
	loggingType?: string | null;
	/** The call's title */
	title?: string | null;
	/** The timestamp of when the call starts */
	startTime?: string | null;
	/** The timestamp of when the call ends */
	endTime?: string | null;
	/** Whether the call is all day */
	allDay?: boolean | null;
	/** The person who created the call */
	creator?: AffinityAttendee | null;
	/** The timestamp of when the call was created */
	createdAt?: string | null;
	/** The timestamp of when the call was updated */
	updatedAt?: string | null;
	/** A preview of the attendees in the call */
	attendeesPreview?: AffinityAttendeesPreview | null;
};

/** CallPaged model */
export type AffinityInteractionsCallPaged = {
	/** A page of Call results */
	data?: Array<AffinityInteractionsCall> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityInteractionsChatMessage = {
	/** The chat message's unique identifier */
	id?: number | null;
	/** The timestamp of when the chat message was sent */
	sentAt?: string | null;
	/** Indicates how the interaction was added to Affinity: either manually by a user ('manual') or automatically through Affinity's capture process ('automated'). Currently, chat messages can only be logged as 'manual'. */
	loggingType?: string | null;
	/** The direction of the chat message */
	direction?: string | null;
	/** The creator of the chat message */
	creator?: AffinityPersonData | null;
	/** The timestamp of when the chat message was created */
	createdAt?: string | null;
	/** The timestamp of when the chat message was updated */
	updatedAt?: string | null;
	/** A preview of the participants who are in the chat message */
	participantsPreview?: AffinityPersonDataPreview | null;
};

/** ChatMessagePaged model */
export type AffinityInteractionsChatMessagePaged = {
	/** A page of ChatMessage results */
	data?: Array<AffinityInteractionsChatMessage> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityInteractionsEmail = {
	/** The email's unique identifier */
	id?: number | null;
	/** The timestamp of when the email was sent */
	sentAt?: string | null;
	/** Indicates how the interaction was added to Affinity: either manually by a user ('manual') or automatically through Affinity's capture process ('automated'). Currently, emails can only be logged as 'automated'. */
	loggingType?: string | null;
	/** The direction of the email: 'sent' if the email was sent by an internal user and 'received' if the email was sent to an internal user. */
	direction?: string | null;
	/** The email's subject. If the authenticated user does not have permission to see the subject, it is obfuscated and returned as `********` rather than the actual subject line. */
	subject?: string | null;
	/** The timestamp of when the email was created */
	createdAt?: string | null;
	/** The timestamp of when the email was updated */
	updatedAt?: string | null;
	/** The participant who sent the email */
	from?: AffinityAttendee | null;
	/** A preview of the participants in the 'To' field of the email */
	toParticipantsPreview?: AffinityAttendeesPreview | null;
	/** A preview of the participants who are cc'ed in the email */
	ccParticipantsPreview?: AffinityAttendeesPreview | null;
	/** The email's body. Present only when `includes=body` is requested and email bodies are enabled for your organization. It is `null` when the body is not available, and `bodyUnavailableReason` says why. */
	body?: AffinityInteractionsEmailBody | null;
	/** Why `body` is `null`. Present only when `includes=body` is requested and email bodies are enabled for your organization. `restricted` means the authenticated user does not have permission to view the body. `notSynced` means Affinity does not have the body. It is `null` when `body` is present. */
	bodyUnavailableReason?: string | null;
};

/** The body of an email, without the quoted text of earlier messages in its thread. A forwarded email keeps the messages that it forwards. */
export type AffinityInteractionsEmailBody = {
	/** The body as HTML. When `text` is a string, Affinity generates this from `text` as one `<p>` element per line. When `text` is `null`, this is the original markup of the sender, which is not sanitized. Sanitize it before you render it. */
	html?: string | null;
	/** The body as plain text, or `null` if the email was sent as HTML that Affinity could not convert to text. */
	text?: string | null;
};

/** EmailPaged model */
export type AffinityInteractionsEmailPaged = {
	/** A page of Email results */
	data?: Array<AffinityInteractionsEmail> | null;
	pagination?: AffinityPagination | null;
};

export type AffinityInteractionsMeeting = {
	/** The meeting's unique identifier */
	id?: number | null;
	/** Indicates how the interaction was added to Affinity: either manually by a user ('manual') or automatically through Affinity's capture process ('automated'). */
	loggingType?: string | null;
	/** The meeting's title */
	title?: string | null;
	/** The timestamp of when the meeting starts */
	startTime?: string | null;
	/** The timestamp of when the meeting ends */
	endTime?: string | null;
	/** Whether the meeting is all day */
	allDay?: boolean | null;
	/** The person who created the meeting */
	creator?: AffinityAttendee | null;
	/** The person who organized the meeting */
	organizer?: AffinityAttendee | null;
	/** The timestamp of when the meeting was created */
	createdAt?: string | null;
	/** The timestamp of when the meeting was updated */
	updatedAt?: string | null;
	/** A preview of the attendees in the meeting */
	attendeesPreview?: AffinityAttendeesPreview | null;
};

/** MeetingPaged model */
export type AffinityInteractionsMeetingPaged = {
	/** A page of Meeting results */
	data?: Array<AffinityInteractionsMeeting> | null;
	pagination?: AffinityPagination | null;
};

/** A reply to a Note, created by an AI Notetaker */
export type AffinityNotesAiNotetakerReplyNote = AffinityNotesBaseReply & {
	/** The type of the note */
	type?: string | null;
	/** The meeting this AI Notetaker was invited to. */
	interaction?: AffinityNotesMeetingInteraction | null;
	/** The id of the transcript of the AI notetaker reply note, or `null` when the org does not retain transcripts or the transcript was deleted. */
	transcriptId?: number | null;
};

/** A Root Note object created by the AI Notetaker */
export type AffinityNotesAiNotetakerRootNote = AffinityNotesBaseRootNote & {
	/** The type of the note */
	type?: string | null;
	/** The meeting this AI Notetaker was invited to. */
	interaction?: AffinityNotesMeetingInteraction | null;
	/** The id of the transcript of the AI notetaker note, or `null` when the org does not retain transcripts or the transcript was deleted. */
	transcriptId?: number | null;
};

/** A note's content, creator, mentions, and timestamps. */
export type AffinityNotesBaseNote = {
	/** The id of the note */
	id?: number | null;
	content?: AffinityNotesContent | null;
	creator?: AffinityPersonData | null;
	/** The mentions in the note */
	mentions?: Array<AffinityNotesMention> | null;
	/** The date and time the note was created */
	createdAt?: string | null;
	/** The date and time the note was last updated */
	updatedAt?: string | null;
};

/** An abstract base class for note replies, either of a UserNoteReply or AiNotetakerNoteReply */
export type AffinityNotesBaseReply = AffinityNotesBaseNote & {
	parent?: {
		/** The id of the parent note */
		id?: number | null;
	} | null;
	/** How the note is shared within your organization. A reply has no sharing of its own, so this reports the sharing of the root note that it replies to. This is only included if the `permissions` parameter is passed in the `includes` in the request. */
	permissions?: AffinityNotesPermissions | null;
	/** A preview of the persons and teams that the note is shared with. A reply has no sharing of its own, so this reports the persons and teams of the root note that it replies to. This is only included if the `sharesPreview` parameter is passed in the `includes` in the request. Use `GET… */
	sharesPreview?: AffinityNotesSharesPreview | null;
};

/** A root note */
export type AffinityNotesBaseRootNote = AffinityNotesBaseNote & {
	/** The number of replies to this note. This is only included if the `repliesCount` parameter is passed in the `includes` in the request and the note is not a reply itself. */
	repliesCount?: number | null;
	/** How the note is shared within your organization. This is only included if the `permissions` parameter is passed in the `includes` in the request. */
	permissions?: AffinityNotesPermissions | null;
	/** A preview of the persons and teams that the note is shared with. This is only included if the `sharesPreview` parameter is passed in the `includes` in the request. Use `GET /v2/notes/{noteId}/shares` to get all of them. The preview has entries only when `permissions.sharingType` is `shared`. For… */
	sharesPreview?: AffinityNotesSharesPreview | null;
	opportunitiesPreview?: AffinityNotesOpportunitiesPreview | null;
	personsPreview?: AffinityNotesPersonsPreview | null;
	companiesPreview?: AffinityNotesCompaniesPreview | null;
};

/** This is a Call (Event) object attached to a note */
export type AffinityNotesCallInteraction = {
	/** The id of the Call (Event) */
	id?: number | null;
	/** The type of the Interaction */
	type?: string | null;
};

/** A ChatMessage object attached to a note */
export type AffinityNotesChatMessageInteraction = {
	/** The id of the ChatMessage */
	id?: number | null;
	/** The type of the Interaction */
	type?: string | null;
};

/** A preview for Companies directly attached to the Note */
export type AffinityNotesCompaniesPreview = {
	/** Preview of Companies directly attached to the Note */
	data?: Array<AffinityCompanyData> | null;
	/** The total count of Companies directly attached to the Note */
	totalCount?: number | null;
};

/** A note content */
export type AffinityNotesContent = {
	/** The HTML content of the note */
	html?: string | null;
};

/** This is an Email object attached to a note */
export type AffinityNotesEmailInteraction = {
	/** The id of the Email */
	id?: number | null;
	/** The type of the Interaction */
	type?: string | null;
};

/** A Note object attached to an entity (Person, Company, Opportunity) */
export type AffinityNotesEntitiesNote = AffinityNotesBaseRootNote & {
	/** The type of the note */
	type?: string | null;
};

/** An interaction attached to a Note. It can be a Meeting, a Call or an ChatMessage. */
export type AffinityNotesInteraction =
	| AffinityNotesMeetingInteraction
	| AffinityNotesCallInteraction
	| AffinityNotesChatMessageInteraction
	| AffinityNotesEmailInteraction;

/** A Note object attached to an interaction (Email, Meeting, Call, ChatMessage) */
export type AffinityNotesInteractionNote = AffinityNotesBaseRootNote & {
	/** The type of the note */
	type?: string | null;
	interaction?: AffinityNotesInteraction | null;
};

/** Results of a keyword search over notes. */
export type AffinityNotesKeywordSearchResult = {
	/** Matching note results, one per note, ordered by relevance. */
	data?: Array<AffinityNotesSearchResult> | null;
};

/** This is a Meeting (Event) object attached to a note */
export type AffinityNotesMeetingInteraction = {
	/** The id of the Meeting (Event) */
	id?: number | null;
	/** The type of the Interaction */
	type?: string | null;
};

/** A mention in a note. */
export type AffinityNotesMention = AffinityNotesPersonMention;

/** Note model */
export type AffinityNotesNote =
	| AffinityNotesEntitiesNote
	| AffinityNotesInteractionNote
	| AffinityNotesAiNotetakerRootNote
	| AffinityNotesUserReplyNote
	| AffinityNotesAiNotetakerReplyNote;

/** NotesPaged model */
export type AffinityNotesNotesPaged = {
	/** A page of Note objects */
	data?: Array<AffinityNotesNote> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** A preview for Opportunities directly attached to the Note */
export type AffinityNotesOpportunitiesPreview = {
	/** Preview of Opportunities directly attached to the Note */
	data?: Array<AffinityOpportunity> | null;
	/** The total count of Opportunities directly attached to the Note */
	totalCount?: number | null;
};

/** How the note is shared within your organization. This object reports the sharing that applies to the note now. In an organization that does not use Affinity's advanced permissions, every note reads as `public`, because everyone in the organization can read it. */
export type AffinityNotesPermissions = {
	/** How the note is shared: - `public`: everyone in your organization can read the note. - `private`: only the creator of the note can read it. On a meeting note, the internal attendees of the meeting can always read it too. `sharingType` does not change this. - `shared`: only the creator and the… */
	sharingType?: string | null;
};

/** A person mentioned in a note. */
export type AffinityNotesPersonMention = {
	/** The id of the mention */
	id?: number | null;
	/** The type of mention */
	type?: string | null;
	person?: AffinityPersonData | null;
};

/** A person that the note is shared with. */
export type AffinityNotesPersonShare = {
	/** The type of the share, which is always `person`. */
	type?: string | null;
	person?: AffinityPersonData | null;
};

/** A preview for Persons directly attached to the Note */
export type AffinityNotesPersonsPreview = {
	/** Preview of Persons directly attached to the Note */
	data?: Array<AffinityPersonData> | null;
	/** The total count of Persons directly attached to the Note */
	totalCount?: number | null;
};

/** Replies for a Note */
export type AffinityNotesRepliesPaged = {
	/** A page of Note Replies */
	data?: Array<AffinityNotesReply> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** A Reply to a Note, created by a User or AI Notetaker. */
export type AffinityNotesReply =
	| AffinityNotesUserReplyNote
	| AffinityNotesAiNotetakerReplyNote;

/** A matched note and a matching passage. Each note appears at most once per response, regardless of how many passages matched. */
export type AffinityNotesSearchResult = {
	/** The matched note. */
	note?: {
		/** The note's unique identifier. */
		id?: number | null;
		/** The type of note. - `note`: user-written note - `meeting-note`: note attached to a meeting - `email-note`: note from an email thread - `ai-summary`: auto-generated note summary - `meeting-ai-summary`: auto-generated meeting summary - `chat-message-note`: note attached to a chat message */
		kind?: string | null;
		opportunitiesPreview?: AffinityNotesOpportunitiesPreview | null;
		personsPreview?: AffinityNotesPersonsPreview | null;
		companiesPreview?: AffinityNotesCompaniesPreview | null;
	} | null;
	/** The matching passage, up to 2,000 characters. */
	preview?: string | null;
};

/** A person or team that the note is shared with. This shows the sharing that was set on the note, not every person who can read it. For example, the internal attendees of a meeting can read its note but do not appear here. */
export type AffinityNotesShare =
	| AffinityNotesPersonShare
	| AffinityNotesTeamShare;

/** A page of the persons and teams that a note is shared with. */
export type AffinityNotesSharePaged = {
	/** A page of the persons and teams that the note is shared with */
	data?: Array<AffinityNotesShare> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** A preview of the persons and teams that the note is shared with. */
export type AffinityNotesSharesPreview = {
	/** The first persons and teams that the note is shared with */
	data?: Array<AffinityNotesShare> | null;
	/** The number of persons and teams that the note is shared with */
	totalCount?: number | null;
};

/** A team that the note is shared with. */
export type AffinityNotesTeamShare = {
	/** The type of the share, which is always `team`. */
	type?: string | null;
	team?: AffinityTeamBase | null;
};

/** A reply to a note created by a user */
export type AffinityNotesUserReplyNote = AffinityNotesBaseReply & {
	/** The type of the note */
	type?: string | null;
};

/** The introductions that the person made for your organization. An introduction counts only when it introduces at least one internal person and at least one person who is not internal, and no person on it is hidden. One introduction email counts once, even when several mailboxes synced it. When… */
export type AffinityPersonsIntroductionSummary = {
	/** The number of introductions in the last 6 months. */
	recentIntroductionCount?: number | null;
	/** The date of the last introduction in the last 2 years, or `null` when the person made no introduction in the last 2 years. */
	lastIntroductionAt?: string | null;
};

/** Shared fields common to both `OneTimeReminder` and `RecurringReminder`. Not used directly — callers receive one of the concrete variants discriminated by `type` on `Reminder`. */
export type AffinityRemindersBaseReminder = {
	/** The reminder's unique identifier */
	id?: number | null;
	/** Free-form text attached to the reminder. */
	content?: string | null;
	/** When the reminder is next due. */
	dueDate?: string | null;
	/** The person who created the reminder. */
	creator?: AffinityPersonReference | null;
	/** The person responsible for acting on the reminder. */
	owner?: AffinityPersonReference | null;
	/** The person who completed the reminder. `null` when the reminder is not completed. May be set on a `recurring` reminder even when `completedAt` is `null`. */
	completer?: AffinityPersonReference | null;
	/** The tagged company. At most one of `company`, `person`, or `opportunity` is non-null on any given reminder. */
	company?: AffinityCompanyReference | null;
	/** The tagged person. At most one of `company`, `person`, or `opportunity` is non-null on any given reminder. */
	person?: AffinityPersonReference | null;
	/** The tagged opportunity. At most one of `company`, `person`, or `opportunity` is non-null on any given reminder. */
	opportunity?: AffinityOpportunityReference | null;
	/** When the reminder was created. */
	createdAt?: string | null;
	/** When the reminder was last updated. `null` if the reminder has never been updated. */
	updatedAt?: string | null;
};

/** A reminder that fires once on `dueDate`. */
export type AffinityRemindersOneTimeReminder = AffinityRemindersBaseReminder & {
	/** Discriminator. Always `one-time` for this variant. */
	type?: string | null;
	/** Derived state. `active` if not completed and due in the future. `overdue` if not completed and due in the past. `completed` if `completedAt` is set. */
	status?: string | null;
	/** When the reminder was completed. `null` if the reminder is not yet completed. */
	completedAt?: string | null;
	/** Always `null` for one-time reminders. */
	recurrence?: null;
};

/** A reminder that resets on a recurring cadence. Completion advances `dueDate` by `recurrence.periodDays` instead of setting `completedAt`, so `completedAt` is always `null` for this variant. */
export type AffinityRemindersRecurringReminder =
	AffinityRemindersBaseReminder & {
		/** Discriminator. Always `recurring` for this variant. */
		type?: string | null;
		/** Derived state. `active` if due in the future, `overdue` if due in the past. Recurring reminders never reach `completed` because completion rolls `dueDate` forward. */
		status?: string | null;
		/** Always `null` for recurring reminders. */
		completedAt?: null;
		/** Recurrence configuration. Always non-null for recurring reminders. */
		recurrence?: {
			/** The interaction that resets a recurring reminder's clock. `interaction` covers both emails and calendar events. */
			resetTrigger?: string | null;
			/** Number of days between successive due dates. */
			periodDays?: number | null;
		} | null;
	};

/** A reminder to follow up with a person, company, or opportunity. Discriminated by `type` — `one-time` reminders fire once on `dueDate`, and `recurring` reminders reset on a cadence. */
export type AffinityRemindersReminder =
	| AffinityRemindersOneTimeReminder
	| AffinityRemindersRecurringReminder;

/** A page of Reminder objects. */
export type AffinityRemindersReminderPaged = {
	/** A page of Reminder objects. */
	data?: Array<AffinityRemindersReminder> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

export type AffinityTranscriptsBaseTranscript = {
	/** The transcript's unique identifier */
	id?: number | null;
	/** Note associated with the transcript */
	note?:
		| (AffinityNotesAiNotetakerRootNote | AffinityNotesAiNotetakerReplyNote)
		| null;
	/** The date and time the transcript was created */
	createdAt?: string | null;
	/** The language code of the transcript */
	languageCode?: string | null;
};

export type AffinityTranscriptsFragment = {
	/** The dialogue fragment of the transcript */
	content?: string | null;
	/** The speaker of the dialogue fragment */
	speaker?: string | null;
	/** The starting timestamp of the dialogue fragment relative to the beginning of the transcript */
	startTimestamp?: string | null;
	/** The ending timestamp of the dialogue fragment relative to the beginning of the transcript */
	endTimestamp?: string | null;
};

/** transcripts.FragmentPaged model */
export type AffinityTranscriptsFragmentPaged = {
	/** A page of Fragments for a transcript */
	data?: Array<AffinityTranscriptsFragment> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** A preview for dialogue fragments on a transcript */
export type AffinityTranscriptsFragmentsPreview = {
	/** Preview of dialogue fragments on a transcript */
	data?: Array<AffinityTranscriptsFragment> | null;
	/** The total count of the collection parameter. */
	totalCount?: number | null;
};

export type AffinityTranscriptsTranscript =
	AffinityTranscriptsBaseTranscript & {
		fragmentsPreview?: AffinityTranscriptsFragmentsPreview | null;
	};

/** transcripts.TranscriptPaged model */
export type AffinityTranscriptsTranscriptPaged = {
	/** A page of Transcript results */
	data?: Array<AffinityTranscriptsBaseTranscript> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

/** An event type a webhook can subscribe to. Values match the `type` field of delivered webhook payloads and are shared with the v1 webhook API. */
export type AffinityWebhooksSubscriptionType = string;

/** A webhook subscription that delivers event notifications to an external URL. */
export type AffinityWebhooksWebhook = {
	/** The webhook's unique identifier */
	id?: number | null;
	/** The URL event payloads are delivered to. */
	url?: string | null;
	/** The event types this webhook receives. An empty array means the webhook receives all event types. */
	subscriptions?: Array<AffinityWebhooksSubscriptionType> | null;
	/** Whether the webhook currently delivers events. A `disabled` webhook keeps its configuration but does not deliver events. */
	status?: string | null;
	/** The person who created the webhook. `null` when the creator is not recorded. */
	creator?: AffinityPersonReference | null;
	/** When the webhook was created. */
	createdAt?: string | null;
	/** When the webhook was last updated. `null` if the webhook has never been updated. */
	updatedAt?: string | null;
};

/** A page of Webhook objects. */
export type AffinityWebhooksWebhookPaged = {
	/** A page of Webhook objects. */
	data?: Array<AffinityWebhooksWebhook> | null;
	pagination?: AffinityPaginationWithTotalCount | null;
};

export type AffinityOperationInputs = {
	'auth.getCurrentUser': Record<string, never>;
	'calls.create': {
		/** The timestamp of when the call starts. */
		startTime: string;
		/** The people who attended the call. Each item references a Person by id. */
		attendees: Array<{
			person: AffinityPersonReferenceInput;
		}>;
	};
	'calls.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'chatMessages.create': {
		/** The timestamp of when the chat message was sent. Must not be in the future. */
		sentAt: string;
		/** The direction of the chat message. */
		direction: 'sent' | 'received';
		/** The people who took part in the chat message. Each item references a Person by id. */
		participants: Array<AffinityPersonReferenceInput>;
	};
	'chatMessages.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'companies.create': {
		/** The company's name. */
		name: string;
		/** The company's primary domain. */
		domain: string;
		/** All of the company's domains. */
		domains?: Array<string>;
		/** Field-value updates to apply to the newly created Company. Only editable Fields can be set: custom Fields and the `persons` Field. Read-only Fields, such as `created-at`, and list-specific Fields are rejected. To link Persons, set the `persons` Field with a `person-multi` value. If a Person does… */
		fields?: Array<AffinityFieldsFieldUpdateInput>;
	};
	'companies.delete': {
		/** Company ID */
		companyId: number;
	};
	'companies.fieldValues.batchUpdate': {
		/** Company ID */
		companyId: number;
		operation: 'update-fields';
		updates: Array<AffinityFieldsFieldUpdateInput>;
	};
	'companies.fieldValues.get': {
		/** Company ID */
		companyId: number;
		/** Field ID */
		fieldId: string;
	};
	'companies.fieldValues.list': {
		/** Company ID */
		companyId: number;
		/** Field IDs for which to return field data */
		ids?: Array<string>;
		/** Field Types for which to return field data */
		types?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'companies.fieldValues.listValues': {
		/** Company ID */
		companyId: number;
		/** Field ID */
		fieldId: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'companies.fieldValues.update': {
		/** Company ID */
		companyId: number;
		/** Field ID */
		fieldId: string;
		value?: AffinityFieldValueUpdateInput;
	};
	'companies.fields.create': {
		/** The field's name. Must be unique among the fields of the same entity type that are available in the same context. */
		name: string;
		/** A description of the field's purpose. */
		description?: string | null;
		/** The type of the data in this Field. The `-multi` variants create a multi-value field. Multi-value `number` fields are not supported. */
		valueType:
			| 'person'
			| 'person-multi'
			| 'company'
			| 'company-multi'
			| 'filterable-text'
			| 'filterable-text-multi'
			| 'number'
			| 'datetime'
			| 'location'
			| 'location-multi'
			| 'text'
			| 'ranked-dropdown'
			| 'dropdown'
			| 'dropdown-multi';
		/** Whether values for this field are required when creating an entity or List Entry. Defaults to `false`. */
		isRequired?: boolean;
	};
	'companies.fields.delete': {
		/** Field ID */
		fieldId: string;
	};
	'companies.fields.get': {
		/** Field ID */
		fieldId: string;
	};
	'companies.fields.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
		/** Additional properties to include in the response */
		includes?: Array<'filterability' | 'sortability'>;
	};
	'companies.fields.listDropdownOptions': {
		/** Field ID */
		fieldId: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'companies.fields.update': {
		/** Field ID */
		fieldId: string;
		/** The field's new name. Must be unique among the fields of the same entity type that are available in the same context. */
		name?: string;
		/** A description of the field's purpose. Pass `null` to clear an existing description. */
		description?: string | null;
		/** Whether a value for this field is required when creating an entity or List Entry. */
		isRequired?: boolean;
	};
	'companies.get': {
		/** Company ID */
		companyId: number;
		/** Field IDs for which to return field data */
		fieldIds?: Array<string>;
		/** Field Types for which to return field data */
		fieldTypes?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
	};
	'companies.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Company IDs */
		ids?: Array<number>;
		/** Field IDs for which to return field data */
		fieldIds?: Array<string>;
		/** Field Types for which to return field data */
		fieldTypes?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
	};
	'companies.listDuplicateSuggestions': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** When `true`, include the total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Free-text search term to filter suggestions by company name */
		term?: string;
		/** Filter company duplicate suggestions using Affinity Filtering Language */
		filter?: string;
		/** Properties to order the results by. Prefix with `-` for descending order. Repeat the parameter to order by multiple properties. */
		orderBy?: Array<'name' | '-name' | 'createdAt' | '-createdAt'>;
	};
	'companies.listListEntries': {
		/** Company ID */
		companyId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'companies.listLists': {
		/** Company ID */
		companyId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'companies.listNotes': {
		/** Company's ID */
		companyId: number;
		/** Filter options */
		filter?: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'companies.listRelationships': {
		/** Company ID */
		companyId: number;
		/** Filter options */
		filter?: string;
		/** Properties to sort by. Defaults to `-interactionScore`. Prefix with `-` for descending order. */
		orderBy?: Array<'interactionScore' | '-interactionScore'>;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'companies.search': {
		/** Specific field IDs for which to return field data on each Company. Cannot be used together with `fieldTypes`; use one or the other. Use `GET /v2/companies/fields` to discover available field IDs. */
		fieldIds?: Array<string>;
		/** A category of fields for which to return field data on each Company. Cannot be used together with `fieldIds`; use one or the other. */
		fieldTypes?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
		/** Cursor for the next or previous page. */
		cursor?: string;
		/** Maximum number of Companies to return per page. */
		limit?: number;
		/** When `true`, includes the total count of matching Companies in the pagination response. Adds additional query cost; use only when needed. */
		totalCount?: boolean;
		/** A tree of filter conditions to apply. Supports nested AND/OR grouping. Use the relevant fields endpoint for your resource type to discover available fields, their `valueType`, and supported operators. */
		filters?: AffinityFilterGroupInput;
		/** One or more sort criteria, applied in order. Supports up to 5 sort items. Use the relevant fields endpoint for your resource type to discover sortable fields. */
		sorts?: Array<AffinitySearchSortInput>;
		/** An optional keyword to match against field values. Results must satisfy both the search term AND any provided filters (intersection). Only one search object may be provided. The term is always matched against the entity name and primary identifier; providing `fieldIds` extends the search to… */
		search?: AffinitySearchTermInput;
	};
	'companyMerges.create': {
		/** The ID of the company profile that will be kept after the merge. All data from the duplicate company will be merged into this company. */
		primaryCompanyId: number;
		/** The ID of the company profile that will be merged and then deleted. All data from this company will be transferred to the primary company. */
		duplicateCompanyId: number;
	};
	'companyMerges.get': {
		/** Company merge ID */
		mergeId: number;
	};
	'companyMerges.getTask': {
		/** Company merge task ID */
		taskId: string;
	};
	'companyMerges.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter company merges using Affinity Filtering Language */
		filter?: string;
	};
	'companyMerges.listTasks': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter tasks using Affinity Filtering Language */
		filter?: string;
	};
	'emails.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'feedback.send': {
		/** The type of feedback being submitted */
		type: 'mcp' | 'api' | 'other';
		/** Subject of the feedback */
		subject: string;
		/** The details of the feedback, please be thorough and include examples of what you're trying to accomplish and how the product could be improved to support it. */
		body: string;
	};
	'fieldValueChanges.list': {
		/** Filter options */
		filter?: string;
		/** Properties to sort by. Defaults to `changedAt`. Prefix with `-` for descending order. */
		orderBy?: Array<'changedAt' | '-changedAt'>;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'files.get': {
		/** File ID */
		fileId: number;
	};
	'files.list': {
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'files.search': {
		/** The search query. Returns up to `limit` files ordered by relevance. Prompts with no strong matches may still return low-relevance results. */
		prompt: string;
		/** Limit search to these specific files. Omit for org-wide search. */
		fileIds?: Array<number>;
		/** Maximum number of files to return. */
		limit?: number;
		/** Restrict search to files associated with this company. */
		companyId?: number;
		/** Also search files on the company's external people and on its opportunities. Defaults to `false`. Requires `companyId` when `true`. */
		searchRelatedEntities?: boolean;
	};
	'files.upload': {
		/** The file content. The file must be 100 MB or smaller, and its extension and content type must be in the list of accepted file types. */
		fileBinary: FileInput;
		/** The person to attach the file to, sent as the `person[id]` form field. */
		person?: AffinityPersonReferenceInput;
		/** The company to attach the file to, sent as the `company[id]` form field. */
		company?: AffinityCompanyReferenceInput;
		/** The opportunity to attach the file to, sent as the `opportunity[id]` form field. */
		opportunity?: AffinityOpportunityReferenceInput;
	};
	'inferredConnections.listCoworkers': {
		/** Filter options. At least one filter is required; the only currently supported filter is `target.currentCompany.id`, which narrows the targets to the one company the `target` person currently works at. Filtering on more than one company returns a `400`. */
		filter: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of targets to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'inferredConnections.listInvestorExecutives': {
		/** Filter options. At least one filter is required; the only currently supported filter is `target.currentCompany.id`, which narrows the targets to the one company the `target` person currently works at. Filtering on more than one company returns a `400`. */
		filter: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of targets to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'introPaths.list': {
		/** Filter options. Required; must contain exactly one of the `target.id` or `target.currentCompany.id` filter terms. See the Filters section above. */
		filter: string;
		/** Cursor for the next or previous page. */
		cursor?: string;
		/** Number of items to include in the page. */
		limit?: number;
		/** Include total count of the collection in the pagination response. */
		totalCount?: boolean;
	};
	'lists.create': {
		/** The name of the List */
		name: string;
		/** The entity type for the List */
		type: 'company' | 'opportunity' | 'person';
		/** Whether the List is public. Public Lists are visible to all users in the organization. Creating a public List requires the "Share accessible Lists globally" permission. */
		isPublic?: boolean;
	};
	'lists.delete': {
		/** List ID */
		listId: number;
	};
	'lists.dropdownOptions.create': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
		/** The type of dropdown option */
		type: 'dropdown' | 'ranked-dropdown' | 'status-dropdown';
		/** Dropdown option text */
		text: string;
		/** Dropdown option rank (sort order) */
		rank?: number;
		/** Dropdown option color */
		color?: 'white' | 'gray' | 'blue' | 'green' | 'purple' | 'orange' | 'red';
		/** Dropdown option's status category */
		statusCategory?: 'open' | 'won' | 'lost' | 'on-hold';
		/** The user-designated probability that an entity in this status will progress to a `won` status. Only valid when `statusCategory` is `open`. Must be an integer between 0 and 100 inclusive. */
		winRate?: number;
	};
	'lists.dropdownOptions.delete': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
		/** Dropdown option ID */
		dropdownOptionId: number;
	};
	'lists.dropdownOptions.get': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
		/** Dropdown option ID */
		dropdownOptionId: number;
	};
	'lists.dropdownOptions.list': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.dropdownOptions.update': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
		/** Dropdown option ID */
		dropdownOptionId: number;
		/** Dropdown option text */
		text?: string;
		/** Dropdown option rank (sort order) */
		rank?: number;
		/** Dropdown option color */
		color?: 'white' | 'gray' | 'blue' | 'green' | 'purple' | 'orange' | 'red';
		/** Dropdown option's status category */
		statusCategory?: 'open' | 'won' | 'lost' | 'on-hold';
		/** The user-designated probability that an entity in this status will progress to a `won` status. Only valid when `statusCategory` is `open`. Must be an integer between 0 and 100 inclusive. */
		winRate?: number;
	};
	'lists.entries.create': {
		/** List ID */
		listId: number;
		/** The Company or Person to add to the List. Provide its `id`; the entity must exist and match the List's type (a Company ID for a company List, a Person ID for a person List). */
		entity: {
			/** The ID of the Company or Person. */
			id: number;
		};
		/** The internal Person ID to record as the List Entry's creator. Defaults to the authenticated user. Must be an internal Person in the same organization as the caller. */
		creatorId?: number;
		/** Field values to set on the new List Entry. Use it for the List's required Fields. It also accepts global Fields and association Fields. It does not accept a Field of another List. */
		fields?: Array<AffinityFieldsFieldUpdateInput>;
	};
	'lists.entries.delete': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
	};
	'lists.entries.get': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		/** Field IDs for which to return field data */
		fieldIds?: Array<string>;
		/** Field Types for which to return field data */
		fieldTypes?: Array<
			'enriched' | 'global' | 'list' | 'relationship-intelligence'
		>;
	};
	'lists.entries.list': {
		/** List ID */
		listId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Field IDs for which to return field data */
		fieldIds?: Array<string>;
		/** Field Types for which to return field data */
		fieldTypes?: Array<
			'enriched' | 'global' | 'list' | 'relationship-intelligence'
		>;
	};
	'lists.entries.listBySavedView': {
		/** List ID */
		listId: number;
		/** Saved view ID */
		viewId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.entries.listFieldValueChanges': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		/** Filter options */
		filter?: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.entries.search': {
		/** The ID of the List to search */
		listId: number;
		/** Specific field IDs for which to return field data on each List Entry. Cannot be used together with `fieldTypes` — use one or the other. Use `GET /v2/lists/{listId}/fields` to discover available field IDs. */
		fieldIds?: Array<string>;
		/** A category of fields for which to return field data on each List Entry. Cannot be used together with `fieldIds` — use one or the other. */
		fieldTypes?: Array<
			'enriched' | 'global' | 'list' | 'relationship-intelligence'
		>;
		/** Cursor for the next or previous page. */
		cursor?: string;
		/** Maximum number of List Entries to return per page */
		limit?: number;
		/** When `true`, includes the total count of matching List Entries in the pagination response. Adds additional query cost; use only when needed. */
		totalCount?: boolean;
		/** A tree of filter conditions to apply. Supports nested AND/OR grouping. Use the relevant fields endpoint for your resource type to discover available fields, their `valueType`, and supported operators. */
		filters?: AffinityFilterGroupInput;
		/** One or more sort criteria, applied in order. Supports up to 5 sort items. Use the relevant fields endpoint for your resource type to discover sortable fields. */
		sorts?: Array<AffinitySearchSortInput>;
		/** An optional keyword to match against field values. Results must satisfy both the search term AND any provided filters (intersection). Only one search object may be provided. The term is always matched against the entity name and primary identifier; providing `fieldIds` extends the search to… */
		search?: AffinitySearchTermInput;
	};
	'lists.entryFields.batchUpdate': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		operation: 'update-fields';
		updates: Array<{
			/** The field's unique identifier. */
			id: string;
			value?: AffinityFieldValueUpdateInput;
		}>;
	};
	'lists.entryFields.get': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		/** Field ID */
		fieldId: string;
	};
	'lists.entryFields.list': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		/** Field IDs for which to return field data */
		ids?: Array<string>;
		/** Field Types for which to return field data */
		types?: Array<'enriched' | 'global' | 'list' | 'relationship-intelligence'>;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.entryFields.listValues': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		/** Field ID */
		fieldId: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.entryFields.update': {
		/** List ID */
		listId: number;
		/** List Entry ID */
		listEntryId: number;
		/** Field ID */
		fieldId: string;
		value?: AffinityFieldValueUpdateInput;
	};
	'lists.fields.create': {
		/** List ID */
		listId: number;
		/** The field's name. Must be unique among the fields of the same entity type that are available in the same context. */
		name: string;
		/** A description of the field's purpose. */
		description?: string | null;
		/** The type of the data in this Field. The `-multi` variants create a multi-value field. Multi-value `number` fields are not supported. */
		valueType:
			| 'person'
			| 'person-multi'
			| 'company'
			| 'company-multi'
			| 'filterable-text'
			| 'filterable-text-multi'
			| 'number'
			| 'datetime'
			| 'location'
			| 'location-multi'
			| 'text'
			| 'ranked-dropdown'
			| 'dropdown'
			| 'dropdown-multi';
		/** Whether values for this field are required when creating an entity or List Entry. Defaults to `false`. */
		isRequired?: boolean;
	};
	'lists.fields.delete': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
	};
	'lists.fields.get': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
	};
	'lists.fields.list': {
		/** List ID */
		listId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
		/** Additional properties to include in the response */
		includes?: Array<'filterability' | 'sortability'>;
	};
	'lists.fields.update': {
		/** List ID */
		listId: number;
		/** Field ID */
		fieldId: string;
		/** The field's new name. Must be unique among the fields of the same entity type that are available in the same context. */
		name?: string;
		/** A description of the field's purpose. Pass `null` to clear an existing description. */
		description?: string | null;
		/** Whether a value for this field is required when creating an entity or List Entry. */
		isRequired?: boolean;
	};
	'lists.get': {
		/** List ID */
		listId: number;
	};
	'lists.list': {
		/** Case-insensitive substring match on List name. */
		term?: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.listRequiredFieldTriggers': {
		/** List ID */
		listId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Additional properties to include in the response */
		includes?: Array<'fields' | 'dropdownOption'>;
	};
	'lists.savedViews.get': {
		/** List ID */
		listId: number;
		/** Saved view ID */
		viewId: number;
	};
	'lists.savedViews.list': {
		/** List ID */
		listId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.savedViews.listColumns': {
		/** List ID */
		listId: number;
		/** Saved view ID */
		viewId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'lists.update': {
		/** List ID */
		listId: number;
		/** The name of the List */
		name?: string;
	};
	'meetings.create': {
		/** The timestamp of when the meeting starts. */
		startTime: string;
		/** The people who attended the meeting. Each item references a Person by id. */
		attendees: Array<{
			person: AffinityPersonReferenceInput;
		}>;
	};
	'meetings.get': {
		/** Meeting ID */
		meetingId: number;
	};
	'meetings.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'notes.create': {
		/** The note type. Must be `entities` to create a note attached to only entities. */
		type: 'entities' | 'interaction' | 'user-reply';
		content: AffinityNotesContentToBeSavedInput;
		/** The person to record as the note's creator. Defaults to the calling user when omitted, and must reference an active internal person in your organization. */
		creator?: AffinityPersonReferenceInput;
		/** The time to record as when the note was created. Set this to backfill historical notes with their original date. Defaults to the current time when omitted. */
		createdAt?: string;
		persons?: Array<AffinityPersonReferenceInput>;
		companies?: Array<AffinityCompanyReferenceInput>;
		opportunities?: Array<AffinityOpportunityReferenceInput>;
		permissions?: AffinityNotesPermissionsToBeSavedInput;
		/** The persons and teams to share the note with. Use `shares` only when `permissions.sharingType` is `shared`. Otherwise, `shares` returns `400 Bad Request`. */
		shares?: Array<AffinityNotesShareToBeSavedInput>;
		interaction?: AffinityNotesInteractionReferenceInput;
		parent?: AffinityNotesNoteReferenceInput;
	};
	'notes.delete': {
		/** The id of the Note to delete */
		noteId: number;
	};
	'notes.get': {
		/** The id of the Note */
		noteId: number;
		/** Additional properties to include in the response */
		includes?: Array<
			| 'companiesPreview'
			| 'personsPreview'
			| 'opportunitiesPreview'
			| 'repliesCount'
			| 'permissions'
			| 'sharesPreview'
		>;
	};
	'notes.list': {
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
		/** Additional properties to include in the response */
		includes?: Array<
			| 'companiesPreview'
			| 'personsPreview'
			| 'opportunitiesPreview'
			| 'repliesCount'
			| 'permissions'
			| 'sharesPreview'
		>;
	};
	'notes.listAttachedCompanies': {
		/** The id of the Note to get attached Companies */
		noteId: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'notes.listAttachedOpportunities': {
		/** The id of the Note to get attached Opportunities */
		noteId: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'notes.listAttachedPersons': {
		/** The id of the Note to get attached Persons */
		noteId: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'notes.listReplies': {
		/** Note ID */
		noteId: number;
		/** Filter options */
		filter?: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'notes.listShares': {
		/** The id of the Note to get the persons and teams for */
		noteId: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'notes.search': {
		/** Additional properties to include in the response */
		includes?: Array<
			| 'note.companiesPreview'
			| 'note.personsPreview'
			| 'note.opportunitiesPreview'
		>;
		/** The search query. Returns up to `limit` notes ordered by relevance. Prompts with no strong matches may still return low-relevance results. */
		prompt: string;
		/** Limit search to these specific notes. Omit for org-wide search. */
		noteIds?: Array<number>;
		/** Maximum number of notes to return. */
		limit?: number;
		/** Restrict search to notes associated with this company. */
		companyId?: number;
		/** Also search notes on the company's external people and on its opportunities. Defaults to `false`. Requires `companyId` when `true`. */
		searchRelatedEntities?: boolean;
	};
	'notes.update': {
		/** The id of the Note to update */
		noteId: number;
		/** If provided, replaces the note's content. Subject to the same HTML restrictions as creation. */
		content?: AffinityNotesContentToBeSavedInput;
		/** Persons attached to the note. Each item references a Person by id. Only valid for root notes. */
		persons?: Array<AffinityPersonReferenceInput>;
		/** Companies attached to the note. Each item references a Company by id. Only valid for root notes. */
		companies?: Array<AffinityCompanyReferenceInput>;
		/** Opportunities attached to the note. Each item references an Opportunity by id. Only valid for root notes. */
		opportunities?: Array<AffinityOpportunityReferenceInput>;
		/** If provided, replaces how the note is shared within your organization. For example, if a note that is shared with persons and teams changes to `private`, those persons and teams can no longer read it. A reply has the sharing of the note that it replies to. A note on a manually logged meeting, a… */
		permissions?: AffinityNotesPermissionsToBeSavedInput;
		/** If provided, replaces the persons and teams that the note is shared with. The same request must set `permissions.sharingType` to `shared`, even if the note is already shared. Otherwise, `shares` returns `400 Bad Request`. On an email note, `shares` returns a `400 Bad Request` error whose `param`… */
		shares?: Array<AffinityNotesShareToBeSavedInput>;
	};
	'opportunities.create': {
		/** The name of the opportunity. It must be unique on the list. */
		name: string;
		/** The ID of the opportunity list that the opportunity is added to. */
		listId: number;
		/** Whether to create a restricted opportunity. */
		isRestricted?: boolean;
		/** Field values to set on the new Opportunity's List Entry. Use it for the List's required Fields. */
		fields?: Array<AffinityFieldsFieldUpdateInput>;
	};
	'opportunities.delete': {
		/** Opportunity ID */
		opportunityId: number;
	};
	'opportunities.get': {
		/** Opportunity ID */
		opportunityId: number;
	};
	'opportunities.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Opportunity IDs */
		ids?: Array<number>;
	};
	'opportunities.listNotes': {
		/** Opportunity ID */
		opportunityId: number;
		/** Filter options */
		filter?: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'opportunities.update': {
		/** Opportunity ID */
		opportunityId: number;
		/** The name of the opportunity. */
		name?: string;
		/** Set to `true` to restrict the opportunity. Only `true` is allowed, because a restricted opportunity cannot be made unrestricted. A `false` value returns a `400` validation error. */
		isRestricted?: true;
	};
	'personMerges.create': {
		/** The ID of the person profile that will be kept after the merge. All data from the duplicate person will be merged into this person. */
		primaryPersonId: number;
		/** The ID of the person profile that will be merged and then deleted. All data from this person will be transferred to the primary person. */
		duplicatePersonId: number;
	};
	'personMerges.get': {
		/** Person merge ID */
		mergeId: number;
	};
	'personMerges.getTask': {
		/** Person merge task ID */
		taskId: string;
	};
	'personMerges.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter person merges using Affinity Filtering Language */
		filter?: string;
	};
	'personMerges.listTasks': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter tasks using Affinity Filtering Language */
		filter?: string;
	};
	'persons.create': {
		/** The person's first name. */
		firstName: string;
		/** The person's last name. */
		lastName: string | null;
		/** The person's primary email address. */
		primaryEmailAddress: string | null;
		/** All of the person's email addresses. If not provided, defaults to [{primaryEmailAddress}] */
		emailAddresses?: Array<string>;
		/** Field-value updates to apply to the newly created Person. */
		fields?: Array<AffinityFieldsFieldUpdateInput>;
	};
	'persons.delete': {
		/** Person ID */
		personId: number;
	};
	'persons.fieldValues.batchUpdate': {
		/** Person ID */
		personId: number;
		operation: 'update-fields';
		updates: Array<AffinityFieldsFieldUpdateInput>;
	};
	'persons.fieldValues.get': {
		/** Person ID */
		personId: number;
		/** Field ID */
		fieldId: string;
	};
	'persons.fieldValues.list': {
		/** Person ID */
		personId: number;
		/** Field IDs for which to return field data */
		ids?: Array<string>;
		/** Field Types for which to return field data */
		types?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'persons.fieldValues.listValues': {
		/** Person ID */
		personId: number;
		/** Field ID */
		fieldId: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'persons.fieldValues.update': {
		/** Person ID */
		personId: number;
		/** Field ID */
		fieldId: string;
		value?: AffinityFieldValueUpdateInput;
	};
	'persons.fields.create': {
		/** The field's name. Must be unique among the fields of the same entity type that are available in the same context. */
		name: string;
		/** A description of the field's purpose. */
		description?: string | null;
		/** The type of the data in this Field. The `-multi` variants create a multi-value field. Multi-value `number` fields are not supported. */
		valueType:
			| 'person'
			| 'person-multi'
			| 'company'
			| 'company-multi'
			| 'filterable-text'
			| 'filterable-text-multi'
			| 'number'
			| 'datetime'
			| 'location'
			| 'location-multi'
			| 'text'
			| 'ranked-dropdown'
			| 'dropdown'
			| 'dropdown-multi';
		/** Whether values for this field are required when creating an entity or List Entry. Defaults to `false`. */
		isRequired?: boolean;
	};
	'persons.fields.delete': {
		/** Field ID */
		fieldId: string;
	};
	'persons.fields.get': {
		/** Field ID */
		fieldId: string;
	};
	'persons.fields.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
		/** Additional properties to include in the response */
		includes?: Array<'filterability' | 'sortability'>;
	};
	'persons.fields.listDropdownOptions': {
		/** Field ID */
		fieldId: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'persons.fields.update': {
		/** Field ID */
		fieldId: string;
		/** The field's new name. Must be unique among the fields of the same entity type that are available in the same context. */
		name?: string;
		/** A description of the field's purpose. Pass `null` to clear an existing description. */
		description?: string | null;
		/** Whether a value for this field is required when creating an entity or List Entry. */
		isRequired?: boolean;
	};
	'persons.get': {
		/** Person ID */
		personId: number;
		/** Field IDs for which to return field data */
		fieldIds?: Array<string>;
		/** Field Types for which to return field data */
		fieldTypes?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
		/** Additional properties to include in the response */
		includes?: Array<'introductionSummary'>;
	};
	'persons.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** People IDs */
		ids?: Array<number>;
		/** Field IDs for which to return field data */
		fieldIds?: Array<string>;
		/** Field Types for which to return field data */
		fieldTypes?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
		/** Additional properties to include in the response */
		includes?: Array<'introductionSummary'>;
	};
	'persons.listDuplicateSuggestions': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** When `true`, include the total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Free-text search term to filter suggestions by the person's first name */
		term?: string;
		/** Filter person duplicate suggestions using Affinity Filtering Language */
		filter?: string;
		/** Properties to order the results by. Prefix with `-` for descending order. Repeat the parameter to order by multiple properties. */
		orderBy?: Array<'name' | '-name' | 'createdAt' | '-createdAt'>;
	};
	'persons.listListEntries': {
		/** Persons ID */
		personId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'persons.listLists': {
		/** Persons ID */
		personId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
	};
	'persons.listNotes': {
		/** Persons ID */
		personId: number;
		/** Filter options */
		filter?: string;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'persons.listRelationships': {
		/** Person ID */
		personId: number;
		/** Filter options */
		filter?: string;
		/** Properties to sort by. Defaults to `-interactionScore`. Prefix with `-` for descending order. */
		orderBy?: Array<'interactionScore' | '-interactionScore'>;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'persons.search': {
		/** Specific field IDs for which to return field data on each Person. Cannot be used together with `fieldTypes`; use one or the other. Use `GET /v2/persons/fields` to discover available field IDs. */
		fieldIds?: Array<string>;
		/** A category of fields for which to return field data on each Person. Cannot be used together with `fieldIds`; use one or the other. */
		fieldTypes?: Array<'enriched' | 'global' | 'relationship-intelligence'>;
		/** Cursor for the next or previous page. */
		cursor?: string;
		/** Maximum number of Persons to return per page. */
		limit?: number;
		/** When `true`, includes the total count of matching Persons in the pagination response. Adds additional query cost; use only when needed. */
		totalCount?: boolean;
		/** A tree of filter conditions to apply. Supports nested AND/OR grouping. Use the relevant fields endpoint for your resource type to discover available fields, their `valueType`, and supported operators. */
		filters?: AffinityFilterGroupInput;
		/** One or more sort criteria, applied in order. Supports up to 5 sort items. Use the relevant fields endpoint for your resource type to discover sortable fields. */
		sorts?: Array<AffinitySearchSortInput>;
		/** An optional keyword to match against field values. Results must satisfy both the search term AND any provided filters (intersection). Only one search object may be provided. The term is always matched against the entity name and primary identifier; providing `fieldIds` extends the search to… */
		search?: AffinitySearchTermInput;
		/** Include potential contacts, people the requesting user's organization has an inferred connection to but has not added to the CRM. Potential contacts are excluded by default. */
		searchPotentialContacts?: boolean;
	};
	'persons.update': {
		/** Person ID */
		personId: number;
		/** The person's first name. */
		firstName?: string;
		/** The person's last name. */
		lastName?: string | null;
		/** The person's primary email address. */
		primaryEmailAddress?: string | null;
		/** All of the person's email addresses. */
		emailAddresses?: Array<string>;
		/** Field-value updates to apply. Only the entries listed here are changed; any field omitted from this array keeps its current value. */
		fields?: Array<AffinityFieldsFieldUpdateInput>;
	};
	'rateLimit.get': Record<string, never>;
	'reminders.create': {
		/** The person responsible for the reminder. Must reference an internal user. */
		owner: AffinityPersonReferenceInput;
		/** Free-form text attached to the reminder. */
		content?: string | null;
		/** The entity the reminder is attached to. Exactly one of `company`, `person`, or `opportunity` can be tagged on a reminder — the variant is selected by the `type` discriminator. */
		entity:
			| AffinityRemindersTaggedCompanyInput
			| AffinityRemindersTaggedPersonInput
			| AffinityRemindersTaggedOpportunityInput;
		/** Discriminator. Always `one-time` for this variant. */
		type: 'one-time' | 'recurring';
		dueDate?: string;
		/** Recurrence configuration. */
		recurrence?: {
			/** The interaction that resets a recurring reminder's clock. `interaction` covers both emails and calendar events. */
			resetTrigger: 'interaction' | 'email' | 'event';
			/** Number of days between successive due dates. */
			periodDays: number;
		};
	};
	'reminders.delete': {
		/** Reminder ID */
		reminderId: number;
	};
	'reminders.get': {
		/** Reminder ID */
		reminderId: number;
	};
	'reminders.list': {
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'reminders.update': {
		/** Reminder ID */
		reminderId: number;
		/** Free-form note attached to the reminder. Send `null` to clear. */
		content?: string | null;
		/** New due date for the reminder. Must be on or after 2000-01-01 and before 9999-01-01. */
		dueDate?: string;
		/** The new owner of the reminder. Must reference an internal user. */
		owner?: {
			id: number;
		};
		/** Set a value to mark the reminder complete. Send `null` to mark it incomplete (one-time reminders only). `completer` is populated from the API key's owning user. */
		completedAt?: string | null;
		/** Update recurrence configuration. Only valid when the reminder's existing `type` is `recurring`. Send only the fields you want to change. */
		recurrence?: {
			/** The interaction that resets a recurring reminder's clock. `interaction` covers both emails and calendar events. */
			resetTrigger?: 'interaction' | 'email' | 'event';
			/** Number of days between successive due dates. */
			periodDays?: number;
		};
	};
	'semanticSearch.run': {
		/** The search prompt to apply. */
		prompt: string;
		/** Number of items to include in the response. */
		limit?: number;
		/** The type of entity to search for. */
		entityType?: 'companies';
		/** The IDs of the lists to filter results by. */
		listIds?: Array<number>;
	};
	'suggestedFieldUpdates.decide': {
		/** Suggested field update set ID */
		suggestedFieldUpdateId: string;
		/** The operation to perform */
		operation: 'apply-suggested-field-updates' | 'dismiss';
		/** One decision for each `pending` suggestion. A suggestion can appear only once. */
		decisions?: Array<{
			/** The suggestion's unique identifier */
			id: string;
			/** Whether to accept or reject the suggestion */
			status: 'accepted' | 'rejected';
			/** The value to write instead of the suggested value. Only allowed when `status` is `accepted`. When omitted, the suggested value is written. For a multi-value field the value is merged into the field: the items it adds to the suggestion's `currentValue` are appended to the value the field holds,… */
			acceptedValue?: AffinityFieldValueUpdateInput;
		}>;
	};
	'suggestedFieldUpdates.generate': {
		subject: AffinitySuggestedFieldUpdateSubjectInput;
	};
	'suggestedFieldUpdates.get': {
		/** Suggested field update set ID */
		suggestedFieldUpdateId: string;
	};
	'suggestedFieldUpdates.getTask': {
		/** Suggested field update task ID */
		taskId: string;
	};
	'suggestedFieldUpdates.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter sets using Affinity Filtering Language */
		filter?: string;
	};
	'suggestedFieldUpdates.listTasks': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter tasks using Affinity Filtering Language */
		filter?: string;
	};
	'teams.get': {
		/** Team ID */
		teamId: number;
		/** Additional properties to include in the response. */
		includes?: Array<'membersPreview' | 'accessibleListsPreview'>;
	};
	'teams.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Affinity Filter Language expression. See description for filterable properties. */
		filter?: string;
		/** Sort order. Prefix with `-` for descending. Defaults to `name` ascending. */
		orderBy?: Array<'name' | '-name' | 'createdAt' | '-createdAt'>;
		/** Additional properties to include in the response. */
		includes?: Array<'membersPreview' | 'accessibleListsPreview'>;
	};
	'teams.listAccessibleLists': {
		/** Team ID */
		teamId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'teams.listMembers': {
		/** Team ID */
		teamId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'transcripts.delete': {
		/** The id of the Transcript to delete */
		transcriptId: number;
	};
	'transcripts.get': {
		/** The id of the Transcript */
		transcriptId: number;
	};
	'transcripts.list': {
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'transcripts.listFragments': {
		/** The id of the Transcript */
		transcriptId: number;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
	};
	'users.get': {
		/** User ID */
		userId: number;
	};
	'users.list': {
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Case-insensitive search across first name, last name, and primary email address. Returns users matching the term as a substring. */
		term?: string;
		/** Filter options */
		filter?: string;
	};
	'webhooks.create': {
		/** The URL event payloads are delivered to. Must be unique within the organization. */
		url: string;
		/** The event types the webhook receives. An empty array subscribes the webhook to all event types. */
		subscriptions: Array<AffinityWebhooksSubscriptionTypeInput>;
	};
	'webhooks.delete': {
		/** Webhook ID */
		webhookId: number;
	};
	'webhooks.get': {
		/** Webhook ID */
		webhookId: number;
	};
	'webhooks.list': {
		/** Include total count of the collection in the pagination response */
		totalCount?: boolean;
		/** Cursor for the next or previous page */
		cursor?: string;
		/** Number of items to include in the page */
		limit?: number;
		/** Filter options */
		filter?: string;
	};
	'webhooks.update': {
		/** Webhook ID */
		webhookId: number;
		/** New delivery URL for the webhook. Must be unique within the organization. */
		url?: string;
		/** New set of event types the webhook receives. An empty array subscribes the webhook to all event types. */
		subscriptions?: Array<AffinityWebhooksSubscriptionTypeInput>;
		/** Set to `disabled` to pause event delivery, or `active` to resume it. */
		status?: 'active' | 'disabled';
	};
};

export type AffinityOperationOutputs = {
	'auth.getCurrentUser': AffinityWhoAmI;
	'calls.create': AffinityInteractionsCall;
	'calls.list': AffinityInteractionsCallPaged;
	'chatMessages.create': AffinityInteractionsChatMessage;
	'chatMessages.list': AffinityInteractionsChatMessagePaged;
	'companies.create': AffinityCompany;
	'companies.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'companies.fieldValues.batchUpdate': AffinityCompanyBatchOperationResponse;
	'companies.fieldValues.get': AffinityField;
	'companies.fieldValues.list': AffinityFieldPaged;
	'companies.fieldValues.listValues': AffinityFieldValuesPaged;
	'companies.fieldValues.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'companies.fields.create': AffinityFieldMetadata;
	'companies.fields.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'companies.fields.get': AffinityFieldMetadata;
	'companies.fields.list': AffinityFieldMetadataPaged;
	'companies.fields.listDropdownOptions': AffinityDropdownOptionPaged;
	'companies.fields.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'companies.get': AffinityCompany;
	'companies.list': AffinityCompanyPaged;
	'companies.listDuplicateSuggestions': AffinityCompanyDuplicateSuggestionPaged;
	'companies.listListEntries': AffinityListEntryPaged;
	'companies.listLists': AffinityListPaged;
	'companies.listNotes': AffinityNotesNotesPaged;
	'companies.listRelationships': AffinityRelationshipsPaged;
	'companies.search': AffinityCompanyPaged;
	'companyMerges.create': AffinityCompanyMergeResponse;
	'companyMerges.get': AffinityCompanyMergeState;
	'companyMerges.getTask': AffinityCompanyMergeTask;
	'companyMerges.list': AffinityCompanyMergeStatePaged;
	'companyMerges.listTasks': AffinityCompanyMergeTaskPaged;
	'emails.list': AffinityInteractionsEmailPaged;
	'feedback.send': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'fieldValueChanges.list': AffinityFieldValueChangesFieldValueChangePaged;
	'files.get': AffinityFilesFile;
	'files.list': AffinityFilesFileSummaryPaged;
	'files.search': AffinityFilesKeywordSearchResult;
	'files.upload': AffinityFilesFile;
	'inferredConnections.listCoworkers': AffinityCoworkerConnectionGroupsPaged;
	'inferredConnections.listInvestorExecutives': AffinityInvestorExecutiveConnectionGroupsPaged;
	'introPaths.list': AffinityIntroPathsPaged;
	'lists.create': AffinityListWithType;
	'lists.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.dropdownOptions.create': AffinityDropdownOption;
	'lists.dropdownOptions.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.dropdownOptions.get': AffinityDropdownOption;
	'lists.dropdownOptions.list': AffinityDropdownOptionPaged;
	'lists.dropdownOptions.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.entries.create': AffinityListEntryWithEntity;
	'lists.entries.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.entries.get': AffinityListEntryWithEntity;
	'lists.entries.list': AffinityListEntryWithEntityPaged;
	'lists.entries.listBySavedView': AffinityListEntryWithEntityPaged;
	'lists.entries.listFieldValueChanges': AffinityFieldValueChangesFieldValueChangePaged;
	'lists.entries.search': AffinityListEntryWithEntityPaged;
	'lists.entryFields.batchUpdate': AffinityListEntryBatchOperationResponse;
	'lists.entryFields.get': AffinityField;
	'lists.entryFields.list': AffinityFieldPaged;
	'lists.entryFields.listValues': AffinityFieldValuesPaged;
	'lists.entryFields.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.fields.create': AffinityFieldMetadata;
	'lists.fields.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.fields.get': AffinityFieldMetadata;
	'lists.fields.list': AffinityFieldMetadataPaged;
	'lists.fields.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'lists.get': AffinityListWithType;
	'lists.list': AffinityListWithTypePaged;
	'lists.listRequiredFieldTriggers': AffinityRequiredFieldsTriggerPaged;
	'lists.savedViews.get': AffinitySavedView;
	'lists.savedViews.list': AffinitySavedViewPaged;
	'lists.savedViews.listColumns': AffinitySavedViewColumnPaged;
	'lists.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'meetings.create': AffinityInteractionsMeeting;
	'meetings.get': AffinityInteractionsMeeting;
	'meetings.list': AffinityInteractionsMeetingPaged;
	'notes.create': AffinityNotesNote;
	'notes.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'notes.get': AffinityNotesNote;
	'notes.list': AffinityNotesNotesPaged;
	'notes.listAttachedCompanies': AffinityCompanyDataPaged;
	'notes.listAttachedOpportunities': AffinityOpportunityPaged;
	'notes.listAttachedPersons': AffinityPersonDataPaged;
	'notes.listReplies': AffinityNotesRepliesPaged;
	'notes.listShares': AffinityNotesSharePaged;
	'notes.search': AffinityNotesKeywordSearchResult;
	'notes.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.create': AffinityOpportunity;
	'opportunities.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.get': AffinityOpportunity;
	'opportunities.list': AffinityOpportunityPaged;
	'opportunities.listNotes': AffinityNotesNotesPaged;
	'opportunities.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'personMerges.create': AffinityPersonMergeResponse;
	'personMerges.get': AffinityPersonMergeState;
	'personMerges.getTask': AffinityPersonMergeTask;
	'personMerges.list': AffinityPersonMergeStatePaged;
	'personMerges.listTasks': AffinityPersonMergeTaskPaged;
	'persons.create': AffinityPerson;
	'persons.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'persons.fieldValues.batchUpdate': AffinityPersonBatchOperationResponse;
	'persons.fieldValues.get': AffinityField;
	'persons.fieldValues.list': AffinityFieldPaged;
	'persons.fieldValues.listValues': AffinityFieldValuesPaged;
	'persons.fieldValues.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'persons.fields.create': AffinityFieldMetadata;
	'persons.fields.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'persons.fields.get': AffinityFieldMetadata;
	'persons.fields.list': AffinityFieldMetadataPaged;
	'persons.fields.listDropdownOptions': AffinityDropdownOptionPaged;
	'persons.fields.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'persons.get': AffinityPerson;
	'persons.list': AffinityPersonPaged;
	'persons.listDuplicateSuggestions': AffinityPersonDuplicateSuggestionPaged;
	'persons.listListEntries': AffinityListEntryPaged;
	'persons.listLists': AffinityListPaged;
	'persons.listNotes': AffinityNotesNotesPaged;
	'persons.listRelationships': AffinityRelationshipsPaged;
	'persons.search': AffinityPersonPaged;
	'persons.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'rateLimit.get': AffinityRateLimit;
	'reminders.create': AffinityRemindersReminder;
	'reminders.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'reminders.get': AffinityRemindersReminder;
	'reminders.list': AffinityRemindersReminderPaged;
	'reminders.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'semanticSearch.run': AffinitySemanticSearchResult;
	'suggestedFieldUpdates.decide': AffinitySuggestedFieldUpdateBatchOperationResponse;
	'suggestedFieldUpdates.generate': AffinitySuggestedFieldUpdateResponse;
	'suggestedFieldUpdates.get': AffinitySuggestedFieldUpdate;
	'suggestedFieldUpdates.getTask': AffinitySuggestedFieldUpdateTask;
	'suggestedFieldUpdates.list': AffinitySuggestedFieldUpdatePaged;
	'suggestedFieldUpdates.listTasks': AffinitySuggestedFieldUpdateTaskPaged;
	'teams.get': AffinityTeam;
	'teams.list': AffinityTeamPaged;
	'teams.listAccessibleLists': AffinityTeamAccessibleListsPaged;
	'teams.listMembers': AffinityTeamMemberPaged;
	'transcripts.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'transcripts.get': AffinityTranscriptsTranscript;
	'transcripts.list': AffinityTranscriptsTranscriptPaged;
	'transcripts.listFragments': AffinityTranscriptsFragmentPaged;
	'users.get': AffinityUserData;
	'users.list': AffinityUserDataPaged;
	'webhooks.create': AffinityWebhooksWebhook;
	'webhooks.delete': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': AffinityWebhooksWebhook;
	'webhooks.list': AffinityWebhooksWebhookPaged;
	'webhooks.update': {
		/** Affinity accepted the call; it answered with no body. */
		success: true;
	};
};
