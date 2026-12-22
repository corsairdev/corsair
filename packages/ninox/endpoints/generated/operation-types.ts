// Generated from Ninox's OpenAPI 1.0.0 (go.ninox.com/api/docs-json, fetched 2026-12-17). Run the Ninox generator (corsair-brain kits/plugin-gen/ninox) to update.
import type { FileInput, FileOutput } from 'corsair/http';

// `unknown` marks values Ninox's spec leaves open (record values, module definitions, batch items and fields with no declared type): the spec gives no narrower type, so none is invented here.
type Out_ApplyModuleDefinitionResponse = {
	data?:
		| ({
				created?: number | null;
				skipped?: { [key: string]: number } | null;
				updated?: number | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_CancelScriptRunResponseDto = {
	data?:
		| ({
				createdAt?: string | null;
				createdBy?: string | null;
				endedAt?: string | null;
				error?:
					| ({
							code?: string | null;
							message?: string | null;
					  } & { [key: string]: unknown })
					| null;
				id?: string | null;
				source?:
					| ({
							client?:
								| 'api'
								| 'deferred'
								| 'trigger'
								| 'web'
								| (string & {})
								| null;
							componentId?: string | null;
							fieldId?: string | null;
							formId?: string | null;
							keyName?: string | null;
							kind?:
								| 'api'
								| 'button'
								| 'deferred'
								| 'script'
								| 'trigger'
								| (string & {})
								| null;
							moduleId?: string | null;
							pageId?: string | null;
							parentRunId?: string | null;
							rowId?: number | string | null;
							tableId?: string | null;
							trigger?:
								| 'create'
								| 'delete'
								| 'field'
								| 'update'
								| (string & {})
								| null;
							viewId?: string | null;
					  } & { [key: string]: unknown })
					| null;
				status?:
					| 'cancelled'
					| 'failed'
					| 'paused'
					| 'queued'
					| 'running'
					| 'succeeded'
					| (string & {})
					| null;
				title?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_CompleteFileUploadResponse = {
	data?:
		| ({
				documentId?: string | null;
				documentVersionId?: string | null;
				fileName?: string | null;
				fileSize?: number | null;
				fileType?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ComponentResponse = {
	data?:
		| ({
				afterHide?: string | null;
				aggregation?:
					| 'avg'
					| 'count'
					| 'max'
					| 'median'
					| 'min'
					| 'sum'
					| (string & {})
					| null;
				annualRecurring?: boolean | null;
				arrangement?: 'grid' | 'ltr' | 'row' | 'ttb' | (string & {}) | null;
				background?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				beforeShow?: string | null;
				border?:
					| ({
							color?: string | null;
							style?:
								| 'dashed'
								| 'dotted'
								| 'double'
								| 'none'
								| 'solid'
								| (string & {})
								| null;
							width?: string | null;
					  } & { [key: string]: unknown })
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				calendarType?: string | null;
				cardBorder?: string | null;
				cardFont?: string | null;
				cardPadding?: number | null;
				cardRadius?: number | null;
				chartConfig?:
					| ({
							areaFill?: 'gradient' | 'solid' | (string & {}) | null;
							chartType?:
								| 'bar'
								| 'line'
								| 'pie'
								| 'funnel'
								| 'ranking'
								| 'board'
								| 'area'
								| 'scatter'
								| 'radar'
								| 'treemap'
								| 'gauge'
								| 'heatmap'
								| 'calendar'
								| 'sankey'
								| (string & {})
								| null;
							colorRange?: Array<unknown> | null;
							dataSets?: Array<
								{
									aggregation?:
										| 'average'
										| 'count'
										| 'max'
										| 'median'
										| 'min'
										| 'none'
										| 'sum'
										| (string & {})
										| null;
									color?: string | null;
									fieldName?: string | null;
									labels?: { [key: string]: string } | null;
								} & { [key: string]: unknown }
							> | null;
							donut?: boolean | null;
							gauge?:
								| ({
										max?: number | null;
										min?: number | null;
										target?: number | null;
										unit?: string | null;
								  } & { [key: string]: unknown })
								| null;
							gridLines?: boolean | null;
							labelPosition?:
								| 'bottom'
								| 'center'
								| 'inside'
								| 'outside'
								| 'top'
								| (string & {})
								| null;
							legend?:
								| ({
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							limit?: number | null;
							orientation?: 'horizontal' | 'vertical' | (string & {}) | null;
							radarShape?: 'circle' | 'polygon' | (string & {}) | null;
							seriesAxis?:
								| ({
										fieldName?: string | null | null;
										groupBy?:
											| 'daily'
											| 'monthly'
											| 'none'
											| 'quarterly'
											| 'weekly'
											| 'yearly'
											| (string & {})
											| null;
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							showDataTable?: boolean | null;
							showLabels?: boolean | null;
							showPoints?: boolean | null;
							showTitle?: boolean | null;
							smooth?: boolean | null;
							stacked?: boolean | null;
							style?:
								| 'default'
								| 'half_donut'
								| 'pad_angle'
								| 'rounded_corner'
								| (string & {})
								| null;
							symbolSize?: number | null;
							tooltips?:
								| ({
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							xAxis?:
								| ({
										fieldName?: string | null | null;
										groupBy?:
											| 'daily'
											| 'monthly'
											| 'none'
											| 'quarterly'
											| 'weekly'
											| 'yearly'
											| (string & {})
											| null;
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							yAxis?:
								| ({
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				color?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				colorFieldName?: string | null;
				constraints?: string | null;
				content?:
					| { [key: string]: string }
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				customStyle?: { [key: string]: unknown } | null;
				dataPoint?: 'conditional' | 'normal' | (string & {}) | null;
				defaultValue?:
					| boolean
					| number
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				disabled?:
					| boolean
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				display?:
					| ({
							color?: string | null;
							format?:
								| 'compact'
								| 'currency'
								| 'number'
								| 'percentage'
								| (string & {})
								| null;
							icon?: string | null;
							trend?:
								| ({
										customPeriodEnd?: string | null;
										customPeriodStart?: string | null;
										format?: 'absolute' | 'percentage' | (string & {}) | null;
										isShown?: boolean | null;
										period?:
											| 'custom'
											| 'last_month'
											| 'last_week'
											| 'last_year'
											| 'previous_period'
											| 'yesterday'
											| (string & {})
											| null;
										positiveDirection?: 'down' | 'up' | (string & {}) | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				displayAs?: string | null;
				expression?: string | null;
				fieldIdDataPoint?: 'conditional' | 'normal' | (string & {}) | null;
				fieldIdValue?: string | null;
				fieldName?: string | null;
				filter?: Array<
					{
						field?: string | null;
						id?: string | null;
						operator?: string | null;
						value?: string | null;
					} & { [key: string]: unknown }
				> | null;
				flex?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				ganttConfig?:
					| ({
							baselineEndFieldName?: string | null | null;
							baselineStartFieldName?: string | null | null;
							dependencyDirection?:
								| 'predecessor'
								| 'successor'
								| (string & {})
								| null;
							dependencyFieldName?: string | null | null;
							disableDragAndDrop?: boolean | null;
							endFieldName?: string | null | null;
							hideTitleColumn?: boolean | null;
							hideWeekends?: boolean | null;
							milestoneFieldName?: string | null | null;
							progressFieldName?: string | null | null;
							showCriticalPath?: boolean | null;
							showWeekends?: boolean | null;
							startFieldName?: string | null | null;
							timeScale?:
								| 'day'
								| 'month'
								| 'quarter'
								| 'week'
								| (string & {})
								| null;
							titleColumnFieldName?: string | null | null;
							titleColumnWidth?: number | null;
					  } & { [key: string]: unknown })
					| null;
				gap?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				globalFilterBinding?: Array<string> | null;
				gridPreset?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				groupByFieldName?: string | null;
				height?: number | null;
				icon?:
					| ({
							color?: string | null;
							filling?: 0 | 1 | null;
							icon?: string | null;
					  } & { [key: string]: unknown })
					| null;
				iconLeft?:
					| ({
							color?: string | null;
							filling?: 0 | 1 | null;
							icon?: string | null;
					  } & { [key: string]: unknown })
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				iconRight?:
					| ({
							color?: string | null;
							filling?: 0 | 1 | null;
							icon?: string | null;
					  } & { [key: string]: unknown })
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				id?: string | null;
				imagePosition?:
					| ({
							position?: string | null;
							size?: string | null;
					  } & { [key: string]: unknown })
					| null;
				initialView?: 'fit-markers' | 'current-location' | (string & {}) | null;
				isCompact?: boolean | null;
				isHidden?: boolean | null;
				isMarkdownEnabled?: boolean | null;
				isSpreadsheetMode?: boolean | null;
				labelPosition?: string | null;
				labels?: { [key: string]: string } | null;
				mapTypeId?: string | null;
				margin?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				name?: string | null;
				onChange?: string | null;
				onClick?: string | null;
				order?: number | null;
				overflow?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				padding?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				parentId?: string | null;
				placeholder?:
					| { [key: string]: string }
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				quickStyle?:
					| (
							| 'body-md'
							| 'body-sm'
							| 'custom'
							| 'title-lg'
							| 'title-md'
							| 'title-sm'
							| (string & {})
					  )
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				radius?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				remember?: 'localStorage' | 'memory' | 'url' | (string & {}) | null;
				shadow?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				shadowDom?: boolean | null;
				showAs?: string | null;
				showBulkActions?: boolean | null;
				showCalendarType?: boolean | null;
				showCreateButton?: boolean | null;
				showCreateRow?: boolean | null;
				showDataAs?: string | null;
				showEmptyLane?: boolean | null;
				showLinkExistingRecord?: boolean | null;
				showMetadata?: boolean | null;
				showOutlines?: boolean | null;
				showSearchField?: boolean | null;
				showTimeScaleSelector?: boolean | null;
				showTitle?: boolean | null;
				size?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				tableName?: string | null;
				textAlign?:
					| 'text-center'
					| 'text-left'
					| 'text-right'
					| (string & {})
					| null;
				titleFieldName?: string | null;
				tooltip?: string | null;
				type?: string | null;
				value?: string | null;
				valueSpec?:
					| ({
							type?: string | null;
					  } & { [key: string]: unknown })
					| null;
				valueType?: string | null;
				variant?:
					| string
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				view?:
					| ({
							columns?: Array<
								{
									agg?: string | null;
									conditionalStyling?: Array<
										{
											background?: string | null;
											cell?: string | null;
											color?: string | null;
											icon?: string | null;
											operand?: string | null;
											value?: string | null;
										} & { [key: string]: unknown }
									> | null;
									field?: string | null;
									hidden?: boolean | null;
									id?: string | null;
									labels?: { [key: string]: string } | null;
									order?: number | null;
									pinned?: boolean | null;
									role?: string | null;
									width?: number | null;
								} & { [key: string]: unknown }
							> | null;
							conditionalFormatting?: Array<
								{
									backgroundColor?: string | null;
									bold?: boolean | null;
									comparator?:
										| 'contains'
										| 'does_not_contain'
										| 'ends_with'
										| 'gt'
										| 'gte'
										| 'is'
										| 'is_empty'
										| 'is_not'
										| 'is_not_empty'
										| 'logic'
										| 'lt'
										| 'lte'
										| 'starts_with'
										| (string & {})
										| null;
									expression?: string | null;
									fieldName?: string | null;
									highlightColor?: string | null;
									icon?:
										| ({
												color?: string | null;
												filling?: 0 | 1 | null;
												icon?: string | null;
										  } & { [key: string]: unknown })
										| null;
									id?: string | null;
									italic?: boolean | null;
									order?: number | null;
									strikethrough?: boolean | null;
									target?: 'cell' | 'row' | (string & {}) | null;
									textColor?: string | null;
									value?: unknown | null;
								} & { [key: string]: unknown }
							> | null;
							filter?: Array<
								{
									field?: string | null;
									id?: string | null;
									operator?: string | null;
									value?: string | null;
								} & { [key: string]: unknown }
							> | null;
							groupBy?: Array<
								{
									direction?: 'asc' | 'desc' | (string & {}) | null;
									fieldName?: string | null;
								} & { [key: string]: unknown }
							> | null;
							sort?:
								| ({
										direction?: 'asc' | 'desc' | (string & {}) | null;
										fieldName?: string | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				visible?:
					| boolean
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| null;
				visibleRoles?: Array<string> | null;
				widgetName?: string | null;
				widgetProps?: {
					[key: string]:
						| boolean
						| number
						| string
						| ({
								$nx?: string | null;
						  } & { [key: string]: unknown });
				} | null;
				width?: number | string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteComponentResponse = {
	data?:
		| ({
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteModuleResponse = {
	data?:
		| ({
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteModuleScriptResponse = {
	data?:
		| ({
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteReportResponse = {
	data?:
		| ({
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteReportTemplateResponse = {
	data?:
		| ({
				fileName?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteViewResponse = {
	data?:
		| ({
				id?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_DeleteWidgetResponse = {
	data?:
		| ({
				name?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_EnsuredRolesResponse = {
	roles?: Array<
		{
			created?: boolean | null;
			id?: string | null;
			name?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ExecRunAcceptedResponseDto = {
	callbackSecret?: string | null;
	run?:
		| ({
				id?: string | null;
				status?:
					| 'cancelled'
					| 'failed'
					| 'paused'
					| 'queued'
					| 'running'
					| 'succeeded'
					| (string & {})
					| null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_FieldResponse = {
	data?:
		| ({
				binding?: string | null;
				canRead?: string | null;
				canWrite?: string | null;
				defaultValue?:
					| ({
							$nx?: string | null;
					  } & { [key: string]: unknown })
					| ((boolean | number | string) | null)
					| Array<string>
					| null;
				expression?: string | null;
				index?: boolean | null;
				isAnniversary?: boolean | null;
				labels?: { [key: string]: string } | null;
				name?: string | null;
				onUpdate?: string | null;
				optionColor?: string | null;
				optionIcon?: string | null;
				optionName?: string | null;
				options?:
					| Array<
							{
								color?: string | null;
								icon?: string | null;
								id?: string | null;
								label?: string | null;
								labels?: { [key: string]: string } | null;
								order?: number | null;
								textColor?: string | null;
							} & { [key: string]: unknown }
					  >
					| string
					| null;
				readRoles?: Array<string> | null;
				refTableName?: string | null;
				required?: boolean | null;
				search?: boolean | null;
				syncedFrom?: string | null;
				type?:
					| 'any'
					| 'appointment'
					| 'boolean'
					| 'choice'
					| 'color'
					| 'date'
					| 'dchoice'
					| 'dmulti'
					| 'file'
					| 'function'
					| 'html'
					| 'icon'
					| 'lambda'
					| 'multi'
					| 'number'
					| 'react'
					| 'reference'
					| 'reverse'
					| 'rowId'
					| 'string'
					| 'styled'
					| 'time'
					| 'timeinterval'
					| 'timestamp'
					| 'unknown'
					| 'user'
					| 'void'
					| (string & {})
					| null;
				unique?: boolean | null;
				variant?: string | null;
				writeRoles?: Array<string> | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_FieldsResponse = {
	data?: Array<
		{
			binding?: string | null;
			canRead?: string | null;
			canWrite?: string | null;
			defaultValue?:
				| ({
						$nx?: string | null;
				  } & { [key: string]: unknown })
				| ((boolean | number | string) | null)
				| Array<string>
				| null;
			expression?: string | null;
			index?: boolean | null;
			isAnniversary?: boolean | null;
			labels?: { [key: string]: string } | null;
			name?: string | null;
			onUpdate?: string | null;
			optionColor?: string | null;
			optionIcon?: string | null;
			optionName?: string | null;
			options?:
				| Array<
						{
							color?: string | null;
							icon?: string | null;
							id?: string | null;
							label?: string | null;
							labels?: { [key: string]: string } | null;
							order?: number | null;
							textColor?: string | null;
						} & { [key: string]: unknown }
				  >
				| string
				| null;
			readRoles?: Array<string> | null;
			refTableName?: string | null;
			required?: boolean | null;
			search?: boolean | null;
			syncedFrom?: string | null;
			type?:
				| 'any'
				| 'appointment'
				| 'boolean'
				| 'choice'
				| 'color'
				| 'date'
				| 'dchoice'
				| 'dmulti'
				| 'file'
				| 'function'
				| 'html'
				| 'icon'
				| 'lambda'
				| 'multi'
				| 'number'
				| 'react'
				| 'reference'
				| 'reverse'
				| 'rowId'
				| 'string'
				| 'styled'
				| 'time'
				| 'timeinterval'
				| 'timestamp'
				| 'unknown'
				| 'user'
				| 'void'
				| (string & {})
				| null;
			unique?: boolean | null;
			variant?: string | null;
			writeRoles?: Array<string> | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_GenerateFileUploadUrlResponse = {
	data?:
		| ({
				documentId?: string | null;
				documentVersionId?: string | null;
				preSignedUrls?: Array<string> | null;
				uploadId?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_HistoryFeedResponse = {
	data?: Array<
		{
			action?: string | null;
			actor?:
				| ({
						email?: string | null;
						id?: string | null;
						name?: string | null;
				  } & { [key: string]: unknown })
				| null;
			after?: { [key: string]: unknown } | null | null;
			before?: { [key: string]: unknown } | null | null;
			createdAt?: string | null;
			hash?: string | null | null;
			id?: string | null;
			integrity?:
				| ({
						actor?: unknown | null;
						before?: unknown | null;
						change?: unknown | null;
						changeType?: string | null;
						createdAt?: string | null;
						id?: string | null;
						moduleId?: string | null | null;
						objectKind?: string | null | null;
						occurredAt?: string | null | null;
						rowId?: string | null | null;
						source?: string | null | null;
						tableId?: string | null;
						userId?: string | null;
				  } & { [key: string]: unknown })
				| null;
			kind?: 'data' | 'rights' | 'schema' | (string & {}) | null;
			moduleId?: string | null | null;
			occurredAt?: string | null;
			prevHash?: string | null | null;
			rowId?: (number | string) | null | null;
			source?: string | null | null;
			tableId?: string | null;
			target?:
				| ({
						email?: string | null;
						id?: string | null;
						name?: string | null;
				  } & { [key: string]: unknown })
				| null
				| null;
		} & { [key: string]: unknown }
	> | null;
	page_info?:
		| ({
				has_more?: boolean | null;
				limit?: number | null;
				next_cursor?: string | null | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ImportCSVResponse = {
	data?:
		| ({
				rowsImported?: number | null;
				rowsSkipped?: number | null;
				rowsUpdated?: number | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ListScriptRunEventsResponseDto = {
	data?: Array<
		{
			at?: string | null;
			payload?: { [key: string]: string | number } | null;
			type?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListScriptRunsResponseDto = {
	data?: Array<
		{
			createdAt?: string | null;
			createdBy?: string | null;
			endedAt?: string | null;
			error?:
				| ({
						code?: string | null;
						message?: string | null;
				  } & { [key: string]: unknown })
				| null;
			id?: string | null;
			source?:
				| ({
						client?:
							| 'api'
							| 'deferred'
							| 'trigger'
							| 'web'
							| (string & {})
							| null;
						componentId?: string | null;
						fieldId?: string | null;
						formId?: string | null;
						keyName?: string | null;
						kind?:
							| 'api'
							| 'button'
							| 'deferred'
							| 'script'
							| 'trigger'
							| (string & {})
							| null;
						moduleId?: string | null;
						pageId?: string | null;
						parentRunId?: string | null;
						rowId?: number | string | null;
						tableId?: string | null;
						trigger?:
							| 'create'
							| 'delete'
							| 'field'
							| 'update'
							| (string & {})
							| null;
						viewId?: string | null;
				  } & { [key: string]: unknown })
				| null;
			status?:
				| 'cancelled'
				| 'failed'
				| 'paused'
				| 'queued'
				| 'running'
				| 'succeeded'
				| (string & {})
				| null;
			title?: string | null;
		} & { [key: string]: unknown }
	> | null;
	page_info?:
		| ({
				has_more?: boolean | null;
				limit?: number | null;
				next_before?: string | null | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ModuleDefinitionResponse = {
	data?:
		| ({
				capabilities?: Array<
					| 'ai'
					| 'connections'
					| 'cross-module-access'
					| 'custom-widget'
					| 'dynamic-html'
					| 'email'
					| 'geocoding'
					| 'http'
					| 'scripts'
					| (string & {})
				> | null;
				checksum?: string | null;
				formatVersion?: 1 | null;
				objects?: Array<
					{
						id?: string | null;
						kind?: string | null;
					} & { [key: string]: unknown }
				> | null;
				requiredConnections?: Array<string> | null;
				roles?: Array<
					{
						alias?: string | null;
						name?: string | null;
					} & { [key: string]: unknown }
				> | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ModuleLabelsResponse = {
	data?:
		| ({
				fields?: Array<
					{
						binding?: string | null;
						canRead?: string | null;
						canWrite?: string | null;
						defaultValue?:
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| ((boolean | number | string) | null)
							| Array<string>
							| null;
						expression?: string | null;
						index?: boolean | null;
						isAnniversary?: boolean | null;
						labels?: { [key: string]: string } | null;
						name?: string | null;
						onUpdate?: string | null;
						optionColor?: string | null;
						optionIcon?: string | null;
						optionName?: string | null;
						options?:
							| Array<
									{
										color?: string | null;
										icon?: string | null;
										id?: string | null;
										label?: string | null;
										labels?: { [key: string]: string } | null;
										order?: number | null;
										textColor?: string | null;
									} & { [key: string]: unknown }
							  >
							| string
							| null;
						readRoles?: Array<string> | null;
						refTableName?: string | null;
						required?: boolean | null;
						search?: boolean | null;
						syncedFrom?: string | null;
						type?:
							| 'any'
							| 'appointment'
							| 'boolean'
							| 'choice'
							| 'color'
							| 'date'
							| 'dchoice'
							| 'dmulti'
							| 'file'
							| 'function'
							| 'html'
							| 'icon'
							| 'lambda'
							| 'multi'
							| 'number'
							| 'react'
							| 'reference'
							| 'reverse'
							| 'rowId'
							| 'string'
							| 'styled'
							| 'time'
							| 'timeinterval'
							| 'timestamp'
							| 'unknown'
							| 'user'
							| 'void'
							| (string & {})
							| null;
						unique?: boolean | null;
						variant?: string | null;
						writeRoles?: Array<string> | null;
					} & { [key: string]: unknown }
				> | null;
				module?:
					| ({
							afterOpen?: string | null;
							components?: Array<
								{
									afterHide?: string | null;
									aggregation?:
										| 'avg'
										| 'count'
										| 'max'
										| 'median'
										| 'min'
										| 'sum'
										| (string & {})
										| null;
									annualRecurring?: boolean | null;
									arrangement?:
										| 'grid'
										| 'ltr'
										| 'row'
										| 'ttb'
										| (string & {})
										| null;
									background?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									beforeShow?: string | null;
									border?:
										| ({
												color?: string | null;
												style?:
													| 'dashed'
													| 'dotted'
													| 'double'
													| 'none'
													| 'solid'
													| (string & {})
													| null;
												width?: string | null;
										  } & { [key: string]: unknown })
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									calendarType?: string | null;
									cardBorder?: string | null;
									cardFont?: string | null;
									cardPadding?: number | null;
									cardRadius?: number | null;
									chartConfig?:
										| ({
												areaFill?: 'gradient' | 'solid' | (string & {}) | null;
												chartType?:
													| 'bar'
													| 'line'
													| 'pie'
													| 'funnel'
													| 'ranking'
													| 'board'
													| 'area'
													| 'scatter'
													| 'radar'
													| 'treemap'
													| 'gauge'
													| 'heatmap'
													| 'calendar'
													| 'sankey'
													| (string & {})
													| null;
												colorRange?: Array<unknown> | null;
												dataSets?: Array<
													{
														aggregation?:
															| 'average'
															| 'count'
															| 'max'
															| 'median'
															| 'min'
															| 'none'
															| 'sum'
															| (string & {})
															| null;
														color?: string | null;
														fieldName?: string | null;
														labels?: { [key: string]: string } | null;
													} & { [key: string]: unknown }
												> | null;
												donut?: boolean | null;
												gauge?:
													| ({
															max?: number | null;
															min?: number | null;
															target?: number | null;
															unit?: string | null;
													  } & { [key: string]: unknown })
													| null;
												gridLines?: boolean | null;
												labelPosition?:
													| 'bottom'
													| 'center'
													| 'inside'
													| 'outside'
													| 'top'
													| (string & {})
													| null;
												legend?:
													| ({
															show?: boolean | null;
													  } & { [key: string]: unknown })
													| null;
												limit?: number | null;
												orientation?:
													| 'horizontal'
													| 'vertical'
													| (string & {})
													| null;
												radarShape?:
													| 'circle'
													| 'polygon'
													| (string & {})
													| null;
												seriesAxis?:
													| ({
															fieldName?: string | null | null;
															groupBy?:
																| 'daily'
																| 'monthly'
																| 'none'
																| 'quarterly'
																| 'weekly'
																| 'yearly'
																| (string & {})
																| null;
															show?: boolean | null;
													  } & { [key: string]: unknown })
													| null;
												showDataTable?: boolean | null;
												showLabels?: boolean | null;
												showPoints?: boolean | null;
												showTitle?: boolean | null;
												smooth?: boolean | null;
												stacked?: boolean | null;
												style?:
													| 'default'
													| 'half_donut'
													| 'pad_angle'
													| 'rounded_corner'
													| (string & {})
													| null;
												symbolSize?: number | null;
												tooltips?:
													| ({
															show?: boolean | null;
													  } & { [key: string]: unknown })
													| null;
												xAxis?:
													| ({
															fieldName?: string | null | null;
															groupBy?:
																| 'daily'
																| 'monthly'
																| 'none'
																| 'quarterly'
																| 'weekly'
																| 'yearly'
																| (string & {})
																| null;
															show?: boolean | null;
													  } & { [key: string]: unknown })
													| null;
												yAxis?:
													| ({
															show?: boolean | null;
													  } & { [key: string]: unknown })
													| null;
										  } & { [key: string]: unknown })
										| null;
									color?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									colorFieldName?: string | null;
									constraints?: string | null;
									content?:
										| { [key: string]: string }
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									customStyle?: { [key: string]: unknown } | null;
									dataPoint?: 'conditional' | 'normal' | (string & {}) | null;
									defaultValue?:
										| boolean
										| number
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									disabled?:
										| boolean
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									display?:
										| ({
												color?: string | null;
												format?:
													| 'compact'
													| 'currency'
													| 'number'
													| 'percentage'
													| (string & {})
													| null;
												icon?: string | null;
												trend?:
													| ({
															customPeriodEnd?: string | null;
															customPeriodStart?: string | null;
															format?:
																| 'absolute'
																| 'percentage'
																| (string & {})
																| null;
															isShown?: boolean | null;
															period?:
																| 'custom'
																| 'last_month'
																| 'last_week'
																| 'last_year'
																| 'previous_period'
																| 'yesterday'
																| (string & {})
																| null;
															positiveDirection?:
																| 'down'
																| 'up'
																| (string & {})
																| null;
													  } & { [key: string]: unknown })
													| null;
										  } & { [key: string]: unknown })
										| null;
									displayAs?: string | null;
									expression?: string | null;
									fieldIdDataPoint?:
										| 'conditional'
										| 'normal'
										| (string & {})
										| null;
									fieldIdValue?: string | null;
									fieldName?: string | null;
									filter?: Array<
										{
											field?: string | null;
											id?: string | null;
											operator?: string | null;
											value?: string | null;
										} & { [key: string]: unknown }
									> | null;
									flex?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									ganttConfig?:
										| ({
												baselineEndFieldName?: string | null | null;
												baselineStartFieldName?: string | null | null;
												dependencyDirection?:
													| 'predecessor'
													| 'successor'
													| (string & {})
													| null;
												dependencyFieldName?: string | null | null;
												disableDragAndDrop?: boolean | null;
												endFieldName?: string | null | null;
												hideTitleColumn?: boolean | null;
												hideWeekends?: boolean | null;
												milestoneFieldName?: string | null | null;
												progressFieldName?: string | null | null;
												showCriticalPath?: boolean | null;
												showWeekends?: boolean | null;
												startFieldName?: string | null | null;
												timeScale?:
													| 'day'
													| 'month'
													| 'quarter'
													| 'week'
													| (string & {})
													| null;
												titleColumnFieldName?: string | null | null;
												titleColumnWidth?: number | null;
										  } & { [key: string]: unknown })
										| null;
									gap?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									globalFilterBinding?: Array<string> | null;
									gridPreset?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									groupByFieldName?: string | null;
									height?: number | null;
									icon?:
										| ({
												color?: string | null;
												filling?: 0 | 1 | null;
												icon?: string | null;
										  } & { [key: string]: unknown })
										| null;
									iconLeft?:
										| ({
												color?: string | null;
												filling?: 0 | 1 | null;
												icon?: string | null;
										  } & { [key: string]: unknown })
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									iconRight?:
										| ({
												color?: string | null;
												filling?: 0 | 1 | null;
												icon?: string | null;
										  } & { [key: string]: unknown })
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									id?: string | null;
									imagePosition?:
										| ({
												position?: string | null;
												size?: string | null;
										  } & { [key: string]: unknown })
										| null;
									initialView?:
										| 'fit-markers'
										| 'current-location'
										| (string & {})
										| null;
									isCompact?: boolean | null;
									isHidden?: boolean | null;
									isMarkdownEnabled?: boolean | null;
									isSpreadsheetMode?: boolean | null;
									labelPosition?: string | null;
									labels?: { [key: string]: string } | null;
									mapTypeId?: string | null;
									margin?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									name?: string | null;
									onChange?: string | null;
									onClick?: string | null;
									order?: number | null;
									overflow?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									padding?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									parentId?: string | null;
									placeholder?:
										| { [key: string]: string }
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									quickStyle?:
										| (
												| 'body-md'
												| 'body-sm'
												| 'custom'
												| 'title-lg'
												| 'title-md'
												| 'title-sm'
												| (string & {})
										  )
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									radius?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									remember?:
										| 'localStorage'
										| 'memory'
										| 'url'
										| (string & {})
										| null;
									shadow?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									shadowDom?: boolean | null;
									showAs?: string | null;
									showBulkActions?: boolean | null;
									showCalendarType?: boolean | null;
									showCreateButton?: boolean | null;
									showCreateRow?: boolean | null;
									showDataAs?: string | null;
									showEmptyLane?: boolean | null;
									showLinkExistingRecord?: boolean | null;
									showMetadata?: boolean | null;
									showOutlines?: boolean | null;
									showSearchField?: boolean | null;
									showTimeScaleSelector?: boolean | null;
									showTitle?: boolean | null;
									size?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									tableName?: string | null;
									textAlign?:
										| 'text-center'
										| 'text-left'
										| 'text-right'
										| (string & {})
										| null;
									titleFieldName?: string | null;
									tooltip?: string | null;
									type?: string | null;
									value?: string | null;
									valueSpec?:
										| ({
												type?: string | null;
										  } & { [key: string]: unknown })
										| null;
									valueType?: string | null;
									variant?:
										| string
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									view?:
										| ({
												columns?: Array<
													{
														agg?: string | null;
														conditionalStyling?: Array<
															{
																background?: string | null;
																cell?: string | null;
																color?: string | null;
																icon?: string | null;
																operand?: string | null;
																value?: string | null;
															} & { [key: string]: unknown }
														> | null;
														field?: string | null;
														hidden?: boolean | null;
														id?: string | null;
														labels?: { [key: string]: string } | null;
														order?: number | null;
														pinned?: boolean | null;
														role?: string | null;
														width?: number | null;
													} & { [key: string]: unknown }
												> | null;
												conditionalFormatting?: Array<
													{
														backgroundColor?: string | null;
														bold?: boolean | null;
														comparator?:
															| 'contains'
															| 'does_not_contain'
															| 'ends_with'
															| 'gt'
															| 'gte'
															| 'is'
															| 'is_empty'
															| 'is_not'
															| 'is_not_empty'
															| 'logic'
															| 'lt'
															| 'lte'
															| 'starts_with'
															| (string & {})
															| null;
														expression?: string | null;
														fieldName?: string | null;
														highlightColor?: string | null;
														icon?:
															| ({
																	color?: string | null;
																	filling?: 0 | 1 | null;
																	icon?: string | null;
															  } & { [key: string]: unknown })
															| null;
														id?: string | null;
														italic?: boolean | null;
														order?: number | null;
														strikethrough?: boolean | null;
														target?: 'cell' | 'row' | (string & {}) | null;
														textColor?: string | null;
														value?: unknown | null;
													} & { [key: string]: unknown }
												> | null;
												filter?: Array<
													{
														field?: string | null;
														id?: string | null;
														operator?: string | null;
														value?: string | null;
													} & { [key: string]: unknown }
												> | null;
												groupBy?: Array<
													{
														direction?: 'asc' | 'desc' | (string & {}) | null;
														fieldName?: string | null;
													} & { [key: string]: unknown }
												> | null;
												sort?:
													| ({
															direction?: 'asc' | 'desc' | (string & {}) | null;
															fieldName?: string | null;
													  } & { [key: string]: unknown })
													| null;
										  } & { [key: string]: unknown })
										| null;
									visible?:
										| boolean
										| ({
												$nx?: string | null;
										  } & { [key: string]: unknown })
										| null;
									visibleRoles?: Array<string> | null;
									widgetName?: string | null;
									widgetProps?: {
										[key: string]:
											| boolean
											| number
											| string
											| ({
													$nx?: string | null;
											  } & { [key: string]: unknown });
									} | null;
									width?: number | string | null;
								} & { [key: string]: unknown }
							> | null;
							hideNavigation?: boolean | null;
							icon?:
								| ({
										color?: string | null;
										filling?: 0 | 1 | null;
										icon?: string | null;
								  } & { [key: string]: unknown })
								| null;
							isHidden?: boolean | null;
							labels?: { [key: string]: string } | null;
							moduleId?: string | null;
							name?: string | null;
							openRoles?: Array<string> | null;
							tables?: Array<
								{
									canCreate?: string | null;
									canDelete?: string | null;
									canRead?: string | null;
									canWrite?: string | null;
									createRoles?: Array<string> | null;
									deleteRoles?: Array<string> | null;
									fields?: Array<
										{
											binding?: string | null;
											canRead?: string | null;
											canWrite?: string | null;
											defaultValue?:
												| ({
														$nx?: string | null;
												  } & { [key: string]: unknown })
												| ((boolean | number | string) | null)
												| Array<string>
												| null;
											expression?: string | null;
											index?: boolean | null;
											isAnniversary?: boolean | null;
											labels?: { [key: string]: string } | null;
											name?: string | null;
											onUpdate?: string | null;
											optionColor?: string | null;
											optionIcon?: string | null;
											optionName?: string | null;
											options?:
												| Array<
														{
															color?: string | null;
															icon?: string | null;
															id?: string | null;
															label?: string | null;
															labels?: { [key: string]: string } | null;
															order?: number | null;
															textColor?: string | null;
														} & { [key: string]: unknown }
												  >
												| string
												| null;
											readRoles?: Array<string> | null;
											refTableName?: string | null;
											required?: boolean | null;
											search?: boolean | null;
											syncedFrom?: string | null;
											type?:
												| 'any'
												| 'appointment'
												| 'boolean'
												| 'choice'
												| 'color'
												| 'date'
												| 'dchoice'
												| 'dmulti'
												| 'file'
												| 'function'
												| 'html'
												| 'icon'
												| 'lambda'
												| 'multi'
												| 'number'
												| 'react'
												| 'reference'
												| 'reverse'
												| 'rowId'
												| 'string'
												| 'styled'
												| 'time'
												| 'timeinterval'
												| 'timestamp'
												| 'unknown'
												| 'user'
												| 'void'
												| (string & {})
												| null;
											unique?: boolean | null;
											variant?: string | null;
											writeRoles?: Array<string> | null;
										} & { [key: string]: unknown }
									> | null;
									hasFiles?: boolean | null;
									hasGlobalSearch?: boolean | null;
									hasHistory?: boolean | null;
									icon?:
										| ({
												color?: string | null;
												filling?: 0 | 1 | null;
												icon?: string | null;
										  } & { [key: string]: unknown })
										| null;
									isEmailLinkingEnabled?: boolean | null;
									isHidden?: boolean | null;
									labels?: { [key: string]: string } | null;
									name?: string | null;
									onCreate?: string | null;
									onDelete?: string | null;
									onUpdate?: string | null;
									readRoles?: Array<string> | null;
									writeRoles?: Array<string> | null;
								} & { [key: string]: unknown }
							> | null;
					  } & { [key: string]: unknown })
					| null;
				tables?: Array<
					{
						canCreate?: string | null;
						canDelete?: string | null;
						canRead?: string | null;
						canWrite?: string | null;
						createRoles?: Array<string> | null;
						deleteRoles?: Array<string> | null;
						fields?: Array<
							{
								binding?: string | null;
								canRead?: string | null;
								canWrite?: string | null;
								defaultValue?:
									| ({
											$nx?: string | null;
									  } & { [key: string]: unknown })
									| ((boolean | number | string) | null)
									| Array<string>
									| null;
								expression?: string | null;
								index?: boolean | null;
								isAnniversary?: boolean | null;
								labels?: { [key: string]: string } | null;
								name?: string | null;
								onUpdate?: string | null;
								optionColor?: string | null;
								optionIcon?: string | null;
								optionName?: string | null;
								options?:
									| Array<
											{
												color?: string | null;
												icon?: string | null;
												id?: string | null;
												label?: string | null;
												labels?: { [key: string]: string } | null;
												order?: number | null;
												textColor?: string | null;
											} & { [key: string]: unknown }
									  >
									| string
									| null;
								readRoles?: Array<string> | null;
								refTableName?: string | null;
								required?: boolean | null;
								search?: boolean | null;
								syncedFrom?: string | null;
								type?:
									| 'any'
									| 'appointment'
									| 'boolean'
									| 'choice'
									| 'color'
									| 'date'
									| 'dchoice'
									| 'dmulti'
									| 'file'
									| 'function'
									| 'html'
									| 'icon'
									| 'lambda'
									| 'multi'
									| 'number'
									| 'react'
									| 'reference'
									| 'reverse'
									| 'rowId'
									| 'string'
									| 'styled'
									| 'time'
									| 'timeinterval'
									| 'timestamp'
									| 'unknown'
									| 'user'
									| 'void'
									| (string & {})
									| null;
								unique?: boolean | null;
								variant?: string | null;
								writeRoles?: Array<string> | null;
							} & { [key: string]: unknown }
						> | null;
						hasFiles?: boolean | null;
						hasGlobalSearch?: boolean | null;
						hasHistory?: boolean | null;
						icon?:
							| ({
									color?: string | null;
									filling?: 0 | 1 | null;
									icon?: string | null;
							  } & { [key: string]: unknown })
							| null;
						isEmailLinkingEnabled?: boolean | null;
						isHidden?: boolean | null;
						labels?: { [key: string]: string } | null;
						name?: string | null;
						onCreate?: string | null;
						onDelete?: string | null;
						onUpdate?: string | null;
						readRoles?: Array<string> | null;
						writeRoles?: Array<string> | null;
					} & { [key: string]: unknown }
				> | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ModuleResponse = {
	data?:
		| ({
				afterOpen?: string | null;
				components?: Array<
					{
						afterHide?: string | null;
						aggregation?:
							| 'avg'
							| 'count'
							| 'max'
							| 'median'
							| 'min'
							| 'sum'
							| (string & {})
							| null;
						annualRecurring?: boolean | null;
						arrangement?: 'grid' | 'ltr' | 'row' | 'ttb' | (string & {}) | null;
						background?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						beforeShow?: string | null;
						border?:
							| ({
									color?: string | null;
									style?:
										| 'dashed'
										| 'dotted'
										| 'double'
										| 'none'
										| 'solid'
										| (string & {})
										| null;
									width?: string | null;
							  } & { [key: string]: unknown })
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						calendarType?: string | null;
						cardBorder?: string | null;
						cardFont?: string | null;
						cardPadding?: number | null;
						cardRadius?: number | null;
						chartConfig?:
							| ({
									areaFill?: 'gradient' | 'solid' | (string & {}) | null;
									chartType?:
										| 'bar'
										| 'line'
										| 'pie'
										| 'funnel'
										| 'ranking'
										| 'board'
										| 'area'
										| 'scatter'
										| 'radar'
										| 'treemap'
										| 'gauge'
										| 'heatmap'
										| 'calendar'
										| 'sankey'
										| (string & {})
										| null;
									colorRange?: Array<unknown> | null;
									dataSets?: Array<
										{
											aggregation?:
												| 'average'
												| 'count'
												| 'max'
												| 'median'
												| 'min'
												| 'none'
												| 'sum'
												| (string & {})
												| null;
											color?: string | null;
											fieldName?: string | null;
											labels?: { [key: string]: string } | null;
										} & { [key: string]: unknown }
									> | null;
									donut?: boolean | null;
									gauge?:
										| ({
												max?: number | null;
												min?: number | null;
												target?: number | null;
												unit?: string | null;
										  } & { [key: string]: unknown })
										| null;
									gridLines?: boolean | null;
									labelPosition?:
										| 'bottom'
										| 'center'
										| 'inside'
										| 'outside'
										| 'top'
										| (string & {})
										| null;
									legend?:
										| ({
												show?: boolean | null;
										  } & { [key: string]: unknown })
										| null;
									limit?: number | null;
									orientation?:
										| 'horizontal'
										| 'vertical'
										| (string & {})
										| null;
									radarShape?: 'circle' | 'polygon' | (string & {}) | null;
									seriesAxis?:
										| ({
												fieldName?: string | null | null;
												groupBy?:
													| 'daily'
													| 'monthly'
													| 'none'
													| 'quarterly'
													| 'weekly'
													| 'yearly'
													| (string & {})
													| null;
												show?: boolean | null;
										  } & { [key: string]: unknown })
										| null;
									showDataTable?: boolean | null;
									showLabels?: boolean | null;
									showPoints?: boolean | null;
									showTitle?: boolean | null;
									smooth?: boolean | null;
									stacked?: boolean | null;
									style?:
										| 'default'
										| 'half_donut'
										| 'pad_angle'
										| 'rounded_corner'
										| (string & {})
										| null;
									symbolSize?: number | null;
									tooltips?:
										| ({
												show?: boolean | null;
										  } & { [key: string]: unknown })
										| null;
									xAxis?:
										| ({
												fieldName?: string | null | null;
												groupBy?:
													| 'daily'
													| 'monthly'
													| 'none'
													| 'quarterly'
													| 'weekly'
													| 'yearly'
													| (string & {})
													| null;
												show?: boolean | null;
										  } & { [key: string]: unknown })
										| null;
									yAxis?:
										| ({
												show?: boolean | null;
										  } & { [key: string]: unknown })
										| null;
							  } & { [key: string]: unknown })
							| null;
						color?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						colorFieldName?: string | null;
						constraints?: string | null;
						content?:
							| { [key: string]: string }
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						customStyle?: { [key: string]: unknown } | null;
						dataPoint?: 'conditional' | 'normal' | (string & {}) | null;
						defaultValue?:
							| boolean
							| number
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						disabled?:
							| boolean
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						display?:
							| ({
									color?: string | null;
									format?:
										| 'compact'
										| 'currency'
										| 'number'
										| 'percentage'
										| (string & {})
										| null;
									icon?: string | null;
									trend?:
										| ({
												customPeriodEnd?: string | null;
												customPeriodStart?: string | null;
												format?:
													| 'absolute'
													| 'percentage'
													| (string & {})
													| null;
												isShown?: boolean | null;
												period?:
													| 'custom'
													| 'last_month'
													| 'last_week'
													| 'last_year'
													| 'previous_period'
													| 'yesterday'
													| (string & {})
													| null;
												positiveDirection?:
													| 'down'
													| 'up'
													| (string & {})
													| null;
										  } & { [key: string]: unknown })
										| null;
							  } & { [key: string]: unknown })
							| null;
						displayAs?: string | null;
						expression?: string | null;
						fieldIdDataPoint?: 'conditional' | 'normal' | (string & {}) | null;
						fieldIdValue?: string | null;
						fieldName?: string | null;
						filter?: Array<
							{
								field?: string | null;
								id?: string | null;
								operator?: string | null;
								value?: string | null;
							} & { [key: string]: unknown }
						> | null;
						flex?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						ganttConfig?:
							| ({
									baselineEndFieldName?: string | null | null;
									baselineStartFieldName?: string | null | null;
									dependencyDirection?:
										| 'predecessor'
										| 'successor'
										| (string & {})
										| null;
									dependencyFieldName?: string | null | null;
									disableDragAndDrop?: boolean | null;
									endFieldName?: string | null | null;
									hideTitleColumn?: boolean | null;
									hideWeekends?: boolean | null;
									milestoneFieldName?: string | null | null;
									progressFieldName?: string | null | null;
									showCriticalPath?: boolean | null;
									showWeekends?: boolean | null;
									startFieldName?: string | null | null;
									timeScale?:
										| 'day'
										| 'month'
										| 'quarter'
										| 'week'
										| (string & {})
										| null;
									titleColumnFieldName?: string | null | null;
									titleColumnWidth?: number | null;
							  } & { [key: string]: unknown })
							| null;
						gap?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						globalFilterBinding?: Array<string> | null;
						gridPreset?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						groupByFieldName?: string | null;
						height?: number | null;
						icon?:
							| ({
									color?: string | null;
									filling?: 0 | 1 | null;
									icon?: string | null;
							  } & { [key: string]: unknown })
							| null;
						iconLeft?:
							| ({
									color?: string | null;
									filling?: 0 | 1 | null;
									icon?: string | null;
							  } & { [key: string]: unknown })
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						iconRight?:
							| ({
									color?: string | null;
									filling?: 0 | 1 | null;
									icon?: string | null;
							  } & { [key: string]: unknown })
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						id?: string | null;
						imagePosition?:
							| ({
									position?: string | null;
									size?: string | null;
							  } & { [key: string]: unknown })
							| null;
						initialView?:
							| 'fit-markers'
							| 'current-location'
							| (string & {})
							| null;
						isCompact?: boolean | null;
						isHidden?: boolean | null;
						isMarkdownEnabled?: boolean | null;
						isSpreadsheetMode?: boolean | null;
						labelPosition?: string | null;
						labels?: { [key: string]: string } | null;
						mapTypeId?: string | null;
						margin?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						name?: string | null;
						onChange?: string | null;
						onClick?: string | null;
						order?: number | null;
						overflow?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						padding?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						parentId?: string | null;
						placeholder?:
							| { [key: string]: string }
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						quickStyle?:
							| (
									| 'body-md'
									| 'body-sm'
									| 'custom'
									| 'title-lg'
									| 'title-md'
									| 'title-sm'
									| (string & {})
							  )
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						radius?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						remember?: 'localStorage' | 'memory' | 'url' | (string & {}) | null;
						shadow?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						shadowDom?: boolean | null;
						showAs?: string | null;
						showBulkActions?: boolean | null;
						showCalendarType?: boolean | null;
						showCreateButton?: boolean | null;
						showCreateRow?: boolean | null;
						showDataAs?: string | null;
						showEmptyLane?: boolean | null;
						showLinkExistingRecord?: boolean | null;
						showMetadata?: boolean | null;
						showOutlines?: boolean | null;
						showSearchField?: boolean | null;
						showTimeScaleSelector?: boolean | null;
						showTitle?: boolean | null;
						size?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						tableName?: string | null;
						textAlign?:
							| 'text-center'
							| 'text-left'
							| 'text-right'
							| (string & {})
							| null;
						titleFieldName?: string | null;
						tooltip?: string | null;
						type?: string | null;
						value?: string | null;
						valueSpec?:
							| ({
									type?: string | null;
							  } & { [key: string]: unknown })
							| null;
						valueType?: string | null;
						variant?:
							| string
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						view?:
							| ({
									columns?: Array<
										{
											agg?: string | null;
											conditionalStyling?: Array<
												{
													background?: string | null;
													cell?: string | null;
													color?: string | null;
													icon?: string | null;
													operand?: string | null;
													value?: string | null;
												} & { [key: string]: unknown }
											> | null;
											field?: string | null;
											hidden?: boolean | null;
											id?: string | null;
											labels?: { [key: string]: string } | null;
											order?: number | null;
											pinned?: boolean | null;
											role?: string | null;
											width?: number | null;
										} & { [key: string]: unknown }
									> | null;
									conditionalFormatting?: Array<
										{
											backgroundColor?: string | null;
											bold?: boolean | null;
											comparator?:
												| 'contains'
												| 'does_not_contain'
												| 'ends_with'
												| 'gt'
												| 'gte'
												| 'is'
												| 'is_empty'
												| 'is_not'
												| 'is_not_empty'
												| 'logic'
												| 'lt'
												| 'lte'
												| 'starts_with'
												| (string & {})
												| null;
											expression?: string | null;
											fieldName?: string | null;
											highlightColor?: string | null;
											icon?:
												| ({
														color?: string | null;
														filling?: 0 | 1 | null;
														icon?: string | null;
												  } & { [key: string]: unknown })
												| null;
											id?: string | null;
											italic?: boolean | null;
											order?: number | null;
											strikethrough?: boolean | null;
											target?: 'cell' | 'row' | (string & {}) | null;
											textColor?: string | null;
											value?: unknown | null;
										} & { [key: string]: unknown }
									> | null;
									filter?: Array<
										{
											field?: string | null;
											id?: string | null;
											operator?: string | null;
											value?: string | null;
										} & { [key: string]: unknown }
									> | null;
									groupBy?: Array<
										{
											direction?: 'asc' | 'desc' | (string & {}) | null;
											fieldName?: string | null;
										} & { [key: string]: unknown }
									> | null;
									sort?:
										| ({
												direction?: 'asc' | 'desc' | (string & {}) | null;
												fieldName?: string | null;
										  } & { [key: string]: unknown })
										| null;
							  } & { [key: string]: unknown })
							| null;
						visible?:
							| boolean
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| null;
						visibleRoles?: Array<string> | null;
						widgetName?: string | null;
						widgetProps?: {
							[key: string]:
								| boolean
								| number
								| string
								| ({
										$nx?: string | null;
								  } & { [key: string]: unknown });
						} | null;
						width?: number | string | null;
					} & { [key: string]: unknown }
				> | null;
				hideNavigation?: boolean | null;
				icon?:
					| ({
							color?: string | null;
							filling?: 0 | 1 | null;
							icon?: string | null;
					  } & { [key: string]: unknown })
					| null;
				isHidden?: boolean | null;
				labels?: { [key: string]: string } | null;
				moduleId?: string | null;
				name?: string | null;
				openRoles?: Array<string> | null;
				tables?: Array<
					{
						canCreate?: string | null;
						canDelete?: string | null;
						canRead?: string | null;
						canWrite?: string | null;
						createRoles?: Array<string> | null;
						deleteRoles?: Array<string> | null;
						fields?: Array<
							{
								binding?: string | null;
								canRead?: string | null;
								canWrite?: string | null;
								defaultValue?:
									| ({
											$nx?: string | null;
									  } & { [key: string]: unknown })
									| ((boolean | number | string) | null)
									| Array<string>
									| null;
								expression?: string | null;
								index?: boolean | null;
								isAnniversary?: boolean | null;
								labels?: { [key: string]: string } | null;
								name?: string | null;
								onUpdate?: string | null;
								optionColor?: string | null;
								optionIcon?: string | null;
								optionName?: string | null;
								options?:
									| Array<
											{
												color?: string | null;
												icon?: string | null;
												id?: string | null;
												label?: string | null;
												labels?: { [key: string]: string } | null;
												order?: number | null;
												textColor?: string | null;
											} & { [key: string]: unknown }
									  >
									| string
									| null;
								readRoles?: Array<string> | null;
								refTableName?: string | null;
								required?: boolean | null;
								search?: boolean | null;
								syncedFrom?: string | null;
								type?:
									| 'any'
									| 'appointment'
									| 'boolean'
									| 'choice'
									| 'color'
									| 'date'
									| 'dchoice'
									| 'dmulti'
									| 'file'
									| 'function'
									| 'html'
									| 'icon'
									| 'lambda'
									| 'multi'
									| 'number'
									| 'react'
									| 'reference'
									| 'reverse'
									| 'rowId'
									| 'string'
									| 'styled'
									| 'time'
									| 'timeinterval'
									| 'timestamp'
									| 'unknown'
									| 'user'
									| 'void'
									| (string & {})
									| null;
								unique?: boolean | null;
								variant?: string | null;
								writeRoles?: Array<string> | null;
							} & { [key: string]: unknown }
						> | null;
						hasFiles?: boolean | null;
						hasGlobalSearch?: boolean | null;
						hasHistory?: boolean | null;
						icon?:
							| ({
									color?: string | null;
									filling?: 0 | 1 | null;
									icon?: string | null;
							  } & { [key: string]: unknown })
							| null;
						isEmailLinkingEnabled?: boolean | null;
						isHidden?: boolean | null;
						labels?: { [key: string]: string } | null;
						name?: string | null;
						onCreate?: string | null;
						onDelete?: string | null;
						onUpdate?: string | null;
						readRoles?: Array<string> | null;
						writeRoles?: Array<string> | null;
					} & { [key: string]: unknown }
				> | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ModuleScriptResponse = {
	data?:
		| ({
				code?: string | null;
				id?: string | null;
				moduleName?: string | null;
				name?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ModuleScriptsResponse = {
	data?: Array<
		{
			code?: string | null;
			id?: string | null;
			moduleName?: string | null;
			name?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_PrintReportResponseDto = {
	data?:
		| ({
				fileName?: string | null;
				mimeType?: string | null;
				url?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ReportResponse = {
	data?:
		| ({
				fontFamily?: string | null;
				fontSize?: number | null;
				footHeight?: number | null;
				headHeight?: number | null;
				id?: string | null;
				inlineStyle?: string | null;
				labels?: { [key: string]: string } | null;
				layout?: 'default' | 'dynamic' | (string & {}) | null;
				marginB?: number | null;
				marginL?: number | null;
				marginR?: number | null;
				marginT?: number | null;
				moduleName?: string | null;
				name?: string | null;
				objects?: Array<
					{
						backgroundColor?: string | null;
						base?:
							| 'html'
							| 'image'
							| 'imagefield'
							| 'rev'
							| 'text'
							| (string & {})
							| null;
						borderColor?: string | null;
						borderRadius?: number | null;
						borderStyle?: string | null;
						borderWidth?: number | null;
						expression?: string | null;
						fid?: string | null;
						file?: string | null;
						fn?: string | null;
						fontFamily?: string | null;
						fontSize?: number | null;
						fontStyle?: 'italic' | (string & {}) | null;
						fontWeight?: 'bold' | (string & {}) | null;
						h?: number | null;
						id?: string | null;
						isAutoHeight?: boolean | null;
						lineHeight?: number | null;
						paddingB?: number | null;
						paddingL?: number | null;
						paddingR?: number | null;
						paddingT?: number | null;
						position?: 'foot' | 'head' | 'page' | (string & {}) | null;
						showFoot?: boolean | null;
						showHead?: boolean | null;
						tableBorderStyle?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | null;
						text?: string | null;
						textAlign?: 'center' | 'left' | 'right' | (string & {}) | null;
						textColor?: string | null;
						textDecoration?: 'underline' | (string & {}) | null;
						verticalAlign?: string | null;
						viewConfig?:
							| ({
									columns?: Array<
										{
											agg?: string | null;
											conditionalStyling?: Array<
												{
													background?: string | null;
													cell?: string | null;
													color?: string | null;
													icon?: string | null;
													operand?: string | null;
													value?: string | null;
												} & { [key: string]: unknown }
											> | null;
											field?: string | null;
											hidden?: boolean | null;
											id?: string | null;
											labels?: { [key: string]: string } | null;
											order?: number | null;
											pinned?: boolean | null;
											role?: string | null;
											width?: number | null;
										} & { [key: string]: unknown }
									> | null;
									conditionalFormatting?: Array<
										{
											backgroundColor?: string | null;
											bold?: boolean | null;
											comparator?:
												| 'contains'
												| 'does_not_contain'
												| 'ends_with'
												| 'gt'
												| 'gte'
												| 'is'
												| 'is_empty'
												| 'is_not'
												| 'is_not_empty'
												| 'logic'
												| 'lt'
												| 'lte'
												| 'starts_with'
												| (string & {})
												| null;
											expression?: string | null;
											fieldName?: string | null;
											highlightColor?: string | null;
											icon?:
												| ({
														color?: string | null;
														filling?: 0 | 1 | null;
														icon?: string | null;
												  } & { [key: string]: unknown })
												| null;
											id?: string | null;
											italic?: boolean | null;
											order?: number | null;
											strikethrough?: boolean | null;
											target?: 'cell' | 'row' | (string & {}) | null;
											textColor?: string | null;
											value?: unknown | null;
										} & { [key: string]: unknown }
									> | null;
									filter?: Array<
										{
											field?: string | null;
											id?: string | null;
											operator?: string | null;
											value?: string | null;
										} & { [key: string]: unknown }
									> | null;
									groupBy?: Array<
										{
											direction?: 'asc' | 'desc' | (string & {}) | null;
											fieldName?: string | null;
										} & { [key: string]: unknown }
									> | null;
									search?: string | null;
									sort?:
										| ({
												direction?: 'asc' | 'desc' | (string & {}) | null;
												fieldName?: string | null;
										  } & { [key: string]: unknown })
										| null;
									viewType?:
										| 'Calendar'
										| 'Chart'
										| 'Gallery'
										| 'Gantt'
										| 'Kanban'
										| 'List'
										| 'Maps'
										| 'Pivot'
										| 'Table'
										| (string & {})
										| null;
							  } & { [key: string]: unknown })
							| null;
						w?: number | null;
						x?: number | null;
						y?: number | null;
					} & { [key: string]: unknown }
				> | null;
				paperHeight?: number | null;
				paperWidth?: number | null;
				printAttachments?: boolean | null;
				tableName?: string | null;
				template?:
					| ({
							fileName?: string | null;
							format?: string | null;
					  } & { [key: string]: unknown })
					| null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ReportTemplateResponse = {
	data?:
		| ({
				contentType?: string | null;
				fileName?: string | null;
				format?: string | null;
				uploadedName?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ReportTemplatesResponse = {
	data?: Array<
		{
			contentType?: string | null;
			fileName?: string | null;
			format?: string | null;
			uploadedName?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ReportsResponse = {
	data?: Array<
		{
			fontFamily?: string | null;
			fontSize?: number | null;
			footHeight?: number | null;
			headHeight?: number | null;
			id?: string | null;
			inlineStyle?: string | null;
			labels?: { [key: string]: string } | null;
			layout?: 'default' | 'dynamic' | (string & {}) | null;
			marginB?: number | null;
			marginL?: number | null;
			marginR?: number | null;
			marginT?: number | null;
			moduleName?: string | null;
			name?: string | null;
			objects?: Array<
				{
					backgroundColor?: string | null;
					base?:
						| 'html'
						| 'image'
						| 'imagefield'
						| 'rev'
						| 'text'
						| (string & {})
						| null;
					borderColor?: string | null;
					borderRadius?: number | null;
					borderStyle?: string | null;
					borderWidth?: number | null;
					expression?: string | null;
					fid?: string | null;
					file?: string | null;
					fn?: string | null;
					fontFamily?: string | null;
					fontSize?: number | null;
					fontStyle?: 'italic' | (string & {}) | null;
					fontWeight?: 'bold' | (string & {}) | null;
					h?: number | null;
					id?: string | null;
					isAutoHeight?: boolean | null;
					lineHeight?: number | null;
					paddingB?: number | null;
					paddingL?: number | null;
					paddingR?: number | null;
					paddingT?: number | null;
					position?: 'foot' | 'head' | 'page' | (string & {}) | null;
					showFoot?: boolean | null;
					showHead?: boolean | null;
					tableBorderStyle?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | null;
					text?: string | null;
					textAlign?: 'center' | 'left' | 'right' | (string & {}) | null;
					textColor?: string | null;
					textDecoration?: 'underline' | (string & {}) | null;
					verticalAlign?: string | null;
					viewConfig?:
						| ({
								columns?: Array<
									{
										agg?: string | null;
										conditionalStyling?: Array<
											{
												background?: string | null;
												cell?: string | null;
												color?: string | null;
												icon?: string | null;
												operand?: string | null;
												value?: string | null;
											} & { [key: string]: unknown }
										> | null;
										field?: string | null;
										hidden?: boolean | null;
										id?: string | null;
										labels?: { [key: string]: string } | null;
										order?: number | null;
										pinned?: boolean | null;
										role?: string | null;
										width?: number | null;
									} & { [key: string]: unknown }
								> | null;
								conditionalFormatting?: Array<
									{
										backgroundColor?: string | null;
										bold?: boolean | null;
										comparator?:
											| 'contains'
											| 'does_not_contain'
											| 'ends_with'
											| 'gt'
											| 'gte'
											| 'is'
											| 'is_empty'
											| 'is_not'
											| 'is_not_empty'
											| 'logic'
											| 'lt'
											| 'lte'
											| 'starts_with'
											| (string & {})
											| null;
										expression?: string | null;
										fieldName?: string | null;
										highlightColor?: string | null;
										icon?:
											| ({
													color?: string | null;
													filling?: 0 | 1 | null;
													icon?: string | null;
											  } & { [key: string]: unknown })
											| null;
										id?: string | null;
										italic?: boolean | null;
										order?: number | null;
										strikethrough?: boolean | null;
										target?: 'cell' | 'row' | (string & {}) | null;
										textColor?: string | null;
										value?: unknown | null;
									} & { [key: string]: unknown }
								> | null;
								filter?: Array<
									{
										field?: string | null;
										id?: string | null;
										operator?: string | null;
										value?: string | null;
									} & { [key: string]: unknown }
								> | null;
								groupBy?: Array<
									{
										direction?: 'asc' | 'desc' | (string & {}) | null;
										fieldName?: string | null;
									} & { [key: string]: unknown }
								> | null;
								search?: string | null;
								sort?:
									| ({
											direction?: 'asc' | 'desc' | (string & {}) | null;
											fieldName?: string | null;
									  } & { [key: string]: unknown })
									| null;
								viewType?:
									| 'Calendar'
									| 'Chart'
									| 'Gallery'
									| 'Gantt'
									| 'Kanban'
									| 'List'
									| 'Maps'
									| 'Pivot'
									| 'Table'
									| (string & {})
									| null;
						  } & { [key: string]: unknown })
						| null;
					w?: number | null;
					x?: number | null;
					y?: number | null;
				} & { [key: string]: unknown }
			> | null;
			paperHeight?: number | null;
			paperWidth?: number | null;
			printAttachments?: boolean | null;
			tableName?: string | null;
			template?:
				| ({
						fileName?: string | null;
						format?: string | null;
				  } & { [key: string]: unknown })
				| null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_RolesResponse = {
	roles?: Array<
		{
			id?: string | null;
			name?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_RunResponseDto = {
	data?:
		| ({
				createdAt?: string | null;
				createdBy?: string | null;
				endedAt?: string | null;
				error?:
					| ({
							code?: string | null;
							details?: { [key: string]: string | number } | null;
							message?: string | null;
					  } & { [key: string]: unknown })
					| null;
				id?: string | null;
				result?: unknown | null;
				settings?:
					| ({
							backgroundAfterMs?: number | null | null;
							lockTables?: Array<
								{
									moduleId?: string | null;
									tableId?: string | null;
								} & { [key: string]: unknown }
							> | null;
							maxMs?: number | null;
							notify?:
								| ({
										on?: Array<string> | null;
										to?: Array<string> | null;
								  } & { [key: string]: unknown })
								| null;
							oneAtATime?: string | null;
							onError?: string | null;
							retries?: number | null;
					  } & { [key: string]: unknown })
					| null;
				source?:
					| ({
							client?:
								| 'api'
								| 'deferred'
								| 'trigger'
								| 'web'
								| (string & {})
								| null;
							componentId?: string | null;
							fieldId?: string | null;
							formId?: string | null;
							keyName?: string | null;
							kind?:
								| 'api'
								| 'button'
								| 'deferred'
								| 'script'
								| 'trigger'
								| (string & {})
								| null;
							moduleId?: string | null;
							pageId?: string | null;
							parentRunId?: string | null;
							rowId?: number | string | null;
							tableId?: string | null;
							trigger?:
								| 'create'
								| 'delete'
								| 'field'
								| 'update'
								| (string & {})
								| null;
							viewId?: string | null;
					  } & { [key: string]: unknown })
					| null;
				status?:
					| 'cancelled'
					| 'failed'
					| 'paused'
					| 'queued'
					| 'running'
					| 'succeeded'
					| (string & {})
					| null;
				title?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_SampleDataResponse = {
	created?: { [key: string]: number } | null;
} & { [key: string]: unknown };
type Out_SchemaChangesResponse = {
	data?: Array<
		{
			action?:
				| 'created'
				| 'deleted'
				| 'restored'
				| 'updated'
				| (string & {})
				| null;
			changedAt?: string | null;
			id?: string | null;
			kind?: 'Field' | 'Module' | 'Table' | (string & {}) | null;
		} & { [key: string]: unknown }
	> | null;
	meta?:
		| ({
				asOf?: string | null;
				retentionCutoff?: string | null | null;
		  } & { [key: string]: unknown })
		| null;
	page_info?:
		| ({
				has_more?: boolean | null;
				limit?: number | null;
				offset?: number | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_SetupBatchResponse = {
	changes?:
		| ({
				created?: { [key: string]: number } | null;
				removedObjects?: number | null;
				updated?: { [key: string]: number } | null;
		  } & { [key: string]: unknown })
		| null;
	historyEntryId?: string | null;
	revision?: number | null;
} & { [key: string]: unknown };
type Out_SetupReadResponse = { [key: string]: unknown };
type Out_SetupUndoResponse = {
	removedCreated?: number | null;
	restoredRemoved?: number | null;
	revertedUpdated?: number | null;
	revision?: number | null;
} & { [key: string]: unknown };
type Out_TableResponse = {
	data?:
		| ({
				canCreate?: string | null;
				canDelete?: string | null;
				canRead?: string | null;
				canWrite?: string | null;
				createRoles?: Array<string> | null;
				deleteRoles?: Array<string> | null;
				fields?: Array<
					{
						binding?: string | null;
						canRead?: string | null;
						canWrite?: string | null;
						defaultValue?:
							| ({
									$nx?: string | null;
							  } & { [key: string]: unknown })
							| ((boolean | number | string) | null)
							| Array<string>
							| null;
						expression?: string | null;
						index?: boolean | null;
						isAnniversary?: boolean | null;
						labels?: { [key: string]: string } | null;
						name?: string | null;
						onUpdate?: string | null;
						optionColor?: string | null;
						optionIcon?: string | null;
						optionName?: string | null;
						options?:
							| Array<
									{
										color?: string | null;
										icon?: string | null;
										id?: string | null;
										label?: string | null;
										labels?: { [key: string]: string } | null;
										order?: number | null;
										textColor?: string | null;
									} & { [key: string]: unknown }
							  >
							| string
							| null;
						readRoles?: Array<string> | null;
						refTableName?: string | null;
						required?: boolean | null;
						search?: boolean | null;
						syncedFrom?: string | null;
						type?:
							| 'any'
							| 'appointment'
							| 'boolean'
							| 'choice'
							| 'color'
							| 'date'
							| 'dchoice'
							| 'dmulti'
							| 'file'
							| 'function'
							| 'html'
							| 'icon'
							| 'lambda'
							| 'multi'
							| 'number'
							| 'react'
							| 'reference'
							| 'reverse'
							| 'rowId'
							| 'string'
							| 'styled'
							| 'time'
							| 'timeinterval'
							| 'timestamp'
							| 'unknown'
							| 'user'
							| 'void'
							| (string & {})
							| null;
						unique?: boolean | null;
						variant?: string | null;
						writeRoles?: Array<string> | null;
					} & { [key: string]: unknown }
				> | null;
				hasFiles?: boolean | null;
				hasGlobalSearch?: boolean | null;
				hasHistory?: boolean | null;
				icon?:
					| ({
							color?: string | null;
							filling?: 0 | 1 | null;
							icon?: string | null;
					  } & { [key: string]: unknown })
					| null;
				isEmailLinkingEnabled?: boolean | null;
				isHidden?: boolean | null;
				labels?: { [key: string]: string } | null;
				name?: string | null;
				onCreate?: string | null;
				onDelete?: string | null;
				onUpdate?: string | null;
				readRoles?: Array<string> | null;
				writeRoles?: Array<string> | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_UploadRecordFileResponse = {
	data?:
		| ({
				documentId?: string | null;
				documentVersionId?: string | null;
				fileName?: string | null;
				fileSize?: number | null;
				fileType?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_UpsertReportsResponseDto = {
	data?:
		| ({
				createdAndUpdated?: Array<
					{
						fontFamily?: string | null;
						fontSize?: number | null;
						footHeight?: number | null;
						headHeight?: number | null;
						id?: string | null;
						inlineStyle?: string | null;
						labels?: { [key: string]: string } | null;
						layout?: 'default' | 'dynamic' | (string & {}) | null;
						marginB?: number | null;
						marginL?: number | null;
						marginR?: number | null;
						marginT?: number | null;
						moduleName?: string | null;
						name?: string | null;
						objects?: Array<
							{
								backgroundColor?: string | null;
								base?:
									| 'html'
									| 'image'
									| 'imagefield'
									| 'rev'
									| 'text'
									| (string & {})
									| null;
								borderColor?: string | null;
								borderRadius?: number | null;
								borderStyle?: string | null;
								borderWidth?: number | null;
								expression?: string | null;
								fid?: string | null;
								file?: string | null;
								fn?: string | null;
								fontFamily?: string | null;
								fontSize?: number | null;
								fontStyle?: 'italic' | (string & {}) | null;
								fontWeight?: 'bold' | (string & {}) | null;
								h?: number | null;
								id?: string | null;
								isAutoHeight?: boolean | null;
								lineHeight?: number | null;
								paddingB?: number | null;
								paddingL?: number | null;
								paddingR?: number | null;
								paddingT?: number | null;
								position?: 'foot' | 'head' | 'page' | (string & {}) | null;
								showFoot?: boolean | null;
								showHead?: boolean | null;
								tableBorderStyle?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | null;
								text?: string | null;
								textAlign?: 'center' | 'left' | 'right' | (string & {}) | null;
								textColor?: string | null;
								textDecoration?: 'underline' | (string & {}) | null;
								verticalAlign?: string | null;
								viewConfig?:
									| ({
											columns?: Array<
												{
													agg?: string | null;
													conditionalStyling?: Array<
														{
															background?: string | null;
															cell?: string | null;
															color?: string | null;
															icon?: string | null;
															operand?: string | null;
															value?: string | null;
														} & { [key: string]: unknown }
													> | null;
													field?: string | null;
													hidden?: boolean | null;
													id?: string | null;
													labels?: { [key: string]: string } | null;
													order?: number | null;
													pinned?: boolean | null;
													role?: string | null;
													width?: number | null;
												} & { [key: string]: unknown }
											> | null;
											conditionalFormatting?: Array<
												{
													backgroundColor?: string | null;
													bold?: boolean | null;
													comparator?:
														| 'contains'
														| 'does_not_contain'
														| 'ends_with'
														| 'gt'
														| 'gte'
														| 'is'
														| 'is_empty'
														| 'is_not'
														| 'is_not_empty'
														| 'logic'
														| 'lt'
														| 'lte'
														| 'starts_with'
														| (string & {})
														| null;
													expression?: string | null;
													fieldName?: string | null;
													highlightColor?: string | null;
													icon?:
														| ({
																color?: string | null;
																filling?: 0 | 1 | null;
																icon?: string | null;
														  } & { [key: string]: unknown })
														| null;
													id?: string | null;
													italic?: boolean | null;
													order?: number | null;
													strikethrough?: boolean | null;
													target?: 'cell' | 'row' | (string & {}) | null;
													textColor?: string | null;
													value?: unknown | null;
												} & { [key: string]: unknown }
											> | null;
											filter?: Array<
												{
													field?: string | null;
													id?: string | null;
													operator?: string | null;
													value?: string | null;
												} & { [key: string]: unknown }
											> | null;
											groupBy?: Array<
												{
													direction?: 'asc' | 'desc' | (string & {}) | null;
													fieldName?: string | null;
												} & { [key: string]: unknown }
											> | null;
											search?: string | null;
											sort?:
												| ({
														direction?: 'asc' | 'desc' | (string & {}) | null;
														fieldName?: string | null;
												  } & { [key: string]: unknown })
												| null;
											viewType?:
												| 'Calendar'
												| 'Chart'
												| 'Gallery'
												| 'Gantt'
												| 'Kanban'
												| 'List'
												| 'Maps'
												| 'Pivot'
												| 'Table'
												| (string & {})
												| null;
									  } & { [key: string]: unknown })
									| null;
								w?: number | null;
								x?: number | null;
								y?: number | null;
							} & { [key: string]: unknown }
						> | null;
						paperHeight?: number | null;
						paperWidth?: number | null;
						printAttachments?: boolean | null;
						tableName?: string | null;
						template?:
							| ({
									fileName?: string | null;
									format?: string | null;
							  } & { [key: string]: unknown })
							| null;
					} & { [key: string]: unknown }
				> | null;
				removed?: Array<string> | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_ViewResponse = {
	data?:
		| ({
				annualRecurring?: boolean | null;
				calendarType?: 'day' | 'month' | 'week' | (string & {}) | null;
				chartConfig?:
					| ({
							areaFill?: 'gradient' | 'solid' | (string & {}) | null;
							chartType?:
								| 'bar'
								| 'line'
								| 'pie'
								| 'funnel'
								| 'ranking'
								| 'board'
								| 'area'
								| 'scatter'
								| 'radar'
								| 'treemap'
								| 'gauge'
								| 'heatmap'
								| 'calendar'
								| 'sankey'
								| (string & {})
								| null;
							colorRange?: Array<unknown> | null;
							dataSets?: Array<
								{
									aggregation?:
										| 'average'
										| 'count'
										| 'max'
										| 'median'
										| 'min'
										| 'none'
										| 'sum'
										| (string & {})
										| null;
									color?: string | null;
									fieldName?: string | null;
									labels?: { [key: string]: string } | null;
								} & { [key: string]: unknown }
							> | null;
							donut?: boolean | null;
							gauge?:
								| ({
										max?: number | null;
										min?: number | null;
										target?: number | null;
										unit?: string | null;
								  } & { [key: string]: unknown })
								| null;
							gridLines?: boolean | null;
							labelPosition?:
								| 'bottom'
								| 'center'
								| 'inside'
								| 'outside'
								| 'top'
								| (string & {})
								| null;
							legend?:
								| ({
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							limit?: number | null;
							orientation?: 'horizontal' | 'vertical' | (string & {}) | null;
							radarShape?: 'circle' | 'polygon' | (string & {}) | null;
							seriesAxis?:
								| ({
										fieldName?: string | null | null;
										groupBy?:
											| 'daily'
											| 'monthly'
											| 'none'
											| 'quarterly'
											| 'weekly'
											| 'yearly'
											| (string & {})
											| null;
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							showDataTable?: boolean | null;
							showLabels?: boolean | null;
							showPoints?: boolean | null;
							showTitle?: boolean | null;
							smooth?: boolean | null;
							stacked?: boolean | null;
							style?:
								| 'default'
								| 'half_donut'
								| 'pad_angle'
								| 'rounded_corner'
								| (string & {})
								| null;
							symbolSize?: number | null;
							tooltips?:
								| ({
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							xAxis?:
								| ({
										fieldName?: string | null | null;
										groupBy?:
											| 'daily'
											| 'monthly'
											| 'none'
											| 'quarterly'
											| 'weekly'
											| 'yearly'
											| (string & {})
											| null;
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
							yAxis?:
								| ({
										show?: boolean | null;
								  } & { [key: string]: unknown })
								| null;
					  } & { [key: string]: unknown })
					| null;
				columns?: Array<
					{
						agg?: string | null;
						conditionalStyling?: Array<
							{
								background?: string | null;
								cell?: string | null;
								color?: string | null;
								icon?: string | null;
								operand?: string | null;
								value?: string | null;
							} & { [key: string]: unknown }
						> | null;
						field?: string | null;
						hidden?: boolean | null;
						id?: string | null;
						labels?: { [key: string]: string } | null;
						order?: number | null;
						pinned?: boolean | null;
						role?: string | null;
						width?: number | null;
					} & { [key: string]: unknown }
				> | null;
				conditionalFormatting?: Array<
					{
						backgroundColor?: string | null;
						bold?: boolean | null;
						comparator?:
							| 'contains'
							| 'does_not_contain'
							| 'ends_with'
							| 'gt'
							| 'gte'
							| 'is'
							| 'is_empty'
							| 'is_not'
							| 'is_not_empty'
							| 'logic'
							| 'lt'
							| 'lte'
							| 'starts_with'
							| (string & {})
							| null;
						expression?: string | null;
						fieldName?: string | null;
						highlightColor?: string | null;
						icon?:
							| ({
									color?: string | null;
									filling?: 0 | 1 | null;
									icon?: string | null;
							  } & { [key: string]: unknown })
							| null;
						id?: string | null;
						italic?: boolean | null;
						order?: number | null;
						strikethrough?: boolean | null;
						target?: 'cell' | 'row' | (string & {}) | null;
						textColor?: string | null;
						value?: unknown | null;
					} & { [key: string]: unknown }
				> | null;
				filter?: Array<
					{
						field?: string | null;
						id?: string | null;
						operator?: string | null;
						value?: string | null;
					} & { [key: string]: unknown }
				> | null;
				ganttConfig?:
					| ({
							baselineEndFieldName?: string | null | null;
							baselineStartFieldName?: string | null | null;
							dependencyDirection?:
								| 'predecessor'
								| 'successor'
								| (string & {})
								| null;
							dependencyFieldName?: string | null | null;
							disableDragAndDrop?: boolean | null;
							endFieldName?: string | null | null;
							hideTitleColumn?: boolean | null;
							hideWeekends?: boolean | null;
							milestoneFieldName?: string | null | null;
							progressFieldName?: string | null | null;
							showCriticalPath?: boolean | null;
							showWeekends?: boolean | null;
							startFieldName?: string | null | null;
							timeScale?:
								| 'day'
								| 'month'
								| 'quarter'
								| 'week'
								| (string & {})
								| null;
							titleColumnFieldName?: string | null | null;
							titleColumnWidth?: number | null;
					  } & { [key: string]: unknown })
					| null;
				groupBy?: Array<
					{
						direction?: 'asc' | 'desc' | (string & {}) | null;
						fieldName?: string | null;
					} & { [key: string]: unknown }
				> | null;
				icon?:
					| ({
							color?: string | null;
							filling?: 0 | 1 | null;
							icon?: string | null;
					  } & { [key: string]: unknown })
					| null;
				id?: string | null;
				labels?: { [key: string]: string } | null;
				moduleName?: string | null;
				name?: string | null;
				order?: number | null;
				pivot?:
					| ({
							columns?: Array<
								{
									dateGrouping?:
										| 'day'
										| 'month'
										| 'quarter'
										| 'week'
										| 'year'
										| (string & {})
										| null;
									fieldName?: string | null;
									sort?: 'asc' | 'desc' | (string & {}) | null;
								} & { [key: string]: unknown }
							> | null;
							columnWidths?:
								| ({
										rowHeader?: number | null;
										values?: { [key: string]: number } | null;
								  } & { [key: string]: unknown })
								| null;
							rows?: Array<
								{
									dateGrouping?:
										| 'day'
										| 'month'
										| 'quarter'
										| 'week'
										| 'year'
										| (string & {})
										| null;
									fieldName?: string | null;
									sort?: 'asc' | 'desc' | (string & {}) | null;
								} & { [key: string]: unknown }
							> | null;
							values?: Array<
								{
									agg?:
										| 'avg'
										| 'count'
										| 'max'
										| 'min'
										| 'sum'
										| 'unique'
										| (string & {})
										| null;
									fieldName?: string | null;
								} & { [key: string]: unknown }
							> | null;
					  } & { [key: string]: unknown })
					| null;
				search?: string | null;
				showCalendarType?: boolean | null;
				showSearchField?: boolean | null;
				sort?:
					| ({
							direction?: 'asc' | 'desc' | (string & {}) | null;
							fieldName?: string | null;
					  } & { [key: string]: unknown })
					| null;
				tableName?: string | null;
				type?:
					| 'Calendar'
					| 'Chart'
					| 'Gallery'
					| 'Gantt'
					| 'Kanban'
					| 'List'
					| 'Maps'
					| 'Pivot'
					| 'Table'
					| (string & {})
					| null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_WidgetResponse = {
	data?:
		| ({
				files?: { [key: string]: string } | null;
				moduleName?: string | null;
				name?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_WidgetsResponse = {
	data?: Array<
		{
			files?: Array<string> | null;
			name?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
export type NinoxOperationInputs = {
	'components.create': {
		moduleName: string;
		workspaceId?: string;
		afterHide?: string;
		aggregation?: 'avg' | 'count' | 'max' | 'median' | 'min' | 'sum';
		annualRecurring?: boolean;
		arrangement?: 'grid' | 'ltr' | 'row' | 'ttb';
		background?:
			| string
			| {
					$nx: string;
			  };
		beforeShow?: string;
		border?:
			| {
					color?: string;
					style: 'dashed' | 'dotted' | 'double' | 'none' | 'solid';
					width: string;
			  }
			| {
					$nx: string;
			  };
		calendarType?: string;
		cardBorder?: string;
		cardFont?: string;
		cardPadding?: number;
		cardRadius?: number;
		chartConfig?: {
			areaFill?: 'gradient' | 'solid';
			chartType?:
				| 'bar'
				| 'line'
				| 'pie'
				| 'funnel'
				| 'ranking'
				| 'board'
				| 'area'
				| 'scatter'
				| 'radar'
				| 'treemap'
				| 'gauge'
				| 'heatmap'
				| 'calendar'
				| 'sankey';
			colorRange?: Array<unknown>;
			dataSets?: Array<{
				aggregation?:
					| 'average'
					| 'count'
					| 'max'
					| 'median'
					| 'min'
					| 'none'
					| 'sum';
				color?: string;
				fieldName?: string;
				labels?: { [key: string]: string };
			}>;
			donut?: boolean;
			gauge?: {
				max?: number;
				min?: number;
				target?: number;
				unit?: string;
			};
			gridLines?: boolean;
			labelPosition?: 'bottom' | 'center' | 'inside' | 'outside' | 'top';
			legend?: {
				show?: boolean;
			};
			limit?: number;
			orientation?: 'horizontal' | 'vertical';
			radarShape?: 'circle' | 'polygon';
			seriesAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			showDataTable?: boolean;
			showLabels?: boolean;
			showPoints?: boolean;
			showTitle?: boolean;
			smooth?: boolean;
			stacked?: boolean;
			style?: 'default' | 'half_donut' | 'pad_angle' | 'rounded_corner';
			symbolSize?: number;
			tooltips?: {
				show?: boolean;
			};
			xAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			yAxis?: {
				show?: boolean;
			};
		};
		color?:
			| string
			| {
					$nx: string;
			  };
		colorFieldName?: string;
		constraints?: string;
		content?:
			| { [key: string]: string }
			| {
					$nx: string;
			  };
		customStyle?: { [key: string]: unknown };
		dataPoint?: 'conditional' | 'normal';
		defaultValue?:
			| boolean
			| number
			| string
			| {
					$nx: string;
			  };
		disabled?:
			| boolean
			| {
					$nx: string;
			  };
		display?: {
			color?: string;
			format?: 'compact' | 'currency' | 'number' | 'percentage';
			icon?: string;
			trend?: {
				customPeriodEnd?: string;
				customPeriodStart?: string;
				format: 'absolute' | 'percentage';
				isShown: boolean;
				period?:
					| 'custom'
					| 'last_month'
					| 'last_week'
					| 'last_year'
					| 'previous_period'
					| 'yesterday';
				positiveDirection?: 'down' | 'up';
			};
		};
		displayAs?: 'checkbox' | 'dropdown' | 'switch' | 'tabs';
		expression?: string;
		fieldIdDataPoint?: 'conditional' | 'normal';
		fieldIdValue?: string;
		fieldName?: string;
		filter?: Array<{
			field?: string;
			id: string;
			operator?: string;
			value?: string;
		}>;
		flex?:
			| string
			| {
					$nx: string;
			  };
		ganttConfig?: {
			baselineEndFieldName?: string | null;
			baselineStartFieldName?: string | null;
			dependencyDirection?: 'predecessor' | 'successor';
			dependencyFieldName?: string | null;
			disableDragAndDrop?: boolean;
			endFieldName?: string | null;
			hideTitleColumn?: boolean;
			hideWeekends?: boolean;
			milestoneFieldName?: string | null;
			progressFieldName?: string | null;
			showCriticalPath?: boolean;
			showWeekends?: boolean;
			startFieldName?: string | null;
			timeScale?: 'day' | 'month' | 'quarter' | 'week';
			titleColumnFieldName?: string | null;
			titleColumnWidth?: number;
		};
		gap?:
			| string
			| {
					$nx: string;
			  };
		globalFilterBinding?: Array<string>;
		gridPreset?:
			| string
			| {
					$nx: string;
			  };
		groupByFieldName?: string;
		height?: number;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		iconLeft?:
			| {
					color?: string;
					filling?: 0 | 1;
					icon: string;
			  }
			| {
					$nx: string;
			  };
		iconRight?:
			| {
					color?: string;
					filling?: 0 | 1;
					icon: string;
			  }
			| {
					$nx: string;
			  };
		imagePosition?: {
			position?: string;
			size?: string;
		};
		initialView?: 'fit-markers' | 'current-location';
		isCompact?: boolean;
		isHidden?: boolean;
		isMarkdownEnabled?: boolean;
		isSpreadsheetMode?: boolean;
		labelPosition?: 'hidden' | 'inside' | 'left' | 'top';
		labels?: { [key: string]: string };
		mapTypeId?: string;
		margin?:
			| string
			| {
					$nx: string;
			  };
		name: string;
		onChange?: string;
		onClick?: string;
		overflow?:
			| string
			| {
					$nx: string;
			  };
		padding?:
			| string
			| {
					$nx: string;
			  };
		parentId?: string;
		placeholder?:
			| { [key: string]: string }
			| string
			| {
					$nx: string;
			  };
		quickStyle?:
			| (
					| 'body-md'
					| 'body-sm'
					| 'custom'
					| 'title-lg'
					| 'title-md'
					| 'title-sm'
			  )
			| {
					$nx: string;
			  };
		radius?:
			| string
			| {
					$nx: string;
			  };
		remember?: 'localStorage' | 'memory' | 'url';
		shadow?:
			| string
			| {
					$nx: string;
			  };
		shadowDom?: boolean;
		showAs?: string;
		showBulkActions?: boolean;
		showCalendarType?: boolean;
		showCreateButton?: boolean;
		showCreateRow?: boolean;
		showDataAs?: string;
		showEmptyLane?: boolean;
		showLinkExistingRecord?: boolean;
		showMetadata?: boolean;
		showOutlines?: boolean;
		showSearchField?: boolean;
		showTimeScaleSelector?: boolean;
		showTitle?: boolean;
		size?:
			| ('lg' | 'md' | 'sm')
			| {
					$nx: string;
			  };
		tableName?: string;
		textAlign?: 'text-center' | 'text-left' | 'text-right';
		titleFieldName?: string;
		tooltip?: string;
		type:
			| 'Accordion'
			| 'Button'
			| 'CalendarComponent'
			| 'ChartComponent'
			| 'Container'
			| 'CustomWidget'
			| 'DynamicHTMLComponent'
			| 'FieldComponent'
			| 'GanttComponent'
			| 'InputComponent'
			| 'KanbanComponent'
			| 'MapComponent'
			| 'MetricCardComponent'
			| 'Page'
			| 'TableComponent'
			| 'Tabs'
			| 'Text';
		value?: string;
		valueSpec?:
			| {
					refTableName: string;
					type: 'reference';
			  }
			| {
					emailBody?: string;
					emailSubject?: string;
					maxLength?: number;
					minLength?: number;
					type: 'string';
					variant?:
						| 'email'
						| 'location'
						| 'multiline-text'
						| 'phone'
						| 'text'
						| 'url';
			  }
			| {
					max?: number;
					min?: number;
					numberFormat?: { [key: string]: unknown };
					type: 'number';
			  }
			| {
					options: Array<{
						color?: string;
						icon?: {
							color?: string;
							filling?: 0 | 1;
							icon: string;
						};
						id: string;
						order?: number;
						textColor?: string;
						label?: string;
						labels?: { [key: string]: string };
					}>;
					type: 'choice' | 'multi';
			  }
			| {
					optionColor?: string;
					optionIcon?: string;
					optionName?: string;
					options: string;
					type: 'dchoice' | 'dmulti';
			  }
			| {
					timeintervalFormat?: string;
					type: 'timeinterval';
			  }
			| {
					timeFormat?: string;
					type: 'time';
			  }
			| {
					type: 'file';
					variant?: 'signature';
			  }
			| {
					type:
						| 'appointment'
						| 'boolean'
						| 'color'
						| 'date'
						| 'html'
						| 'icon'
						| 'timestamp'
						| 'user';
			  };
		valueType?:
			| 'any'
			| 'appointment'
			| 'boolean'
			| 'color'
			| 'date'
			| 'html'
			| 'icon'
			| 'number'
			| 'string'
			| 'time'
			| 'timeinterval'
			| 'timestamp';
		variant?:
			| (
					| ''
					| 'email'
					| 'location'
					| 'multiline-text'
					| 'phone'
					| 'slider'
					| 'switch'
					| 'text'
					| 'url'
					| 'bordered'
					| 'default'
					| 'faded'
					| 'flat'
					| 'ghost'
					| 'light'
					| 'shadow'
					| 'solid'
					| 'splitted'
					| 'underlined'
			  )
			| {
					$nx: string;
			  };
		view?: {
			columns?: Array<{
				agg?: string;
				conditionalStyling?: Array<{
					background?: string;
					cell?: string;
					color?: string;
					icon?: string;
					operand: string;
					value: string;
				}>;
				field: string;
				hidden?: boolean;
				id?: string;
				labels?: { [key: string]: string };
				order: number;
				pinned?: boolean;
				role?: string;
				width?: number;
			}>;
			conditionalFormatting?: Array<{
				backgroundColor?: string;
				bold?: boolean;
				comparator:
					| 'contains'
					| 'does_not_contain'
					| 'ends_with'
					| 'gt'
					| 'gte'
					| 'is'
					| 'is_empty'
					| 'is_not'
					| 'is_not_empty'
					| 'logic'
					| 'lt'
					| 'lte'
					| 'starts_with';
				expression?: string;
				fieldName: string;
				highlightColor?: string;
				icon?: {
					color?: string;
					filling?: 0 | 1;
					icon: string;
				};
				id: string;
				italic?: boolean;
				order: number;
				strikethrough?: boolean;
				target: 'cell' | 'row';
				textColor?: string;
				value?: unknown;
			}>;
			filter?: Array<{
				field?: string;
				id: string;
				operator?: string;
				value?: string;
			}>;
			groupBy?: Array<{
				direction?: 'asc' | 'desc';
				fieldName: string;
			}>;
			sort?: {
				direction: 'asc' | 'desc';
				fieldName: string;
			};
		};
		visible?:
			| boolean
			| {
					$nx: string;
			  };
		visibleRoles?: Array<string>;
		widgetName?: string;
		widgetProps?: {
			[key: string]:
				| boolean
				| number
				| string
				| {
						$nx: string;
				  };
		};
		width?: Array<number>;
	};
	'components.delete': {
		componentId: string;
		workspaceId?: string;
	};
	'components.get': {
		componentId: string;
		workspaceId?: string;
	};
	'components.update': {
		componentId: string;
		workspaceId?: string;
		afterHide?: Array<string> | null;
		aggregation?: 'avg' | 'count' | 'max' | 'median' | 'min' | 'sum';
		annualRecurring?: boolean;
		arrangement?: 'grid' | 'ltr' | 'row' | 'ttb';
		background?:
			| string
			| {
					$nx: string;
			  };
		beforeShow?: Array<string> | null;
		border?:
			| {
					color?: string;
					style: 'dashed' | 'dotted' | 'double' | 'none' | 'solid';
					width: string;
			  }
			| {
					$nx: string;
			  };
		calendarType?: string;
		cardBorder?: string;
		cardFont?: string;
		cardPadding?: number;
		cardRadius?: number;
		chartConfig?: {
			areaFill?: 'gradient' | 'solid';
			chartType?:
				| 'bar'
				| 'line'
				| 'pie'
				| 'funnel'
				| 'ranking'
				| 'board'
				| 'area'
				| 'scatter'
				| 'radar'
				| 'treemap'
				| 'gauge'
				| 'heatmap'
				| 'calendar'
				| 'sankey';
			colorRange?: Array<unknown>;
			dataSets?: Array<{
				aggregation?:
					| 'average'
					| 'count'
					| 'max'
					| 'median'
					| 'min'
					| 'none'
					| 'sum';
				color?: string;
				fieldName?: string;
				labels?: { [key: string]: string };
			}>;
			donut?: boolean;
			gauge?: {
				max?: number;
				min?: number;
				target?: number;
				unit?: string;
			};
			gridLines?: boolean;
			labelPosition?: 'bottom' | 'center' | 'inside' | 'outside' | 'top';
			legend?: {
				show?: boolean;
			};
			limit?: number;
			orientation?: 'horizontal' | 'vertical';
			radarShape?: 'circle' | 'polygon';
			seriesAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			showDataTable?: boolean;
			showLabels?: boolean;
			showPoints?: boolean;
			showTitle?: boolean;
			smooth?: boolean;
			stacked?: boolean;
			style?: 'default' | 'half_donut' | 'pad_angle' | 'rounded_corner';
			symbolSize?: number;
			tooltips?: {
				show?: boolean;
			};
			xAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			yAxis?: {
				show?: boolean;
			};
		};
		color?:
			| string
			| {
					$nx: string;
			  };
		colorFieldName?: string;
		constraints?: Array<string> | null;
		content?:
			| { [key: string]: string }
			| {
					$nx: string;
			  };
		customStyle?: { [key: string]: unknown };
		dataPoint?: 'conditional' | 'normal';
		defaultValue?:
			| boolean
			| number
			| string
			| {
					$nx: string;
			  };
		disabled?:
			| boolean
			| {
					$nx: string;
			  };
		display?: {
			color?: string;
			format?: 'compact' | 'currency' | 'number' | 'percentage';
			icon?: string;
			trend?: {
				customPeriodEnd?: string;
				customPeriodStart?: string;
				format: 'absolute' | 'percentage';
				isShown: boolean;
				period?:
					| 'custom'
					| 'last_month'
					| 'last_week'
					| 'last_year'
					| 'previous_period'
					| 'yesterday';
				positiveDirection?: 'down' | 'up';
			};
		};
		displayAs?: 'checkbox' | 'dropdown' | 'switch' | 'tabs';
		expression?: Array<string> | null;
		fieldIdDataPoint?: 'conditional' | 'normal';
		fieldIdValue?: string;
		fieldName?: string;
		filter?: Array<{
			field?: string;
			id: string;
			operator?: string;
			value?: string;
		}>;
		flex?:
			| string
			| {
					$nx: string;
			  };
		ganttConfig?: {
			baselineEndFieldName?: string | null;
			baselineStartFieldName?: string | null;
			dependencyDirection?: 'predecessor' | 'successor';
			dependencyFieldName?: string | null;
			disableDragAndDrop?: boolean;
			endFieldName?: string | null;
			hideTitleColumn?: boolean;
			hideWeekends?: boolean;
			milestoneFieldName?: string | null;
			progressFieldName?: string | null;
			showCriticalPath?: boolean;
			showWeekends?: boolean;
			startFieldName?: string | null;
			timeScale?: 'day' | 'month' | 'quarter' | 'week';
			titleColumnFieldName?: string | null;
			titleColumnWidth?: number;
		};
		gap?:
			| string
			| {
					$nx: string;
			  };
		globalFilterBinding?: Array<string>;
		gridPreset?:
			| string
			| {
					$nx: string;
			  };
		groupByFieldName?: string;
		height?: number;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		iconLeft?:
			| {
					color?: string;
					filling?: 0 | 1;
					icon: string;
			  }
			| {
					$nx: string;
			  };
		iconRight?:
			| {
					color?: string;
					filling?: 0 | 1;
					icon: string;
			  }
			| {
					$nx: string;
			  };
		imagePosition?: {
			position?: string;
			size?: string;
		};
		initialView?: 'fit-markers' | 'current-location';
		isCompact?: boolean;
		isHidden?: boolean;
		isMarkdownEnabled?: boolean;
		isSpreadsheetMode?: boolean;
		labelPosition?: 'hidden' | 'inside' | 'left' | 'top';
		labels?: { [key: string]: string };
		mapTypeId?: string;
		margin?:
			| string
			| {
					$nx: string;
			  };
		name?: string;
		onChange?: Array<string> | null;
		onClick?: Array<string> | null;
		overflow?:
			| string
			| {
					$nx: string;
			  };
		padding?:
			| string
			| {
					$nx: string;
			  };
		parentId?: string;
		placeholder?:
			| { [key: string]: string }
			| string
			| {
					$nx: string;
			  };
		quickStyle?:
			| (
					| 'body-md'
					| 'body-sm'
					| 'custom'
					| 'title-lg'
					| 'title-md'
					| 'title-sm'
			  )
			| {
					$nx: string;
			  };
		radius?:
			| string
			| {
					$nx: string;
			  };
		remember?: 'localStorage' | 'memory' | 'url';
		shadow?:
			| string
			| {
					$nx: string;
			  };
		shadowDom?: boolean;
		showAs?: string;
		showBulkActions?: boolean;
		showCalendarType?: boolean;
		showCreateButton?: boolean;
		showCreateRow?: boolean;
		showDataAs?: Array<string> | null;
		showEmptyLane?: boolean;
		showLinkExistingRecord?: boolean;
		showMetadata?: boolean;
		showOutlines?: boolean;
		showSearchField?: boolean;
		showTimeScaleSelector?: boolean;
		showTitle?: boolean;
		size?:
			| ('lg' | 'md' | 'sm')
			| {
					$nx: string;
			  };
		tableName?: string;
		textAlign?: 'text-center' | 'text-left' | 'text-right';
		titleFieldName?: string;
		tooltip?: string;
		type?:
			| 'Accordion'
			| 'Button'
			| 'CalendarComponent'
			| 'ChartComponent'
			| 'Container'
			| 'CustomWidget'
			| 'DynamicHTMLComponent'
			| 'FieldComponent'
			| 'GanttComponent'
			| 'InputComponent'
			| 'KanbanComponent'
			| 'MapComponent'
			| 'MetricCardComponent'
			| 'Page'
			| 'TableComponent'
			| 'Tabs'
			| 'Text';
		value?: string;
		valueSpec?:
			| {
					refTableName: string;
					type: 'reference';
			  }
			| {
					emailBody?: string;
					emailSubject?: string;
					maxLength?: number;
					minLength?: number;
					type: 'string';
					variant?:
						| 'email'
						| 'location'
						| 'multiline-text'
						| 'phone'
						| 'text'
						| 'url';
			  }
			| {
					max?: number;
					min?: number;
					numberFormat?: { [key: string]: unknown };
					type: 'number';
			  }
			| {
					options: Array<{
						color?: string;
						icon?: {
							color?: string;
							filling?: 0 | 1;
							icon: string;
						};
						id: string;
						order?: number;
						textColor?: string;
						label?: string;
						labels?: { [key: string]: string };
					}>;
					type: 'choice' | 'multi';
			  }
			| {
					optionColor?: string;
					optionIcon?: string;
					optionName?: string;
					options: string;
					type: 'dchoice' | 'dmulti';
			  }
			| {
					timeintervalFormat?: string;
					type: 'timeinterval';
			  }
			| {
					timeFormat?: string;
					type: 'time';
			  }
			| {
					type: 'file';
					variant?: 'signature';
			  }
			| {
					type:
						| 'appointment'
						| 'boolean'
						| 'color'
						| 'date'
						| 'html'
						| 'icon'
						| 'timestamp'
						| 'user';
			  };
		valueType?:
			| 'any'
			| 'appointment'
			| 'boolean'
			| 'color'
			| 'date'
			| 'html'
			| 'icon'
			| 'number'
			| 'string'
			| 'time'
			| 'timeinterval'
			| 'timestamp';
		variant?:
			| (
					| ''
					| 'email'
					| 'location'
					| 'multiline-text'
					| 'phone'
					| 'slider'
					| 'switch'
					| 'text'
					| 'url'
					| 'bordered'
					| 'default'
					| 'faded'
					| 'flat'
					| 'ghost'
					| 'light'
					| 'shadow'
					| 'solid'
					| 'splitted'
					| 'underlined'
			  )
			| {
					$nx: string;
			  };
		view?: {
			columns?: Array<{
				agg?: string;
				conditionalStyling?: Array<{
					background?: string;
					cell?: string;
					color?: string;
					icon?: string;
					operand: string;
					value: string;
				}>;
				field: string;
				hidden?: boolean;
				id?: string;
				labels?: { [key: string]: string };
				order: number;
				pinned?: boolean;
				role?: string;
				width?: number;
			}>;
			conditionalFormatting?: Array<{
				backgroundColor?: string;
				bold?: boolean;
				comparator:
					| 'contains'
					| 'does_not_contain'
					| 'ends_with'
					| 'gt'
					| 'gte'
					| 'is'
					| 'is_empty'
					| 'is_not'
					| 'is_not_empty'
					| 'logic'
					| 'lt'
					| 'lte'
					| 'starts_with';
				expression?: string;
				fieldName: string;
				highlightColor?: string;
				icon?: {
					color?: string;
					filling?: 0 | 1;
					icon: string;
				};
				id: string;
				italic?: boolean;
				order: number;
				strikethrough?: boolean;
				target: 'cell' | 'row';
				textColor?: string;
				value?: unknown;
			}>;
			filter?: Array<{
				field?: string;
				id: string;
				operator?: string;
				value?: string;
			}>;
			groupBy?: Array<{
				direction?: 'asc' | 'desc';
				fieldName: string;
			}>;
			sort?: {
				direction: 'asc' | 'desc';
				fieldName: string;
			} | null;
		};
		visible?:
			| boolean
			| {
					$nx: string;
			  };
		visibleRoles?: Array<string> | null;
		widgetName?: string;
		widgetProps?: {
			[key: string]:
				| boolean
				| number
				| string
				| {
						$nx: string;
				  };
		};
		width?: Array<number>;
	};
	'fields.createBatch': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		fields: Array<{
			canRead?: string;
			canWrite?: string;
			expression?: string;
			labels: { [key: string]: string };
			name: string;
			optionColor?: string;
			optionIcon?: string;
			optionName?: string;
			options?:
				| Array<{
						color?: string;
						icon?: string;
						id?: string;
						label: string;
						labels?: { [key: string]: string };
						order?: number;
						previousId?: string;
						textColor?: string;
				  }>
				| string;
			refTableName?: string | null;
			showInTable?: boolean;
			type:
				| 'string'
				| 'html'
				| 'number'
				| 'boolean'
				| 'choice'
				| 'dchoice'
				| 'multi'
				| 'dmulti'
				| 'file'
				| 'date'
				| 'timestamp'
				| 'time'
				| 'timeinterval'
				| 'appointment'
				| 'icon'
				| 'color'
				| 'user'
				| 'reference'
				| 'reverse'
				| 'function';
			variant?:
				| 'multiline-text'
				| 'text'
				| 'phone'
				| 'email'
				| 'url'
				| 'location'
				| 'signature';
			defaultValue?:
				| (
						| {
								$nx: string;
						  }
						| Array<string>
						| boolean
						| number
						| string
				  )
				| null;
			index?: boolean;
			isAnniversary?: boolean;
			onUpdate?: string;
			readRoles?: Array<'admin' | 'editor' | 'user'>;
			required?: boolean;
			search?: boolean;
			unique?: boolean;
			writeRoles?: Array<'admin' | 'editor' | 'user'>;
		}>;
	};
	'fields.deleteBatch': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		fieldNames: Array<string>;
	};
	'fields.get': {
		fieldName: string;
		moduleName: string;
		tableName: string;
		workspaceId?: string;
	};
	'fields.update': {
		fieldName: string;
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		canRead?: string | null;
		canWrite?: string | null;
		expression?: string;
		labels?: { [key: string]: string };
		name?: string;
		optionColor?: string;
		optionIcon?: string;
		optionName?: string;
		options?:
			| Array<{
					color?: string;
					icon?: string;
					id?: string;
					label: string;
					labels?: { [key: string]: string };
					order?: number;
					previousId?: string;
					textColor?: string;
			  }>
			| string;
		defaultValue?:
			| (
					| {
							$nx: string;
					  }
					| Array<string>
					| boolean
					| number
					| string
			  )
			| null;
		index?: boolean;
		isAnniversary?: boolean;
		onUpdate?: string;
		readRoles?: Array<'admin' | 'editor' | 'user'>;
		required?: boolean;
		search?: boolean;
		unique?: boolean;
		writeRoles?: Array<'admin' | 'editor' | 'user'>;
	};
	'fields.updateBatch': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		fields: Array<{
			canRead?: string | null;
			canWrite?: string | null;
			expression?: string;
			labels?: { [key: string]: string };
			name?: string;
			optionColor?: string;
			optionIcon?: string;
			optionName?: string;
			options?:
				| Array<{
						color?: string;
						icon?: string;
						id?: string;
						label: string;
						labels?: { [key: string]: string };
						order?: number;
						previousId?: string;
						textColor?: string;
				  }>
				| string;
			defaultValue?:
				| (
						| {
								$nx: string;
						  }
						| Array<string>
						| boolean
						| number
						| string
				  )
				| null;
			index?: boolean;
			isAnniversary?: boolean;
			onUpdate?: string;
			readRoles?: Array<'admin' | 'editor' | 'user'>;
			required?: boolean;
			search?: boolean;
			unique?: boolean;
			writeRoles?: Array<'admin' | 'editor' | 'user'>;
			fieldName: string;
		}>;
	};
	'files.completeUpload': {
		workspaceId?: string;
		contentType: string;
		documentId: string;
		documentVersionId: string;
		etags: Array<string>;
		fileName: string;
		fileSize: number;
		uploadId: string;
	};
	'files.createUploadUrl': {
		workspaceId?: string;
		contentType: string;
		parts: number;
	};
	'files.uploadToRecord': {
		moduleName: string;
		recordId: number;
		tableName: string;
		workspaceId?: string;
		file: FileInput;
	};
	'functions.create': {
		moduleName: string;
		workspaceId?: string;
		code: string;
		name: string;
	};
	'functions.delete': {
		moduleName: string;
		workspaceId?: string;
		scriptName: string;
	};
	'functions.get': {
		moduleName: string;
		workspaceId?: string;
		scriptName: string;
	};
	'functions.list': {
		moduleName: string;
		workspaceId?: string;
	};
	'functions.update': {
		moduleName: string;
		workspaceId?: string;
		scriptName: string;
		code?: string;
		name?: string;
	};
	'functions.validate': {
		moduleId: string;
		workspaceId?: string;
		code: string;
		mode?: 'standard' | 'dynamic-html' | 'module-script';
		name?: string;
		tableId?: string;
	};
	'history.feed': {
		workspaceId?: string;
		cursor?: string;
		limit?: number;
	};
	'layout.applyBatch': {
		moduleId: string;
		workspaceId?: string;
		create?: Array<{ [key: string]: unknown }>;
		remove?: Array<{ [key: string]: unknown }>;
		update?: Array<{ [key: string]: unknown }>;
		expectedRevision?: number;
		operations?: {
			create?: Array<{ [key: string]: unknown }>;
			remove?: Array<{ [key: string]: unknown }>;
			update?: Array<{ [key: string]: unknown }>;
		};
		reason?: string;
	};
	'layout.getPage': {
		moduleId: string;
		workspaceId?: string;
		componentId: string;
	};
	'layout.validatePage': {
		moduleId: string;
		workspaceId?: string;
		componentId: string;
	};
	'modules.addSampleData': {
		moduleId: string;
		workspaceId?: string;
		tables: { [key: string]: Array<{ [key: string]: unknown }> };
	};
	'modules.applyDefinition': {
		moduleName: string;
		workspaceId?: string;
		capabilities?: Array<string>;
		checksum?: string;
		documentation?: { [key: string]: string };
		formatVersion: 1;
		gettingStartedComponentId?: string;
		objects: Array<
			{
				id: string;
				kind: string;
			} & { [key: string]: unknown }
		>;
		requiredConnections?: Array<string>;
		roles?: Array<
			{
				alias: string;
				name: string;
			} & { [key: string]: unknown }
		>;
	};
	'modules.create': {
		workspaceId?: string;
		afterOpen?: string;
		name: string;
		hideNavigation?: boolean;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		isHidden?: boolean;
		labels?: { [key: string]: string };
		openRoles?: Array<'admin' | 'editor'>;
	};
	'modules.delete': {
		moduleName: string;
		workspaceId?: string;
	};
	'modules.draftDefinition': {
		moduleName: string;
		workspaceId?: string;
		create?: Array<{ [key: string]: unknown }>;
		remove?: Array<{ [key: string]: unknown }>;
		update?: Array<{ [key: string]: unknown }>;
		operations?: {
			create?: Array<{ [key: string]: unknown }>;
			remove?: Array<{ [key: string]: unknown }>;
			update?: Array<{ [key: string]: unknown }>;
		};
	};
	'modules.getDefinition': {
		moduleName: string;
		workspaceId?: string;
	};
	'modules.update': {
		moduleName: string;
		workspaceId?: string;
		afterOpen?: Array<string> | null;
		name?: string;
		hideNavigation?: boolean;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		isHidden?: boolean;
		labels?: { [key: string]: string };
		openRoles?: Array<'admin' | 'editor'> | null;
	};
	'modules.updateLabels': {
		moduleName: string;
		workspaceId?: string;
		labels?: { [key: string]: string };
		tables?: {
			[key: string]: {
				fields?: {
					[key: string]: {
						labels?: { [key: string]: string };
						options?: Array<{
							id: string;
							labels: { [key: string]: string };
						}>;
					};
				};
				labels?: { [key: string]: string };
			};
		};
	};
	'objects.browse': {
		workspaceId?: string;
		kind?:
			| 'Page'
			| 'Component'
			| 'DataClass'
			| 'DataModelView'
			| 'Edge'
			| 'Field'
			| 'Flow'
			| 'FlowVersion'
			| 'Module'
			| 'ModuleScript'
			| 'Report'
			| 'Step'
			| 'Table'
			| 'View'
			| 'Workspace';
		limit?: number;
		moduleId?: string;
		nameContains?: string;
		offset?: number;
	};
	'objects.get': {
		moduleId: string;
		workspaceId?: string;
		kind: string;
		objectId: string;
	};
	'records.importCsv': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		file: FileInput;
		hasHeader?: boolean;
		delimiter?: string;
		quoteChar?: string;
		encoding?:
			| 'utf8'
			| 'ascii'
			| 'latin1'
			| 'iso-latin1'
			| 'utf16'
			| 'windows-cp1252';
		importMode?: 'append' | 'update' | 'upsert';
		numberFormat?: 'us' | 'european';
		batchSize?: number;
		mappings?: string;
	};
	'reports.create': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		fontFamily?: string;
		fontSize?: number;
		footHeight?: number;
		headHeight?: number;
		inlineStyle?: string;
		labels?: { [key: string]: string };
		marginB?: number;
		marginL?: number;
		marginR?: number;
		marginT?: number;
		name: string;
		objects?: Array<{
			backgroundColor?: string;
			base: 'html' | 'image' | 'imagefield' | 'rev' | 'text';
			borderColor?: string;
			borderRadius?: number;
			borderStyle?: string;
			borderWidth?: number;
			expression?: string;
			fid?: string;
			file?: string;
			fn?: string;
			fontFamily?: string;
			fontSize?: number;
			fontStyle?: 'italic';
			fontWeight?: 'bold';
			h: number;
			id?: string;
			isAutoHeight?: boolean;
			lineHeight?: number;
			paddingB?: number;
			paddingL?: number;
			paddingR?: number;
			paddingT?: number;
			position: 'foot' | 'head' | 'page';
			showFoot?: boolean;
			showHead?: boolean;
			tableBorderStyle?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			text?: string;
			textAlign?: 'center' | 'left' | 'right';
			textColor?: string;
			textDecoration?: 'underline';
			verticalAlign?: string;
			viewConfig?: {
				columns: Array<{
					agg?: string;
					conditionalStyling?: Array<{
						background?: string;
						cell?: string;
						color?: string;
						icon?: string;
						operand: string;
						value: string;
					}>;
					field: string;
					hidden?: boolean;
					id?: string;
					labels?: { [key: string]: string };
					order: number;
					pinned?: boolean;
					role?: string;
					width?: number;
				}>;
				conditionalFormatting?: Array<{
					backgroundColor?: string;
					bold?: boolean;
					comparator:
						| 'contains'
						| 'does_not_contain'
						| 'ends_with'
						| 'gt'
						| 'gte'
						| 'is'
						| 'is_empty'
						| 'is_not'
						| 'is_not_empty'
						| 'logic'
						| 'lt'
						| 'lte'
						| 'starts_with';
					expression?: string;
					fieldName: string;
					highlightColor?: string;
					icon?: {
						color?: string;
						filling?: 0 | 1;
						icon: string;
					};
					id: string;
					italic?: boolean;
					order: number;
					strikethrough?: boolean;
					target: 'cell' | 'row';
					textColor?: string;
					value?: unknown;
				}>;
				filter?: Array<{
					field?: string;
					id: string;
					operator?: string;
					value?: string;
				}>;
				groupBy?: Array<{
					direction?: 'asc' | 'desc';
					fieldName: string;
				}>;
				search?: string;
				sort?: {
					direction: 'asc' | 'desc';
					fieldName: string;
				};
				viewType:
					| 'Calendar'
					| 'Chart'
					| 'Gallery'
					| 'Gantt'
					| 'Kanban'
					| 'List'
					| 'Maps'
					| 'Pivot'
					| 'Table';
			};
			w: number;
			x: number;
			y: number;
		}>;
		paperHeight?: number;
		paperWidth?: number;
		printAttachments?: boolean;
	};
	'reports.delete': {
		reportId: string;
		workspaceId?: string;
	};
	'reports.deleteTemplate': {
		reportId: string;
		workspaceId?: string;
		fileName: string;
	};
	'reports.downloadTemplate': {
		reportId: string;
		workspaceId?: string;
		fileName: string;
	};
	'reports.get': {
		reportId: string;
		workspaceId?: string;
	};
	'reports.list': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
	};
	'reports.listTemplates': {
		reportId: string;
		workspaceId?: string;
	};
	'reports.print': {
		reportId: string;
		workspaceId?: string;
		rowId: number;
		rowIds?: Array<number>;
	};
	'reports.update': {
		reportId: string;
		workspaceId?: string;
		fontFamily?: string;
		fontSize?: number;
		footHeight?: number;
		headHeight?: number;
		inlineStyle?: string;
		labels?: { [key: string]: string };
		marginB?: number;
		marginL?: number;
		marginR?: number;
		marginT?: number;
		name?: string;
		objects?: Array<{
			backgroundColor?: string;
			base: 'html' | 'image' | 'imagefield' | 'rev' | 'text';
			borderColor?: string;
			borderRadius?: number;
			borderStyle?: string;
			borderWidth?: number;
			expression?: string;
			fid?: string;
			file?: string;
			fn?: string;
			fontFamily?: string;
			fontSize?: number;
			fontStyle?: 'italic';
			fontWeight?: 'bold';
			h: number;
			id?: string;
			isAutoHeight?: boolean;
			lineHeight?: number;
			paddingB?: number;
			paddingL?: number;
			paddingR?: number;
			paddingT?: number;
			position: 'foot' | 'head' | 'page';
			showFoot?: boolean;
			showHead?: boolean;
			tableBorderStyle?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			text?: string;
			textAlign?: 'center' | 'left' | 'right';
			textColor?: string;
			textDecoration?: 'underline';
			verticalAlign?: string;
			viewConfig?: {
				columns: Array<{
					agg?: string;
					conditionalStyling?: Array<{
						background?: string;
						cell?: string;
						color?: string;
						icon?: string;
						operand: string;
						value: string;
					}>;
					field: string;
					hidden?: boolean;
					id?: string;
					labels?: { [key: string]: string };
					order: number;
					pinned?: boolean;
					role?: string;
					width?: number;
				}>;
				conditionalFormatting?: Array<{
					backgroundColor?: string;
					bold?: boolean;
					comparator:
						| 'contains'
						| 'does_not_contain'
						| 'ends_with'
						| 'gt'
						| 'gte'
						| 'is'
						| 'is_empty'
						| 'is_not'
						| 'is_not_empty'
						| 'logic'
						| 'lt'
						| 'lte'
						| 'starts_with';
					expression?: string;
					fieldName: string;
					highlightColor?: string;
					icon?: {
						color?: string;
						filling?: 0 | 1;
						icon: string;
					};
					id: string;
					italic?: boolean;
					order: number;
					strikethrough?: boolean;
					target: 'cell' | 'row';
					textColor?: string;
					value?: unknown;
				}>;
				filter?: Array<{
					field?: string;
					id: string;
					operator?: string;
					value?: string;
				}>;
				groupBy?: Array<{
					direction?: 'asc' | 'desc';
					fieldName: string;
				}>;
				search?: string;
				sort?: {
					direction: 'asc' | 'desc';
					fieldName: string;
				};
				viewType:
					| 'Calendar'
					| 'Chart'
					| 'Gallery'
					| 'Gantt'
					| 'Kanban'
					| 'List'
					| 'Maps'
					| 'Pivot'
					| 'Table';
			};
			w: number;
			x: number;
			y: number;
		}>;
		paperHeight?: number;
		paperWidth?: number;
		printAttachments?: boolean;
		output?: {
			customDataExpression?: string;
			format?:
				| 'pdf'
				| 'docx'
				| 'odt'
				| 'png'
				| 'jpg'
				| 'xlsx'
				| 'ods'
				| 'csv'
				| 'pptx'
				| 'odp'
				| 'xml'
				| 'idml';
			pdfPassword?: string;
			pdfVersion?:
				| 'default'
				| '1.5'
				| '1.6'
				| '1.7'
				| 'pdf-a-1'
				| 'pdf-a-2'
				| 'pdf-a-3';
			recursionLevel?: number;
			testPrint?: boolean;
		};
	};
	'reports.uploadTemplate': {
		reportId: string;
		workspaceId?: string;
		file: FileInput;
	};
	'roles.ensure': {
		workspaceId?: string;
		roles: Array<{
			description?: string;
			name: string;
		}>;
	};
	'roles.list': {
		workspaceId?: string;
	};
	'runs.cancel': {
		runId: string;
		workspaceId?: string;
	};
	'runs.get': {
		runId: string;
		workspaceId?: string;
		wait?: number;
	};
	'runs.list': {
		workspaceId?: string;
		before?: string;
		createdBy?: string;
		from?: string;
		limit?: number;
		source?: 'api' | 'button' | 'deferred' | 'script' | 'trigger';
		status?:
			| 'cancelled'
			| 'failed'
			| 'paused'
			| 'queued'
			| 'running'
			| 'succeeded';
		to?: string;
	};
	'runs.listEvents': {
		runId: string;
		workspaceId?: string;
	};
	'schema.applyBatch': {
		moduleId: string;
		workspaceId?: string;
		create?: Array<{ [key: string]: unknown }>;
		remove?: Array<{ [key: string]: unknown }>;
		update?: Array<{ [key: string]: unknown }>;
		expectedRevision?: number;
		operations?: {
			create?: Array<{ [key: string]: unknown }>;
			remove?: Array<{ [key: string]: unknown }>;
			update?: Array<{ [key: string]: unknown }>;
		};
		reason?: string;
	};
	'schema.changes': {
		workspaceId?: string;
		asOf?: string;
		limit?: number;
		offset?: number;
		sinceSeq?: unknown;
		sinceSq?: unknown;
		since: string;
	};
	'schema.get': {
		workspaceId?: string;
		limit?: number;
		moduleId?: string;
		moduleName?: string;
		offset?: number;
	};
	'schema.undo': {
		moduleId: string;
		workspaceId?: string;
		historyEntryId: string;
	};
	'scripts.executeAsync': {
		workspaceId?: string;
		moduleName: string;
		rowId?: number;
		script: string;
		tableName?: string;
		callbackUrl?: string;
	};
	'settings.applyBatch': {
		moduleId: string;
		workspaceId?: string;
		expectedRevision?: number;
		reason?: string;
		update: Array<{ [key: string]: unknown }>;
	};
	'tables.update': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		labels?: { [key: string]: string };
		name?: string;
		canCreate?: string | null;
		canDelete?: string | null;
		canRead?: string | null;
		canWrite?: string | null;
		createRoles?: Array<'admin' | 'editor'>;
		deleteRoles?: Array<'admin' | 'editor'>;
		hasFiles?: boolean;
		hasGlobalSearch?: boolean;
		hasHistory?: boolean;
		isEmailLinkingEnabled?: boolean;
		isHidden?: boolean;
		onCreate?: string;
		onDelete?: string;
		onUpdate?: string;
		readRoles?: Array<'admin' | 'editor'>;
		writeRoles?: Array<'admin' | 'editor'>;
	};
	'views.create': {
		moduleName: string;
		tableName: string;
		workspaceId?: string;
		annualRecurring?: boolean;
		calendarType?: 'day' | 'month' | 'week';
		chartConfig?: {
			areaFill?: 'gradient' | 'solid';
			chartType?:
				| 'bar'
				| 'line'
				| 'pie'
				| 'funnel'
				| 'ranking'
				| 'board'
				| 'area'
				| 'scatter'
				| 'radar'
				| 'treemap'
				| 'gauge'
				| 'heatmap'
				| 'calendar'
				| 'sankey';
			colorRange?: Array<unknown>;
			dataSets?: Array<{
				aggregation?:
					| 'average'
					| 'count'
					| 'max'
					| 'median'
					| 'min'
					| 'none'
					| 'sum';
				color?: string;
				fieldName?: string;
				labels?: { [key: string]: string };
			}>;
			donut?: boolean;
			gauge?: {
				max?: number;
				min?: number;
				target?: number;
				unit?: string;
			};
			gridLines?: boolean;
			labelPosition?: 'bottom' | 'center' | 'inside' | 'outside' | 'top';
			legend?: {
				show?: boolean;
			};
			limit?: number;
			orientation?: 'horizontal' | 'vertical';
			radarShape?: 'circle' | 'polygon';
			seriesAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			showDataTable?: boolean;
			showLabels?: boolean;
			showPoints?: boolean;
			showTitle?: boolean;
			smooth?: boolean;
			stacked?: boolean;
			style?: 'default' | 'half_donut' | 'pad_angle' | 'rounded_corner';
			symbolSize?: number;
			tooltips?: {
				show?: boolean;
			};
			xAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			yAxis?: {
				show?: boolean;
			};
		};
		columns: Array<{
			agg?: string;
			conditionalStyling?: Array<{
				background?: string;
				cell?: string;
				color?: string;
				icon?: string;
				operand: string;
				value: string;
			}>;
			field: string;
			hidden?: boolean;
			id?: string;
			labels?: { [key: string]: string };
			order: number;
			pinned?: boolean;
			role?: string;
			width?: number;
		}>;
		conditionalFormatting?: Array<{
			backgroundColor?: string;
			bold?: boolean;
			comparator:
				| 'contains'
				| 'does_not_contain'
				| 'ends_with'
				| 'gt'
				| 'gte'
				| 'is'
				| 'is_empty'
				| 'is_not'
				| 'is_not_empty'
				| 'logic'
				| 'lt'
				| 'lte'
				| 'starts_with';
			expression?: string;
			fieldName: string;
			highlightColor?: string;
			icon?: {
				color?: string;
				filling?: 0 | 1;
				icon: string;
			};
			id: string;
			italic?: boolean;
			order: number;
			strikethrough?: boolean;
			target: 'cell' | 'row';
			textColor?: string;
			value?: unknown;
		}>;
		filter?: Array<{
			field?: string;
			id: string;
			operator?: string;
			value?: string;
		}>;
		ganttConfig?: {
			baselineEndFieldName?: string | null;
			baselineStartFieldName?: string | null;
			dependencyDirection?: 'predecessor' | 'successor';
			dependencyFieldName?: string | null;
			disableDragAndDrop?: boolean;
			endFieldName?: string | null;
			hideTitleColumn?: boolean;
			hideWeekends?: boolean;
			milestoneFieldName?: string | null;
			progressFieldName?: string | null;
			showCriticalPath?: boolean;
			showWeekends?: boolean;
			startFieldName?: string | null;
			timeScale?: 'day' | 'month' | 'quarter' | 'week';
			titleColumnFieldName?: string | null;
			titleColumnWidth?: number;
		};
		groupBy?: Array<{
			direction?: 'asc' | 'desc';
			fieldName: string;
		}>;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		labels?: { [key: string]: string };
		name: string;
		pivot?: {
			columns?: Array<{
				dateGrouping?: 'day' | 'month' | 'quarter' | 'week' | 'year';
				fieldName: string;
				sort?: 'asc' | 'desc';
			}>;
			columnWidths?: {
				rowHeader?: number;
				values?: { [key: string]: number };
			};
			rows?: Array<{
				dateGrouping?: 'day' | 'month' | 'quarter' | 'week' | 'year';
				fieldName: string;
				sort?: 'asc' | 'desc';
			}>;
			values?: Array<{
				agg: 'avg' | 'count' | 'max' | 'min' | 'sum' | 'unique';
				fieldName: string;
			}>;
		};
		search?: string;
		showCalendarType?: boolean;
		showSearchField?: boolean;
		sort?: {
			direction?: 'asc' | 'desc';
			fieldName?: string;
		};
		type:
			| 'Calendar'
			| 'Chart'
			| 'Gallery'
			| 'Gantt'
			| 'Kanban'
			| 'List'
			| 'Maps'
			| 'Pivot'
			| 'Table';
	};
	'views.delete': {
		viewId: string;
		workspaceId?: string;
	};
	'views.exportXlsx': {
		viewId: string;
		workspaceId?: string;
	};
	'views.get': {
		viewId: string;
		workspaceId?: string;
	};
	'views.update': {
		viewId: string;
		workspaceId?: string;
		annualRecurring?: boolean;
		calendarType?: 'day' | 'month' | 'week';
		chartConfig?: {
			areaFill?: 'gradient' | 'solid';
			chartType?:
				| 'bar'
				| 'line'
				| 'pie'
				| 'funnel'
				| 'ranking'
				| 'board'
				| 'area'
				| 'scatter'
				| 'radar'
				| 'treemap'
				| 'gauge'
				| 'heatmap'
				| 'calendar'
				| 'sankey';
			colorRange?: Array<unknown>;
			dataSets?: Array<{
				aggregation?:
					| 'average'
					| 'count'
					| 'max'
					| 'median'
					| 'min'
					| 'none'
					| 'sum';
				color?: string;
				fieldName?: string;
				labels?: { [key: string]: string };
			}>;
			donut?: boolean;
			gauge?: {
				max?: number;
				min?: number;
				target?: number;
				unit?: string;
			};
			gridLines?: boolean;
			labelPosition?: 'bottom' | 'center' | 'inside' | 'outside' | 'top';
			legend?: {
				show?: boolean;
			};
			limit?: number;
			orientation?: 'horizontal' | 'vertical';
			radarShape?: 'circle' | 'polygon';
			seriesAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			showDataTable?: boolean;
			showLabels?: boolean;
			showPoints?: boolean;
			showTitle?: boolean;
			smooth?: boolean;
			stacked?: boolean;
			style?: 'default' | 'half_donut' | 'pad_angle' | 'rounded_corner';
			symbolSize?: number;
			tooltips?: {
				show?: boolean;
			};
			xAxis?: {
				fieldName?: string | null;
				groupBy?:
					| 'daily'
					| 'monthly'
					| 'none'
					| 'quarterly'
					| 'weekly'
					| 'yearly';
				show?: boolean;
			};
			yAxis?: {
				show?: boolean;
			};
		};
		columns?: Array<{
			agg?: string;
			conditionalStyling?: Array<{
				background?: string;
				cell?: string;
				color?: string;
				icon?: string;
				operand: string;
				value: string;
			}>;
			field: string;
			hidden?: boolean;
			id?: string;
			labels?: { [key: string]: string };
			order: number;
			pinned?: boolean;
			role?: string;
			width?: number;
		}>;
		conditionalFormatting?: Array<{
			backgroundColor?: string;
			bold?: boolean;
			comparator:
				| 'contains'
				| 'does_not_contain'
				| 'ends_with'
				| 'gt'
				| 'gte'
				| 'is'
				| 'is_empty'
				| 'is_not'
				| 'is_not_empty'
				| 'logic'
				| 'lt'
				| 'lte'
				| 'starts_with';
			expression?: string;
			fieldName: string;
			highlightColor?: string;
			icon?: {
				color?: string;
				filling?: 0 | 1;
				icon: string;
			};
			id: string;
			italic?: boolean;
			order: number;
			strikethrough?: boolean;
			target: 'cell' | 'row';
			textColor?: string;
			value?: unknown;
		}>;
		filter?: Array<{
			field?: string;
			id: string;
			operator?: string;
			value?: string;
		}>;
		ganttConfig?: {
			baselineEndFieldName?: string | null;
			baselineStartFieldName?: string | null;
			dependencyDirection?: 'predecessor' | 'successor';
			dependencyFieldName?: string | null;
			disableDragAndDrop?: boolean;
			endFieldName?: string | null;
			hideTitleColumn?: boolean;
			hideWeekends?: boolean;
			milestoneFieldName?: string | null;
			progressFieldName?: string | null;
			showCriticalPath?: boolean;
			showWeekends?: boolean;
			startFieldName?: string | null;
			timeScale?: 'day' | 'month' | 'quarter' | 'week';
			titleColumnFieldName?: string | null;
			titleColumnWidth?: number;
		};
		groupBy?: Array<{
			direction?: 'asc' | 'desc';
			fieldName: string;
		}>;
		icon?: {
			color?: string;
			filling?: 0 | 1;
			icon?: string;
		};
		labels?: { [key: string]: string };
		name?: string;
		pivot?: {
			columns?: Array<{
				dateGrouping?: 'day' | 'month' | 'quarter' | 'week' | 'year';
				fieldName: string;
				sort?: 'asc' | 'desc';
			}>;
			columnWidths?: {
				rowHeader?: number | null;
				values?: { [key: string]: number | null };
			};
			rows?: Array<{
				dateGrouping?: 'day' | 'month' | 'quarter' | 'week' | 'year';
				fieldName: string;
				sort?: 'asc' | 'desc';
			}>;
			values?: Array<{
				agg: 'avg' | 'count' | 'max' | 'min' | 'sum' | 'unique';
				fieldName: string;
			}>;
		};
		search?: string;
		showCalendarType?: boolean;
		showSearchField?: boolean;
		sort?: {
			direction: 'asc' | 'desc';
			fieldName: string;
		} | null;
		type?:
			| 'Calendar'
			| 'Chart'
			| 'Gallery'
			| 'Gantt'
			| 'Kanban'
			| 'List'
			| 'Maps'
			| 'Pivot'
			| 'Table';
	};
	'webhooks.create': {
		workspaceId?: string;
		customHeaders?: { [key: string]: string };
		direction: 'outgoing';
		enabled: boolean;
		name: string;
		payloadMode: 'record' | 'id' | 'none';
		signatureMode: 'standard' | 'body_only';
		url: string;
	};
	'webhooks.delete': {
		webhookId: string;
		workspaceId?: string;
	};
	'webhooks.get': {
		webhookId: string;
		workspaceId?: string;
	};
	'webhooks.list': {
		workspaceId?: string;
	};
	'widgets.create': {
		moduleName: string;
		workspaceId?: string;
		files: { [key: string]: string };
		name: string;
	};
	'widgets.delete': {
		moduleName: string;
		workspaceId?: string;
		widgetName: string;
	};
	'widgets.get': {
		moduleName: string;
		workspaceId?: string;
		widgetName: string;
	};
	'widgets.list': {
		moduleName: string;
		workspaceId?: string;
	};
	'widgets.update': {
		moduleName: string;
		workspaceId?: string;
		widgetName: string;
		files: { [key: string]: string | null };
	};
};
export type NinoxOperationOutputs = {
	'components.create': Out_ComponentResponse;
	'components.delete': Out_DeleteComponentResponse;
	'components.get': Out_ComponentResponse;
	'components.update': Out_ComponentResponse;
	'fields.createBatch': Out_FieldsResponse;
	'fields.deleteBatch': Out_FieldsResponse;
	'fields.get': Out_FieldResponse;
	'fields.update': Out_FieldResponse;
	'fields.updateBatch': Out_FieldsResponse;
	'files.completeUpload': Out_CompleteFileUploadResponse;
	'files.createUploadUrl': Out_GenerateFileUploadUrlResponse;
	'files.uploadToRecord': Out_UploadRecordFileResponse;
	'functions.create': Out_ModuleScriptResponse;
	'functions.delete': Out_DeleteModuleScriptResponse;
	'functions.get': Out_ModuleScriptResponse;
	'functions.list': Out_ModuleScriptsResponse;
	'functions.update': Out_ModuleScriptResponse;
	'functions.validate': Out_SetupReadResponse;
	'history.feed': Out_HistoryFeedResponse;
	'layout.applyBatch': Out_SetupBatchResponse;
	'layout.getPage': Out_SetupReadResponse;
	'layout.validatePage': Out_SetupReadResponse;
	'modules.addSampleData': Out_SampleDataResponse;
	'modules.applyDefinition': Out_ApplyModuleDefinitionResponse;
	'modules.create': Out_ModuleResponse;
	'modules.delete': Out_DeleteModuleResponse;
	'modules.draftDefinition': Out_ModuleDefinitionResponse;
	'modules.getDefinition': Out_ModuleDefinitionResponse;
	'modules.update': Out_ModuleResponse;
	'modules.updateLabels': Out_ModuleLabelsResponse;
	'objects.browse': Out_SetupReadResponse;
	'objects.get': Out_SetupReadResponse;
	'records.importCsv': Out_ImportCSVResponse;
	'reports.create': Out_UpsertReportsResponseDto | Out_ReportResponse;
	'reports.delete': Out_DeleteReportResponse;
	'reports.deleteTemplate': Out_DeleteReportTemplateResponse;
	'reports.downloadTemplate': FileOutput;
	'reports.get': Out_ReportResponse;
	'reports.list': Out_ReportsResponse;
	'reports.listTemplates': Out_ReportTemplatesResponse;
	'reports.print': Out_PrintReportResponseDto;
	'reports.update': Out_ReportResponse;
	'reports.uploadTemplate': Out_ReportTemplateResponse;
	'roles.ensure': Out_EnsuredRolesResponse;
	'roles.list': Out_RolesResponse;
	'runs.cancel': Out_CancelScriptRunResponseDto;
	'runs.get': Out_RunResponseDto;
	'runs.list': Out_ListScriptRunsResponseDto;
	'runs.listEvents': Out_ListScriptRunEventsResponseDto;
	'schema.applyBatch': Out_SetupBatchResponse;
	'schema.changes': Out_SchemaChangesResponse;
	'schema.get': Out_SetupReadResponse;
	'schema.undo': Out_SetupUndoResponse;
	'scripts.executeAsync': Out_ExecRunAcceptedResponseDto;
	'settings.applyBatch': Out_SetupBatchResponse;
	'tables.update': Out_TableResponse;
	'views.create': Out_ViewResponse;
	'views.delete': Out_DeleteViewResponse;
	'views.exportXlsx': FileOutput;
	'views.get': Out_ViewResponse;
	'views.update': Out_ViewResponse;
	'webhooks.create': {
		signingSecret?: string | null;
		webhook?:
			| ({
					createdAt?: string | null;
					customHeaderNames?: Array<string> | null;
					direction?: 'outgoing' | (string & {}) | null;
					enabled?: boolean | null;
					failingSince?: string | null | null;
					id?: string | null;
					name?: string | null;
					oldSecretExpiresAt?: string | null | null;
					payloadMode?: 'record' | 'id' | 'none' | (string & {}) | null;
					secretPrefix?: string | null;
					signatureMode?: 'standard' | 'body_only' | (string & {}) | null;
					status?: 'active' | 'paused' | 'auto_disabled' | (string & {}) | null;
					updatedAt?: string | null;
					url?: string | null;
			  } & { [key: string]: unknown })
			| null;
	} & { [key: string]: unknown };
	'webhooks.delete': {
		deleted?: true | null;
	} & { [key: string]: unknown };
	'webhooks.get': {
		createdAt?: string | null;
		customHeaderNames?: Array<string> | null;
		direction?: 'outgoing' | (string & {}) | null;
		enabled?: boolean | null;
		failingSince?: string | null | null;
		id?: string | null;
		name?: string | null;
		oldSecretExpiresAt?: string | null | null;
		payloadMode?: 'record' | 'id' | 'none' | (string & {}) | null;
		secretPrefix?: string | null;
		signatureMode?: 'standard' | 'body_only' | (string & {}) | null;
		status?: 'active' | 'paused' | 'auto_disabled' | (string & {}) | null;
		updatedAt?: string | null;
		url?: string | null;
	} & { [key: string]: unknown };
	'webhooks.list': Array<
		{
			createdAt?: string | null;
			customHeaderNames?: Array<string> | null;
			direction?: 'outgoing' | (string & {}) | null;
			enabled?: boolean | null;
			failingSince?: string | null | null;
			id?: string | null;
			name?: string | null;
			oldSecretExpiresAt?: string | null | null;
			payloadMode?: 'record' | 'id' | 'none' | (string & {}) | null;
			secretPrefix?: string | null;
			signatureMode?: 'standard' | 'body_only' | (string & {}) | null;
			status?: 'active' | 'paused' | 'auto_disabled' | (string & {}) | null;
			updatedAt?: string | null;
			url?: string | null;
		} & { [key: string]: unknown }
	>;
	'widgets.create': Out_WidgetResponse;
	'widgets.delete': Out_DeleteWidgetResponse;
	'widgets.get': Out_WidgetResponse;
	'widgets.list': Out_WidgetsResponse;
	'widgets.update': Out_WidgetResponse;
};
export type NinoxOperationId = keyof NinoxOperationInputs;
