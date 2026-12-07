// Generated with endpoints/operation-types.ts from the ZohoSheet API reference:
// one entry per operation in zohosheet-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohosheetSchemaEntry } from './openapi-schema';
import { createZohoSheetOperation as op } from './operations';

export const zohosheetEndpointsNested = {
	cells: {
		content: {
			get: op('cells.content.get'),
			set: op('cells.content.set'),
		},
		note: {
			set: op('cells.note.set'),
		},
		search: op('cells.search'),
		setContentToMultipleCells: op('cells.setContentToMultipleCells'),
	},
	charts: {
		clone: op('charts.clone'),
		delete: op('charts.delete'),
		export: op('charts.export'),
		insert: op('charts.insert'),
		list: op('charts.list'),
		move: op('charts.move'),
		publish: op('charts.publish'),
		unpublish: op('charts.unpublish'),
		update: op('charts.update'),
	},
	columns: {
		delete: op('columns.delete'),
		insert: op('columns.insert'),
	},
	lock: {
		worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks: op(
			'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks',
		),
	},
	merge: {
		andEmailAsAttachment: op('merge.andEmailAsAttachment'),
		andSave: op('merge.andSave'),
	},
	mergeTemplates: {
		list: op('mergeTemplates.list'),
	},
	namedRanges: {
		content: {
			get: op('namedRanges.content.get'),
		},
		create: op('namedRanges.create'),
		delete: op('namedRanges.delete'),
		list: op('namedRanges.list'),
		update: op('namedRanges.update'),
	},
	pivotCharts: {
		create: op('pivotCharts.create'),
		delete: op('pivotCharts.delete'),
		list: op('pivotCharts.list'),
		update: op('pivotCharts.update'),
	},
	pivotTables: {
		copy: op('pivotTables.copy'),
		create: op('pivotTables.create'),
		delete: op('pivotTables.delete'),
		editPivotTable: op('pivotTables.editPivotTable'),
		filterPivotTable: op('pivotTables.filterPivotTable'),
		getPivotData: op('pivotTables.getPivotData'),
		list: op('pivotTables.list'),
		movePivotTable: op('pivotTables.movePivotTable'),
		refreshPivotTable: op('pivotTables.refreshPivotTable'),
		sortPivotTable: op('pivotTables.sortPivotTable'),
	},
	ranges: {
		address: {
			get: op('ranges.address.get'),
		},
		apiChangeImageFitOptionsCellImages: op(
			'ranges.apiChangeImageFitOptionsCellImages',
		),
		cells: {
			deleteMany: op('ranges.cells.deleteMany'),
		},
		clear: op('ranges.clear'),
		content: {
			clear: op('ranges.content.clear'),
			get: op('ranges.content.get'),
		},
		fillCellsBasedOnSource: op('ranges.fillCellsBasedOnSource'),
		format: {
			set: op('ranges.format.set'),
		},
		index: {
			get: op('ranges.index.get'),
		},
		insertCells: op('ranges.insertCells'),
		note: {
			clear: op('ranges.note.clear'),
		},
	},
	recalculate: {
		formulaCellsWorkbook: op('recalculate.formulaCellsWorkbook'),
	},
	records: {
		createMany: op('records.createMany'),
		insertOneOrMoreColumnHeadersWorksheet: op(
			'records.insertOneOrMoreColumnHeadersWorksheet',
		),
		list: op('records.list'),
		updateMany: op('records.updateMany'),
	},
	replace: {
		searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn: op(
			'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn',
		),
	},
	rows: {
		content: {
			set: op('rows.content.set'),
		},
		delete: op('rows.delete'),
		insert: op('rows.insert'),
	},
	tables: {
		columns: {
			deleteMany: op('tables.columns.deleteMany'),
		},
		create: op('tables.create'),
		insertNewColumns: op('tables.insertNewColumns'),
		list: op('tables.list'),
		records: {
			add: op('tables.records.add'),
			deleteMany: op('tables.records.deleteMany'),
			fetch: op('tables.records.fetch'),
			update: op('tables.records.update'),
		},
		removeFromWorkbook: op('tables.removeFromWorkbook'),
		renameHeaders: op('tables.renameHeaders'),
	},
	templates: {
		list: op('templates.list'),
	},
	unlock: {
		worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks: op(
			'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks',
		),
	},
	workbooks: {
		copy: op('workbooks.copy'),
		create: op('workbooks.create'),
		createFromTemplate: op('workbooks.createFromTemplate'),
		deleteMany: op('workbooks.deleteMany'),
		download: op('workbooks.download'),
		getDetailsMergeJob: op('workbooks.getDetailsMergeJob'),
		images: {
			insert: op('workbooks.images.insert'),
		},
		list: op('workbooks.list'),
		mergeFields: {
			list: op('workbooks.mergeFields.list'),
		},
		mergeJobs: {
			list: op('workbooks.mergeJobs.list'),
		},
		publish: op('workbooks.publish'),
		removePublishFromWorksheetOrRangeWorksheet: op(
			'workbooks.removePublishFromWorksheetOrRangeWorksheet',
		),
		restore: op('workbooks.restore'),
		share: op('workbooks.share'),
		trash: op('workbooks.trash'),
		upload: op('workbooks.upload'),
		versions: {
			create: op('workbooks.versions.create'),
			list: op('workbooks.versions.list'),
			revert: op('workbooks.versions.revert'),
		},
	},
	worksheets: {
		apiSetHeightMultipleDiscontinuousRows: op(
			'worksheets.apiSetHeightMultipleDiscontinuousRows',
		),
		apiSetWidthMultipleDiscontinuousColumns: op(
			'worksheets.apiSetWidthMultipleDiscontinuousColumns',
		),
		appendsCsvDataAsNewRows: op('worksheets.appendsCsvDataAsNewRows'),
		appendsJsonDataAsNewRows: op('worksheets.appendsJsonDataAsNewRows'),
		conditionalFormats: {
			clear: op('worksheets.conditionalFormats.clear'),
			get: op('worksheets.conditionalFormats.get'),
			set: op('worksheets.conditionalFormats.set'),
		},
		content: {
			get: op('worksheets.content.get'),
		},
		copy: op('worksheets.copy'),
		copyAndCreateNewWorkbook: op('worksheets.copyAndCreateNewWorkbook'),
		copyFromAnotherWorkbook: op('worksheets.copyFromAnotherWorkbook'),
		create: op('worksheets.create'),
		csvdata: {
			set: op('worksheets.csvdata.set'),
		},
		dataValidation: {
			clear: op('worksheets.dataValidation.clear'),
			get: op('worksheets.dataValidation.get'),
			set: op('worksheets.dataValidation.set'),
		},
		delete: op('worksheets.delete'),
		deleteMany: op('worksheets.deleteMany'),
		filter: {
			clear: op('worksheets.filter.clear'),
		},
		freezePanes: op('worksheets.freezePanes'),
		getUsedArea: op('worksheets.getUsedArea'),
		insertCheckboxInto: op('worksheets.insertCheckboxInto'),
		insertsNewRowAtSpecifiedIndexProvidedJsonData: op(
			'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData',
		),
		jsondata: {
			set: op('worksheets.jsondata.set'),
		},
		list: op('worksheets.list'),
		picklists: {
			list: op('worksheets.picklists.list'),
			set: op('worksheets.picklists.set'),
		},
		records: {
			add: op('worksheets.records.add'),
			deleteMany: op('worksheets.records.deleteMany'),
			fetch: op('worksheets.records.fetch'),
			update: op('worksheets.records.update'),
		},
		removePicklistFromRange: op('worksheets.removePicklistFromRange'),
		rename: op('worksheets.rename'),
		rows: {
			deleteMany: op('worksheets.rows.deleteMany'),
		},
		sparkline: {
			create: op('worksheets.sparkline.create'),
		},
		sparklineFromRange: {
			delete: op('worksheets.sparklineFromRange.delete'),
		},
		zoom: {
			set: op('worksheets.zoom.set'),
		},
	},
} as const;

export const zohosheetEndpointSchemas = {
	'cells.content.get': zohosheetSchemaEntry('cells.content.get'),
	'cells.content.set': zohosheetSchemaEntry('cells.content.set'),
	'cells.note.set': zohosheetSchemaEntry('cells.note.set'),
	'cells.search': zohosheetSchemaEntry('cells.search'),
	'cells.setContentToMultipleCells': zohosheetSchemaEntry(
		'cells.setContentToMultipleCells',
	),
	'charts.clone': zohosheetSchemaEntry('charts.clone'),
	'charts.delete': zohosheetSchemaEntry('charts.delete'),
	'charts.export': zohosheetSchemaEntry('charts.export'),
	'charts.insert': zohosheetSchemaEntry('charts.insert'),
	'charts.list': zohosheetSchemaEntry('charts.list'),
	'charts.move': zohosheetSchemaEntry('charts.move'),
	'charts.publish': zohosheetSchemaEntry('charts.publish'),
	'charts.unpublish': zohosheetSchemaEntry('charts.unpublish'),
	'charts.update': zohosheetSchemaEntry('charts.update'),
	'columns.delete': zohosheetSchemaEntry('columns.delete'),
	'columns.insert': zohosheetSchemaEntry('columns.insert'),
	'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks':
		zohosheetSchemaEntry(
			'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks',
		),
	'merge.andEmailAsAttachment': zohosheetSchemaEntry(
		'merge.andEmailAsAttachment',
	),
	'merge.andSave': zohosheetSchemaEntry('merge.andSave'),
	'mergeTemplates.list': zohosheetSchemaEntry('mergeTemplates.list'),
	'namedRanges.content.get': zohosheetSchemaEntry('namedRanges.content.get'),
	'namedRanges.create': zohosheetSchemaEntry('namedRanges.create'),
	'namedRanges.delete': zohosheetSchemaEntry('namedRanges.delete'),
	'namedRanges.list': zohosheetSchemaEntry('namedRanges.list'),
	'namedRanges.update': zohosheetSchemaEntry('namedRanges.update'),
	'pivotCharts.create': zohosheetSchemaEntry('pivotCharts.create'),
	'pivotCharts.delete': zohosheetSchemaEntry('pivotCharts.delete'),
	'pivotCharts.list': zohosheetSchemaEntry('pivotCharts.list'),
	'pivotCharts.update': zohosheetSchemaEntry('pivotCharts.update'),
	'pivotTables.copy': zohosheetSchemaEntry('pivotTables.copy'),
	'pivotTables.create': zohosheetSchemaEntry('pivotTables.create'),
	'pivotTables.delete': zohosheetSchemaEntry('pivotTables.delete'),
	'pivotTables.editPivotTable': zohosheetSchemaEntry(
		'pivotTables.editPivotTable',
	),
	'pivotTables.filterPivotTable': zohosheetSchemaEntry(
		'pivotTables.filterPivotTable',
	),
	'pivotTables.getPivotData': zohosheetSchemaEntry('pivotTables.getPivotData'),
	'pivotTables.list': zohosheetSchemaEntry('pivotTables.list'),
	'pivotTables.movePivotTable': zohosheetSchemaEntry(
		'pivotTables.movePivotTable',
	),
	'pivotTables.refreshPivotTable': zohosheetSchemaEntry(
		'pivotTables.refreshPivotTable',
	),
	'pivotTables.sortPivotTable': zohosheetSchemaEntry(
		'pivotTables.sortPivotTable',
	),
	'ranges.address.get': zohosheetSchemaEntry('ranges.address.get'),
	'ranges.apiChangeImageFitOptionsCellImages': zohosheetSchemaEntry(
		'ranges.apiChangeImageFitOptionsCellImages',
	),
	'ranges.cells.deleteMany': zohosheetSchemaEntry('ranges.cells.deleteMany'),
	'ranges.clear': zohosheetSchemaEntry('ranges.clear'),
	'ranges.content.clear': zohosheetSchemaEntry('ranges.content.clear'),
	'ranges.content.get': zohosheetSchemaEntry('ranges.content.get'),
	'ranges.fillCellsBasedOnSource': zohosheetSchemaEntry(
		'ranges.fillCellsBasedOnSource',
	),
	'ranges.format.set': zohosheetSchemaEntry('ranges.format.set'),
	'ranges.index.get': zohosheetSchemaEntry('ranges.index.get'),
	'ranges.insertCells': zohosheetSchemaEntry('ranges.insertCells'),
	'ranges.note.clear': zohosheetSchemaEntry('ranges.note.clear'),
	'recalculate.formulaCellsWorkbook': zohosheetSchemaEntry(
		'recalculate.formulaCellsWorkbook',
	),
	'records.createMany': zohosheetSchemaEntry('records.createMany'),
	'records.insertOneOrMoreColumnHeadersWorksheet': zohosheetSchemaEntry(
		'records.insertOneOrMoreColumnHeadersWorksheet',
	),
	'records.list': zohosheetSchemaEntry('records.list'),
	'records.updateMany': zohosheetSchemaEntry('records.updateMany'),
	'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn':
		zohosheetSchemaEntry(
			'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn',
		),
	'rows.content.set': zohosheetSchemaEntry('rows.content.set'),
	'rows.delete': zohosheetSchemaEntry('rows.delete'),
	'rows.insert': zohosheetSchemaEntry('rows.insert'),
	'tables.columns.deleteMany': zohosheetSchemaEntry(
		'tables.columns.deleteMany',
	),
	'tables.create': zohosheetSchemaEntry('tables.create'),
	'tables.insertNewColumns': zohosheetSchemaEntry('tables.insertNewColumns'),
	'tables.list': zohosheetSchemaEntry('tables.list'),
	'tables.records.add': zohosheetSchemaEntry('tables.records.add'),
	'tables.records.deleteMany': zohosheetSchemaEntry(
		'tables.records.deleteMany',
	),
	'tables.records.fetch': zohosheetSchemaEntry('tables.records.fetch'),
	'tables.records.update': zohosheetSchemaEntry('tables.records.update'),
	'tables.removeFromWorkbook': zohosheetSchemaEntry(
		'tables.removeFromWorkbook',
	),
	'tables.renameHeaders': zohosheetSchemaEntry('tables.renameHeaders'),
	'templates.list': zohosheetSchemaEntry('templates.list'),
	'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks':
		zohosheetSchemaEntry(
			'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks',
		),
	'workbooks.copy': zohosheetSchemaEntry('workbooks.copy'),
	'workbooks.create': zohosheetSchemaEntry('workbooks.create'),
	'workbooks.createFromTemplate': zohosheetSchemaEntry(
		'workbooks.createFromTemplate',
	),
	'workbooks.deleteMany': zohosheetSchemaEntry('workbooks.deleteMany'),
	'workbooks.download': zohosheetSchemaEntry('workbooks.download'),
	'workbooks.getDetailsMergeJob': zohosheetSchemaEntry(
		'workbooks.getDetailsMergeJob',
	),
	'workbooks.images.insert': zohosheetSchemaEntry('workbooks.images.insert'),
	'workbooks.list': zohosheetSchemaEntry('workbooks.list'),
	'workbooks.mergeFields.list': zohosheetSchemaEntry(
		'workbooks.mergeFields.list',
	),
	'workbooks.mergeJobs.list': zohosheetSchemaEntry('workbooks.mergeJobs.list'),
	'workbooks.publish': zohosheetSchemaEntry('workbooks.publish'),
	'workbooks.removePublishFromWorksheetOrRangeWorksheet': zohosheetSchemaEntry(
		'workbooks.removePublishFromWorksheetOrRangeWorksheet',
	),
	'workbooks.restore': zohosheetSchemaEntry('workbooks.restore'),
	'workbooks.share': zohosheetSchemaEntry('workbooks.share'),
	'workbooks.trash': zohosheetSchemaEntry('workbooks.trash'),
	'workbooks.upload': zohosheetSchemaEntry('workbooks.upload'),
	'workbooks.versions.create': zohosheetSchemaEntry(
		'workbooks.versions.create',
	),
	'workbooks.versions.list': zohosheetSchemaEntry('workbooks.versions.list'),
	'workbooks.versions.revert': zohosheetSchemaEntry(
		'workbooks.versions.revert',
	),
	'worksheets.apiSetHeightMultipleDiscontinuousRows': zohosheetSchemaEntry(
		'worksheets.apiSetHeightMultipleDiscontinuousRows',
	),
	'worksheets.apiSetWidthMultipleDiscontinuousColumns': zohosheetSchemaEntry(
		'worksheets.apiSetWidthMultipleDiscontinuousColumns',
	),
	'worksheets.appendsCsvDataAsNewRows': zohosheetSchemaEntry(
		'worksheets.appendsCsvDataAsNewRows',
	),
	'worksheets.appendsJsonDataAsNewRows': zohosheetSchemaEntry(
		'worksheets.appendsJsonDataAsNewRows',
	),
	'worksheets.conditionalFormats.clear': zohosheetSchemaEntry(
		'worksheets.conditionalFormats.clear',
	),
	'worksheets.conditionalFormats.get': zohosheetSchemaEntry(
		'worksheets.conditionalFormats.get',
	),
	'worksheets.conditionalFormats.set': zohosheetSchemaEntry(
		'worksheets.conditionalFormats.set',
	),
	'worksheets.content.get': zohosheetSchemaEntry('worksheets.content.get'),
	'worksheets.copy': zohosheetSchemaEntry('worksheets.copy'),
	'worksheets.copyAndCreateNewWorkbook': zohosheetSchemaEntry(
		'worksheets.copyAndCreateNewWorkbook',
	),
	'worksheets.copyFromAnotherWorkbook': zohosheetSchemaEntry(
		'worksheets.copyFromAnotherWorkbook',
	),
	'worksheets.create': zohosheetSchemaEntry('worksheets.create'),
	'worksheets.csvdata.set': zohosheetSchemaEntry('worksheets.csvdata.set'),
	'worksheets.dataValidation.clear': zohosheetSchemaEntry(
		'worksheets.dataValidation.clear',
	),
	'worksheets.dataValidation.get': zohosheetSchemaEntry(
		'worksheets.dataValidation.get',
	),
	'worksheets.dataValidation.set': zohosheetSchemaEntry(
		'worksheets.dataValidation.set',
	),
	'worksheets.delete': zohosheetSchemaEntry('worksheets.delete'),
	'worksheets.deleteMany': zohosheetSchemaEntry('worksheets.deleteMany'),
	'worksheets.filter.clear': zohosheetSchemaEntry('worksheets.filter.clear'),
	'worksheets.freezePanes': zohosheetSchemaEntry('worksheets.freezePanes'),
	'worksheets.getUsedArea': zohosheetSchemaEntry('worksheets.getUsedArea'),
	'worksheets.insertCheckboxInto': zohosheetSchemaEntry(
		'worksheets.insertCheckboxInto',
	),
	'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData':
		zohosheetSchemaEntry(
			'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData',
		),
	'worksheets.jsondata.set': zohosheetSchemaEntry('worksheets.jsondata.set'),
	'worksheets.list': zohosheetSchemaEntry('worksheets.list'),
	'worksheets.picklists.list': zohosheetSchemaEntry(
		'worksheets.picklists.list',
	),
	'worksheets.picklists.set': zohosheetSchemaEntry('worksheets.picklists.set'),
	'worksheets.records.add': zohosheetSchemaEntry('worksheets.records.add'),
	'worksheets.records.deleteMany': zohosheetSchemaEntry(
		'worksheets.records.deleteMany',
	),
	'worksheets.records.fetch': zohosheetSchemaEntry('worksheets.records.fetch'),
	'worksheets.records.update': zohosheetSchemaEntry(
		'worksheets.records.update',
	),
	'worksheets.removePicklistFromRange': zohosheetSchemaEntry(
		'worksheets.removePicklistFromRange',
	),
	'worksheets.rename': zohosheetSchemaEntry('worksheets.rename'),
	'worksheets.rows.deleteMany': zohosheetSchemaEntry(
		'worksheets.rows.deleteMany',
	),
	'worksheets.sparkline.create': zohosheetSchemaEntry(
		'worksheets.sparkline.create',
	),
	'worksheets.sparklineFromRange.delete': zohosheetSchemaEntry(
		'worksheets.sparklineFromRange.delete',
	),
	'worksheets.zoom.set': zohosheetSchemaEntry('worksheets.zoom.set'),
} satisfies RequiredPluginEndpointSchemas<typeof zohosheetEndpointsNested>;

export const zohosheetEndpointMeta = {
	'cells.content.get': {
		riskLevel: 'read',
		description: 'Get content of a cell.',
	},
	'cells.content.set': {
		riskLevel: 'write',
		description: 'Set content to a cell.',
	},
	'cells.note.set': {
		riskLevel: 'write',
		description: 'API to create a note to a cell in a specified worksheet.',
	},
	'cells.search': {
		riskLevel: 'read',
		description:
			'Search for a string in a workbook, worksheet, row, or column.',
	},
	'cells.setContentToMultipleCells': {
		riskLevel: 'write',
		description: 'Set content to multiple cells.',
	},
	'charts.clone': {
		riskLevel: 'write',
		description: 'Clone Chart.',
	},
	'charts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Chart.',
	},
	'charts.export': {
		riskLevel: 'read',
		description: 'Export Chart.',
	},
	'charts.insert': {
		riskLevel: 'write',
		description: 'Insert Chart.',
	},
	'charts.list': {
		riskLevel: 'read',
		description: 'List Chart.',
	},
	'charts.move': {
		riskLevel: 'destructive',
		description: 'Move Chart.',
	},
	'charts.publish': {
		riskLevel: 'destructive',
		description: 'Publish Chart.',
	},
	'charts.unpublish': {
		riskLevel: 'destructive',
		description: 'Unpublish Chart.',
	},
	'charts.update': {
		riskLevel: 'write',
		description: 'Update Chart.',
	},
	'columns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'API to delete a single column of a worksheet.',
	},
	'columns.insert': {
		riskLevel: 'write',
		description: 'API to insert a new column into a specified worksheet.',
	},
	'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks': {
		riskLevel: 'destructive',
		description:
			'Lock a worksheet or a selected range for shared users and external share links.',
	},
	'merge.andEmailAsAttachment': {
		riskLevel: 'destructive',
		description: 'Merge and email as attachment.',
	},
	'merge.andSave': {
		riskLevel: 'write',
		description: 'Merge and save.',
	},
	'mergeTemplates.list': {
		riskLevel: 'read',
		description: 'List merge templates.',
	},
	'namedRanges.content.get': {
		riskLevel: 'read',
		description: 'Get content of a named range.',
	},
	'namedRanges.create': {
		riskLevel: 'write',
		description: 'API to create an absolute named range.',
	},
	'namedRanges.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'API to delete an existing named range.',
	},
	'namedRanges.list': {
		riskLevel: 'read',
		description: 'List of all the named ranges in a specified spreadsheet.',
	},
	'namedRanges.update': {
		riskLevel: 'write',
		description: 'API to update the source range of an existing named range.',
	},
	'pivotCharts.create': {
		riskLevel: 'write',
		description: 'Create pivot chart.',
	},
	'pivotCharts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete pivot chart.',
	},
	'pivotCharts.list': {
		riskLevel: 'read',
		description: 'List all pivot charts.',
	},
	'pivotCharts.update': {
		riskLevel: 'write',
		description: 'Update pivot chart.',
	},
	'pivotTables.copy': {
		riskLevel: 'write',
		description: 'Copy pivot table.',
	},
	'pivotTables.create': {
		riskLevel: 'write',
		description: 'Create pivot table.',
	},
	'pivotTables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete pivot table.',
	},
	'pivotTables.editPivotTable': {
		riskLevel: 'write',
		description: 'Edit pivot table.',
	},
	'pivotTables.filterPivotTable': {
		riskLevel: 'write',
		description: 'Filter pivot table.',
	},
	'pivotTables.getPivotData': {
		riskLevel: 'read',
		description: 'Get pivot data.',
	},
	'pivotTables.list': {
		riskLevel: 'read',
		description: 'List all pivot tables.',
	},
	'pivotTables.movePivotTable': {
		riskLevel: 'destructive',
		description: 'Move pivot table.',
	},
	'pivotTables.refreshPivotTable': {
		riskLevel: 'write',
		description: 'Refresh pivot table.',
	},
	'pivotTables.sortPivotTable': {
		riskLevel: 'write',
		description: 'Sort pivot table.',
	},
	'ranges.address.get': {
		riskLevel: 'read',
		description: 'Index to range conversion.',
	},
	'ranges.apiChangeImageFitOptionsCellImages': {
		riskLevel: 'write',
		description: 'API to change the image fit options of cell images.',
	},
	'ranges.cells.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete cells.',
	},
	'ranges.clear': {
		riskLevel: 'write',
		description:
			'Clears everything including style, format, and content of a specified cell range.',
	},
	'ranges.content.clear': {
		riskLevel: 'write',
		description:
			'Clears only the contents (not formatting) of a specified cell range.',
	},
	'ranges.content.get': {
		riskLevel: 'read',
		description: 'Get content of a range.',
	},
	'ranges.fillCellsBasedOnSource': {
		riskLevel: 'write',
		description: 'Fill a range of cells based on a source range.',
	},
	'ranges.format.set': {
		riskLevel: 'write',
		description: 'Format ranges.',
	},
	'ranges.index.get': {
		riskLevel: 'read',
		description: 'Range to index conversion.',
	},
	'ranges.insertCells': {
		riskLevel: 'write',
		description: 'Insert cells.',
	},
	'ranges.note.clear': {
		riskLevel: 'write',
		description: 'Clear notes from range.',
	},
	'recalculate.formulaCellsWorkbook': {
		riskLevel: 'write',
		description: 'Recalculate formula cells in a workbook.',
	},
	'records.createMany': {
		riskLevel: 'write',
		description: 'Add records to a worksheet.',
	},
	'records.insertOneOrMoreColumnHeadersWorksheet': {
		riskLevel: 'write',
		description: 'Insert one or more column with headers to a worksheet.',
	},
	'records.list': {
		riskLevel: 'read',
		description: 'Fetch records of a worksheet based on some criteria.',
	},
	'records.updateMany': {
		riskLevel: 'write',
		description:
			'Update records in a worksheet based on some criteria or based on row index.',
	},
	'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn': {
		riskLevel: 'destructive',
		description:
			'Search for a string and replace it with another string in a workbook, worksheet, row, or column.',
	},
	'rows.content.set': {
		riskLevel: 'write',
		description: 'Set content to a row.',
	},
	'rows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'API to delete a single row of a worksheet.',
	},
	'rows.insert': {
		riskLevel: 'write',
		description: 'API to insert a new row into a specified worksheet.',
	},
	'tables.columns.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete columns from a table.',
	},
	'tables.create': {
		riskLevel: 'write',
		description: 'Create a new table in the workbook.',
	},
	'tables.insertNewColumns': {
		riskLevel: 'write',
		description: 'Insert new columns to a table.',
	},
	'tables.list': {
		riskLevel: 'read',
		description: 'List all tables in the workbook.',
	},
	'tables.records.add': {
		riskLevel: 'write',
		description: 'Add new records to a table.',
	},
	'tables.records.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete records from a table based on some criteria.',
	},
	'tables.records.fetch': {
		riskLevel: 'read',
		description:
			'Fetch records of a table after filtering the records based on some criteria.',
	},
	'tables.records.update': {
		riskLevel: 'write',
		description: 'Update records in a table based on some criteria.',
	},
	'tables.removeFromWorkbook': {
		riskLevel: 'destructive',
		description: 'Remove a table from the workbook.',
	},
	'tables.renameHeaders': {
		riskLevel: 'write',
		description: 'Rename the headers of a table.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List templates.',
	},
	'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks': {
		riskLevel: 'destructive',
		description:
			'Unlock a worksheet or a selected range for shared users and external share links.',
	},
	'workbooks.copy': {
		riskLevel: 'write',
		description: 'Make a copy of a workbook.',
	},
	'workbooks.create': {
		riskLevel: 'write',
		description: 'Create a new workbook.',
	},
	'workbooks.createFromTemplate': {
		riskLevel: 'write',
		description: 'Create a new workbook from a template.',
	},
	'workbooks.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete workbooks from trash.',
	},
	'workbooks.download': {
		riskLevel: 'read',
		description: 'Download a workbook.',
	},
	'workbooks.getDetailsMergeJob': {
		riskLevel: 'read',
		description: 'Get details of a merge job.',
	},
	'workbooks.images.insert': {
		riskLevel: 'write',
		description: 'Insert images into a workbook.',
	},
	'workbooks.list': {
		riskLevel: 'read',
		description: 'List workbooks.',
	},
	'workbooks.mergeFields.list': {
		riskLevel: 'read',
		description: 'List merge fields of a merge template.',
	},
	'workbooks.mergeJobs.list': {
		riskLevel: 'read',
		description: 'List merge jobs of a merge template.',
	},
	'workbooks.publish': {
		riskLevel: 'destructive',
		description: 'Publish a workbook, worksheet, or a range of a worksheet.',
	},
	'workbooks.removePublishFromWorksheetOrRangeWorksheet': {
		riskLevel: 'destructive',
		description:
			'Remove publish from a workbook, worksheet, or a range of a worksheet.',
	},
	'workbooks.restore': {
		riskLevel: 'write',
		description: 'Restore workbooks from trash.',
	},
	'workbooks.share': {
		riskLevel: 'destructive',
		description: 'Share a workbook with a user.',
	},
	'workbooks.trash': {
		riskLevel: 'write',
		description: 'Trash workbooks.',
	},
	'workbooks.upload': {
		riskLevel: 'write',
		description: 'Upload a workbook.',
	},
	'workbooks.versions.create': {
		riskLevel: 'write',
		description: 'Create a new version of the workbook.',
	},
	'workbooks.versions.list': {
		riskLevel: 'read',
		description: 'List all versions of a workbook.',
	},
	'workbooks.versions.revert': {
		riskLevel: 'write',
		description: 'Revert to an older version of the workbook.',
	},
	'worksheets.apiSetHeightMultipleDiscontinuousRows': {
		riskLevel: 'write',
		description: 'API to set the height of multiple discontinuous rows.',
	},
	'worksheets.apiSetWidthMultipleDiscontinuousColumns': {
		riskLevel: 'write',
		description: 'API to set the width of multiple discontinuous columns.',
	},
	'worksheets.appendsCsvDataAsNewRows': {
		riskLevel: 'write',
		description: 'Appends CSV data as new rows to a worksheet.',
	},
	'worksheets.appendsJsonDataAsNewRows': {
		riskLevel: 'write',
		description: 'Appends JSON data as new rows to a worksheet.',
	},
	'worksheets.conditionalFormats.clear': {
		riskLevel: 'write',
		description: 'Clear Conditional Format from range.',
	},
	'worksheets.conditionalFormats.get': {
		riskLevel: 'read',
		description: 'List Conditional Formats.',
	},
	'worksheets.conditionalFormats.set': {
		riskLevel: 'write',
		description: 'Set Conditional Format to range.',
	},
	'worksheets.content.get': {
		riskLevel: 'read',
		description: 'Get content of a worksheet.',
	},
	'worksheets.copy': {
		riskLevel: 'write',
		description: 'Copy a worksheet within same workbook.',
	},
	'worksheets.copyAndCreateNewWorkbook': {
		riskLevel: 'write',
		description: 'Copy a worksheet and create a new workbook.',
	},
	'worksheets.copyFromAnotherWorkbook': {
		riskLevel: 'write',
		description: 'Copy a worksheet from another workbook.',
	},
	'worksheets.create': {
		riskLevel: 'write',
		description: 'Create a new worksheet.',
	},
	'worksheets.csvdata.set': {
		riskLevel: 'write',
		description: 'Set content to a range.',
	},
	'worksheets.dataValidation.clear': {
		riskLevel: 'write',
		description: 'Clear Data Validation from range.',
	},
	'worksheets.dataValidation.get': {
		riskLevel: 'read',
		description: 'Read Data Validation in Cell.',
	},
	'worksheets.dataValidation.set': {
		riskLevel: 'write',
		description: 'Set Data Validation to range.',
	},
	'worksheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a worksheet.',
	},
	'worksheets.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple worksheets.',
	},
	'worksheets.filter.clear': {
		riskLevel: 'write',
		description: 'Clears all applied filters in a worksheet.',
	},
	'worksheets.freezePanes': {
		riskLevel: 'write',
		description: 'Freeze panes.',
	},
	'worksheets.getUsedArea': {
		riskLevel: 'read',
		description: 'Get used area of a worksheet.',
	},
	'worksheets.insertCheckboxInto': {
		riskLevel: 'write',
		description: 'Insert checkbox into a worksheet.',
	},
	'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData': {
		riskLevel: 'write',
		description:
			'Inserts a new row at a specified index with provided JSON data.',
	},
	'worksheets.jsondata.set': {
		riskLevel: 'write',
		description:
			'Updates multiple rows in a worksheet using an array of JSON objects.',
	},
	'worksheets.list': {
		riskLevel: 'read',
		description: 'List all worksheets of a workbook.',
	},
	'worksheets.picklists.list': {
		riskLevel: 'read',
		description: 'List all picklists.',
	},
	'worksheets.picklists.set': {
		riskLevel: 'write',
		description: 'Apply picklist to range.',
	},
	'worksheets.records.add': {
		riskLevel: 'write',
		description: 'Add new records to a worksheet.',
	},
	'worksheets.records.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete records from a worksheet based on some criteria.',
	},
	'worksheets.records.fetch': {
		riskLevel: 'read',
		description: 'Fetch records from a worksheet based on criteria.',
	},
	'worksheets.records.update': {
		riskLevel: 'write',
		description: 'Update records in a worksheet based on some criteria.',
	},
	'worksheets.removePicklistFromRange': {
		riskLevel: 'destructive',
		description: 'Remove picklist from range.',
	},
	'worksheets.rename': {
		riskLevel: 'write',
		description: 'Rename a worksheet.',
	},
	'worksheets.rows.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'API to delete multiple discontinuous rows of a worksheet.',
	},
	'worksheets.sparkline.create': {
		riskLevel: 'write',
		description: 'Apply Sparkline to a Range.',
	},
	'worksheets.sparklineFromRange.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Sparkline from a Range.',
	},
	'worksheets.zoom.set': {
		riskLevel: 'write',
		description: 'Set zoom level.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohosheetEndpointsNested
>;
