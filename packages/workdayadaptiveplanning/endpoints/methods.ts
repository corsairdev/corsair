import type { WorkdayAdaptivePlanningOperationId } from './operation-types';

export const methods = {
	'accounts.list': 'exportAccounts',
	'accounts.create': 'createAccount',
	'model.listCurrencies': 'exportActiveCurrencies',
	'model.listAttributes': 'exportAttributes',
	'model.getCalendar': 'exportCalendar',
	'dimensions.list': 'exportDimensions',
	'dimensions.listFamilies': 'exportDimensionFamilies',
	'dimensions.create': 'createDimension',
	'dimensions.createValue': 'createDimensionValue',
	'model.listInstances': 'exportInstances',
	'levels.list': 'exportLevels',
	'levels.create': 'createLevel',
	'model.listLocales': 'exportLocales',
	'sheets.list': 'exportSheets',
	'sheets.getDefinition': 'exportSheetDefinition',
	'model.getTime': 'exportTime',
	'model.getTransactionDefinition': 'exportTransactionDefinition',
	'versions.list': 'exportVersions',
	'data.export': 'exportData',
	'data.exportModeledSheet': 'exportConfigurableModelData',
} as const satisfies Record<WorkdayAdaptivePlanningOperationId, string>;
