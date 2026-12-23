// Generated from Ninox's OpenAPI 1.0.0 (go.ninox.com/api/docs-json, fetched 2026-12-17). Run the Ninox generator (corsair-brain kits/plugin-gen/ninox) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	SchemaChangesResponse: () => ({
		required: ['data', 'meta', 'page_info'],
		type: 'object',
		properties: {
			data: {
				description: 'One entry per recorded change, oldest first',
				type: 'array',
				items: {
					required: ['action', 'changedAt', 'id', 'kind'],
					type: 'object',
					properties: {
						action: {
							description: 'What happened to the object',
							enum: ['created', 'deleted', 'restored', 'updated'],
							type: 'string',
						},
						changedAt: {
							description: 'When the change happened (ISO 8601)',
							type: 'string',
						},
						id: { description: 'Object id', type: 'string' },
						kind: {
							description: 'Kind of schema object',
							enum: ['Field', 'Module', 'Table'],
							type: 'string',
						},
					},
				},
			},
			meta: {
				type: 'object',
				properties: {
					asOf: {
						description: 'Server timestamp to pass as `since` on the next poll',
						type: 'string',
					},
					retentionCutoff: {
						description:
							'Oldest change still readable under the workspace plan (ISO 8601), or null for unlimited retention. A `since` older than this has gaps — do a full schema fetch instead',
						nullable: true,
						type: 'string',
					},
				},
			},
			page_info: {
				description: 'Pagination information',
				type: 'object',
				properties: {
					has_more: {
						description: 'Whether more results are available',
						type: 'boolean',
					},
					limit: { description: 'Maximum results per page', type: 'number' },
					offset: { description: 'Current offset', type: 'number' },
				},
			},
		},
	}),
	SetupBatchResponse: () => ({
		required: ['changes', 'historyEntryId', 'revision'],
		type: 'object',
		properties: {
			changes: {
				additionalProperties: {},
				type: 'object',
				properties: {
					created: { additionalProperties: { type: 'number' }, type: 'object' },
					removedObjects: { type: 'number' },
					updated: { additionalProperties: { type: 'number' }, type: 'object' },
				},
			},
			historyEntryId: { description: 'Pass to the undo route', type: 'string' },
			revision: {
				description: 'The schema revision after the change',
				type: 'number',
			},
		},
	}),
	SetupReadResponse: () => ({
		additionalProperties: {},
		type: 'object',
		properties: {},
	}),
	SetupUndoResponse: () => ({
		required: [
			'removedCreated',
			'restoredRemoved',
			'revertedUpdated',
			'revision',
		],
		type: 'object',
		properties: {
			removedCreated: { type: 'number' },
			restoredRemoved: { type: 'number' },
			revertedUpdated: { type: 'number' },
			revision: { type: 'number' },
		},
	}),
	TableResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Table details',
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
	}),
	UploadRecordFileResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description:
					'The file now attached to the record. The same object can also be stored in a file-type field',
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
	UpsertReportsResponseDto: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				type: 'object',
				properties: {
					createdAndUpdated: {
						description: 'Reports created or updated, in request order',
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
								fontFamily: {
									description: 'Default font family',
									type: 'string',
								},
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
											borderStyle: {
												description: 'Border style',
												type: 'string',
											},
											borderWidth: {
												description: 'Border width',
												type: 'number',
											},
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
											fontFamily: {
												description: 'Font family',
												type: 'string',
											},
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
												description:
													'Bottom padding, for html/rev/text objects',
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
												description:
													'Vertical alignment, for html/text objects',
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
																value: {
																	description: 'Value compared against',
																},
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
					removed: {
						description: 'Ids of reports the batch removed',
						type: 'array',
						items: { type: 'string' },
					},
				},
			},
		},
	}),
	ViewResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'View details',
				type: 'object',
				properties: {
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
						description:
							'Chart configuration (chart type, axes, datasets), for Chart views',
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
								value: {
									description: 'Value compared against',
									type: 'string',
								},
							},
						},
					},
					ganttConfig: {
						description:
							'Which fields the bars/milestones/dependencies are read from, for Gantt views',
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
					id: { description: 'View id', type: 'string' },
					labels: {
						description: 'View labels (localized)',
						additionalProperties: { type: 'string' },
						type: 'object',
					},
					moduleName: { description: 'Module name', type: 'string' },
					name: { description: 'View name', type: 'string' },
					order: { description: 'View display order', type: 'number' },
					pivot: {
						description:
							'Pivot configuration (row/column/value axes), for Pivot views',
						required: ['columns', 'rows', 'values'],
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
					tableName: { description: 'Table name', type: 'string' },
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
			},
		},
	}),
	WidgetResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Widget with the content of its files',
				type: 'object',
				properties: {
					files: {
						description:
							'Text content of each file, by path inside the widget folder',
						additionalProperties: { type: 'string' },
						type: 'object',
					},
					moduleName: { description: 'Module name', type: 'string' },
					name: {
						description:
							'Widget folder name, the widgetName a CustomWidget component points to',
						type: 'string',
					},
				},
			},
		},
	}),
	WidgetsResponse: () => ({
		required: ['data'],
		type: 'object',
		properties: {
			data: {
				description: 'Widgets of the module, in name order',
				type: 'array',
				items: {
					required: ['files', 'name'],
					type: 'object',
					properties: {
						files: {
							description:
								'Paths of the files inside the widget folder, in path order',
							type: 'array',
							items: { type: 'string' },
						},
						name: {
							description:
								'Widget folder name, the widgetName a CustomWidget component points to',
							type: 'string',
						},
					},
				},
			},
		},
	}),
};
