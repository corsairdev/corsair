// Generated from Ninox's OpenAPI 1.0.0 (go.ninox.com/api/docs-json, fetched 2026-12-17). Run the Ninox generator (corsair-brain kits/plugin-gen/ninox) to update.
// Entries are NinoxOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'components.create': () => ({
		id: 'components.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/components',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['afterHide', 'body', 'afterHide'],
			['aggregation', 'body', 'aggregation'],
			['annualRecurring', 'body', 'annualRecurring'],
			['arrangement', 'body', 'arrangement'],
			['background', 'body', 'background'],
			['beforeShow', 'body', 'beforeShow'],
			['border', 'body', 'border'],
			['calendarType', 'body', 'calendarType'],
			['cardBorder', 'body', 'cardBorder'],
			['cardFont', 'body', 'cardFont'],
			['cardPadding', 'body', 'cardPadding'],
			['cardRadius', 'body', 'cardRadius'],
			['chartConfig', 'body', 'chartConfig'],
			['color', 'body', 'color'],
			['colorFieldName', 'body', 'colorFieldName'],
			['constraints', 'body', 'constraints'],
			['content', 'body', 'content'],
			['customStyle', 'body', 'customStyle'],
			['dataPoint', 'body', 'dataPoint'],
			['defaultValue', 'body', 'defaultValue'],
			['disabled', 'body', 'disabled'],
			['display', 'body', 'display'],
			['displayAs', 'body', 'displayAs'],
			['expression', 'body', 'expression'],
			['fieldIdDataPoint', 'body', 'fieldIdDataPoint'],
			['fieldIdValue', 'body', 'fieldIdValue'],
			['fieldName', 'body', 'fieldName'],
			['filter', 'body', 'filter'],
			['flex', 'body', 'flex'],
			['ganttConfig', 'body', 'ganttConfig'],
			['gap', 'body', 'gap'],
			['globalFilterBinding', 'body', 'globalFilterBinding'],
			['gridPreset', 'body', 'gridPreset'],
			['groupByFieldName', 'body', 'groupByFieldName'],
			['height', 'body', 'height'],
			['icon', 'body', 'icon'],
			['iconLeft', 'body', 'iconLeft'],
			['iconRight', 'body', 'iconRight'],
			['imagePosition', 'body', 'imagePosition'],
			['initialView', 'body', 'initialView'],
			['isCompact', 'body', 'isCompact'],
			['isHidden', 'body', 'isHidden'],
			['isMarkdownEnabled', 'body', 'isMarkdownEnabled'],
			['isSpreadsheetMode', 'body', 'isSpreadsheetMode'],
			['labelPosition', 'body', 'labelPosition'],
			['labels', 'body', 'labels'],
			['mapTypeId', 'body', 'mapTypeId'],
			['margin', 'body', 'margin'],
			['name', 'body', 'name'],
			['onChange', 'body', 'onChange'],
			['onClick', 'body', 'onClick'],
			['overflow', 'body', 'overflow'],
			['padding', 'body', 'padding'],
			['parentId', 'body', 'parentId'],
			['placeholder', 'body', 'placeholder'],
			['quickStyle', 'body', 'quickStyle'],
			['radius', 'body', 'radius'],
			['remember', 'body', 'remember'],
			['shadow', 'body', 'shadow'],
			['shadowDom', 'body', 'shadowDom'],
			['showAs', 'body', 'showAs'],
			['showBulkActions', 'body', 'showBulkActions'],
			['showCalendarType', 'body', 'showCalendarType'],
			['showCreateButton', 'body', 'showCreateButton'],
			['showCreateRow', 'body', 'showCreateRow'],
			['showDataAs', 'body', 'showDataAs'],
			['showEmptyLane', 'body', 'showEmptyLane'],
			['showLinkExistingRecord', 'body', 'showLinkExistingRecord'],
			['showMetadata', 'body', 'showMetadata'],
			['showOutlines', 'body', 'showOutlines'],
			['showSearchField', 'body', 'showSearchField'],
			['showTimeScaleSelector', 'body', 'showTimeScaleSelector'],
			['showTitle', 'body', 'showTitle'],
			['size', 'body', 'size'],
			['tableName', 'body', 'tableName'],
			['textAlign', 'body', 'textAlign'],
			['titleFieldName', 'body', 'titleFieldName'],
			['tooltip', 'body', 'tooltip'],
			['type', 'body', 'type'],
			['value', 'body', 'value'],
			['valueSpec', 'body', 'valueSpec'],
			['valueType', 'body', 'valueType'],
			['variant', 'body', 'variant'],
			['view', 'body', 'view'],
			['visible', 'body', 'visible'],
			['visibleRoles', 'body', 'visibleRoles'],
			['widgetName', 'body', 'widgetName'],
			['widgetProps', 'body', 'widgetProps'],
			['width', 'body', 'width'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				afterHide: {
					description:
						'Container directly under Tabs: script run when this tab stops being shown, 400 anywhere else. Needs schema:write plus records:write',
					type: 'string',
				},
				aggregation: {
					enum: ['avg', 'count', 'max', 'median', 'min', 'sum'],
					type: 'string',
				},
				annualRecurring: {
					description:
						'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
					type: 'boolean',
				},
				arrangement: { enum: ['grid', 'ltr', 'row', 'ttb'], type: 'string' },
				background: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				beforeShow: {
					description:
						'Container directly under Tabs: script run when this tab is shown, 400 anywhere else. Needs schema:write plus records:write',
					type: 'string',
				},
				border: {
					anyOf: [
						{
							required: ['style', 'width'],
							type: 'object',
							properties: {
								color: { type: 'string' },
								style: {
									enum: ['dashed', 'dotted', 'double', 'none', 'solid'],
									type: 'string',
								},
								width: { type: 'string' },
							},
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				calendarType: { type: 'string' },
				cardBorder: { type: 'string' },
				cardFont: { type: 'string' },
				cardPadding: { type: 'number' },
				cardRadius: { type: 'number' },
				chartConfig: {
					type: 'object',
					properties: {
						areaFill: {
							description: 'area only: gradient or one flat fill',
							enum: ['gradient', 'solid'],
							type: 'string',
						},
						chartType: {
							enum: [
								'bar',
								'line',
								'pie',
								'funnel',
								'ranking',
								'board',
								'area',
								'scatter',
								'radar',
								'treemap',
								'gauge',
								'heatmap',
								'calendar',
								'sankey',
							],
							type: 'string',
						},
						colorRange: {
							description:
								'heatmap, calendar and treemap: low and high end of the value scale, as #rrggbb',
							minItems: 2,
							maxItems: 2,
							type: 'array',
							items: {},
						},
						dataSets: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									aggregation: {
										enum: [
											'average',
											'count',
											'max',
											'median',
											'min',
											'none',
											'sum',
										],
										type: 'string',
									},
									color: {
										description: 'Series color (hex string)',
										type: 'string',
									},
									fieldName: {
										description: 'Field name this series reads from',
										type: 'string',
									},
									labels: {
										description: 'Series labels (localized)',
										additionalProperties: { type: 'string' },
										type: 'object',
									},
								},
							},
						},
						donut: { type: 'boolean' },
						gauge: {
							description:
								'gauge only: the scale, an optional target mark and a unit',
							type: 'object',
							properties: {
								max: { type: 'number' },
								min: { type: 'number' },
								target: { type: 'number' },
								unit: { type: 'string' },
							},
						},
						gridLines: {
							description: 'Value axis grid lines, unset means shown',
							type: 'boolean',
						},
						labelPosition: {
							enum: ['bottom', 'center', 'inside', 'outside', 'top'],
							type: 'string',
						},
						legend: {
							type: 'object',
							properties: { show: { type: 'boolean' } },
						},
						limit: {
							description: 'ranking only: how many categories it shows',
							minimum: 1,
							maximum: 20,
							type: 'integer',
						},
						orientation: { enum: ['horizontal', 'vertical'], type: 'string' },
						radarShape: {
							description: 'radar only: the grid shape',
							enum: ['circle', 'polygon'],
							type: 'string',
						},
						seriesAxis: {
							description: 'heatmap rows, sankey targets, optional area split',
							type: 'object',
							properties: {
								fieldName: {
									description: 'X-axis field name, null removes it',
									nullable: true,
									type: 'string',
								},
								groupBy: {
									enum: [
										'daily',
										'monthly',
										'none',
										'quarterly',
										'weekly',
										'yearly',
									],
									type: 'string',
								},
								show: { type: 'boolean' },
							},
						},
						showDataTable: { type: 'boolean' },
						showLabels: { type: 'boolean' },
						showPoints: { type: 'boolean' },
						showTitle: { type: 'boolean' },
						smooth: { type: 'boolean' },
						stacked: { type: 'boolean' },
						style: {
							enum: ['default', 'half_donut', 'pad_angle', 'rounded_corner'],
							type: 'string',
						},
						symbolSize: {
							description: 'scatter only: the point size in pixels',
							minimum: 0,
							type: 'number',
						},
						tooltips: {
							type: 'object',
							properties: { show: { type: 'boolean' } },
						},
						xAxis: {
							type: 'object',
							properties: {
								fieldName: {
									description: 'X-axis field name, null removes it',
									nullable: true,
									type: 'string',
								},
								groupBy: {
									enum: [
										'daily',
										'monthly',
										'none',
										'quarterly',
										'weekly',
										'yearly',
									],
									type: 'string',
								},
								show: { type: 'boolean' },
							},
						},
						yAxis: {
							type: 'object',
							properties: { show: { type: 'boolean' } },
						},
					},
				},
				color: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				colorFieldName: { type: 'string' },
				constraints: {
					description:
						'FieldComponent: script limiting which records a reference can link to, needs schema:manage-permissions',
					type: 'string',
				},
				content: {
					anyOf: [
						{
							additionalProperties: {
								minLength: 1,
								maxLength: 100,
								type: 'string',
							},
							type: 'object',
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				customStyle: { additionalProperties: {}, type: 'object' },
				dataPoint: { enum: ['conditional', 'normal'], type: 'string' },
				defaultValue: {
					description:
						'InputComponent: initial value, or { $nx: <script> } which needs schema:write plus records:write',
					anyOf: [
						{ type: 'boolean' },
						{ type: 'number' },
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				disabled: {
					anyOf: [
						{ type: 'boolean' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				display: {
					type: 'object',
					properties: {
						color: { type: 'string' },
						format: {
							enum: ['compact', 'currency', 'number', 'percentage'],
							type: 'string',
						},
						icon: { type: 'string' },
						trend: {
							required: ['format', 'isShown'],
							type: 'object',
							properties: {
								customPeriodEnd: { type: 'string' },
								customPeriodStart: { type: 'string' },
								format: { enum: ['absolute', 'percentage'], type: 'string' },
								isShown: { type: 'boolean' },
								period: {
									enum: [
										'custom',
										'last_month',
										'last_week',
										'last_year',
										'previous_period',
										'yesterday',
									],
									type: 'string',
								},
								positiveDirection: { enum: ['down', 'up'], type: 'string' },
							},
						},
					},
				},
				displayAs: {
					description: 'FieldComponent: how a yes/no field is shown',
					enum: ['checkbox', 'dropdown', 'switch', 'tabs'],
					type: 'string',
				},
				expression: {
					description:
						'DynamicHTMLComponent: script returning the HTML to render. Needs schema:write plus records:write',
					type: 'string',
				},
				fieldIdDataPoint: { enum: ['conditional', 'normal'], type: 'string' },
				fieldIdValue: {
					description:
						'MetricCardComponent: script computing the value. Needs schema:write plus records:write',
					type: 'string',
				},
				fieldName: { type: 'string' },
				filter: {
					type: 'array',
					items: {
						required: ['id'],
						type: 'object',
						properties: {
							field: { type: 'string' },
							id: { type: 'string' },
							operator: { type: 'string' },
							value: { type: 'string' },
						},
					},
				},
				flex: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				ganttConfig: {
					type: 'object',
					properties: {
						baselineEndFieldName: {
							description: 'Planned end field, rendered as a ghost bar',
							nullable: true,
							type: 'string',
						},
						baselineStartFieldName: {
							description: 'Planned start field, rendered as a ghost bar',
							nullable: true,
							type: 'string',
						},
						dependencyDirection: {
							enum: ['predecessor', 'successor'],
							type: 'string',
						},
						dependencyFieldName: {
							description: 'A reference field pointing back at this table',
							nullable: true,
							type: 'string',
						},
						disableDragAndDrop: { type: 'boolean' },
						endFieldName: { nullable: true, type: 'string' },
						hideTitleColumn: { type: 'boolean' },
						hideWeekends: { type: 'boolean' },
						milestoneFieldName: { nullable: true, type: 'string' },
						progressFieldName: { nullable: true, type: 'string' },
						showCriticalPath: { type: 'boolean' },
						showWeekends: { type: 'boolean' },
						startFieldName: { nullable: true, type: 'string' },
						timeScale: {
							enum: ['day', 'month', 'quarter', 'week'],
							type: 'string',
						},
						titleColumnFieldName: { nullable: true, type: 'string' },
						titleColumnWidth: { type: 'number' },
					},
				},
				gap: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				globalFilterBinding: { type: 'array', items: { type: 'string' } },
				gridPreset: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				groupByFieldName: { type: 'string' },
				height: { type: 'number' },
				icon: {
					description: 'Page icon',
					type: 'object',
					properties: {
						color: { type: 'string' },
						filling: {
							anyOf: [
								{ enum: [0], type: 'number' },
								{ enum: [1], type: 'number' },
							],
						},
						icon: { minLength: 1, type: 'string' },
					},
				},
				iconLeft: {
					anyOf: [
						{
							required: ['icon'],
							type: 'object',
							properties: {
								color: { type: 'string' },
								filling: {
									anyOf: [
										{ enum: [0], type: 'number' },
										{ enum: [1], type: 'number' },
									],
								},
								icon: { minLength: 1, type: 'string' },
							},
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				iconRight: {
					anyOf: [
						{
							required: ['icon'],
							type: 'object',
							properties: {
								color: { type: 'string' },
								filling: {
									anyOf: [
										{ enum: [0], type: 'number' },
										{ enum: [1], type: 'number' },
									],
								},
								icon: { minLength: 1, type: 'string' },
							},
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				imagePosition: {
					type: 'object',
					properties: {
						position: { type: 'string' },
						size: { type: 'string' },
					},
				},
				initialView: {
					enum: ['fit-markers', 'current-location'],
					type: 'string',
				},
				isCompact: { type: 'boolean' },
				isHidden: {
					description: 'Page: hide from navigation',
					type: 'boolean',
				},
				isMarkdownEnabled: { type: 'boolean' },
				isSpreadsheetMode: { type: 'boolean' },
				labelPosition: {
					enum: ['hidden', 'inside', 'left', 'top'],
					type: 'string',
				},
				labels: {
					description: 'Component labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				mapTypeId: { type: 'string' },
				margin: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				name: {
					description: 'Component name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				onChange: {
					description:
						'Tabs/FieldComponent: script run when the value changes. Needs schema:write plus records:write',
					type: 'string',
				},
				onClick: {
					description:
						'Button: script run on click. Needs schema:write plus records:write',
					type: 'string',
				},
				overflow: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				padding: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				parentId: {
					description:
						"Parent component id, required unless type is 'Page' (a Page's parent may also be its table's object id)",
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
				},
				placeholder: {
					anyOf: [
						{
							additionalProperties: {
								minLength: 1,
								maxLength: 100,
								type: 'string',
							},
							type: 'object',
						},
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				quickStyle: {
					anyOf: [
						{
							enum: [
								'body-md',
								'body-sm',
								'custom',
								'title-lg',
								'title-md',
								'title-sm',
							],
							type: 'string',
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				radius: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				remember: {
					description:
						'InputComponent: how long the value is kept, defaults to memory',
					enum: ['localStorage', 'memory', 'url'],
					type: 'string',
				},
				shadow: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				shadowDom: { type: 'boolean' },
				showAs: { type: 'string' },
				showBulkActions: { type: 'boolean' },
				showCalendarType: { type: 'boolean' },
				showCreateButton: { type: 'boolean' },
				showCreateRow: { type: 'boolean' },
				showDataAs: {
					description:
						'FieldComponent: script formatting a linked record. Needs schema:write plus records:write',
					type: 'string',
				},
				showEmptyLane: { type: 'boolean' },
				showLinkExistingRecord: { type: 'boolean' },
				showMetadata: { type: 'boolean' },
				showOutlines: {
					description: 'Page: show layout outlines in the editor',
					type: 'boolean',
				},
				showSearchField: { type: 'boolean' },
				showTimeScaleSelector: { type: 'boolean' },
				showTitle: { type: 'boolean' },
				size: {
					anyOf: [
						{ enum: ['lg', 'md', 'sm'], type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				tableName: {
					description: 'Table this component reads from',
					type: 'string',
				},
				textAlign: {
					enum: ['text-center', 'text-left', 'text-right'],
					type: 'string',
				},
				titleFieldName: { type: 'string' },
				tooltip: { type: 'string' },
				type: {
					description: 'Component type',
					enum: [
						'Accordion',
						'Button',
						'CalendarComponent',
						'ChartComponent',
						'Container',
						'CustomWidget',
						'DynamicHTMLComponent',
						'FieldComponent',
						'GanttComponent',
						'InputComponent',
						'KanbanComponent',
						'MapComponent',
						'MetricCardComponent',
						'Page',
						'TableComponent',
						'Tabs',
						'Text',
					],
					type: 'string',
				},
				value: {
					description:
						'Script used instead of table/filter/… when dataPoint is conditional. Needs schema:write plus records:write',
					type: 'string',
				},
				valueSpec: {
					description:
						'InputComponent: the type of the value, shaped like a field type, e.g. { type: "choice", options: [...] }',
					oneOf: [
						{
							required: ['refTableName', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								refTableName: { minLength: 1, type: 'string' },
								type: { enum: ['reference'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								emailBody: { type: 'string' },
								emailSubject: { type: 'string' },
								maxLength: { type: 'number' },
								minLength: { type: 'number' },
								type: { enum: ['string'], type: 'string' },
								variant: {
									enum: [
										'email',
										'location',
										'multiline-text',
										'phone',
										'text',
										'url',
									],
									type: 'string',
								},
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								max: { type: 'number' },
								min: { type: 'number' },
								numberFormat: { additionalProperties: {}, type: 'object' },
								type: { enum: ['number'], type: 'string' },
							},
						},
						{
							required: ['options', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								options: {
									type: 'array',
									items: {
										required: ['id'],
										additionalProperties: false,
										type: 'object',
										properties: {
											color: { type: 'string' },
											icon: {
												required: ['icon'],
												additionalProperties: false,
												type: 'object',
												properties: {
													color: { type: 'string' },
													filling: { enum: [0, 1], type: 'number' },
													icon: { type: 'string' },
												},
											},
											id: { type: 'string' },
											order: { type: 'number' },
											textColor: { type: 'string' },
											label: { type: 'string' },
											labels: {
												additionalProperties: { type: 'string' },
												type: 'object',
											},
										},
									},
								},
								type: { enum: ['choice', 'multi'], type: 'string' },
							},
						},
						{
							required: ['options', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								optionColor: { type: 'string' },
								optionIcon: { type: 'string' },
								optionName: { type: 'string' },
								options: { type: 'string' },
								type: { enum: ['dchoice', 'dmulti'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								timeintervalFormat: { type: 'string' },
								type: { enum: ['timeinterval'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								timeFormat: { type: 'string' },
								type: { enum: ['time'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: { enum: ['file'], type: 'string' },
								variant: { enum: ['signature'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									enum: [
										'appointment',
										'boolean',
										'color',
										'date',
										'html',
										'icon',
										'timestamp',
										'user',
									],
									type: 'string',
								},
							},
						},
					],
				},
				valueType: {
					description:
						'InputComponent: legacy value type, valueSpec wins where both are given',
					enum: [
						'any',
						'appointment',
						'boolean',
						'color',
						'date',
						'html',
						'icon',
						'number',
						'string',
						'time',
						'timeinterval',
						'timestamp',
					],
					type: 'string',
				},
				variant: {
					anyOf: [
						{
							enum: [
								'',
								'email',
								'location',
								'multiline-text',
								'phone',
								'slider',
								'switch',
								'text',
								'url',
								'bordered',
								'default',
								'faded',
								'flat',
								'ghost',
								'light',
								'shadow',
								'solid',
								'splitted',
								'underlined',
							],
							type: 'string',
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				view: {
					type: 'object',
					properties: {
						columns: {
							description: 'View columns',
							type: 'array',
							items: {
								required: ['field', 'order'],
								type: 'object',
								properties: {
									agg: {
										description: 'Aggregation function applied to the column',
										type: 'string',
									},
									conditionalStyling: {
										description: 'Legacy per-column conditional styling rules',
										type: 'array',
										items: {
											required: ['operand', 'value'],
											type: 'object',
											properties: {
												background: {
													description: 'Background color (hex string)',
													type: 'string',
												},
												cell: { description: 'Target cell', type: 'string' },
												color: {
													description: 'Icon color (hex string)',
													type: 'string',
												},
												icon: { description: 'Icon name', type: 'string' },
												operand: { description: 'Comparator', type: 'string' },
												value: {
													description: 'Value compared against',
													type: 'string',
												},
											},
										},
									},
									field: {
										description:
											'Field name, or a script expression for a calculated column',
										type: 'string',
									},
									hidden: {
										description: 'Column retained but hidden from the grid',
										type: 'boolean',
									},
									id: {
										description:
											'Stable identity of a calculated column; send it back unchanged when updating the view',
										type: 'string',
									},
									labels: {
										description: 'Column labels (localized)',
										additionalProperties: { type: 'string' },
										type: 'object',
									},
									order: {
										description: 'Column display order',
										type: 'number',
									},
									pinned: {
										description:
											'Column stays on screen while the others scroll sideways; pinned columns come first in order',
										type: 'boolean',
									},
									role: {
										description:
											'Column role (e.g. title, date, image, location, color)',
										type: 'string',
									},
									width: { description: 'Column width', type: 'number' },
								},
							},
						},
						conditionalFormatting: {
							description: 'Conditional formatting rules',
							type: 'array',
							items: {
								required: ['comparator', 'fieldName', 'id', 'order', 'target'],
								type: 'object',
								properties: {
									backgroundColor: {
										description: 'Background color (hex string)',
										type: 'string',
									},
									bold: { description: 'Bold text', type: 'boolean' },
									comparator: {
										description: 'Comparator',
										enum: [
											'contains',
											'does_not_contain',
											'ends_with',
											'gt',
											'gte',
											'is',
											'is_empty',
											'is_not',
											'is_not_empty',
											'logic',
											'lt',
											'lte',
											'starts_with',
										],
										type: 'string',
									},
									expression: {
										description:
											"Script expression, used only when comparator is 'logic'",
										type: 'string',
									},
									fieldName: {
										description: 'Target field name',
										type: 'string',
									},
									highlightColor: {
										description: 'Highlight color (hex string)',
										type: 'string',
									},
									icon: {
										description: 'Icon',
										required: ['icon'],
										type: 'object',
										properties: {
											color: {
												description: 'Icon color (hex string)',
												type: 'string',
											},
											filling: {
												description: 'Icon filling',
												anyOf: [
													{ enum: [0], type: 'number' },
													{ enum: [1], type: 'number' },
												],
											},
											icon: { description: 'Icon name', type: 'string' },
										},
									},
									id: { description: 'Stable rule id', type: 'string' },
									italic: { description: 'Italic text', type: 'boolean' },
									order: {
										description: 'Rule evaluation order',
										type: 'number',
									},
									strikethrough: {
										description: 'Strikethrough text',
										type: 'boolean',
									},
									target: {
										description:
											'Whether the rule styles a single cell or the whole row',
										enum: ['cell', 'row'],
										type: 'string',
									},
									textColor: {
										description: 'Text color (hex string)',
										type: 'string',
									},
									value: { description: 'Value compared against' },
								},
							},
						},
						filter: {
							description: 'Stored filter conditions',
							type: 'array',
							items: {
								required: ['id'],
								type: 'object',
								properties: {
									field: { description: 'Field name', type: 'string' },
									id: { description: 'Stable condition id', type: 'string' },
									operator: { description: 'Filter operator', type: 'string' },
									value: {
										description: 'Value compared against',
										type: 'string',
									},
								},
							},
						},
						groupBy: {
							description: 'Grouping configuration',
							type: 'array',
							items: {
								required: ['fieldName'],
								type: 'object',
								properties: {
									direction: {
										description: 'Group order direction, defaults to ascending',
										enum: ['asc', 'desc'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
								},
							},
						},
						sort: {
							description: 'Sort configuration',
							required: ['direction', 'fieldName'],
							type: 'object',
							properties: {
								direction: {
									description: 'Sort direction',
									enum: ['asc', 'desc'],
									type: 'string',
								},
								fieldName: { description: 'Field name', type: 'string' },
							},
						},
					},
				},
				visible: {
					anyOf: [
						{ type: 'boolean' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				visibleRoles: {
					description: 'Page: roles allowed to view this page',
					type: 'array',
					items: { type: 'string' },
				},
				widgetName: {
					description:
						'CustomWidget: folder name under the module widgets directory. A CustomWidget needs schema:write plus records:write',
					type: 'string',
				},
				widgetProps: {
					description:
						'CustomWidget: property values, a PATCH replaces the whole object. A $nx value needs schema:write plus records:write',
					additionalProperties: {
						anyOf: [
							{ type: 'boolean' },
							{ type: 'number' },
							{ type: 'string' },
							{
								required: ['$nx'],
								type: 'object',
								properties: {
									$nx: {
										description:
											'Script expression. Writing one needs records:write as well as schema:write',
										type: 'string',
									},
								},
							},
						],
					},
					type: 'object',
				},
				width: { type: 'array', items: { type: 'number' } },
			},
			required: ['moduleName', 'name', 'type'],
		},
		output: { $ref: 'ComponentResponse' },
	}),
	'components.delete': () => ({
		id: 'components.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/components/{componentId}',
		request: 'none',
		response: 'json',
		fields: [
			['componentId', 'path', 'componentId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				componentId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Component ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['componentId'],
		},
		output: { $ref: 'DeleteComponentResponse' },
	}),
	'components.get': () => ({
		id: 'components.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/components/{componentId}',
		request: 'none',
		response: 'json',
		fields: [
			['componentId', 'path', 'componentId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				componentId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Component ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['componentId'],
		},
		output: { $ref: 'ComponentResponse' },
	}),
	'components.update': () => ({
		id: 'components.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/components/{componentId}',
		request: 'json',
		response: 'json',
		fields: [
			['componentId', 'path', 'componentId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['afterHide', 'body', 'afterHide'],
			['aggregation', 'body', 'aggregation'],
			['annualRecurring', 'body', 'annualRecurring'],
			['arrangement', 'body', 'arrangement'],
			['background', 'body', 'background'],
			['beforeShow', 'body', 'beforeShow'],
			['border', 'body', 'border'],
			['calendarType', 'body', 'calendarType'],
			['cardBorder', 'body', 'cardBorder'],
			['cardFont', 'body', 'cardFont'],
			['cardPadding', 'body', 'cardPadding'],
			['cardRadius', 'body', 'cardRadius'],
			['chartConfig', 'body', 'chartConfig'],
			['color', 'body', 'color'],
			['colorFieldName', 'body', 'colorFieldName'],
			['constraints', 'body', 'constraints'],
			['content', 'body', 'content'],
			['customStyle', 'body', 'customStyle'],
			['dataPoint', 'body', 'dataPoint'],
			['defaultValue', 'body', 'defaultValue'],
			['disabled', 'body', 'disabled'],
			['display', 'body', 'display'],
			['displayAs', 'body', 'displayAs'],
			['expression', 'body', 'expression'],
			['fieldIdDataPoint', 'body', 'fieldIdDataPoint'],
			['fieldIdValue', 'body', 'fieldIdValue'],
			['fieldName', 'body', 'fieldName'],
			['filter', 'body', 'filter'],
			['flex', 'body', 'flex'],
			['ganttConfig', 'body', 'ganttConfig'],
			['gap', 'body', 'gap'],
			['globalFilterBinding', 'body', 'globalFilterBinding'],
			['gridPreset', 'body', 'gridPreset'],
			['groupByFieldName', 'body', 'groupByFieldName'],
			['height', 'body', 'height'],
			['icon', 'body', 'icon'],
			['iconLeft', 'body', 'iconLeft'],
			['iconRight', 'body', 'iconRight'],
			['imagePosition', 'body', 'imagePosition'],
			['initialView', 'body', 'initialView'],
			['isCompact', 'body', 'isCompact'],
			['isHidden', 'body', 'isHidden'],
			['isMarkdownEnabled', 'body', 'isMarkdownEnabled'],
			['isSpreadsheetMode', 'body', 'isSpreadsheetMode'],
			['labelPosition', 'body', 'labelPosition'],
			['labels', 'body', 'labels'],
			['mapTypeId', 'body', 'mapTypeId'],
			['margin', 'body', 'margin'],
			['name', 'body', 'name'],
			['onChange', 'body', 'onChange'],
			['onClick', 'body', 'onClick'],
			['overflow', 'body', 'overflow'],
			['padding', 'body', 'padding'],
			['parentId', 'body', 'parentId'],
			['placeholder', 'body', 'placeholder'],
			['quickStyle', 'body', 'quickStyle'],
			['radius', 'body', 'radius'],
			['remember', 'body', 'remember'],
			['shadow', 'body', 'shadow'],
			['shadowDom', 'body', 'shadowDom'],
			['showAs', 'body', 'showAs'],
			['showBulkActions', 'body', 'showBulkActions'],
			['showCalendarType', 'body', 'showCalendarType'],
			['showCreateButton', 'body', 'showCreateButton'],
			['showCreateRow', 'body', 'showCreateRow'],
			['showDataAs', 'body', 'showDataAs'],
			['showEmptyLane', 'body', 'showEmptyLane'],
			['showLinkExistingRecord', 'body', 'showLinkExistingRecord'],
			['showMetadata', 'body', 'showMetadata'],
			['showOutlines', 'body', 'showOutlines'],
			['showSearchField', 'body', 'showSearchField'],
			['showTimeScaleSelector', 'body', 'showTimeScaleSelector'],
			['showTitle', 'body', 'showTitle'],
			['size', 'body', 'size'],
			['tableName', 'body', 'tableName'],
			['textAlign', 'body', 'textAlign'],
			['titleFieldName', 'body', 'titleFieldName'],
			['tooltip', 'body', 'tooltip'],
			['type', 'body', 'type'],
			['value', 'body', 'value'],
			['valueSpec', 'body', 'valueSpec'],
			['valueType', 'body', 'valueType'],
			['variant', 'body', 'variant'],
			['view', 'body', 'view'],
			['visible', 'body', 'visible'],
			['visibleRoles', 'body', 'visibleRoles'],
			['widgetName', 'body', 'widgetName'],
			['widgetProps', 'body', 'widgetProps'],
			['width', 'body', 'width'],
		],
		input: {
			type: 'object',
			properties: {
				componentId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Component ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				afterHide: {
					description:
						'Container directly under Tabs: script run when this tab stops being shown, null removes it, 400 anywhere else. Needs schema:write plus records:write',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				aggregation: {
					enum: ['avg', 'count', 'max', 'median', 'min', 'sum'],
					type: 'string',
				},
				annualRecurring: {
					description:
						'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
					type: 'boolean',
				},
				arrangement: { enum: ['grid', 'ltr', 'row', 'ttb'], type: 'string' },
				background: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				beforeShow: {
					description:
						'Container directly under Tabs: script run when this tab is shown, null removes it, 400 anywhere else. Needs schema:write plus records:write',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				border: {
					anyOf: [
						{
							required: ['style', 'width'],
							type: 'object',
							properties: {
								color: { type: 'string' },
								style: {
									enum: ['dashed', 'dotted', 'double', 'none', 'solid'],
									type: 'string',
								},
								width: { type: 'string' },
							},
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				calendarType: { type: 'string' },
				cardBorder: { type: 'string' },
				cardFont: { type: 'string' },
				cardPadding: { type: 'number' },
				cardRadius: { type: 'number' },
				chartConfig: {
					type: 'object',
					properties: {
						areaFill: {
							description: 'area only: gradient or one flat fill',
							enum: ['gradient', 'solid'],
							type: 'string',
						},
						chartType: {
							enum: [
								'bar',
								'line',
								'pie',
								'funnel',
								'ranking',
								'board',
								'area',
								'scatter',
								'radar',
								'treemap',
								'gauge',
								'heatmap',
								'calendar',
								'sankey',
							],
							type: 'string',
						},
						colorRange: {
							description:
								'heatmap, calendar and treemap: low and high end of the value scale, as #rrggbb',
							minItems: 2,
							maxItems: 2,
							type: 'array',
							items: {},
						},
						dataSets: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									aggregation: {
										enum: [
											'average',
											'count',
											'max',
											'median',
											'min',
											'none',
											'sum',
										],
										type: 'string',
									},
									color: {
										description: 'Series color (hex string)',
										type: 'string',
									},
									fieldName: {
										description: 'Field name this series reads from',
										type: 'string',
									},
									labels: {
										description: 'Series labels (localized)',
										additionalProperties: { type: 'string' },
										type: 'object',
									},
								},
							},
						},
						donut: { type: 'boolean' },
						gauge: {
							description:
								'gauge only: the scale, an optional target mark and a unit',
							type: 'object',
							properties: {
								max: { type: 'number' },
								min: { type: 'number' },
								target: { type: 'number' },
								unit: { type: 'string' },
							},
						},
						gridLines: {
							description: 'Value axis grid lines, unset means shown',
							type: 'boolean',
						},
						labelPosition: {
							enum: ['bottom', 'center', 'inside', 'outside', 'top'],
							type: 'string',
						},
						legend: {
							type: 'object',
							properties: { show: { type: 'boolean' } },
						},
						limit: {
							description: 'ranking only: how many categories it shows',
							minimum: 1,
							maximum: 20,
							type: 'integer',
						},
						orientation: { enum: ['horizontal', 'vertical'], type: 'string' },
						radarShape: {
							description: 'radar only: the grid shape',
							enum: ['circle', 'polygon'],
							type: 'string',
						},
						seriesAxis: {
							description: 'heatmap rows, sankey targets, optional area split',
							type: 'object',
							properties: {
								fieldName: {
									description: 'X-axis field name, null removes it',
									nullable: true,
									type: 'string',
								},
								groupBy: {
									enum: [
										'daily',
										'monthly',
										'none',
										'quarterly',
										'weekly',
										'yearly',
									],
									type: 'string',
								},
								show: { type: 'boolean' },
							},
						},
						showDataTable: { type: 'boolean' },
						showLabels: { type: 'boolean' },
						showPoints: { type: 'boolean' },
						showTitle: { type: 'boolean' },
						smooth: { type: 'boolean' },
						stacked: { type: 'boolean' },
						style: {
							enum: ['default', 'half_donut', 'pad_angle', 'rounded_corner'],
							type: 'string',
						},
						symbolSize: {
							description: 'scatter only: the point size in pixels',
							minimum: 0,
							type: 'number',
						},
						tooltips: {
							type: 'object',
							properties: { show: { type: 'boolean' } },
						},
						xAxis: {
							type: 'object',
							properties: {
								fieldName: {
									description: 'X-axis field name, null removes it',
									nullable: true,
									type: 'string',
								},
								groupBy: {
									enum: [
										'daily',
										'monthly',
										'none',
										'quarterly',
										'weekly',
										'yearly',
									],
									type: 'string',
								},
								show: { type: 'boolean' },
							},
						},
						yAxis: {
							type: 'object',
							properties: { show: { type: 'boolean' } },
						},
					},
				},
				color: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				colorFieldName: { type: 'string' },
				constraints: {
					description: 'FieldComponent: reference guard, null removes it',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				content: {
					anyOf: [
						{
							additionalProperties: {
								minLength: 1,
								maxLength: 100,
								type: 'string',
							},
							type: 'object',
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				customStyle: { additionalProperties: {}, type: 'object' },
				dataPoint: { enum: ['conditional', 'normal'], type: 'string' },
				defaultValue: {
					description:
						'InputComponent: initial value, or { $nx: <script> } which needs schema:write plus records:write',
					anyOf: [
						{ type: 'boolean' },
						{ type: 'number' },
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				disabled: {
					anyOf: [
						{ type: 'boolean' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				display: {
					type: 'object',
					properties: {
						color: { type: 'string' },
						format: {
							enum: ['compact', 'currency', 'number', 'percentage'],
							type: 'string',
						},
						icon: { type: 'string' },
						trend: {
							required: ['format', 'isShown'],
							type: 'object',
							properties: {
								customPeriodEnd: { type: 'string' },
								customPeriodStart: { type: 'string' },
								format: { enum: ['absolute', 'percentage'], type: 'string' },
								isShown: { type: 'boolean' },
								period: {
									enum: [
										'custom',
										'last_month',
										'last_week',
										'last_year',
										'previous_period',
										'yesterday',
									],
									type: 'string',
								},
								positiveDirection: { enum: ['down', 'up'], type: 'string' },
							},
						},
					},
				},
				displayAs: {
					description: 'FieldComponent: how a yes/no field is shown',
					enum: ['checkbox', 'dropdown', 'switch', 'tabs'],
					type: 'string',
				},
				expression: {
					description:
						'DynamicHTMLComponent: HTML script, null removes it. Needs schema:write plus records:write',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				fieldIdDataPoint: { enum: ['conditional', 'normal'], type: 'string' },
				fieldIdValue: {
					description:
						'MetricCardComponent: script computing the value. Needs schema:write plus records:write',
					type: 'string',
				},
				fieldName: { type: 'string' },
				filter: {
					type: 'array',
					items: {
						required: ['id'],
						type: 'object',
						properties: {
							field: { type: 'string' },
							id: { type: 'string' },
							operator: { type: 'string' },
							value: { type: 'string' },
						},
					},
				},
				flex: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				ganttConfig: {
					type: 'object',
					properties: {
						baselineEndFieldName: {
							description: 'Planned end field, rendered as a ghost bar',
							nullable: true,
							type: 'string',
						},
						baselineStartFieldName: {
							description: 'Planned start field, rendered as a ghost bar',
							nullable: true,
							type: 'string',
						},
						dependencyDirection: {
							enum: ['predecessor', 'successor'],
							type: 'string',
						},
						dependencyFieldName: {
							description: 'A reference field pointing back at this table',
							nullable: true,
							type: 'string',
						},
						disableDragAndDrop: { type: 'boolean' },
						endFieldName: { nullable: true, type: 'string' },
						hideTitleColumn: { type: 'boolean' },
						hideWeekends: { type: 'boolean' },
						milestoneFieldName: { nullable: true, type: 'string' },
						progressFieldName: { nullable: true, type: 'string' },
						showCriticalPath: { type: 'boolean' },
						showWeekends: { type: 'boolean' },
						startFieldName: { nullable: true, type: 'string' },
						timeScale: {
							enum: ['day', 'month', 'quarter', 'week'],
							type: 'string',
						},
						titleColumnFieldName: { nullable: true, type: 'string' },
						titleColumnWidth: { type: 'number' },
					},
				},
				gap: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				globalFilterBinding: { type: 'array', items: { type: 'string' } },
				gridPreset: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				groupByFieldName: { type: 'string' },
				height: { type: 'number' },
				icon: {
					description: 'Page icon',
					type: 'object',
					properties: {
						color: { type: 'string' },
						filling: {
							anyOf: [
								{ enum: [0], type: 'number' },
								{ enum: [1], type: 'number' },
							],
						},
						icon: { minLength: 1, type: 'string' },
					},
				},
				iconLeft: {
					anyOf: [
						{
							required: ['icon'],
							type: 'object',
							properties: {
								color: { type: 'string' },
								filling: {
									anyOf: [
										{ enum: [0], type: 'number' },
										{ enum: [1], type: 'number' },
									],
								},
								icon: { minLength: 1, type: 'string' },
							},
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				iconRight: {
					anyOf: [
						{
							required: ['icon'],
							type: 'object',
							properties: {
								color: { type: 'string' },
								filling: {
									anyOf: [
										{ enum: [0], type: 'number' },
										{ enum: [1], type: 'number' },
									],
								},
								icon: { minLength: 1, type: 'string' },
							},
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				imagePosition: {
					type: 'object',
					properties: {
						position: { type: 'string' },
						size: { type: 'string' },
					},
				},
				initialView: {
					enum: ['fit-markers', 'current-location'],
					type: 'string',
				},
				isCompact: { type: 'boolean' },
				isHidden: {
					description: 'Page: hide from navigation',
					type: 'boolean',
				},
				isMarkdownEnabled: { type: 'boolean' },
				isSpreadsheetMode: { type: 'boolean' },
				labelPosition: {
					enum: ['hidden', 'inside', 'left', 'top'],
					type: 'string',
				},
				labels: {
					description: 'Component labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				mapTypeId: { type: 'string' },
				margin: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				name: {
					description: 'Component name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				onChange: {
					description:
						'Tabs/FieldComponent: change script, null removes it. Needs schema:write plus records:write',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				onClick: {
					description:
						'Button: click script, null removes it. Needs schema:write plus records:write',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				overflow: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				padding: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				parentId: {
					description:
						"Parent component id, required unless type is 'Page' (a Page's parent may also be its table's object id)",
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
				},
				placeholder: {
					anyOf: [
						{
							additionalProperties: {
								minLength: 1,
								maxLength: 100,
								type: 'string',
							},
							type: 'object',
						},
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				quickStyle: {
					anyOf: [
						{
							enum: [
								'body-md',
								'body-sm',
								'custom',
								'title-lg',
								'title-md',
								'title-sm',
							],
							type: 'string',
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				radius: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				remember: {
					description:
						'InputComponent: how long the value is kept, defaults to memory',
					enum: ['localStorage', 'memory', 'url'],
					type: 'string',
				},
				shadow: {
					anyOf: [
						{ type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				shadowDom: { type: 'boolean' },
				showAs: { type: 'string' },
				showBulkActions: { type: 'boolean' },
				showCalendarType: { type: 'boolean' },
				showCreateButton: { type: 'boolean' },
				showCreateRow: { type: 'boolean' },
				showDataAs: {
					description:
						'FieldComponent: display script, null removes it. Needs schema:write plus records:write',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				showEmptyLane: { type: 'boolean' },
				showLinkExistingRecord: { type: 'boolean' },
				showMetadata: { type: 'boolean' },
				showOutlines: {
					description: 'Page: show layout outlines in the editor',
					type: 'boolean',
				},
				showSearchField: { type: 'boolean' },
				showTimeScaleSelector: { type: 'boolean' },
				showTitle: { type: 'boolean' },
				size: {
					anyOf: [
						{ enum: ['lg', 'md', 'sm'], type: 'string' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				tableName: {
					description: 'Table this component reads from',
					type: 'string',
				},
				textAlign: {
					enum: ['text-center', 'text-left', 'text-right'],
					type: 'string',
				},
				titleFieldName: { type: 'string' },
				tooltip: { type: 'string' },
				type: {
					description: 'Component type',
					enum: [
						'Accordion',
						'Button',
						'CalendarComponent',
						'ChartComponent',
						'Container',
						'CustomWidget',
						'DynamicHTMLComponent',
						'FieldComponent',
						'GanttComponent',
						'InputComponent',
						'KanbanComponent',
						'MapComponent',
						'MetricCardComponent',
						'Page',
						'TableComponent',
						'Tabs',
						'Text',
					],
					type: 'string',
				},
				value: {
					description:
						'Script used instead of table/filter/… when dataPoint is conditional. Needs schema:write plus records:write',
					type: 'string',
				},
				valueSpec: {
					description:
						'InputComponent: the type of the value, shaped like a field type, e.g. { type: "choice", options: [...] }',
					oneOf: [
						{
							required: ['refTableName', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								refTableName: { minLength: 1, type: 'string' },
								type: { enum: ['reference'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								emailBody: { type: 'string' },
								emailSubject: { type: 'string' },
								maxLength: { type: 'number' },
								minLength: { type: 'number' },
								type: { enum: ['string'], type: 'string' },
								variant: {
									enum: [
										'email',
										'location',
										'multiline-text',
										'phone',
										'text',
										'url',
									],
									type: 'string',
								},
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								max: { type: 'number' },
								min: { type: 'number' },
								numberFormat: { additionalProperties: {}, type: 'object' },
								type: { enum: ['number'], type: 'string' },
							},
						},
						{
							required: ['options', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								options: {
									type: 'array',
									items: {
										required: ['id'],
										additionalProperties: false,
										type: 'object',
										properties: {
											color: { type: 'string' },
											icon: {
												required: ['icon'],
												additionalProperties: false,
												type: 'object',
												properties: {
													color: { type: 'string' },
													filling: { enum: [0, 1], type: 'number' },
													icon: { type: 'string' },
												},
											},
											id: { type: 'string' },
											order: { type: 'number' },
											textColor: { type: 'string' },
											label: { type: 'string' },
											labels: {
												additionalProperties: { type: 'string' },
												type: 'object',
											},
										},
									},
								},
								type: { enum: ['choice', 'multi'], type: 'string' },
							},
						},
						{
							required: ['options', 'type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								optionColor: { type: 'string' },
								optionIcon: { type: 'string' },
								optionName: { type: 'string' },
								options: { type: 'string' },
								type: { enum: ['dchoice', 'dmulti'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								timeintervalFormat: { type: 'string' },
								type: { enum: ['timeinterval'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								timeFormat: { type: 'string' },
								type: { enum: ['time'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: { enum: ['file'], type: 'string' },
								variant: { enum: ['signature'], type: 'string' },
							},
						},
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									enum: [
										'appointment',
										'boolean',
										'color',
										'date',
										'html',
										'icon',
										'timestamp',
										'user',
									],
									type: 'string',
								},
							},
						},
					],
				},
				valueType: {
					description:
						'InputComponent: legacy value type, valueSpec wins where both are given',
					enum: [
						'any',
						'appointment',
						'boolean',
						'color',
						'date',
						'html',
						'icon',
						'number',
						'string',
						'time',
						'timeinterval',
						'timestamp',
					],
					type: 'string',
				},
				variant: {
					anyOf: [
						{
							enum: [
								'',
								'email',
								'location',
								'multiline-text',
								'phone',
								'slider',
								'switch',
								'text',
								'url',
								'bordered',
								'default',
								'faded',
								'flat',
								'ghost',
								'light',
								'shadow',
								'solid',
								'splitted',
								'underlined',
							],
							type: 'string',
						},
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				view: {
					type: 'object',
					properties: {
						columns: {
							description: 'View columns',
							type: 'array',
							items: {
								required: ['field', 'order'],
								type: 'object',
								properties: {
									agg: {
										description: 'Aggregation function applied to the column',
										type: 'string',
									},
									conditionalStyling: {
										description: 'Legacy per-column conditional styling rules',
										type: 'array',
										items: {
											required: ['operand', 'value'],
											type: 'object',
											properties: {
												background: {
													description: 'Background color (hex string)',
													type: 'string',
												},
												cell: { description: 'Target cell', type: 'string' },
												color: {
													description: 'Icon color (hex string)',
													type: 'string',
												},
												icon: { description: 'Icon name', type: 'string' },
												operand: { description: 'Comparator', type: 'string' },
												value: {
													description: 'Value compared against',
													type: 'string',
												},
											},
										},
									},
									field: {
										description:
											'Field name, or a script expression for a calculated column',
										type: 'string',
									},
									hidden: {
										description: 'Column retained but hidden from the grid',
										type: 'boolean',
									},
									id: {
										description:
											'Stable identity of a calculated column; send it back unchanged when updating the view',
										type: 'string',
									},
									labels: {
										description: 'Column labels (localized)',
										additionalProperties: { type: 'string' },
										type: 'object',
									},
									order: {
										description: 'Column display order',
										type: 'number',
									},
									pinned: {
										description:
											'Column stays on screen while the others scroll sideways; pinned columns come first in order',
										type: 'boolean',
									},
									role: {
										description:
											'Column role (e.g. title, date, image, location, color)',
										type: 'string',
									},
									width: { description: 'Column width', type: 'number' },
								},
							},
						},
						conditionalFormatting: {
							description: 'Conditional formatting rules',
							type: 'array',
							items: {
								required: ['comparator', 'fieldName', 'id', 'order', 'target'],
								type: 'object',
								properties: {
									backgroundColor: {
										description: 'Background color (hex string)',
										type: 'string',
									},
									bold: { description: 'Bold text', type: 'boolean' },
									comparator: {
										description: 'Comparator',
										enum: [
											'contains',
											'does_not_contain',
											'ends_with',
											'gt',
											'gte',
											'is',
											'is_empty',
											'is_not',
											'is_not_empty',
											'logic',
											'lt',
											'lte',
											'starts_with',
										],
										type: 'string',
									},
									expression: {
										description:
											"Script expression, used only when comparator is 'logic'",
										type: 'string',
									},
									fieldName: {
										description: 'Target field name',
										type: 'string',
									},
									highlightColor: {
										description: 'Highlight color (hex string)',
										type: 'string',
									},
									icon: {
										description: 'Icon',
										required: ['icon'],
										type: 'object',
										properties: {
											color: {
												description: 'Icon color (hex string)',
												type: 'string',
											},
											filling: {
												description: 'Icon filling',
												anyOf: [
													{ enum: [0], type: 'number' },
													{ enum: [1], type: 'number' },
												],
											},
											icon: { description: 'Icon name', type: 'string' },
										},
									},
									id: { description: 'Stable rule id', type: 'string' },
									italic: { description: 'Italic text', type: 'boolean' },
									order: {
										description: 'Rule evaluation order',
										type: 'number',
									},
									strikethrough: {
										description: 'Strikethrough text',
										type: 'boolean',
									},
									target: {
										description:
											'Whether the rule styles a single cell or the whole row',
										enum: ['cell', 'row'],
										type: 'string',
									},
									textColor: {
										description: 'Text color (hex string)',
										type: 'string',
									},
									value: { description: 'Value compared against' },
								},
							},
						},
						filter: {
							description: 'Stored filter conditions',
							type: 'array',
							items: {
								required: ['id'],
								type: 'object',
								properties: {
									field: { description: 'Field name', type: 'string' },
									id: { description: 'Stable condition id', type: 'string' },
									operator: { description: 'Filter operator', type: 'string' },
									value: {
										description: 'Value compared against',
										type: 'string',
									},
								},
							},
						},
						groupBy: {
							description: 'Grouping configuration',
							type: 'array',
							items: {
								required: ['fieldName'],
								type: 'object',
								properties: {
									direction: {
										description: 'Group order direction, defaults to ascending',
										enum: ['asc', 'desc'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
								},
							},
						},
						sort: {
							nullable: true,
							description: 'Sort configuration, null removes it',
							required: ['direction', 'fieldName'],
							type: 'object',
							properties: {
								direction: {
									description: 'Sort direction',
									enum: ['asc', 'desc'],
									type: 'string',
								},
								fieldName: { description: 'Field name', type: 'string' },
							},
						},
					},
				},
				visible: {
					anyOf: [
						{ type: 'boolean' },
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: {
									description:
										'Script expression. Writing one needs records:write as well as schema:write',
									type: 'string',
								},
							},
						},
					],
				},
				visibleRoles: {
					nullable: true,
					description:
						'Page: roles allowed to view this page, null removes the restriction',
					type: 'array',
					items: { type: 'string' },
				},
				widgetName: {
					description:
						'CustomWidget: folder name under the module widgets directory. A CustomWidget needs schema:write plus records:write',
					type: 'string',
				},
				widgetProps: {
					description:
						'CustomWidget: property values, a PATCH replaces the whole object. A $nx value needs schema:write plus records:write',
					additionalProperties: {
						anyOf: [
							{ type: 'boolean' },
							{ type: 'number' },
							{ type: 'string' },
							{
								required: ['$nx'],
								type: 'object',
								properties: {
									$nx: {
										description:
											'Script expression. Writing one needs records:write as well as schema:write',
										type: 'string',
									},
								},
							},
						],
					},
					type: 'object',
				},
				width: { type: 'array', items: { type: 'number' } },
			},
			required: ['componentId'],
		},
		output: { $ref: 'ComponentResponse' },
	}),
	'fields.createBatch': () => ({
		id: 'fields.createBatch',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/fields/batch',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fields', 'root', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fields: {
					minItems: 1,
					type: 'array',
					items: {
						required: ['labels', 'name', 'type'],
						additionalProperties: false,
						type: 'object',
						properties: {
							canRead: {
								description:
									"Script expression that must allow reading this field's value",
								minLength: 1,
								type: 'string',
							},
							canWrite: {
								description:
									"Script expression that must allow writing this field's value",
								minLength: 1,
								type: 'string',
							},
							expression: {
								description: 'Expression (for function type)',
								type: 'string',
							},
							labels: {
								description: 'Field labels (localized)',
								additionalProperties: {
									minLength: 1,
									maxLength: 100,
									type: 'string',
								},
								type: 'object',
							},
							name: {
								description: 'Field name',
								minLength: 1,
								maxLength: 100,
								pattern: '^[a-z0-9_]+$',
								type: 'string',
							},
							optionColor: {
								description: 'Color expression (for dchoice/dmulti types)',
								type: 'string',
							},
							optionIcon: {
								description: 'Icon expression (for dchoice/dmulti types)',
								type: 'string',
							},
							optionName: {
								description:
									'Display name expression (for dchoice/dmulti types)',
								type: 'string',
							},
							options: {
								description:
									'Options array (for choice/multi types) or selection expression (for dchoice/dmulti types)',
								anyOf: [
									{
										type: 'array',
										items: {
											required: ['label'],
											additionalProperties: false,
											type: 'object',
											properties: {
												color: {
													description: 'Option color (hex string)',
													type: 'string',
												},
												icon: {
													description: 'Option icon name',
													type: 'string',
												},
												id: {
													description:
														'Option id (omit for new options; system assigns id)',
													type: 'string',
												},
												label: {
													description: 'Option text in the default language',
													minLength: 1,
													type: 'string',
												},
												labels: {
													description: 'Option text per language',
													additionalProperties: { type: 'string' },
													type: 'object',
												},
												order: {
													description: 'Option display order',
													minimum: 0,
													maximum: 9007199254740991,
													type: 'integer',
												},
												previousId: {
													description:
														'Current id of an existing option to give the new id in `id`. Records holding the old id follow.',
													type: 'string',
												},
												textColor: {
													description: 'Option text color (hex string)',
													type: 'string',
												},
											},
										},
									},
									{ type: 'string' },
								],
							},
							refTableName: {
								nullable: true,
								description:
									'Reference table name (for reference/reverse types)',
								minLength: 1,
								maxLength: 100,
								pattern: '^[a-z0-9_]+$',
								type: 'string',
							},
							showInTable: {
								description:
									"Show this field as a column in the table's default view (default: true)",
								type: 'boolean',
							},
							type: {
								description: 'Field type',
								enum: [
									'string',
									'html',
									'number',
									'boolean',
									'choice',
									'dchoice',
									'multi',
									'dmulti',
									'file',
									'date',
									'timestamp',
									'time',
									'timeinterval',
									'appointment',
									'icon',
									'color',
									'user',
									'reference',
									'reverse',
									'function',
								],
								type: 'string',
							},
							variant: {
								description: 'Field variant (for string type)',
								enum: [
									'multiline-text',
									'text',
									'phone',
									'email',
									'url',
									'location',
									'signature',
								],
								type: 'string',
							},
							defaultValue: {
								nullable: true,
								description:
									'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
								anyOf: [
									{
										required: ['$nx'],
										type: 'object',
										properties: {
											$nx: { description: 'Script expression', type: 'string' },
										},
									},
									{ type: 'array', items: { type: 'string' } },
									{ type: 'boolean' },
									{ type: 'number' },
									{ type: 'string' },
								],
							},
							index: { description: 'Field is indexed', type: 'boolean' },
							isAnniversary: {
								description:
									'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
								type: 'boolean',
							},
							onUpdate: {
								description:
									'Script expression run as a row trigger when the field value changes',
								type: 'string',
							},
							readRoles: {
								description:
									'Roles allowed to read the field ("user" is a deprecated alias for "editor")',
								minItems: 1,
								maxItems: 3,
								type: 'array',
								items: { enum: ['admin', 'editor', 'user'], type: 'string' },
							},
							required: { description: 'Field is required', type: 'boolean' },
							search: { description: 'Field is searchable', type: 'boolean' },
							unique: { description: 'Field is unique', type: 'boolean' },
							writeRoles: {
								description:
									'Roles allowed to write to the field ("user" is a deprecated alias for "editor")',
								minItems: 1,
								maxItems: 3,
								type: 'array',
								items: { enum: ['admin', 'editor', 'user'], type: 'string' },
							},
						},
					},
				},
			},
			required: ['fields', 'moduleName', 'tableName'],
		},
		output: { $ref: 'FieldsResponse' },
	}),
	'fields.deleteBatch': () => ({
		id: 'fields.deleteBatch',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/fields/batch',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fieldNames', 'body', 'fieldNames'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fieldNames: {
					minItems: 1,
					type: 'array',
					items: {
						description: 'Field name',
						minLength: 1,
						maxLength: 100,
						pattern: '^[a-z0-9_]+$',
						type: 'string',
					},
				},
			},
			required: ['fieldNames', 'moduleName', 'tableName'],
		},
		output: { $ref: 'FieldsResponse' },
	}),
	'fields.get': () => ({
		id: 'fields.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/fields/{fieldName}',
		request: 'none',
		response: 'json',
		fields: [
			['fieldName', 'path', 'fieldName'],
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				fieldName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Field name',
				},
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['fieldName', 'moduleName', 'tableName'],
		},
		output: { $ref: 'FieldResponse' },
	}),
	'fields.update': () => ({
		id: 'fields.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/fields/{fieldName}',
		request: 'json',
		response: 'json',
		fields: [
			['fieldName', 'path', 'fieldName'],
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['canRead', 'body', 'canRead'],
			['canWrite', 'body', 'canWrite'],
			['expression', 'body', 'expression'],
			['labels', 'body', 'labels'],
			['name', 'body', 'name'],
			['optionColor', 'body', 'optionColor'],
			['optionIcon', 'body', 'optionIcon'],
			['optionName', 'body', 'optionName'],
			['options', 'body', 'options'],
			['defaultValue', 'body', 'defaultValue'],
			['index', 'body', 'index'],
			['isAnniversary', 'body', 'isAnniversary'],
			['onUpdate', 'body', 'onUpdate'],
			['readRoles', 'body', 'readRoles'],
			['required', 'body', 'required'],
			['search', 'body', 'search'],
			['unique', 'body', 'unique'],
			['writeRoles', 'body', 'writeRoles'],
		],
		input: {
			type: 'object',
			properties: {
				fieldName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Field name',
				},
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				canRead: {
					nullable: true,
					description:
						"Script expression that must allow reading this field's value; null removes the guard",
					minLength: 1,
					type: 'string',
				},
				canWrite: {
					nullable: true,
					description:
						"Script expression that must allow writing this field's value; null removes the guard",
					minLength: 1,
					type: 'string',
				},
				expression: {
					description: 'Expression (for function type)',
					type: 'string',
				},
				labels: {
					description: 'Field labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				name: {
					description: 'Field name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				optionColor: {
					description: 'Color expression (for dchoice/dmulti types)',
					type: 'string',
				},
				optionIcon: {
					description: 'Icon expression (for dchoice/dmulti types)',
					type: 'string',
				},
				optionName: {
					description: 'Display name expression (for dchoice/dmulti types)',
					type: 'string',
				},
				options: {
					description:
						'Options array (for choice/multi types) or selection expression (for dchoice/dmulti types)',
					anyOf: [
						{
							type: 'array',
							items: {
								required: ['label'],
								additionalProperties: false,
								type: 'object',
								properties: {
									color: {
										description: 'Option color (hex string)',
										type: 'string',
									},
									icon: { description: 'Option icon name', type: 'string' },
									id: {
										description:
											'Option id (omit for new options; system assigns id)',
										type: 'string',
									},
									label: {
										description: 'Option text in the default language',
										minLength: 1,
										type: 'string',
									},
									labels: {
										description: 'Option text per language',
										additionalProperties: { type: 'string' },
										type: 'object',
									},
									order: {
										description: 'Option display order',
										minimum: 0,
										maximum: 9007199254740991,
										type: 'integer',
									},
									previousId: {
										description:
											'Current id of an existing option to give the new id in `id`. Records holding the old id follow.',
										type: 'string',
									},
									textColor: {
										description: 'Option text color (hex string)',
										type: 'string',
									},
								},
							},
						},
						{ type: 'string' },
					],
				},
				defaultValue: {
					nullable: true,
					description:
						'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
					anyOf: [
						{
							required: ['$nx'],
							type: 'object',
							properties: {
								$nx: { description: 'Script expression', type: 'string' },
							},
						},
						{ type: 'array', items: { type: 'string' } },
						{ type: 'boolean' },
						{ type: 'number' },
						{ type: 'string' },
					],
				},
				index: { description: 'Field is indexed', type: 'boolean' },
				isAnniversary: {
					description:
						'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
					type: 'boolean',
				},
				onUpdate: {
					description:
						'Script expression run as a row trigger when the field value changes',
					type: 'string',
				},
				readRoles: {
					description:
						'Roles allowed to read the field ("user" is a deprecated alias for "editor")',
					minItems: 1,
					maxItems: 3,
					type: 'array',
					items: { enum: ['admin', 'editor', 'user'], type: 'string' },
				},
				required: { description: 'Field is required', type: 'boolean' },
				search: { description: 'Field is searchable', type: 'boolean' },
				unique: { description: 'Field is unique', type: 'boolean' },
				writeRoles: {
					description:
						'Roles allowed to write to the field ("user" is a deprecated alias for "editor")',
					minItems: 1,
					maxItems: 3,
					type: 'array',
					items: { enum: ['admin', 'editor', 'user'], type: 'string' },
				},
			},
			required: ['fieldName', 'moduleName', 'tableName'],
		},
		output: { $ref: 'FieldResponse' },
	}),
	'fields.updateBatch': () => ({
		id: 'fields.updateBatch',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/fields/batch',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fields', 'root', 'fields'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fields: {
					minItems: 1,
					type: 'array',
					items: {
						required: ['fieldName'],
						additionalProperties: false,
						type: 'object',
						properties: {
							canRead: {
								nullable: true,
								description:
									"Script expression that must allow reading this field's value; null removes the guard",
								minLength: 1,
								type: 'string',
							},
							canWrite: {
								nullable: true,
								description:
									"Script expression that must allow writing this field's value; null removes the guard",
								minLength: 1,
								type: 'string',
							},
							expression: {
								description: 'Expression (for function type)',
								type: 'string',
							},
							labels: {
								description: 'Field labels (localized)',
								additionalProperties: {
									minLength: 1,
									maxLength: 100,
									type: 'string',
								},
								type: 'object',
							},
							name: {
								description: 'Field name',
								minLength: 1,
								maxLength: 100,
								pattern: '^[a-z0-9_]+$',
								type: 'string',
							},
							optionColor: {
								description: 'Color expression (for dchoice/dmulti types)',
								type: 'string',
							},
							optionIcon: {
								description: 'Icon expression (for dchoice/dmulti types)',
								type: 'string',
							},
							optionName: {
								description:
									'Display name expression (for dchoice/dmulti types)',
								type: 'string',
							},
							options: {
								description:
									'Options array (for choice/multi types) or selection expression (for dchoice/dmulti types)',
								anyOf: [
									{
										type: 'array',
										items: {
											required: ['label'],
											additionalProperties: false,
											type: 'object',
											properties: {
												color: {
													description: 'Option color (hex string)',
													type: 'string',
												},
												icon: {
													description: 'Option icon name',
													type: 'string',
												},
												id: {
													description:
														'Option id (omit for new options; system assigns id)',
													type: 'string',
												},
												label: {
													description: 'Option text in the default language',
													minLength: 1,
													type: 'string',
												},
												labels: {
													description: 'Option text per language',
													additionalProperties: { type: 'string' },
													type: 'object',
												},
												order: {
													description: 'Option display order',
													minimum: 0,
													maximum: 9007199254740991,
													type: 'integer',
												},
												previousId: {
													description:
														'Current id of an existing option to give the new id in `id`. Records holding the old id follow.',
													type: 'string',
												},
												textColor: {
													description: 'Option text color (hex string)',
													type: 'string',
												},
											},
										},
									},
									{ type: 'string' },
								],
							},
							defaultValue: {
								nullable: true,
								description:
									'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
								anyOf: [
									{
										required: ['$nx'],
										type: 'object',
										properties: {
											$nx: { description: 'Script expression', type: 'string' },
										},
									},
									{ type: 'array', items: { type: 'string' } },
									{ type: 'boolean' },
									{ type: 'number' },
									{ type: 'string' },
								],
							},
							index: { description: 'Field is indexed', type: 'boolean' },
							isAnniversary: {
								description:
									'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
								type: 'boolean',
							},
							onUpdate: {
								description:
									'Script expression run as a row trigger when the field value changes',
								type: 'string',
							},
							readRoles: {
								description:
									'Roles allowed to read the field ("user" is a deprecated alias for "editor")',
								minItems: 1,
								maxItems: 3,
								type: 'array',
								items: { enum: ['admin', 'editor', 'user'], type: 'string' },
							},
							required: { description: 'Field is required', type: 'boolean' },
							search: { description: 'Field is searchable', type: 'boolean' },
							unique: { description: 'Field is unique', type: 'boolean' },
							writeRoles: {
								description:
									'Roles allowed to write to the field ("user" is a deprecated alias for "editor")',
								minItems: 1,
								maxItems: 3,
								type: 'array',
								items: { enum: ['admin', 'editor', 'user'], type: 'string' },
							},
							fieldName: {
								description: 'Name of the field to update',
								minLength: 1,
								maxLength: 100,
								pattern: '^[a-z0-9_]+$',
								type: 'string',
							},
						},
					},
				},
			},
			required: ['fields', 'moduleName', 'tableName'],
		},
		output: { $ref: 'FieldsResponse' },
	}),
	'files.completeUpload': () => ({
		id: 'files.completeUpload',
		method: 'POST',
		path: '/workspace/{workspaceId}/files/complete',
		request: 'json',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['contentType', 'body', 'contentType'],
			['documentId', 'body', 'documentId'],
			['documentVersionId', 'body', 'documentVersionId'],
			['etags', 'body', 'etags'],
			['fileName', 'body', 'fileName'],
			['fileSize', 'body', 'fileSize'],
			['uploadId', 'body', 'uploadId'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				contentType: {
					description: 'MIME type of the uploaded file',
					minLength: 1,
					type: 'string',
				},
				documentId: {
					description: '`documentId` returned by the generate-upload-url step',
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
				},
				documentVersionId: {
					description:
						'`documentVersionId` returned by the generate-upload-url step',
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
				},
				etags: {
					description: 'ETag returned by S3 for each uploaded part, in order',
					minItems: 1,
					type: 'array',
					items: { minLength: 1, type: 'string' },
				},
				fileName: {
					description: 'Original file name',
					minLength: 1,
					type: 'string',
				},
				fileSize: {
					description: 'File size in bytes',
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
				},
				uploadId: {
					description: '`uploadId` returned by the generate-upload-url step',
					minLength: 1,
					type: 'string',
				},
			},
			required: [
				'contentType',
				'documentId',
				'documentVersionId',
				'etags',
				'fileName',
				'fileSize',
				'uploadId',
			],
		},
		output: { $ref: 'CompleteFileUploadResponse' },
	}),
	'files.createUploadUrl': () => ({
		id: 'files.createUploadUrl',
		method: 'POST',
		path: '/workspace/{workspaceId}/files/upload-url',
		request: 'json',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['contentType', 'body', 'contentType'],
			['parts', 'body', 'parts'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				contentType: {
					description: 'MIME type of the file being uploaded',
					minLength: 1,
					type: 'string',
				},
				parts: {
					description:
						'Number of multipart upload parts (1 for a single-part upload, max 10,000 per S3 limits)',
					minimum: 1,
					maximum: 10000,
					type: 'integer',
				},
			},
			required: ['contentType', 'parts'],
		},
		output: { $ref: 'GenerateFileUploadUrlResponse' },
	}),
	'files.uploadToRecord': () => ({
		id: 'files.uploadToRecord',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/records/{recordId}/files',
		request: 'multipart',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['recordId', 'path', 'recordId'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['file', 'form', 'file'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					type: 'string',
					description: 'Module name',
				},
				recordId: {
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
					description: 'Record ID',
				},
				tableName: { minLength: 1, type: 'string', description: 'Table name' },
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				file: {
					format: 'binary',
					description:
						'The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
			},
			required: ['file', 'moduleName', 'recordId', 'tableName'],
		},
		output: { $ref: 'UploadRecordFileResponse' },
	}),
	'functions.create': () => ({
		id: 'functions.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/functions',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['code', 'body', 'code'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				code: {
					description:
						'Function definitions only, callable from every script of the module. Needs schema:write plus records:write',
					type: 'string',
				},
				name: {
					description: 'Script name, scripts compile in name order',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
			},
			required: ['code', 'moduleName', 'name'],
		},
		output: { $ref: 'ModuleScriptResponse' },
	}),
	'functions.delete': () => ({
		id: 'functions.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/modules/{moduleName}/functions/{scriptName}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['scriptName', 'path', 'scriptName'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				scriptName: {
					minLength: 1,
					maxLength: 100,
					type: 'string',
					description: 'Global function script name',
				},
			},
			required: ['moduleName', 'scriptName'],
		},
		output: { $ref: 'DeleteModuleScriptResponse' },
	}),
	'functions.get': () => ({
		id: 'functions.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/functions/{scriptName}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['scriptName', 'path', 'scriptName'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				scriptName: {
					minLength: 1,
					maxLength: 100,
					type: 'string',
					description: 'Global function script name',
				},
			},
			required: ['moduleName', 'scriptName'],
		},
		output: { $ref: 'ModuleScriptResponse' },
	}),
	'functions.list': () => ({
		id: 'functions.list',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/functions',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['moduleName'],
		},
		output: { $ref: 'ModuleScriptsResponse' },
	}),
	'functions.update': () => ({
		id: 'functions.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}/functions/{scriptName}',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['scriptName', 'path', 'scriptName'],
			['code', 'body', 'code'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				scriptName: {
					minLength: 1,
					maxLength: 100,
					type: 'string',
					description: 'Global function script name',
				},
				code: {
					description:
						'Function definitions only, callable from every script of the module. Needs schema:write plus records:write',
					type: 'string',
				},
				name: {
					description: 'Script name, scripts compile in name order',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
			},
			required: ['moduleName', 'scriptName'],
		},
		output: { $ref: 'ModuleScriptResponse' },
	}),
	'functions.validate': () => ({
		id: 'functions.validate',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/functions/validate',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['code', 'body', 'code'],
			['mode', 'body', 'mode'],
			['name', 'body', 'name'],
			['tableId', 'body', 'tableId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				code: { minLength: 1, maxLength: 16384, type: 'string' },
				mode: {
					enum: ['standard', 'dynamic-html', 'module-script'],
					type: 'string',
				},
				name: {
					description: 'Module script name, for mode module-script',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
				tableId: { minLength: 1, maxLength: 64, type: 'string' },
			},
			required: ['code', 'moduleId'],
		},
		output: { $ref: 'SetupReadResponse' },
	}),
	'history.feed': () => ({
		id: 'history.feed',
		method: 'GET',
		path: '/workspace/{workspaceId}/history/feed',
		request: 'none',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				cursor: {
					minLength: 1,
					maxLength: 200,
					type: 'string',
					description: 'The `page_info.next_cursor` of the previous page',
				},
				limit: {
					minimum: 1,
					maximum: 1000,
					type: 'number',
					description:
						'Maximum number of records to return (1-1000, default 100)',
				},
			},
			required: [],
		},
		output: { $ref: 'HistoryFeedResponse' },
	}),
	'layout.applyBatch': () => ({
		id: 'layout.applyBatch',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/layout/batch',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['create', 'body', 'create'],
			['remove', 'body', 'remove'],
			['update', 'body', 'update'],
			['expectedRevision', 'body', 'expectedRevision'],
			['operations', 'body', 'operations'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				create: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				remove: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				update: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				expectedRevision: {
					description:
						'The schema revision the request was planned on. A different current revision answers 409. Omitted: the current one',
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
				},
				operations: {
					description: 'The create, update and remove lists, as one object',
					type: 'object',
					properties: {
						create: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
						remove: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
						update: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
					},
				},
				reason: { minLength: 1, maxLength: 500, type: 'string' },
			},
			required: ['moduleId'],
		},
		output: { $ref: 'SetupBatchResponse' },
	}),
	'layout.getPage': () => ({
		id: 'layout.getPage',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleId}/layout/pages/{componentId}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['componentId', 'path', 'componentId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				componentId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description:
						'Id of the Page component, or a root: page:<page slug> or table:<table slug>',
				},
			},
			required: ['componentId', 'moduleId'],
		},
		output: { $ref: 'SetupReadResponse' },
	}),
	'layout.validatePage': () => ({
		id: 'layout.validatePage',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/layout/validate',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['componentId', 'body', 'componentId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				componentId: {
					description: 'Id of the Page component, or its root page:<page slug>',
					minLength: 1,
					maxLength: 64,
					type: 'string',
				},
			},
			required: ['componentId', 'moduleId'],
		},
		output: { $ref: 'SetupReadResponse' },
	}),
	'modules.addSampleData': () => ({
		id: 'modules.addSampleData',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/sample-data',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['tables', 'body', 'tables'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				tables: {
					description:
						'Rows by table name, at most 25 rows each. A row id names the row, a reference field holds that id',
					additionalProperties: {
						maxItems: 25,
						type: 'array',
						items: { additionalProperties: {}, type: 'object' },
					},
					type: 'object',
				},
			},
			required: ['moduleId', 'tables'],
		},
		output: { $ref: 'SampleDataResponse' },
	}),
	'modules.applyDefinition': () => ({
		id: 'modules.applyDefinition',
		method: 'PUT',
		path: '/workspace/{workspaceId}/modules/{moduleName}/definition',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['capabilities', 'body', 'capabilities'],
			['checksum', 'body', 'checksum'],
			['documentation', 'body', 'documentation'],
			['formatVersion', 'body', 'formatVersion'],
			['gettingStartedComponentId', 'body', 'gettingStartedComponentId'],
			['objects', 'body', 'objects'],
			['requiredConnections', 'body', 'requiredConnections'],
			['roles', 'body', 'roles'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				capabilities: {
					maxItems: 20,
					type: 'array',
					items: { type: 'string' },
				},
				checksum: { type: 'string' },
				documentation: {
					additionalProperties: { type: 'string' },
					type: 'object',
				},
				formatVersion: { enum: [1], type: 'number' },
				gettingStartedComponentId: { type: 'string' },
				objects: {
					minItems: 1,
					maxItems: 5000,
					type: 'array',
					items: {
						required: ['id', 'kind'],
						additionalProperties: {},
						type: 'object',
						properties: {
							id: { minLength: 1, maxLength: 100, type: 'string' },
							kind: { minLength: 1, maxLength: 50, type: 'string' },
						},
					},
				},
				requiredConnections: {
					maxItems: 100,
					type: 'array',
					items: { type: 'string' },
				},
				roles: {
					maxItems: 200,
					type: 'array',
					items: {
						required: ['alias', 'name'],
						additionalProperties: {},
						type: 'object',
						properties: {
							alias: { minLength: 1, maxLength: 100, type: 'string' },
							name: { minLength: 1, maxLength: 100, type: 'string' },
						},
					},
				},
			},
			required: ['formatVersion', 'moduleName', 'objects'],
		},
		output: { $ref: 'ApplyModuleDefinitionResponse' },
	}),
	'modules.create': () => ({
		id: 'modules.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules',
		request: 'json',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['afterOpen', 'body', 'afterOpen'],
			['name', 'body', 'name'],
			['hideNavigation', 'body', 'hideNavigation'],
			['icon', 'body', 'icon'],
			['isHidden', 'body', 'isHidden'],
			['labels', 'body', 'labels'],
			['openRoles', 'body', 'openRoles'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				afterOpen: {
					description:
						'Script expression run in the browser each time the app is opened. Needs schema:write plus records:write',
					type: 'string',
				},
				name: {
					description: 'Module name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				hideNavigation: {
					description: 'Hide module from navigation',
					type: 'boolean',
				},
				icon: {
					description: 'Module icon',
					type: 'object',
					properties: {
						color: { type: 'string' },
						filling: {
							anyOf: [
								{ enum: [0], type: 'number' },
								{ enum: [1], type: 'number' },
							],
						},
						icon: { minLength: 1, type: 'string' },
					},
				},
				isHidden: { description: 'Hide module', type: 'boolean' },
				labels: {
					description: 'Module labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				openRoles: {
					description: 'Module open roles',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: { enum: ['admin', 'editor'], type: 'string' },
				},
			},
			required: ['name'],
		},
		output: { $ref: 'ModuleResponse' },
	}),
	'modules.delete': () => ({
		id: 'modules.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/modules/{moduleName}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['moduleName'],
		},
		output: { $ref: 'DeleteModuleResponse' },
	}),
	'modules.draftDefinition': () => ({
		id: 'modules.draftDefinition',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/definition/draft',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['create', 'body', 'create'],
			['remove', 'body', 'remove'],
			['update', 'body', 'update'],
			['operations', 'body', 'operations'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				create: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				remove: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				update: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				operations: {
					description: 'The create, update and remove lists, as one object',
					type: 'object',
					properties: {
						create: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
						remove: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
						update: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
					},
				},
			},
			required: ['moduleName'],
		},
		output: { $ref: 'ModuleDefinitionResponse' },
	}),
	'modules.getDefinition': () => ({
		id: 'modules.getDefinition',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/definition',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['moduleName'],
		},
		output: { $ref: 'ModuleDefinitionResponse' },
	}),
	'modules.update': () => ({
		id: 'modules.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['afterOpen', 'body', 'afterOpen'],
			['name', 'body', 'name'],
			['hideNavigation', 'body', 'hideNavigation'],
			['icon', 'body', 'icon'],
			['isHidden', 'body', 'isHidden'],
			['labels', 'body', 'labels'],
			['openRoles', 'body', 'openRoles'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				afterOpen: {
					description:
						'Script expression run in the browser each time the app is opened. Needs schema:write plus records:write; null removes the script and is accepted',
					type: 'array',
					nullable: true,
					items: { type: 'string' },
				},
				name: {
					description: 'Module name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				hideNavigation: {
					description: 'Hide module from navigation',
					type: 'boolean',
				},
				icon: {
					description: 'Module icon',
					type: 'object',
					properties: {
						color: { type: 'string' },
						filling: {
							anyOf: [
								{ enum: [0], type: 'number' },
								{ enum: [1], type: 'number' },
							],
						},
						icon: { minLength: 1, type: 'string' },
					},
				},
				isHidden: { description: 'Hide module', type: 'boolean' },
				labels: {
					description: 'Module labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				openRoles: {
					nullable: true,
					description:
						'Module open roles; an empty list or null opens the module to every role',
					maxItems: 2,
					type: 'array',
					items: { enum: ['admin', 'editor'], type: 'string' },
				},
			},
			required: ['moduleName'],
		},
		output: { $ref: 'ModuleResponse' },
	}),
	'modules.updateLabels': () => ({
		id: 'modules.updateLabels',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}/labels',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['labels', 'body', 'labels'],
			['tables', 'body', 'tables'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				labels: {
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				tables: {
					additionalProperties: {
						additionalProperties: false,
						type: 'object',
						properties: {
							fields: {
								additionalProperties: {
									additionalProperties: false,
									type: 'object',
									properties: {
										labels: {
											additionalProperties: {
												minLength: 1,
												maxLength: 100,
												type: 'string',
											},
											type: 'object',
										},
										options: {
											description:
												'Choice/multi option labels — every id must already exist on the field',
											type: 'array',
											items: {
												required: ['id', 'labels'],
												additionalProperties: false,
												type: 'object',
												properties: {
													id: {
														description:
															'Existing option id — must already exist on the field',
														minLength: 1,
														type: 'string',
													},
													labels: {
														additionalProperties: {
															minLength: 1,
															maxLength: 100,
															type: 'string',
														},
														type: 'object',
													},
												},
											},
										},
									},
								},
								type: 'object',
							},
							labels: {
								additionalProperties: {
									minLength: 1,
									maxLength: 100,
									type: 'string',
								},
								type: 'object',
							},
						},
					},
					type: 'object',
				},
			},
			required: ['moduleName'],
		},
		output: { $ref: 'ModuleLabelsResponse' },
	}),
	'objects.browse': () => ({
		id: 'objects.browse',
		method: 'GET',
		path: '/workspace/{workspaceId}/objects',
		request: 'none',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['kind', 'query', 'kind'],
			['limit', 'query', 'limit'],
			['moduleId', 'query', 'moduleId'],
			['nameContains', 'query', 'nameContains'],
			['offset', 'query', 'offset'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				kind: {
					enum: [
						'Page',
						'Component',
						'DataClass',
						'DataModelView',
						'Edge',
						'Field',
						'Flow',
						'FlowVersion',
						'Module',
						'ModuleScript',
						'Report',
						'Step',
						'Table',
						'View',
						'Workspace',
					],
					type: 'string',
					description:
						'Restrict to one object kind; Page matches dashboard page components',
				},
				limit: {
					minimum: 0,
					maximum: 100,
					type: 'integer',
					description: 'Summaries to return, at most 100',
				},
				moduleId: {
					minLength: 1,
					type: 'string',
					description: 'Restrict to one app, from get_schema',
				},
				nameContains: {
					minLength: 1,
					maxLength: 200,
					type: 'string',
					description: 'Case-insensitive name substring',
				},
				offset: {
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
					description: 'Items to skip; pass a previous nextOffset',
				},
			},
			required: [],
		},
		output: { $ref: 'SetupReadResponse' },
	}),
	'objects.get': () => ({
		id: 'objects.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleId}/objects/{kind}/{objectId}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['kind', 'path', 'kind'],
			['objectId', 'path', 'objectId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				kind: {
					minLength: 1,
					maxLength: 40,
					type: 'string',
					description:
						'Object kind, for example Table, Field, View or Page, or any to read by id alone',
				},
				objectId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Object id',
				},
			},
			required: ['kind', 'moduleId', 'objectId'],
		},
		output: { $ref: 'SetupReadResponse' },
	}),
	'records.importCsv': () => ({
		id: 'records.importCsv',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/records/import/csv',
		request: 'multipart',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['file', 'form', 'file'],
			['hasHeader', 'form', 'hasHeader'],
			['delimiter', 'form', 'delimiter'],
			['quoteChar', 'form', 'quoteChar'],
			['encoding', 'form', 'encoding'],
			['importMode', 'form', 'importMode'],
			['numberFormat', 'form', 'numberFormat'],
			['batchSize', 'form', 'batchSize'],
			['mappings', 'form', 'mappings'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					type: 'string',
					description: 'Module name',
				},
				tableName: { minLength: 1, type: 'string', description: 'Table name' },
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				file: {
					format: 'binary',
					description:
						'CSV file to import (max 50 MB) The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
				hasHeader: {
					description: 'Whether the CSV file has a header row',
					type: 'boolean',
				},
				delimiter: {
					description:
						'CSV delimiter character (auto-detected if not specified)',
					type: 'string',
				},
				quoteChar: { description: 'CSV quote character', type: 'string' },
				encoding: {
					description: 'CSV file encoding',
					enum: [
						'utf8',
						'ascii',
						'latin1',
						'iso-latin1',
						'utf16',
						'windows-cp1252',
					],
					type: 'string',
				},
				importMode: {
					description:
						'Import mode: append (insert all), update (update existing only), upsert (insert or update)',
					enum: ['append', 'update', 'upsert'],
					type: 'string',
				},
				numberFormat: {
					description: 'Number format for parsing numeric values',
					enum: ['us', 'european'],
					type: 'string',
				},
				batchSize: {
					description: 'Number of records to process per batch',
					minimum: 10,
					maximum: 200,
					type: 'integer',
				},
				mappings: {
					description:
						'JSON array of field mappings: [{"csvColumnName": "Name", "fieldName": "name", "updatePolicy": "key"}]',
					type: 'string',
				},
			},
			required: ['file', 'moduleName', 'tableName'],
		},
		output: { $ref: 'ImportCSVResponse' },
	}),
	'reports.create': () => ({
		id: 'reports.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/reports',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fontFamily', 'body', 'fontFamily'],
			['fontSize', 'body', 'fontSize'],
			['footHeight', 'body', 'footHeight'],
			['headHeight', 'body', 'headHeight'],
			['inlineStyle', 'body', 'inlineStyle'],
			['labels', 'body', 'labels'],
			['marginB', 'body', 'marginB'],
			['marginL', 'body', 'marginL'],
			['marginR', 'body', 'marginR'],
			['marginT', 'body', 'marginT'],
			['name', 'body', 'name'],
			['objects', 'body', 'objects'],
			['paperHeight', 'body', 'paperHeight'],
			['paperWidth', 'body', 'paperWidth'],
			['printAttachments', 'body', 'printAttachments'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fontFamily: { description: 'Default font family', type: 'string' },
				fontSize: { description: 'Default font size', type: 'number' },
				footHeight: { description: 'Footer height', type: 'number' },
				headHeight: { description: 'Header height', type: 'number' },
				inlineStyle: {
					description: 'Inline CSS applied to the report',
					type: 'string',
				},
				labels: {
					description: 'Report labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				marginB: { description: 'Bottom page margin', type: 'number' },
				marginL: { description: 'Left page margin', type: 'number' },
				marginR: { description: 'Right page margin', type: 'number' },
				marginT: { description: 'Top page margin', type: 'number' },
				name: {
					description: 'Report name',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
				objects: {
					description:
						'Report layout objects. Omit to auto-generate a layout from the table’s current fields.',
					type: 'array',
					items: {
						required: ['base', 'h', 'position', 'w', 'x', 'y'],
						type: 'object',
						properties: {
							backgroundColor: {
								description: 'Background color (hex string)',
								type: 'string',
							},
							base: {
								description: 'Report object kind',
								enum: ['html', 'image', 'imagefield', 'rev', 'text'],
								type: 'string',
							},
							borderColor: {
								description: 'Border color (hex string)',
								type: 'string',
							},
							borderRadius: { description: 'Border radius', type: 'number' },
							borderStyle: { description: 'Border style', type: 'string' },
							borderWidth: { description: 'Border width', type: 'number' },
							expression: {
								description:
									'Reverse field name this object displays, for rev objects',
								type: 'string',
							},
							fid: {
								description: 'Field name, for imagefield objects',
								type: 'string',
							},
							file: {
								description: 'File id, for image objects',
								type: 'string',
							},
							fn: {
								description:
									'Bound expression producing HTML, for html objects',
								type: 'string',
							},
							fontFamily: { description: 'Font family', type: 'string' },
							fontSize: { description: 'Font size', type: 'number' },
							fontStyle: {
								description: 'Font style',
								enum: ['italic'],
								type: 'string',
							},
							fontWeight: {
								description: 'Font weight',
								enum: ['bold'],
								type: 'string',
							},
							h: { description: 'Height', type: 'number' },
							id: {
								description:
									'Stable identity of the object; send it back unchanged when updating the report',
								type: 'string',
							},
							isAutoHeight: {
								description: 'Auto-size height to content, for html objects',
								type: 'boolean',
							},
							lineHeight: {
								description: 'Line height, for text objects',
								type: 'number',
							},
							paddingB: {
								description: 'Bottom padding, for html/rev/text objects',
								type: 'number',
							},
							paddingL: {
								description: 'Left padding, for html/rev/text objects',
								type: 'number',
							},
							paddingR: {
								description: 'Right padding, for html/rev/text objects',
								type: 'number',
							},
							paddingT: {
								description: 'Top padding, for html/rev/text objects',
								type: 'number',
							},
							position: {
								description: 'Report section this object belongs to',
								enum: ['foot', 'head', 'page'],
								type: 'string',
							},
							showFoot: {
								description: 'Show table footer, for rev objects',
								type: 'boolean',
							},
							showHead: {
								description: 'Show table header, for rev objects',
								type: 'boolean',
							},
							tableBorderStyle: {
								description: 'Table border style, for rev objects',
								anyOf: [
									{ enum: [0], type: 'number' },
									{ enum: [1], type: 'number' },
									{ enum: [2], type: 'number' },
									{ enum: [3], type: 'number' },
									{ enum: [4], type: 'number' },
									{ enum: [5], type: 'number' },
									{ enum: [6], type: 'number' },
								],
							},
							text: {
								description: 'Literal text, for text objects',
								type: 'string',
							},
							textAlign: {
								description: 'Text alignment',
								enum: ['center', 'left', 'right'],
								type: 'string',
							},
							textColor: {
								description: 'Text color (hex string)',
								type: 'string',
							},
							textDecoration: {
								description: 'Text decoration',
								enum: ['underline'],
								type: 'string',
							},
							verticalAlign: {
								description: 'Vertical alignment, for html/text objects',
								type: 'string',
							},
							viewConfig: {
								description:
									'Columns/filter/sort for the underlying table, for rev objects',
								required: ['columns', 'viewType'],
								type: 'object',
								properties: {
									columns: {
										description: 'Sub-table columns',
										type: 'array',
										items: {
											required: ['field', 'order'],
											type: 'object',
											properties: {
												agg: {
													description:
														'Aggregation function applied to the column',
													type: 'string',
												},
												conditionalStyling: {
													description:
														'Legacy per-column conditional styling rules',
													type: 'array',
													items: {
														required: ['operand', 'value'],
														type: 'object',
														properties: {
															background: {
																description: 'Background color (hex string)',
																type: 'string',
															},
															cell: {
																description: 'Target cell',
																type: 'string',
															},
															color: {
																description: 'Icon color (hex string)',
																type: 'string',
															},
															icon: {
																description: 'Icon name',
																type: 'string',
															},
															operand: {
																description: 'Comparator',
																type: 'string',
															},
															value: {
																description: 'Value compared against',
																type: 'string',
															},
														},
													},
												},
												field: {
													description:
														'Field name, or a script expression for a calculated column',
													type: 'string',
												},
												hidden: {
													description:
														'Column retained but hidden from the grid',
													type: 'boolean',
												},
												id: {
													description:
														'Stable identity of a calculated column; send it back unchanged when updating the view',
													type: 'string',
												},
												labels: {
													description: 'Column labels (localized)',
													additionalProperties: { type: 'string' },
													type: 'object',
												},
												order: {
													description: 'Column display order',
													type: 'number',
												},
												pinned: {
													description:
														'Column stays on screen while the others scroll sideways; pinned columns come first in order',
													type: 'boolean',
												},
												role: {
													description:
														'Column role (e.g. title, date, image, location, color)',
													type: 'string',
												},
												width: { description: 'Column width', type: 'number' },
											},
										},
									},
									conditionalFormatting: {
										description: 'Conditional formatting rules',
										type: 'array',
										items: {
											required: [
												'comparator',
												'fieldName',
												'id',
												'order',
												'target',
											],
											type: 'object',
											properties: {
												backgroundColor: {
													description: 'Background color (hex string)',
													type: 'string',
												},
												bold: { description: 'Bold text', type: 'boolean' },
												comparator: {
													description: 'Comparator',
													enum: [
														'contains',
														'does_not_contain',
														'ends_with',
														'gt',
														'gte',
														'is',
														'is_empty',
														'is_not',
														'is_not_empty',
														'logic',
														'lt',
														'lte',
														'starts_with',
													],
													type: 'string',
												},
												expression: {
													description:
														"Script expression, used only when comparator is 'logic'",
													type: 'string',
												},
												fieldName: {
													description: 'Target field name',
													type: 'string',
												},
												highlightColor: {
													description: 'Highlight color (hex string)',
													type: 'string',
												},
												icon: {
													description: 'Icon',
													required: ['icon'],
													type: 'object',
													properties: {
														color: {
															description: 'Icon color (hex string)',
															type: 'string',
														},
														filling: {
															description: 'Icon filling',
															anyOf: [
																{ enum: [0], type: 'number' },
																{ enum: [1], type: 'number' },
															],
														},
														icon: { description: 'Icon name', type: 'string' },
													},
												},
												id: { description: 'Stable rule id', type: 'string' },
												italic: { description: 'Italic text', type: 'boolean' },
												order: {
													description: 'Rule evaluation order',
													type: 'number',
												},
												strikethrough: {
													description: 'Strikethrough text',
													type: 'boolean',
												},
												target: {
													description:
														'Whether the rule styles a single cell or the whole row',
													enum: ['cell', 'row'],
													type: 'string',
												},
												textColor: {
													description: 'Text color (hex string)',
													type: 'string',
												},
												value: { description: 'Value compared against' },
											},
										},
									},
									filter: {
										description: 'Stored filter conditions',
										type: 'array',
										items: {
											required: ['id'],
											type: 'object',
											properties: {
												field: { description: 'Field name', type: 'string' },
												id: {
													description: 'Stable condition id',
													type: 'string',
												},
												operator: {
													description: 'Filter operator',
													type: 'string',
												},
												value: {
													description: 'Value compared against',
													type: 'string',
												},
											},
										},
									},
									groupBy: {
										description: 'Grouping configuration',
										type: 'array',
										items: {
											required: ['fieldName'],
											type: 'object',
											properties: {
												direction: {
													description:
														'Group order direction, defaults to ascending',
													enum: ['asc', 'desc'],
													type: 'string',
												},
												fieldName: {
													description: 'Field name',
													type: 'string',
												},
											},
										},
									},
									search: { description: 'Stored search term', type: 'string' },
									sort: {
										description: 'Sort configuration',
										required: ['direction', 'fieldName'],
										type: 'object',
										properties: {
											direction: {
												description: 'Sort direction',
												enum: ['asc', 'desc'],
												type: 'string',
											},
											fieldName: { description: 'Field name', type: 'string' },
										},
									},
									viewType: {
										description: 'Sub-table view type',
										enum: [
											'Calendar',
											'Chart',
											'Gallery',
											'Gantt',
											'Kanban',
											'List',
											'Maps',
											'Pivot',
											'Table',
										],
										type: 'string',
									},
								},
							},
							w: { description: 'Width', type: 'number' },
							x: { description: 'X position', type: 'number' },
							y: { description: 'Y position', type: 'number' },
						},
					},
				},
				paperHeight: { description: 'Paper height', type: 'number' },
				paperWidth: { description: 'Paper width', type: 'number' },
				printAttachments: {
					description: 'Include row attachments when printing',
					type: 'boolean',
				},
			},
			required: ['moduleName', 'name', 'tableName'],
		},
		output: {
			anyOf: [{ $ref: 'UpsertReportsResponseDto' }, { $ref: 'ReportResponse' }],
		},
	}),
	'reports.delete': () => ({
		id: 'reports.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/reports/{reportId}',
		request: 'none',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['reportId'],
		},
		output: { $ref: 'DeleteReportResponse' },
	}),
	'reports.deleteTemplate': () => ({
		id: 'reports.deleteTemplate',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/reports/{reportId}/files/{fileName}',
		request: 'none',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fileName', 'path', 'fileName'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fileName: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'Template file name',
				},
			},
			required: ['fileName', 'reportId'],
		},
		output: { $ref: 'DeleteReportTemplateResponse' },
	}),
	'reports.downloadTemplate': () => ({
		id: 'reports.downloadTemplate',
		method: 'GET',
		path: '/workspace/{workspaceId}/reports/{reportId}/files/{fileName}',
		request: 'none',
		response: 'file',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fileName', 'path', 'fileName'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fileName: {
					minLength: 1,
					maxLength: 255,
					type: 'string',
					description: 'Template file name',
				},
			},
			required: ['fileName', 'reportId'],
		},
		output: { $ref: 'FileOutput' },
	}),
	'reports.get': () => ({
		id: 'reports.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/reports/{reportId}',
		request: 'none',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['reportId'],
		},
		output: { $ref: 'ReportResponse' },
	}),
	'reports.list': () => ({
		id: 'reports.list',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/reports',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				moduleName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Module name',
				},
				tableName: {
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
					description: 'Table name',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['moduleName', 'tableName'],
		},
		output: { $ref: 'ReportsResponse' },
	}),
	'reports.listTemplates': () => ({
		id: 'reports.listTemplates',
		method: 'GET',
		path: '/workspace/{workspaceId}/reports/{reportId}/files',
		request: 'none',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['reportId'],
		},
		output: { $ref: 'ReportTemplatesResponse' },
	}),
	'reports.print': () => ({
		id: 'reports.print',
		method: 'POST',
		path: '/workspace/{workspaceId}/reports/{reportId}/print',
		request: 'json',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['rowId', 'body', 'rowId'],
			['rowIds', 'body', 'rowIds'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				rowId: {
					description: 'Record to render the report for',
					minimum: 1,
					maximum: 9007199254740991,
					type: 'integer',
				},
				rowIds: {
					description:
						'Additional records to render into the same document (a merged print run). rowId is always included alongside these, so rowId plus rowIds together may not exceed 250 records.',
					maxItems: 249,
					type: 'array',
					items: { minimum: 1, maximum: 9007199254740991, type: 'integer' },
				},
			},
			required: ['reportId', 'rowId'],
		},
		output: { $ref: 'PrintReportResponseDto' },
	}),
	'reports.update': () => ({
		id: 'reports.update',
		method: 'POST',
		path: '/workspace/{workspaceId}/reports/{reportId}',
		request: 'json',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['fontFamily', 'body', 'fontFamily'],
			['fontSize', 'body', 'fontSize'],
			['footHeight', 'body', 'footHeight'],
			['headHeight', 'body', 'headHeight'],
			['inlineStyle', 'body', 'inlineStyle'],
			['labels', 'body', 'labels'],
			['marginB', 'body', 'marginB'],
			['marginL', 'body', 'marginL'],
			['marginR', 'body', 'marginR'],
			['marginT', 'body', 'marginT'],
			['name', 'body', 'name'],
			['objects', 'body', 'objects'],
			['paperHeight', 'body', 'paperHeight'],
			['paperWidth', 'body', 'paperWidth'],
			['printAttachments', 'body', 'printAttachments'],
			['output', 'body', 'output'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				fontFamily: { description: 'Default font family', type: 'string' },
				fontSize: { description: 'Default font size', type: 'number' },
				footHeight: { description: 'Footer height', type: 'number' },
				headHeight: { description: 'Header height', type: 'number' },
				inlineStyle: {
					description: 'Inline CSS applied to the report',
					type: 'string',
				},
				labels: {
					description: 'Report labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				marginB: { description: 'Bottom page margin', type: 'number' },
				marginL: { description: 'Left page margin', type: 'number' },
				marginR: { description: 'Right page margin', type: 'number' },
				marginT: { description: 'Top page margin', type: 'number' },
				name: {
					description: 'Report name',
					minLength: 1,
					maxLength: 100,
					type: 'string',
				},
				objects: {
					description:
						'The layout objects. Leave it out to keep the current layout; send a list to replace it.',
					type: 'array',
					items: {
						required: ['base', 'h', 'position', 'w', 'x', 'y'],
						type: 'object',
						properties: {
							backgroundColor: {
								description: 'Background color (hex string)',
								type: 'string',
							},
							base: {
								description: 'Report object kind',
								enum: ['html', 'image', 'imagefield', 'rev', 'text'],
								type: 'string',
							},
							borderColor: {
								description: 'Border color (hex string)',
								type: 'string',
							},
							borderRadius: { description: 'Border radius', type: 'number' },
							borderStyle: { description: 'Border style', type: 'string' },
							borderWidth: { description: 'Border width', type: 'number' },
							expression: {
								description:
									'Reverse field name this object displays, for rev objects',
								type: 'string',
							},
							fid: {
								description: 'Field name, for imagefield objects',
								type: 'string',
							},
							file: {
								description: 'File id, for image objects',
								type: 'string',
							},
							fn: {
								description:
									'Bound expression producing HTML, for html objects',
								type: 'string',
							},
							fontFamily: { description: 'Font family', type: 'string' },
							fontSize: { description: 'Font size', type: 'number' },
							fontStyle: {
								description: 'Font style',
								enum: ['italic'],
								type: 'string',
							},
							fontWeight: {
								description: 'Font weight',
								enum: ['bold'],
								type: 'string',
							},
							h: { description: 'Height', type: 'number' },
							id: {
								description:
									'Stable identity of the object; send it back unchanged when updating the report',
								type: 'string',
							},
							isAutoHeight: {
								description: 'Auto-size height to content, for html objects',
								type: 'boolean',
							},
							lineHeight: {
								description: 'Line height, for text objects',
								type: 'number',
							},
							paddingB: {
								description: 'Bottom padding, for html/rev/text objects',
								type: 'number',
							},
							paddingL: {
								description: 'Left padding, for html/rev/text objects',
								type: 'number',
							},
							paddingR: {
								description: 'Right padding, for html/rev/text objects',
								type: 'number',
							},
							paddingT: {
								description: 'Top padding, for html/rev/text objects',
								type: 'number',
							},
							position: {
								description: 'Report section this object belongs to',
								enum: ['foot', 'head', 'page'],
								type: 'string',
							},
							showFoot: {
								description: 'Show table footer, for rev objects',
								type: 'boolean',
							},
							showHead: {
								description: 'Show table header, for rev objects',
								type: 'boolean',
							},
							tableBorderStyle: {
								description: 'Table border style, for rev objects',
								anyOf: [
									{ enum: [0], type: 'number' },
									{ enum: [1], type: 'number' },
									{ enum: [2], type: 'number' },
									{ enum: [3], type: 'number' },
									{ enum: [4], type: 'number' },
									{ enum: [5], type: 'number' },
									{ enum: [6], type: 'number' },
								],
							},
							text: {
								description: 'Literal text, for text objects',
								type: 'string',
							},
							textAlign: {
								description: 'Text alignment',
								enum: ['center', 'left', 'right'],
								type: 'string',
							},
							textColor: {
								description: 'Text color (hex string)',
								type: 'string',
							},
							textDecoration: {
								description: 'Text decoration',
								enum: ['underline'],
								type: 'string',
							},
							verticalAlign: {
								description: 'Vertical alignment, for html/text objects',
								type: 'string',
							},
							viewConfig: {
								description:
									'Columns/filter/sort for the underlying table, for rev objects',
								required: ['columns', 'viewType'],
								type: 'object',
								properties: {
									columns: {
										description: 'Sub-table columns',
										type: 'array',
										items: {
											required: ['field', 'order'],
											type: 'object',
											properties: {
												agg: {
													description:
														'Aggregation function applied to the column',
													type: 'string',
												},
												conditionalStyling: {
													description:
														'Legacy per-column conditional styling rules',
													type: 'array',
													items: {
														required: ['operand', 'value'],
														type: 'object',
														properties: {
															background: {
																description: 'Background color (hex string)',
																type: 'string',
															},
															cell: {
																description: 'Target cell',
																type: 'string',
															},
															color: {
																description: 'Icon color (hex string)',
																type: 'string',
															},
															icon: {
																description: 'Icon name',
																type: 'string',
															},
															operand: {
																description: 'Comparator',
																type: 'string',
															},
															value: {
																description: 'Value compared against',
																type: 'string',
															},
														},
													},
												},
												field: {
													description:
														'Field name, or a script expression for a calculated column',
													type: 'string',
												},
												hidden: {
													description:
														'Column retained but hidden from the grid',
													type: 'boolean',
												},
												id: {
													description:
														'Stable identity of a calculated column; send it back unchanged when updating the view',
													type: 'string',
												},
												labels: {
													description: 'Column labels (localized)',
													additionalProperties: { type: 'string' },
													type: 'object',
												},
												order: {
													description: 'Column display order',
													type: 'number',
												},
												pinned: {
													description:
														'Column stays on screen while the others scroll sideways; pinned columns come first in order',
													type: 'boolean',
												},
												role: {
													description:
														'Column role (e.g. title, date, image, location, color)',
													type: 'string',
												},
												width: { description: 'Column width', type: 'number' },
											},
										},
									},
									conditionalFormatting: {
										description: 'Conditional formatting rules',
										type: 'array',
										items: {
											required: [
												'comparator',
												'fieldName',
												'id',
												'order',
												'target',
											],
											type: 'object',
											properties: {
												backgroundColor: {
													description: 'Background color (hex string)',
													type: 'string',
												},
												bold: { description: 'Bold text', type: 'boolean' },
												comparator: {
													description: 'Comparator',
													enum: [
														'contains',
														'does_not_contain',
														'ends_with',
														'gt',
														'gte',
														'is',
														'is_empty',
														'is_not',
														'is_not_empty',
														'logic',
														'lt',
														'lte',
														'starts_with',
													],
													type: 'string',
												},
												expression: {
													description:
														"Script expression, used only when comparator is 'logic'",
													type: 'string',
												},
												fieldName: {
													description: 'Target field name',
													type: 'string',
												},
												highlightColor: {
													description: 'Highlight color (hex string)',
													type: 'string',
												},
												icon: {
													description: 'Icon',
													required: ['icon'],
													type: 'object',
													properties: {
														color: {
															description: 'Icon color (hex string)',
															type: 'string',
														},
														filling: {
															description: 'Icon filling',
															anyOf: [
																{ enum: [0], type: 'number' },
																{ enum: [1], type: 'number' },
															],
														},
														icon: { description: 'Icon name', type: 'string' },
													},
												},
												id: { description: 'Stable rule id', type: 'string' },
												italic: { description: 'Italic text', type: 'boolean' },
												order: {
													description: 'Rule evaluation order',
													type: 'number',
												},
												strikethrough: {
													description: 'Strikethrough text',
													type: 'boolean',
												},
												target: {
													description:
														'Whether the rule styles a single cell or the whole row',
													enum: ['cell', 'row'],
													type: 'string',
												},
												textColor: {
													description: 'Text color (hex string)',
													type: 'string',
												},
												value: { description: 'Value compared against' },
											},
										},
									},
									filter: {
										description: 'Stored filter conditions',
										type: 'array',
										items: {
											required: ['id'],
											type: 'object',
											properties: {
												field: { description: 'Field name', type: 'string' },
												id: {
													description: 'Stable condition id',
													type: 'string',
												},
												operator: {
													description: 'Filter operator',
													type: 'string',
												},
												value: {
													description: 'Value compared against',
													type: 'string',
												},
											},
										},
									},
									groupBy: {
										description: 'Grouping configuration',
										type: 'array',
										items: {
											required: ['fieldName'],
											type: 'object',
											properties: {
												direction: {
													description:
														'Group order direction, defaults to ascending',
													enum: ['asc', 'desc'],
													type: 'string',
												},
												fieldName: {
													description: 'Field name',
													type: 'string',
												},
											},
										},
									},
									search: { description: 'Stored search term', type: 'string' },
									sort: {
										description: 'Sort configuration',
										required: ['direction', 'fieldName'],
										type: 'object',
										properties: {
											direction: {
												description: 'Sort direction',
												enum: ['asc', 'desc'],
												type: 'string',
											},
											fieldName: { description: 'Field name', type: 'string' },
										},
									},
									viewType: {
										description: 'Sub-table view type',
										enum: [
											'Calendar',
											'Chart',
											'Gallery',
											'Gantt',
											'Kanban',
											'List',
											'Maps',
											'Pivot',
											'Table',
										],
										type: 'string',
									},
								},
							},
							w: { description: 'Width', type: 'number' },
							x: { description: 'X position', type: 'number' },
							y: { description: 'Y position', type: 'number' },
						},
					},
				},
				paperHeight: { description: 'Paper height', type: 'number' },
				paperWidth: { description: 'Paper width', type: 'number' },
				printAttachments: {
					description: 'Include row attachments when printing',
					type: 'boolean',
				},
				output: {
					description:
						'Print defaults for a dynamic (template-backed) layout. Ignored by a default layout.',
					additionalProperties: false,
					type: 'object',
					properties: {
						customDataExpression: {
							description:
								'Script run per record whose result replaces the generated print data',
							type: 'string',
						},
						format: {
							description: 'Default output format',
							enum: [
								'pdf',
								'docx',
								'odt',
								'png',
								'jpg',
								'xlsx',
								'ods',
								'csv',
								'pptx',
								'odp',
								'xml',
								'idml',
							],
							type: 'string',
						},
						pdfPassword: {
							description:
								'Password the generated PDF opens with. Send "" to clear it.',
							type: 'string',
						},
						pdfVersion: {
							description: 'PDF version or PDF/A conformance level',
							enum: [
								'default',
								'1.5',
								'1.6',
								'1.7',
								'pdf-a-1',
								'pdf-a-2',
								'pdf-a-3',
							],
							type: 'string',
						},
						recursionLevel: {
							description:
								'How many levels of references and reverse tables the print data follows',
							minimum: 1,
							maximum: 10,
							type: 'integer',
						},
						testPrint: {
							description:
								'Render with the test key; watermarked and not metered',
							type: 'boolean',
						},
					},
				},
			},
			required: ['reportId'],
		},
		output: { $ref: 'ReportResponse' },
	}),
	'reports.uploadTemplate': () => ({
		id: 'reports.uploadTemplate',
		method: 'POST',
		path: '/workspace/{workspaceId}/reports/{reportId}/files',
		request: 'multipart',
		response: 'json',
		fields: [
			['reportId', 'path', 'reportId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['file', 'form', 'file'],
		],
		input: {
			type: 'object',
			properties: {
				reportId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Report ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				file: {
					format: 'binary',
					description:
						'The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}.',
				},
			},
			required: ['file', 'reportId'],
		},
		output: { $ref: 'ReportTemplateResponse' },
	}),
	'roles.ensure': () => ({
		id: 'roles.ensure',
		method: 'POST',
		path: '/workspace/{workspaceId}/roles',
		request: 'json',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['roles', 'body', 'roles'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				roles: {
					minItems: 1,
					maxItems: 20,
					type: 'array',
					items: {
						required: ['name'],
						type: 'object',
						properties: {
							description: {
								description: 'Used only when the role is created',
								maxLength: 500,
								type: 'string',
							},
							name: { minLength: 1, maxLength: 100, type: 'string' },
						},
					},
				},
			},
			required: ['roles'],
		},
		output: { $ref: 'EnsuredRolesResponse' },
	}),
	'roles.list': () => ({
		id: 'roles.list',
		method: 'GET',
		path: '/workspace/{workspaceId}/roles',
		request: 'none',
		response: 'json',
		fields: [['workspaceId', 'workspace', 'workspaceId']],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: [],
		},
		output: { $ref: 'RolesResponse' },
	}),
	'runs.cancel': () => ({
		id: 'runs.cancel',
		method: 'POST',
		path: '/workspace/{workspaceId}/runs/{runId}/cancel',
		request: 'none',
		response: 'json',
		fields: [
			['runId', 'path', 'runId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				runId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Run ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['runId'],
		},
		output: { $ref: 'CancelScriptRunResponseDto' },
	}),
	'runs.get': () => ({
		id: 'runs.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/runs/{runId}',
		request: 'none',
		response: 'json',
		fields: [
			['runId', 'path', 'runId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['wait', 'query', 'wait'],
		],
		input: {
			type: 'object',
			properties: {
				runId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Run ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				wait: {
					minimum: 0,
					maximum: 25,
					type: 'integer',
					description:
						'Seconds to wait for a queued or running run to end before answering, at most 25 so the request stays within the gateway timeout. A paused run answers at once, it waits for a person. Without it the run is answered as it is now.',
				},
			},
			required: ['runId'],
		},
		output: { $ref: 'RunResponseDto' },
	}),
	'runs.list': () => ({
		id: 'runs.list',
		method: 'GET',
		path: '/workspace/{workspaceId}/runs',
		request: 'none',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['before', 'query', 'before'],
			['createdBy', 'query', 'createdBy'],
			['from', 'query', 'from'],
			['limit', 'query', 'limit'],
			['source', 'query', 'source'],
			['status', 'query', 'status'],
			['to', 'query', 'to'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				before: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description:
						'Continue after this run: pass `page_info.next_before` of the previous page',
				},
				createdBy: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description:
						'Only runs started by this user. Ignored unless the key may see every run',
				},
				from: {
					format: 'date-time',
					pattern:
						'^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
					type: 'string',
					description: 'Only runs created at or after this ISO 8601 time',
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'integer',
					description: 'Maximum number of runs to return (1-100)',
				},
				source: {
					enum: ['api', 'button', 'deferred', 'script', 'trigger'],
					type: 'string',
					description: 'What started the run',
				},
				status: {
					enum: [
						'cancelled',
						'failed',
						'paused',
						'queued',
						'running',
						'succeeded',
					],
					type: 'string',
					description: 'Only runs in this status',
				},
				to: {
					format: 'date-time',
					pattern:
						'^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
					type: 'string',
					description: 'Only runs created before this ISO 8601 time',
				},
			},
			required: [],
		},
		output: { $ref: 'ListScriptRunsResponseDto' },
	}),
	'runs.listEvents': () => ({
		id: 'runs.listEvents',
		method: 'GET',
		path: '/workspace/{workspaceId}/runs/{runId}/events',
		request: 'none',
		response: 'json',
		fields: [
			['runId', 'path', 'runId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				runId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'Run ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['runId'],
		},
		output: { $ref: 'ListScriptRunEventsResponseDto' },
	}),
	'schema.applyBatch': () => ({
		id: 'schema.applyBatch',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/schema/batch',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['create', 'body', 'create'],
			['remove', 'body', 'remove'],
			['update', 'body', 'update'],
			['expectedRevision', 'body', 'expectedRevision'],
			['operations', 'body', 'operations'],
			['reason', 'body', 'reason'],
		],
		input: {
			type: 'object',
			properties: {
				moduleId: {
					minLength: 1,
					maxLength: 64,
					type: 'string',
					description: 'Module id',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				create: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				remove: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				update: {
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
				expectedRevision: {
					description:
						'The schema revision the request was planned on. A different current revision answers 409. Omitted: the current one',
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
				},
				operations: {
					description: 'The create, update and remove lists, as one object',
					type: 'object',
					properties: {
						create: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
						remove: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
						update: {
							maxItems: 40,
							type: 'array',
							items: { additionalProperties: {}, type: 'object' },
						},
					},
				},
				reason: { minLength: 1, maxLength: 500, type: 'string' },
			},
			required: ['moduleId'],
		},
		output: { $ref: 'SetupBatchResponse' },
	}),
	'schema.changes': () => ({
		id: 'schema.changes',
		method: 'GET',
		path: '/workspace/{workspaceId}/schema/changes',
		request: 'none',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['asOf', 'query', 'asOf'],
			['limit', 'query', 'limit'],
			['offset', 'query', 'offset'],
			['sinceSeq', 'query', 'sinceSeq'],
			['sinceSq', 'query', 'sinceSq'],
			['since', 'query', 'since'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				asOf: {
					format: 'date-time',
					pattern:
						'^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
					type: 'string',
					description:
						"Pin the poll window to this timestamp (a prior response's `meta.asOf`) when fetching page 2+ of the same poll; omit on the first page",
				},
				limit: {
					minimum: 1,
					maximum: 100,
					type: 'number',
					description: 'Maximum number of changes to return (1-100)',
				},
				offset: {
					minimum: 0,
					maximum: 9007199254740991,
					type: 'number',
					description: 'Number of changes to skip (starts with 0)',
				},
				sinceSeq: {},
				sinceSq: {},
				since: {
					format: 'date-time',
					pattern:
						'^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
					type: 'string',
					description: 'Return changes at or after this ISO 8601 timestamp',
				},
			},
			required: ['since'],
		},
		output: { $ref: 'SchemaChangesResponse' },
	}),
	'schema.get': () => ({
		id: 'schema.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/schema',
		request: 'none',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['limit', 'query', 'limit'],
			['moduleId', 'query', 'moduleId'],
			['moduleName', 'query', 'moduleName'],
			['offset', 'query', 'offset'],
		],
		input: {
			type: 'object',
			properties: {
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				limit: {
					minimum: 0,
					maximum: 100,
					type: 'integer',
					description: 'Items to return, at most 100',
				},
				moduleId: {
					minLength: 1,
					type: 'string',
					description: 'Exact app id from the app directory',
				},
				moduleName: {
					minLength: 1,
					type: 'string',
					description: 'Exact app slug from the app directory',
				},
				offset: {
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
					description: 'Items to skip; pass a previous nextOffset',
				},
			},
			required: [],
		},
		output: { $ref: 'SetupReadResponse' },
	}),
};
