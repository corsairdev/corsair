// Generated from Ninox's OpenAPI 1.0.0 (go.ninox.com/api/docs-json, fetched 2026-12-17). Run the Ninox generator (corsair-brain kits/plugin-gen/ninox) to update.
// Entries are NinoxOperation values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'schema.undo': () => ({
		id: 'schema.undo',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/schema/undo',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['historyEntryId', 'body', 'historyEntryId'],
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
				historyEntryId: { minLength: 1, maxLength: 64, type: 'string' },
			},
			required: ['historyEntryId', 'moduleId'],
		},
		output: { $ref: 'SetupUndoResponse' },
	}),
	'scripts.executeAsync': () => ({
		id: 'scripts.executeAsync',
		method: 'POST',
		path: '/workspace/{workspaceId}/script/exec-async',
		request: 'json',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['moduleName', 'body', 'moduleName'],
			['rowId', 'body', 'rowId'],
			['script', 'body', 'script'],
			['tableName', 'body', 'tableName'],
			['callbackUrl', 'body', 'callbackUrl'],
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
				moduleName: {
					description:
						'Module name — `do as database` is confined to this module',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				rowId: {
					description: 'Record the script evaluates against',
					minimum: 1,
					maximum: 9007199254740991,
					type: 'integer',
				},
				script: {
					description: 'Script to execute (system format)',
					type: 'string',
				},
				tableName: {
					description: 'Table name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				callbackUrl: {
					description:
						'https URL posted once when the run ends (succeeded, failed or cancelled), with the run id, status, result or error and endedAt. Its host must resolve to a public address. Redirects are not followed. Signed with the callbackSecret of the response, see the endpoint description.',
					maxLength: 2048,
					type: 'string',
				},
			},
			required: ['moduleName', 'script'],
		},
		output: { $ref: 'ExecRunAcceptedResponseDto' },
	}),
	'settings.applyBatch': () => ({
		id: 'settings.applyBatch',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleId}/settings/batch',
		request: 'json',
		response: 'json',
		fields: [
			['moduleId', 'path', 'moduleId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['expectedRevision', 'body', 'expectedRevision'],
			['reason', 'body', 'reason'],
			['update', 'body', 'update'],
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
				expectedRevision: {
					description:
						'The schema revision the request was planned on. A different current revision answers 409. Omitted: the current one',
					minimum: 0,
					maximum: 9007199254740991,
					type: 'integer',
				},
				reason: { minLength: 1, maxLength: 500, type: 'string' },
				update: {
					description:
						'Settings items of the update_settings tool: kind App, Table, Field or Page, the exact names, and the settings to change. Role lists take workspace role names',
					minItems: 1,
					maxItems: 40,
					type: 'array',
					items: { additionalProperties: {}, type: 'object' },
				},
			},
			required: ['moduleId', 'update'],
		},
		output: { $ref: 'SetupBatchResponse' },
	}),
	'tables.update': () => ({
		id: 'tables.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['icon', 'body', 'icon'],
			['labels', 'body', 'labels'],
			['name', 'body', 'name'],
			['canCreate', 'body', 'canCreate'],
			['canDelete', 'body', 'canDelete'],
			['canRead', 'body', 'canRead'],
			['canWrite', 'body', 'canWrite'],
			['createRoles', 'body', 'createRoles'],
			['deleteRoles', 'body', 'deleteRoles'],
			['hasFiles', 'body', 'hasFiles'],
			['hasGlobalSearch', 'body', 'hasGlobalSearch'],
			['hasHistory', 'body', 'hasHistory'],
			['isEmailLinkingEnabled', 'body', 'isEmailLinkingEnabled'],
			['isHidden', 'body', 'isHidden'],
			['onCreate', 'body', 'onCreate'],
			['onDelete', 'body', 'onDelete'],
			['onUpdate', 'body', 'onUpdate'],
			['readRoles', 'body', 'readRoles'],
			['writeRoles', 'body', 'writeRoles'],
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
				icon: {
					description: 'Table icon',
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
				labels: {
					description: 'Table labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				name: {
					description: 'Table name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				canCreate: {
					nullable: true,
					description:
						'Script expression that must allow creating a record; null removes the guard',
					minLength: 1,
					type: 'string',
				},
				canDelete: {
					nullable: true,
					description:
						'Script expression that must allow deleting a record; null removes the guard',
					minLength: 1,
					type: 'string',
				},
				canRead: {
					nullable: true,
					description:
						'Script expression that must allow reading a record; null removes the guard',
					minLength: 1,
					type: 'string',
				},
				canWrite: {
					nullable: true,
					description:
						'Script expression that must allow updating a record; null removes the guard',
					minLength: 1,
					type: 'string',
				},
				createRoles: {
					description: 'Roles allowed to create records',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: { enum: ['admin', 'editor'], type: 'string' },
				},
				deleteRoles: {
					description: 'Roles allowed to delete records',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: { enum: ['admin', 'editor'], type: 'string' },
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
				isEmailLinkingEnabled: {
					description: 'Enable email linking for the table',
					type: 'boolean',
				},
				isHidden: { description: 'Hide the table', type: 'boolean' },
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
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: { enum: ['admin', 'editor'], type: 'string' },
				},
				writeRoles: {
					description: 'Roles allowed to update records',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: { enum: ['admin', 'editor'], type: 'string' },
				},
			},
			required: ['moduleName', 'tableName'],
		},
		output: { $ref: 'TableResponse' },
	}),
	'views.create': () => ({
		id: 'views.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/tables/{tableName}/views',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['tableName', 'path', 'tableName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['annualRecurring', 'body', 'annualRecurring'],
			['calendarType', 'body', 'calendarType'],
			['chartConfig', 'body', 'chartConfig'],
			['columns', 'body', 'columns'],
			['conditionalFormatting', 'body', 'conditionalFormatting'],
			['filter', 'body', 'filter'],
			['ganttConfig', 'body', 'ganttConfig'],
			['groupBy', 'body', 'groupBy'],
			['icon', 'body', 'icon'],
			['labels', 'body', 'labels'],
			['name', 'body', 'name'],
			['pivot', 'body', 'pivot'],
			['search', 'body', 'search'],
			['showCalendarType', 'body', 'showCalendarType'],
			['showSearchField', 'body', 'showSearchField'],
			['sort', 'body', 'sort'],
			['type', 'body', 'type'],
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
				annualRecurring: {
					description:
						'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
					type: 'boolean',
				},
				calendarType: {
					description:
						'Calendar views only: the view the calendar opens on, month when unset',
					enum: ['day', 'month', 'week'],
					type: 'string',
				},
				chartConfig: {
					description: 'Chart views: chart type, axes and data series',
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
				columns: {
					description: 'View columns',
					minItems: 1,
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
							order: { description: 'Column display order', type: 'number' },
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
							fieldName: { description: 'Target field name', type: 'string' },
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
							order: { description: 'Rule evaluation order', type: 'number' },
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
							value: { description: 'Value compared against', type: 'string' },
						},
					},
				},
				ganttConfig: {
					description: 'Gantt views: which fields the bars are read from',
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
				icon: {
					description: 'View icon',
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
				labels: {
					description: 'View labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				name: {
					description: 'View name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				pivot: {
					description: 'Pivot views: row, column and value axes',
					type: 'object',
					properties: {
						columns: {
							description: 'Column axis fields',
							type: 'array',
							items: {
								required: ['fieldName'],
								type: 'object',
								properties: {
									dateGrouping: {
										description: 'Date bucket, for date fields',
										enum: ['day', 'month', 'quarter', 'week', 'year'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
									sort: { enum: ['asc', 'desc'], type: 'string' },
								},
							},
						},
						columnWidths: {
							description: 'Column widths set in the pivot',
							type: 'object',
							properties: {
								rowHeader: {
									description: 'Row header width in px',
									type: 'number',
								},
								values: {
									description:
										'Value column widths in px, keyed by `<fieldName>-<agg>`',
									additionalProperties: { type: 'number' },
									type: 'object',
								},
							},
						},
						rows: {
							description: 'Row axis fields',
							type: 'array',
							items: {
								required: ['fieldName'],
								type: 'object',
								properties: {
									dateGrouping: {
										description: 'Date bucket, for date fields',
										enum: ['day', 'month', 'quarter', 'week', 'year'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
									sort: { enum: ['asc', 'desc'], type: 'string' },
								},
							},
						},
						values: {
							description: 'Aggregated value fields',
							type: 'array',
							items: {
								required: ['agg', 'fieldName'],
								type: 'object',
								properties: {
									agg: {
										description: 'Aggregation',
										enum: ['avg', 'count', 'max', 'min', 'sum', 'unique'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
								},
							},
						},
					},
				},
				search: { description: 'Stored search term', type: 'string' },
				showCalendarType: {
					description:
						'Calendar views only: show the Month/Week/Day buttons, shown when unset',
					type: 'boolean',
				},
				showSearchField: {
					description:
						'Calendar views only: show the search field, shown when unset',
					type: 'boolean',
				},
				sort: {
					description: 'Sort configuration',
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
				type: {
					description: 'View type',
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
			required: ['columns', 'moduleName', 'name', 'tableName', 'type'],
		},
		output: { $ref: 'ViewResponse' },
	}),
	'views.delete': () => ({
		id: 'views.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/views/{viewId}',
		request: 'none',
		response: 'json',
		fields: [
			['viewId', 'path', 'viewId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				viewId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'View ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['viewId'],
		},
		output: { $ref: 'DeleteViewResponse' },
	}),
	'views.exportXlsx': () => ({
		id: 'views.exportXlsx',
		method: 'POST',
		path: '/workspace/{workspaceId}/export/view/{viewId}/xlsx',
		request: 'none',
		response: 'file',
		fields: [
			['viewId', 'path', 'viewId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				viewId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'View ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['viewId'],
		},
		output: { $ref: 'FileOutput' },
	}),
	'views.get': () => ({
		id: 'views.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/views/{viewId}',
		request: 'none',
		response: 'json',
		fields: [
			['viewId', 'path', 'viewId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				viewId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'View ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['viewId'],
		},
		output: { $ref: 'ViewResponse' },
	}),
	'views.update': () => ({
		id: 'views.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/views/{viewId}',
		request: 'json',
		response: 'json',
		fields: [
			['viewId', 'path', 'viewId'],
			['workspaceId', 'workspace', 'workspaceId'],
			['annualRecurring', 'body', 'annualRecurring'],
			['calendarType', 'body', 'calendarType'],
			['chartConfig', 'body', 'chartConfig'],
			['columns', 'body', 'columns'],
			['conditionalFormatting', 'body', 'conditionalFormatting'],
			['filter', 'body', 'filter'],
			['ganttConfig', 'body', 'ganttConfig'],
			['groupBy', 'body', 'groupBy'],
			['icon', 'body', 'icon'],
			['labels', 'body', 'labels'],
			['name', 'body', 'name'],
			['pivot', 'body', 'pivot'],
			['search', 'body', 'search'],
			['showCalendarType', 'body', 'showCalendarType'],
			['showSearchField', 'body', 'showSearchField'],
			['sort', 'body', 'sort'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				viewId: {
					minLength: 12,
					maxLength: 12,
					pattern: '^[a-z0-9]+$',
					type: 'string',
					description: 'View ID',
				},
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
				annualRecurring: {
					description:
						'Deprecated: set isAnniversary on the date field instead, so every calendar on it inherits the setting. Still honoured for calendars saved before the move, but the field wins when it sets isAnniversary either way.',
					type: 'boolean',
				},
				calendarType: {
					description:
						'Calendar views only: the view the calendar opens on, month when unset',
					enum: ['day', 'month', 'week'],
					type: 'string',
				},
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
				columns: {
					description: 'View columns',
					minItems: 1,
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
							order: { description: 'Column display order', type: 'number' },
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
							fieldName: { description: 'Target field name', type: 'string' },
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
							order: { description: 'Rule evaluation order', type: 'number' },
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
							value: { description: 'Value compared against', type: 'string' },
						},
					},
				},
				ganttConfig: {
					description: 'Gantt views: which fields the bars are read from',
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
				icon: {
					description: 'View icon',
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
				labels: {
					description: 'View labels (localized)',
					additionalProperties: {
						minLength: 1,
						maxLength: 100,
						type: 'string',
					},
					type: 'object',
				},
				name: {
					description: 'View name',
					minLength: 1,
					maxLength: 100,
					pattern: '^[a-z0-9_]+$',
					type: 'string',
				},
				pivot: {
					description: 'Pivot views: axes to change, omitted axes are kept',
					type: 'object',
					properties: {
						columns: {
							description: 'Column axis fields',
							type: 'array',
							items: {
								required: ['fieldName'],
								type: 'object',
								properties: {
									dateGrouping: {
										description: 'Date bucket, for date fields',
										enum: ['day', 'month', 'quarter', 'week', 'year'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
									sort: { enum: ['asc', 'desc'], type: 'string' },
								},
							},
						},
						columnWidths: {
							type: 'object',
							properties: {
								rowHeader: {
									description: 'Row header width in px, null removes it',
									nullable: true,
									type: 'number',
								},
								values: {
									description:
										'Value column widths in px, keyed by `<fieldName>-<agg>`, null removes one',
									additionalProperties: { nullable: true, type: 'number' },
									type: 'object',
								},
							},
						},
						rows: {
							description: 'Row axis fields',
							type: 'array',
							items: {
								required: ['fieldName'],
								type: 'object',
								properties: {
									dateGrouping: {
										description: 'Date bucket, for date fields',
										enum: ['day', 'month', 'quarter', 'week', 'year'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
									sort: { enum: ['asc', 'desc'], type: 'string' },
								},
							},
						},
						values: {
							description: 'Aggregated value fields',
							type: 'array',
							items: {
								required: ['agg', 'fieldName'],
								type: 'object',
								properties: {
									agg: {
										description: 'Aggregation',
										enum: ['avg', 'count', 'max', 'min', 'sum', 'unique'],
										type: 'string',
									},
									fieldName: { description: 'Field name', type: 'string' },
								},
							},
						},
					},
				},
				search: { description: 'Stored search term', type: 'string' },
				showCalendarType: {
					description:
						'Calendar views only: show the Month/Week/Day buttons, shown when unset',
					type: 'boolean',
				},
				showSearchField: {
					description:
						'Calendar views only: show the search field, shown when unset',
					type: 'boolean',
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
				type: {
					description: 'View type',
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
			required: ['viewId'],
		},
		output: { $ref: 'ViewResponse' },
	}),
	'webhooks.create': () => ({
		id: 'webhooks.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/webhooks',
		request: 'json',
		response: 'json',
		fields: [
			['workspaceId', 'workspace', 'workspaceId'],
			['customHeaders', 'body', 'customHeaders'],
			['direction', 'body', 'direction'],
			['enabled', 'body', 'enabled'],
			['name', 'body', 'name'],
			['payloadMode', 'body', 'payloadMode'],
			['signatureMode', 'body', 'signatureMode'],
			['url', 'body', 'url'],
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
				customHeaders: {
					additionalProperties: { type: 'string' },
					type: 'object',
				},
				direction: { enum: ['outgoing'], type: 'string' },
				enabled: { type: 'boolean' },
				name: { type: 'string' },
				payloadMode: { enum: ['record', 'id', 'none'], type: 'string' },
				signatureMode: { enum: ['standard', 'body_only'], type: 'string' },
				url: { format: 'uri', type: 'string' },
			},
			required: [
				'direction',
				'enabled',
				'name',
				'payloadMode',
				'signatureMode',
				'url',
			],
		},
		output: {
			type: 'object',
			properties: {
				signingSecret: { type: 'string' },
				webhook: {
					type: 'object',
					properties: {
						createdAt: { format: 'date-time', type: 'string' },
						customHeaderNames: { type: 'array', items: { type: 'string' } },
						direction: { enum: ['outgoing'], type: 'string' },
						enabled: { type: 'boolean' },
						failingSince: {
							format: 'date-time',
							nullable: true,
							type: 'string',
						},
						id: { type: 'string' },
						name: { type: 'string' },
						oldSecretExpiresAt: {
							format: 'date-time',
							nullable: true,
							type: 'string',
						},
						payloadMode: { enum: ['record', 'id', 'none'], type: 'string' },
						secretPrefix: { type: 'string' },
						signatureMode: { enum: ['standard', 'body_only'], type: 'string' },
						status: {
							enum: ['active', 'paused', 'auto_disabled'],
							type: 'string',
						},
						updatedAt: { format: 'date-time', type: 'string' },
						url: { format: 'uri', type: 'string' },
					},
				},
			},
		},
	}),
	'webhooks.delete': () => ({
		id: 'webhooks.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/webhooks/{webhookId}',
		request: 'none',
		response: 'empty',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: { type: 'string' },
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['webhookId'],
		},
		output: {
			type: 'object',
			properties: { deleted: { type: 'boolean', const: true } },
			required: ['deleted'],
		},
	}),
	'webhooks.get': () => ({
		id: 'webhooks.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/webhooks/{webhookId}',
		request: 'none',
		response: 'json',
		fields: [
			['webhookId', 'path', 'webhookId'],
			['workspaceId', 'workspace', 'workspaceId'],
		],
		input: {
			type: 'object',
			properties: {
				webhookId: { type: 'string' },
				workspaceId: {
					type: 'string',
					pattern: '^[a-z0-9]{12}$',
					description:
						'The Ninox workspace id (twelve lowercase letters or digits, the second id in go.ninox.com/<organization id>/<workspace id>/home). Optional: defaults to the workspace saved with the connection.',
				},
			},
			required: ['webhookId'],
		},
		output: {
			type: 'object',
			properties: {
				createdAt: { format: 'date-time', type: 'string' },
				customHeaderNames: { type: 'array', items: { type: 'string' } },
				direction: { enum: ['outgoing'], type: 'string' },
				enabled: { type: 'boolean' },
				failingSince: { format: 'date-time', nullable: true, type: 'string' },
				id: { type: 'string' },
				name: { type: 'string' },
				oldSecretExpiresAt: {
					format: 'date-time',
					nullable: true,
					type: 'string',
				},
				payloadMode: { enum: ['record', 'id', 'none'], type: 'string' },
				secretPrefix: { type: 'string' },
				signatureMode: { enum: ['standard', 'body_only'], type: 'string' },
				status: { enum: ['active', 'paused', 'auto_disabled'], type: 'string' },
				updatedAt: { format: 'date-time', type: 'string' },
				url: { format: 'uri', type: 'string' },
			},
		},
	}),
	'webhooks.list': () => ({
		id: 'webhooks.list',
		method: 'GET',
		path: '/workspace/{workspaceId}/webhooks',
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
		output: {
			type: 'array',
			items: {
				type: 'object',
				properties: {
					createdAt: { format: 'date-time', type: 'string' },
					customHeaderNames: { type: 'array', items: { type: 'string' } },
					direction: { enum: ['outgoing'], type: 'string' },
					enabled: { type: 'boolean' },
					failingSince: { format: 'date-time', nullable: true, type: 'string' },
					id: { type: 'string' },
					name: { type: 'string' },
					oldSecretExpiresAt: {
						format: 'date-time',
						nullable: true,
						type: 'string',
					},
					payloadMode: { enum: ['record', 'id', 'none'], type: 'string' },
					secretPrefix: { type: 'string' },
					signatureMode: { enum: ['standard', 'body_only'], type: 'string' },
					status: {
						enum: ['active', 'paused', 'auto_disabled'],
						type: 'string',
					},
					updatedAt: { format: 'date-time', type: 'string' },
					url: { format: 'uri', type: 'string' },
				},
			},
		},
	}),
	'widgets.create': () => ({
		id: 'widgets.create',
		method: 'POST',
		path: '/workspace/{workspaceId}/modules/{moduleName}/widgets',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['files', 'body', 'files'],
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
				files: {
					description:
						'Files by path inside the widget folder, usually index.html, script.js, style.css and widget.json. widget.json is required and needs at least a name, the builder palette lists the widget by it',
					additionalProperties: {
						description: 'Text content of the file, as UTF-8',
						type: 'string',
					},
					type: 'object',
				},
				name: {
					description:
						'Widget folder name, the widgetName a CustomWidget component points to',
					type: 'string',
				},
			},
			required: ['files', 'moduleName', 'name'],
		},
		output: { $ref: 'WidgetResponse' },
	}),
	'widgets.delete': () => ({
		id: 'widgets.delete',
		method: 'DELETE',
		path: '/workspace/{workspaceId}/modules/{moduleName}/widgets/{widgetName}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['widgetName', 'path', 'widgetName'],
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
				widgetName: { type: 'string', description: 'Widget folder name' },
			},
			required: ['moduleName', 'widgetName'],
		},
		output: { $ref: 'DeleteWidgetResponse' },
	}),
	'widgets.get': () => ({
		id: 'widgets.get',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/widgets/{widgetName}',
		request: 'none',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['widgetName', 'path', 'widgetName'],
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
				widgetName: { type: 'string', description: 'Widget folder name' },
			},
			required: ['moduleName', 'widgetName'],
		},
		output: { $ref: 'WidgetResponse' },
	}),
	'widgets.list': () => ({
		id: 'widgets.list',
		method: 'GET',
		path: '/workspace/{workspaceId}/modules/{moduleName}/widgets',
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
		output: { $ref: 'WidgetsResponse' },
	}),
	'widgets.update': () => ({
		id: 'widgets.update',
		method: 'PATCH',
		path: '/workspace/{workspaceId}/modules/{moduleName}/widgets/{widgetName}',
		request: 'json',
		response: 'json',
		fields: [
			['moduleName', 'path', 'moduleName'],
			['workspaceId', 'workspace', 'workspaceId'],
			['widgetName', 'path', 'widgetName'],
			['files', 'body', 'files'],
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
				widgetName: { type: 'string', description: 'Widget folder name' },
				files: {
					description:
						'Files to replace or add by path inside the widget folder, null removes one. Others stay as they are',
					additionalProperties: {
						nullable: true,
						description: 'Text content of the file, as UTF-8',
						type: 'string',
					},
					type: 'object',
				},
			},
			required: ['files', 'moduleName', 'widgetName'],
		},
		output: { $ref: 'WidgetResponse' },
	}),
};
