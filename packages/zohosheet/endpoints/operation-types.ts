// Generated from the ZohoSheet API reference (https://sheet.zoho.com/sheet/oas/yaml/api/v2/downloadOAS?api_ref=zohosheet-all-apis,
// fetched 2026-12-08); zohosheet-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoSheetJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoSheetJsonValue[]
	| { [key: string]: ZohoSheetJsonValue | undefined };

export const ZOHOSHEET_OPERATION_IDS = [
	'cells.content.get',
	'cells.content.set',
	'cells.note.set',
	'cells.search',
	'cells.setContentToMultipleCells',
	'charts.clone',
	'charts.delete',
	'charts.export',
	'charts.insert',
	'charts.list',
	'charts.move',
	'charts.publish',
	'charts.unpublish',
	'charts.update',
	'columns.delete',
	'columns.insert',
	'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks',
	'merge.andEmailAsAttachment',
	'merge.andSave',
	'mergeTemplates.list',
	'namedRanges.content.get',
	'namedRanges.create',
	'namedRanges.delete',
	'namedRanges.list',
	'namedRanges.update',
	'pivotCharts.create',
	'pivotCharts.delete',
	'pivotCharts.list',
	'pivotCharts.update',
	'pivotTables.copy',
	'pivotTables.create',
	'pivotTables.delete',
	'pivotTables.editPivotTable',
	'pivotTables.filterPivotTable',
	'pivotTables.getPivotData',
	'pivotTables.list',
	'pivotTables.movePivotTable',
	'pivotTables.refreshPivotTable',
	'pivotTables.sortPivotTable',
	'ranges.address.get',
	'ranges.apiChangeImageFitOptionsCellImages',
	'ranges.cells.deleteMany',
	'ranges.clear',
	'ranges.content.clear',
	'ranges.content.get',
	'ranges.fillCellsBasedOnSource',
	'ranges.format.set',
	'ranges.index.get',
	'ranges.insertCells',
	'ranges.note.clear',
	'recalculate.formulaCellsWorkbook',
	'records.createMany',
	'records.insertOneOrMoreColumnHeadersWorksheet',
	'records.list',
	'records.updateMany',
	'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn',
	'rows.content.set',
	'rows.delete',
	'rows.insert',
	'tables.columns.deleteMany',
	'tables.create',
	'tables.insertNewColumns',
	'tables.list',
	'tables.records.add',
	'tables.records.deleteMany',
	'tables.records.fetch',
	'tables.records.update',
	'tables.removeFromWorkbook',
	'tables.renameHeaders',
	'templates.list',
	'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks',
	'workbooks.copy',
	'workbooks.create',
	'workbooks.createFromTemplate',
	'workbooks.deleteMany',
	'workbooks.download',
	'workbooks.getDetailsMergeJob',
	'workbooks.images.insert',
	'workbooks.list',
	'workbooks.mergeFields.list',
	'workbooks.mergeJobs.list',
	'workbooks.publish',
	'workbooks.removePublishFromWorksheetOrRangeWorksheet',
	'workbooks.restore',
	'workbooks.share',
	'workbooks.trash',
	'workbooks.upload',
	'workbooks.versions.create',
	'workbooks.versions.list',
	'workbooks.versions.revert',
	'worksheets.apiSetHeightMultipleDiscontinuousRows',
	'worksheets.apiSetWidthMultipleDiscontinuousColumns',
	'worksheets.appendsCsvDataAsNewRows',
	'worksheets.appendsJsonDataAsNewRows',
	'worksheets.conditionalFormats.clear',
	'worksheets.conditionalFormats.get',
	'worksheets.conditionalFormats.set',
	'worksheets.content.get',
	'worksheets.copy',
	'worksheets.copyAndCreateNewWorkbook',
	'worksheets.copyFromAnotherWorkbook',
	'worksheets.create',
	'worksheets.csvdata.set',
	'worksheets.dataValidation.clear',
	'worksheets.dataValidation.get',
	'worksheets.dataValidation.set',
	'worksheets.delete',
	'worksheets.deleteMany',
	'worksheets.filter.clear',
	'worksheets.freezePanes',
	'worksheets.getUsedArea',
	'worksheets.insertCheckboxInto',
	'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData',
	'worksheets.jsondata.set',
	'worksheets.list',
	'worksheets.picklists.list',
	'worksheets.picklists.set',
	'worksheets.records.add',
	'worksheets.records.deleteMany',
	'worksheets.records.fetch',
	'worksheets.records.update',
	'worksheets.removePicklistFromRange',
	'worksheets.rename',
	'worksheets.rows.deleteMany',
	'worksheets.sparkline.create',
	'worksheets.sparklineFromRange.delete',
	'worksheets.zoom.set',
] as const;

export type ZohoSheetOperationId = (typeof ZOHOSHEET_OPERATION_IDS)[number];

export type ZohoSheetOperationInputs = {
	'cells.content.get': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Row index of the cell */
		row: number;
		/** Column index of the cell */
		column: number;
	};
	'cells.content.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Row index of the cell whose content needed an update */
		row: number;
		/** Column index of the cell whose content needed an update */
		column: number;
		/** The content that needed to be set */
		content: string;
	};
	'cells.note.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Row index of the cell whose content needed an update */
		row: number;
		/** Column index of the cell whose content needed an update */
		column: number;
		/** The note that needed to be set */
		note: string;
	};
	'cells.search': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The string that needs to be searched */
		search: string;
		/** workbook | worksheet | row | column */
		scope: 'workbook' | 'worksheet' | 'row' | 'column';
		/** Name of the worksheet if scope is either worksheet, or row, or column */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name */
		worksheet_id?: string;
		/** Required if the scope is row */
		row?: number;
		/** Required if the scope is column */
		column?: number;
		/** If set to true upper case and lower case characters will be different during search. By default it is false */
		is_case_sensitive?: boolean;
		/** If set to true the search will match with the full content of the cell. */
		is_exact_match?: boolean;
	};
	'cells.setContentToMultipleCells': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Array of JSON Objects. It can contain these keys - worksheet_id or worksheet_name, content, row, and column. */
		data?: Array<{
			/** Name of the worksheet */
			worksheet_name?: string;
			/** Alternatively worksheet_id can be used instead of worksheet_name */
			worksheet_id?: string;
			/** Row index of the cell whose content needed an update */
			row?: number;
			/** Column index of the cell whose content needed an update */
			column?: number;
			/** The content that needed to be set */
			content?: string;
		}>;
	};
	'charts.clone': {
		/** The resource id of the workbook */
		resource_id: string;
		/** ID of the chart to be cloned. */
		chart_id: string;
	};
	'charts.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Array of chart IDs to be deleted. */
		chart_ids: Array<string>;
	};
	'charts.export': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Optional. Array of chart IDs whose images need to be retrieved. If provided, only the specified charts are returned. A maximum of 10 chart IDs can be provided per call. Example: ['9000000200001001', '9000000200001020', '9000000200001040'] */
		chart_ids?: Array<string>;
		/** Optional. Name of the worksheet from which charts should be retrieved. If provided (and chart_ids is absent), all charts in that worksheet are returned. Example: Sheet1 */
		worksheet_name?: string;
		/** Optional. Worksheet ID can be used instead of worksheet_name. */
		worksheet_id?: string;
	};
	'charts.insert': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Specifies the chart type to be inserted. */
		type:
			| 'col'
			| 'line'
			| 'spline'
			| 'stepLine'
			| 'pie'
			| 'semiPie'
			| 'donut'
			| 'semiDonut'
			| 'area'
			| 'areaSpline'
			| 'stackedArea'
			| 'stackedAreaSpline'
			| 'stackedPercentArea'
			| 'stackedPercentAreaSpline'
			| 'bar'
			| 'scatter'
			| 'wordcloud'
			| 'racebar'
			| 'stackedColumn'
			| 'stackedBar'
			| 'stackedPercentColumn'
			| 'stackedPercentBar'
			| 'groupedColumn'
			| 'groupedBar'
			| 'scatterLine'
			| 'scatterLineMarkers'
			| 'bubble'
			| 'funnel'
			| 'weightedFunnel'
			| 'bulletColumn'
			| 'bulletBar'
			| 'histogram'
			| 'lineTimeSeries'
			| 'areaTimeSeries'
			| 'areaTimeSeriesSpline'
			| 'combo'
			| 'tornado'
			| 'raceline'
			| 'ohlc'
			| 'candleStick'
			| 'polar'
			| 'spiderWeb'
			| 'pieParliament'
			| 'donutParliament'
			| 'pareto'
			| 'waterfall'
			| 'divergingBar'
			| 'boxPlotColumn'
			| 'boxPlotBar';
		/** Name of the worksheet where the chart should be inserted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional Parameter. Row index of the cell indicating where the top-left corner of the chart should be placed. */
		row?: number;
		/** Optional Parameter. Column index of the cell indicating where the top-left corner of the chart should be placed. */
		column?: number;
		/** Array of data sources for the chart. Each entry can be a cell range, named range, table name, named expression, or any formula that returns an array of values. Example: ['Sheet1.A1:B6'] */
		data_sources: Array<string>;
		/** Optional Parameter. A JSON object to configure the chart's initial metadata at creation time. It supports two optional top-level keys: chartMeta and sheetMeta. You may provide one or both. */
		meta?: {
			/** A JSON object containing the chart-level metadata. The applicable properties depend on the chart type. */
			chartMeta?: {
				/** Controls the overall chart appearance, including type, background, border, shadow, gradient, font, animation, and credits */
				chart?: {
					/** Chart type */
					type?:
						| 'col'
						| 'line'
						| 'spline'
						| 'stepLine'
						| 'pie'
						| 'semiPie'
						| 'donut'
						| 'semiDonut'
						| 'area'
						| 'areaSpline'
						| 'stackedArea'
						| 'stackedAreaSpline'
						| 'stackedPercentArea'
						| 'stackedPercentAreaSpline'
						| 'bar'
						| 'scatter'
						| 'wordcloud'
						| 'racebar'
						| 'stackedColumn'
						| 'stackedBar'
						| 'stackedPercentColumn'
						| 'stackedPercentBar'
						| 'groupedColumn'
						| 'groupedBar'
						| 'scatterLine'
						| 'scatterLineMarkers'
						| 'bubble'
						| 'funnel'
						| 'weightedFunnel'
						| 'bulletColumn'
						| 'bulletBar'
						| 'histogram'
						| 'lineTimeSeries'
						| 'areaTimeSeries'
						| 'areaTimeSeriesSpline'
						| 'combo'
						| 'tornado'
						| 'raceline'
						| 'ohlc'
						| 'candleStick'
						| 'polar'
						| 'spiderWeb'
						| 'pieParliament'
						| 'donutParliament'
						| 'pareto'
						| 'waterfall'
						| 'divergingBar'
						| 'boxPlotColumn'
						| 'boxPlotBar';
					/** Background color (CSS color string) */
					bgColor?: string;
					/** Background opacity (0 to 1) */
					bgOpacity?: number;
					/** Background fill type */
					fill?: 'solid' | 'gradient' | 'none';
					/** Array of CSS color strings defining the color palette for chart series */
					colors?: Array<string>;
					/** Font family used for all chart text (CSS font-family string) */
					fontFamily?: string;
					/** Swaps the x-axis and y-axis orientation */
					inverted?: boolean;
					/** Number formatting scheme */
					numberFormat?: 'global' | 'indian';
					/** Controls navigator display (applicable for stock/time-series charts). Accepts auto, true, or false. */
					navigatorStatus?: 'auto' | true | false;
					/** Controls navigator scrollbar display. Accepts auto, true, or false. */
					navigatorScrollBarStatus?: 'auto' | true | false;
					/** Controls range selector display. Accepts auto, true, or false. */
					rangeSelectorStatus?: 'auto' | true | false;
					/** Top margin as a percentage (0 to 100) */
					marginTop?: number;
					/** Bottom margin as a percentage (0 to 100) */
					marginBottom?: number;
					/** Left margin as a percentage (0 to 100) */
					marginLeft?: number;
					/** Right margin as a percentage (0 to 100) */
					marginRight?: number;
					/** Controls animated transitions. Accepts a Boolean or an Object with enabled and duration properties. */
					animation?:
						| boolean
						| {
								/** Enable animation */
								enabled?: boolean;
								/** Animation duration in milliseconds */
								duration?: number;
						  };
					/** Gradient configuration used when fill is gradient */
					gradient?: {
						/** Gradient type */
						type?: 'linear' | 'radial';
						/** Gradient angle (0 to 360 degrees) */
						degree?: number;
						/** Color stops array */
						stops?: Array<{
							/** Color value (CSS color string) */
							color?: string;
							/** Position percentage (0 to 100) */
							position?: number;
						}>;
					};
					/** Chart border settings */
					border?: {
						/** Border type */
						type?: 'none' | 'solid';
						/** Line style type */
						lineType?: 'solid' | 'dashed' | 'dotted' | 'double';
						/** Width in pixels */
						width?: number;
						/** Corner radius in pixels */
						radius?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Box shadow applied to the chart */
					boxShadow?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Shadow type */
						type?: 'outside' | 'inside';
						/** Shadow angle (0 to 360 degrees) */
						degree?: number;
						/** Shadow distance in pixels */
						distance?: number;
						/** Blur amount in pixels */
						blur?: number;
						/** Spread amount in pixels */
						spread?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Credits text displayed on the chart */
					credits?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Text content */
						text?: string;
						/** Font color (CSS color string) */
						fontColor?: string;
						/** Font size (e.g., 11px) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the chart title */
				title?: {
					/** Shows or hides the title */
					enabled?: boolean;
					/** Title text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 20px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart subtitle */
				subtitle?: {
					/** Shows or hides the subtitle */
					enabled?: boolean;
					/** Subtitle text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 14px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart caption (brief note displayed below the chart) */
				caption?: {
					/** Shows or hides the caption */
					enabled?: boolean;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Configures the chart legend */
				legend?: {
					/** Legend visibility */
					status?: 'auto' | 'on' | 'off';
					/** Legend position */
					position?: 'top' | 'bottom' | 'left' | 'right' | 'topRight';
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Legend title */
					title?: {
						/** Shows or hides the legend title */
						enabled?: boolean;
						/** Legend title text string */
						text?: string;
						/** Font color (CSS color string or auto) */
						fontColor?: string;
						/** Font size (e.g., 11px or auto) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the X-axis. Object keyed by zero-based numeric string index for multiple axes. */
				xaxis?: Record<
					string,
					{
						/** Axis type */
						type?: 'category' | 'datetime' | 'linear';
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Displays the axis on the opposite side */
						opposite?: boolean;
						/** Prefix string prepended to axis labels */
						prefix?: string;
						/** Suffix string appended to axis labels */
						suffix?: string;
						/** Maximum value for the axis */
						max?: number;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Label rotation in degrees (Number or auto) */
							rotation?: number | string;
							/** Number of staggered label lines (Number or auto) */
							staggerLines?: number | string;
							/** Label overflow handling */
							textOverflow?: 'ellipsis' | 'wrap' | 'overlap';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
					}
				>;
				/** Configures the Y-axis. Object keyed by zero-based numeric string index for multiple axes. */
				yaxis?: Record<
					string,
					{
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Scale type */
						scaleType?: 'linear' | 'logarithmic';
						/** Base value for logarithmic scale (default 10) */
						baseValue?: number;
						/** Controls how prefix and suffix are applied to axis values */
						yAffixes?: 'fromCurrency' | 'fromPrefixSuffix' | 'none';
						/** Prefix string for Y-axis values */
						prefix?: string;
						/** Suffix string for Y-axis values */
						suffix?: string;
						/** Minimum value for the axis */
						min?: number;
						/** Maximum value for the axis */
						max?: number;
						/** Interval between tick marks */
						tickInterval?: number;
						/** Value formatting and scale abbreviation */
						yFormat?:
							| 'auto'
							| 'none'
							| 'thousand'
							| 'million'
							| 'billion'
							| 'scale_0_001'
							| 'scale_0_01'
							| 'scale_0_1'
							| 'scale_1000'
							| 'scale_1000000'
							| 'custom';
						/** Custom scale divisor, used when yFormat is custom */
						scaleCustomValue?: number;
						/** Whether the axis is visible */
						visible?: boolean;
						/** Places the axis on the opposite side */
						opposite?: boolean;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Y-axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
						/** Reference lines on the axis, keyed by zero-based numeric string index */
						plotLines?: Record<
							string,
							{
								/** Value at which the plot line is drawn */
								value?: number;
								/** Plot line color (CSS color string or auto) */
								lineColor?: string;
								/** Plot line style */
								lineType?:
									| 'Solid'
									| 'Dash'
									| 'Dot'
									| 'DashDot'
									| 'LongDash'
									| 'LongDashDot'
									| 'LongDashDotDot'
									| 'ShortDash'
									| 'ShortDashDot'
									| 'ShortDashDotDot'
									| 'ShortDot';
								/** Plot line width in pixels */
								lineWidth?: number;
								/** Plot line label */
								label?: {
									/** Plot line label text */
									text?: string;
									/** Font color (CSS color string or auto) */
									fontColor?: string;
									/** Font size (e.g., 11px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
								};
							}
						>;
					}
				>;
				/** Per-series visual customization, keyed by zero-based numeric string index */
				seriesProperties?: Record<
					string,
					{
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Fill opacity of bubble markers (0 to 1) */
						bubbleOpacity?: number;
						/** Border for bullish candles */
						upBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Border for bearish candles */
						downBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					}
				>;
				/** Total datalabels displayed on stacked charts showing aggregate values */
				totalDatalabels?: {
					/** Shows or hides total datalabels */
					enabled?: boolean;
					/** Type of total datalabel */
					type?: 'default' | 'custom';
					/** Custom text, used when type is custom */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Total label displayed on the chart (applicable for race bar charts showing running totals) */
				totalLabel?: {
					/** Shows or hides the total label */
					enabled?: boolean;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 26px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Shared default settings applied across all series and axes */
				sharedProperties?: {
					/** Shared series defaults. Supports the same keys as each entry in seriesProperties. Individual series override these values. */
					series?: {
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Fill opacity of bubble markers (0 to 1) */
						bubbleOpacity?: number;
						/** Border for bullish candles */
						upBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Border for bearish candles */
						downBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					};
				};
				/** Controls the chart tooltip displayed on hover */
				tooltip?: {
					/** Enables tooltips on hover */
					enabled?: boolean;
				};
				/** Additional plot configuration options */
				plotOptions?: {
					/** Series plot options */
					series?: {
						/** Controls how X-axis values relate across series. single means shared X values, pair means independent X-Y pairs. */
						relation?: 'single' | 'pair';
					};
					/** Enables group headers for box plot charts */
					groupHeaders?: boolean;
				};
			};
			/** A JSON object containing the chart sheet-level metadata */
			sheetMeta?: {
				/** Controls chart-level display settings at the sheet level */
				chart?: {
					/** If true the chart is visible on the sheet, if false it is hidden */
					visibility?: boolean;
					/** The display name of the chart (plain text string) */
					name?: string;
				};
				/** Defines the chart position and size on the sheet */
				spatialParams?: {
					/** Row index of the top-left corner of the chart */
					sr?: number;
					/** Column index of the top-left corner of the chart */
					sc?: number;
					/** Height of the chart in pixels */
					height?: number;
					/** Width of the chart in pixels */
					width?: number;
				};
				/** Configures how the chart reads and interprets data */
				dataTableOptions?: {
					/** If true, hidden cells in the data range are included in the chart */
					includeHiddenCells?: boolean;
					/** If true, the chart data range automatically expands when new data is added adjacent to the existing range */
					autoExpand?: boolean;
					/** Array of data source ranges. Each entry can be a cell range, named range, table name, named expression, or any formula that returns an array of values. */
					dataSources?: Array<string>;
					/** Specifies whether data series are arranged in rows or columns */
					seriesIn?: 'rows' | 'columns';
					/** If true, the first row of the data range is treated as category or series labels */
					isFirstRowLabel?: boolean;
					/** If true, the first column of the data range is treated as category or series labels */
					isFirstColLabel?: boolean;
					/** Specifies how multiple data sources are combined */
					dataJoinType?: 'horizontal' | 'vertical' | 'auto';
					/** Configures data aggregation and filtering applied to chart data before rendering */
					dataManipulationOptions?: {
						/** Controls data grouping and aggregation */
						aggregationOptions?: {
							/** Enables or disables aggregation */
							isAggregationEnabled?: boolean;
							/** The aggregation function to apply */
							aggregationOperation?:
								| 'NONE'
								| 'count'
								| 'sum'
								| 'countDistinct'
								| 'average'
								| 'min'
								| 'max'
								| 'median'
								| 'actual';
							/** Array of 0-based column indexes of the selected data range to aggregate */
							valueColumns?: Array<number>;
							/** 0-based column index of the selected data range used as the axis grouping column */
							axisColumn?: number;
							/** 0-based column index of the selected data range used as the legend grouping column */
							legendColumn?: number;
							/** Grouping type for the axis column */
							axisGroupingType?:
								| 'default'
								| 'year'
								| 'quarter'
								| 'month'
								| 'day'
								| 'dayOfWeek'
								| 'quarterByWeek'
								| 'monthByYear';
							/** Grouping type for the legend column */
							legendGroupingType?:
								| 'default'
								| 'year'
								| 'quarter'
								| 'month'
								| 'day'
								| 'dayOfWeek'
								| 'quarterByWeek'
								| 'monthByYear';
						};
						/** Controls data filtering before chart rendering */
						filterOptions?: {
							/** Enables or disables filtering */
							isFilterEnabled?: boolean;
							/** Filter direction */
							filterType?: 'top' | 'bottom';
							/** Number of records to include */
							filterCount?: number;
							/** 0-based column index of the selected data range to filter by */
							filterColumn?: number;
						};
					};
				};
				/** Defines cell references that dynamically bind chart text elements to worksheet cells. All cell reference values should be provided as plain text cell references (e.g., =Sheet1.A1) without any encoding. */
				textReferences?: {
					/** Cell reference for the chart title text */
					titleRef?: string;
					/** Cell reference for the chart subtitle text */
					subtitleRef?: string;
					/** Cell reference for total datalabels text */
					totalDatalabelsRef?: string;
					/** Cell reference for the legend title text */
					legendTitleRef?: string;
					/** Per-series text references, keyed by zero-based numeric string index */
					seriesRef?: Record<
						string,
						{
							/** Data label references */
							datalabels?: {
								/** Cell reference for custom data label text */
								custom?: string;
							};
						}
					>;
					/** Per-Y-axis text references, keyed by zero-based numeric string index */
					yAxisRef?: Record<
						string,
						{
							/** Cell reference for the Y-axis title */
							titleRef?: string;
							/** Cell reference for the Y-axis minimum value */
							min?: string;
							/** Cell reference for the Y-axis maximum value */
							max?: string;
							/** Cell reference for the Y-axis tick interval */
							tickInterval?: string;
							/** Per-plot-line text references, keyed by zero-based numeric string index */
							plotLinesRef?: Record<
								string,
								{
									/** Cell reference for the plot line value */
									valueRef?: string;
									/** Cell reference for the plot line label text */
									labelRef?: string;
								}
							>;
						}
					>;
					/** Per-X-axis text references, keyed by zero-based numeric string index */
					xAxisRef?: Record<
						string,
						{
							/** Cell reference for the X-axis title */
							titleRef?: string;
							/** Cell reference for the X-axis suffix */
							suffixRef?: string;
							/** Cell reference for the X-axis prefix */
							prefixRef?: string;
						}
					>;
					/** Text references for shared properties */
					sharedPropsRef?: {
						/** Shared series text references */
						seriesRef?: {
							/** Cell reference for the series threshold value */
							threshold?: string;
						};
					};
				};
				/** Configures the color palette used for the chart series */
				colorPalette?: {
					/** Name of the palette */
					paletteName?:
						| 'palette_1'
						| 'palette_2'
						| 'palette_3'
						| 'palette_4'
						| 'monochromatic_1'
						| 'monochromatic_2'
						| 'monochromatic_3'
						| 'monochromatic_4'
						| 'monochromatic_5'
						| 'monochromatic_6'
						| 'custom';
					/** If true, reverses the order of colors in the palette */
					reversed?: boolean;
					/** CSS color string (e.g., rgb(0, 176, 240)). Only applicable when paletteName is custom. */
					customColor?: string;
				};
			};
		};
	};
	'charts.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'charts.move': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Chart ID of the chart to be moved. */
		chart_id: string;
		/** Name of the target worksheet to which charts should be moved. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, the worksheet ID of the target sheet can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
	};
	'charts.publish': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Array of chart IDs to be published. A maximum of 10 chart IDs can be provided per call. Example: ['9000000200001001', '9000000200001020', '9000000200001040'] */
		chart_ids: Array<string>;
	};
	'charts.unpublish': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Array of chart IDs to be unpublished. A maximum of 10 chart IDs can be provided per call. Example: ['9000000200001001', '9000000200001020', '9000000200001040'] */
		chart_ids: Array<string>;
	};
	'charts.update': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Chart ID of the chart to be updated Example: 9000000200001001 */
		chart_id: string;
		/** Optional Parameter. A JSON object to configure the chart's metadata. It supports two optional top-level keys: chartMeta and sheetMeta. You may provide one or both. */
		meta: {
			/** A JSON object containing the chart-level metadata. The applicable properties depend on the chart type. */
			chartMeta?: {
				/** Controls the overall chart appearance, including type, background, border, shadow, gradient, font, animation, and credits */
				chart?: {
					/** Chart type */
					type?:
						| 'col'
						| 'line'
						| 'spline'
						| 'stepLine'
						| 'pie'
						| 'semiPie'
						| 'donut'
						| 'semiDonut'
						| 'area'
						| 'areaSpline'
						| 'stackedArea'
						| 'stackedAreaSpline'
						| 'stackedPercentArea'
						| 'stackedPercentAreaSpline'
						| 'bar'
						| 'scatter'
						| 'wordcloud'
						| 'racebar'
						| 'stackedColumn'
						| 'stackedBar'
						| 'stackedPercentColumn'
						| 'stackedPercentBar'
						| 'groupedColumn'
						| 'groupedBar'
						| 'scatterLine'
						| 'scatterLineMarkers'
						| 'bubble'
						| 'funnel'
						| 'weightedFunnel'
						| 'bulletColumn'
						| 'bulletBar'
						| 'histogram'
						| 'lineTimeSeries'
						| 'areaTimeSeries'
						| 'areaTimeSeriesSpline'
						| 'combo'
						| 'tornado'
						| 'raceline'
						| 'ohlc'
						| 'candleStick'
						| 'polar'
						| 'spiderWeb'
						| 'pieParliament'
						| 'donutParliament'
						| 'pareto'
						| 'waterfall'
						| 'divergingBar'
						| 'boxPlotColumn'
						| 'boxPlotBar';
					/** Background color (CSS color string) */
					bgColor?: string;
					/** Background opacity (0 to 1) */
					bgOpacity?: number;
					/** Background fill type */
					fill?: 'solid' | 'gradient' | 'none';
					/** Array of CSS color strings defining the color palette for chart series */
					colors?: Array<string>;
					/** Font family used for all chart text (CSS font-family string) */
					fontFamily?: string;
					/** Swaps the x-axis and y-axis orientation */
					inverted?: boolean;
					/** Number formatting scheme */
					numberFormat?: 'global' | 'indian';
					/** Controls navigator display (applicable for stock/time-series charts). Accepts auto, true, or false. */
					navigatorStatus?: 'auto' | true | false;
					/** Controls navigator scrollbar display. Accepts auto, true, or false. */
					navigatorScrollBarStatus?: 'auto' | true | false;
					/** Controls range selector display. Accepts auto, true, or false. */
					rangeSelectorStatus?: 'auto' | true | false;
					/** Top margin as a percentage (0 to 100) */
					marginTop?: number;
					/** Bottom margin as a percentage (0 to 100) */
					marginBottom?: number;
					/** Left margin as a percentage (0 to 100) */
					marginLeft?: number;
					/** Right margin as a percentage (0 to 100) */
					marginRight?: number;
					/** Controls animated transitions. Accepts a Boolean or an Object with enabled and duration properties. */
					animation?:
						| boolean
						| {
								/** Enable animation */
								enabled?: boolean;
								/** Animation duration in milliseconds */
								duration?: number;
						  };
					/** Gradient configuration used when fill is gradient */
					gradient?: {
						/** Gradient type */
						type?: 'linear' | 'radial';
						/** Gradient angle (0 to 360 degrees) */
						degree?: number;
						/** Color stops array */
						stops?: Array<{
							/** Color value (CSS color string) */
							color?: string;
							/** Position percentage (0 to 100) */
							position?: number;
						}>;
					};
					/** Chart border settings */
					border?: {
						/** Border type */
						type?: 'none' | 'solid';
						/** Line style type */
						lineType?: 'solid' | 'dashed' | 'dotted' | 'double';
						/** Width in pixels */
						width?: number;
						/** Corner radius in pixels */
						radius?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Box shadow applied to the chart */
					boxShadow?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Shadow type */
						type?: 'outside' | 'inside';
						/** Shadow angle (0 to 360 degrees) */
						degree?: number;
						/** Shadow distance in pixels */
						distance?: number;
						/** Blur amount in pixels */
						blur?: number;
						/** Spread amount in pixels */
						spread?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Credits text displayed on the chart */
					credits?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Text content */
						text?: string;
						/** Font color (CSS color string) */
						fontColor?: string;
						/** Font size (e.g., 11px) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the chart title */
				title?: {
					/** Shows or hides the title */
					enabled?: boolean;
					/** Title text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 20px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart subtitle */
				subtitle?: {
					/** Shows or hides the subtitle */
					enabled?: boolean;
					/** Subtitle text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 14px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart caption (brief note displayed below the chart) */
				caption?: {
					/** Shows or hides the caption */
					enabled?: boolean;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Configures the chart legend */
				legend?: {
					/** Legend visibility */
					status?: 'auto' | 'on' | 'off';
					/** Legend position */
					position?: 'top' | 'bottom' | 'left' | 'right' | 'topRight';
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Legend title */
					title?: {
						/** Shows or hides the legend title */
						enabled?: boolean;
						/** Legend title text string */
						text?: string;
						/** Font color (CSS color string or auto) */
						fontColor?: string;
						/** Font size (e.g., 11px or auto) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the X-axis. Object keyed by zero-based numeric string index for multiple axes. */
				xaxis?: Record<
					string,
					{
						/** Axis type */
						type?: 'category' | 'datetime' | 'linear';
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Displays the axis on the opposite side */
						opposite?: boolean;
						/** Prefix string prepended to axis labels */
						prefix?: string;
						/** Suffix string appended to axis labels */
						suffix?: string;
						/** Maximum value for the axis */
						max?: number;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Label rotation in degrees (Number or auto) */
							rotation?: number | string;
							/** Number of staggered label lines (Number or auto) */
							staggerLines?: number | string;
							/** Label overflow handling */
							textOverflow?: 'ellipsis' | 'wrap' | 'overlap';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
					}
				>;
				/** Configures the Y-axis. Object keyed by zero-based numeric string index for multiple axes. */
				yaxis?: Record<
					string,
					{
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Scale type */
						scaleType?: 'linear' | 'logarithmic';
						/** Base value for logarithmic scale (default 10) */
						baseValue?: number;
						/** Controls how prefix and suffix are applied to axis values */
						yAffixes?: 'fromCurrency' | 'fromPrefixSuffix' | 'none';
						/** Prefix string for Y-axis values */
						prefix?: string;
						/** Suffix string for Y-axis values */
						suffix?: string;
						/** Minimum value for the axis */
						min?: number;
						/** Maximum value for the axis */
						max?: number;
						/** Interval between tick marks */
						tickInterval?: number;
						/** Value formatting and scale abbreviation */
						yFormat?:
							| 'auto'
							| 'none'
							| 'thousand'
							| 'million'
							| 'billion'
							| 'scale_0_001'
							| 'scale_0_01'
							| 'scale_0_1'
							| 'scale_1000'
							| 'scale_1000000'
							| 'custom';
						/** Custom scale divisor, used when yFormat is custom */
						scaleCustomValue?: number;
						/** Whether the axis is visible */
						visible?: boolean;
						/** Places the axis on the opposite side */
						opposite?: boolean;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Y-axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
						/** Reference lines on the axis, keyed by zero-based numeric string index */
						plotLines?: Record<
							string,
							{
								/** Value at which the plot line is drawn */
								value?: number;
								/** Plot line color (CSS color string or auto) */
								lineColor?: string;
								/** Plot line style */
								lineType?:
									| 'Solid'
									| 'Dash'
									| 'Dot'
									| 'DashDot'
									| 'LongDash'
									| 'LongDashDot'
									| 'LongDashDotDot'
									| 'ShortDash'
									| 'ShortDashDot'
									| 'ShortDashDotDot'
									| 'ShortDot';
								/** Plot line width in pixels */
								lineWidth?: number;
								/** Plot line label */
								label?: {
									/** Plot line label text */
									text?: string;
									/** Font color (CSS color string or auto) */
									fontColor?: string;
									/** Font size (e.g., 11px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
								};
							}
						>;
					}
				>;
				/** Per-series visual customization, keyed by zero-based numeric string index */
				seriesProperties?: Record<
					string,
					{
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Fill opacity of bubble markers (0 to 1) */
						bubbleOpacity?: number;
						/** Border for bullish candles */
						upBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Border for bearish candles */
						downBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					}
				>;
				/** Total datalabels displayed on stacked charts showing aggregate values */
				totalDatalabels?: {
					/** Shows or hides total datalabels */
					enabled?: boolean;
					/** Type of total datalabel */
					type?: 'default' | 'custom';
					/** Custom text, used when type is custom */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Total label displayed on the chart (applicable for race bar charts showing running totals) */
				totalLabel?: {
					/** Shows or hides the total label */
					enabled?: boolean;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 26px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Shared default settings applied across all series and axes */
				sharedProperties?: {
					/** Shared series defaults. Supports the same keys as each entry in seriesProperties. Individual series override these values. */
					series?: {
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Fill opacity of bubble markers (0 to 1) */
						bubbleOpacity?: number;
						/** Border for bullish candles */
						upBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Border for bearish candles */
						downBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					};
				};
				/** Controls the chart tooltip displayed on hover */
				tooltip?: {
					/** Enables tooltips on hover */
					enabled?: boolean;
				};
				/** Additional plot configuration options */
				plotOptions?: {
					/** Series plot options */
					series?: {
						/** Controls how X-axis values relate across series. single means shared X values, pair means independent X-Y pairs. */
						relation?: 'single' | 'pair';
					};
					/** Enables group headers for box plot charts */
					groupHeaders?: boolean;
				};
			};
			/** A JSON object containing the chart sheet-level metadata */
			sheetMeta?: {
				/** Controls chart-level display settings at the sheet level */
				chart?: {
					/** If true the chart is visible on the sheet, if false it is hidden */
					visibility?: boolean;
					/** The display name of the chart (plain text string) */
					name?: string;
				};
				/** Defines the chart position and size on the sheet */
				spatialParams?: {
					/** Row index of the top-left corner of the chart */
					sr?: number;
					/** Column index of the top-left corner of the chart */
					sc?: number;
					/** Height of the chart in pixels */
					height?: number;
					/** Width of the chart in pixels */
					width?: number;
				};
				/** Configures how the chart reads and interprets data */
				dataTableOptions?: {
					/** If true, hidden cells in the data range are included in the chart */
					includeHiddenCells?: boolean;
					/** If true, the chart data range automatically expands when new data is added adjacent to the existing range */
					autoExpand?: boolean;
					/** Array of data source ranges. Each entry can be a cell range, named range, table name, named expression, or any formula that returns an array of values. */
					dataSources?: Array<string>;
					/** Specifies whether data series are arranged in rows or columns */
					seriesIn?: 'rows' | 'columns';
					/** If true, the first row of the data range is treated as category or series labels */
					isFirstRowLabel?: boolean;
					/** If true, the first column of the data range is treated as category or series labels */
					isFirstColLabel?: boolean;
					/** Specifies how multiple data sources are combined */
					dataJoinType?: 'horizontal' | 'vertical' | 'auto';
					/** Configures data aggregation and filtering applied to chart data before rendering */
					dataManipulationOptions?: {
						/** Controls data grouping and aggregation */
						aggregationOptions?: {
							/** Enables or disables aggregation */
							isAggregationEnabled?: boolean;
							/** The aggregation function to apply */
							aggregationOperation?:
								| 'NONE'
								| 'count'
								| 'sum'
								| 'countDistinct'
								| 'average'
								| 'min'
								| 'max'
								| 'median'
								| 'actual';
							/** Array of 0-based column indexes of the selected data range to aggregate */
							valueColumns?: Array<number>;
							/** 0-based column index of the selected data range used as the axis grouping column */
							axisColumn?: number;
							/** 0-based column index of the selected data range used as the legend grouping column */
							legendColumn?: number;
							/** Grouping type for the axis column */
							axisGroupingType?:
								| 'default'
								| 'year'
								| 'quarter'
								| 'month'
								| 'day'
								| 'dayOfWeek'
								| 'quarterByWeek'
								| 'monthByYear';
							/** Grouping type for the legend column */
							legendGroupingType?:
								| 'default'
								| 'year'
								| 'quarter'
								| 'month'
								| 'day'
								| 'dayOfWeek'
								| 'quarterByWeek'
								| 'monthByYear';
						};
						/** Controls data filtering before chart rendering */
						filterOptions?: {
							/** Enables or disables filtering */
							isFilterEnabled?: boolean;
							/** Filter direction */
							filterType?: 'top' | 'bottom';
							/** Number of records to include */
							filterCount?: number;
							/** 0-based column index of the selected data range to filter by */
							filterColumn?: number;
						};
					};
				};
				/** Defines cell references that dynamically bind chart text elements to worksheet cells. All cell reference values should be provided as plain text cell references (e.g., =Sheet1.A1) without any encoding. */
				textReferences?: {
					/** Cell reference for the chart title text */
					titleRef?: string;
					/** Cell reference for the chart subtitle text */
					subtitleRef?: string;
					/** Cell reference for total datalabels text */
					totalDatalabelsRef?: string;
					/** Cell reference for the legend title text */
					legendTitleRef?: string;
					/** Per-series text references, keyed by zero-based numeric string index */
					seriesRef?: Record<
						string,
						{
							/** Data label references */
							datalabels?: {
								/** Cell reference for custom data label text */
								custom?: string;
							};
						}
					>;
					/** Per-Y-axis text references, keyed by zero-based numeric string index */
					yAxisRef?: Record<
						string,
						{
							/** Cell reference for the Y-axis title */
							titleRef?: string;
							/** Cell reference for the Y-axis minimum value */
							min?: string;
							/** Cell reference for the Y-axis maximum value */
							max?: string;
							/** Cell reference for the Y-axis tick interval */
							tickInterval?: string;
							/** Per-plot-line text references, keyed by zero-based numeric string index */
							plotLinesRef?: Record<
								string,
								{
									/** Cell reference for the plot line value */
									valueRef?: string;
									/** Cell reference for the plot line label text */
									labelRef?: string;
								}
							>;
						}
					>;
					/** Per-X-axis text references, keyed by zero-based numeric string index */
					xAxisRef?: Record<
						string,
						{
							/** Cell reference for the X-axis title */
							titleRef?: string;
							/** Cell reference for the X-axis suffix */
							suffixRef?: string;
							/** Cell reference for the X-axis prefix */
							prefixRef?: string;
						}
					>;
					/** Text references for shared properties */
					sharedPropsRef?: {
						/** Shared series text references */
						seriesRef?: {
							/** Cell reference for the series threshold value */
							threshold?: string;
						};
					};
				};
				/** Configures the color palette used for the chart series */
				colorPalette?: {
					/** Name of the palette */
					paletteName?:
						| 'palette_1'
						| 'palette_2'
						| 'palette_3'
						| 'palette_4'
						| 'monochromatic_1'
						| 'monochromatic_2'
						| 'monochromatic_3'
						| 'monochromatic_4'
						| 'monochromatic_5'
						| 'monochromatic_6'
						| 'custom';
					/** If true, reverses the order of colors in the palette */
					reversed?: boolean;
					/** CSS color string (e.g., rgb(0, 176, 240)). Only applicable when paletteName is custom. */
					customColor?: string;
				};
			};
		};
	};
	'columns.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose column needs to be deleted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Index position of the column which needs to be deleted */
		column: number;
	};
	'columns.insert': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Column index after which new column to be inserted */
		column: number;
	};
	'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks': {
		/** The resource id of the workbook */
		resource_id: string;
		/** worksheet | range */
		scope: 'worksheet' | 'range';
		/** Name of the worksheet that needs to be locked. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range which needs to be locked */
		start_row?: number;
		/** Start column index of the range which needs to be locked */
		start_column?: number;
		/** End row index of the range which needs to be locked */
		end_row?: number;
		/** End column index of the range which needs to be locked */
		end_column?: number;
		/** Array consisting of email ids of the users for whom the worksheet or range will be locked. At least one of user_emails or external_share_links must be provided. */
		user_emails?: Array<string>;
		/** Optional parameter. Array consisting of external share links for which the worksheet or range will be locked. At least one of user_emails or external_share_links must be provided. */
		external_share_links?: Array<string>;
	};
	'merge.andEmailAsAttachment': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Array of data objects. Each object corresponds to one email with merged document. Keys in the object must match merge field names in the template. Keys can contain any data type (string, number, boolean, etc.). */
		merge_data?: Array<Record<string, ZohoSheetJsonValue>>;
		/** Configuration for email and output document. Specifies email details, attachment naming, and output format. */
		email_settings?: {
			/** Email subject line. Can contain merge field variables using ((field_name)) notation. */
			subject?: string;
			/** Email message body. Can contain merge field variables using ((field_name)) notation. */
			message?: string;
			/** Email recipient address. */
			recipient_email?: string;
			/** Name of the attachment file. Can contain merge field variables using ((field_name)) notation. Variables will be replaced with values from each merge_data record. */
			attachment_name?: string;
			/** Output format of the merged document attached to the email. Supported formats are xlsx and pdf. */
			output_format?: 'xlsx' | 'pdf';
		};
	};
	'merge.andSave': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Optional parameter. Default value is false. If set true, the merge will be completed before the response is returned. The response will contain the details (file_url, file_rid, file_name) of the newly created workbooks. Synchronous merge is limited to a maximum of 3 records. */
		synchronous?: boolean;
		/** Array of data objects. Each object corresponds to one merged document. Keys in the object must match merge field names in the template. Keys can contain any data type (string, number, boolean, etc.). */
		merge_data?: Array<Record<string, ZohoSheetJsonValue>>;
		/** Configuration for the output document(s). Controls the output filename and location. */
		output_settings?: {
			/** Name of the output document. Can contain merge field variables using ((field_name)) notation. Variables will be replaced with values from each merge_data record. If not provided, the template document name will be used. */
			doc_name?: string;
			/** Zoho WorkDrive folder ID where the merged documents will be saved. If not provided, documents will be saved to the default location. */
			folder_id?: string;
		};
	};
	'mergeTemplates.list': Record<string, never>;
	'namedRanges.content.get': {
		/** The resource id of the workbook */
		resource_id: string;
		/** name of the named range */
		name_of_range: string;
	};
	'namedRanges.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Define name for the new named range */
		name_of_range: string;
		/** Name of the worksheet whose range needs to be cleared. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** The range that needs to be defined. For example A1:C8 */
		range: string;
	};
	'namedRanges.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** name of existing named range */
		name_of_range: string;
	};
	'namedRanges.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'namedRanges.update': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the range which needs to be modified */
		name_of_range: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** New range that need to be set. For example A1:D8 */
		range: string;
	};
	'pivotCharts.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the pivot table to create the chart from (required). Example: PivotTable1 */
		pivot_name: string;
		/** Specifies the chart type to be created. Accepts one of the following values:… */
		type:
			| 'col'
			| 'line'
			| 'spline'
			| 'stepLine'
			| 'pie'
			| 'semiPie'
			| 'donut'
			| 'semiDonut'
			| 'area'
			| 'areaSpline'
			| 'stackedArea'
			| 'stackedAreaSpline'
			| 'stackedPercentArea'
			| 'stackedPercentAreaSpline'
			| 'bar'
			| 'wordcloud'
			| 'stackedColumn'
			| 'stackedBar'
			| 'stackedPercentColumn'
			| 'stackedPercentBar'
			| 'groupedColumn'
			| 'groupedBar'
			| 'funnel'
			| 'weightedFunnel'
			| 'bulletColumn'
			| 'bulletBar'
			| 'histogram'
			| 'lineTimeSeries'
			| 'areaTimeSeries'
			| 'areaTimeSeriesSpline'
			| 'combo'
			| 'tornado'
			| 'raceline'
			| 'pieParliament'
			| 'donutParliament'
			| 'pareto'
			| 'waterfall'
			| 'divergingBar';
		/** Optional Parameter. A JSON object to configure the pivot chart's metadata at creation time. It supports two optional top-level keys: chartMeta and sheetMeta. You may provide one or both. */
		meta?: {
			/** A JSON object containing the chart-level metadata. The applicable properties depend on the chart type. */
			chartMeta?: {
				/** Controls the overall chart appearance, including type, background, border, shadow, gradient, font, animation, and credits */
				chart?: {
					/** Chart type */
					type?:
						| 'col'
						| 'line'
						| 'spline'
						| 'stepLine'
						| 'pie'
						| 'semiPie'
						| 'donut'
						| 'semiDonut'
						| 'area'
						| 'areaSpline'
						| 'stackedArea'
						| 'stackedAreaSpline'
						| 'stackedPercentArea'
						| 'stackedPercentAreaSpline'
						| 'bar'
						| 'wordcloud'
						| 'stackedColumn'
						| 'stackedBar'
						| 'stackedPercentColumn'
						| 'stackedPercentBar'
						| 'groupedColumn'
						| 'groupedBar'
						| 'funnel'
						| 'weightedFunnel'
						| 'bulletColumn'
						| 'bulletBar'
						| 'histogram'
						| 'lineTimeSeries'
						| 'areaTimeSeries'
						| 'areaTimeSeriesSpline'
						| 'combo'
						| 'tornado'
						| 'raceline'
						| 'pieParliament'
						| 'donutParliament'
						| 'pareto'
						| 'waterfall'
						| 'divergingBar';
					/** Background color (CSS color string) */
					bgColor?: string;
					/** Background opacity (0 to 1) */
					bgOpacity?: number;
					/** Background fill type */
					fill?: 'solid' | 'gradient' | 'none';
					/** Array of CSS color strings defining the color palette for chart series */
					colors?: Array<string>;
					/** Font family used for all chart text (CSS font-family string) */
					fontFamily?: string;
					/** Swaps the x-axis and y-axis orientation */
					inverted?: boolean;
					/** Number formatting scheme */
					numberFormat?: 'global' | 'indian';
					/** Controls navigator display (applicable for stock/time-series charts). Accepts auto, true, or false. */
					navigatorStatus?: 'auto' | true | false;
					/** Controls navigator scrollbar display. Accepts auto, true, or false. */
					navigatorScrollBarStatus?: 'auto' | true | false;
					/** Controls range selector display. Accepts auto, true, or false. */
					rangeSelectorStatus?: 'auto' | true | false;
					/** Top margin as a percentage (0 to 100) */
					marginTop?: number;
					/** Bottom margin as a percentage (0 to 100) */
					marginBottom?: number;
					/** Left margin as a percentage (0 to 100) */
					marginLeft?: number;
					/** Right margin as a percentage (0 to 100) */
					marginRight?: number;
					/** Controls animated transitions. Accepts a Boolean or an Object with enabled and duration properties. */
					animation?:
						| boolean
						| {
								/** Enable animation */
								enabled?: boolean;
								/** Animation duration in milliseconds */
								duration?: number;
						  };
					/** Gradient configuration used when fill is gradient */
					gradient?: {
						/** Gradient type */
						type?: 'linear' | 'radial';
						/** Gradient angle (0 to 360 degrees) */
						degree?: number;
						/** Color stops array */
						stops?: Array<{
							/** Color value (CSS color string) */
							color?: string;
							/** Position percentage (0 to 100) */
							position?: number;
						}>;
					};
					/** Chart border settings */
					border?: {
						/** Border type */
						type?: 'none' | 'solid';
						/** Line style type */
						lineType?: 'solid' | 'dashed' | 'dotted' | 'double';
						/** Width in pixels */
						width?: number;
						/** Corner radius in pixels */
						radius?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Box shadow applied to the chart */
					boxShadow?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Shadow type */
						type?: 'outside' | 'inside';
						/** Shadow angle (0 to 360 degrees) */
						degree?: number;
						/** Shadow distance in pixels */
						distance?: number;
						/** Blur amount in pixels */
						blur?: number;
						/** Spread amount in pixels */
						spread?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Credits text displayed on the chart */
					credits?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Text content */
						text?: string;
						/** Font color (CSS color string) */
						fontColor?: string;
						/** Font size (e.g., 11px) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the chart title */
				title?: {
					/** Shows or hides the title */
					enabled?: boolean;
					/** Title text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 20px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart subtitle */
				subtitle?: {
					/** Shows or hides the subtitle */
					enabled?: boolean;
					/** Subtitle text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 14px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart caption (brief note displayed below the chart) */
				caption?: {
					/** Shows or hides the caption */
					enabled?: boolean;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Configures the chart legend */
				legend?: {
					/** Legend visibility */
					status?: 'auto' | 'on' | 'off';
					/** Legend position */
					position?: 'top' | 'bottom' | 'left' | 'right' | 'topRight';
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Legend title */
					title?: {
						/** Shows or hides the legend title */
						enabled?: boolean;
						/** Legend title text string */
						text?: string;
						/** Font color (CSS color string or auto) */
						fontColor?: string;
						/** Font size (e.g., 11px or auto) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the X-axis. Object keyed by zero-based numeric string index for multiple axes. */
				xaxis?: Record<
					string,
					{
						/** Axis type */
						type?: 'category' | 'datetime' | 'linear';
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Displays the axis on the opposite side */
						opposite?: boolean;
						/** Prefix string prepended to axis labels */
						prefix?: string;
						/** Suffix string appended to axis labels */
						suffix?: string;
						/** Maximum value for the axis */
						max?: number;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Label rotation in degrees (Number or auto) */
							rotation?: number | string;
							/** Number of staggered label lines (Number or auto) */
							staggerLines?: number | string;
							/** Label overflow handling */
							textOverflow?: 'ellipsis' | 'wrap' | 'overlap';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
					}
				>;
				/** Configures the Y-axis. Object keyed by zero-based numeric string index for multiple axes. */
				yaxis?: Record<
					string,
					{
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Scale type */
						scaleType?: 'linear' | 'logarithmic';
						/** Base value for logarithmic scale (default 10) */
						baseValue?: number;
						/** Controls how prefix and suffix are applied to axis values */
						yAffixes?: 'fromCurrency' | 'fromPrefixSuffix' | 'none';
						/** Prefix string for Y-axis values */
						prefix?: string;
						/** Suffix string for Y-axis values */
						suffix?: string;
						/** Minimum value for the axis */
						min?: number;
						/** Maximum value for the axis */
						max?: number;
						/** Interval between tick marks */
						tickInterval?: number;
						/** Value formatting and scale abbreviation */
						yFormat?:
							| 'auto'
							| 'none'
							| 'thousand'
							| 'million'
							| 'billion'
							| 'scale_0_001'
							| 'scale_0_01'
							| 'scale_0_1'
							| 'scale_1000'
							| 'scale_1000000'
							| 'custom';
						/** Custom scale divisor, used when yFormat is custom */
						scaleCustomValue?: number;
						/** Whether the axis is visible */
						visible?: boolean;
						/** Places the axis on the opposite side */
						opposite?: boolean;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Y-axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
						/** Reference lines on the axis, keyed by zero-based numeric string index */
						plotLines?: Record<
							string,
							{
								/** Value at which the plot line is drawn */
								value?: number;
								/** Plot line color (CSS color string or auto) */
								lineColor?: string;
								/** Plot line style */
								lineType?:
									| 'Solid'
									| 'Dash'
									| 'Dot'
									| 'DashDot'
									| 'LongDash'
									| 'LongDashDot'
									| 'LongDashDotDot'
									| 'ShortDash'
									| 'ShortDashDot'
									| 'ShortDashDotDot'
									| 'ShortDot';
								/** Plot line width in pixels */
								lineWidth?: number;
								/** Plot line label */
								label?: {
									/** Plot line label text */
									text?: string;
									/** Font color (CSS color string or auto) */
									fontColor?: string;
									/** Font size (e.g., 11px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
								};
							}
						>;
					}
				>;
				/** Per-series visual customization, keyed by zero-based numeric string index */
				seriesProperties?: Record<
					string,
					{
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					}
				>;
				/** Total datalabels displayed on stacked charts showing aggregate values */
				totalDatalabels?: {
					/** Shows or hides total datalabels */
					enabled?: boolean;
					/** Type of total datalabel */
					type?: 'default' | 'custom';
					/** Custom text, used when type is custom */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Shared default settings applied across all series and axes */
				sharedProperties?: {
					/** Shared series defaults. Supports the same keys as each entry in seriesProperties. Individual series override these values. */
					series?: {
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					};
				};
				/** Controls the chart tooltip displayed on hover */
				tooltip?: {
					/** Enables tooltips on hover */
					enabled?: boolean;
				};
				/** Additional plot configuration options */
				plotOptions?: {
					/** Series plot options */
					series?: {
						/** Controls how X-axis values relate across series. single means shared X values, pair means independent X-Y pairs. */
						relation?: 'single' | 'pair';
					};
					/** Enables group headers for box plot charts */
					groupHeaders?: boolean;
				};
			};
			/** A JSON object containing the chart sheet-level metadata */
			sheetMeta?: {
				/** Controls chart-level display settings at the sheet level */
				chart?: {
					/** If true the chart is visible on the sheet, if false it is hidden */
					visibility?: boolean;
					/** The display name of the chart (plain text string) */
					name?: string;
				};
				/** Defines the chart position and size on the sheet */
				spatialParams?: {
					/** Row index of the top-left corner of the chart */
					sr?: number;
					/** Column index of the top-left corner of the chart */
					sc?: number;
					/** Height of the chart in pixels */
					height?: number;
					/** Width of the chart in pixels */
					width?: number;
				};
				/** Defines cell references that dynamically bind chart text elements to worksheet cells. All cell reference values should be provided as plain text cell references (e.g., =Sheet1.A1) without any encoding. */
				textReferences?: {
					/** Cell reference for the chart title text */
					titleRef?: string;
					/** Cell reference for the chart subtitle text */
					subtitleRef?: string;
					/** Cell reference for total datalabels text */
					totalDatalabelsRef?: string;
					/** Cell reference for the legend title text */
					legendTitleRef?: string;
					/** Per-series text references, keyed by zero-based numeric string index */
					seriesRef?: Record<
						string,
						{
							/** Data label references */
							datalabels?: {
								/** Cell reference for custom data label text */
								custom?: string;
							};
						}
					>;
					/** Per-Y-axis text references, keyed by zero-based numeric string index */
					yAxisRef?: Record<
						string,
						{
							/** Cell reference for the Y-axis title */
							titleRef?: string;
							/** Cell reference for the Y-axis minimum value */
							min?: string;
							/** Cell reference for the Y-axis maximum value */
							max?: string;
							/** Cell reference for the Y-axis tick interval */
							tickInterval?: string;
							/** Per-plot-line text references, keyed by zero-based numeric string index */
							plotLinesRef?: Record<
								string,
								{
									/** Cell reference for the plot line value */
									valueRef?: string;
									/** Cell reference for the plot line label text */
									labelRef?: string;
								}
							>;
						}
					>;
					/** Per-X-axis text references, keyed by zero-based numeric string index */
					xAxisRef?: Record<
						string,
						{
							/** Cell reference for the X-axis title */
							titleRef?: string;
							/** Cell reference for the X-axis suffix */
							suffixRef?: string;
							/** Cell reference for the X-axis prefix */
							prefixRef?: string;
						}
					>;
					/** Text references for shared properties */
					sharedPropsRef?: {
						/** Shared series text references */
						seriesRef?: {
							/** Cell reference for the series threshold value */
							threshold?: string;
						};
					};
				};
				/** Configures the color palette used for the chart series */
				colorPalette?: {
					/** Name of the palette */
					paletteName?:
						| 'palette_1'
						| 'palette_2'
						| 'palette_3'
						| 'palette_4'
						| 'monochromatic_1'
						| 'monochromatic_2'
						| 'monochromatic_3'
						| 'monochromatic_4'
						| 'monochromatic_5'
						| 'monochromatic_6'
						| 'custom';
					/** If true, reverses the order of colors in the palette */
					reversed?: boolean;
					/** CSS color string (e.g., rgb(0, 176, 240)). Only applicable when paletteName is custom. */
					customColor?: string;
				};
			};
		};
	};
	'pivotCharts.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. When provided (without chart_ids), all pivot charts on this worksheet will be deleted. Mutually exclusive with chart_ids. Example: Sheet1 */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Mutually exclusive with chart_ids. Example: 0# */
		worksheet_id?: string;
		/** Array of pivot chart IDs to be deleted. A maximum of 10 chart IDs can be provided per call. Mutually exclusive with worksheet_name/worksheet_id. */
		chart_ids?: Array<string>;
	};
	'pivotCharts.list': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet to filter pivot charts by (optional). Only pivot charts on this sheet will be returned. Provide either worksheet_name or worksheet_id. Example: Sheet1 */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name (optional). Example: 0# */
		worksheet_id?: string;
	};
	'pivotCharts.update': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Chart ID of the pivot chart to be updated. */
		chart_id?: string;
		/** Optional Parameter. A JSON object to configure the pivot chart's metadata at creation time. It supports two optional top-level keys: chartMeta and sheetMeta. You may provide one or both. */
		meta?: {
			/** A JSON object containing the chart-level metadata. The applicable properties depend on the chart type. */
			chartMeta?: {
				/** Controls the overall chart appearance, including type, background, border, shadow, gradient, font, animation, and credits */
				chart?: {
					/** Chart type */
					type?:
						| 'col'
						| 'line'
						| 'spline'
						| 'stepLine'
						| 'pie'
						| 'semiPie'
						| 'donut'
						| 'semiDonut'
						| 'area'
						| 'areaSpline'
						| 'stackedArea'
						| 'stackedAreaSpline'
						| 'stackedPercentArea'
						| 'stackedPercentAreaSpline'
						| 'bar'
						| 'wordcloud'
						| 'stackedColumn'
						| 'stackedBar'
						| 'stackedPercentColumn'
						| 'stackedPercentBar'
						| 'groupedColumn'
						| 'groupedBar'
						| 'funnel'
						| 'weightedFunnel'
						| 'bulletColumn'
						| 'bulletBar'
						| 'histogram'
						| 'lineTimeSeries'
						| 'areaTimeSeries'
						| 'areaTimeSeriesSpline'
						| 'combo'
						| 'tornado'
						| 'raceline'
						| 'pieParliament'
						| 'donutParliament'
						| 'pareto'
						| 'waterfall'
						| 'divergingBar';
					/** Background color (CSS color string) */
					bgColor?: string;
					/** Background opacity (0 to 1) */
					bgOpacity?: number;
					/** Background fill type */
					fill?: 'solid' | 'gradient' | 'none';
					/** Array of CSS color strings defining the color palette for chart series */
					colors?: Array<string>;
					/** Font family used for all chart text (CSS font-family string) */
					fontFamily?: string;
					/** Swaps the x-axis and y-axis orientation */
					inverted?: boolean;
					/** Number formatting scheme */
					numberFormat?: 'global' | 'indian';
					/** Controls navigator display (applicable for stock/time-series charts). Accepts auto, true, or false. */
					navigatorStatus?: 'auto' | true | false;
					/** Controls navigator scrollbar display. Accepts auto, true, or false. */
					navigatorScrollBarStatus?: 'auto' | true | false;
					/** Controls range selector display. Accepts auto, true, or false. */
					rangeSelectorStatus?: 'auto' | true | false;
					/** Top margin as a percentage (0 to 100) */
					marginTop?: number;
					/** Bottom margin as a percentage (0 to 100) */
					marginBottom?: number;
					/** Left margin as a percentage (0 to 100) */
					marginLeft?: number;
					/** Right margin as a percentage (0 to 100) */
					marginRight?: number;
					/** Controls animated transitions. Accepts a Boolean or an Object with enabled and duration properties. */
					animation?:
						| boolean
						| {
								/** Enable animation */
								enabled?: boolean;
								/** Animation duration in milliseconds */
								duration?: number;
						  };
					/** Gradient configuration used when fill is gradient */
					gradient?: {
						/** Gradient type */
						type?: 'linear' | 'radial';
						/** Gradient angle (0 to 360 degrees) */
						degree?: number;
						/** Color stops array */
						stops?: Array<{
							/** Color value (CSS color string) */
							color?: string;
							/** Position percentage (0 to 100) */
							position?: number;
						}>;
					};
					/** Chart border settings */
					border?: {
						/** Border type */
						type?: 'none' | 'solid';
						/** Line style type */
						lineType?: 'solid' | 'dashed' | 'dotted' | 'double';
						/** Width in pixels */
						width?: number;
						/** Corner radius in pixels */
						radius?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Box shadow applied to the chart */
					boxShadow?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Shadow type */
						type?: 'outside' | 'inside';
						/** Shadow angle (0 to 360 degrees) */
						degree?: number;
						/** Shadow distance in pixels */
						distance?: number;
						/** Blur amount in pixels */
						blur?: number;
						/** Spread amount in pixels */
						spread?: number;
						/** Color value (CSS color string) */
						color?: string;
						/** Opacity value (0 to 1) */
						opacity?: number;
					};
					/** Credits text displayed on the chart */
					credits?: {
						/** Enable this feature */
						enabled?: boolean;
						/** Text content */
						text?: string;
						/** Font color (CSS color string) */
						fontColor?: string;
						/** Font size (e.g., 11px) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the chart title */
				title?: {
					/** Shows or hides the title */
					enabled?: boolean;
					/** Title text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 20px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart subtitle */
				subtitle?: {
					/** Shows or hides the subtitle */
					enabled?: boolean;
					/** Subtitle text string */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 14px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Horizontal alignment */
					hAlign?: 'left' | 'center' | 'right';
				};
				/** Configures the chart caption (brief note displayed below the chart) */
				caption?: {
					/** Shows or hides the caption */
					enabled?: boolean;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Configures the chart legend */
				legend?: {
					/** Legend visibility */
					status?: 'auto' | 'on' | 'off';
					/** Legend position */
					position?: 'top' | 'bottom' | 'left' | 'right' | 'topRight';
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
					/** Legend title */
					title?: {
						/** Shows or hides the legend title */
						enabled?: boolean;
						/** Legend title text string */
						text?: string;
						/** Font color (CSS color string or auto) */
						fontColor?: string;
						/** Font size (e.g., 11px or auto) */
						fontSize?: string;
						/** Font style */
						fontStyle?: 'normal' | 'italic';
						/** Font weight */
						fontWeight?: 'normal' | 'bold';
					};
				};
				/** Configures the X-axis. Object keyed by zero-based numeric string index for multiple axes. */
				xaxis?: Record<
					string,
					{
						/** Axis type */
						type?: 'category' | 'datetime' | 'linear';
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Displays the axis on the opposite side */
						opposite?: boolean;
						/** Prefix string prepended to axis labels */
						prefix?: string;
						/** Suffix string appended to axis labels */
						suffix?: string;
						/** Maximum value for the axis */
						max?: number;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Label rotation in degrees (Number or auto) */
							rotation?: number | string;
							/** Number of staggered label lines (Number or auto) */
							staggerLines?: number | string;
							/** Label overflow handling */
							textOverflow?: 'ellipsis' | 'wrap' | 'overlap';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
					}
				>;
				/** Configures the Y-axis. Object keyed by zero-based numeric string index for multiple axes. */
				yaxis?: Record<
					string,
					{
						/** Reverses the axis direction */
						reversed?: boolean;
						/** Scale type */
						scaleType?: 'linear' | 'logarithmic';
						/** Base value for logarithmic scale (default 10) */
						baseValue?: number;
						/** Controls how prefix and suffix are applied to axis values */
						yAffixes?: 'fromCurrency' | 'fromPrefixSuffix' | 'none';
						/** Prefix string for Y-axis values */
						prefix?: string;
						/** Suffix string for Y-axis values */
						suffix?: string;
						/** Minimum value for the axis */
						min?: number;
						/** Maximum value for the axis */
						max?: number;
						/** Interval between tick marks */
						tickInterval?: number;
						/** Value formatting and scale abbreviation */
						yFormat?:
							| 'auto'
							| 'none'
							| 'thousand'
							| 'million'
							| 'billion'
							| 'scale_0_001'
							| 'scale_0_01'
							| 'scale_0_1'
							| 'scale_1000'
							| 'scale_1000000'
							| 'custom';
						/** Custom scale divisor, used when yFormat is custom */
						scaleCustomValue?: number;
						/** Whether the axis is visible */
						visible?: boolean;
						/** Places the axis on the opposite side */
						opposite?: boolean;
						/** Axis line color (CSS color string or auto) */
						lineColor?: string;
						/** Axis line width in pixels */
						lineWidth?: number;
						/** Enables major tick marks */
						majorTickEnabled?: boolean;
						/** Major tick mark position */
						majorTickPosition?: 'outside' | 'inside';
						/** Major tick mark length in pixels */
						majorTickLength?: number;
						/** Major tick mark width in pixels */
						majorTickWidth?: number;
						/** Major tick mark color (CSS color string or auto) */
						majorTickColor?: string;
						/** Enables minor tick marks */
						minorTickEnabled?: boolean;
						/** Minor tick mark position */
						minorTickPosition?: 'outside' | 'inside';
						/** Minor tick mark length in pixels */
						minorTickLength?: number;
						/** Minor tick mark width in pixels */
						minorTickWidth?: number;
						/** Minor tick mark color (CSS color string or auto) */
						minorTickColor?: string;
						/** Y-axis label settings */
						labels?: {
							/** Shows or hides the axis labels */
							enabled?: boolean;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
						};
						/** Axis title */
						title?: {
							/** Shows or hides the axis title */
							enabled?: boolean;
							/** Axis title text string */
							text?: string;
							/** Font size (e.g., 11px or auto) */
							fontSize?: string;
							/** Font color (CSS color string or auto) */
							fontColor?: string;
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Font style */
							fontStyle?: 'normal' | 'italic';
						};
						/** Grid line settings */
						gridLines?: {
							/** Enables major grid lines */
							majorGLEnabled?: boolean;
							/** Major grid line count (Number or auto) */
							majorGLCount?: number | string;
							/** Major grid line style */
							majorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Major grid line color (CSS color string or auto) */
							majorGLColor?: string;
							/** Major grid line opacity (0 to 1) */
							majorGLOpacity?: number;
							/** Major grid line width in pixels */
							majorGLWidth?: number;
							/** Enables minor grid lines */
							minorGLEnabled?: boolean;
							/** Minor grid line style */
							minorGLType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Minor grid line color (CSS color string or auto) */
							minorGLColor?: string;
							/** Minor grid line opacity (0 to 1) */
							minorGLOpacity?: number;
							/** Minor grid line width in pixels */
							minorGLWidth?: number;
						};
						/** Reference lines on the axis, keyed by zero-based numeric string index */
						plotLines?: Record<
							string,
							{
								/** Value at which the plot line is drawn */
								value?: number;
								/** Plot line color (CSS color string or auto) */
								lineColor?: string;
								/** Plot line style */
								lineType?:
									| 'Solid'
									| 'Dash'
									| 'Dot'
									| 'DashDot'
									| 'LongDash'
									| 'LongDashDot'
									| 'LongDashDotDot'
									| 'ShortDash'
									| 'ShortDashDot'
									| 'ShortDashDotDot'
									| 'ShortDot';
								/** Plot line width in pixels */
								lineWidth?: number;
								/** Plot line label */
								label?: {
									/** Plot line label text */
									text?: string;
									/** Font color (CSS color string or auto) */
									fontColor?: string;
									/** Font size (e.g., 11px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
								};
							}
						>;
					}
				>;
				/** Per-series visual customization, keyed by zero-based numeric string index */
				seriesProperties?: Record<
					string,
					{
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Border for bullish candles */
						upBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Border for bearish candles */
						downBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					}
				>;
				/** Total datalabels displayed on stacked charts showing aggregate values */
				totalDatalabels?: {
					/** Shows or hides total datalabels */
					enabled?: boolean;
					/** Type of total datalabel */
					type?: 'default' | 'custom';
					/** Custom text, used when type is custom */
					text?: string;
					/** Font color (CSS color string or auto) */
					fontColor?: string;
					/** Font size (e.g., 12px or auto) */
					fontSize?: string;
					/** Font style */
					fontStyle?: 'normal' | 'italic';
					/** Font weight */
					fontWeight?: 'normal' | 'bold';
				};
				/** Shared default settings applied across all series and axes */
				sharedProperties?: {
					/** Shared series defaults. Supports the same keys as each entry in seriesProperties. Individual series override these values. */
					series?: {
						/** Override chart type for this series (combo charts) */
						type?:
							| 'line'
							| 'spline'
							| 'stepLine'
							| 'col'
							| 'area'
							| 'areaSpline'
							| 'scatter'
							| 'bar';
						/** Series color (CSS color string) */
						color?: string;
						/** Series opacity (0 to 1) */
						opacity?: number;
						/** Whether the series appears in the legend */
						showInLegend?: boolean;
						/** Y-axis index this series is mapped to (0-based) */
						yAxis?: number;
						/** Threshold value for coloring negative values differently (Number or NO_THRESHOLD) */
						threshold?: number | string;
						/** Color for values below the threshold (CSS color string) */
						negativeColor?: string;
						/** Opacity for negative values (0 to 1) */
						negativeOpacity?: number;
						/** Number of decimal places */
						decimals?: number;
						/** Enables data sorting for this series */
						sortEnabled?: boolean;
						/** Sort order */
						sortOrder?: 'ascending' | 'descending';
						/** Key to sort by */
						sortKey?: 'y' | 'name';
						/** Fill type */
						fill?: 'solid' | 'gradient' | 'none';
						/** Connects data points across null values (line and area charts) */
						connectNulls?: boolean;
						/** Shows data point markers */
						markerStatus?: boolean;
						/** Marker shape */
						markerShape?:
							| 'circle'
							| 'square'
							| 'triangle'
							| 'triangle-down'
							| 'diamond';
						/** Marker radius (Number or auto) */
						markerSize?: number | string;
						/** Marker fill color (CSS color string or auto) */
						markerColor?: string;
						/** Marker border color (CSS color string, auto, or none) */
						markerBorderColor?: string;
						/** Dash style */
						lineType?:
							| 'Solid'
							| 'Dash'
							| 'DashDot'
							| 'Dot'
							| 'LongDash'
							| 'LongDashDot'
							| 'LongDashDotDot'
							| 'ShortDash'
							| 'ShortDashDot'
							| 'ShortDashDotDot'
							| 'ShortDot';
						/** Line width in pixels */
						lineWidth?: number;
						/** Fill opacity of the area below the line (0 to 1) */
						areaOpacity?: number;
						/** Area line interpolation */
						areaLineType?: 'smooth' | 'step' | 'sharp';
						/** Area border or outline line color (CSS color string or auto) */
						lineColor?: string;
						/** Padding between bars or columns within a group (0 to 1) */
						pointPadding?: number;
						/** Padding between groups of bars or columns (0 to 1) */
						groupPadding?: number;
						/** Start angle in degrees */
						startAngle?: number;
						/** End angle in degrees */
						endAngle?: number;
						/** Inner hole size for donut charts (CSS percentage string) */
						innerSize?: string;
						/** Color for increase or bullish bars (CSS color string) */
						upColor?: string;
						/** Color for decrease or bearish bars (CSS color string) */
						downColor?: string;
						/** Color for total or summary bars (CSS color string) */
						totalColor?: string;
						/** Opacity for increase bars (0 to 1) */
						upOpacity?: number;
						/** Opacity for decrease bars (0 to 1) */
						downOpacity?: number;
						/** Opacity for total bars (0 to 1) */
						totalOpacity?: number;
						/** Fill type for increase or bullish bars */
						upFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for decrease or bearish bars */
						downFill?: 'solid' | 'gradient' | 'none';
						/** Fill type for total bars */
						totalFill?: 'solid' | 'gradient' | 'none';
						/** Gradient for increase bars */
						upColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for decrease bars */
						downColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Gradient for total bars */
						totalColorGradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Enables cumulative calculation over time */
						enableCumulation?: boolean;
						/** Where the animation stops */
						stopAt?: 'last' | 'first';
						/** Timeline slider configuration */
						slider?: {
							/** Number of slider ticks */
							ticks?: number;
							/** Slider label settings */
							labels?: {
								/** Shows or hides the slider labels */
								enabled?: boolean;
								/** Font color (CSS color string or auto) */
								fontColor?: string;
								/** Font size (e.g., 14px or auto) */
								fontSize?: string;
								/** Font style */
								fontStyle?: 'normal' | 'italic';
								/** Font weight */
								fontWeight?: 'normal' | 'bold';
							};
						};
						/** Data point image settings */
						images?: {
							/** Series image settings */
							series?: {
								/** Image position */
								position?: 'bar' | 'axis';
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
							/** Caption image settings */
							caption?: {
								/** Enable this feature */
								enabled?: boolean;
								/** Image clipping settings */
								clip?: {
									/** Clip shape */
									shape?: 'rounded' | 'rect';
								};
							};
						};
						/** Target marker configuration */
						targetOptions?: {
							/** Target marker color (CSS color string) */
							color?: string;
						};
						/** Border for bullish candles */
						upBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Border for bearish candles */
						downBorder?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Color for outlier markers (CSS color string or auto) */
						outliersColor?: string;
						/** Color for mean markers (CSS color string or auto) */
						meanColor?: string;
						/** Color for whisker lines (CSS color string or auto) */
						whiskersColor?: string;
						/** Color for median line (CSS color string or auto) */
						medianColor?: string;
						/** Displays outlier markers */
						showOutliers?: boolean;
						/** Displays mean markers */
						showMeanMarkers?: boolean;
						/** Series fill gradient */
						gradient?: {
							/** Gradient type */
							type?: 'linear' | 'radial';
							/** Gradient angle (0 to 360 degrees) */
							degree?: number;
							/** Color stops array */
							stops?: Array<{
								/** Color value (CSS color string) */
								color?: string;
								/** Position percentage (0 to 100) */
								position?: number;
							}>;
						};
						/** Series element border */
						border?: {
							/** Border type */
							type?: 'none' | 'solid';
							/** Width in pixels */
							width?: number;
							/** Corner radius in pixels (Number or auto) */
							radius?: number | string;
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
						};
						/** Series element shadow */
						shadow?: {
							/** Shadow type */
							type?: 'none' | 'outside';
							/** Color value (CSS color string or auto) */
							color?: string;
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Spread amount in pixels */
							spread?: number;
							/** Shadow distance in pixels */
							distance?: number;
							/** Shadow angle (0 to 360 degrees) */
							degree?: number;
						};
						/** Trendline for the series */
						trendline?: {
							/** Shows or hides the trendline */
							enabled?: boolean;
							/** Trendline type */
							type?:
								| 'linear'
								| 'power'
								| 'exponential'
								| 'logarithmic'
								| 'polynomial'
								| 'movingAverage';
							/** Order for polynomial, or period for moving average */
							order?: number;
							/** Trendline color (CSS color string or auto) */
							color?: string;
							/** Trendline style */
							lineType?:
								| 'Solid'
								| 'Dash'
								| 'Dot'
								| 'DashDot'
								| 'LongDash'
								| 'LongDashDot'
								| 'LongDashDotDot'
								| 'ShortDash'
								| 'ShortDashDot'
								| 'ShortDashDotDot'
								| 'ShortDot';
							/** Opacity value (0 to 1) */
							opacity?: number;
							/** Fill type */
							fill?: 'solid' | 'none';
						};
						/** Data label settings */
						datalabels?: {
							/** Data label visibility */
							status?: 'auto' | 'on' | 'off';
							/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
							format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
							/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
							position?:
								| 'top'
								| 'bottom'
								| 'left'
								| 'right'
								| 'outsideEnd'
								| 'insideEnd'
								| 'insideMiddle'
								| 'insideBase'
								| 'outside'
								| 'inside'
								| 'auto';
							/** Font color (CSS color string, auto, or pickSeriesColor) */
							fontColor?: string;
							/** Font size (e.g., 14px or auto) */
							fontSize?: string;
							/** Font style */
							fontStyle?: 'normal' | 'italic';
							/** Font weight */
							fontWeight?: 'normal' | 'bold';
							/** Data label background fill type */
							fill?: 'none' | 'solid' | 'gradient';
							/** Background color (CSS color string or auto) */
							bgColor?: string;
							/** Background opacity (0 to 1) */
							bgOpacity?: number;
							/** Data label shape */
							shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
							/** Horizontal offset in pixels */
							x?: number;
							/** Vertical offset in pixels */
							y?: number;
							/** Rotation angle in degrees */
							rotation?: number;
							/** Custom string appended when format includes C */
							custom?: string;
							/** Separator between format tokens */
							separator?: 'comma' | 'semicolon' | 'period' | 'space' | 'none';
							/** Data label border */
							border?: {
								/** Border type */
								type?: 'none' | 'solid';
								/** Width in pixels */
								width?: number;
								/** Color value (CSS color string or auto) */
								color?: string;
								/** Opacity value (0 to 1) */
								opacity?: number;
							};
						};
						/** Per-data-point overrides, keyed by zero-based numeric string index */
						dataProperties?: Record<
							string,
							{
								/** Data point color (CSS color string) */
								color?: string;
								/** Data point opacity (0 to 1) */
								opacity?: number;
								/** Slices the data point out of the pie or donut */
								sliced?: boolean;
								/** Shows the data point marker */
								markerStatus?: boolean;
								/** Marker shape */
								markerShape?:
									| 'circle'
									| 'square'
									| 'triangle'
									| 'triangle-down'
									| 'diamond';
								/** Marker radius (Number or auto) */
								markerSize?: number | string;
								/** Marker fill color (CSS color string or auto) */
								markerColor?: string;
								/** Marker border color (CSS color string, auto, or none) */
								markerBorderColor?: string;
								/** Fill type */
								fill?: 'solid' | 'gradient' | 'none';
								/** Data point fill gradient */
								gradient?: {
									/** Gradient type */
									type?: 'linear' | 'radial';
									/** Gradient angle (0 to 360 degrees) */
									degree?: number;
									/** Color stops array */
									stops?: Array<{
										/** Color value (CSS color string) */
										color?: string;
										/** Position percentage (0 to 100) */
										position?: number;
									}>;
								};
								/** Series element border */
								border?: {
									/** Border type */
									type?: 'none' | 'solid';
									/** Width in pixels */
									width?: number;
									/** Corner radius in pixels (Number or auto) */
									radius?: number | string;
									/** Color value (CSS color string or auto) */
									color?: string;
									/** Opacity value (0 to 1) */
									opacity?: number;
								};
								/** Data label settings for this data point */
								datalabels?: {
									/** Data label visibility */
									status?: 'auto' | 'on' | 'off';
									/** Format tokens - V for Value, L for Label, S for Series Name, P for Percentage, C for Custom */
									format?: Array<'V' | 'L' | 'S' | 'P' | 'C'>;
									/** Data label position. Varies by chart type - line and area accept top, bottom, left, right; column and bar accept outsideEnd, insideEnd, insideMiddle, insideBase; pie, donut and funnel accept outside, inside. */
									position?:
										| 'top'
										| 'bottom'
										| 'left'
										| 'right'
										| 'outsideEnd'
										| 'insideEnd'
										| 'insideMiddle'
										| 'insideBase'
										| 'outside'
										| 'inside'
										| 'auto';
									/** Font color (CSS color string, auto, or pickSeriesColor) */
									fontColor?: string;
									/** Font size (e.g., 14px or auto) */
									fontSize?: string;
									/** Font style */
									fontStyle?: 'normal' | 'italic';
									/** Font weight */
									fontWeight?: 'normal' | 'bold';
									/** Data label background fill type */
									fill?: 'none' | 'solid' | 'gradient';
									/** Background color (CSS color string or auto) */
									bgColor?: string;
									/** Background opacity (0 to 1) */
									bgOpacity?: number;
									/** Data label shape */
									shape?: 'roundedRect' | 'rect' | 'circle' | 'ellipse';
									/** Horizontal offset in pixels */
									x?: number;
									/** Vertical offset in pixels */
									y?: number;
									/** Rotation angle in degrees */
									rotation?: number;
									/** Custom string appended when format includes C */
									custom?: string;
									/** Separator between format tokens */
									separator?:
										| 'comma'
										| 'semicolon'
										| 'period'
										| 'space'
										| 'none';
									/** Data label border */
									border?: {
										/** Border type */
										type?: 'none' | 'solid';
										/** Width in pixels */
										width?: number;
										/** Color value (CSS color string or auto) */
										color?: string;
										/** Opacity value (0 to 1) */
										opacity?: number;
									};
								};
							}
						>;
					};
				};
				/** Controls the chart tooltip displayed on hover */
				tooltip?: {
					/** Enables tooltips on hover */
					enabled?: boolean;
				};
				/** Additional plot configuration options */
				plotOptions?: {
					/** Series plot options */
					series?: {
						/** Controls how X-axis values relate across series. single means shared X values, pair means independent X-Y pairs. */
						relation?: 'single' | 'pair';
					};
					/** Enables group headers for box plot charts */
					groupHeaders?: boolean;
				};
			};
			/** A JSON object containing the chart sheet-level metadata */
			sheetMeta?: {
				/** Controls chart-level display settings at the sheet level */
				chart?: {
					/** If true the chart is visible on the sheet, if false it is hidden */
					visibility?: boolean;
					/** The display name of the chart (plain text string) */
					name?: string;
				};
				/** Defines the chart position and size on the sheet */
				spatialParams?: {
					/** Row index of the top-left corner of the chart */
					sr?: number;
					/** Column index of the top-left corner of the chart */
					sc?: number;
					/** Height of the chart in pixels */
					height?: number;
					/** Width of the chart in pixels */
					width?: number;
				};
				/** Defines cell references that dynamically bind chart text elements to worksheet cells. All cell reference values should be provided as plain text cell references (e.g., =Sheet1.A1) without any encoding. */
				textReferences?: {
					/** Cell reference for the chart title text */
					titleRef?: string;
					/** Cell reference for the chart subtitle text */
					subtitleRef?: string;
					/** Cell reference for total datalabels text */
					totalDatalabelsRef?: string;
					/** Cell reference for the legend title text */
					legendTitleRef?: string;
					/** Per-series text references, keyed by zero-based numeric string index */
					seriesRef?: Record<
						string,
						{
							/** Data label references */
							datalabels?: {
								/** Cell reference for custom data label text */
								custom?: string;
							};
						}
					>;
					/** Per-Y-axis text references, keyed by zero-based numeric string index */
					yAxisRef?: Record<
						string,
						{
							/** Cell reference for the Y-axis title */
							titleRef?: string;
							/** Cell reference for the Y-axis minimum value */
							min?: string;
							/** Cell reference for the Y-axis maximum value */
							max?: string;
							/** Cell reference for the Y-axis tick interval */
							tickInterval?: string;
							/** Per-plot-line text references, keyed by zero-based numeric string index */
							plotLinesRef?: Record<
								string,
								{
									/** Cell reference for the plot line value */
									valueRef?: string;
									/** Cell reference for the plot line label text */
									labelRef?: string;
								}
							>;
						}
					>;
					/** Per-X-axis text references, keyed by zero-based numeric string index */
					xAxisRef?: Record<
						string,
						{
							/** Cell reference for the X-axis title */
							titleRef?: string;
							/** Cell reference for the X-axis suffix */
							suffixRef?: string;
							/** Cell reference for the X-axis prefix */
							prefixRef?: string;
						}
					>;
					/** Text references for shared properties */
					sharedPropsRef?: {
						/** Shared series text references */
						seriesRef?: {
							/** Cell reference for the series threshold value */
							threshold?: string;
						};
					};
				};
				/** Configures the color palette used for the chart series */
				colorPalette?: {
					/** Name of the palette */
					paletteName?:
						| 'palette_1'
						| 'palette_2'
						| 'palette_3'
						| 'palette_4'
						| 'monochromatic_1'
						| 'monochromatic_2'
						| 'monochromatic_3'
						| 'monochromatic_4'
						| 'monochromatic_5'
						| 'monochromatic_6'
						| 'custom';
					/** If true, reverses the order of colors in the palette */
					reversed?: boolean;
					/** CSS color string (e.g., rgb(0, 176, 240)). Only applicable when paletteName is custom. */
					customColor?: string;
				};
			};
		};
	};
	'pivotTables.copy': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the source pivot table to copy (required). Example: PivotTable1 */
		pivot_name: string;
		/** Whether to place the copy on a new sheet (optional, default false). If true, target params are not required. Example: false */
		is_new_sheet?: boolean;
		/** Worksheet name for the copy location (provide either this or target_worksheet_id, required if is_new_sheet is false). Example: Sheet2 */
		target_worksheet_name: string;
		/** Worksheet ID for the copy location (provide either this or target_worksheet_name, required if is_new_sheet is false). Example: 0# */
		target_worksheet_id: string;
		/** 1-based start row for the copy location (required if is_new_sheet is false). Example: 1 */
		target_start_row: number;
		/** 1-based start column for the copy location (required if is_new_sheet is false). Example: 1 */
		target_start_column: number;
		/** Whether to overwrite existing data at the target location (optional, default false). Example: false */
		overwrite_data?: boolean;
	};
	'pivotTables.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the source table or named range (optional if source range is provided). Example: Table1 */
		source_name?: string;
		/** Worksheet name of the source range (provide either this or source_worksheet_id, required if source_name is not provided). Example: Sheet1 */
		source_worksheet_name?: string;
		/** Alternatively source_worksheet_id can be used instead of source_worksheet_name. Example: 0# */
		source_worksheet_id?: string;
		/** Start row of the source range (1-based, required if source_name is not provided). Example: 1 */
		source_start_row?: number;
		/** Start column of the source range (1-based, required if source_name is not provided). Example: 1 */
		source_start_column?: number;
		/** End row of the source range (1-based, required if source_name is not provided). Example: 20 */
		source_end_row?: number;
		/** End column of the source range (1-based, required if source_name is not provided). Example: 4 */
		source_end_column?: number;
		/** Whether to create the pivot table in a new sheet (optional, default false). Example: false */
		is_new_sheet?: boolean;
		/** Worksheet name where the pivot table will be placed (provide either this or target_worksheet_id, required if is_new_sheet is false). Example: Sheet2 */
		target_worksheet_name: string;
		/** Alternatively target_worksheet_id can be used instead of target_worksheet_name. Example: 0# */
		target_worksheet_id?: string;
		/** Start row for pivot table placement (1-based, required if is_new_sheet is false). Example: 1 */
		target_start_row: number;
		/** Start column for pivot table placement (1-based, required if is_new_sheet is false). Example: 1 */
		target_start_column: number;
		/** Whether to overwrite existing data at the target location (optional, default false). Example: false */
		overwrite_data?: boolean;
		/** JSON array of source column header names to use as page/filter fields (optional). Example: ["Category"] */
		page_fields?: Array<string>;
		/** JSON array of source column header names to use as row fields. Example: ["Region"] */
		row_fields?: Array<string>;
		/** JSON array of source column header names to use as column fields. Example: ["Product"] */
		column_fields?: Array<string>;
		/** JSON array of objects for data/value fields. Each object has: field (source column header name, required), function (aggregation function, optional, defaults to SUM. Valid values: SUM, COUNT, AVERAGE, MAX, MIN, PRODUCT, STDEV, STDEVP, VAR, VARP, MEDIAN, COUNTNUMS, DISTINCTCOUNT), show_data_as… */
		data_fields?: Array<{
			/** Source column header name (required) */
			field: string;
			/** Aggregation function (optional, defaults to SUM) */
			function?:
				| 'SUM'
				| 'COUNT'
				| 'AVERAGE'
				| 'MAX'
				| 'MIN'
				| 'PRODUCT'
				| 'STDEV'
				| 'STDEVP'
				| 'VAR'
				| 'VARP'
				| 'MEDIAN'
				| 'COUNTNUMS'
				| 'DISTINCTCOUNT';
			/** Display mode (optional, defaults to NONE) */
			show_data_as?:
				| 'NONE'
				| 'ROW_PERCENTAGE'
				| 'COLUMN_PERCENTAGE'
				| 'TOTAL_PERCENTAGE';
		}>;
		/** JSON object for date grouping on row, column, or page fields (optional). Each area key (row_fields, column_fields, page_fields) maps to a positional array of group types aligned with the corresponding fields array. Use null for fields that don't need grouping. Example: {"row_fields":… */
		date_groups?: {
			/** Date group types for row fields (positional array) */
			row_fields?: Array<
				| 'Year'
				| 'Quarter'
				| 'Month'
				| 'Day'
				| 'Weekday'
				| 'QuarterByYear'
				| 'MonthByYear'
				| 'Hour'
				| 'Minute'
				| 'Week'
				| 'WeekOfYear'
				| null
			>;
			/** Date group types for column fields (positional array) */
			column_fields?: Array<
				| 'Year'
				| 'Quarter'
				| 'Month'
				| 'Day'
				| 'Weekday'
				| 'QuarterByYear'
				| 'MonthByYear'
				| 'Hour'
				| 'Minute'
				| 'Week'
				| 'WeekOfYear'
				| null
			>;
			/** Date group types for page fields (positional array) */
			page_fields?: Array<
				| 'Year'
				| 'Quarter'
				| 'Month'
				| 'Day'
				| 'Weekday'
				| 'QuarterByYear'
				| 'MonthByYear'
				| 'Hour'
				| 'Minute'
				| 'Week'
				| 'WeekOfYear'
				| null
			>;
		};
		/** JSON object for numeric grouping (optional). Keys are source column header names. Each value is an object with: start (group start value), end (group end value), interval (bucket size). Example: {"Amount": {"start": 0, "end": 1000, "interval": 100}} */
		number_groups?: Record<
			string,
			{
				/** Group start value */
				start: number;
				/** Group end value */
				end: number;
				/** Bucket size (interval) */
				interval: number;
			}
		>;
		/** JSON object with boolean flags to control pivot table settings (optional). Keys: subtotal (show/hide subtotals), row_grand_total (show/hide row grand total), column_grand_total (show/hide column grand total), repeat_labels (enable/disable repeat item labels), auto_refresh (auto-refresh pivot on… */
		pivot_settings?: {
			/** Show/hide subtotals */
			subtotal?: boolean;
			/** Show/hide row grand total */
			row_grand_total?: boolean;
			/** Show/hide column grand total */
			column_grand_total?: boolean;
			/** Enable/disable repeat item labels */
			repeat_labels?: boolean;
			/** Auto-refresh pivot on source data change */
			auto_refresh?: boolean;
			/** Auto-expand pivot when source range grows */
			auto_expand?: boolean;
			/** Hide error values in pivot */
			hide_errors?: boolean;
		};
		/** JSON object to set the visual theme of the pivot table (optional). Keys: template (Light, Medium1, Medium2, Dark1, Dark2), accent (Default, Accent1, Accent2, Accent3, Accent4, Accent5, Accent6). Default is {"template": "Medium1", "accent": "Accent1"}. Example: {"template": "Medium2", "accent":… */
		pivot_style?: {
			/** Template style for the pivot table */
			template?: 'Light' | 'Medium1' | 'Medium2' | 'Dark1' | 'Dark2';
			/** Accent color theme */
			accent?:
				| 'Default'
				| 'Accent1'
				| 'Accent2'
				| 'Accent3'
				| 'Accent4'
				| 'Accent5'
				| 'Accent6';
		};
	};
	'pivotTables.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet to delete all pivot tables from (optional, mutually exclusive with pivot_names). Provide either worksheet_name or worksheet_id. All pivot tables whose target range is on this sheet will be deleted. Example: Sheet1 */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name (optional). Example: 0# */
		worksheet_id?: string;
		/** Start row of the range filter (1-based, optional). Used with worksheet_name/worksheet_id to delete only pivot tables whose target range falls within this range. Example: 1 */
		start_row?: number;
		/** Start column of the range filter (1-based, optional). Example: 1 */
		start_column?: number;
		/** End row of the range filter (1-based, optional). Example: 20 */
		end_row?: number;
		/** End column of the range filter (1-based, optional). Example: 10 */
		end_column?: number;
		/** Array of pivot table names to delete (required if worksheet_name/worksheet_id is not provided). Mutually exclusive with worksheet_name/worksheet_id. Example: ["PivotTable1", "PivotTable2"] */
		pivot_names?: Array<string>;
	};
	'pivotTables.editPivotTable': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the pivot table to edit (required). Example: PivotTable1 */
		pivot_name: string;
		/** New display name for the pivot table (optional, max 255 characters). Must be unique among all pivot tables in the workbook. Example: SalesPivot */
		new_name?: string;
		/** Table or named range to use as the new data source (optional). If provided, source_worksheet_name/source_worksheet_id and range coordinates are not needed. Example: Table1 */
		source_name?: string;
		/** Worksheet name containing the new source data (optional). Provide either this or source_worksheet_id. Required if changing source via cell range. Example: Sheet1 */
		source_worksheet_name?: string;
		/** Worksheet ID containing the new source data (optional). Provide either this or source_worksheet_name. Example: 0# */
		source_worksheet_id?: string;
		/** 1-based start row of the new source range (required if source_worksheet_name or source_worksheet_id is provided). Example: 1 */
		source_start_row?: number;
		/** 1-based start column of the new source range (required if source_worksheet_name or source_worksheet_id is provided). Example: 1 */
		source_start_column?: number;
		/** 1-based end row of the new source range (required if source_worksheet_name or source_worksheet_id is provided). Example: 100 */
		source_end_row?: number;
		/** 1-based end column of the new source range (required if source_worksheet_name or source_worksheet_id is provided). Example: 5 */
		source_end_column?: number;
		/** Whether to overwrite existing data at the target location (optional, default false). Example: false */
		overwrite_data?: boolean;
		/** JSON array of source column header names for page/filter area (optional). If omitted, existing page fields are retained. Pass [] to clear page fields. Example: ["Category"] */
		page_fields?: Array<string>;
		/** JSON array of source column header names for row area (optional). If omitted, existing row fields are retained. Pass [] to clear row fields. Example: ["Region"] */
		row_fields?: Array<string>;
		/** JSON array of source column header names for column area (optional). If omitted, existing column fields are retained. Pass [] to clear column fields. Example: ["Product"] */
		column_fields?: Array<string>;
		/** JSON array of objects for data/value fields. Each object has: field (source column header name, required), function (aggregation function, optional, defaults to SUM. Valid values: SUM, COUNT, AVERAGE, MAX, MIN, PRODUCT, STDEV, STDEVP, VAR, VARP, MEDIAN, COUNTNUMS, DISTINCTCOUNT), show_data_as… */
		data_fields?: Array<{
			/** Source column header name (required) */
			field: string;
			/** Aggregation function (optional, defaults to SUM) */
			function?:
				| 'SUM'
				| 'COUNT'
				| 'AVERAGE'
				| 'MAX'
				| 'MIN'
				| 'PRODUCT'
				| 'STDEV'
				| 'STDEVP'
				| 'VAR'
				| 'VARP'
				| 'MEDIAN'
				| 'COUNTNUMS'
				| 'DISTINCTCOUNT';
			/** Display mode (optional, defaults to NONE) */
			show_data_as?:
				| 'NONE'
				| 'ROW_PERCENTAGE'
				| 'COLUMN_PERCENTAGE'
				| 'TOTAL_PERCENTAGE';
		}>;
		/** JSON object for date grouping on row, column, or page fields (optional). Each area key (row_fields, column_fields, page_fields) maps to a positional array of group types aligned with the corresponding fields array. Use null for fields that don't need grouping. Example: {"row_fields":… */
		date_groups?: {
			/** Date group types for row fields (positional array) */
			row_fields?: Array<
				| 'Year'
				| 'Quarter'
				| 'Month'
				| 'Day'
				| 'Weekday'
				| 'QuarterByYear'
				| 'MonthByYear'
				| 'Hour'
				| 'Minute'
				| 'Week'
				| 'WeekOfYear'
				| null
			>;
			/** Date group types for column fields (positional array) */
			column_fields?: Array<
				| 'Year'
				| 'Quarter'
				| 'Month'
				| 'Day'
				| 'Weekday'
				| 'QuarterByYear'
				| 'MonthByYear'
				| 'Hour'
				| 'Minute'
				| 'Week'
				| 'WeekOfYear'
				| null
			>;
			/** Date group types for page fields (positional array) */
			page_fields?: Array<
				| 'Year'
				| 'Quarter'
				| 'Month'
				| 'Day'
				| 'Weekday'
				| 'QuarterByYear'
				| 'MonthByYear'
				| 'Hour'
				| 'Minute'
				| 'Week'
				| 'WeekOfYear'
				| null
			>;
		};
		/** JSON object for numeric grouping (optional). Keys are source column header names. Each value is an object with: start (group start value), end (group end value), interval (bucket size). Example: {"Amount": {"start": 0, "end": 1000, "interval": 100}} */
		number_groups?: Record<
			string,
			{
				/** Group start value */
				start: number;
				/** Group end value */
				end: number;
				/** Bucket size (interval) */
				interval: number;
			}
		>;
		/** JSON object with boolean flags to control pivot table settings (optional). Keys: subtotal (show/hide subtotals), row_grand_total (show/hide row grand total), column_grand_total (show/hide column grand total), repeat_labels (enable/disable repeat item labels), auto_refresh (auto-refresh pivot on… */
		pivot_settings?: {
			/** Show/hide subtotals */
			subtotal?: boolean;
			/** Show/hide row grand total */
			row_grand_total?: boolean;
			/** Show/hide column grand total */
			column_grand_total?: boolean;
			/** Enable/disable repeat item labels */
			repeat_labels?: boolean;
			/** Auto-refresh pivot on source data change */
			auto_refresh?: boolean;
			/** Auto-expand pivot when source range grows */
			auto_expand?: boolean;
			/** Hide error values in pivot */
			hide_errors?: boolean;
		};
		/** JSON object to set the visual theme of the pivot table (optional). Keys: template (Light, Medium1, Medium2, Dark1, Dark2), accent (Default, Accent1, Accent2, Accent3, Accent4, Accent5, Accent6). Default is {"template": "Medium1", "accent": "Accent1"}. Example: {"template": "Medium2", "accent":… */
		pivot_style?: {
			/** Template style for the pivot table */
			template?: 'Light' | 'Medium1' | 'Medium2' | 'Dark1' | 'Dark2';
			/** Accent color theme */
			accent?:
				| 'Default'
				| 'Accent1'
				| 'Accent2'
				| 'Accent3'
				| 'Accent4'
				| 'Accent5'
				| 'Accent6';
		};
	};
	'pivotTables.filterPivotTable': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the pivot table (required). Example: PivotTable1 */
		pivot_name: string;
		/** JSON array of filter objects. Each object must include 'field_name' and one of: 'values' (members filter), 'operator'+'value' (label filter), 'operator'+'value'+'data_field_index' (value filter), or 'clear_filter': true (clear). Supported operators: EQUALS, NOT_EQUALS, LESS_THAN, GREATER_THAN,… */
		pivot_filter_criteria?: Array<{
			/** The field name to apply the filter on (required) */
			field_name: string;
			/** Array of values for members filter */
			values?: Array<string>;
			/** Filter operator for label or value filters */
			operator?:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'LESS_THAN'
				| 'GREATER_THAN'
				| 'LESS_THAN_OR_EQUAL'
				| 'GREATER_THAN_OR_EQUAL'
				| 'BEGINS_WITH'
				| 'NOT_BEGINS_WITH'
				| 'ENDS_WITH'
				| 'NOT_ENDS_WITH'
				| 'CONTAINS'
				| 'NOT_CONTAINS'
				| 'BETWEEN'
				| 'TOP_VALUES'
				| 'BOTTOM_VALUES';
			/** Filter value - can be string or number depending on the field type (used with operator) */
			value?: string;
			/** Index of data field for value filters (optional, used with operator and value) */
			data_field_index?: number;
			/** Set to true to clear filter for this field */
			clear_filter?: boolean;
		}>;
	};
	'pivotTables.getPivotData': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the pivot table to retrieve data from (required). Example: PivotTable1 */
		pivot_name: string;
		/** The name of the data/value field to retrieve (required). This should match one of the data fields configured in the pivot table. Example: Sum of Sales */
		data_field: string;
		/** JSON array of objects to filter the pivot data by specific field-item combinations (optional). Each object must have: field (the source column header name) and item (the specific value to filter by). If omitted, the grand total for the data_field is returned. Example: [{"field": "Region",… */
		field_item_pairs?: Array<{
			/** The source column header name */
			field: string;
			/** The specific value to filter by */
			item: string;
		}>;
	};
	'pivotTables.list': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet to filter pivot tables by target sheet (optional). Only pivot tables whose target range is on this sheet will be returned. Provide either worksheet_name or worksheet_id. Example: Sheet1 */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name (optional). Example: 0# */
		worksheet_id?: string;
		/** Start row of the range filter (1-based, optional). Requires worksheet_name or worksheet_id. Only pivot tables whose target range falls within this range will be returned. Example: 1 */
		start_row?: number;
		/** Start column of the range filter (1-based, optional). Requires worksheet_name or worksheet_id. Example: 1 */
		start_column?: number;
		/** End row of the range filter (1-based, optional). Requires worksheet_name or worksheet_id. Example: 20 */
		end_row?: number;
		/** End column of the range filter (1-based, optional). Requires worksheet_name or worksheet_id. Example: 10 */
		end_column?: number;
	};
	'pivotTables.movePivotTable': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the pivot table to move (required). Example: PivotTable1 */
		pivot_name: string;
		/** Whether to move the pivot to a new sheet (optional, default false). If true, target params are not required. Example: false */
		is_new_sheet?: boolean;
		/** Worksheet name for the new pivot location (provide either this or target_worksheet_id, required if is_new_sheet is false). Example: Sheet2 */
		target_worksheet_name: string;
		/** Worksheet ID for the new pivot location (provide either this or target_worksheet_name, required if is_new_sheet is false). Example: 0# */
		target_worksheet_id?: string;
		/** 1-based start row for the new pivot location (required if is_new_sheet is false). Example: 1 */
		target_start_row: number;
		/** 1-based start column for the new pivot location (required if is_new_sheet is false). Example: 1 */
		target_start_column: number;
		/** Whether to overwrite existing data at the target location (optional, default false). Example: false */
		overwrite_data?: boolean;
	};
	'pivotTables.refreshPivotTable': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet to refresh all pivot tables from (optional, mutually exclusive with pivot_names). Provide either worksheet_name or worksheet_id. All pivot tables whose target range is on this sheet will be refreshed. Example: Sheet1 */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name (optional). Example: 0# */
		worksheet_id?: string;
		/** Start row of the range filter (1-based, optional). Used with worksheet_name/worksheet_id to refresh only pivot tables whose target range falls within this range. Example: 1 */
		start_row?: number;
		/** Start column of the range filter (1-based, optional). Example: 1 */
		start_column?: number;
		/** End row of the range filter (1-based, optional). Example: 20 */
		end_row?: number;
		/** End column of the range filter (1-based, optional). Example: 10 */
		end_column?: number;
		/** Array of pivot table names to refresh (required if worksheet_name/worksheet_id is not provided). Mutually exclusive with worksheet_name/worksheet_id. Example: ["PivotTable1", "PivotTable2"] */
		pivot_names?: Array<string>;
	};
	'pivotTables.sortPivotTable': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the pivot table (required). Example: PivotTable1 */
		pivot_name: string;
		/** JSON array of sort objects. Each object must include 'field_name' and 'order' (ascending or descending). Optionally include 'data_field_index' (1-based) to sort by data values instead of field labels. Example: [{"field_name": "Region", "order": "ascending"}, {"field_name": "Product", "order":… */
		pivot_sort_json?: Array<{
			/** The field name to sort by (required) */
			field_name: string;
			/** Sort order (required) */
			order: 'ascending' | 'descending';
			/** 1-based index of data field to sort by data values (optional) */
			data_field_index?: number;
		}>;
	};
	'ranges.address.get': {
		/** Start row index of the range */
		start_row: number;
		/** Start column index of the range */
		start_column: number;
		/** End row index of the range */
		end_row: number;
		/** End column index of the range */
		end_column: number;
	};
	'ranges.apiChangeImageFitOptionsCellImages': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose image options to be modified. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range whose image options to be modified */
		start_row: number;
		/** Start column index of the range whose image options to be modified */
		start_column: number;
		/** End row index of the range whose image options to be modified */
		end_row: number;
		/** End column index of the range whose image options to be modified */
		end_column: number;
		/** fit | stretch | cover */
		image_fit_option: string;
	};
	'ranges.cells.deleteMany': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet from which the cells need to be deleted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range that needs to be deleted */
		start_row: number;
		/** Start column index of the range that needs to be deleted */
		start_column: number;
		/** End row index of the range that needs to be deleted */
		end_row: number;
		/** End column index of the range that needs to be deleted */
		end_column: number;
		/** Direction in which the remaining cells need to be shifted after deletion. Possible values are left (cells to the right shift left) and up (cells below shift up). */
		shift_direction: 'left' | 'up';
	};
	'ranges.clear': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose range needs to be cleared. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range which needs to be cleared */
		start_row: number;
		/** Start column index of the range which needs to be cleared */
		start_column: number;
		/** End row index of the range which needs to be cleared */
		end_row: number;
		/** End column index of the range which needs to be cleared */
		end_column: number;
	};
	'ranges.content.clear': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose range needs to be cleared. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range which needs to be cleared */
		start_row: number;
		/** Start column index of the range which needs to be cleared */
		start_column: number;
		/** End row index of the range which needs to be cleared */
		end_row: number;
		/** End column index of the range which needs to be cleared */
		end_column: number;
	};
	'ranges.content.get': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range */
		start_row: number;
		/** Start column index of the range */
		start_column: number;
		/** End row index of the range */
		end_row: number;
		/** End column index of the range */
		end_column: number;
	};
	'ranges.fillCellsBasedOnSource': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose range needs to be filled. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the source range */
		start_row: number;
		/** Start column index of the source range */
		start_column: number;
		/** End row index of the source range */
		end_row: number;
		/** End column index of the source range */
		end_column: number;
		/** Number of rows (for down/up direction) or columns (for right/left direction) that needs to be filled, starting from the end of the source range. */
		count: number;
		/** Direction in which the source range needs to be filled. */
		direction: 'down' | 'up' | 'right' | 'left';
		/** Type of fill that needs to be performed. Possible values are series (fill series), copy (copy cells), formats (fill formatting only), fill_except_formats (fill without formatting). */
		fill_type: 'series' | 'copy' | 'formats' | 'fill_except_formats';
	};
	'ranges.format.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** An array of JSON objects specifying format details for ranges. Each object can contain worksheet_id/worksheet_name, range (or start_row/start_column/end_row/end_column), and format properties like bold, italic, underline, strikethrough, wrap_text, font_color, fill_color, horizontal_alignment,… */
		format_json?: Array<{
			/** The ID of the worksheet */
			worksheet_id?: string;
			/** The name of the worksheet */
			worksheet_name?: string;
			/** Range in A1 notation (e.g., A1:D4) */
			range?: string;
			/** Start row index (1-based) */
			start_row?: number;
			/** Start column index (1-based) */
			start_column?: number;
			/** End row index (1-based) */
			end_row?: number;
			/** End column index (1-based) */
			end_column?: number;
			/** Apply bold formatting */
			bold?: boolean;
			/** Apply italic formatting */
			italic?: boolean;
			/** Apply underline formatting */
			underline?: boolean;
			/** Apply strikethrough formatting */
			strikethrough?: boolean;
			/** Enable text wrapping */
			wrap_text?: boolean;
			/** Font color in hex code (e.g., */
			font_color?: string;
			/** Cell background color in hex code (e.g., */
			fill_color?: string;
			/** Horizontal alignment */
			horizontal_alignment?: 'start' | 'center' | 'end';
			/** Vertical alignment */
			vertical_alignment?: 'top' | 'middle' | 'bottom';
			/** Font name (e.g., Arial, Calibri, Times New Roman) */
			font_name?: string;
			/** Font size in points */
			font_size?: number;
			/** Row height in pixels */
			row_height?: number;
			/** Column width in pixels */
			column_width?: number;
			/** Date/time format pattern (locale-dependent). Format patterns follow Java SimpleDateFormat conventions. Examples by locale: US Locale (en-US): M/d/yy, MMM d, yyyy, MMMM d, yyyy, EEEE, MMMM d, yyyy, M/d/yy h:mm:ss a z, MMM d, yyyy h:mm:ss a z, MMMM d, yyyy h:mm:ss a, EEEE, MMMM d, yyyy h:mm a,… */
			date_time?: string;
			/** Currency code */
			currency?:
				| 'USD'
				| 'EUR'
				| 'INR'
				| 'GBP'
				| 'CNY'
				| 'JPY'
				| 'AUD'
				| 'SGD'
				| 'MYR'
				| 'BRL';
			/** Accounting format */
			accounting?:
				| 'USD'
				| 'EUR'
				| 'INR'
				| 'GBP'
				| 'CNY'
				| 'JPY'
				| 'AUD'
				| 'SGD'
				| 'MYR'
				| 'BRL';
			/** Merge cell operation */
			merge_cell?:
				| 'merge_range'
				| 'merge_down'
				| 'merge_across'
				| 'merge_and_center'
				| 'unmerge';
			/** Border formatting */
			border?: {
				/** Border color in hex code */
				border_color?: string;
				/** Border style */
				border_style?: 'solid' | 'dotted' | 'dashed' | 'double';
				/** Border type */
				border_type?:
					| 'no_border'
					| 'all_border'
					| 'top_border'
					| 'left_border'
					| 'right_border'
					| 'bottom_border'
					| 'horizontal_border'
					| 'vertical_border'
					| 'outside_border'
					| 'inside_border';
			};
		}>;
	};
	'ranges.index.get': {
		/** The range to be converted to respective index. For example, A1:D3 */
		range_address: string;
	};
	'ranges.insertCells': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet into which the cells need to be inserted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range that needs to be inserted */
		start_row: number;
		/** Start column index of the range that needs to be inserted */
		start_column: number;
		/** End row index of the range that needs to be inserted */
		end_row: number;
		/** End column index of the range that needs to be inserted */
		end_column: number;
		/** Direction in which the existing cells need to be shifted to make room for the inserted cells. Possible values are right (cells shift right) and down (cells shift down). */
		shift_direction: 'right' | 'down';
	};
	'ranges.note.clear': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose notes need to be cleared. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional Parameter. This can be used if the user wants to clear notes in a range starting from a specific row index */
		start_row?: number;
		/** Optional Parameter. This can be used if the user wants to clear notes in a range starting from a specific column index */
		start_column?: number;
		/** Optional parameter. This can be used if the user wants to clear notes in a range upto a specific row index */
		end_row?: number;
		/** Optional parameter. This can be used if the user wants to clear notes in a range upto a specific column index */
		end_column?: number;
	};
	'recalculate.formulaCellsWorkbook': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'records.createMany': {
		/** Resource ID of the Zoho Sheet document */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is 1. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Array of data records to add. Each object represents one row, with keys matching worksheet column headers. */
		json_data?: Array<Record<string, ZohoSheetJsonValue>>;
	};
	'records.insertOneOrMoreColumnHeadersWorksheet': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is 1. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Column name after which new column to be inserted. By default new columns will be appended at the end of the table. */
		insert_column_after: string;
		/** Array of header values of the newly added columns. */
		column_names?: Array<string>;
	};
	'records.list': {
		/** Resource ID of the Zoho Sheet document */
		resource_id: string;
		/** Name of the worksheet whose records needs to be fetched. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. By default, first row of the worksheet is considered as header row. This can be used if tabular data starts from any row other than the first row. */
		header_row?: number;
		/** Optional parameter. Can be used to filter records. */
		criteria_json?: Array<{
			/** Column name on which the criteria needs to be applied */
			key?: string;
			/** Operator for applying the criteria */
			operator?:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'CONTAINS'
				| 'NOT_CONTAINS'
				| 'IS_EMPTY'
				| 'IS_NOT_EMPTY'
				| 'GREATER_THAN'
				| 'LESS_THAN'
				| 'IN'
				| 'NOT_IN';
			/** Value on which the criteria needs to be applied */
			matcher?: string;
			/** Type of the value on which the criteria needs to be applied */
			type?: 'String' | 'Date' | 'Number';
		}>;
		/** Required when more than 1 criteria is available under criteria_json */
		criteria_pattern?: string;
		/** Optional parameter. Can be used to read particular column's data. By default all the column data will be available in response. Multiple column names must be separated by comma. */
		column_names?: string;
		/** Optional parameter. It defines how the value should be rendered. Possible options are formatted, unformatted, and formula. */
		render_option?: string;
		/** Optional parameter. This parameter can be used to get a few resources if there are too many. */
		records_start_index?: number;
		/** Optional parameter. It denotes the number of records. */
		count?: number;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
	};
	'records.updateMany': {
		/** Resource ID of the Zoho Sheet document */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is 1. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Required when more than 1 criteria is available under criteria_json */
		criteria_pattern?: string;
		/** Optional parameter. Either criteria or row index is required for processing. */
		row_index?: number;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		first_match_only?: number;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: number;
		/** Optional array of filter criteria to select which records to update. */
		criteria_json?: Array<{
			/** Column name to filter by. */
			key: string;
			/** Comparison operator for the filter. */
			operator:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'CONTAINS'
				| 'NOT_CONTAINS'
				| 'GREATER_THAN'
				| 'LESS_THAN'
				| 'IS_EMPTY'
				| 'IS_NOT_EMPTY'
				| 'IN'
				| 'NOT_IN';
			/** Value to match against. Can be string or number based on type field. */
			matcher: string | number;
			/** Data type of the matcher value. The default type is String. If the matcher is a number, set type to Number. */
			type?: 'String' | 'Number' | 'Date';
		}>;
		/** Key-value pairs representing the column data to update. Keys must match worksheet column headers. */
		data?: Record<string, ZohoSheetJsonValue>;
	};
	'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The string that needs to be replaced */
		search: string;
		/** New replaced string */
		replace_with: string;
		/** workbook | worksheet | row | column */
		scope: 'workbook' | 'worksheet' | 'row' | 'column';
		/** Required if the scope is either worksheet, or row, or column */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name */
		worksheet_id?: string;
		/** Required if the scope is row */
		row?: number;
		/** Required if the scope is column */
		column?: number;
		/** If set to true upper case and lower case characters will be different during search. By default it is false */
		is_case_sensitive?: boolean;
		/** If set to true the search with will match with the full content of the cell. */
		is_exact_match?: boolean;
	};
	'rows.content.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Index postion of the row whose data needs to be updated */
		row: number;
		/** JSON array of column indexs */
		column_array?: Array<number>;
		/** JSON array of data */
		data_array?: Array<string>;
	};
	'rows.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose row needs to be deleted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Index position of the row which needs to be deleted */
		row: number;
	};
	'rows.insert': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Row index at which new row to be inserted */
		row: number;
		/** Optional parameter. By default, first row of the worksheet is considered as header row. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Array of JSON data. */
		json_data?: Array<Record<string, ZohoSheetJsonValue>>;
	};
	'tables.columns.deleteMany': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: string;
		/** Array of column header values that need to be deleted. For example : ["country","region"] will remove the two headers. */
		column_names?: Array<string>;
	};
	'tables.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** start row index of the table */
		start_row: number;
		/** start column index of the table */
		start_column: number;
		/** end row index of the table */
		end_row: number;
		/** end column index of the table */
		end_column: number;
		/** Optional parameter. The default value is true. If set to false, the header row will be inserted at the top as an additional row to the selected range. */
		contains_header?: boolean;
		/** Optional parameter. Array of header values for the created table. The header_names must be unique. */
		header_names?: Array<string>;
		/** Optional parameter. A json Object containing of styles and properties for table. The template and color values correspond to the options provided in the spreadsheet. Instead of the predefined color options (Accent1 to Accent6), hex color codes can also be used. */
		table_style?: {
			/** Template denotes the predefined table styles available in the spreadsheet. */
			template?:
				| 'LIGHT1'
				| 'LIGHT2'
				| 'LIGHT3'
				| 'MEDIUM1'
				| 'MEDIUM2'
				| 'MEDIUM3'
				| 'MEDIUM4'
				| 'MEDIUM5'
				| 'DARK1';
			/** hex color code. */
			color?: string;
			properties?: {
				/** If true, the first column of the table will be highlighted with different formatting. */
				first_column?: boolean;
				/** If true, the last column of the table will be highlighted with different formatting. */
				last_column?: boolean;
				/** If true, the rows of the table will be formatted with alternating colors. */
				banded_rows?: boolean;
				/** If true, the columns of the table will be formatted with alternating colors. */
				banded_columns?: boolean;
				/** If true, an additional row will be added at the end of the table with different formatting. This row can be used to show totals for the columns. */
				total_row?: boolean;
			};
		};
	};
	'tables.insertNewColumns': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: string;
		/** Optional parameter. Column after which the columns need to be inserted. By default it will insert at end. */
		insert_column_after?: string;
		/** Array of header values of the newly added columns. */
		column_names?: Array<string>;
	};
	'tables.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'tables.records.add': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: string;
		/** Optional parameter. Can be set as true to add records at the top. By default it is false. */
		insert_at_top?: boolean;
		/** Array of JSON data */
		json_data?: Array<Record<string, ZohoSheetJsonValue>>;
	};
	'tables.records.deleteMany': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table whose records needs to be deleted */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: string;
		/** Required when more than 1 criteria is available under criteria_json */
		criteria_pattern?: string;
		/** Optional parameter. If true and if there are multiple records on the specified criteria, records will be updated for first match alone. Otherwise, all the matched records will be updated. */
		first_match_only?: boolean;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
		/** Optional parameter. Can be used to filter records. */
		criteria_json?: Array<{
			/** Column name on which the criteria needs to be applied */
			key?: string;
			/** Operator for applying the criteria */
			operator?:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'CONTAINS'
				| 'NOT_CONTAINS'
				| 'IS_EMPTY'
				| 'IS_NOT_EMPTY'
				| 'GREATER_THAN'
				| 'LESS_THAN'
				| 'IN'
				| 'NOT_IN';
			/** Value on which the criteria needs to be applied */
			matcher?: string;
			/** Type of the value on which the criteria needs to be applied */
			type?: 'String' | 'Date' | 'Number';
		}>;
	};
	'tables.records.fetch': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table whose records needs to be fetched */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: string;
		/** Optional parameter. Can be used to filter records. */
		criteria_json?: Array<{
			/** Column name on which the criteria needs to be applied */
			key?: string;
			/** Operator for applying the criteria */
			operator?:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'CONTAINS'
				| 'NOT_CONTAINS'
				| 'IS_EMPTY'
				| 'IS_NOT_EMPTY'
				| 'GREATER_THAN'
				| 'LESS_THAN'
				| 'IN'
				| 'NOT_IN';
			/** Value on which the criteria needs to be applied */
			matcher?: string;
			/** Type of the value on which the criteria needs to be applied */
			type?: 'String' | 'Date' | 'Number';
		}>;
		/** Required when more than 1 criteria is available under criteria_json */
		criteria_pattern?: string;
		/** Optional parameter. Can be used to read particular columns data. By default all the columns data will be available in response. Multiple column names must be separated by comma. */
		column_names?: string;
		/** Optional parameter. It defines how the value should be rendered. Possible options are formatted, unformatted, and formula. */
		render_option?: string;
		/** Optional parameter. It denotes the number of records. */
		count?: number;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
	};
	'tables.records.update': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table whose records needs to be updated */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: string;
		/** Required when more than 1 criteria is available under criteria_json */
		criteria_pattern?: string;
		/** Optional parameter. If true and if there are multiple records on the specified criteria, records will be updated for first match alone. Otherwise, all the matched records will be updated. */
		first_match_only?: boolean;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
		/** Optional parameter. Can be used to filter records. */
		criteria_json?: Array<{
			/** Column name on which the criteria needs to be applied */
			key?: string;
			/** Operator for applying the criteria */
			operator?:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'CONTAINS'
				| 'NOT_CONTAINS'
				| 'IS_EMPTY'
				| 'IS_NOT_EMPTY'
				| 'GREATER_THAN'
				| 'LESS_THAN'
				| 'IN'
				| 'NOT_IN';
			/** Value on which the criteria needs to be applied */
			matcher?: string;
			/** Type of the value on which the criteria needs to be applied */
			type?: 'String' | 'Date' | 'Number';
		}>;
		/** JSON data (key value pair). The JSON data that needs to be updated. */
		data?: Record<string, ZohoSheetJsonValue>;
	};
	'tables.removeFromWorkbook': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table which needs to be removed */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: number;
		/** Optional parameter. The default value is false. If set to true, all table formats will be cleared along with the table. */
		clear_format?: boolean;
	};
	'tables.renameHeaders': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the table which needs to be removed */
		table_name?: string;
		/** Alternatively table_id can be used instead of table_name */
		table_id?: number;
		/** Array of JSON Object. The headers that need to be updated. The key "old_name" denotes the name of the existing header and "new_name" denotes the new header name that needs to be set. */
		data?: Array<{
			/** The name of the existing header that needs to be updated. */
			old_name?: string;
			/** The new header name that needs to be set for the corresponding existing header. */
			new_name?: string;
		}>;
	};
	'templates.list': Record<string, never>;
	'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks': {
		/** The resource id of the workbook */
		resource_id: string;
		/** worksheet | range */
		scope: 'worksheet' | 'range';
		/** Name of the worksheet that needs to be locked. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range which needs to be locked */
		start_row?: number;
		/** Start column index of the range which needs to be locked */
		start_column?: number;
		/** End row index of the range which needs to be locked */
		end_row?: number;
		/** End column index of the range which needs to be locked */
		end_column?: number;
		/** Array consisting of email ids of the users for whom the worksheet or range will be unlocked. At least one of user_emails or external_share_links must be provided. */
		user_emails?: Array<string>;
		/** Optional parameter. Array consisting of external share links for which the worksheet or range will be unlocked. At least one of user_emails or external_share_links must be provided. */
		external_share_links?: Array<string>;
	};
	'workbooks.copy': {
		/** The resource id of the workbook that needs to be copied */
		resource_id: string;
		/** Optional parameter. Name of the copied workbook */
		workbook_name?: string;
		/** Optional parameter. The unique ID of the destination folder. By default My Folder of Zoho Workdrive is the destination folder. */
		parent_id?: string;
		/** Optional parameter. Default value is true. If set to false the range/worksheet lock settings from the parent document will not be copied. */
		copy_lock_settings?: boolean;
	};
	'workbooks.create': {
		workbook_name: string;
		parent_id?: string;
	};
	'workbooks.createFromTemplate': {
		/** The resource id of the template */
		resource_id: string;
		/** Optional parameter. Name of the new workbook. By default it will be same as name of the template. */
		workbook_name?: string;
		/** Optional parameter. The unique ID of the destination folder. By default My Folder of Zoho Workdrive is the destination folder. */
		parent_id?: string;
	};
	'workbooks.deleteMany': {
		/** Resource_ids of the workbooks which have to be deleted. Example: ["aaaaabbbbbccccdddddeeee", "bbbbbccccdddddeeeeaaaaa"]. */
		resource_ids: Array<string>;
	};
	'workbooks.download': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Supported formats are xlsx, csv, tsv, ods and pdf */
		format: 'xlsx' | 'xlsb' | 'xltx' | 'csv' | 'tsv' | 'ods' | 'pdf';
		/** Name of the worksheet when a particular sheet needs to be downloaded. This is an optional parameter and it can be used only with xlsx, csv, tsv and pdf file. */
		worksheet_name?: string;
		/** A particular range can also be downloaded in CSV, TSV and PDF file format. Example : A1:E8 */
		range?: string;
		/** This is an optional parameter and can be used only with PDF file. JSONObject that contains the page settings/options. The supported keys are derived from DownloadAPIHandler.getPDFOptions() and PDFController.setPDFOptions(), and both snake_case and camelCase variants are accepted for the mapped… */
		page_settings?: {
			/** Print scope for the PDF export. */
			print_type?: 'SHEET' | 'WORKBOOK' | 'RANGE';
			/** Page traversal order for PDF output. */
			page_order?: 'overDown' | 'downOver';
			/** Page width in inches before margins are applied. */
			page_width?: number;
			/** Page height in inches before margins are applied. */
			page_height?: number;
			/** Page orientation. 0 means portrait and 1 means landscape. */
			orientation?: 0 | 1;
			/** Scale preset value from 0 to 3, or a percentage string. */
			scale?: string;
			/** Left page margin in inches. */
			margin_left?: number;
			/** Right page margin in inches. */
			margin_right?: number;
			/** Top page margin in inches. */
			margin_top?: number;
			/** Bottom page margin in inches. */
			margin_bottom?: number;
			/** Whether gridlines should be included in the PDF. */
			add_gridlines?: boolean;
			/** Whether images should be included in the PDF. */
			add_image?: boolean;
			/** Whether shapes should be included in the PDF. */
			add_shape?: boolean;
			/** Whether buttons should be included in the PDF. */
			add_button?: boolean;
			/** Whether charts should be included in the PDF. */
			add_chart?: boolean;
			/** Whether vertical centering should be applied. */
			align_vcenter?: boolean;
			/** Whether horizontal centering should be applied. */
			align_hcenter?: boolean;
			/** Header content entries. */
			header_content?: Array<string>;
			/** Footer content entries. */
			footer_content?: Array<string>;
			/** Whether frozen rows should repeat on each page. */
			repeatFrozenRows?: boolean;
			/** Whether frozen columns should repeat on each page. */
			repeatFrozenCols?: boolean;
			/** Whether the configured print area should be used. */
			use_print_area?: boolean;
		};
		/** Optional parameter. This parameter can be used to protect XLSX and PDF files with a password and is ignored for other formats. */
		password?: string;
	};
	'workbooks.getDetailsMergeJob': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The merge job id that you receive when you initiate a merge job. */
		mergejob_id: string;
	};
	'workbooks.images.insert': {
		/** The resource id of the workbook where the images needs to be inserted */
		resource_id: string;
		/** Array of image JSON objects. Each JSON object should have these keys- row, column, worksheet_name, insert_in_cell, image_fit_option, image_file_name or image_id. */
		image_json: Array<{
			/** Row index where the image needs to be inserted */
			row?: number;
			/** Column index where the image needs to be inserted */
			column?: number;
			/** Name of the worksheet where the image needs to be inserted. */
			worksheet_name?: string;
			/** Alternatively worksheet_id can be used instead of worksheet_name */
			worksheet_id?: string;
			/** This parameter is used to specify whether the image needs to be inserted in the cell or over the cells. By default the image will be inserted over the cells. */
			insert_in_cell?: boolean;
			/** This parameter is used to specify how the image needs to be fit in the cell if insert_in_cell is true. The default value is fit. Possible values are fit, stretch, and cover. */
			image_fit_option?: 'fit' | 'stretch' | 'cover';
			/** The name of the image file that needs to be inserted. The image file should be sent as multipart form data in the request body with key as the image_file_name value. */
			image_file_name?: string;
			/** The image_id of an image that is already present in the library. The image will be inserted using that image_id and there is no need to send the image file in the request body in this case. If both image_file_name and image_id are provided then image_id will be considered for inserting the image. */
			image_id?: string;
			/** This parameter is used to specify whether the image being inserted needs to be added to the library for future use. By default it is set to false. If set to true the image will be added to the library and can be accessed in future using its image_id. */
			add_to_library?: boolean;
		}>;
		/** Array of image files. The parameter is used when the image_json contains image_file_name key. */
		imagefiles?: Array<FileInput>;
	};
	'workbooks.list': {
		/** Optional Parameter. This parameter can be used to get a few resources if there are too many. */
		start_index?: number;
		/** Optional Parameter. It denotes the number of resources in response. */
		count?: number;
		/** Optional Parameter. Supported options are 'recently_opened', 'recently_modified', 'recently_created', 'ascending', and 'descending'. Default option is 'recently_created'. */
		sort_option?: string;
	};
	'workbooks.mergeFields.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'workbooks.mergeJobs.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'workbooks.publish': {
		/** The resource id of the workbook which needs to be published */
		resource_id: string;
		/** workbook | worksheet | range */
		publish_type: 'workbook' | 'worksheet' | 'range';
		/** Name of the worksheet if publish_type is either worksheet, or range */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name */
		worksheet_id?: string;
		/** Required if the publish_type is range. Start row index of the range which needs to be published */
		start_row?: number;
		/** Required if the publish_type is range. Start column index of the range which needs to be published */
		start_column?: number;
		/** Required if the publish_type is range. End row index of the range which needs to be published */
		end_row?: number;
		/** Required if the publish_type is range. End column index of the range which needs to be published */
		end_column?: number;
		publish_options?: {
			/** This parameter is used to specify whether the published workbook/worksheet/range should be interactive. By default it is set to true which means the published workbook/worksheet/range will be interactive. */
			interaction?: boolean;
			/** This parameter is used to specify whether the published workbook/worksheet/range should be downloadable. By default it is set to true which means the published workbook/worksheet/range will be downloadable. */
			download?: boolean;
			/** This parameter is used to specify whether the published workbook/worksheet/range should be printable. By default it is set to true which means the published workbook/worksheet/range will be printable. */
			print?: boolean;
			/** This parameter is used to specify whether the formulas in the published workbook/worksheet/range should be hidden. By default it is set to true which means the formulas in the published workbook/worksheet/range will be hidden. */
			hide_formulas?: boolean;
			/** This parameter is used to specify whether the gridlines in the published workbook/worksheet/range should be hidden. By default it is set to false which means the gridlines in the published workbook/worksheet/range will not be hidden. */
			hide_gridlines?: boolean;
			/** This parameter is used to specify whether the row and column headers in the published workbook/worksheet/range should be hidden. By default it is set to false which means the row and column headers in the published workbook/worksheet/range will not be hidden. */
			hide_headers?: boolean;
			/** This parameter is used to specify whether the formula bar in the published workbook/worksheet/range should be hidden. By default it is set to false which means the formula bar in the published workbook/worksheet/range will not be hidden. */
			hide_formulabar?: boolean;
		};
	};
	'workbooks.removePublishFromWorksheetOrRangeWorksheet': {
		/** The resource id of the workbook which needs to be unpublished */
		resource_id: string;
		/** workbook | worksheet | range */
		publish_type: 'workbook' | 'worksheet' | 'range';
		/** Name of the worksheet if publish_type is either worksheet, or range */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name */
		worksheet_id?: string;
		/** Required if the publish_type is range. Start row index of the range which needs to be unpublished */
		start_row?: number;
		/** Required if the publish_type is range. Start column index of the range which needs to be unpublished */
		start_column?: number;
		/** Required if the publish_type is range. End row index of the range which needs to be unpublished */
		end_row?: number;
		/** Required if the publish_type is range. End column index of the range which needs to be unpublished */
		end_column?: number;
	};
	'workbooks.restore': {
		/** Resource_ids of the workbooks which have to be restored. Example: ["aaaaabbbbbccccdddddeeee", "bbbbbccccdddddeeeeaaaaa"]. */
		resource_ids: Array<string>;
	};
	'workbooks.share': {
		/** The resource id of the workbook that needs to be shared. */
		resource_id: string;
		/** JSON Array of objects consisting of the user_email and the access_level with which the user will be able to view the shared workbook. */
		share_json: Array<{
			/** The email id of the user with whom the workbook needs to be shared. */
			user_email?: string;
			/** The access level with which the workbook needs to be shared. Possible values are share, edit, view_and_comment, view, and remove_share. If the access_level is set to remove_share then the share of the user will be removed. */
			access_level?:
				| 'share'
				| 'edit'
				| 'view_and_comment'
				| 'view'
				| 'remove_share';
		}>;
	};
	'workbooks.trash': {
		/** Resource_ids of the workbooks which have to be trashed. Example: ["aaaaabbbbbccccdddddeeee", "bbbbbccccdddddeeeeaaaaa"]. */
		resource_ids: Array<string>;
	};
	'workbooks.upload': {
		/** If the user wants to upload file from a url this parameter can be used instead of file parameter (allowed extensions: .xlsx, .xlsb, .xltx, .csv, .tsv, .sxc, .ods). Maximum file size is 50 MB for all formats except .xlsb, which is limited to 15 MB. */
		file_url?: string;
		/** Name of the new workbook */
		workbook_name?: string;
		/** Optional parameter and it is used only for CSV file type. */
		delimiter?: string;
		/** Optional parameter and it is used only for CSV file type. */
		date_format?: string;
		/** Optional parameter. By default it creates new workbook. Possible import options are import_as_new_workbook, insert_as_worksheets */
		import_option?: string;
		/** The parameter is equired when import_option is insert_as_worksheets. */
		resource_id?: string;
		/** The file object that needs to be uploaded (allowed extensions: .xlsx, .xlsb, .xltx, .csv, .tsv, .sxc, .ods). Maximum file size is 50 MB for all formats except .xlsb, which is limited to 15 MB. */
		file?: FileInput;
	};
	'workbooks.versions.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the new version */
		version_description: string;
	};
	'workbooks.versions.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'workbooks.versions.revert': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Version_number of the version to be reverted */
		version_number: string;
	};
	'worksheets.apiSetHeightMultipleDiscontinuousRows': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose row height needs to be modified. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. If set to true, the height of the rows will be calculated based on cell data. */
		auto_fit?: boolean;
		/** The height of the rows in pixels. Allowed value ranges from 1 to 2000. This parameter will not be considered if auto_fit is set to true. */
		row_height?: number;
		/** Array of row index objects specifying which rows to operate on. Each object can represent a single row or a range of rows. */
		row_index_array?: Array<{
			/** Starting row index (1-based). Required. */
			start_row: number;
			/** Ending row index (1-based). If omitted, only the start_row is selected. If provided, all rows from start_row to end_row (inclusive) are selected. */
			end_row: number;
		}>;
	};
	'worksheets.apiSetWidthMultipleDiscontinuousColumns': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose column width needs to be modified. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. If set to true, the width of the columns will be calculated based on cell data. */
		auto_fit?: boolean;
		/** The width of the columns in pixels. Allowed value ranges from 1 to 2000. This parameter will not be considered if auto_fit is set to true. */
		column_width?: number;
		/** Array of column index objects specifying which columns to operate on. Each object can represent a single column or a range of columns. */
		column_index_array?: Array<{
			/** Starting column index (1-based). Required. */
			start_column: number;
			/** Ending column index (1-based). If omitted, only the start_column is selected. If provided, all columns from start_column to end_column (inclusive) are selected. */
			end_column: number;
		}>;
	};
	'worksheets.appendsCsvDataAsNewRows': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** CSV data */
		data: string;
	};
	'worksheets.appendsJsonDataAsNewRows': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is 1. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Array of JSON data. */
		json_data?: Array<Record<string, ZohoSheetJsonValue>>;
	};
	'worksheets.conditionalFormats.clear': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** The ID of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** The 1-based start row index of the range. */
		start_row: number;
		/** The 1-based start column index of the range. */
		start_column: number;
		/** The 1-based end row index of the range. */
		end_row: number;
		/** The 1-based end column index of the range. */
		end_column: number;
	};
	'worksheets.conditionalFormats.get': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Optional. The name of the worksheet. Can be used instead of worksheet_id. */
		worksheet_name?: string;
		/** Optional. The ID of the worksheet. Provide worksheet_id or worksheet_name to list conditional formats for a worksheet. Required when range indices are provided. */
		worksheet_id?: string;
		/** Optional. The starting row index of the filter range. All four indices must be provided together and require worksheet_id or worksheet_name. */
		start_row?: number;
		/** Optional. The starting column index of the filter range. */
		start_column?: number;
		/** Optional. The ending row index of the filter range. */
		end_row?: number;
		/** Optional. The ending column index of the filter range. */
		end_column?: number;
	};
	'worksheets.conditionalFormats.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** The ID of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** The conditional formatting type to apply. Supported values are classic, color_scale, data_bar, and icon_set. */
		format_type: 'classic' | 'color_scale' | 'data_bar' | 'icon_set';
		/** An array of JSON objects specifying ranges to which conditional format rules apply. Each range object can specify the range either using range notation (e.g., A1:D4) or using row/column indices (start_row, end_row, start_column, end_column). */
		ranges?: Array<{
			/** Range in A1 notation (e.g., A1:D4 or Sheet1.A1:D4). Use this or specify row/column indices. */
			range?: string;
			/** 1-based start row index. Use with end_row, start_column, and end_column. */
			start_row?: number;
			/** 1-based end row index. Use with start_row, start_column, and end_column. */
			end_row?: number;
			/** 1-based start column index. Use with start_row, end_row, and end_column. */
			start_column?: number;
			/** 1-based end column index. Use with start_row, end_row, and start_column. */
			end_column?: number;
		}>;
		/** Required only if format_type is classic. An ordered JSON array of classic rule objects. Each rule is evaluated in order, and the first matching rule applies its format. */
		classic_rules_json?: Array<
			| {
					/** The rule type */
					type?: 'cell_value';
					/** The comparison operator for cell_value rules */
					operator?:
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'equals'
						| 'not_equals'
						| 'between'
						| 'not_between';
					/** Array of comparison values. Use one value for single-value operators (e.g., equals) and two values for range operators (e.g., between, not_between) */
					values?: Array<string>;
					/** Formatting to apply when the rule matches */
					format_json?: {
						/** Whether to apply bold formatting. */
						bold?: boolean;
						/** Whether to apply italic formatting. */
						italic?: boolean;
						/** Whether to apply underline formatting. */
						underline?: boolean;
						/** Whether to apply strikethrough formatting. */
						strikethrough?: boolean;
						/** Font color in hex code (e.g., */
						font_color?: string;
						/** Cell background color in hex code (e.g., */
						fill_color?: string;
					};
					/** Optional. 1-based column index to apply the rule to. Supported only for single-range non-formula rules. */
					apply_to_row_column?: number;
			  }
			| {
					/** The rule type */
					type?: 'text';
					/** The comparison operator for text rules */
					operator?:
						| 'contains'
						| 'not_contains'
						| 'begins_with'
						| 'ends_with'
						| 'equals';
					/** Array of comparison values. A single value is expected for all text operators */
					values?: Array<string>;
					/** Formatting to apply when the rule matches */
					format_json?: {
						/** Whether to apply bold formatting. */
						bold?: boolean;
						/** Whether to apply italic formatting. */
						italic?: boolean;
						/** Whether to apply underline formatting. */
						underline?: boolean;
						/** Whether to apply strikethrough formatting. */
						strikethrough?: boolean;
						/** Font color in hex code (e.g., */
						font_color?: string;
						/** Cell background color in hex code (e.g., */
						fill_color?: string;
					};
					/** Optional. 1-based column index to apply the rule to. Supported only for single-range non-formula rules. */
					apply_to_row_column?: number;
			  }
			| {
					/** The rule type */
					type?: 'date';
					/** The comparison operator for date rules */
					operator?:
						| 'between'
						| 'not_between'
						| 'before'
						| 'on_or_before'
						| 'after'
						| 'on_or_after'
						| 'on'
						| 'not_on'
						| 'yesterday'
						| 'today'
						| 'tomorrow'
						| 'last_7_days'
						| 'next_7_days'
						| 'last_week'
						| 'this_week'
						| 'next_week'
						| 'last_month'
						| 'this_month'
						| 'next_month'
						| 'last_year'
						| 'this_year'
						| 'next_year';
					/** Array of comparison values. Use two values for between/not_between, one value for date comparison operators, and none for relative-date operators (e.g., yesterday, today, this_week) */
					values?: Array<string>;
					/** Formatting to apply when the rule matches */
					format_json?: {
						/** Whether to apply bold formatting. */
						bold?: boolean;
						/** Whether to apply italic formatting. */
						italic?: boolean;
						/** Whether to apply underline formatting. */
						underline?: boolean;
						/** Whether to apply strikethrough formatting. */
						strikethrough?: boolean;
						/** Font color in hex code (e.g., */
						font_color?: string;
						/** Cell background color in hex code (e.g., */
						fill_color?: string;
					};
					/** Optional. 1-based column index to apply the rule to. Supported only for single-range non-formula rules. */
					apply_to_row_column?: number;
			  }
			| {
					/** The rule type */
					type?: 'cells_containing';
					/** The comparison operator for cells_containing rules */
					operator?:
						| 'duplicate'
						| 'unique'
						| 'is_blank'
						| 'is_not_blank'
						| 'is_error'
						| 'is_not_error';
					/** Formatting to apply when the rule matches */
					format_json?: {
						/** Whether to apply bold formatting. */
						bold?: boolean;
						/** Whether to apply italic formatting. */
						italic?: boolean;
						/** Whether to apply underline formatting. */
						underline?: boolean;
						/** Whether to apply strikethrough formatting. */
						strikethrough?: boolean;
						/** Font color in hex code (e.g., */
						font_color?: string;
						/** Cell background color in hex code (e.g., */
						fill_color?: string;
					};
					/** Optional. 1-based column index to apply the rule to. Supported only for single-range non-formula rules. */
					apply_to_row_column?: number;
			  }
			| {
					/** The rule type */
					type?: 'formula';
					/** Array containing a single custom formula string (e.g., =A1>10) */
					values?: Array<string>;
					/** Formatting to apply when the rule matches */
					format_json?: {
						/** Whether to apply bold formatting. */
						bold?: boolean;
						/** Whether to apply italic formatting. */
						italic?: boolean;
						/** Whether to apply underline formatting. */
						underline?: boolean;
						/** Whether to apply strikethrough formatting. */
						strikethrough?: boolean;
						/** Font color in hex code (e.g., */
						font_color?: string;
						/** Cell background color in hex code (e.g., */
						fill_color?: string;
					};
			  }
		>;
		/** Required only if format_type is color_scale. Defines a color scale gradient across a range of values. Use the values array to provide 2 or 3 ordered entries (minimum, optional midpoint, maximum). Each entry has type and fill_color (required), plus optional value field. */
		color_scale_rules_json?: {
			/** Array of 2-3 color scale entries (minimum, optional midpoint, maximum). Each entry is ordered and defines a threshold and color. */
			values?: Array<{
				/** The value type for this threshold */
				type?: 'automatic' | 'number' | 'percent' | 'percentile' | 'formula';
				/** The threshold value. Required for non-automatic types. Optional for automatic. */
				value?: string;
				/** Color to apply at this threshold in hex code (e.g., */
				fill_color?: string;
			}>;
			/** Optional. If true, text color automatically adjusts based on the background color for readability. */
			automatic_text_color?: boolean;
			/** Optional. If true, the cell values are hidden and only the color scale is displayed. */
			hide_cell_content?: boolean;
		};
		/** Required only if format_type is data_bar. Defines data bars that display as a filled bar within cells, scaled relative to the cell values. Use the values array to provide exactly 2 ordered entries for minimum and maximum thresholds. */
		data_bar_rules_json?: {
			/** Array of exactly 2 data bar threshold entries (minimum and maximum). Each entry defines a threshold and optional value. */
			values?: Array<{
				/** The value type for this threshold */
				type?:
					| 'automatic'
					| 'lowest_value'
					| 'highest_value'
					| 'number'
					| 'percent'
					| 'percentile'
					| 'formula';
				/** The threshold value. Required for number, percent, percentile, and formula types. Optional for automatic, lowest_value, and highest_value. */
				value?: string;
			}>;
			/** Optional. The fill style of the data bar */
			fill_type?: 'solid' | 'gradient';
			/** Optional. Hex color for positive values (e.g., */
			positive_fill_color?: string;
			/** Optional. Hex color for negative values (e.g., */
			negative_fill_color?: string;
			/** Optional. Border style for the data bar */
			border_type?: 'solid' | 'none';
			/** Optional. Hex color for positive data bar border */
			positive_border_color?: string;
			/** Optional. Hex color for negative data bar border */
			negative_border_color?: string;
			/** Optional. Position of the axis (center line) in the cell */
			axis_position?: 'automatic' | 'midpoint' | 'none';
			/** Optional. Hex color for the axis line */
			axis_color?: string;
			/** Optional. Direction the data bar fills */
			direction?: 'context' | 'left_to_right' | 'right_to_left';
			/** Optional. If true, the cell values are hidden and only the data bar is displayed. */
			hide_cell_content?: boolean;
		};
		/** Required only if format_type is icon_set. Defines icon sets that display icons in cells based on value thresholds. Use the rules array to provide 2-5 ordered threshold entries. */
		icon_set_rules_json?: {
			/** Array of 2-5 icon threshold rules. Each rule defines a threshold and the icon to display. */
			rules?: Array<{
				/** The value type for this threshold */
				type?: 'percent' | 'percentile' | 'number' | 'formula';
				/** The threshold value. Required for all types. */
				value?: string;
				/** Icon set base name. Use "None" to show no icon. */
				icon_name?:
					| '5Arrows'
					| '5ArrowsGray'
					| '5TrafficLights'
					| '3Signs'
					| '3Symbols'
					| '3Flags'
					| '3Heart'
					| '3HeartRating'
					| '2Love'
					| '3Stars'
					| '5Quarters'
					| '5Smileys'
					| '2Likes'
					| '3TrafficLights2'
					| '4RedToBlack'
					| '3Triangles'
					| '2Indicators'
					| '5Weather'
					| 'None';
				/** Icon ID within the icon set (0-4 depending on set). Use -1 to show no icon. 0-4 for 5Arrows,5ArrowsGray,5TrafficLights,5Smileys,5Weather; 0-1 for 3Signs,3HeartRating,2Likes,3Triangles; 0-2 for 3Symbols,3Flags,3Stars,3TrafficLights2,3Triangles; 0 for 3Heart; 1 for 2Love; 2 for 4RedToBlack. */
				id?: number;
				/** Threshold comparison operator */
				operator?: 'gt' | 'gteq';
			}>;
			/** Optional. If true, cell values are hidden and only icons are displayed. */
			hide_cell_content?: boolean;
			/** Optional. If true, icons are displayed at their default size. */
			keep_default_icon_size?: boolean;
			/** Optional. If true, the order of icons is reversed. */
			reverse_icon_order?: boolean;
		};
	};
	'worksheets.content.get': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose content needs to be read. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional Parameter. This can be used if the user wants to read sheet data from a specific row index */
		start_row?: number;
		/** Optional paramter. This can be used if the user wants data starting from a particular column */
		start_column?: number;
		/** Optional parameter. This can be used if the user wants data upto a specific row */
		end_row?: number;
		/** Optional parameter. This can be used if the user wants data upto a specific column */
		end_column?: number;
		/** Optional parameter. The default value is false. If set to true, hidden rows will be skipped. */
		visible_rows_only?: boolean;
		/** Optional parameter. The default value is false. If set to true, hidden columns will be skipped. */
		visible_columns_only?: boolean;
		/** Optional Parameter. This can be used if the user wants the cell content as an array instead of default. Supported response type are 'array' and 'default'. */
		response_type?: 'array' | 'default';
		/** This parameter is required only if response_type is array. Supported major_dimensions are 'rows' and 'columns'. */
		major_dimension?: 'rows' | 'columns';
	};
	'worksheets.copy': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the new worksheet which needs to be copied. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Name of the copied worksheet. By default new worksheet name will be like Sheet1_1, Sheet1_2 etc. */
		new_worksheet_name?: string;
		/** Optional parameter. Id of the worksheet after which copied sheet to be insert. By default it will insert at end. */
		insert_after?: string;
	};
	'worksheets.copyAndCreateNewWorkbook': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the new worksheet which needs to be copied. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is false. Can be set to true if you want to copy any/all referred worksheets from that document. */
		include_referred_sheets?: boolean;
		/** Optional parameter for the name of the new workbook. By default, the name of the copied worksheet will be considered as the name of the workbook. */
		workbook_name?: string;
	};
	'worksheets.copyFromAnotherWorkbook': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Optional parameter. Required if you copy the worksheet from another document. */
		source_resource_id?: string;
		/** Name of the new worksheet which needs to be copied */
		source_worksheet_name: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name */
		source_worksheet_id?: string;
	};
	'worksheets.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the new worksheet */
		worksheet_name?: string;
	};
	'worksheets.csvdata.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Row index of the cell from which CSV data will start */
		row: number;
		/** Column index of the cell from which CSV data will start */
		column: number;
		/** If set to true empty value in CSV data will be ignored */
		ignore_empty: boolean;
		/** CSV data */
		data: string;
	};
	'worksheets.dataValidation.clear': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** The ID of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Array of ranges from which data validation should be cleared. Each range can be specified using row/column indices or a range string. */
		ranges?: Array<{
			/** Range specified as a string (e.g., "A1:D4"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
	};
	'worksheets.dataValidation.get': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** The ID of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** The row index of the target cell. */
		row: number;
		/** The column index of the target cell. */
		column: number;
	};
	'worksheets.dataValidation.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional. A boolean value indicating whether to ignore blank cells. Default is true. */
		ignore_blanks?: boolean;
		/** Optional. Applicable only when dv_criteria_json.type is list or cell_range. Controls how the dropdown list is displayed. Accepted values: no (do not show dropdown), sort_ascending (show items sorted in ascending order), unsorted (show items in the original order). */
		list_display_type?: 'no' | 'sort_ascending' | 'unsorted';
		/** Optional. Input hint message shown when the cell is selected. */
		hint?: string;
		/** Array of ranges to which the validation rule applies. Each range can be specified using row/column indices or a range string. */
		ranges?: Array<{
			/** Range specified as a string (e.g., "A1:D4"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
		/** JSON object describing the validation rule. The allowed operator and values format depend on the criteria type. */
		dv_criteria_json?:
			| {
					/** The validation type */
					type: 'list';
					/** Picklist values. Supports up to 1000 items. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'cell_range';
					/** A single source-range string, for example A1:A10. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'decimal';
					/** The comparison operator for the validation criteria */
					operator:
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'equals'
						| 'not_equals'
						| 'between'
						| 'not_between';
					/** One comparison value, or two values for between and not_between. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'whole_number';
					/** The comparison operator for the validation criteria */
					operator:
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'equals'
						| 'not_equals'
						| 'between'
						| 'not_between';
					/** One comparison value, or two values for between and not_between. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'text';
					/** The comparison operator for the validation criteria */
					operator:
						| 'contains'
						| 'not_contains'
						| 'begins_with'
						| 'ends_with'
						| 'matches_regex';
					/** A single text comparison value. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'text_length';
					/** The comparison operator for the validation criteria */
					operator:
						| 'greater_than'
						| 'less_than'
						| 'greater_than_or_equal'
						| 'less_than_or_equal'
						| 'equals'
						| 'not_equals'
						| 'between'
						| 'not_between';
					/** One comparison value, or two values for between and not_between. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'date';
					/** The comparison operator for the validation criteria */
					operator:
						| 'is_valid_date'
						| 'between'
						| 'not_between'
						| 'before'
						| 'on_or_before'
						| 'after'
						| 'on_or_after'
						| 'on'
						| 'not_on'
						| 'yesterday'
						| 'today'
						| 'tomorrow'
						| 'last_7_days'
						| 'next_7_days'
						| 'last_week'
						| 'this_week'
						| 'next_week'
						| 'last_month'
						| 'this_month'
						| 'next_month'
						| 'last_year'
						| 'this_year'
						| 'next_year';
					/** Empty for is_valid_date and relative-date operators, one value for date comparisons, or two values for between and not_between. */
					values: Array<string>;
			  }
			| {
					/** The validation type */
					type: 'formula';
					/** A single formula string. */
					values: Array<string>;
			  };
		/** Optional error alert shown when invalid data is entered. */
		error_alert?: {
			/** Whether to show the error alert. */
			show_alert?: boolean;
			/** Type of error alert to show. */
			type?: 'STOP' | 'INFORMATION';
			/** Error message to display when validation fails. */
			message?: string;
		};
	};
	'worksheets.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet that needs to be deleted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
	};
	'worksheets.deleteMany': {
		/** The resource id of the workbook */
		resource_id: string;
		/** JSONArray of worksheet_names which have to be deleted. Example: ["Sheet1","Sheet2","Sheet3"]. */
		worksheet_names: Array<string>;
		/** JSONArray of worksheet_ids which have to be deleted. Example: ["0#","1#","2#"]. */
		worksheet_ids?: Array<string>;
	};
	'worksheets.filter.clear': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
	};
	'worksheets.freezePanes': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet where freeze needs to be applied. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** freeze_firstrow | freeze_firstcolumn | freeze_rows | freeze_columns | freeze_panes | unfreeze_panes. first_row_only: This freeze type will freeze the first row only. No other row or column indexes are required. first_column_only: This freeze type will freeze the first column only. No other row… */
		freeze_type:
			| 'freeze_firstrow'
			| 'freeze_firstcolumn'
			| 'freeze_rows'
			| 'freeze_columns'
			| 'freeze_panes'
			| 'unfreeze_panes';
		/** Optional parameter. Start row index of the freezed row. Not required if you want to freeze columns alone */
		start_row?: number;
		/** Optional parameter. Start column index of the freezed column. Not required if you want to freeze rows alone */
		start_column?: number;
		/** Optional parameter. End row index of the freezed row. Not required if you want to freeze column alone */
		end_row?: number;
		/** Optional parameter. End Column index of the freezed column. Not required if you want to freeze row alone */
		end_column?: number;
	};
	'worksheets.getUsedArea': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
	};
	'worksheets.insertCheckboxInto': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet where checkboxes need to be inserted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Start row index of the range where checkboxes need to be inserted */
		start_row: number;
		/** Start column index of the range where checkboxes need to be inserted */
		start_column: number;
		/** End row index of the range where checkboxes need to be inserted */
		end_row: number;
		/** End column index of the range where checkboxes need to be inserted */
		end_column: number;
		/** Optional parameter. Default value is false. When set to true, the checkbox is selected */
		is_checked?: boolean;
	};
	'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Row index at which new row to be inserted */
		row: number;
		/** Optional parameter. By default, first row of the worksheet is considered as header row. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Array of JSON data. */
		json_data?: Array<Record<string, ZohoSheetJsonValue>>;
	};
	'worksheets.jsondata.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is 1. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Array of JSON data. */
		json_data?: Array<{
			/** Row index of the row which needs to be updated */
			row_index?: number;
		}>;
	};
	'worksheets.list': {
		/** The resource id of the workbook */
		resource_id: string;
	};
	'worksheets.picklists.list': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Optional. The name of the worksheet to filter picklists by range. Can be used instead of worksheet_id. */
		worksheet_name?: string;
		/** Optional. The ID of the worksheet to filter picklists by range. Required if range indices are provided. Either worksheet_id or worksheet_name must be specified when filtering by range. */
		worksheet_id?: string;
		/** Optional. The starting row index of the filter range. All four indices (start_row, start_column, end_row, end_column) must be provided together. */
		start_row?: number;
		/** Optional. The starting column index of the filter range. */
		start_column?: number;
		/** Optional. The ending row index of the filter range. */
		end_row?: number;
		/** Optional. The ending column index of the filter range. */
		end_column?: number;
	};
	'worksheets.picklists.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Optional parameter. Applicable only when source_ranges are provided. The default value is false. Set it as true if you want the picklist items sorted in ascending order. */
		ascending_sort?: boolean;
		/** Optional parameter. The default value is true. Set it as true if you want to display the picklist values as chips. */
		display_as_chip?: boolean;
		/** Optional parameter. The default value is true. Set it as false if you do not want to show the dropdown icon. */
		show_dropdown_icon?: boolean;
		/** Optional parameter. The default value is "hrz" (Horizontal). Specifies the stack direction for chips in case of multi-select. Possible values are: hrz (Horizontal), vrt (Vertical). */
		stack_direction?: 'hrz' | 'vrt';
		/** Optional parameter. The default value is false. Specifies whether multiple items can be selected in a cell. */
		multi_select?: boolean;
		/** Optional parameter. Used only when use_existing_values and multi_select are true. A single character from the following set: Letters and digits (A-Z, a-z, 0-9); Symbols (_ ~ \ # % & < > " ^ * ( ) { } [ ] + | = - . $ @ ? , : ; ' / !`); Whitespace characters (including space and tab); or any… */
		delimiter?: string;
		/** Array of ranges where picklist should be applied. Each object must include either worksheet_id or worksheet_name. Range can be specified using row/column indices or a range string. */
		ranges?: Array<{
			/** Unique identifier of the worksheet. Either worksheet_id or worksheet_name must be provided. */
			worksheet_id?: string;
			/** Name of the worksheet. Either worksheet_id or worksheet_name must be provided. */
			worksheet_name?: string;
			/** Range specified as a string (e.g., "A1:A5"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
		/** Array of picklist items/options. Required if source_ranges and use_existing_values are not provided. Maximum of 500 items. Each item can have value, font_color, fill_color, and default_value properties. */
		picklist_items?: Array<{
			/** Display value of the picklist item (Required). Should be unique within the list. */
			value: string;
			/** Hex color code for the text color (Optional). Example format is */
			font_color?: string;
			/** Hex color code for the background color (Optional). Example format is */
			fill_color?: string;
			/** Boolean flag to mark this item as default selection. At most one item should have this set to true. */
			default_value?: boolean;
		}>;
		/** Array of source ranges from which picklist items are derived. Required if picklist_items and use_existing_values are not provided. Should not intersect with the ranges parameter. Each object follows the same format as ranges parameter. */
		source_ranges?: Array<{
			/** Unique identifier of the worksheet. Either worksheet_id or worksheet_name must be provided. */
			worksheet_id?: string;
			/** Name of the worksheet. Either worksheet_id or worksheet_name must be provided. */
			worksheet_name?: string;
			/** Range specified as a string (e.g., "A1:A5"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
		/** Optional boolean parameter. Required if picklist_items and source_ranges are not provided. Set to true to build the picklist items from the unique values already present in the cells of the ranges parameter, instead of specifying picklist_items or source_ranges explicitly. Maximum of 500 unique… */
		use_existing_values?: boolean;
	};
	'worksheets.records.add': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. Default value is 1. This can be mentioned if the table header is not in the first row of the worksheet. */
		header_row?: number;
		/** Array of JSON data. */
		json_data?: Array<Record<string, ZohoSheetJsonValue>>;
	};
	'worksheets.records.deleteMany': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose records needs to be deleted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. By default, first row of the worksheet is considered as header row. This can be used if tabular data starts from any row other than the first row. */
		header_row?: number;
		/** Mention the criteria as described above. */
		criteria: string;
		/** Optional parameter. If true and if there are multiple records on the specified criteria, records will be deleted for first match alone. Otherwise, all the matched records will be deleted. This parameter will be ignored if criteria is not mentioned. */
		first_match_only?: boolean;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
		/** Optional parameter and by default it is false. If true it will delete the rows completely, otherwise the records are only erased by default. */
		delete_rows?: boolean;
		/** Array of row indexes, which needs to be deleted */
		row_array?: Array<number>;
	};
	'worksheets.records.fetch': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose records needs to be fetched. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. By default, first row of the worksheet is considered as header row. This can be used if tabular data starts from any row other than the first row. */
		header_row?: number;
		/** Optional parameter. Can be used to filter records. */
		criteria?: string;
		/** Optional parameter. Can be used to read particular column's data. By default all the column data will be available in response. Multiple column names must be separated by comma. */
		column_names?: string;
		/** Optional parameter. It defines how the value should be rendered. Possible options are formatted, unformatted, and formula. */
		render_option?: string;
		/** Optional parameter. This parameter can be used to get a few resources if there are too many. */
		records_start_index?: number;
		/** Optional parameter. It denotes the number of records. */
		count?: number;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
	};
	'worksheets.records.update': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose records needs to be update. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Optional parameter. By default, first row of the worksheet is considered as header row. This can be used if tabular data starts from any row other than the first row. */
		header_row?: number;
		/** Optional parameter. If criteria is not set all available rows will get updated. Mention the criteria as described above. */
		criteria?: string;
		/** Optional parameter. If true and if there are multiple records on the specified criteria, records will be updated for first match alone. Otherwise, all the matched records will be updated. */
		first_match_only?: boolean;
		/** Optional parameter. By default it is true. Can be set as false for case insensitive search. */
		is_case_sensitive?: boolean;
		/** JSON data (key value pair). The JSON data that needs to be updated. */
		data?: Record<string, ZohoSheetJsonValue>;
	};
	'worksheets.removePicklistFromRange': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Array of ranges where picklist should be removed. Each object must include either worksheet_id or worksheet_name. Range can be specified using row/column indices or a range string. */
		ranges?: Array<{
			/** Unique identifier of the worksheet. Either worksheet_id or worksheet_name must be provided. */
			worksheet_id?: string;
			/** Name of the worksheet. Either worksheet_id or worksheet_name must be provided. */
			worksheet_name?: string;
			/** Range specified as a string (e.g., "A1:A5"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
	};
	'worksheets.rename': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the existing worksheet */
		old_name: string;
		/** New name that needs to be set */
		new_name: string;
	};
	'worksheets.rows.deleteMany': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose rows needs to be deleted. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Array of row index objects specifying which rows to delete. Each object can represent a single row or a range of rows. */
		row_index_array?: Array<{
			/** Starting row index (1-based). Required. */
			start_row: number;
			/** Ending row index (1-based). If omitted, only the start_row is deleted. If provided, all rows from start_row to end_row (inclusive) are deleted. */
			end_row: number;
		}>;
	};
	'worksheets.sparkline.create': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The name of the worksheet where the sparkline(s) will be created (destination worksheet). Either worksheet_name or worksheet_id is required. Do not provide both. */
		worksheet_name?: string;
		/** The ID of the worksheet where the sparkline(s) will be created (destination worksheet). Either worksheet_name or worksheet_id is required. Do not provide both. */
		worksheet_id?: string;
		/** The type of sparkline to create. */
		sparkline_type: 'line' | 'column' | 'winloss';
		/** Optional. Specifies how empty cells in the source range are represented in the sparkline. The default value is gap. */
		show_empty_cells_as?: 'gap' | 'zero' | 'skip' | 'connect';
		/** Optional. Whether to display the horizontal axis. The default value is false. */
		display_x_axis?: boolean;
		/** Optional. Whether to plot the sparkline from right to left. The default value is false. */
		plot_right_to_left?: boolean;
		/** Optional. The minimum value for the vertical axis. Possible values are "automatic" (independent per sparkline, based on its own data), "same" (same minimum across all sparklines in the group), or a custom numeric value. The default value is "automatic". */
		vertical_axis_min?: string;
		/** Optional. The maximum value for the vertical axis. Possible values are "automatic" (independent per sparkline, based on its own data), "same" (same maximum across all sparklines in the group), or a custom numeric value. The default value is "automatic". */
		vertical_axis_max?: string;
		/** Optional. Whether to include hidden cells of the source range in the sparkline. The default value is false. */
		include_hidden_cells?: boolean;
		/** An array of JSON objects specifying the source data range for each sparkline to be created, in the same order as destination_ranges. Each object must include either worksheet_id or worksheet_name (source ranges may belong to different worksheets), and the range can be specified either using a… */
		source_ranges: Array<{
			/** ID of the worksheet containing the source range. Either worksheet_id or worksheet_name is required. */
			worksheet_id?: string;
			/** Name of the worksheet containing the source range. Either worksheet_id or worksheet_name is required. */
			worksheet_name?: string;
			/** Range specified as a string (e.g., "A1:D1"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
		/** An array of JSON objects specifying where each sparkline should be placed, in the same order as source_ranges. All destination ranges belong to the worksheet given by worksheet_id/worksheet_name. Each destination range must contain only a single row or a single column, and its cell count must… */
		destination_ranges: Array<{
			/** Range specified as a string (e.g., "F1"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
		/** Optional. A JSON object describing sparkline color and marker colors. All keys are optional hex color strings such as "#558ED5". If a marker color is not provided, that marker will be disabled. */
		sparkline_color_json?: {
			/** Color of the sparkline. */
			sparkline_color?: string;
			/** Color of the data point markers. */
			marker_color?: string;
			/** Color of the high point marker. */
			high_point_color?: string;
			/** Color of the low point marker. */
			low_point_color?: string;
			/** Color of the first point marker. */
			first_point_color?: string;
			/** Color of the last point marker. */
			last_point_color?: string;
			/** Color of the negative point markers. */
			negative_point_color?: string;
		};
	};
	'worksheets.sparklineFromRange.delete': {
		/** The resource id of the workbook */
		resource_id: string;
		/** The name of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** The ID of the worksheet. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** Array of ranges from which sparklines should be deleted. Each range can be specified using row/column indices or a range string. */
		ranges: Array<{
			/** Range specified as a string (e.g., "A1:D4"). Alternative to using start_row, end_row, start_column, end_column. */
			range?: string;
			/** Starting row index (1-based). Used when specifying range by indices instead of range string. */
			start_row?: number;
			/** Ending row index (1-based). Used when specifying range by indices instead of range string. */
			end_row?: number;
			/** Starting column index (1-based). Used when specifying range by indices instead of range string. */
			start_column?: number;
			/** Ending column index (1-based). Used when specifying range by indices instead of range string. */
			end_column?: number;
		}>;
	};
	'worksheets.zoom.set': {
		/** The resource id of the workbook */
		resource_id: string;
		/** Name of the worksheet whose zoom level needs to be modified. Either worksheet_name or worksheet_id is required. */
		worksheet_name?: string;
		/** Alternatively, worksheet_id can be used instead of worksheet_name. Either worksheet_name or worksheet_id is required. */
		worksheet_id?: string;
		/** The zoom level to be applied to the worksheet. Allowed value ranges from 50 to 400. */
		zoom_level: number;
	};
};

export type ZohoSheetOperationOutputs = {
	'cells.content.get': {
		row_index?: number | null;
		comment?: string | null;
		column_index?: number | null;
		content?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'cells.content.set': {
		method?: string | null;
		cell?: Record<string, ZohoSheetJsonValue> | null;
		status?: string | null;
	};
	'cells.note.set': {
		method?: string | null;
		status?: string | null;
	};
	'cells.search': {
		cells?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		matches_found?: number | null;
		status?: string | null;
	};
	'cells.setContentToMultipleCells': {
		method?: string | null;
		status?: string | null;
	};
	'charts.clone': {
		/** Status of the API request */
		status?: string | null;
	};
	'charts.delete': {
		/** Status of the API request */
		status?: string | null;
	};
	'charts.export': {
		/** Method name */
		method?: string | null;
		/** Status of the API request */
		status?: string | null;
		/** Exported chart images grouped by worksheet name. Each key is a worksheet name, and the value is an object mapping chart IDs to their base64-encoded image strings. */
		chartImages?: Record<string, Record<string, string>> | null;
	};
	'charts.insert': {
		/** Status of the API request */
		status?: string | null;
	};
	'charts.list': {
		/** Method name */
		method?: string | null;
		/** Status of the API request */
		status?: string | null;
		/** Charts grouped by worksheet name. Each key is a worksheet name, and the value is an array of chart objects on that sheet */
		charts?: Record<
			string,
			Array<{
				/** Unique identifier for the chart */
				id?: string | null;
				/** Whether the chart is published or not */
				is_published?: boolean | null;
				/** Public chart name/key (only present if is_published is true) */
				pcn?: string | null;
				/** Row position of the chart's top-left corner (1-based) */
				row?: number | null;
				/** Column position of the chart's top-left corner (1-based) */
				column?: number | null;
			}>
		> | null;
	};
	'charts.move': {
		/** Status of the API request */
		status?: string | null;
	};
	'charts.publish': {
		/** Status of the API request */
		status?: string | null;
	};
	'charts.unpublish': {
		/** Status of the API request */
		status?: string | null;
	};
	'charts.update': {
		/** Status of the API request */
		status?: string | null;
	};
	'columns.delete': {
		method?: string | null;
		status?: string | null;
	};
	'columns.insert': {
		method?: string | null;
		status?: string | null;
	};
	'lock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks': {
		method?: string | null;
		status?: string | null;
	};
	'merge.andEmailAsAttachment': {
		method?: string | null;
		mergejob_id?: string | null;
		status?: string | null;
	};
	'merge.andSave': {
		method?: string | null;
		mergejob_id?: string | null;
		/** "merge_initiated" when the merge runs asynchronously, "success" when synchronous is true. */
		status?: string | null;
		/** Returned only when synchronous is true. Contains the result of each merged record. */
		mergejob_details?: Array<{
			/** 1-based index of the record in merge_data. */
			record_index?: number | null;
			/** Status of the record. 1 - Completed, 110 - Failed while creating the new document. */
			status?: number | null;
			/** URL of the newly created workbook. Present only when the record is completed. */
			file_url?: string | null;
			/** Resource id of the newly created workbook. Present only when the record is completed. */
			file_rid?: string | null;
			/** Name of the newly created workbook. Present only when the record is completed. */
			file_name?: string | null;
		}> | null;
	};
	'mergeTemplates.list': {
		mergetemplates?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'namedRanges.content.get': {
		range_details?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'namedRanges.create': {
		method?: string | null;
		status?: string | null;
	};
	'namedRanges.delete': {
		method?: string | null;
		status?: string | null;
	};
	'namedRanges.list': {
		namedranges?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'namedRanges.update': {
		method?: string | null;
		status?: string | null;
	};
	'pivotCharts.create': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotCharts.delete': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotCharts.list': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
		pivot_charts?: Array<ZohoSheetJsonValue> | null;
	};
	'pivotCharts.update': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.copy': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.create': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.delete': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.editPivotTable': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.filterPivotTable': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.getPivotData': {
		value?: number | null;
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.list': {
		pivot_tables?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.movePivotTable': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.refreshPivotTable': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'pivotTables.sortPivotTable': {
		method?: string | null;
		/** Legend visibility status */
		status?: string | null;
	};
	'ranges.address.get': {
		method?: string | null;
		range_address?: string | null;
		status?: string | null;
	};
	'ranges.apiChangeImageFitOptionsCellImages': {
		method?: string | null;
		status?: string | null;
	};
	'ranges.cells.deleteMany': {
		method?: string | null;
		status?: string | null;
	};
	'ranges.clear': {
		method?: string | null;
		status?: string | null;
	};
	'ranges.content.clear': {
		method?: string | null;
		status?: string | null;
	};
	'ranges.content.get': {
		range_details?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'ranges.fillCellsBasedOnSource': {
		method?: string | null;
		status?: string | null;
	};
	'ranges.format.set': {
		/** API method identifier. */
		method?: string | null;
		/** Response status. */
		status?: string | null;
	};
	'ranges.index.get': {
		method?: string | null;
		start_row?: number | null;
		start_column?: number | null;
		end_row?: number | null;
		end_column?: number | null;
		status?: string | null;
	};
	'ranges.insertCells': {
		method?: string | null;
		status?: string | null;
	};
	'ranges.note.clear': {
		method?: string | null;
		status?: string | null;
	};
	'recalculate.formulaCellsWorkbook': {
		status?: string | null;
	};
	'records.createMany': {
		status?: string | null;
		sheet_name?: string | null;
		start_row?: number | null;
		start_column?: number | null;
		end_row?: number | null;
		end_column?: number | null;
	};
	'records.insertOneOrMoreColumnHeadersWorksheet': {
		method?: string | null;
		status?: string | null;
	};
	'records.list': {
		records?: Array<ZohoSheetJsonValue> | null;
		records_count?: number | null;
		records_start_index?: number | null;
		records_end_index?: number | null;
		status?: string | null;
	};
	'records.updateMany': {
		no_of_affected_rows?: number | null;
		status?: string | null;
	};
	'replace.searchForStringAndItAnotherStringWorkbookWorksheetRowOrColumn': {
		method?: string | null;
		status?: string | null;
	};
	'rows.content.set': {
		method?: string | null;
		status?: string | null;
	};
	'rows.delete': {
		method?: string | null;
		status?: string | null;
	};
	'rows.insert': {
		method?: string | null;
		status?: string | null;
	};
	'tables.columns.deleteMany': {
		method?: string | null;
		status?: string | null;
	};
	'tables.create': {
		table_name?: string | null;
		table_id?: number | null;
		method?: string | null;
		status?: string | null;
	};
	'tables.insertNewColumns': {
		method?: string | null;
		status?: string | null;
	};
	'tables.list': {
		tables?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'tables.records.add': {
		method?: string | null;
		status?: string | null;
		sheet_name?: string | null;
		start_row?: number | null;
		start_column?: number | null;
		end_row?: number | null;
		end_column?: number | null;
	};
	'tables.records.deleteMany': {
		no_of_rows_deleted?: number | null;
		no_of_rows_remaining?: number | null;
		method?: string | null;
		status?: string | null;
	};
	'tables.records.fetch': {
		records?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		records_count?: number | null;
		status?: string | null;
	};
	'tables.records.update': {
		no_of_affected_rows?: number | null;
		method?: string | null;
		status?: string | null;
	};
	'tables.removeFromWorkbook': {
		method?: string | null;
		status?: string | null;
	};
	'tables.renameHeaders': {
		method?: string | null;
		status?: string | null;
	};
	'templates.list': {
		templates?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'unlock.worksheetOrSelectedRangeForSharedUsersAndExternalShareLinks': {
		method?: string | null;
		status?: string | null;
	};
	'workbooks.copy': {
		workbook_name?: string | null;
		resource_id?: string | null;
		workbook_url?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.create': {
		workbook_name?: string | null;
		resource_id?: string | null;
		workbook_url?: string | null;
		worksheet_name?: string | null;
		worksheet_id?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.createFromTemplate': {
		workbook_name?: string | null;
		resource_id?: string | null;
		workbook_url?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.deleteMany': {
		method?: string | null;
		status?: string | null;
	};
	'workbooks.download': FileOutput;
	'workbooks.getDetailsMergeJob': {
		created_time?: string | null;
		records_count?: string | null;
		merge_type?: string | null;
		mergejob_id?: string | null;
		resource_id?: string | null;
		mergejob_details?: Array<ZohoSheetJsonValue> | null;
		assigned_by?: string | null;
		merge_action?: string | null;
		status?: string | null;
	};
	'workbooks.images.insert': {
		images?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.list': {
		workbooks?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		resource_start_index?: number | null;
		resource_end_index?: number | null;
		resource_count?: number | null;
		status?: string | null;
	};
	'workbooks.mergeFields.list': {
		merge_fields?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.mergeJobs.list': {
		merge_jobs?: Array<ZohoSheetJsonValue> | null;
	};
	'workbooks.publish': {
		'published link'?: string | null;
		'embed link'?: string | null;
		'downloadable link'?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.removePublishFromWorksheetOrRangeWorksheet': {
		method?: string | null;
		status?: string | null;
	};
	'workbooks.restore': {
		method?: string | null;
		status?: string | null;
	};
	'workbooks.share': {
		method?: string | null;
		status?: string | null;
	};
	'workbooks.trash': {
		method?: string | null;
		status?: string | null;
	};
	'workbooks.upload': {
		workbook_name?: string | null;
		resource_id?: string | null;
		workbook_url?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.versions.create': {
		version_description?: string | null;
		version_number?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.versions.list': {
		versions?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'workbooks.versions.revert': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.apiSetHeightMultipleDiscontinuousRows': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.apiSetWidthMultipleDiscontinuousColumns': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.appendsCsvDataAsNewRows': {
		method?: string | null;
		status?: string | null;
		sheet_name?: string | null;
		start_row?: number | null;
		start_column?: number | null;
		end_row?: number | null;
		end_column?: number | null;
	};
	'worksheets.appendsJsonDataAsNewRows': {
		method?: string | null;
		status?: string | null;
		sheet_name?: string | null;
		start_row?: number | null;
		start_column?: number | null;
		end_row?: number | null;
		end_column?: number | null;
	};
	'worksheets.conditionalFormats.clear': {
		/** API method identifier. */
		method?: string | null;
		/** Response status. */
		status?: string | null;
	};
	'worksheets.conditionalFormats.get': {
		/** Array of conditional format objects found in the workbook or range */
		conditional_formats?: Array<{
			/** ID of the worksheet containing the format */
			worksheet_id?: string | null;
			/** Name of the worksheet containing the format */
			worksheet_name?: string | null;
			/** Type of conditional format applied */
			format_type?: string | null;
			/** Array of ranges to which the format is applied */
			ranges?: Array<{
				/** Starting row index (1-based). */
				start_row?: number | null;
				/** Starting column index (1-based). */
				start_column?: number | null;
				/** Ending row index (1-based). */
				end_row?: number | null;
				/** Ending column index (1-based). */
				end_column?: number | null;
			}> | null;
			/** Present only if format_type is classic */
			classic_rules_json?: Array<{
				/** Type of property or rule. */
				type?: string | null;
				/** Operator for comparison. */
				operator?: string | null;
				/** Array of values or thresholds for the rule. */
				values?: Array<string> | null;
				format_json?: {
					/** Whether to apply bold formatting. */
					bold?: boolean | null;
					/** Whether to apply italic formatting. */
					italic?: boolean | null;
					/** Whether to apply underline formatting. */
					underline?: boolean | null;
					/** Whether to apply strikethrough formatting. */
					strikethrough?: boolean | null;
					/** Font color in hex code (e.g., */
					font_color?: string | null;
					/** Fill color in hex code (e.g., */
					fill_color?: string | null;
				} | null;
			}> | null;
			/** Present only if format_type is color_scale */
			color_scale_rules_json?: {
				/** Whether to automatically adjust text color based on background. */
				automatic_text_color?: boolean | null;
				/** Whether to hide cell values. */
				hide_cell_content?: boolean | null;
				/** Array of values or thresholds for the rule. */
				values?: Array<{
					/** Type of property or rule. */
					type?: string | null;
					/** Value or threshold. */
					value?: string | null;
					/** Cell background color in hex code (e.g., #FFFFFF). */
					fill_color?: string | null;
				}> | null;
			} | null;
			/** Present only if format_type is data_bar */
			data_bar_rules_json?: {
				/** Whether to hide cell values. */
				hide_cell_content?: boolean | null;
				/** Fill color for negative or low values in data bars (hex code). */
				negative_fill_color?: string | null;
				/** Fill color for positive or high values in data bars (hex code). */
				positive_fill_color?: string | null;
				/** Color for the axis line in data bars (hex code). */
				axis_color?: string | null;
				/** Position of the axis: AUTOMATIC, MIDDLE. */
				axis_position?: string | null;
				/** Fill type for data bars. */
				fill_type?: string | null;
				/** Border style: SOLID, DASHED, DOTTED. */
				border_type?: string | null;
				/** Border color for positive values (hex code). */
				positive_border_color?: string | null;
				/** Border color for negative values (hex code). */
				negative_border_color?: string | null;
				/** Direction of data bar display. */
				direction?: string | null;
				/** Array of values or thresholds for the rule. */
				values?: Array<{
					/** Type of property or rule. */
					type?: string | null;
					/** Value or threshold. */
					value?: string | null;
				}> | null;
			} | null;
			/** Present only if format_type is icon_set */
			icon_set_rules_json?: {
				/** Whether to hide cell values. */
				hide_cell_content?: boolean | null;
				/** Whether to keep default icon size. */
				keep_default_icon_size?: boolean | null;
				/** Whether to reverse the order of icons. */
				reverse_icon_order?: boolean | null;
				/** Array of icon set rules. */
				rules?: Array<{
					/** Type of property or rule. */
					type?: string | null;
					/** Value or threshold. */
					value?: string | null;
					/** Name of the icon to display. */
					icon_name?: string | null;
					/** Icon identifier within the icon set. */
					id?: number | null;
					/** Operator for comparison. */
					operator?: string | null;
				}> | null;
			} | null;
		}> | null;
		/** The API method called */
		method?: string | null;
		/** Status of the request */
		status?: string | null;
	};
	'worksheets.conditionalFormats.set': {
		/** API method identifier. */
		method?: string | null;
		/** Response status. */
		status?: string | null;
	};
	'worksheets.content.get': {
		range_details?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		used_row?: number | null;
		used_column?: number | null;
		status?: string | null;
	};
	'worksheets.copy': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		new_worksheet_name?: string | null;
		status?: string | null;
	};
	'worksheets.copyAndCreateNewWorkbook': {
		workbook_name?: string | null;
		resource_id?: string | null;
		workbook_url?: string | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.copyFromAnotherWorkbook': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.create': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		new_worksheet_name?: string | null;
		status?: string | null;
	};
	'worksheets.csvdata.set': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.dataValidation.clear': {
		status?: string | null;
	};
	'worksheets.dataValidation.get': {
		/** Starting row index of the range with data validation. */
		start_row?: number | null;
		/** Starting column index of the range with data validation. */
		start_col?: number | null;
		/** Ending row index of the range with data validation. */
		end_row?: number | null;
		/** Ending column index of the range with data validation. */
		end_col?: number | null;
		/** The validation criteria rule applied to the cell. */
		dv_criteria_json?: {
			/** Type of validation criteria. */
			type?: string | null;
			/** Comparison operator (not applicable for list, cell_range, or formula). Present only for criteria types that require it. */
			operator?: string | null;
			/** Array of values for the validation rule. Format depends on criteria type and operator. */
			values?: Array<string> | null;
		} | null;
		/** Whether blank cells are allowed by the validation rule. */
		ignore_blanks?: boolean | null;
		/** How the dropdown list is displayed (applicable for list and cell_range criteria types). */
		list_display_type?: string | null;
		/** Input hint message shown when the cell is selected. */
		hint?: string | null;
		/** Error alert configuration shown when invalid data is entered. */
		error_alert?: {
			/** Whether to show the error alert. */
			show_alert?: boolean | null;
			/** Type of error alert. */
			type?: string | null;
			/** Error message to display when validation fails. */
			message?: string | null;
		} | null;
		/** API method used. */
		method?: string | null;
		/** Status of the API request. */
		status?: string | null;
	};
	'worksheets.dataValidation.set': Record<string, ZohoSheetJsonValue>;
	'worksheets.delete': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.deleteMany': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.filter.clear': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.freezePanes': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.getUsedArea': {
		used_row_index?: number | null;
		method?: string | null;
		used_column_index?: number | null;
		worksheet_name?: string | null;
		status?: string | null;
	};
	'worksheets.insertCheckboxInto': {
		method?: string | null;
		no_of_checkbox_inserted?: number | null;
		status?: string | null;
	};
	'worksheets.insertsNewRowAtSpecifiedIndexProvidedJsonData': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.jsondata.set': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.list': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.picklists.list': {
		status?: string | null;
		picklists?: Array<{
			ranges?: Array<{
				worksheet_id?: string | null;
				worksheet_name?: string | null;
				start_row?: number | null;
				start_column?: number | null;
				end_row?: number | null;
				end_column?: number | null;
			}> | null;
			picklist_items?: Array<{
				value?: string | null;
				font_color?: string | null;
				fill_color?: string | null;
			}> | null;
			source_ranges?: Array<{
				worksheet_id?: string | null;
				worksheet_name?: string | null;
				start_row?: number | null;
				start_column?: number | null;
				end_row?: number | null;
				end_column?: number | null;
			}> | null;
		}> | null;
	};
	'worksheets.picklists.set': {
		status?: string | null;
	};
	'worksheets.records.add': {
		method?: string | null;
		status?: string | null;
		sheet_name?: string | null;
		start_row?: number | null;
		start_column?: number | null;
		end_row?: number | null;
		end_column?: number | null;
	};
	'worksheets.records.deleteMany': {
		no_of_rows_deleted?: number | null;
		no_of_rows_remaining?: number | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.records.fetch': {
		records?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		records_count?: number | null;
		records_start_index?: number | null;
		records_end_index?: number | null;
		status?: string | null;
	};
	'worksheets.records.update': {
		no_of_affected_rows?: number | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.removePicklistFromRange': {
		status?: string | null;
	};
	'worksheets.rename': {
		worksheet_names?: Array<ZohoSheetJsonValue> | null;
		method?: string | null;
		status?: string | null;
	};
	'worksheets.rows.deleteMany': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.sparkline.create': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.sparklineFromRange.delete': {
		method?: string | null;
		status?: string | null;
	};
	'worksheets.zoom.set': {
		method?: string | null;
		status?: string | null;
	};
};
