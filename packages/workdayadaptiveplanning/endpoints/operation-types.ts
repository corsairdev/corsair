// Generated from WorkdayAdaptivePlanning's OpenAPI spec (https://doc.workday.com/adaptive-planning/en-us/workday-adaptive-planning-documentation/integration/api-methods-xml-/brk1623709249507.html,
// fetched 2026-12-11); workdayadaptiveplanning-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type WorkdayAdaptivePlanningJsonValue =
	| null
	| boolean
	| number
	| string
	| WorkdayAdaptivePlanningJsonValue[]
	| { [key: string]: WorkdayAdaptivePlanningJsonValue | undefined };

export const WORKDAYADAPTIVEPLANNING_OPERATION_IDS = [
	'accounts.create',
	'accounts.list',
	'data.export',
	'data.exportModeledSheet',
	'dimensions.create',
	'dimensions.createValue',
	'dimensions.list',
	'dimensions.listFamilies',
	'levels.create',
	'levels.list',
	'model.getCalendar',
	'model.getTime',
	'model.getTransactionDefinition',
	'model.listAttributes',
	'model.listCurrencies',
	'model.listInstances',
	'model.listLocales',
	'sheets.getDefinition',
	'sheets.list',
	'versions.list',
] as const;

export type WorkdayAdaptivePlanningOperationId =
	(typeof WORKDAYADAPTIVEPLANNING_OPERATION_IDS)[number];

export type WorkdayAdaptivePlanningOperationInputs = {
	'accounts.create': {
		/** A numeric Workday Adaptive Planning identifier. */
		parentId: number;
		/** The configured name in Workday Adaptive Planning. */
		name: string;
		/** The configured internal code in Workday Adaptive Planning. */
		code: string;
		/** Create a group account. */
		isGroup: boolean;
		/** A description of the model resource. */
		description?: string;
		/** The short label displayed in the model. */
		shortName?: string;
		/** The configured internal code in Workday Adaptive Planning. */
		exchangeRateType?: string;
		attributes?: Array<{
			/** A numeric Workday Adaptive Planning identifier. */
			attributeId: number;
			/** A numeric Workday Adaptive Planning identifier. */
			valueId: number;
		}>;
	};
	'accounts.list': {
		/** The plan or actuals version name. */
		versionName?: string;
		/** A numeric Workday Adaptive Planning identifier. */
		sheetId?: number;
	};
	'data.export': {
		/** The plan or actuals version name. */
		versionName: string;
		/** Use the provider streaming response format. */
		stream?: boolean;
		/** Beginning of the time span, using a configured time code. */
		start?: string;
		/** End of the time span, using a configured time code. */
		end?: string;
		accounts?: Array<{
			/** The configured internal code in Workday Adaptive Planning. */
			code: string;
			/** Match assumption accounts. */
			isAssumption?: boolean;
			/** Include descendant accounts. */
			includeDescendants?: boolean;
		}>;
		levels?: Array<{
			/** The configured name in Workday Adaptive Planning. */
			name: string;
			/** Include level descendants. */
			includeDescendants?: boolean;
			/** Include rollup values. */
			isRollup?: boolean;
		}>;
	};
	'data.exportModeledSheet': {
		/** The plan or actuals version name. */
		versionName: string;
		/** The configured name in Workday Adaptive Planning. */
		sheetName: string;
		/** A numeric Workday Adaptive Planning identifier. */
		jobNumber?: number;
		/** A numeric Workday Adaptive Planning identifier. */
		pageNumber?: number;
		/** Beginning of the time span. */
		start?: string;
		/** End of the time span. */
		end?: string;
		levels?: Array<{
			/** The configured name in Workday Adaptive Planning. */
			name: string;
			/** Include level descendants. */
			includeDescendants?: boolean;
			/** Include rollup values. */
			isRollup?: boolean;
		}>;
	};
	'dimensions.create': {
		/** The configured name in Workday Adaptive Planning. */
		name: string;
		/** The short label displayed in the model. */
		shortName?: string;
	};
	'dimensions.createValue': {
		/** A numeric Workday Adaptive Planning identifier. */
		dimensionId: number;
		/** The configured name in Workday Adaptive Planning. */
		name: string;
		/** A description of the model resource. */
		description?: string;
		/** The short label displayed in the model. */
		shortName?: string;
		attributes?: Array<{
			/** A numeric Workday Adaptive Planning identifier. */
			attributeId: number;
			/** A numeric Workday Adaptive Planning identifier. */
			valueId: number;
		}>;
	};
	'dimensions.list': {
		/** The plan or actuals version name. */
		versionName?: string;
		dimensionIds?: Array<number>;
		/** Include dimension value records. */
		dimensionValues?: boolean;
	};
	'dimensions.listFamilies': Record<string, never>;
	'levels.create': {
		/** A numeric Workday Adaptive Planning identifier. */
		parentId: number;
		/** The configured name in Workday Adaptive Planning. */
		name: string;
		/** The short label displayed in the model. */
		shortName?: string;
		attributes?: Array<{
			/** A numeric Workday Adaptive Planning identifier. */
			attributeId: number;
			/** A numeric Workday Adaptive Planning identifier. */
			valueId: number;
		}>;
	};
	'levels.list': {
		/** The plan or actuals version ID. */
		versionId?: number;
		/** Include otherwise inaccessible member values if the user has permission. */
		inaccessibleValues?: boolean;
		/** A numeric Workday Adaptive Planning identifier. */
		sheetId?: number;
	};
	'model.getCalendar': Record<string, never>;
	'model.getTime': {
		/** Include labels for all locales. */
		includeAllLocales?: boolean;
		/** Include time metadata for legacy clients. */
		includeLegacyInformation?: boolean;
	};
	'model.getTransactionDefinition': Record<string, never>;
	'model.listAttributes': Record<string, never>;
	'model.listCurrencies': Record<string, never>;
	'model.listInstances': {
		/** Limit the results to instances accessible to the user. */
		accessibleInstances?: boolean;
	};
	'model.listLocales': Record<string, never>;
	'sheets.getDefinition': {
		/** A numeric Workday Adaptive Planning identifier. */
		sheetId: number;
		/** The sheet definition type. */
		kind: 'modeled' | 'cube';
	};
	'sheets.list': Record<string, never>;
	'versions.list': Record<string, never>;
};

export type WorkdayAdaptivePlanningOperationOutputs = {
	'accounts.create': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'accounts.list': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'data.export': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'data.exportModeledSheet': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'dimensions.create': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'dimensions.createValue': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'dimensions.list': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'dimensions.listFamilies': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'levels.create': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'levels.list': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.getCalendar': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.getTime': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.getTransactionDefinition': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.listAttributes': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.listCurrencies': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.listInstances': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'model.listLocales': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'sheets.getDefinition': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'sheets.list': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
	'versions.list': {
		success?: boolean | null;
		status?: number | null;
		/** Provider output as parsed XML or CSV text. */
		output?: WorkdayAdaptivePlanningJsonValue | null;
		/** Provider warning details. */
		messages?: WorkdayAdaptivePlanningJsonValue | null;
		rowCountSent?: number | null;
	};
};
