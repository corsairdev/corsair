// Generated from Ninox's OpenAPI 1.0.0 (go.ninox.com/api/docs-json, fetched 2026-12-17). Run the Ninox generator (corsair-brain kits/plugin-gen/ninox) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	ApplyModuleDefinitionResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					created: { description: 'Objects created', type: 'number' },
					skipped: {
						description:
							'Objects left out on a module that was not empty, counted by kind (flows, data-model diagram)',
						additionalProperties: { type: 'number' },
						type: 'object',
					},
					updated: {
						description: 'Existing objects that changed',
						type: 'number',
					},
				},
			},
		},
	}),
	CancelScriptRunResponseDto: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description:
					'The run once the cancel was asked: cancelled, or still running until its next checkpoint',
				type: 'object',
				properties: {
					createdAt: { type: 'string' },
					createdBy: {
						description: 'User who started the run',
						type: 'string',
					},
					endedAt: {
						description:
							'Set once the run is no longer queued, running or paused',
						type: 'string',
					},
					error: {
						required: ['code', 'message'],
						type: 'object',
						properties: {
							code: { type: 'string' },
							message: { type: 'string' },
						},
					},
					id: { type: 'string' },
					source: {
						description: 'Absent on runs recorded before it was kept',
						required: ['kind'],
						type: 'object',
						properties: {
							client: {
								description: 'How the start reached the server',
								enum: ['api', 'deferred', 'trigger', 'web'],
								type: 'string',
							},
							componentId: {
								description: 'The button that started the run',
								type: 'string',
							},
							fieldId: {
								description:
									'The field whose trigger started or queued the run',
								type: 'string',
							},
							formId: {
								description: 'The record form the button sat on',
								type: 'string',
							},
							keyName: {
								description:
									'Name of the API key or agent that started the run',
								type: 'string',
							},
							kind: {
								enum: ['api', 'button', 'deferred', 'script', 'trigger'],
								type: 'string',
							},
							moduleId: { type: 'string' },
							pageId: {
								description: 'The page the button sat on',
								type: 'string',
							},
							parentRunId: {
								description: 'The run whose script queued this one',
								type: 'string',
							},
							rowId: { anyOf: [{ type: 'number' }, { type: 'string' }] },
							tableId: { type: 'string' },
							trigger: {
								enum: ['create', 'delete', 'field', 'update'],
								type: 'string',
							},
							viewId: {
								description: 'The table view the person came from',
								type: 'string',
							},
						},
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
					},
					title: { type: 'string' },
				},
			},
		},
	}),
	CompleteFileUploadResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description:
					'The complete file-type field value — pass this object as-is when creating/updating a record',
				type: 'object',
				properties: {
					documentId: {
						description: 'Document id — store this as part of the field value',
						type: 'string',
					},
					documentVersionId: {
						description:
							'Document version id — store this as part of the field value',
						type: 'string',
					},
					fileName: { description: 'Original file name', type: 'string' },
					fileSize: { description: 'File size in bytes', type: 'number' },
					fileType: { description: 'MIME type', type: 'string' },
				},
			},
		},
	}),
	ComponentResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Component details',
				type: 'object',
				properties: {
					afterHide: {
						description:
							'Container directly under Tabs: script run when this tab stops being shown',
						type: 'string',
					},
					aggregation: {
						description: 'MetricCard: aggregation function',
						enum: ['avg', 'count', 'max', 'median', 'min', 'sum'],
						type: 'string',
					},
					annualRecurring: {
						description:
							'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
						type: 'boolean',
					},
					arrangement: {
						description: 'Page/Container: layout direction',
						enum: ['grid', 'ltr', 'row', 'ttb'],
						type: 'string',
					},
					background: {
						description: 'Container/Page/Text: background',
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
							'Container directly under Tabs: script run when this tab is shown',
						type: 'string',
					},
					border: {
						description: 'Container: border',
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
					calendarType: {
						description: 'Calendar: display type',
						type: 'string',
					},
					cardBorder: {
						description: 'Kanban: card border CSS shorthand, Normal mode only',
						type: 'string',
					},
					cardFont: {
						description: 'Kanban: card font style tokens, Normal mode only',
						type: 'string',
					},
					cardPadding: {
						description: 'Kanban: card padding in px, Normal mode only',
						type: 'number',
					},
					cardRadius: {
						description: 'Kanban: card corner radius in px, Normal mode only',
						type: 'number',
					},
					chartConfig: {
						description: 'Chart: chart type, axes and data series',
						required: ['chartType', 'dataSets', 'xAxis'],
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
								description:
									'heatmap rows, sankey targets, optional area split',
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
						description:
							'Text: text color (hex string). Button: theme color name',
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
					colorFieldName: {
						description: 'Map: marker color field name',
						type: 'string',
					},
					constraints: {
						description:
							'FieldComponent: script limiting which records a reference can link to, needs schema:manage-permissions',
						type: 'string',
					},
					content: {
						description: 'Text: content, localized or a script expression',
						anyOf: [
							{ additionalProperties: { type: 'string' }, type: 'object' },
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
					customStyle: {
						description:
							'Text: full custom style config, opaque, used only when quickStyle is "custom"',
						additionalProperties: {},
						type: 'object',
					},
					dataPoint: {
						description:
							"'conditional' replaces table/filter/… with the `value` script",
						enum: ['conditional', 'normal'],
						type: 'string',
					},
					defaultValue: {
						description: 'InputComponent: initial value, or { $nx: <script> }',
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
						description:
							'Button/FieldComponent: disable the control, a boolean or a script',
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
						description:
							'MetricCard: display formatting and trend configuration',
						required: ['color', 'format', 'trend'],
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
									customPeriodEnd: {
										description: 'ISO date (YYYY-MM-DD), for period "custom"',
										type: 'string',
									},
									customPeriodStart: {
										description: 'ISO date (YYYY-MM-DD), for period "custom"',
										type: 'string',
									},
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
						type: 'string',
					},
					expression: {
						description:
							'DynamicHTMLComponent: script returning the HTML to render',
						type: 'string',
					},
					fieldIdDataPoint: {
						description:
							"MetricCard: 'conditional' replaces table/filter/fieldName/aggregation with fieldIdValue",
						enum: ['conditional', 'normal'],
						type: 'string',
					},
					fieldIdValue: {
						description:
							'MetricCard: whole-dataset script producing the final number when fieldIdDataPoint is conditional',
						type: 'string',
					},
					fieldName: {
						description: 'MetricCard/Calendar/Map: primary bound field name',
						type: 'string',
					},
					filter: {
						description: 'MetricCard/Chart: stored filter conditions',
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
					flex: {
						description: 'Container: flex sizing',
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
						description:
							'Gantt: which fields the bars/milestones/dependencies read from',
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
						description: 'Page/Container: gap between children',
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
					globalFilterBinding: {
						description:
							'MetricCard: field names this card reacts to for global page filters',
						type: 'array',
						items: { type: 'string' },
					},
					gridPreset: {
						description: 'Container: grid layout preset',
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
					groupByFieldName: {
						description: 'Kanban: lane grouping field name',
						type: 'string',
					},
					height: { description: 'Component height', type: 'number' },
					icon: {
						description: 'Page: icon',
						required: ['icon'],
						type: 'object',
						properties: {
							color: { description: 'Icon color (hex string)', type: 'string' },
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
					iconLeft: {
						description: 'Button/FieldComponent: icon before the label',
						anyOf: [
							{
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
						description: 'Button/FieldComponent: icon after the label',
						anyOf: [
							{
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
					id: { description: 'Component id', type: 'string' },
					imagePosition: {
						description: 'Kanban: card image crop/anchor, Normal mode only',
						type: 'object',
						properties: {
							position: { type: 'string' },
							size: { type: 'string' },
						},
					},
					initialView: {
						description:
							'Map: what the viewport is anchored to when the map opens; fit-markers when unset',
						enum: ['fit-markers', 'current-location'],
						type: 'string',
					},
					isCompact: {
						description: 'Accordion: compact sections',
						type: 'boolean',
					},
					isHidden: {
						description: 'Page: hide from navigation',
						type: 'boolean',
					},
					isMarkdownEnabled: {
						description: 'FieldComponent: render a rich text field as markdown',
						type: 'boolean',
					},
					isSpreadsheetMode: {
						description: 'Table/FieldComponent: spreadsheet-style editing',
						type: 'boolean',
					},
					labelPosition: {
						description: 'FieldComponent: top, left, inside or hidden',
						type: 'string',
					},
					labels: {
						description: 'Component labels (localized)',
						additionalProperties: { type: 'string' },
						type: 'object',
					},
					mapTypeId: { description: 'Map: base layer type', type: 'string' },
					margin: {
						description: 'Container: margin',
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
					name: { description: 'Component name', type: 'string' },
					onChange: {
						description:
							'Tabs/FieldComponent: script run when the value changes',
						type: 'string',
					},
					onClick: {
						description: 'Button: script run on click',
						type: 'string',
					},
					order: { description: 'Component display order', type: 'number' },
					overflow: {
						description: 'Container: overflow behavior',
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
						description: 'Page/Container: padding',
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
						description: 'Parent component id (forms the component tree)',
						type: 'string',
					},
					placeholder: {
						description:
							'FieldComponent: placeholder, localized, plain or a script',
						anyOf: [
							{ additionalProperties: { type: 'string' }, type: 'object' },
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
						description: 'Text: style preset',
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
						description: 'Container/Text: corner radius',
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
						description: 'InputComponent: how long the value is kept',
						enum: ['localStorage', 'memory', 'url'],
						type: 'string',
					},
					shadow: {
						description: 'Container: shadow',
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
					shadowDom: {
						description: 'DynamicHTMLComponent: render inside a shadow DOM',
						type: 'boolean',
					},
					showAs: {
						description:
							'FieldComponent: how the value is shown. Values depend on the field type: popup, combobox, radio, table, … on choice and relation fields; auto (preview for an image, thumbnail for other files), preview or thumbnail on file fields',
						type: 'string',
					},
					showBulkActions: {
						description: 'Table/FieldComponent: show bulk actions',
						type: 'boolean',
					},
					showCalendarType: {
						description: 'Calendar: show the calendar type switcher',
						type: 'boolean',
					},
					showCreateButton: {
						description: 'Table: show the create-record button',
						type: 'boolean',
					},
					showCreateRow: {
						description: 'Table: show the inline create row',
						type: 'boolean',
					},
					showDataAs: {
						description: 'FieldComponent: script formatting a linked record',
						type: 'string',
					},
					showEmptyLane: {
						description: 'Kanban: show lanes with no cards',
						type: 'boolean',
					},
					showLinkExistingRecord: {
						description: 'FieldComponent: offer linking an existing record',
						type: 'boolean',
					},
					showMetadata: {
						description: 'FieldComponent: show file metadata',
						type: 'boolean',
					},
					showOutlines: {
						description: 'Page: show layout outlines in the editor',
						type: 'boolean',
					},
					showSearchField: {
						description:
							'Table/Kanban/Gantt/Calendar/Map: show the search field',
						type: 'boolean',
					},
					showTimeScaleSelector: {
						description: 'Gantt: let the viewer switch time scale',
						type: 'boolean',
					},
					showTitle: {
						description: 'Table: show the table title',
						type: 'boolean',
					},
					size: {
						description: 'Button: sm, md or lg',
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
					tableName: {
						description:
							'Table this component reads from (Chart/Table/Kanban/Gantt/Calendar/Map/MetricCard)',
						type: 'string',
					},
					textAlign: {
						description: 'Text: alignment',
						enum: ['text-center', 'text-left', 'text-right'],
						type: 'string',
					},
					titleFieldName: {
						description: 'Map: marker title field name',
						type: 'string',
					},
					tooltip: {
						description: 'FieldComponent: tooltip text',
						type: 'string',
					},
					type: {
						description:
							'Component type (e.g. Container, Button, Text, Page), the property the create and update routes and the module definition take',
						type: 'string',
					},
					value: {
						description:
							'Script used instead of table/filter/… when dataPoint is conditional',
						type: 'string',
					},
					valueSpec: {
						description:
							'InputComponent: the type of the value, shaped like a field type, a reference has refTableName',
						required: ['type'],
						additionalProperties: {},
						type: 'object',
						properties: { type: { type: 'string' } },
					},
					valueType: {
						description:
							'InputComponent: legacy value type, valueSpec wins where both are set',
						type: 'string',
					},
					variant: {
						description:
							'Button/Accordion/Tabs: visual variant, InputComponent: text, email, phone, url, ...',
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
					view: {
						description:
							'Table/MetricCard/Kanban/Gantt/Calendar/Map: columns/filter/groupBy/sort configuration',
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
													cell: { description: 'Target cell', type: 'string' },
													color: {
														description: 'Icon color (hex string)',
														type: 'string',
													},
													icon: { description: 'Icon name', type: 'string' },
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
										id: { description: 'Stable condition id', type: 'string' },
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
						description:
							'Conditional visibility logic: a boolean, or a script expression (as { $nx: <script> }) evaluated at render time',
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
							'CustomWidget: folder name under the module widgets directory, see /modules/{moduleName}/widgets',
						type: 'string',
					},
					widgetProps: {
						description:
							'CustomWidget: property values, each static or a script expression (as { $nx: <script> })',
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
					width: {
						description:
							'Component width: number = legacy px, string = percentage e.g. "50%"',
						anyOf: [{ type: 'number' }, { type: 'string' }],
					},
				},
			},
		},
	}),
	DeleteComponentResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { description: 'Deleted component id', type: 'string' },
				},
			},
		},
	}),
	DeleteModuleResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { description: 'Deleted module id', type: 'string' },
				},
			},
		},
	}),
	DeleteModuleScriptResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { description: 'Deleted script id', type: 'string' },
				},
			},
		},
	}),
	DeleteReportResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					id: { description: 'Deleted report id', type: 'string' },
				},
			},
		},
	}),
	DeleteReportTemplateResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					fileName: {
						description: 'Removed template file name',
						type: 'string',
					},
				},
			},
		},
	}),
	DeleteViewResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: { id: { description: 'Deleted view id', type: 'string' } },
			},
		},
	}),
	DeleteWidgetResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					name: { description: 'Deleted widget name', type: 'string' },
				},
			},
		},
	}),
	EnsuredRolesResponse: () => ({
		required: ['roles'],
		type: 'object',
		properties: {
			roles: {
				type: 'array',
				items: {
					required: ['created', 'id', 'name'],
					type: 'object',
					properties: {
						created: { type: 'boolean' },
						id: { type: 'string' },
						name: { type: 'string' },
					},
				},
			},
		},
	}),
	ExecRunAcceptedResponseDto: () => ({
		required: ['run'],
		type: 'object',
		properties: {
			callbackSecret: {
				description:
					"Only when a callbackUrl was given, and only in this response. The key of the HMAC-SHA256 in the callback's `X-Ninox-Signature` header. Keep it secret.",
				type: 'string',
			},
			run: {
				type: 'object',
				properties: {
					id: {
						description: 'Run ID, also in the `X-Ninox-Run-Id` header',
						type: 'string',
					},
					status: {
						description:
							'`queued` waits for a retry, `paused` for an admin to resume or cancel it',
						enum: [
							'cancelled',
							'failed',
							'paused',
							'queued',
							'running',
							'succeeded',
						],
						type: 'string',
					},
				},
			},
		},
	}),
	FieldResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Field details',
				type: 'object',
				properties: {
					binding: {
						description:
							'Read-only: internal binding reference, format not yet specified',
						type: 'string',
					},
					canRead: {
						description: 'Script expression gating field-level read access',
						type: 'string',
					},
					canWrite: {
						description: 'Script expression gating field-level write access',
						type: 'string',
					},
					defaultValue: {
						description:
							'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
						anyOf: [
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
							{
								nullable: true,
								anyOf: [
									{ type: 'boolean' },
									{ type: 'number' },
									{ type: 'string' },
								],
							},
							{ type: 'array', items: { type: 'string' } },
						],
					},
					expression: {
						description: 'Expression (for function type)',
						type: 'string',
					},
					index: { description: 'Field is indexed', type: 'boolean' },
					isAnniversary: {
						description:
							'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
						type: 'boolean',
					},
					labels: {
						description: 'Field labels (localized)',
						additionalProperties: { type: 'string' },
						type: 'object',
					},
					name: { description: 'Field name', type: 'string' },
					onUpdate: {
						description:
							'Script expression run as a row trigger when the field value changes',
						type: 'string',
					},
					optionColor: {
						description: 'Color expression for dchoice/dmulti fields',
						type: 'string',
					},
					optionIcon: {
						description: 'Icon expression for dchoice/dmulti fields',
						type: 'string',
					},
					optionName: {
						description: 'Display name expression for dchoice/dmulti fields',
						type: 'string',
					},
					options: {
						description:
							'Options array for choice/multi fields, or selection expression for dchoice/dmulti fields',
						anyOf: [
							{
								type: 'array',
								items: {
									required: ['id', 'label', 'order'],
									type: 'object',
									properties: {
										color: {
											description: 'Option color (hex string)',
											type: 'string',
										},
										icon: { description: 'Option icon name', type: 'string' },
										id: {
											description:
												'Option id, a string the caller can set and change',
											type: 'string',
										},
										label: {
											description: 'Option text in the default language',
											type: 'string',
										},
										labels: {
											description: 'Option text per language',
											additionalProperties: { type: 'string' },
											type: 'object',
										},
										order: {
											description: 'Option display order',
											type: 'number',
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
					readRoles: {
						description: 'Roles allowed to read the field',
						type: 'array',
						items: { type: 'string' },
					},
					refTableName: { description: 'Reference table name', type: 'string' },
					required: { description: 'Field is required', type: 'boolean' },
					search: { description: 'Field is searchable', type: 'boolean' },
					syncedFrom: {
						description:
							'Source column this field syncs from. Read-only unless the table has two-way sync with updates enabled, in which case every synced field except the key column is writable.',
						type: 'string',
					},
					type: {
						description: 'Field type',
						enum: [
							'any',
							'appointment',
							'boolean',
							'choice',
							'color',
							'date',
							'dchoice',
							'dmulti',
							'file',
							'function',
							'html',
							'icon',
							'lambda',
							'multi',
							'number',
							'react',
							'reference',
							'reverse',
							'rowId',
							'string',
							'styled',
							'time',
							'timeinterval',
							'timestamp',
							'unknown',
							'user',
							'void',
						],
						type: 'string',
					},
					unique: { description: 'Field is unique', type: 'boolean' },
					variant: {
						description: 'Field variant (for string type)',
						type: 'string',
					},
					writeRoles: {
						description: 'Roles allowed to write to the field',
						type: 'array',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	FieldsResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'List of fields',
				type: 'array',
				items: {
					required: ['name', 'type'],
					type: 'object',
					properties: {
						binding: {
							description:
								'Read-only: internal binding reference, format not yet specified',
							type: 'string',
						},
						canRead: {
							description: 'Script expression gating field-level read access',
							type: 'string',
						},
						canWrite: {
							description: 'Script expression gating field-level write access',
							type: 'string',
						},
						defaultValue: {
							description:
								'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
							anyOf: [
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
								{
									nullable: true,
									anyOf: [
										{ type: 'boolean' },
										{ type: 'number' },
										{ type: 'string' },
									],
								},
								{ type: 'array', items: { type: 'string' } },
							],
						},
						expression: {
							description: 'Expression (for function type)',
							type: 'string',
						},
						index: { description: 'Field is indexed', type: 'boolean' },
						isAnniversary: {
							description:
								'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
							type: 'boolean',
						},
						labels: {
							description: 'Field labels (localized)',
							additionalProperties: { type: 'string' },
							type: 'object',
						},
						name: { description: 'Field name', type: 'string' },
						onUpdate: {
							description:
								'Script expression run as a row trigger when the field value changes',
							type: 'string',
						},
						optionColor: {
							description: 'Color expression for dchoice/dmulti fields',
							type: 'string',
						},
						optionIcon: {
							description: 'Icon expression for dchoice/dmulti fields',
							type: 'string',
						},
						optionName: {
							description: 'Display name expression for dchoice/dmulti fields',
							type: 'string',
						},
						options: {
							description:
								'Options array for choice/multi fields, or selection expression for dchoice/dmulti fields',
							anyOf: [
								{
									type: 'array',
									items: {
										required: ['id', 'label', 'order'],
										type: 'object',
										properties: {
											color: {
												description: 'Option color (hex string)',
												type: 'string',
											},
											icon: { description: 'Option icon name', type: 'string' },
											id: {
												description:
													'Option id, a string the caller can set and change',
												type: 'string',
											},
											label: {
												description: 'Option text in the default language',
												type: 'string',
											},
											labels: {
												description: 'Option text per language',
												additionalProperties: { type: 'string' },
												type: 'object',
											},
											order: {
												description: 'Option display order',
												type: 'number',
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
						readRoles: {
							description: 'Roles allowed to read the field',
							type: 'array',
							items: { type: 'string' },
						},
						refTableName: {
							description: 'Reference table name',
							type: 'string',
						},
						required: { description: 'Field is required', type: 'boolean' },
						search: { description: 'Field is searchable', type: 'boolean' },
						syncedFrom: {
							description:
								'Source column this field syncs from. Read-only unless the table has two-way sync with updates enabled, in which case every synced field except the key column is writable.',
							type: 'string',
						},
						type: {
							description: 'Field type',
							enum: [
								'any',
								'appointment',
								'boolean',
								'choice',
								'color',
								'date',
								'dchoice',
								'dmulti',
								'file',
								'function',
								'html',
								'icon',
								'lambda',
								'multi',
								'number',
								'react',
								'reference',
								'reverse',
								'rowId',
								'string',
								'styled',
								'time',
								'timeinterval',
								'timestamp',
								'unknown',
								'user',
								'void',
							],
							type: 'string',
						},
						unique: { description: 'Field is unique', type: 'boolean' },
						variant: {
							description: 'Field variant (for string type)',
							type: 'string',
						},
						writeRoles: {
							description: 'Roles allowed to write to the field',
							type: 'array',
							items: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	GenerateFileUploadUrlResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					documentId: {
						description: 'Document id — pass back at the complete step',
						type: 'string',
					},
					documentVersionId: {
						description: 'Document version id — pass back at the complete step',
						type: 'string',
					},
					preSignedUrls: {
						description: 'One presigned PUT URL per upload part, in order',
						type: 'array',
						items: { type: 'string' },
					},
					uploadId: {
						description: 'Multipart upload id — pass back at the complete step',
						type: 'string',
					},
				},
			},
		},
	}),
	HistoryFeedResponse: () => ({
		required: ['data', 'page_info'],
		type: 'object',
		properties: {
			data: {
				description: 'Oldest first, the same records as the History export',
				type: 'array',
				items: {
					required: [
						'action',
						'actor',
						'after',
						'before',
						'createdAt',
						'hash',
						'id',
						'kind',
						'moduleId',
						'occurredAt',
						'prevHash',
						'rowId',
						'source',
						'tableId',
						'target',
					],
					type: 'object',
					properties: {
						action: {
							description:
								'The change type (create, update, delete, restore), or for rights the action such as `member.added`',
							type: 'string',
						},
						actor: {
							description: 'Who did it',
							required: ['email', 'id', 'name'],
							type: 'object',
							properties: {
								email: {
									description: 'Email at the time of the change',
									type: 'string',
								},
								id: { description: 'User id', type: 'string' },
								name: {
									description:
										'Display name at the time of the change, can be empty',
									type: 'string',
								},
							},
						},
						after: {
							nullable: true,
							description: 'The state after the change',
							additionalProperties: {},
							type: 'object',
						},
						before: {
							nullable: true,
							description: 'The state before an update or delete',
							additionalProperties: {},
							type: 'object',
						},
						createdAt: {
							description: 'When it happened (ISO 8601)',
							type: 'string',
						},
						hash: {
							description:
								'sha256 of `prevHash` and this entry, null before the chain existed',
							nullable: true,
							type: 'string',
						},
						id: { description: 'Entry id', type: 'string' },
						integrity: {
							description:
								'Every member the hash covers, exactly as hashed. `hash` is the sha256 of `prevHash` followed by the RFC 8785 canonical JSON of this object',
							required: [
								'actor',
								'before',
								'change',
								'changeType',
								'createdAt',
								'id',
								'moduleId',
								'objectKind',
								'occurredAt',
								'rowId',
								'source',
								'tableId',
								'userId',
							],
							type: 'object',
							properties: {
								actor: {
									description:
										'The actor with `id` only, `name` and `email` are not hashed',
								},
								before: { description: 'The state before, or null' },
								change: {
									description:
										'The stored change, without the personal data the hash leaves out',
								},
								changeType: {
									description: 'The stored change type',
									type: 'string',
								},
								createdAt: {
									description: 'ISO 8601 in UTC with milliseconds',
									type: 'string',
								},
								id: { description: 'Entry id', type: 'string' },
								moduleId: {
									description: 'The app',
									nullable: true,
									type: 'string',
								},
								objectKind: {
									description:
										'The kind of object, such as Table, Member or Role',
									nullable: true,
									type: 'string',
								},
								occurredAt: {
									description:
										'When the change happened (ISO 8601 in UTC with milliseconds), null where it is the same as `createdAt`',
									nullable: true,
									type: 'string',
								},
								rowId: {
									description: 'The record as a decimal string',
									nullable: true,
									type: 'string',
								},
								source: {
									description: 'user, agent or system',
									nullable: true,
									type: 'string',
								},
								tableId: {
									description:
										'The table, or the id of the object that changed',
									type: 'string',
								},
								userId: {
									description: 'The user the entry is stored for',
									type: 'string',
								},
							},
						},
						kind: {
							description: 'What changed',
							enum: ['data', 'rights', 'schema'],
							type: 'string',
						},
						moduleId: {
							description: 'The app',
							nullable: true,
							type: 'string',
						},
						occurredAt: {
							description:
								'When the change happened (ISO 8601), the same as `createdAt` unless the entry was stored later',
							type: 'string',
						},
						prevHash: {
							description: 'The `hash` of the entry before this one',
							nullable: true,
							type: 'string',
						},
						rowId: {
							description: 'The record, for a data change',
							nullable: true,
							anyOf: [{ type: 'number' }, { type: 'string' }],
						},
						source: {
							description: 'user, agent or system',
							nullable: true,
							type: 'string',
						},
						tableId: {
							description:
								'The table, or the id of the object a schema or rights change is about',
							type: 'string',
						},
						target: {
							nullable: true,
							description: 'The member a rights change is about',
							required: ['email', 'id', 'name'],
							type: 'object',
							properties: {
								email: {
									description: 'Email at the time of the change',
									type: 'string',
								},
								id: { description: 'User id', type: 'string' },
								name: {
									description:
										'Display name at the time of the change, can be empty',
									type: 'string',
								},
							},
						},
					},
				},
			},
			page_info: {
				type: 'object',
				properties: {
					has_more: {
						description: 'Whether more records are available',
						type: 'boolean',
					},
					limit: { description: 'Maximum records per page', type: 'number' },
					next_cursor: {
						description: 'Pass as `cursor` for the next page. Null at the end',
						nullable: true,
						type: 'string',
					},
				},
			},
		},
	}),
	ImportCSVResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					rowsImported: {
						description: 'Number of rows successfully imported',
						type: 'number',
					},
					rowsSkipped: {
						description:
							'Number of rows skipped (for update mode when no match is found)',
						type: 'number',
					},
					rowsUpdated: {
						description: 'Number of existing rows updated',
						type: 'number',
					},
				},
			},
		},
	}),
	ListScriptRunEventsResponseDto: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'array',
				items: {
					required: ['at', 'payload', 'type'],
					type: 'object',
					properties: {
						at: { type: 'string' },
						payload: {
							description: 'Ids, counts and durations only',
							additionalProperties: {
								anyOf: [{ type: 'string' }, { type: 'number' }],
							},
							type: 'object',
						},
						type: { type: 'string' },
					},
				},
			},
		},
	}),
	ListScriptRunsResponseDto: () => ({
		required: ['data', 'page_info'],
		type: 'object',
		properties: {
			data: {
				type: 'array',
				items: {
					required: ['createdAt', 'id', 'status', 'title'],
					type: 'object',
					properties: {
						createdAt: { type: 'string' },
						createdBy: {
							description: 'User who started the run',
							type: 'string',
						},
						endedAt: {
							description:
								'Set once the run is no longer queued, running or paused',
							type: 'string',
						},
						error: {
							required: ['code', 'message'],
							type: 'object',
							properties: {
								code: { type: 'string' },
								message: { type: 'string' },
							},
						},
						id: { type: 'string' },
						source: {
							description: 'Absent on runs recorded before it was kept',
							required: ['kind'],
							type: 'object',
							properties: {
								client: {
									description: 'How the start reached the server',
									enum: ['api', 'deferred', 'trigger', 'web'],
									type: 'string',
								},
								componentId: {
									description: 'The button that started the run',
									type: 'string',
								},
								fieldId: {
									description:
										'The field whose trigger started or queued the run',
									type: 'string',
								},
								formId: {
									description: 'The record form the button sat on',
									type: 'string',
								},
								keyName: {
									description:
										'Name of the API key or agent that started the run',
									type: 'string',
								},
								kind: {
									enum: ['api', 'button', 'deferred', 'script', 'trigger'],
									type: 'string',
								},
								moduleId: { type: 'string' },
								pageId: {
									description: 'The page the button sat on',
									type: 'string',
								},
								parentRunId: {
									description: 'The run whose script queued this one',
									type: 'string',
								},
								rowId: { anyOf: [{ type: 'number' }, { type: 'string' }] },
								tableId: { type: 'string' },
								trigger: {
									enum: ['create', 'delete', 'field', 'update'],
									type: 'string',
								},
								viewId: {
									description: 'The table view the person came from',
									type: 'string',
								},
							},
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
						},
						title: { type: 'string' },
					},
				},
			},
			page_info: {
				type: 'object',
				properties: {
					has_more: { type: 'boolean' },
					limit: { type: 'number' },
					next_before: {
						description: 'Pass as `before` to get the next page',
						nullable: true,
						type: 'string',
					},
				},
			},
		},
	}),
	ModuleDefinitionResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				additionalProperties: {},
				type: 'object',
				properties: {
					capabilities: {
						description: 'Features the module uses',
						type: 'array',
						items: {
							enum: [
								'ai',
								'connections',
								'cross-module-access',
								'custom-widget',
								'dynamic-html',
								'email',
								'geocoding',
								'http',
								'scripts',
							],
							type: 'string',
						},
					},
					checksum: {
						description:
							'Hash of the definition as exported. Not checked on apply',
						type: 'string',
					},
					formatVersion: { enum: [1], type: 'number' },
					objects: {
						description:
							'Every object of the module, with the module id replaced by a placeholder',
						type: 'array',
						items: {
							required: ['id', 'kind'],
							additionalProperties: {},
							type: 'object',
							properties: { id: { type: 'string' }, kind: { type: 'string' } },
						},
					},
					requiredConnections: {
						description: 'Connection names the scripts expect',
						type: 'array',
						items: { type: 'string' },
					},
					roles: {
						description: 'Custom roles the objects reference as @role:<name>',
						type: 'array',
						items: {
							required: ['alias', 'name'],
							additionalProperties: {},
							type: 'object',
							properties: {
								alias: { type: 'string' },
								name: { type: 'string' },
							},
						},
					},
				},
			},
		},
	}),
	ModuleLabelsResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					fields: {
						description: 'Fields whose labels were updated',
						type: 'array',
						items: {
							required: ['name', 'type'],
							type: 'object',
							properties: {
								binding: {
									description:
										'Read-only: internal binding reference, format not yet specified',
									type: 'string',
								},
								canRead: {
									description:
										'Script expression gating field-level read access',
									type: 'string',
								},
								canWrite: {
									description:
										'Script expression gating field-level write access',
									type: 'string',
								},
								defaultValue: {
									description:
										'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
									anyOf: [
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
										{
											nullable: true,
											anyOf: [
												{ type: 'boolean' },
												{ type: 'number' },
												{ type: 'string' },
											],
										},
										{ type: 'array', items: { type: 'string' } },
									],
								},
								expression: {
									description: 'Expression (for function type)',
									type: 'string',
								},
								index: { description: 'Field is indexed', type: 'boolean' },
								isAnniversary: {
									description:
										'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
									type: 'boolean',
								},
								labels: {
									description: 'Field labels (localized)',
									additionalProperties: { type: 'string' },
									type: 'object',
								},
								name: { description: 'Field name', type: 'string' },
								onUpdate: {
									description:
										'Script expression run as a row trigger when the field value changes',
									type: 'string',
								},
								optionColor: {
									description: 'Color expression for dchoice/dmulti fields',
									type: 'string',
								},
								optionIcon: {
									description: 'Icon expression for dchoice/dmulti fields',
									type: 'string',
								},
								optionName: {
									description:
										'Display name expression for dchoice/dmulti fields',
									type: 'string',
								},
								options: {
									description:
										'Options array for choice/multi fields, or selection expression for dchoice/dmulti fields',
									anyOf: [
										{
											type: 'array',
											items: {
												required: ['id', 'label', 'order'],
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
															'Option id, a string the caller can set and change',
														type: 'string',
													},
													label: {
														description: 'Option text in the default language',
														type: 'string',
													},
													labels: {
														description: 'Option text per language',
														additionalProperties: { type: 'string' },
														type: 'object',
													},
													order: {
														description: 'Option display order',
														type: 'number',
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
								readRoles: {
									description: 'Roles allowed to read the field',
									type: 'array',
									items: { type: 'string' },
								},
								refTableName: {
									description: 'Reference table name',
									type: 'string',
								},
								required: { description: 'Field is required', type: 'boolean' },
								search: { description: 'Field is searchable', type: 'boolean' },
								syncedFrom: {
									description:
										'Source column this field syncs from. Read-only unless the table has two-way sync with updates enabled, in which case every synced field except the key column is writable.',
									type: 'string',
								},
								type: {
									description: 'Field type',
									enum: [
										'any',
										'appointment',
										'boolean',
										'choice',
										'color',
										'date',
										'dchoice',
										'dmulti',
										'file',
										'function',
										'html',
										'icon',
										'lambda',
										'multi',
										'number',
										'react',
										'reference',
										'reverse',
										'rowId',
										'string',
										'styled',
										'time',
										'timeinterval',
										'timestamp',
										'unknown',
										'user',
										'void',
									],
									type: 'string',
								},
								unique: { description: 'Field is unique', type: 'boolean' },
								variant: {
									description: 'Field variant (for string type)',
									type: 'string',
								},
								writeRoles: {
									description: 'Roles allowed to write to the field',
									type: 'array',
									items: { type: 'string' },
								},
							},
						},
					},
					module: {
						description: 'The module, with its updated labels if any',
						required: ['name'],
						type: 'object',
						properties: {
							afterOpen: {
								description:
									'Script expression run in the browser each time the app is opened',
								type: 'string',
							},
							components: {
								description: 'Module components (pages, containers, widgets)',
								type: 'array',
								items: {
									required: ['id', 'type'],
									type: 'object',
									properties: {
										afterHide: {
											description:
												'Container directly under Tabs: script run when this tab stops being shown',
											type: 'string',
										},
										aggregation: {
											description: 'MetricCard: aggregation function',
											enum: ['avg', 'count', 'max', 'median', 'min', 'sum'],
											type: 'string',
										},
										annualRecurring: {
											description:
												'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
											type: 'boolean',
										},
										arrangement: {
											description: 'Page/Container: layout direction',
											enum: ['grid', 'ltr', 'row', 'ttb'],
											type: 'string',
										},
										background: {
											description: 'Container/Page/Text: background',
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
												'Container directly under Tabs: script run when this tab is shown',
											type: 'string',
										},
										border: {
											description: 'Container: border',
											anyOf: [
												{
													required: ['style', 'width'],
													type: 'object',
													properties: {
														color: { type: 'string' },
														style: {
															enum: [
																'dashed',
																'dotted',
																'double',
																'none',
																'solid',
															],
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
										calendarType: {
											description: 'Calendar: display type',
											type: 'string',
										},
										cardBorder: {
											description:
												'Kanban: card border CSS shorthand, Normal mode only',
											type: 'string',
										},
										cardFont: {
											description:
												'Kanban: card font style tokens, Normal mode only',
											type: 'string',
										},
										cardPadding: {
											description:
												'Kanban: card padding in px, Normal mode only',
											type: 'number',
										},
										cardRadius: {
											description:
												'Kanban: card corner radius in px, Normal mode only',
											type: 'number',
										},
										chartConfig: {
											description: 'Chart: chart type, axes and data series',
											required: ['chartType', 'dataSets', 'xAxis'],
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
																description:
																	'Field name this series reads from',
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
													description:
														'Value axis grid lines, unset means shown',
													type: 'boolean',
												},
												labelPosition: {
													enum: [
														'bottom',
														'center',
														'inside',
														'outside',
														'top',
													],
													type: 'string',
												},
												legend: {
													type: 'object',
													properties: { show: { type: 'boolean' } },
												},
												limit: {
													description:
														'ranking only: how many categories it shows',
													minimum: 1,
													maximum: 20,
													type: 'integer',
												},
												orientation: {
													enum: ['horizontal', 'vertical'],
													type: 'string',
												},
												radarShape: {
													description: 'radar only: the grid shape',
													enum: ['circle', 'polygon'],
													type: 'string',
												},
												seriesAxis: {
													description:
														'heatmap rows, sankey targets, optional area split',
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
													enum: [
														'default',
														'half_donut',
														'pad_angle',
														'rounded_corner',
													],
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
											description:
												'Text: text color (hex string). Button: theme color name',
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
										colorFieldName: {
											description: 'Map: marker color field name',
											type: 'string',
										},
										constraints: {
											description:
												'FieldComponent: script limiting which records a reference can link to, needs schema:manage-permissions',
											type: 'string',
										},
										content: {
											description:
												'Text: content, localized or a script expression',
											anyOf: [
												{
													additionalProperties: { type: 'string' },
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
										customStyle: {
											description:
												'Text: full custom style config, opaque, used only when quickStyle is "custom"',
											additionalProperties: {},
											type: 'object',
										},
										dataPoint: {
											description:
												"'conditional' replaces table/filter/… with the `value` script",
											enum: ['conditional', 'normal'],
											type: 'string',
										},
										defaultValue: {
											description:
												'InputComponent: initial value, or { $nx: <script> }',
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
											description:
												'Button/FieldComponent: disable the control, a boolean or a script',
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
											description:
												'MetricCard: display formatting and trend configuration',
											required: ['color', 'format', 'trend'],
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
														customPeriodEnd: {
															description:
																'ISO date (YYYY-MM-DD), for period "custom"',
															type: 'string',
														},
														customPeriodStart: {
															description:
																'ISO date (YYYY-MM-DD), for period "custom"',
															type: 'string',
														},
														format: {
															enum: ['absolute', 'percentage'],
															type: 'string',
														},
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
														positiveDirection: {
															enum: ['down', 'up'],
															type: 'string',
														},
													},
												},
											},
										},
										displayAs: {
											description:
												'FieldComponent: how a yes/no field is shown',
											type: 'string',
										},
										expression: {
											description:
												'DynamicHTMLComponent: script returning the HTML to render',
											type: 'string',
										},
										fieldIdDataPoint: {
											description:
												"MetricCard: 'conditional' replaces table/filter/fieldName/aggregation with fieldIdValue",
											enum: ['conditional', 'normal'],
											type: 'string',
										},
										fieldIdValue: {
											description:
												'MetricCard: whole-dataset script producing the final number when fieldIdDataPoint is conditional',
											type: 'string',
										},
										fieldName: {
											description:
												'MetricCard/Calendar/Map: primary bound field name',
											type: 'string',
										},
										filter: {
											description: 'MetricCard/Chart: stored filter conditions',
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
										flex: {
											description: 'Container: flex sizing',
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
											description:
												'Gantt: which fields the bars/milestones/dependencies read from',
											type: 'object',
											properties: {
												baselineEndFieldName: {
													description:
														'Planned end field, rendered as a ghost bar',
													nullable: true,
													type: 'string',
												},
												baselineStartFieldName: {
													description:
														'Planned start field, rendered as a ghost bar',
													nullable: true,
													type: 'string',
												},
												dependencyDirection: {
													enum: ['predecessor', 'successor'],
													type: 'string',
												},
												dependencyFieldName: {
													description:
														'A reference field pointing back at this table',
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
												titleColumnFieldName: {
													nullable: true,
													type: 'string',
												},
												titleColumnWidth: { type: 'number' },
											},
										},
										gap: {
											description: 'Page/Container: gap between children',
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
										globalFilterBinding: {
											description:
												'MetricCard: field names this card reacts to for global page filters',
											type: 'array',
											items: { type: 'string' },
										},
										gridPreset: {
											description: 'Container: grid layout preset',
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
										groupByFieldName: {
											description: 'Kanban: lane grouping field name',
											type: 'string',
										},
										height: { description: 'Component height', type: 'number' },
										icon: {
											description: 'Page: icon',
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
										iconLeft: {
											description:
												'Button/FieldComponent: icon before the label',
											anyOf: [
												{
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
											description:
												'Button/FieldComponent: icon after the label',
											anyOf: [
												{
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
										id: { description: 'Component id', type: 'string' },
										imagePosition: {
											description:
												'Kanban: card image crop/anchor, Normal mode only',
											type: 'object',
											properties: {
												position: { type: 'string' },
												size: { type: 'string' },
											},
										},
										initialView: {
											description:
												'Map: what the viewport is anchored to when the map opens; fit-markers when unset',
											enum: ['fit-markers', 'current-location'],
											type: 'string',
										},
										isCompact: {
											description: 'Accordion: compact sections',
											type: 'boolean',
										},
										isHidden: {
											description: 'Page: hide from navigation',
											type: 'boolean',
										},
										isMarkdownEnabled: {
											description:
												'FieldComponent: render a rich text field as markdown',
											type: 'boolean',
										},
										isSpreadsheetMode: {
											description:
												'Table/FieldComponent: spreadsheet-style editing',
											type: 'boolean',
										},
										labelPosition: {
											description:
												'FieldComponent: top, left, inside or hidden',
											type: 'string',
										},
										labels: {
											description: 'Component labels (localized)',
											additionalProperties: { type: 'string' },
											type: 'object',
										},
										mapTypeId: {
											description: 'Map: base layer type',
											type: 'string',
										},
										margin: {
											description: 'Container: margin',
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
										name: { description: 'Component name', type: 'string' },
										onChange: {
											description:
												'Tabs/FieldComponent: script run when the value changes',
											type: 'string',
										},
										onClick: {
											description: 'Button: script run on click',
											type: 'string',
										},
										order: {
											description: 'Component display order',
											type: 'number',
										},
										overflow: {
											description: 'Container: overflow behavior',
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
											description: 'Page/Container: padding',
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
												'Parent component id (forms the component tree)',
											type: 'string',
										},
										placeholder: {
											description:
												'FieldComponent: placeholder, localized, plain or a script',
											anyOf: [
												{
													additionalProperties: { type: 'string' },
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
											description: 'Text: style preset',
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
											description: 'Container/Text: corner radius',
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
											description: 'InputComponent: how long the value is kept',
											enum: ['localStorage', 'memory', 'url'],
											type: 'string',
										},
										shadow: {
											description: 'Container: shadow',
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
										shadowDom: {
											description:
												'DynamicHTMLComponent: render inside a shadow DOM',
											type: 'boolean',
										},
										showAs: {
											description:
												'FieldComponent: how the value is shown. Values depend on the field type: popup, combobox, radio, table, … on choice and relation fields; auto (preview for an image, thumbnail for other files), preview or thumbnail on file fields',
											type: 'string',
										},
										showBulkActions: {
											description: 'Table/FieldComponent: show bulk actions',
											type: 'boolean',
										},
										showCalendarType: {
											description: 'Calendar: show the calendar type switcher',
											type: 'boolean',
										},
										showCreateButton: {
											description: 'Table: show the create-record button',
											type: 'boolean',
										},
										showCreateRow: {
											description: 'Table: show the inline create row',
											type: 'boolean',
										},
										showDataAs: {
											description:
												'FieldComponent: script formatting a linked record',
											type: 'string',
										},
										showEmptyLane: {
											description: 'Kanban: show lanes with no cards',
											type: 'boolean',
										},
										showLinkExistingRecord: {
											description:
												'FieldComponent: offer linking an existing record',
											type: 'boolean',
										},
										showMetadata: {
											description: 'FieldComponent: show file metadata',
											type: 'boolean',
										},
										showOutlines: {
											description: 'Page: show layout outlines in the editor',
											type: 'boolean',
										},
										showSearchField: {
											description:
												'Table/Kanban/Gantt/Calendar/Map: show the search field',
											type: 'boolean',
										},
										showTimeScaleSelector: {
											description: 'Gantt: let the viewer switch time scale',
											type: 'boolean',
										},
										showTitle: {
											description: 'Table: show the table title',
											type: 'boolean',
										},
										size: {
											description: 'Button: sm, md or lg',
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
										tableName: {
											description:
												'Table this component reads from (Chart/Table/Kanban/Gantt/Calendar/Map/MetricCard)',
											type: 'string',
										},
										textAlign: {
											description: 'Text: alignment',
											enum: ['text-center', 'text-left', 'text-right'],
											type: 'string',
										},
										titleFieldName: {
											description: 'Map: marker title field name',
											type: 'string',
										},
										tooltip: {
											description: 'FieldComponent: tooltip text',
											type: 'string',
										},
										type: {
											description:
												'Component type (e.g. Container, Button, Text, Page), the property the create and update routes and the module definition take',
											type: 'string',
										},
										value: {
											description:
												'Script used instead of table/filter/… when dataPoint is conditional',
											type: 'string',
										},
										valueSpec: {
											description:
												'InputComponent: the type of the value, shaped like a field type, a reference has refTableName',
											required: ['type'],
											additionalProperties: {},
											type: 'object',
											properties: { type: { type: 'string' } },
										},
										valueType: {
											description:
												'InputComponent: legacy value type, valueSpec wins where both are set',
											type: 'string',
										},
										variant: {
											description:
												'Button/Accordion/Tabs: visual variant, InputComponent: text, email, phone, url, ...',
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
										view: {
											description:
												'Table/MetricCard/Kanban/Gantt/Calendar/Map: columns/filter/groupBy/sort configuration',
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
																			description:
																				'Background color (hex string)',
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
															width: {
																description: 'Column width',
																type: 'number',
															},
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
															bold: {
																description: 'Bold text',
																type: 'boolean',
															},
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
																	icon: {
																		description: 'Icon name',
																		type: 'string',
																	},
																},
															},
															id: {
																description: 'Stable rule id',
																type: 'string',
															},
															italic: {
																description: 'Italic text',
																type: 'boolean',
															},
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
															field: {
																description: 'Field name',
																type: 'string',
															},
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
														fieldName: {
															description: 'Field name',
															type: 'string',
														},
													},
												},
											},
										},
										visible: {
											description:
												'Conditional visibility logic: a boolean, or a script expression (as { $nx: <script> }) evaluated at render time',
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
												'CustomWidget: folder name under the module widgets directory, see /modules/{moduleName}/widgets',
											type: 'string',
										},
										widgetProps: {
											description:
												'CustomWidget: property values, each static or a script expression (as { $nx: <script> })',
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
										width: {
											description:
												'Component width: number = legacy px, string = percentage e.g. "50%"',
											anyOf: [{ type: 'number' }, { type: 'string' }],
										},
									},
								},
							},
							hideNavigation: {
								description: 'Hide module from navigation',
								type: 'boolean',
							},
							icon: {
								description: 'Module icon',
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
							isHidden: { description: 'Hide module', type: 'boolean' },
							labels: {
								description: 'Module labels (localized)',
								additionalProperties: { type: 'string' },
								type: 'object',
							},
							moduleId: {
								description:
									'Module id, as used in app links and the Custom App deploy routes',
								type: 'string',
							},
							name: { type: 'string' },
							openRoles: {
								description: 'Module open roles',
								type: 'array',
								items: { type: 'string' },
							},
							tables: {
								type: 'array',
								items: {
									required: ['name'],
									type: 'object',
									properties: {
										canCreate: {
											description: 'Script expression gating record creation',
											type: 'string',
										},
										canDelete: {
											description: 'Script expression gating record deletion',
											type: 'string',
										},
										canRead: {
											description:
												'Script expression gating record read access',
											type: 'string',
										},
										canWrite: {
											description:
												'Script expression gating record write access',
											type: 'string',
										},
										createRoles: {
											description: 'Roles allowed to create records',
											type: 'array',
											items: { type: 'string' },
										},
										deleteRoles: {
											description: 'Roles allowed to delete records',
											type: 'array',
											items: { type: 'string' },
										},
										fields: {
											type: 'array',
											items: {
												required: ['name', 'type'],
												type: 'object',
												properties: {
													binding: {
														description:
															'Read-only: internal binding reference, format not yet specified',
														type: 'string',
													},
													canRead: {
														description:
															'Script expression gating field-level read access',
														type: 'string',
													},
													canWrite: {
														description:
															'Script expression gating field-level write access',
														type: 'string',
													},
													defaultValue: {
														description:
															'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
														anyOf: [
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
															{
																nullable: true,
																anyOf: [
																	{ type: 'boolean' },
																	{ type: 'number' },
																	{ type: 'string' },
																],
															},
															{ type: 'array', items: { type: 'string' } },
														],
													},
													expression: {
														description: 'Expression (for function type)',
														type: 'string',
													},
													index: {
														description: 'Field is indexed',
														type: 'boolean',
													},
													isAnniversary: {
														description:
															'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
														type: 'boolean',
													},
													labels: {
														description: 'Field labels (localized)',
														additionalProperties: { type: 'string' },
														type: 'object',
													},
													name: { description: 'Field name', type: 'string' },
													onUpdate: {
														description:
															'Script expression run as a row trigger when the field value changes',
														type: 'string',
													},
													optionColor: {
														description:
															'Color expression for dchoice/dmulti fields',
														type: 'string',
													},
													optionIcon: {
														description:
															'Icon expression for dchoice/dmulti fields',
														type: 'string',
													},
													optionName: {
														description:
															'Display name expression for dchoice/dmulti fields',
														type: 'string',
													},
													options: {
														description:
															'Options array for choice/multi fields, or selection expression for dchoice/dmulti fields',
														anyOf: [
															{
																type: 'array',
																items: {
																	required: ['id', 'label', 'order'],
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
																				'Option id, a string the caller can set and change',
																			type: 'string',
																		},
																		label: {
																			description:
																				'Option text in the default language',
																			type: 'string',
																		},
																		labels: {
																			description: 'Option text per language',
																			additionalProperties: { type: 'string' },
																			type: 'object',
																		},
																		order: {
																			description: 'Option display order',
																			type: 'number',
																		},
																		textColor: {
																			description:
																				'Option text color (hex string)',
																			type: 'string',
																		},
																	},
																},
															},
															{ type: 'string' },
														],
													},
													readRoles: {
														description: 'Roles allowed to read the field',
														type: 'array',
														items: { type: 'string' },
													},
													refTableName: {
														description: 'Reference table name',
														type: 'string',
													},
													required: {
														description: 'Field is required',
														type: 'boolean',
													},
													search: {
														description: 'Field is searchable',
														type: 'boolean',
													},
													syncedFrom: {
														description:
															'Source column this field syncs from. Read-only unless the table has two-way sync with updates enabled, in which case every synced field except the key column is writable.',
														type: 'string',
													},
													type: {
														description: 'Field type',
														enum: [
															'any',
															'appointment',
															'boolean',
															'choice',
															'color',
															'date',
															'dchoice',
															'dmulti',
															'file',
															'function',
															'html',
															'icon',
															'lambda',
															'multi',
															'number',
															'react',
															'reference',
															'reverse',
															'rowId',
															'string',
															'styled',
															'time',
															'timeinterval',
															'timestamp',
															'unknown',
															'user',
															'void',
														],
														type: 'string',
													},
													unique: {
														description: 'Field is unique',
														type: 'boolean',
													},
													variant: {
														description: 'Field variant (for string type)',
														type: 'string',
													},
													writeRoles: {
														description: 'Roles allowed to write to the field',
														type: 'array',
														items: { type: 'string' },
													},
												},
											},
										},
										hasFiles: {
											description: 'Enable files for the table',
											type: 'boolean',
										},
										hasGlobalSearch: {
											description: 'Enable global search for the table',
											type: 'boolean',
										},
										hasHistory: {
											description: 'Enable history for the table',
											type: 'boolean',
										},
										icon: {
											description: 'Table icon',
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
										isEmailLinkingEnabled: {
											description: 'Enable email linking for the table',
											type: 'boolean',
										},
										isHidden: {
											description: 'Hide the table',
											type: 'boolean',
										},
										labels: {
											description: 'Table labels (localized)',
											additionalProperties: { type: 'string' },
											type: 'object',
										},
										name: { type: 'string' },
										onCreate: {
											description:
												'Script expression run as a trigger after a record is created',
											type: 'string',
										},
										onDelete: {
											description:
												'Script expression run as a trigger when a record is deleted',
											type: 'string',
										},
										onUpdate: {
											description:
												'Script expression run as a trigger after a record is updated',
											type: 'string',
										},
										readRoles: {
											description: 'Roles allowed to read records',
											type: 'array',
											items: { type: 'string' },
										},
										writeRoles: {
											description: 'Roles allowed to update records',
											type: 'array',
											items: { type: 'string' },
										},
									},
								},
							},
						},
					},
					tables: {
						description: 'Tables whose labels were updated',
						type: 'array',
						items: {
							required: ['name'],
							type: 'object',
							properties: {
								canCreate: {
									description: 'Script expression gating record creation',
									type: 'string',
								},
								canDelete: {
									description: 'Script expression gating record deletion',
									type: 'string',
								},
								canRead: {
									description: 'Script expression gating record read access',
									type: 'string',
								},
								canWrite: {
									description: 'Script expression gating record write access',
									type: 'string',
								},
								createRoles: {
									description: 'Roles allowed to create records',
									type: 'array',
									items: { type: 'string' },
								},
								deleteRoles: {
									description: 'Roles allowed to delete records',
									type: 'array',
									items: { type: 'string' },
								},
								fields: {
									type: 'array',
									items: {
										required: ['name', 'type'],
										type: 'object',
										properties: {
											binding: {
												description:
													'Read-only: internal binding reference, format not yet specified',
												type: 'string',
											},
											canRead: {
												description:
													'Script expression gating field-level read access',
												type: 'string',
											},
											canWrite: {
												description:
													'Script expression gating field-level write access',
												type: 'string',
											},
											defaultValue: {
												description:
													'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
												anyOf: [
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
													{
														nullable: true,
														anyOf: [
															{ type: 'boolean' },
															{ type: 'number' },
															{ type: 'string' },
														],
													},
													{ type: 'array', items: { type: 'string' } },
												],
											},
											expression: {
												description: 'Expression (for function type)',
												type: 'string',
											},
											index: {
												description: 'Field is indexed',
												type: 'boolean',
											},
											isAnniversary: {
												description:
													'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
												type: 'boolean',
											},
											labels: {
												description: 'Field labels (localized)',
												additionalProperties: { type: 'string' },
												type: 'object',
											},
											name: { description: 'Field name', type: 'string' },
											onUpdate: {
												description:
													'Script expression run as a row trigger when the field value changes',
												type: 'string',
											},
											optionColor: {
												description:
													'Color expression for dchoice/dmulti fields',
												type: 'string',
											},
											optionIcon: {
												description:
													'Icon expression for dchoice/dmulti fields',
												type: 'string',
											},
											optionName: {
												description:
													'Display name expression for dchoice/dmulti fields',
												type: 'string',
											},
											options: {
												description:
													'Options array for choice/multi fields, or selection expression for dchoice/dmulti fields',
												anyOf: [
													{
														type: 'array',
														items: {
															required: ['id', 'label', 'order'],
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
																		'Option id, a string the caller can set and change',
																	type: 'string',
																},
																label: {
																	description:
																		'Option text in the default language',
																	type: 'string',
																},
																labels: {
																	description: 'Option text per language',
																	additionalProperties: { type: 'string' },
																	type: 'object',
																},
																order: {
																	description: 'Option display order',
																	type: 'number',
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
											readRoles: {
												description: 'Roles allowed to read the field',
												type: 'array',
												items: { type: 'string' },
											},
											refTableName: {
												description: 'Reference table name',
												type: 'string',
											},
											required: {
												description: 'Field is required',
												type: 'boolean',
											},
											search: {
												description: 'Field is searchable',
												type: 'boolean',
											},
											syncedFrom: {
												description:
													'Source column this field syncs from. Read-only unless the table has two-way sync with updates enabled, in which case every synced field except the key column is writable.',
												type: 'string',
											},
											type: {
												description: 'Field type',
												enum: [
													'any',
													'appointment',
													'boolean',
													'choice',
													'color',
													'date',
													'dchoice',
													'dmulti',
													'file',
													'function',
													'html',
													'icon',
													'lambda',
													'multi',
													'number',
													'react',
													'reference',
													'reverse',
													'rowId',
													'string',
													'styled',
													'time',
													'timeinterval',
													'timestamp',
													'unknown',
													'user',
													'void',
												],
												type: 'string',
											},
											unique: {
												description: 'Field is unique',
												type: 'boolean',
											},
											variant: {
												description: 'Field variant (for string type)',
												type: 'string',
											},
											writeRoles: {
												description: 'Roles allowed to write to the field',
												type: 'array',
												items: { type: 'string' },
											},
										},
									},
								},
								hasFiles: {
									description: 'Enable files for the table',
									type: 'boolean',
								},
								hasGlobalSearch: {
									description: 'Enable global search for the table',
									type: 'boolean',
								},
								hasHistory: {
									description: 'Enable history for the table',
									type: 'boolean',
								},
								icon: {
									description: 'Table icon',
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
								isEmailLinkingEnabled: {
									description: 'Enable email linking for the table',
									type: 'boolean',
								},
								isHidden: { description: 'Hide the table', type: 'boolean' },
								labels: {
									description: 'Table labels (localized)',
									additionalProperties: { type: 'string' },
									type: 'object',
								},
								name: { type: 'string' },
								onCreate: {
									description:
										'Script expression run as a trigger after a record is created',
									type: 'string',
								},
								onDelete: {
									description:
										'Script expression run as a trigger when a record is deleted',
									type: 'string',
								},
								onUpdate: {
									description:
										'Script expression run as a trigger after a record is updated',
									type: 'string',
								},
								readRoles: {
									description: 'Roles allowed to read records',
									type: 'array',
									items: { type: 'string' },
								},
								writeRoles: {
									description: 'Roles allowed to update records',
									type: 'array',
									items: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	ModuleResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Module details',
				type: 'object',
				properties: {
					afterOpen: {
						description:
							'Script expression run in the browser each time the app is opened',
						type: 'string',
					},
					components: {
						description: 'Module components (pages, containers, widgets)',
						type: 'array',
						items: {
							required: ['id', 'type'],
							type: 'object',
							properties: {
								afterHide: {
									description:
										'Container directly under Tabs: script run when this tab stops being shown',
									type: 'string',
								},
								aggregation: {
									description: 'MetricCard: aggregation function',
									enum: ['avg', 'count', 'max', 'median', 'min', 'sum'],
									type: 'string',
								},
								annualRecurring: {
									description:
										'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
									type: 'boolean',
								},
								arrangement: {
									description: 'Page/Container: layout direction',
									enum: ['grid', 'ltr', 'row', 'ttb'],
									type: 'string',
								},
								background: {
									description: 'Container/Page/Text: background',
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
										'Container directly under Tabs: script run when this tab is shown',
									type: 'string',
								},
								border: {
									description: 'Container: border',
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
								calendarType: {
									description: 'Calendar: display type',
									type: 'string',
								},
								cardBorder: {
									description:
										'Kanban: card border CSS shorthand, Normal mode only',
									type: 'string',
								},
								cardFont: {
									description:
										'Kanban: card font style tokens, Normal mode only',
									type: 'string',
								},
								cardPadding: {
									description: 'Kanban: card padding in px, Normal mode only',
									type: 'number',
								},
								cardRadius: {
									description:
										'Kanban: card corner radius in px, Normal mode only',
									type: 'number',
								},
								chartConfig: {
									description: 'Chart: chart type, axes and data series',
									required: ['chartType', 'dataSets', 'xAxis'],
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
										orientation: {
											enum: ['horizontal', 'vertical'],
											type: 'string',
										},
										radarShape: {
											description: 'radar only: the grid shape',
											enum: ['circle', 'polygon'],
											type: 'string',
										},
										seriesAxis: {
											description:
												'heatmap rows, sankey targets, optional area split',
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
											enum: [
												'default',
												'half_donut',
												'pad_angle',
												'rounded_corner',
											],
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
									description:
										'Text: text color (hex string). Button: theme color name',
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
								colorFieldName: {
									description: 'Map: marker color field name',
									type: 'string',
								},
								constraints: {
									description:
										'FieldComponent: script limiting which records a reference can link to, needs schema:manage-permissions',
									type: 'string',
								},
								content: {
									description:
										'Text: content, localized or a script expression',
									anyOf: [
										{
											additionalProperties: { type: 'string' },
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
								customStyle: {
									description:
										'Text: full custom style config, opaque, used only when quickStyle is "custom"',
									additionalProperties: {},
									type: 'object',
								},
								dataPoint: {
									description:
										"'conditional' replaces table/filter/… with the `value` script",
									enum: ['conditional', 'normal'],
									type: 'string',
								},
								defaultValue: {
									description:
										'InputComponent: initial value, or { $nx: <script> }',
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
									description:
										'Button/FieldComponent: disable the control, a boolean or a script',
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
									description:
										'MetricCard: display formatting and trend configuration',
									required: ['color', 'format', 'trend'],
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
												customPeriodEnd: {
													description:
														'ISO date (YYYY-MM-DD), for period "custom"',
													type: 'string',
												},
												customPeriodStart: {
													description:
														'ISO date (YYYY-MM-DD), for period "custom"',
													type: 'string',
												},
												format: {
													enum: ['absolute', 'percentage'],
													type: 'string',
												},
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
												positiveDirection: {
													enum: ['down', 'up'],
													type: 'string',
												},
											},
										},
									},
								},
								displayAs: {
									description: 'FieldComponent: how a yes/no field is shown',
									type: 'string',
								},
								expression: {
									description:
										'DynamicHTMLComponent: script returning the HTML to render',
									type: 'string',
								},
								fieldIdDataPoint: {
									description:
										"MetricCard: 'conditional' replaces table/filter/fieldName/aggregation with fieldIdValue",
									enum: ['conditional', 'normal'],
									type: 'string',
								},
								fieldIdValue: {
									description:
										'MetricCard: whole-dataset script producing the final number when fieldIdDataPoint is conditional',
									type: 'string',
								},
								fieldName: {
									description:
										'MetricCard/Calendar/Map: primary bound field name',
									type: 'string',
								},
								filter: {
									description: 'MetricCard/Chart: stored filter conditions',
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
								flex: {
									description: 'Container: flex sizing',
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
									description:
										'Gantt: which fields the bars/milestones/dependencies read from',
									type: 'object',
									properties: {
										baselineEndFieldName: {
											description: 'Planned end field, rendered as a ghost bar',
											nullable: true,
											type: 'string',
										},
										baselineStartFieldName: {
											description:
												'Planned start field, rendered as a ghost bar',
											nullable: true,
											type: 'string',
										},
										dependencyDirection: {
											enum: ['predecessor', 'successor'],
											type: 'string',
										},
										dependencyFieldName: {
											description:
												'A reference field pointing back at this table',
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
									description: 'Page/Container: gap between children',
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
								globalFilterBinding: {
									description:
										'MetricCard: field names this card reacts to for global page filters',
									type: 'array',
									items: { type: 'string' },
								},
								gridPreset: {
									description: 'Container: grid layout preset',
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
								groupByFieldName: {
									description: 'Kanban: lane grouping field name',
									type: 'string',
								},
								height: { description: 'Component height', type: 'number' },
								icon: {
									description: 'Page: icon',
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
								iconLeft: {
									description: 'Button/FieldComponent: icon before the label',
									anyOf: [
										{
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
									description: 'Button/FieldComponent: icon after the label',
									anyOf: [
										{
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
								id: { description: 'Component id', type: 'string' },
								imagePosition: {
									description:
										'Kanban: card image crop/anchor, Normal mode only',
									type: 'object',
									properties: {
										position: { type: 'string' },
										size: { type: 'string' },
									},
								},
								initialView: {
									description:
										'Map: what the viewport is anchored to when the map opens; fit-markers when unset',
									enum: ['fit-markers', 'current-location'],
									type: 'string',
								},
								isCompact: {
									description: 'Accordion: compact sections',
									type: 'boolean',
								},
								isHidden: {
									description: 'Page: hide from navigation',
									type: 'boolean',
								},
								isMarkdownEnabled: {
									description:
										'FieldComponent: render a rich text field as markdown',
									type: 'boolean',
								},
								isSpreadsheetMode: {
									description:
										'Table/FieldComponent: spreadsheet-style editing',
									type: 'boolean',
								},
								labelPosition: {
									description: 'FieldComponent: top, left, inside or hidden',
									type: 'string',
								},
								labels: {
									description: 'Component labels (localized)',
									additionalProperties: { type: 'string' },
									type: 'object',
								},
								mapTypeId: {
									description: 'Map: base layer type',
									type: 'string',
								},
								margin: {
									description: 'Container: margin',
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
								name: { description: 'Component name', type: 'string' },
								onChange: {
									description:
										'Tabs/FieldComponent: script run when the value changes',
									type: 'string',
								},
								onClick: {
									description: 'Button: script run on click',
									type: 'string',
								},
								order: {
									description: 'Component display order',
									type: 'number',
								},
								overflow: {
									description: 'Container: overflow behavior',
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
									description: 'Page/Container: padding',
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
									description: 'Parent component id (forms the component tree)',
									type: 'string',
								},
								placeholder: {
									description:
										'FieldComponent: placeholder, localized, plain or a script',
									anyOf: [
										{
											additionalProperties: { type: 'string' },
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
									description: 'Text: style preset',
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
									description: 'Container/Text: corner radius',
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
									description: 'InputComponent: how long the value is kept',
									enum: ['localStorage', 'memory', 'url'],
									type: 'string',
								},
								shadow: {
									description: 'Container: shadow',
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
								shadowDom: {
									description:
										'DynamicHTMLComponent: render inside a shadow DOM',
									type: 'boolean',
								},
								showAs: {
									description:
										'FieldComponent: how the value is shown. Values depend on the field type: popup, combobox, radio, table, … on choice and relation fields; auto (preview for an image, thumbnail for other files), preview or thumbnail on file fields',
									type: 'string',
								},
								showBulkActions: {
									description: 'Table/FieldComponent: show bulk actions',
									type: 'boolean',
								},
								showCalendarType: {
									description: 'Calendar: show the calendar type switcher',
									type: 'boolean',
								},
								showCreateButton: {
									description: 'Table: show the create-record button',
									type: 'boolean',
								},
								showCreateRow: {
									description: 'Table: show the inline create row',
									type: 'boolean',
								},
								showDataAs: {
									description:
										'FieldComponent: script formatting a linked record',
									type: 'string',
								},
								showEmptyLane: {
									description: 'Kanban: show lanes with no cards',
									type: 'boolean',
								},
								showLinkExistingRecord: {
									description:
										'FieldComponent: offer linking an existing record',
									type: 'boolean',
								},
								showMetadata: {
									description: 'FieldComponent: show file metadata',
									type: 'boolean',
								},
								showOutlines: {
									description: 'Page: show layout outlines in the editor',
									type: 'boolean',
								},
								showSearchField: {
									description:
										'Table/Kanban/Gantt/Calendar/Map: show the search field',
									type: 'boolean',
								},
								showTimeScaleSelector: {
									description: 'Gantt: let the viewer switch time scale',
									type: 'boolean',
								},
								showTitle: {
									description: 'Table: show the table title',
									type: 'boolean',
								},
								size: {
									description: 'Button: sm, md or lg',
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
								tableName: {
									description:
										'Table this component reads from (Chart/Table/Kanban/Gantt/Calendar/Map/MetricCard)',
									type: 'string',
								},
								textAlign: {
									description: 'Text: alignment',
									enum: ['text-center', 'text-left', 'text-right'],
									type: 'string',
								},
								titleFieldName: {
									description: 'Map: marker title field name',
									type: 'string',
								},
								tooltip: {
									description: 'FieldComponent: tooltip text',
									type: 'string',
								},
								type: {
									description:
										'Component type (e.g. Container, Button, Text, Page), the property the create and update routes and the module definition take',
									type: 'string',
								},
								value: {
									description:
										'Script used instead of table/filter/… when dataPoint is conditional',
									type: 'string',
								},
								valueSpec: {
									description:
										'InputComponent: the type of the value, shaped like a field type, a reference has refTableName',
									required: ['type'],
									additionalProperties: {},
									type: 'object',
									properties: { type: { type: 'string' } },
								},
								valueType: {
									description:
										'InputComponent: legacy value type, valueSpec wins where both are set',
									type: 'string',
								},
								variant: {
									description:
										'Button/Accordion/Tabs: visual variant, InputComponent: text, email, phone, url, ...',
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
								view: {
									description:
										'Table/MetricCard/Kanban/Gantt/Calendar/Map: columns/filter/groupBy/sort configuration',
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
													width: {
														description: 'Column width',
														type: 'number',
													},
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
															icon: {
																description: 'Icon name',
																type: 'string',
															},
														},
													},
													id: { description: 'Stable rule id', type: 'string' },
													italic: {
														description: 'Italic text',
														type: 'boolean',
													},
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
												fieldName: {
													description: 'Field name',
													type: 'string',
												},
											},
										},
									},
								},
								visible: {
									description:
										'Conditional visibility logic: a boolean, or a script expression (as { $nx: <script> }) evaluated at render time',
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
										'CustomWidget: folder name under the module widgets directory, see /modules/{moduleName}/widgets',
									type: 'string',
								},
								widgetProps: {
									description:
										'CustomWidget: property values, each static or a script expression (as { $nx: <script> })',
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
								width: {
									description:
										'Component width: number = legacy px, string = percentage e.g. "50%"',
									anyOf: [{ type: 'number' }, { type: 'string' }],
								},
							},
						},
					},
					hideNavigation: {
						description: 'Hide module from navigation',
						type: 'boolean',
					},
					icon: {
						description: 'Module icon',
						required: ['icon'],
						type: 'object',
						properties: {
							color: { description: 'Icon color (hex string)', type: 'string' },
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
					isHidden: { description: 'Hide module', type: 'boolean' },
					labels: {
						description: 'Module labels (localized)',
						additionalProperties: { type: 'string' },
						type: 'object',
					},
					moduleId: {
						description:
							'Module id, as used in app links and the Custom App deploy routes',
						type: 'string',
					},
					name: { type: 'string' },
					openRoles: {
						description: 'Module open roles',
						type: 'array',
						items: { type: 'string' },
					},
					tables: {
						type: 'array',
						items: {
							required: ['name'],
							type: 'object',
							properties: {
								canCreate: {
									description: 'Script expression gating record creation',
									type: 'string',
								},
								canDelete: {
									description: 'Script expression gating record deletion',
									type: 'string',
								},
								canRead: {
									description: 'Script expression gating record read access',
									type: 'string',
								},
								canWrite: {
									description: 'Script expression gating record write access',
									type: 'string',
								},
								createRoles: {
									description: 'Roles allowed to create records',
									type: 'array',
									items: { type: 'string' },
								},
								deleteRoles: {
									description: 'Roles allowed to delete records',
									type: 'array',
									items: { type: 'string' },
								},
								fields: {
									type: 'array',
									items: {
										required: ['name', 'type'],
										type: 'object',
										properties: {
											binding: {
												description:
													'Read-only: internal binding reference, format not yet specified',
												type: 'string',
											},
											canRead: {
												description:
													'Script expression gating field-level read access',
												type: 'string',
											},
											canWrite: {
												description:
													'Script expression gating field-level write access',
												type: 'string',
											},
											defaultValue: {
												description:
													'Default value applied when a record is created: a literal value (an array of option ids for multi/dmulti), or a script expression (as { $nx: <script> }) evaluated at creation time',
												anyOf: [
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
													{
														nullable: true,
														anyOf: [
															{ type: 'boolean' },
															{ type: 'number' },
															{ type: 'string' },
														],
													},
													{ type: 'array', items: { type: 'string' } },
												],
											},
											expression: {
												description: 'Expression (for function type)',
												type: 'string',
											},
											index: {
												description: 'Field is indexed',
												type: 'boolean',
											},
											isAnniversary: {
												description:
													'Date/appointment only: every calendar repeats the records of this field on the same day and month in each year, ignoring the year that is stored',
												type: 'boolean',
											},
											labels: {
												description: 'Field labels (localized)',
												additionalProperties: { type: 'string' },
												type: 'object',
											},
											name: { description: 'Field name', type: 'string' },
											onUpdate: {
												description:
													'Script expression run as a row trigger when the field value changes',
												type: 'string',
											},
											optionColor: {
												description:
													'Color expression for dchoice/dmulti fields',
												type: 'string',
											},
											optionIcon: {
												description:
													'Icon expression for dchoice/dmulti fields',
												type: 'string',
											},
											optionName: {
												description:
													'Display name expression for dchoice/dmulti fields',
												type: 'string',
											},
											options: {
												description:
													'Options array for choice/multi fields, or selection expression for dchoice/dmulti fields',
												anyOf: [
													{
														type: 'array',
														items: {
															required: ['id', 'label', 'order'],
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
																		'Option id, a string the caller can set and change',
																	type: 'string',
																},
																label: {
																	description:
																		'Option text in the default language',
																	type: 'string',
																},
																labels: {
																	description: 'Option text per language',
																	additionalProperties: { type: 'string' },
																	type: 'object',
																},
																order: {
																	description: 'Option display order',
																	type: 'number',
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
											readRoles: {
												description: 'Roles allowed to read the field',
												type: 'array',
												items: { type: 'string' },
											},
											refTableName: {
												description: 'Reference table name',
												type: 'string',
											},
											required: {
												description: 'Field is required',
												type: 'boolean',
											},
											search: {
												description: 'Field is searchable',
												type: 'boolean',
											},
											syncedFrom: {
												description:
													'Source column this field syncs from. Read-only unless the table has two-way sync with updates enabled, in which case every synced field except the key column is writable.',
												type: 'string',
											},
											type: {
												description: 'Field type',
												enum: [
													'any',
													'appointment',
													'boolean',
													'choice',
													'color',
													'date',
													'dchoice',
													'dmulti',
													'file',
													'function',
													'html',
													'icon',
													'lambda',
													'multi',
													'number',
													'react',
													'reference',
													'reverse',
													'rowId',
													'string',
													'styled',
													'time',
													'timeinterval',
													'timestamp',
													'unknown',
													'user',
													'void',
												],
												type: 'string',
											},
											unique: {
												description: 'Field is unique',
												type: 'boolean',
											},
											variant: {
												description: 'Field variant (for string type)',
												type: 'string',
											},
											writeRoles: {
												description: 'Roles allowed to write to the field',
												type: 'array',
												items: { type: 'string' },
											},
										},
									},
								},
								hasFiles: {
									description: 'Enable files for the table',
									type: 'boolean',
								},
								hasGlobalSearch: {
									description: 'Enable global search for the table',
									type: 'boolean',
								},
								hasHistory: {
									description: 'Enable history for the table',
									type: 'boolean',
								},
								icon: {
									description: 'Table icon',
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
								isEmailLinkingEnabled: {
									description: 'Enable email linking for the table',
									type: 'boolean',
								},
								isHidden: { description: 'Hide the table', type: 'boolean' },
								labels: {
									description: 'Table labels (localized)',
									additionalProperties: { type: 'string' },
									type: 'object',
								},
								name: { type: 'string' },
								onCreate: {
									description:
										'Script expression run as a trigger after a record is created',
									type: 'string',
								},
								onDelete: {
									description:
										'Script expression run as a trigger when a record is deleted',
									type: 'string',
								},
								onUpdate: {
									description:
										'Script expression run as a trigger after a record is updated',
									type: 'string',
								},
								readRoles: {
									description: 'Roles allowed to read records',
									type: 'array',
									items: { type: 'string' },
								},
								writeRoles: {
									description: 'Roles allowed to update records',
									type: 'array',
									items: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	ModuleScriptResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Global function script',
				type: 'object',
				properties: {
					code: {
						description:
							'Script of function definitions, callable from every script of the module',
						type: 'string',
					},
					id: { description: 'Global function script id', type: 'string' },
					moduleName: { description: 'Module name', type: 'string' },
					name: {
						description:
							'Global function script name, scripts compile in name order',
						type: 'string',
					},
				},
			},
		},
	}),
	ModuleScriptsResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Global function scripts of the module, in name order',
				type: 'array',
				items: {
					required: ['code', 'id', 'moduleName', 'name'],
					type: 'object',
					properties: {
						code: {
							description:
								'Script of function definitions, callable from every script of the module',
							type: 'string',
						},
						id: { description: 'Global function script id', type: 'string' },
						moduleName: { description: 'Module name', type: 'string' },
						name: {
							description:
								'Global function script name, scripts compile in name order',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	PrintReportResponseDto: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					fileName: { description: 'Rendered file name', type: 'string' },
					mimeType: { description: 'Rendered file MIME type', type: 'string' },
					url: {
						description: 'Presigned URL to download the rendered document',
						type: 'string',
					},
				},
			},
		},
	}),
	ReportResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Report details',
				type: 'object',
				properties: {
					fontFamily: { description: 'Default font family', type: 'string' },
					fontSize: { description: 'Default font size', type: 'number' },
					footHeight: { description: 'Footer height', type: 'number' },
					headHeight: { description: 'Header height', type: 'number' },
					id: { description: 'Report id', type: 'string' },
					inlineStyle: {
						description: 'Inline CSS applied to the report',
						type: 'string',
					},
					labels: {
						description: 'Report labels (localized)',
						additionalProperties: { type: 'string' },
						type: 'object',
					},
					layout: {
						description:
							'Where the printed content comes from: the designer canvas, or an uploaded template',
						enum: ['default', 'dynamic'],
						type: 'string',
					},
					marginB: { description: 'Bottom page margin', type: 'number' },
					marginL: { description: 'Left page margin', type: 'number' },
					marginR: { description: 'Right page margin', type: 'number' },
					marginT: { description: 'Top page margin', type: 'number' },
					moduleName: { description: 'Module name', type: 'string' },
					name: { description: 'Report name', type: 'string' },
					objects: {
						description: 'Report layout objects',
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
													width: {
														description: 'Column width',
														type: 'number',
													},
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
															icon: {
																description: 'Icon name',
																type: 'string',
															},
														},
													},
													id: { description: 'Stable rule id', type: 'string' },
													italic: {
														description: 'Italic text',
														type: 'boolean',
													},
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
										search: {
											description: 'Stored search term',
											type: 'string',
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
												fieldName: {
													description: 'Field name',
													type: 'string',
												},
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
					tableName: { description: 'Table name', type: 'string' },
					template: {
						description: 'The uploaded template of a dynamic layout',
						required: ['fileName', 'format'],
						type: 'object',
						properties: {
							fileName: {
								description: 'Name of the uploaded template file',
								type: 'string',
							},
							format: {
								description: 'Template file format, e.g. docx',
								type: 'string',
							},
						},
					},
				},
			},
		},
	}),
	ReportTemplateResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'The stored template',
				type: 'object',
				properties: {
					contentType: {
						description: 'What the template is served as',
						type: 'string',
					},
					fileName: {
						description:
							'How the template is addressed under /files: carbone-{reportId}.{ext}, as in Ninox 3',
						type: 'string',
					},
					format: {
						description:
							'Template format, which decides the output formats the layout can produce',
						type: 'string',
					},
					uploadedName: {
						description:
							'The name the file was uploaded under, as `GET /reports/{id}` reports it',
						type: 'string',
					},
				},
			},
		},
	}),
	ReportTemplatesResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'The layout’s template files',
				type: 'array',
				items: {
					required: ['contentType', 'fileName', 'format', 'uploadedName'],
					type: 'object',
					properties: {
						contentType: {
							description: 'What the template is served as',
							type: 'string',
						},
						fileName: {
							description:
								'How the template is addressed under /files: carbone-{reportId}.{ext}, as in Ninox 3',
							type: 'string',
						},
						format: {
							description:
								'Template format, which decides the output formats the layout can produce',
							type: 'string',
						},
						uploadedName: {
							description:
								'The name the file was uploaded under, as `GET /reports/{id}` reports it',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	ReportsResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'List of reports',
				type: 'array',
				items: {
					required: [
						'footHeight',
						'headHeight',
						'id',
						'layout',
						'marginB',
						'marginL',
						'marginR',
						'marginT',
						'moduleName',
						'name',
						'objects',
						'paperHeight',
						'paperWidth',
						'tableName',
					],
					type: 'object',
					properties: {
						fontFamily: { description: 'Default font family', type: 'string' },
						fontSize: { description: 'Default font size', type: 'number' },
						footHeight: { description: 'Footer height', type: 'number' },
						headHeight: { description: 'Header height', type: 'number' },
						id: { description: 'Report id', type: 'string' },
						inlineStyle: {
							description: 'Inline CSS applied to the report',
							type: 'string',
						},
						labels: {
							description: 'Report labels (localized)',
							additionalProperties: { type: 'string' },
							type: 'object',
						},
						layout: {
							description:
								'Where the printed content comes from: the designer canvas, or an uploaded template',
							enum: ['default', 'dynamic'],
							type: 'string',
						},
						marginB: { description: 'Bottom page margin', type: 'number' },
						marginL: { description: 'Left page margin', type: 'number' },
						marginR: { description: 'Right page margin', type: 'number' },
						marginT: { description: 'Top page margin', type: 'number' },
						moduleName: { description: 'Module name', type: 'string' },
						name: { description: 'Report name', type: 'string' },
						objects: {
							description: 'Report layout objects',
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
									borderRadius: {
										description: 'Border radius',
										type: 'number',
									},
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
										description:
											'Auto-size height to content, for html objects',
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
																		description:
																			'Background color (hex string)',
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
														width: {
															description: 'Column width',
															type: 'number',
														},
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
																icon: {
																	description: 'Icon name',
																	type: 'string',
																},
															},
														},
														id: {
															description: 'Stable rule id',
															type: 'string',
														},
														italic: {
															description: 'Italic text',
															type: 'boolean',
														},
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
														field: {
															description: 'Field name',
															type: 'string',
														},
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
											search: {
												description: 'Stored search term',
												type: 'string',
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
													fieldName: {
														description: 'Field name',
														type: 'string',
													},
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
						tableName: { description: 'Table name', type: 'string' },
						template: {
							description: 'The uploaded template of a dynamic layout',
							required: ['fileName', 'format'],
							type: 'object',
							properties: {
								fileName: {
									description: 'Name of the uploaded template file',
									type: 'string',
								},
								format: {
									description: 'Template file format, e.g. docx',
									type: 'string',
								},
							},
						},
					},
				},
			},
		},
	}),
	RolesResponse: () => ({
		required: ['roles'],
		type: 'object',
		properties: {
			roles: {
				type: 'array',
				items: {
					required: ['id', 'name'],
					type: 'object',
					properties: { id: { type: 'string' }, name: { type: 'string' } },
				},
			},
		},
	}),
	RunResponseDto: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					createdAt: { type: 'string' },
					createdBy: {
						description: 'User who started the run',
						type: 'string',
					},
					endedAt: {
						description:
							'Set once the run is no longer queued, running or paused',
						type: 'string',
					},
					error: {
						description: 'Why the run failed or paused',
						required: ['code', 'message'],
						type: 'object',
						properties: {
							code: { type: 'string' },
							details: {
								additionalProperties: {
									anyOf: [{ type: 'string' }, { type: 'number' }],
								},
								type: 'object',
							},
							message: { type: 'string' },
						},
					},
					id: { description: 'Run ID', type: 'string' },
					result: {
						description:
							"The script's result, once the run succeeded. Only for the key that started the run",
					},
					settings: {
						description: 'The settings the run ran with',
						required: ['onError'],
						type: 'object',
						properties: {
							backgroundAfterMs: { nullable: true, type: 'number' },
							lockTables: {
								type: 'array',
								items: {
									required: ['moduleId', 'tableId'],
									type: 'object',
									properties: {
										moduleId: { type: 'string' },
										tableId: { type: 'string' },
									},
								},
							},
							maxMs: { type: 'number' },
							notify: {
								required: ['on', 'to'],
								type: 'object',
								properties: {
									on: { type: 'array', items: { type: 'string' } },
									to: { type: 'array', items: { type: 'string' } },
								},
							},
							oneAtATime: { type: 'string' },
							onError: { type: 'string' },
							retries: { type: 'number' },
						},
					},
					source: {
						description:
							'Where the run came from. Absent on runs recorded before it was kept',
						required: ['kind'],
						type: 'object',
						properties: {
							client: {
								description: 'How the start reached the server',
								enum: ['api', 'deferred', 'trigger', 'web'],
								type: 'string',
							},
							componentId: {
								description: 'The button that started the run',
								type: 'string',
							},
							fieldId: {
								description:
									'The field whose trigger started or queued the run',
								type: 'string',
							},
							formId: {
								description: 'The record form the button sat on',
								type: 'string',
							},
							keyName: {
								description:
									'Name of the API key or agent that started the run',
								type: 'string',
							},
							kind: {
								enum: ['api', 'button', 'deferred', 'script', 'trigger'],
								type: 'string',
							},
							moduleId: { type: 'string' },
							pageId: {
								description: 'The page the button sat on',
								type: 'string',
							},
							parentRunId: {
								description: 'The run whose script queued this one',
								type: 'string',
							},
							rowId: { anyOf: [{ type: 'number' }, { type: 'string' }] },
							tableId: { type: 'string' },
							trigger: {
								enum: ['create', 'delete', 'field', 'update'],
								type: 'string',
							},
							viewId: {
								description: 'The table view the person came from',
								type: 'string',
							},
						},
					},
					status: {
						description:
							'`queued` waits for a retry, `paused` for an admin to resume or cancel it',
						enum: [
							'cancelled',
							'failed',
							'paused',
							'queued',
							'running',
							'succeeded',
						],
						type: 'string',
					},
					title: { type: 'string' },
				},
			},
		},
	}),
	SampleDataResponse: () => ({
		required: ['created'],
		type: 'object',
		properties: {
			created: {
				description: 'Rows created, by table name',
				additionalProperties: { type: 'number' },
				type: 'object',
			},
		},
	}),
};
