// Generated from developers.notion.com/openapi.json (Notion-Version 2026-12-01). Run the Notion generator (corsair-brain kits/plugin-gen/notion) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData0: Record<string, () => unknown> = {
	agentIdParentForBlockBasedObjectResponse: () => ({
		required: ['type', 'agent_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The parent type.',
				const: 'agent_id',
				type: 'string',
			},
			agent_id: {
				description: 'The ID of the parent agent.',
				$ref: 'idResponse',
			},
		},
	}),
	annotationRequest: () => ({
		type: 'object',
		properties: {
			bold: {
				description: 'Whether the text is formatted as bold.',
				type: 'boolean',
			},
			italic: {
				description: 'Whether the text is formatted as italic.',
				type: 'boolean',
			},
			strikethrough: {
				description: 'Whether the text is formatted with a strikethrough.',
				type: 'boolean',
			},
			underline: {
				description: 'Whether the text is formatted with an underline.',
				type: 'boolean',
			},
			code: {
				description: 'Whether the text is formatted as code.',
				type: 'boolean',
			},
			color: { description: 'The color of the text.', $ref: 'apiColor' },
		},
	}),
	annotationResponse: () => ({
		required: ['bold', 'italic', 'strikethrough', 'underline', 'code', 'color'],
		additionalProperties: false,
		type: 'object',
		properties: {
			bold: { type: 'boolean' },
			italic: { type: 'boolean' },
			strikethrough: { type: 'boolean' },
			underline: { type: 'boolean' },
			code: { type: 'boolean' },
			color: { $ref: 'apiColor' },
		},
	}),
	apiColor: () => ({
		description:
			'One of: `default`, `gray`, `brown`, `orange`, `yellow`, `green`, `blue`, `purple`, `pink`, `red`, `default_background`, `gray_background`, `brown_background`, `orange_background`, `yellow_background`, `green_background`, `blue_background`, `purple_background`, `pink_background`, `red_background`',
		enum: [
			'default',
			'gray',
			'brown',
			'orange',
			'yellow',
			'green',
			'blue',
			'purple',
			'pink',
			'red',
			'default_background',
			'gray_background',
			'brown_background',
			'orange_background',
			'yellow_background',
			'green_background',
			'blue_background',
			'purple_background',
			'pink_background',
			'red_background',
		],
		type: 'string',
	}),
	apiTranscriptionStatus: () => ({
		enum: [
			'transcription_not_started',
			'transcription_paused',
			'transcription_in_progress',
			'transcription_failed',
			'summary_in_progress',
			'notes_ready',
		],
		type: 'string',
	}),
	arrayBasedPropertyValueResponse: () => ({
		oneOf: [
			{ $ref: 'titleArrayBasedPropertyValueResponse' },
			{ $ref: 'richTextArrayBasedPropertyValueResponse' },
			{ $ref: 'peopleArrayBasedPropertyValueResponse' },
			{ $ref: 'relationArrayBasedPropertyValueResponse' },
		],
	}),
	arrayPartialRollupValueResponse: () => ({
		required: ['type', 'array'],
		type: 'object',
		properties: {
			type: { description: 'Always `array`', const: 'array', type: 'string' },
			array: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'simpleOrArrayPropertyValueResponse' },
			},
		},
	}),
	audioBlockObjectResponse: () => ({
		required: [
			'type',
			'audio',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'audio', type: 'string' },
			audio: { $ref: 'mediaContentWithFileAndCaptionResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	blockIdParentForBlockBasedObjectResponse: () => ({
		required: ['type', 'block_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The parent type.',
				const: 'block_id',
				type: 'string',
			},
			block_id: {
				description: 'The ID of the parent block.',
				$ref: 'idResponse',
			},
		},
	}),
	blockObjectResponse: () => ({
		anyOf: [
			{ $ref: 'paragraphBlockObjectResponse' },
			{ $ref: 'heading1BlockObjectResponse' },
			{ $ref: 'heading2BlockObjectResponse' },
			{ $ref: 'heading3BlockObjectResponse' },
			{ $ref: 'heading4BlockObjectResponse' },
			{ $ref: 'bulletedListItemBlockObjectResponse' },
			{ $ref: 'numberedListItemBlockObjectResponse' },
			{ $ref: 'quoteBlockObjectResponse' },
			{ $ref: 'toDoBlockObjectResponse' },
			{ $ref: 'toggleBlockObjectResponse' },
			{ $ref: 'templateBlockObjectResponse' },
			{ $ref: 'syncedBlockBlockObjectResponse' },
			{ $ref: 'childPageBlockObjectResponse' },
			{ $ref: 'childDatabaseBlockObjectResponse' },
			{ $ref: 'equationBlockObjectResponse' },
			{ $ref: 'codeBlockObjectResponse' },
			{ $ref: 'calloutBlockObjectResponse' },
			{ $ref: 'dividerBlockObjectResponse' },
			{ $ref: 'breadcrumbBlockObjectResponse' },
			{ $ref: 'tableOfContentsBlockObjectResponse' },
			{ $ref: 'tabBlockObjectResponse' },
			{ $ref: 'columnListBlockObjectResponse' },
			{ $ref: 'columnBlockObjectResponse' },
			{ $ref: 'linkToPageBlockObjectResponse' },
			{ $ref: 'tableBlockObjectResponse' },
			{ $ref: 'tableRowBlockObjectResponse' },
			{ $ref: 'meetingNotesBlockObjectResponse' },
			{ $ref: 'embedBlockObjectResponse' },
			{ $ref: 'bookmarkBlockObjectResponse' },
			{ $ref: 'imageBlockObjectResponse' },
			{ $ref: 'videoBlockObjectResponse' },
			{ $ref: 'pdfBlockObjectResponse' },
			{ $ref: 'fileBlockObjectResponse' },
			{ $ref: 'audioBlockObjectResponse' },
			{ $ref: 'linkPreviewBlockObjectResponse' },
			{ $ref: 'unsupportedBlockObjectResponse' },
		],
	}),
	boardViewConfigRequest: () => ({
		required: ['type', 'group_by'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "board".',
				const: 'board',
				type: 'string',
			},
			group_by: {
				description: 'Group-by configuration for board columns.',
				$ref: 'groupByConfigRequest',
			},
			sub_group_by: {
				description:
					'Secondary group-by configuration for sub-grouping within columns. Pass null to remove sub-grouping.',
				oneOf: [{ $ref: 'groupByConfigRequest' }, { type: 'null' }],
			},
			properties: {
				description:
					'Property visibility and display configuration on cards. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
			cover: {
				description: 'Cover image configuration for cards. Pass null to clear.',
				oneOf: [{ $ref: 'coverConfigRequest' }, { type: 'null' }],
			},
			cover_size: {
				description: 'Size of the cover image on cards. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `small`, `medium`, `large`',
						enum: ['small', 'medium', 'large'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			cover_aspect: {
				description:
					'Aspect ratio mode for cover images. "contain" fits the image, "cover" fills the area. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `contain`, `cover`',
						enum: ['contain', 'cover'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			card_layout: {
				description:
					'Card layout mode. "list" shows full cards, "compact" shows condensed cards. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `list`, `compact`',
						enum: ['list', 'compact'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
		},
	}),
	boardViewConfigResponse: () => ({
		required: ['type', 'group_by'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'board',
				type: 'string',
			},
			group_by: {
				description: 'Column (horizontal) grouping - required for board view.',
				$ref: 'groupByConfigResponse',
			},
			sub_group_by: {
				description: 'Sub-grouping (vertical swimlanes within columns).',
				$ref: 'groupByConfigResponse',
			},
			properties: {
				description: 'Properties to display on each card.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			cover: {
				description: 'Card cover/preview image configuration.',
				$ref: 'coverConfigResponse',
			},
			cover_size: {
				description: 'Cover image size.',
				enum: ['small', 'medium', 'large'],
				type: 'string',
			},
			cover_aspect: {
				description: 'Cover image aspect ratio.',
				enum: ['contain', 'cover'],
				type: 'string',
			},
			card_layout: {
				description:
					'Card layout mode (list shows all properties, compact shows inline).',
				enum: ['list', 'compact'],
				type: 'string',
			},
		},
	}),
	bookmarkBlockObjectResponse: () => ({
		required: [
			'type',
			'bookmark',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'bookmark', type: 'string' },
			bookmark: { $ref: 'mediaContentWithUrlAndCaptionResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	booleanFormulaPropertyResponse: () => ({
		required: ['type', 'boolean'],
		type: 'object',
		properties: {
			type: { const: 'boolean', type: 'string' },
			boolean: { nullable: true, type: 'boolean' },
		},
	}),
	booleanFormulaPropertyValueResponse: () => ({
		required: ['type', 'boolean'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `boolean`',
				const: 'boolean',
				type: 'string',
			},
			boolean: { oneOf: [{ type: 'boolean' }, { type: 'null' }] },
		},
	}),
	botInfoResponse: () => ({
		required: ['owner', 'workspace_id', 'workspace_limits', 'workspace_name'],
		additionalProperties: false,
		type: 'object',
		properties: {
			owner: {
				description: 'Details about the owner of the bot.',
				oneOf: [
					{
						required: ['type', 'user'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `user`',
								const: 'user',
								type: 'string',
							},
							user: {
								description:
									'Details about the owner of the bot, when the `type` of the owner is `user`. This means the bot is for a integration.',
								oneOf: [
									{
										required: [
											'id',
											'object',
											'name',
											'avatar_url',
											'type',
											'person',
										],
										additionalProperties: false,
										type: 'object',
										properties: {
											id: {
												description: 'The ID of the user.',
												$ref: 'idResponse',
											},
											object: {
												description: 'The user object type name.',
												const: 'user',
												type: 'string',
											},
											name: {
												description: 'The name of the user.',
												oneOf: [{ type: 'string' }, { type: 'null' }],
											},
											avatar_url: {
												description: 'The avatar URL of the user.',
												oneOf: [{ type: 'string' }, { type: 'null' }],
											},
											type: {
												description: 'The type of the user.',
												const: 'person',
												type: 'string',
											},
											person: {
												description: 'The person info of the user.',
												additionalProperties: false,
												type: 'object',
												properties: {
													email: {
														description: 'The email of the person.',
														type: 'string',
													},
													email_verified: {
														description:
															"Whether the person's email is verified.",
														type: 'boolean',
													},
												},
											},
										},
									},
									{ $ref: 'partialUserObjectResponse' },
								],
							},
						},
					},
					{
						required: ['type', 'workspace'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `workspace`',
								const: 'workspace',
								type: 'string',
							},
							workspace: {
								description:
									'Details about the owner of the bot, when the `type` of the owner is `workspace`. This means the bot is for an internal integration.',
								const: true,
								type: 'boolean',
							},
						},
					},
				],
			},
			workspace_id: {
				description: "The ID of the bot's workspace.",
				type: 'string',
			},
			workspace_limits: {
				description:
					"Limits and restrictions that apply to the bot's workspace",
				required: ['max_file_upload_size_in_bytes'],
				additionalProperties: false,
				type: 'object',
				properties: {
					max_file_upload_size_in_bytes: {
						description:
							'The maximum allowable size of a file upload, in bytes',
						minimum: 0,
						type: 'integer',
					},
				},
			},
			workspace_name: {
				description: "The name of the bot's workspace.",
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	botUserObjectResponse: () => ({
		required: ['type', 'bot'],
		type: 'object',
		properties: {
			type: {
				description: 'Indicates this user is a bot.',
				const: 'bot',
				type: 'string',
			},
			bot: {
				description:
					'Details about the bot, when the `type` of the user is `bot`.',
				oneOf: [{ $ref: 'emptyObject' }, { $ref: 'botInfoResponse' }],
			},
		},
	}),
	breadcrumbBlockObjectResponse: () => ({
		required: [
			'type',
			'breadcrumb',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'breadcrumb', type: 'string' },
			breadcrumb: { $ref: 'emptyObject' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	bulletedListItemBlockObjectResponse: () => ({
		required: [
			'type',
			'bulleted_list_item',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'bulleted_list_item', type: 'string' },
			bulleted_list_item: { $ref: 'contentWithRichTextAndColorResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	buttonPropertyConfigurationRequest: () => ({
		required: ['button'],
		type: 'object',
		properties: {
			type: { description: 'Always `button`', const: 'button', type: 'string' },
			button: { $ref: 'emptyObject' },
		},
	}),
	buttonPropertyItemObjectResponse: () => ({
		required: ['type', 'button', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'button', type: 'string' },
			button: { $ref: 'emptyObject' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	buttonSimplePropertyValueResponse: () => ({
		required: ['type', 'button'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `button`', const: 'button', type: 'string' },
			button: { $ref: 'emptyObject' },
		},
	}),
	calendarViewConfigRequest: () => ({
		required: ['type', 'date_property_id'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "calendar".',
				const: 'calendar',
				type: 'string',
			},
			date_property_id: {
				description:
					'Property ID of the date property used to position items on the calendar.',
				type: 'string',
			},
			properties: {
				description:
					'Property visibility and display configuration on calendar cards. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
			view_range: {
				description:
					'Default calendar range. "week" shows a week view, "month" shows a month view. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `week`, `month`',
						enum: ['week', 'month'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			show_weekends: {
				description: 'Whether to show weekend days. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
		},
	}),
	calendarViewConfigResponse: () => ({
		required: ['type', 'date_property_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'calendar',
				type: 'string',
			},
			date_property_id: {
				description:
					'Date property used to position items on the calendar - required.',
				type: 'string',
			},
			date_property_name: {
				description: 'Date property name (convenience field).',
				type: 'string',
			},
			properties: {
				description: 'Properties to display on calendar event cards.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			view_range: {
				description: 'Calendar view range.',
				enum: ['week', 'month'],
				type: 'string',
			},
			show_weekends: {
				description: 'Whether to show weekend days.',
				type: 'boolean',
			},
		},
	}),
	calloutBlockObjectResponse: () => ({
		required: [
			'type',
			'callout',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'callout', type: 'string' },
			callout: {
				required: ['rich_text', 'color', 'icon'],
				type: 'object',
				properties: {
					rich_text: {
						maxItems: 100,
						type: 'array',
						items: { $ref: 'richTextItemResponse' },
					},
					color: { $ref: 'apiColor' },
					icon: { anyOf: [{ $ref: 'pageIconResponse' }, { type: 'null' }] },
				},
			},
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	chartAggregationRequest: () => ({
		required: ['aggregator'],
		type: 'object',
		properties: {
			aggregator: {
				description:
					'The aggregation operator. "count" counts all rows and does not require a property_id. All other operators require a property_id.',
				enum: [
					'count',
					'count_values',
					'sum',
					'average',
					'median',
					'min',
					'max',
					'range',
					'unique',
					'empty',
					'not_empty',
					'percent_empty',
					'percent_not_empty',
					'checked',
					'unchecked',
					'percent_checked',
					'percent_unchecked',
					'earliest_date',
					'latest_date',
					'date_range',
				],
				type: 'string',
			},
			property_id: {
				description:
					'The property to aggregate on. Required for all operators except "count".',
				type: 'string',
			},
		},
	}),
	chartAggregationResponse: () => ({
		required: ['aggregator'],
		additionalProperties: false,
		type: 'object',
		properties: {
			aggregator: {
				description:
					'The aggregation operator. "count" counts all rows and does not require a property_id. All other operators require a property_id.',
				enum: [
					'count',
					'count_values',
					'sum',
					'average',
					'median',
					'min',
					'max',
					'range',
					'unique',
					'empty',
					'not_empty',
					'percent_empty',
					'percent_not_empty',
					'checked',
					'unchecked',
					'percent_checked',
					'percent_unchecked',
					'earliest_date',
					'latest_date',
					'date_range',
				],
				type: 'string',
			},
			property_id: {
				description:
					'The property to aggregate on. Required for all operators except "count".',
				type: 'string',
			},
		},
	}),
	chartReferenceLineRequest: () => ({
		required: ['value', 'label', 'color', 'dash_style'],
		type: 'object',
		properties: {
			value: {
				description: 'The y-axis value where the reference line is drawn.',
				type: 'number',
			},
			label: {
				description: 'Label displayed alongside the reference line.',
				type: 'string',
			},
			color: {
				description: 'Color of the reference line.',
				enum: [
					'gray',
					'lightgray',
					'brown',
					'yellow',
					'orange',
					'green',
					'blue',
					'purple',
					'pink',
					'red',
				],
				type: 'string',
			},
			dash_style: {
				description:
					'Line style: "solid" for a continuous line, "dash" for a dashed line.',
				enum: ['solid', 'dash'],
				type: 'string',
			},
			id: {
				description:
					'Unique identifier for the reference line. Auto-generated if omitted.',
				type: 'string',
			},
		},
	}),
	chartReferenceLineResponse: () => ({
		required: ['id', 'value', 'label', 'color', 'dash_style'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: {
				description: 'Unique identifier for the reference line.',
				type: 'string',
			},
			value: {
				description: 'The y-axis value where the reference line is drawn.',
				type: 'number',
			},
			label: {
				description: 'Label displayed alongside the reference line.',
				type: 'string',
			},
			color: {
				description: 'Color of the reference line.',
				enum: [
					'gray',
					'lightgray',
					'brown',
					'yellow',
					'orange',
					'green',
					'blue',
					'purple',
					'pink',
					'red',
				],
				type: 'string',
			},
			dash_style: {
				description:
					'Line style: "solid" for a continuous line, "dash" for a dashed line.',
				enum: ['solid', 'dash'],
				type: 'string',
			},
		},
	}),
	chartViewConfigRequest: () => ({
		required: ['type', 'chart_type'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "chart".',
				const: 'chart',
				type: 'string',
			},
			chart_type: {
				description: 'The chart type.',
				enum: ['column', 'bar', 'line', 'donut', 'number'],
				type: 'string',
			},
			x_axis: {
				description:
					'X-axis grouping configuration for grouped data mode. Pass null to clear.',
				oneOf: [{ $ref: 'groupByConfigRequest' }, { type: 'null' }],
			},
			y_axis: {
				description:
					'Y-axis aggregation for grouped data mode. Pass null to clear.',
				oneOf: [{ $ref: 'chartAggregationRequest' }, { type: 'null' }],
			},
			x_axis_property_id: {
				description:
					'Property ID for x-axis values in results mode. Pass null to clear.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			y_axis_property_id: {
				description:
					'Property ID for y-axis values in results mode. Pass null to clear.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			value: {
				description: 'Aggregation for number charts. Pass null to clear.',
				oneOf: [{ $ref: 'chartAggregationRequest' }, { type: 'null' }],
			},
			sort: {
				description: 'Sort order for chart data. Pass null to clear.',
				oneOf: [
					{
						description:
							'One of: `manual`, `x_ascending`, `x_descending`, `y_ascending`, `y_descending`',
						enum: [
							'manual',
							'x_ascending',
							'x_descending',
							'y_ascending',
							'y_descending',
						],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			color_theme: {
				description: 'Color theme. Pass null to clear.',
				oneOf: [
					{
						description:
							'One of: `gray`, `blue`, `yellow`, `green`, `purple`, `teal`, `orange`, `pink`, `red`, `auto`, `colorful`',
						enum: [
							'gray',
							'blue',
							'yellow',
							'green',
							'purple',
							'teal',
							'orange',
							'pink',
							'red',
							'auto',
							'colorful',
						],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			height: {
				description: 'Chart height. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `small`, `medium`, `large`, `extra_large`',
						enum: ['small', 'medium', 'large', 'extra_large'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			hide_empty_groups: {
				description: 'Whether to hide groups with no data. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			legend_position: {
				description: 'Legend position. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `off`, `bottom`, `side`',
						enum: ['off', 'bottom', 'side'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			show_data_labels: {
				description: 'Whether to show data labels. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			axis_labels: {
				description: 'Which axis labels to show. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `none`, `x_axis`, `y_axis`, `both`',
						enum: ['none', 'x_axis', 'y_axis', 'both'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			grid_lines: {
				description: 'Which grid lines to show. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `none`, `horizontal`, `vertical`, `both`',
						enum: ['none', 'horizontal', 'vertical', 'both'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			cumulative: {
				description: 'Cumulative values (line only). Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			smooth_line: {
				description: 'Smooth line curves (line only). Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			hide_line_fill_area: {
				description: 'Hide area fill (line only). Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			group_style: {
				description: 'Grouped/stacked bar display style. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `normal`, `percent`, `side_by_side`',
						enum: ['normal', 'percent', 'side_by_side'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			y_axis_min: {
				description: 'Custom y-axis minimum. Pass null to clear.',
				oneOf: [{ type: 'number' }, { type: 'null' }],
			},
			y_axis_max: {
				description: 'Custom y-axis maximum. Pass null to clear.',
				oneOf: [{ type: 'number' }, { type: 'null' }],
			},
			donut_labels: {
				description: 'Donut slice labels. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `none`, `value`, `name`, `name_and_value`',
						enum: ['none', 'value', 'name', 'name_and_value'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			hide_title: {
				description: 'Hide title (number only). Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			stack_by: {
				description:
					'Stack-by grouping for stacked/grouped bar charts. Pass null to clear.',
				oneOf: [{ $ref: 'groupByConfigRequest' }, { type: 'null' }],
			},
			reference_lines: {
				description: 'Reference lines on the chart. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'chartReferenceLineRequest' },
					},
					{ type: 'null' },
				],
			},
			caption: {
				description: 'Chart caption text. Pass null to clear.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			color_by_value: {
				description:
					'Whether to color chart elements by their numeric value (gradient coloring). Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
		},
	}),
	chartViewConfigResponse: () => ({
		required: ['type', 'chart_type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'chart',
				type: 'string',
			},
			chart_type: {
				description:
					'The chart type: column (vertical bars), bar (horizontal bars), line, donut, or number (single value display).',
				enum: ['column', 'bar', 'line', 'donut', 'number'],
				type: 'string',
			},
			x_axis: {
				description:
					'X-axis grouping configuration for column/bar/line/donut charts using grouped data. Null when using results (raw property values) mode.',
				oneOf: [{ $ref: 'groupByConfigResponse' }, { type: 'null' }],
			},
			y_axis: {
				description:
					'Y-axis aggregation for column/bar/line/donut charts using grouped data. Null when using results mode.',
				oneOf: [{ $ref: 'chartAggregationResponse' }, { type: 'null' }],
			},
			x_axis_property_id: {
				description:
					'Property ID for the x-axis name values when using results (raw property values) mode.',
				type: 'string',
			},
			y_axis_property_id: {
				description:
					'Property ID for the y-axis numeric values when using results (raw property values) mode.',
				type: 'string',
			},
			value: {
				description:
					'Aggregation configuration for number charts (single value display).',
				$ref: 'chartAggregationResponse',
			},
			sort: {
				description: 'Sort order for chart data.',
				enum: [
					'manual',
					'x_ascending',
					'x_descending',
					'y_ascending',
					'y_descending',
				],
				type: 'string',
			},
			color_theme: {
				description: 'Color theme for the chart.',
				enum: [
					'gray',
					'blue',
					'yellow',
					'green',
					'purple',
					'teal',
					'orange',
					'pink',
					'red',
					'auto',
					'colorful',
				],
				type: 'string',
			},
			height: {
				description: 'Chart height.',
				enum: ['small', 'medium', 'large', 'extra_large'],
				type: 'string',
			},
			hide_empty_groups: {
				description: 'Whether to hide groups with no data on the x-axis.',
				type: 'boolean',
			},
			legend_position: {
				description: 'Legend display position. "off" hides the legend.',
				enum: ['off', 'bottom', 'side'],
				type: 'string',
			},
			show_data_labels: {
				description: 'Whether to show data value labels on chart elements.',
				type: 'boolean',
			},
			axis_labels: {
				description: 'Which axis labels to display.',
				enum: ['none', 'x_axis', 'y_axis', 'both'],
				type: 'string',
			},
			grid_lines: {
				description: 'Which grid lines to display.',
				enum: ['none', 'horizontal', 'vertical', 'both'],
				type: 'string',
			},
			cumulative: {
				description: 'Whether to show cumulative values (line charts only).',
				type: 'boolean',
			},
			smooth_line: {
				description: 'Whether to use smooth curves (line charts only).',
				type: 'boolean',
			},
			hide_line_fill_area: {
				description:
					'Whether to hide the shaded area under the line (line charts only).',
				type: 'boolean',
			},
			group_style: {
				description:
					'How grouped/stacked bars are displayed. "normal" stacks values, "percent" normalizes to 100%, "side_by_side" places bars next to each other.',
				enum: ['normal', 'percent', 'side_by_side'],
				type: 'string',
			},
			y_axis_min: {
				description:
					'Custom minimum value for the y-axis. Null clears the override.',
				oneOf: [{ type: 'number' }, { type: 'null' }],
			},
			y_axis_max: {
				description:
					'Custom maximum value for the y-axis. Null clears the override.',
				oneOf: [{ type: 'number' }, { type: 'null' }],
			},
			donut_labels: {
				description: 'What to display on donut chart slices.',
				enum: ['none', 'value', 'name', 'name_and_value'],
				type: 'string',
			},
			hide_title: {
				description: 'Whether to hide the title label (number charts only).',
				type: 'boolean',
			},
			stack_by: {
				description:
					'Stack-by grouping configuration for stacked/grouped bar charts (column/bar/line only). Null when not stacked.',
				oneOf: [{ $ref: 'groupByConfigResponse' }, { type: 'null' }],
			},
			reference_lines: {
				description:
					'Reference lines drawn on the chart. Null when no reference lines are configured.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'chartReferenceLineResponse' },
					},
					{ type: 'null' },
				],
			},
			caption: {
				description:
					'Text caption displayed below the chart. Null when no caption is shown.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			color_by_value: {
				description:
					'Whether chart elements are colored by their numeric value (gradient coloring).',
				type: 'boolean',
			},
		},
	}),
	checkboxGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'checkbox',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	checkboxGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'checkbox',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: {
				description: 'Sort order for groups (only manual for checkbox).',
				$ref: 'groupSortResponse',
			},
			property_name: {
				description: 'Property name (convenience field).',
				type: 'string',
			},
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	checkboxPropertyConfigurationRequest: () => ({
		required: ['checkbox'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `checkbox`',
				const: 'checkbox',
				type: 'string',
			},
			checkbox: { $ref: 'emptyObject' },
		},
	}),
	checkboxPropertyFilter: () => ({
		anyOf: [
			{
				required: ['equals'],
				type: 'object',
				properties: { equals: { type: 'boolean' } },
			},
			{
				required: ['does_not_equal'],
				type: 'object',
				properties: { does_not_equal: { type: 'boolean' } },
			},
		],
	}),
	checkboxPropertyItemObjectResponse: () => ({
		required: ['type', 'checkbox', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'checkbox', type: 'string' },
			checkbox: { type: 'boolean' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	checkboxSimplePropertyValueResponse: () => ({
		required: ['type', 'checkbox'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `checkbox`',
				const: 'checkbox',
				type: 'string',
			},
			checkbox: { type: 'boolean' },
		},
	}),
	childDatabaseBlockObjectResponse: () => ({
		required: [
			'type',
			'child_database',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'child_database', type: 'string' },
			child_database: { $ref: 'titleObjectResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	childPageBlockObjectResponse: () => ({
		required: [
			'type',
			'child_page',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'child_page', type: 'string' },
			child_page: { $ref: 'titleObjectResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	codeBlockObjectResponse: () => ({
		required: [
			'type',
			'code',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'code', type: 'string' },
			code: {
				required: ['rich_text', 'caption', 'language'],
				type: 'object',
				properties: {
					rich_text: {
						maxItems: 100,
						type: 'array',
						items: { $ref: 'richTextItemResponse' },
					},
					caption: {
						maxItems: 100,
						type: 'array',
						items: { $ref: 'richTextItemResponse' },
					},
					language: { $ref: 'languageRequest' },
				},
			},
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	columnBlockObjectResponse: () => ({
		required: [
			'type',
			'column',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'column', type: 'string' },
			column: { $ref: 'columnResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	columnListBlockObjectResponse: () => ({
		required: [
			'type',
			'column_list',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'column_list', type: 'string' },
			column_list: { $ref: 'emptyObject' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	columnResponse: () => ({
		type: 'object',
		properties: {
			width_ratio: {
				description:
					'Ratio between 0 and 1 of the width of this column relative to all columns in the list. If not provided, uses an equal width.',
				type: 'number',
			},
		},
	}),
	contentWithExpressionRequest: () => ({
		required: ['expression'],
		additionalProperties: false,
		type: 'object',
		properties: { expression: { type: 'string' } },
	}),
	contentWithRichTextAndColorAndListResponse: () => ({
		required: ['rich_text', 'color'],
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			color: { $ref: 'apiColor' },
			list_start_index: { minimum: 1, type: 'integer' },
			list_format: { $ref: 'numberedListFormat' },
		},
	}),
	contentWithRichTextAndColorRequest: () => ({
		required: ['rich_text'],
		additionalProperties: false,
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
			color: { $ref: 'apiColor' },
		},
	}),
	contentWithRichTextAndColorResponse: () => ({
		required: ['rich_text', 'color'],
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			color: { $ref: 'apiColor' },
		},
	}),
	contentWithRichTextColorAndIconResponse: () => ({
		required: ['rich_text', 'color', 'icon'],
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			color: { $ref: 'apiColor' },
			icon: { anyOf: [{ $ref: 'pageIconResponse' }, { type: 'null' }] },
		},
	}),
	contentWithRichTextColorAndIconUpdateRequest: () => ({
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
			icon: { $ref: 'pageIconRequest' },
			color: { $ref: 'apiColor' },
		},
	}),
	contentWithRichTextRequest: () => ({
		required: ['rich_text'],
		additionalProperties: false,
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
		},
	}),
	contentWithTableResponse: () => ({
		required: [
			'has_column_header',
			'has_row_header',
			'table_width',
			'merged_cells',
		],
		type: 'object',
		properties: {
			has_column_header: { type: 'boolean' },
			has_row_header: { type: 'boolean' },
			table_width: { minimum: 1, type: 'integer' },
			merged_cells: {
				type: 'array',
				items: { $ref: 'tableMergedCellResponse' },
			},
		},
	}),
	contentWithTableRowRequest: () => ({
		required: ['cells'],
		additionalProperties: false,
		type: 'object',
		properties: {
			cells: {
				maxItems: 100,
				type: 'array',
				items: {
					maxItems: 100,
					type: 'array',
					items: { $ref: 'richTextItemRequest' },
				},
			},
		},
	}),
	contentWithTableRowResponse: () => ({
		required: ['cells'],
		type: 'object',
		properties: {
			cells: {
				maxItems: 100,
				type: 'array',
				items: {
					maxItems: 100,
					type: 'array',
					items: { $ref: 'richTextItemResponse' },
				},
			},
		},
	}),
	coverConfigRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Source of the cover image.',
				enum: ['page_cover', 'page_content', 'property'],
				type: 'string',
			},
			property_id: {
				description: 'Property ID when type is "property".',
				type: 'string',
			},
		},
	}),
	coverConfigResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Source of the cover image.',
				enum: ['page_cover', 'page_content', 'page_content_first', 'property'],
				type: 'string',
			},
			property_id: {
				description: 'Property ID when type is "property".',
				type: 'string',
			},
		},
	}),
	createDatabaseForViewRequest: () => ({
		required: ['parent'],
		type: 'object',
		properties: {
			parent: {
				description: 'The parent page for the new linked database block.',
				required: ['type', 'page_id'],
				type: 'object',
				properties: {
					type: {
						description: 'The parent type. Must be "page_id".',
						const: 'page_id',
						type: 'string',
					},
					page_id: {
						description: 'The ID of the page to create the database on.',
						$ref: 'idRequest',
					},
				},
			},
			position: {
				description:
					'Where to place the new database block within the parent page. Defaults to appending at the end.',
				required: ['type', 'block_id'],
				type: 'object',
				properties: {
					type: {
						description:
							'Position type. "after_block" places the new database after the specified block in the page.',
						const: 'after_block',
						type: 'string',
					},
					block_id: {
						description:
							'The ID of an existing block in the page. The new database will be placed after this block.',
						$ref: 'idRequest',
					},
				},
			},
			show_data_source_title: {
				description:
					"Whether to show the data source title above the new linked database's views. Defaults to true.",
				type: 'boolean',
			},
		},
	}),
	createdByPropertyConfigurationRequest: () => ({
		required: ['created_by'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `created_by`',
				const: 'created_by',
				type: 'string',
			},
			created_by: { $ref: 'emptyObject' },
		},
	}),
	createdByPropertyItemObjectResponse: () => ({
		required: ['type', 'created_by', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'created_by', type: 'string' },
			created_by: {
				anyOf: [
					{ $ref: 'partialUserObjectResponse' },
					{ $ref: 'userObjectResponse' },
				],
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	createdBySimplePropertyValueResponse: () => ({
		required: ['type', 'created_by'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `created_by`',
				const: 'created_by',
				type: 'string',
			},
			created_by: { $ref: 'userValueResponse' },
		},
	}),
	createdTimePropertyConfigurationRequest: () => ({
		required: ['created_time'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `created_time`',
				const: 'created_time',
				type: 'string',
			},
			created_time: { $ref: 'emptyObject' },
		},
	}),
	createdTimePropertyItemObjectResponse: () => ({
		required: ['type', 'created_time', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'created_time', type: 'string' },
			created_time: { type: 'string' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	createdTimeSimplePropertyValueResponse: () => ({
		required: ['type', 'created_time'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `created_time`',
				const: 'created_time',
				type: 'string',
			},
			created_time: { type: 'string' },
		},
	}),
	customEmojiPageIconRequest: () => ({
		required: ['custom_emoji'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `custom_emoji`',
				const: 'custom_emoji',
				type: 'string',
			},
			custom_emoji: {
				required: ['id'],
				type: 'object',
				properties: {
					id: { description: 'The ID of the custom emoji.', $ref: 'idRequest' },
					name: {
						description: 'The name of the custom emoji.',
						type: 'string',
					},
					url: { description: 'The URL of the custom emoji.', type: 'string' },
				},
			},
		},
	}),
	customEmojiPageIconResponse: () => ({
		required: ['type', 'custom_emoji'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of icon. In this case, a custom emoji.',
				const: 'custom_emoji',
				type: 'string',
			},
			custom_emoji: {
				description: 'The custom emoji details for the icon.',
				$ref: 'customEmojiResponse',
			},
		},
	}),
	customEmojiResponse: () => ({
		required: ['id', 'name', 'url'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { description: 'The ID of the custom emoji.', $ref: 'idResponse' },
			name: { description: 'The name of the custom emoji.', type: 'string' },
			url: { description: 'The URL of the custom emoji.', type: 'string' },
		},
	}),
	dashboardRowResponse: () => ({
		required: ['id', 'widgets'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { description: 'The ID of this row module.', type: 'string' },
			widgets: {
				description: 'The widget modules within this row.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'dashboardWidgetResponse' },
			},
			height: {
				description: 'Fixed height of the row in pixels.',
				type: 'integer',
			},
		},
	}),
	dashboardViewConfigResponse: () => ({
		required: ['type', 'rows'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'dashboard',
				type: 'string',
			},
			rows: {
				description:
					'The rows that make up the dashboard layout. Each row contains one or more widget modules.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'dashboardRowResponse' },
			},
		},
	}),
	dashboardWidgetResponse: () => ({
		required: ['id', 'view_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { description: 'The ID of this widget module.', type: 'string' },
			view_id: {
				description: 'The ID of the collection view rendered by this widget.',
				type: 'string',
			},
			width: {
				description:
					'Width of the widget in a 12-column grid (1-12). 12 means full width.',
				type: 'integer',
			},
			row_index: {
				description:
					'The 0-based index of the row this widget belongs to. Widgets in the same row share the same row_index.',
				type: 'integer',
			},
		},
	}),
	dataSourceParentResponse: () => ({
		required: ['type', 'data_source_id', 'database_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The parent type.',
				const: 'data_source_id',
				type: 'string',
			},
			data_source_id: {
				description: 'The ID of the parent data source.',
				$ref: 'idResponse',
			},
			database_id: {
				description: "The ID of the data source's parent database.",
				$ref: 'idResponse',
			},
		},
	}),
	dataSourceReferenceResponse: () => ({
		required: ['id', 'name'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { description: 'The ID of the data source.', $ref: 'idResponse' },
			name: { description: 'The name of the data source.', type: 'string' },
			sync_metadata: {
				description:
					'Sync identity and available health, included when retrieving a database.',
				additionalProperties: false,
				type: 'object',
				properties: {
					health: {
						description:
							'Live collection sync health. Null means unavailable, not unhealthy. Missing timestamps are unknown.',
						anyOf: [
							{ type: 'null' },
							{
								required: ['checks', 'error', 'ok', 'paused', 'stage'],
								additionalProperties: false,
								type: 'object',
								properties: {
									checks: {
										required: ['sync_version_updated_at'],
										additionalProperties: false,
										type: 'object',
										properties: {
											sync_version_updated_at: { type: 'string' },
											delta_synced_through_at: { type: 'string' },
											last_execution_succeeded_at: { type: 'string' },
										},
									},
									error: {
										required: ['code', 'severity'],
										additionalProperties: false,
										type: 'object',
										properties: {
											code: { type: 'string' },
											severity: {
												enum: ['action_required', 'degraded', 'failing'],
												type: 'string',
											},
										},
									},
									ok: { const: false, type: 'boolean' },
									paused: { type: 'boolean' },
									stage: {
										enum: ['backfilling', 'initializing', 'steady'],
										type: 'string',
									},
								},
							},
							{
								required: ['checks', 'ok', 'paused', 'stage'],
								additionalProperties: false,
								type: 'object',
								properties: {
									checks: {
										required: ['sync_version_updated_at'],
										additionalProperties: false,
										type: 'object',
										properties: {
											sync_version_updated_at: { type: 'string' },
											delta_synced_through_at: { type: 'string' },
											last_execution_succeeded_at: { type: 'string' },
										},
									},
									ok: { const: true, type: 'boolean' },
									paused: { type: 'boolean' },
									stage: {
										enum: ['backfilling', 'initializing', 'steady'],
										type: 'string',
									},
								},
							},
							{
								required: ['paused'],
								additionalProperties: false,
								type: 'object',
								properties: { paused: { const: true, type: 'boolean' } },
							},
						],
					},
					owner_user_id: {
						description:
							'Notion user who owns the sync credential, included when health is available.',
						$ref: 'idResponse',
					},
					resource: {
						description:
							'Provider resource synced to this data source, when available.',
						type: 'string',
					},
					external_database_sync: {
						description: 'Stored identity of an external database sync.',
						required: ['sync_id', 'provider'],
						additionalProperties: false,
						type: 'object',
						properties: {
							sync_id: {
								description: 'The stored sync ID. This is not a credential.',
								$ref: 'idResponse',
							},
							provider: {
								description:
									'The sync provider: github (GitHub), jira (Jira), or salesforce (Salesforce).',
								enum: ['github', 'jira', 'salesforce'],
								type: 'string',
							},
						},
					},
					external_collection_type: {
						description:
							'The provider of a legacy synced data source: Jira or Salesforce. Values are case-sensitive.',
						enum: ['Jira', 'Salesforce'],
						type: 'string',
					},
					sync_id: {
						description:
							'The stored sync ID when provider details are unavailable. This is not a credential.',
						$ref: 'idResponse',
					},
					sync_state: {
						description:
							'Stored state for a legacy synced data source. Missing or invalid timestamps are omitted. This is not a live health check.',
						required: ['syncing'],
						additionalProperties: false,
						type: 'object',
						properties: {
							syncing: {
								description:
									'Stored legacy sync state: true means syncing, false means not syncing, and row_limit_exceeded means the row limit stopped syncing. False does not guarantee a successful sync.',
								oneOf: [
									{ type: 'boolean' },
									{
										description: 'Always `row_limit_exceeded`',
										const: 'row_limit_exceeded',
										type: 'string',
									},
								],
							},
							last_synced_at: {
								description:
									'Stored legacy sync update time in UTC ISO 8601 format. This does not guarantee that all source changes have been imported.',
								type: 'string',
							},
							last_sync_checkpoint_at: {
								description:
									'Stored legacy sync checkpoint time in UTC ISO 8601 format.',
								type: 'string',
							},
							last_sync_heartbeat_at: {
								description:
									'Stored legacy sync heartbeat time in UTC ISO 8601 format.',
								type: 'string',
							},
						},
					},
					synced_collection_key: {
						description:
							'Opaque, developer-defined collection key for a worker sync. It is not a globally unique ID or a credential. Worker status is not included.',
						type: 'string',
					},
				},
			},
		},
	}),
	dataSourceViewObjectResponse: () => ({
		required: [
			'object',
			'id',
			'parent',
			'name',
			'type',
			'created_time',
			'last_edited_time',
			'url',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The object type name.',
				const: 'view',
				type: 'string',
			},
			id: { description: 'The ID of the view.', $ref: 'idResponse' },
			parent: {
				description: 'The parent database of the view.',
				$ref: 'databaseParentResponse',
			},
			name: { description: 'The name of the view.', type: 'string' },
			type: {
				description: 'The view type.',
				enum: [
					'table',
					'board',
					'list',
					'calendar',
					'timeline',
					'gallery',
					'form',
					'chart',
					'map',
					'dashboard',
				],
				type: 'string',
			},
			created_time: {
				description: 'The time when the view was created.',
				type: 'string',
			},
			last_edited_time: {
				description: 'The time when the view was last edited.',
				type: 'string',
			},
			url: {
				description: 'Canonical deep link to the view in Notion.',
				type: 'string',
			},
			data_source_id: {
				description:
					'The ID of the data source this view is scoped to, or null for dashboard views.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			created_by: {
				description: 'The user who created the view, or null if not available.',
				oneOf: [{ $ref: 'partialUserObjectResponse' }, { type: 'null' }],
			},
			last_edited_by: {
				description:
					'The user who last edited the view, or null if not available.',
				oneOf: [{ $ref: 'partialUserObjectResponse' }, { type: 'null' }],
			},
			filter: {
				description:
					'The filter applied to this view (same shape as data source query filter).',
				oneOf: [{ $ref: 'viewFilterResponse' }, { type: 'null' }],
			},
			sorts: {
				description:
					'The sorts applied to this view (same shape as data source query sorts).',
				oneOf: [
					{ maxItems: 100, type: 'array', items: { $ref: 'viewSortResponse' } },
					{ type: 'null' },
				],
			},
			quick_filters: {
				description:
					"Quick filters pinned to the view's filter bar. Keys are property IDs. Values are filter conditions (same shape as a property filter without the property field). Null when no quick filters are set.",
				oneOf: [
					{
						additionalProperties: { $ref: 'quickFilterConditionResponse' },
						type: 'object',
					},
					{ type: 'null' },
				],
			},
			configuration: {
				description: 'View presentation configuration.',
				oneOf: [{ $ref: 'viewConfigResponse' }, { type: 'null' }],
			},
			dashboard_view_id: {
				description:
					'For dashboard widget views, the ID of the parent dashboard view. Only present when this view is a widget inside a dashboard.',
				type: 'string',
			},
		},
	}),
	dataSourceViewReferenceResponse: () => ({
		required: ['object', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The object type name.',
				const: 'view',
				type: 'string',
			},
			id: { description: 'The ID of the view.', $ref: 'idResponse' },
		},
	}),
	databaseObjectResponse: () => ({
		required: [
			'object',
			'id',
			'title',
			'description',
			'parent',
			'is_inline',
			'database_type',
			'in_trash',
			'is_locked',
			'show_data_source_title',
			'created_time',
			'last_edited_time',
			'data_sources',
			'icon',
			'cover',
			'url',
			'public_url',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The database object type name.',
				const: 'database',
				type: 'string',
			},
			id: { description: 'The ID of the database.', $ref: 'idResponse' },
			title: {
				description: 'The title of the database.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			description: {
				description: 'The description of the database.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			parent: {
				description:
					'The parent of the database. This is typically a page, block, or workspace, but can be another database in the case of wikis.',
				$ref: 'parentOfDatabaseResponse',
			},
			is_inline: {
				description: 'Whether the database is inline.',
				type: 'boolean',
			},
			database_type: {
				description:
					'The type of typed database, such as `tasks`, `projects`, or `skills`, or `null` for a regular database. Create a database accepts `tasks`, `projects`, and `skills`.',
				oneOf: [
					{
						description:
							'One of: `tasks`, `projects`, `sprints`, `docs`, `wiki`, `meetings`, `meeting_notes`, `skills`, `github_prs`',
						enum: [
							'tasks',
							'projects',
							'sprints',
							'docs',
							'wiki',
							'meetings',
							'meeting_notes',
							'skills',
							'github_prs',
						],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			in_trash: {
				description: 'Whether the database is in the trash.',
				type: 'boolean',
			},
			is_locked: {
				description:
					'Whether the database is locked from editing in the Notion app UI.',
				type: 'boolean',
			},
			show_data_source_title: {
				description:
					"Whether the data source title is shown above the database's views, matching the Show data source title toggle in the Notion app. Full-page databases with one data source don't show this title even when this is `true`.",
				type: 'boolean',
			},
			created_time: {
				description: 'The time when the database was created.',
				type: 'string',
			},
			last_edited_time: {
				description: 'The time when the database was last edited.',
				type: 'string',
			},
			data_sources: {
				description: 'The data sources of the database.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'dataSourceReferenceResponse' },
			},
			icon: {
				description: 'The icon of the database.',
				oneOf: [{ $ref: 'pageIconResponse' }, { type: 'null' }],
			},
			cover: {
				description: 'The cover of the database.',
				oneOf: [{ $ref: 'pageCoverResponse' }, { type: 'null' }],
			},
			url: { description: 'The URL of the database.', type: 'string' },
			public_url: {
				description:
					'The public URL of the database if it is publicly accessible.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	databaseParentResponse: () => ({
		required: ['type', 'database_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The parent type.',
				const: 'database_id',
				type: 'string',
			},
			database_id: {
				description: 'The ID of the parent database.',
				$ref: 'idResponse',
			},
		},
	}),
	dateFormulaPropertyResponse: () => ({
		required: ['type', 'date'],
		type: 'object',
		properties: {
			type: { const: 'date', type: 'string' },
			date: { anyOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
		},
	}),
	dateFormulaPropertyValueResponse: () => ({
		required: ['type', 'date'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `date`', const: 'date', type: 'string' },
			date: { oneOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
		},
	}),
	dateGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'group_by', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['date', 'created_time', 'last_edited_time'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			group_by: {
				description: 'Granularity for date grouping.',
				enum: ['relative', 'day', 'week', 'month', 'year'],
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
			start_day_of_week: {
				description:
					'Start day of week for week grouping (0 = Sunday, 1 = Monday).',
				enum: [0, 1],
				type: 'number',
			},
		},
	}),
	dateGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'group_by', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['date', 'created_time', 'last_edited_time'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			group_by: {
				description: 'Granularity for date grouping.',
				enum: ['relative', 'day', 'week', 'month', 'year'],
				type: 'string',
			},
			sort: {
				description: 'Sort order for groups (no manual sort for dates).',
				$ref: 'groupSortResponse',
			},
			property_name: {
				description: 'Property name (convenience field).',
				type: 'string',
			},
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
			start_day_of_week: {
				description:
					'Start day of week for week grouping (0 = Sunday, 1 = Monday).',
				enum: [0, 1],
				type: 'number',
			},
		},
	}),
	dateOrRelativeDate: () => ({
		anyOf: [{ type: 'string' }, { $ref: 'relativeDateValue' }],
	}),
	datePartialRollupValueResponse: () => ({
		required: ['type', 'date'],
		type: 'object',
		properties: {
			type: { description: 'Always `date`', const: 'date', type: 'string' },
			date: { oneOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
		},
	}),
	datePropertyConfigurationRequest: () => ({
		required: ['date'],
		type: 'object',
		properties: {
			type: { description: 'Always `date`', const: 'date', type: 'string' },
			date: { $ref: 'emptyObject' },
		},
	}),
	datePropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['equals'],
						type: 'object',
						properties: { equals: { $ref: 'dateOrRelativeDate' } },
					},
					{
						required: ['before'],
						type: 'object',
						properties: { before: { $ref: 'dateOrRelativeDate' } },
					},
					{
						required: ['after'],
						type: 'object',
						properties: { after: { $ref: 'dateOrRelativeDate' } },
					},
					{
						required: ['on_or_before'],
						type: 'object',
						properties: { on_or_before: { $ref: 'dateOrRelativeDate' } },
					},
					{
						required: ['on_or_after'],
						type: 'object',
						properties: { on_or_after: { $ref: 'dateOrRelativeDate' } },
					},
					{
						required: ['this_week'],
						type: 'object',
						properties: { this_week: { $ref: 'emptyObject' } },
					},
					{
						required: ['past_week'],
						type: 'object',
						properties: { past_week: { $ref: 'emptyObject' } },
					},
					{
						required: ['past_month'],
						type: 'object',
						properties: { past_month: { $ref: 'emptyObject' } },
					},
					{
						required: ['past_year'],
						type: 'object',
						properties: { past_year: { $ref: 'emptyObject' } },
					},
					{
						required: ['next_week'],
						type: 'object',
						properties: { next_week: { $ref: 'emptyObject' } },
					},
					{
						required: ['next_month'],
						type: 'object',
						properties: { next_month: { $ref: 'emptyObject' } },
					},
					{
						required: ['next_year'],
						type: 'object',
						properties: { next_year: { $ref: 'emptyObject' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	datePropertyItemObjectResponse: () => ({
		required: ['type', 'date', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'date', type: 'string' },
			date: { anyOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	dateRequest: () => ({
		required: ['start'],
		additionalProperties: false,
		type: 'object',
		properties: {
			start: {
				description: 'The start date of the date object.',
				type: 'string',
			},
			end: {
				description: 'The end date of the date object, if any.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			time_zone: {
				description:
					'The time zone of the date object, if any. E.g. America/Los_Angeles, Europe/London, etc.',
				oneOf: [{ $ref: 'timeZoneRequest' }, { type: 'null' }],
			},
		},
	}),
	dateResponse: () => ({
		required: ['start', 'end', 'time_zone'],
		additionalProperties: false,
		type: 'object',
		properties: {
			start: {
				description: 'The start date of the date object.',
				type: 'string',
			},
			end: {
				description: 'The end date of the date object, if any.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			time_zone: {
				description: 'The time zone of the date object.',
				oneOf: [{ $ref: 'timeZoneRequest' }, { type: 'null' }],
			},
		},
	}),
	dateSimplePropertyValueResponse: () => ({
		required: ['type', 'date'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `date`', const: 'date', type: 'string' },
			date: { oneOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
		},
	}),
	deletedViewQueryResponse: () => ({
		required: ['object', 'id', 'deleted'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The object type.',
				const: 'view_query',
				type: 'string',
			},
			id: {
				description: 'The ID of the deleted view query.',
				$ref: 'idResponse',
			},
			deleted: {
				description: 'Whether the view query was deleted.',
				type: 'boolean',
			},
		},
	}),
	dividerBlockObjectResponse: () => ({
		required: [
			'type',
			'divider',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'divider', type: 'string' },
			divider: { $ref: 'emptyObject' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	emailPropertyConfigurationRequest: () => ({
		required: ['email'],
		type: 'object',
		properties: {
			type: { description: 'Always `email`', const: 'email', type: 'string' },
			email: { $ref: 'emptyObject' },
		},
	}),
	emailPropertyItemObjectResponse: () => ({
		required: ['type', 'email', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'email', type: 'string' },
			email: { nullable: true, type: 'string' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	emailSimplePropertyValueResponse: () => ({
		required: ['type', 'email'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `email`', const: 'email', type: 'string' },
			email: { oneOf: [{ type: 'string' }, { type: 'null' }] },
		},
	}),
	embedBlockObjectResponse: () => ({
		required: [
			'type',
			'embed',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'embed', type: 'string' },
			embed: { $ref: 'mediaContentWithUrlAndCaptionResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	emojiPageIconRequest: () => ({
		required: ['emoji'],
		type: 'object',
		properties: {
			type: { description: 'Always `emoji`', const: 'emoji', type: 'string' },
			emoji: { description: 'An emoji character.', $ref: 'emojiRequest' },
		},
	}),
	emojiPageIconResponse: () => ({
		required: ['type', 'emoji'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of icon. In this case, an emoji.',
				const: 'emoji',
				type: 'string',
			},
			emoji: {
				description: 'The emoji character used as the icon.',
				$ref: 'emojiRequest',
			},
		},
	}),
	emojiRequest: () => ({ type: 'string' }),
	emptyObject: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {},
	}),
	equationBlockObjectResponse: () => ({
		required: [
			'type',
			'equation',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'equation', type: 'string' },
			equation: { $ref: 'expressionObjectResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	equationRichTextItemRequest: () => ({
		required: ['equation'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `equation`',
				const: 'equation',
				type: 'string',
			},
			equation: {
				description:
					'Notion supports inline LaTeX equations as rich text objects with a type value of `equation`.',
				required: ['expression'],
				type: 'object',
				properties: {
					expression: {
						description: 'A KaTeX compatible string.',
						type: 'string',
					},
				},
			},
		},
	}),
	equationRichTextItemResponse: () => ({
		required: ['type', 'equation'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `equation`',
				const: 'equation',
				type: 'string',
			},
			equation: {
				description:
					'Notion supports inline LaTeX equations as rich text objects with a type value of `equation`.',
				required: ['expression'],
				additionalProperties: false,
				type: 'object',
				properties: {
					expression: {
						description: 'A KaTeX compatible string.',
						type: 'string',
					},
				},
			},
		},
	}),
	existencePropertyFilter: () => ({
		anyOf: [
			{
				required: ['is_empty'],
				type: 'object',
				properties: { is_empty: { const: true, type: 'boolean' } },
			},
			{
				required: ['is_not_empty'],
				type: 'object',
				properties: { is_not_empty: { const: true, type: 'boolean' } },
			},
		],
	}),
	expressionObjectResponse: () => ({
		required: ['expression'],
		type: 'object',
		properties: { expression: { type: 'string' } },
	}),
	externalFileRequest: () => ({
		required: ['url'],
		additionalProperties: false,
		type: 'object',
		properties: { url: { $ref: 'textRequest' } },
	}),
	externalInternalOrExternalFileWithNameResponse: () => ({
		required: ['type', 'external'],
		type: 'object',
		properties: {
			type: {
				description: 'Type of attachment. In this case, an external URL.',
				const: 'external',
				type: 'string',
			},
			external: {
				description: 'The external URL.',
				required: ['url'],
				additionalProperties: false,
				type: 'object',
				properties: {
					url: {
						description: 'The URL of the external file or resource.',
						type: 'string',
					},
				},
			},
		},
	}),
	externalMediaContentWithFileAndCaptionResponse: () => ({
		required: ['type', 'external', 'caption'],
		type: 'object',
		properties: {
			type: { const: 'external', type: 'string' },
			external: {
				required: ['url'],
				type: 'object',
				properties: { url: { $ref: 'textRequest' } },
			},
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
		},
	}),
	externalMediaContentWithFileNameAndCaptionResponse: () => ({
		required: ['type', 'external', 'caption', 'name'],
		type: 'object',
		properties: {
			type: { const: 'external', type: 'string' },
			external: {
				required: ['url'],
				type: 'object',
				properties: { url: { $ref: 'textRequest' } },
			},
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			name: { type: 'string' },
		},
	}),
	externalPageCoverRequest: () => ({
		required: ['external'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `external`',
				const: 'external',
				type: 'string',
			},
			external: {
				description: 'External URL for the cover.',
				required: ['url'],
				type: 'object',
				properties: {
					url: { description: 'The URL of the external file.', type: 'string' },
				},
			},
		},
	}),
	externalPageCoverResponse: () => ({
		required: ['type', 'external'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of cover. In this case, an external URL.',
				const: 'external',
				type: 'string',
			},
			external: {
				description: 'The external URL for the cover.',
				required: ['url'],
				additionalProperties: false,
				type: 'object',
				properties: {
					url: {
						description: 'The URL of the external file or resource.',
						type: 'string',
					},
				},
			},
		},
	}),
	externalPageIconRequest: () => ({
		required: ['external'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `external`',
				const: 'external',
				type: 'string',
			},
			external: {
				required: ['url'],
				type: 'object',
				properties: {
					url: { description: 'The URL of the external file.', type: 'string' },
				},
			},
		},
	}),
	externalPageIconResponse: () => ({
		required: ['type', 'external'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of icon. In this case, an external URL.',
				const: 'external',
				type: 'string',
			},
			external: {
				description: 'The external URL for the icon.',
				required: ['url'],
				additionalProperties: false,
				type: 'object',
				properties: {
					url: {
						description: 'The URL of the external file or resource.',
						type: 'string',
					},
				},
			},
		},
	}),
	fileBlockObjectResponse: () => ({
		required: [
			'type',
			'file',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'file', type: 'string' },
			file: { $ref: 'mediaContentWithFileNameAndCaptionResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	fileInternalOrExternalFileWithNameResponse: () => ({
		required: ['type', 'file'],
		type: 'object',
		properties: {
			type: {
				description:
					'Type of attachment. In this case, a file uploaded to a Notion workspace.',
				const: 'file',
				type: 'string',
			},
			file: { description: 'The file URL.', $ref: 'internalFileResponse' },
		},
	}),
	fileMediaContentWithFileAndCaptionResponse: () => ({
		required: ['type', 'file', 'caption'],
		type: 'object',
		properties: {
			type: { const: 'file', type: 'string' },
			file: { $ref: 'internalFileResponse' },
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
		},
	}),
	fileMediaContentWithFileNameAndCaptionResponse: () => ({
		required: ['type', 'file', 'caption', 'name'],
		type: 'object',
		properties: {
			type: { const: 'file', type: 'string' },
			file: { $ref: 'internalFileResponse' },
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			name: { type: 'string' },
		},
	}),
	filePageCoverResponse: () => ({
		required: ['type', 'file'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of cover. In this case, a file.',
				const: 'file',
				type: 'string',
			},
			file: {
				description: 'The file URL for the cover.',
				$ref: 'internalFileResponse',
			},
		},
	}),
	filePageIconResponse: () => ({
		required: ['type', 'file'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of icon. In this case, a file.',
				const: 'file',
				type: 'string',
			},
			file: {
				description: 'The file URL for the icon.',
				$ref: 'internalFileResponse',
			},
		},
	}),
	fileUploadIdRequest: () => ({
		required: ['id'],
		additionalProperties: false,
		type: 'object',
		properties: { id: { $ref: 'idRequest' } },
	}),
	fileUploadObjectResponse: () => ({
		required: [
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'in_trash',
			'expiry_time',
			'status',
			'filename',
			'content_type',
			'content_length',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'Always `file_upload`',
				const: 'file_upload',
				type: 'string',
			},
			id: { $ref: 'idResponse' },
			created_time: { type: 'string' },
			created_by: {
				required: ['id', 'type'],
				additionalProperties: false,
				type: 'object',
				properties: {
					id: { $ref: 'idResponse' },
					type: {
						description: 'One of: `person`, `bot`, `agent`',
						enum: ['person', 'bot', 'agent'],
						type: 'string',
					},
				},
			},
			last_edited_time: { type: 'string' },
			in_trash: { type: 'boolean' },
			expiry_time: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			status: {
				description: 'One of: `pending`, `uploaded`, `expired`, `failed`',
				enum: ['pending', 'uploaded', 'expired', 'failed'],
				type: 'string',
			},
			filename: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			content_type: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			content_length: {
				oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
			},
			upload_url: { type: 'string' },
			complete_url: { type: 'string' },
			file_import_result: {
				allOf: [
					{
						required: ['imported_time'],
						additionalProperties: false,
						type: 'object',
						properties: {
							imported_time: {
								description:
									'The time the file was imported into Notion. ISO 8601 format.',
								type: 'string',
							},
						},
					},
					{
						oneOf: [
							{
								required: ['type', 'success'],
								type: 'object',
								properties: {
									type: {
										description: 'Indicates a successful import.',
										const: 'success',
										type: 'string',
									},
									success: {
										description: 'Empty object for success type.',
										$ref: 'emptyObject',
									},
								},
							},
							{
								required: ['type', 'error'],
								type: 'object',
								properties: {
									type: {
										description: 'Indicates an error occurred during import.',
										const: 'error',
										type: 'string',
									},
									error: {
										description:
											'Details about the error that occurred during file import.',
										required: [
											'type',
											'code',
											'message',
											'parameter',
											'status_code',
										],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description:
													'The type of error that occurred during file import.',
												enum: [
													'validation_error',
													'internal_system_error',
													'download_error',
													'upload_error',
												],
												type: 'string',
											},
											code: {
												description:
													'A short string code representing the error.',
												type: 'string',
											},
											message: {
												description:
													'A human-readable message describing the error.',
												type: 'string',
											},
											parameter: {
												description:
													'The parameter related to the error, if applicable. Null if not applicable.',
												oneOf: [{ type: 'string' }, { type: 'null' }],
											},
											status_code: {
												description:
													'The HTTP status code associated with the error, if available. Null if not applicable.',
												oneOf: [{ type: 'integer' }, { type: 'null' }],
											},
										},
									},
								},
							},
						],
					},
				],
			},
			number_of_parts: {
				required: ['total', 'sent'],
				additionalProperties: false,
				type: 'object',
				properties: {
					total: { minimum: 0, type: 'integer' },
					sent: { minimum: 0, type: 'integer' },
				},
			},
		},
	}),
	fileUploadPageCoverRequest: () => ({
		required: ['file_upload'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `file_upload`',
				const: 'file_upload',
				type: 'string',
			},
			file_upload: {
				description: 'The file upload for the cover.',
				required: ['id'],
				type: 'object',
				properties: {
					id: {
						description:
							'ID of a FileUpload object that has the status `uploaded`.',
						type: 'string',
					},
				},
			},
		},
	}),
	fileUploadPageIconRequest: () => ({
		required: ['file_upload'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `file_upload`',
				const: 'file_upload',
				type: 'string',
			},
			file_upload: {
				required: ['id'],
				type: 'object',
				properties: {
					id: {
						description:
							'ID of a FileUpload object that has the status `uploaded`.',
						type: 'string',
					},
				},
			},
		},
	}),
	fileUploadWithOptionalNameRequest: () => ({
		required: ['file_upload'],
		additionalProperties: false,
		type: 'object',
		properties: {
			file_upload: { $ref: 'fileUploadIdRequest' },
			type: { const: 'file_upload', type: 'string' },
			name: { $ref: 'stringRequest' },
		},
	}),
	filesPropertyConfigurationRequest: () => ({
		required: ['files'],
		type: 'object',
		properties: {
			type: { description: 'Always `files`', const: 'files', type: 'string' },
			files: { $ref: 'emptyObject' },
		},
	}),
	filesPropertyItemObjectResponse: () => ({
		required: ['type', 'files', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'files', type: 'string' },
			files: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'internalOrExternalFileWithNameResponse' },
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	filesSimplePropertyValueResponse: () => ({
		required: ['type', 'files'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `files`', const: 'files', type: 'string' },
			files: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'internalOrExternalFileWithNameResponse' },
			},
		},
	}),
	formViewConfigRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "form".',
				const: 'form',
				type: 'string',
			},
			is_form_closed: {
				description:
					'Whether the form is closed for submissions. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			anonymous_submissions: {
				description:
					'Whether anonymous (non-logged-in) submissions are allowed. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			submission_permissions: {
				description:
					'Permission level granted to the submitter on the created page after form submission. Pass null to clear.',
				oneOf: [
					{
						description:
							'One of: `none`, `comment_only`, `reader`, `read_and_write`, `editor`',
						enum: [
							'none',
							'comment_only',
							'reader',
							'read_and_write',
							'editor',
						],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
		},
	}),
	formViewConfigResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'form',
				type: 'string',
			},
			is_form_closed: {
				description: 'Whether the form is closed for submissions.',
				type: 'boolean',
			},
			anonymous_submissions: {
				description:
					'Whether anonymous (non-logged-in) submissions are allowed.',
				type: 'boolean',
			},
			submission_permissions: {
				description:
					'Permission level granted to the submitter on the created page after form submission.',
				enum: ['none', 'comment_only', 'reader', 'read_and_write', 'editor'],
				type: 'string',
			},
		},
	}),
	formulaCheckboxSubGroupByRequest: () => ({
		required: ['type', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'checkbox',
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
		},
	}),
	formulaCheckboxSubGroupByResponse: () => ({
		required: ['type', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'checkbox',
				type: 'string',
			},
			sort: {
				description: 'Sort order for groups (only manual for checkbox).',
				$ref: 'groupSortResponse',
			},
		},
	}),
	formulaDateSubGroupByRequest: () => ({
		required: ['type', 'group_by', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'date',
				type: 'string',
			},
			group_by: {
				description: 'Granularity for date grouping.',
				enum: ['relative', 'day', 'week', 'month', 'year'],
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			start_day_of_week: {
				description:
					'Start day of week for week grouping (0 = Sunday, 1 = Monday).',
				enum: [0, 1],
				type: 'number',
			},
		},
	}),
	formulaDateSubGroupByResponse: () => ({
		required: ['type', 'group_by', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'date',
				type: 'string',
			},
			group_by: {
				description: 'Granularity for date grouping.',
				enum: ['relative', 'day', 'week', 'month', 'year'],
				type: 'string',
			},
			sort: {
				description: 'Sort order for groups.',
				$ref: 'groupSortResponse',
			},
			start_day_of_week: {
				description:
					'Start day of week for week grouping (0 = Sunday, 1 = Monday).',
				enum: [0, 1],
				type: 'number',
			},
		},
	}),
	formulaGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'group_by'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'formula',
				type: 'string',
			},
			property_id: {
				description: 'Property ID of the formula to group by.',
				type: 'string',
			},
			group_by: {
				description:
					'Sub-group-by configuration based on the formula result type.',
				oneOf: [
					{ $ref: 'formulaDateSubGroupByRequest' },
					{ $ref: 'formulaTextSubGroupByRequest' },
					{ $ref: 'formulaNumberSubGroupByRequest' },
					{ $ref: 'formulaCheckboxSubGroupByRequest' },
				],
			},
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	formulaGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'group_by'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'formula',
				type: 'string',
			},
			property_id: {
				description: 'Property ID of the formula to group by.',
				type: 'string',
			},
			group_by: {
				description:
					'Sub-group-by configuration based on the formula result type.',
				$ref: 'formulaSubGroupByResponse',
			},
			property_name: {
				description: 'Property name (convenience field).',
				type: 'string',
			},
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	formulaNumberSubGroupByRequest: () => ({
		required: ['type', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'number',
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			range_start: {
				description: 'Start of the range for number grouping buckets.',
				type: 'number',
			},
			range_end: {
				description: 'End of the range for number grouping buckets.',
				type: 'number',
			},
			range_size: {
				description:
					'Size of each bucket in number grouping. Must be greater than 0.',
				type: 'number',
			},
		},
	}),
	formulaNumberSubGroupByResponse: () => ({
		required: ['type', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'number',
				type: 'string',
			},
			sort: {
				description: 'Sort order for groups (ascending or descending only).',
				$ref: 'groupSortResponse',
			},
			group_by: {
				description:
					'How numbers are grouped. "unique" puts each value in its own group. "range" puts values in buckets set by range_start, range_end, and range_size.',
				enum: ['unique', 'range'],
				type: 'string',
			},
			range_start: {
				description: 'Start of the range for number grouping buckets.',
				type: 'number',
			},
			range_end: {
				description: 'End of the range for number grouping buckets.',
				type: 'number',
			},
			range_size: {
				description:
					'Size of each bucket in number grouping. Always greater than 0.',
				type: 'number',
			},
		},
	}),
	formulaPropertyConfigurationRequest: () => ({
		required: ['formula'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `formula`',
				const: 'formula',
				type: 'string',
			},
			formula: {
				type: 'object',
				properties: { expression: { type: 'string' } },
			},
		},
	}),
	formulaPropertyFilter: () => ({
		anyOf: [
			{
				required: ['string'],
				type: 'object',
				properties: { string: { $ref: 'textPropertyFilter' } },
			},
			{
				required: ['checkbox'],
				type: 'object',
				properties: { checkbox: { $ref: 'checkboxPropertyFilter' } },
			},
			{
				required: ['number'],
				type: 'object',
				properties: { number: { $ref: 'numberPropertyFilter' } },
			},
			{
				required: ['date'],
				type: 'object',
				properties: { date: { $ref: 'datePropertyFilter' } },
			},
		],
	}),
	formulaPropertyItemObjectResponse: () => ({
		required: ['type', 'formula', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'formula', type: 'string' },
			formula: { $ref: 'formulaPropertyResponse' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	formulaPropertyResponse: () => ({
		anyOf: [
			{ $ref: 'stringFormulaPropertyResponse' },
			{ $ref: 'dateFormulaPropertyResponse' },
			{ $ref: 'numberFormulaPropertyResponse' },
			{ $ref: 'booleanFormulaPropertyResponse' },
			{ $ref: 'unsupportedFormulaPropertyResponse' },
		],
	}),
	formulaPropertyValueResponse: () => ({
		oneOf: [
			{ $ref: 'booleanFormulaPropertyValueResponse' },
			{ $ref: 'dateFormulaPropertyValueResponse' },
			{ $ref: 'numberFormulaPropertyValueResponse' },
			{ $ref: 'stringFormulaPropertyValueResponse' },
			{ $ref: 'unsupportedFormulaPropertyValueResponse' },
		],
	}),
	formulaSimplePropertyValueResponse: () => ({
		required: ['type', 'formula'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `formula`',
				const: 'formula',
				type: 'string',
			},
			formula: { $ref: 'formulaPropertyValueResponse' },
		},
	}),
	formulaSubGroupByResponse: () => ({
		description:
			'Sub-group-by configuration for formula properties based on result type.',
		oneOf: [
			{ $ref: 'formulaDateSubGroupByResponse' },
			{ $ref: 'formulaTextSubGroupByResponse' },
			{ $ref: 'formulaNumberSubGroupByResponse' },
			{ $ref: 'formulaCheckboxSubGroupByResponse' },
		],
	}),
	formulaTextSubGroupByRequest: () => ({
		required: ['type', 'group_by', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'text',
				type: 'string',
			},
			group_by: {
				description:
					'How to group text values. "exact" = exact match, "alphabet_prefix" = first letter.',
				enum: ['exact', 'alphabet_prefix'],
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
		},
	}),
	formulaTextSubGroupByResponse: () => ({
		required: ['type', 'group_by', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The formula result type for grouping.',
				const: 'text',
				type: 'string',
			},
			group_by: {
				description:
					'How to group text values. "exact" = exact match, "alphabet_prefix" = first letter.',
				enum: ['exact', 'alphabet_prefix'],
				type: 'string',
			},
			sort: {
				description: 'Sort order for groups.',
				$ref: 'groupSortResponse',
			},
		},
	}),
	galleryViewConfigRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "gallery".',
				const: 'gallery',
				type: 'string',
			},
			properties: {
				description:
					'Property visibility and display configuration on gallery cards. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
			cover: {
				description: 'Cover image configuration for cards. Pass null to clear.',
				oneOf: [{ $ref: 'coverConfigRequest' }, { type: 'null' }],
			},
			cover_size: {
				description: 'Size of the cover image on cards. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `small`, `medium`, `large`',
						enum: ['small', 'medium', 'large'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			cover_aspect: {
				description:
					'Aspect ratio mode for cover images. "contain" fits the image, "cover" fills the area. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `contain`, `cover`',
						enum: ['contain', 'cover'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			card_layout: {
				description:
					'Card layout mode. "list" shows full cards, "compact" shows condensed cards. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `list`, `compact`',
						enum: ['list', 'compact'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
		},
	}),
	galleryViewConfigResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'gallery',
				type: 'string',
			},
			properties: {
				description: 'Properties to display on gallery cards.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			group_by: {
				description: 'Grouping configuration.',
				$ref: 'groupByConfigResponse',
			},
			cover: {
				description: 'Card cover/preview image configuration.',
				$ref: 'coverConfigResponse',
			},
			cover_size: {
				description: 'Cover image size.',
				enum: ['small', 'medium', 'large'],
				type: 'string',
			},
			cover_aspect: {
				description: 'Cover image aspect ratio.',
				enum: ['contain', 'cover'],
				type: 'string',
			},
			card_layout: {
				description:
					'Card layout mode (list shows all properties, compact shows inline).',
				enum: ['list', 'compact'],
				type: 'string',
			},
		},
	}),
	groupByConfigRequest: () => ({
		description: 'Group-by configuration based on property type.',
		oneOf: [
			{ $ref: 'selectGroupByConfigRequest' },
			{ $ref: 'statusGroupByConfigRequest' },
			{ $ref: 'personGroupByConfigRequest' },
			{ $ref: 'relationGroupByConfigRequest' },
			{ $ref: 'dateGroupByConfigRequest' },
			{ $ref: 'textGroupByConfigRequest' },
			{ $ref: 'numberGroupByConfigRequest' },
			{ $ref: 'checkboxGroupByConfigRequest' },
			{ $ref: 'formulaGroupByConfigRequest' },
		],
	}),
	groupByConfigResponse: () => ({
		description: 'Group-by configuration based on property type.',
		oneOf: [
			{ $ref: 'selectGroupByConfigResponse' },
			{ $ref: 'statusGroupByConfigResponse' },
			{ $ref: 'personGroupByConfigResponse' },
			{ $ref: 'relationGroupByConfigResponse' },
			{ $ref: 'dateGroupByConfigResponse' },
			{ $ref: 'textGroupByConfigResponse' },
			{ $ref: 'numberGroupByConfigResponse' },
			{ $ref: 'checkboxGroupByConfigResponse' },
			{ $ref: 'formulaGroupByConfigResponse' },
		],
	}),
	groupFilterOperatorArray: () => ({
		maxItems: 100,
		type: 'array',
		items: {
			anyOf: [
				{ $ref: 'propertyOrTimestampFilter' },
				{
					anyOf: [
						{
							required: ['or'],
							type: 'object',
							properties: { or: { $ref: 'propertyOrTimestampFilterArray' } },
						},
						{
							required: ['and'],
							type: 'object',
							properties: { and: { $ref: 'propertyOrTimestampFilterArray' } },
						},
					],
				},
			],
		},
	}),
	groupObjectRequest: () => ({
		required: ['id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { $ref: 'idRequest' },
			name: { nullable: true, type: 'string' },
			object: { const: 'group', type: 'string' },
		},
	}),
	groupObjectResponse: () => ({
		required: ['id', 'object', 'name'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { description: 'The ID of the group.', $ref: 'idResponse' },
			object: {
				description: 'The group object type name.',
				const: 'group',
				type: 'string',
			},
			name: {
				description: 'The name of the group.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	groupSortRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'Sort direction for groups.',
				enum: ['manual', 'ascending', 'descending'],
				type: 'string',
			},
		},
	}),
	groupSortResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Sort direction for groups.',
				enum: ['manual', 'ascending', 'descending'],
				type: 'string',
			},
		},
	}),
	headerContentWithRichTextAndColorRequest: () => ({
		required: ['rich_text'],
		additionalProperties: false,
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
			color: { $ref: 'apiColor' },
			is_toggleable: { type: 'boolean' },
		},
	}),
	headerContentWithRichTextAndColorResponse: () => ({
		required: ['rich_text', 'color', 'is_toggleable'],
		type: 'object',
		properties: {
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			color: { $ref: 'apiColor' },
			is_toggleable: { type: 'boolean' },
		},
	}),
	heading1BlockObjectResponse: () => ({
		required: [
			'type',
			'heading_1',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'heading_1', type: 'string' },
			heading_1: { $ref: 'headerContentWithRichTextAndColorResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	heading2BlockObjectResponse: () => ({
		required: [
			'type',
			'heading_2',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'heading_2', type: 'string' },
			heading_2: { $ref: 'headerContentWithRichTextAndColorResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	heading3BlockObjectResponse: () => ({
		required: [
			'type',
			'heading_3',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'heading_3', type: 'string' },
			heading_3: { $ref: 'headerContentWithRichTextAndColorResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	heading4BlockObjectResponse: () => ({
		required: [
			'type',
			'heading_4',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'heading_4', type: 'string' },
			heading_4: { $ref: 'headerContentWithRichTextAndColorResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	iconPageIconRequest: () => ({
		required: ['icon'],
		type: 'object',
		properties: {
			type: { description: 'Always `icon`', const: 'icon', type: 'string' },
			icon: {
				description:
					'A Notion native icon, specified by name and optional color.',
				required: ['name'],
				type: 'object',
				properties: {
					name: {
						description:
							'The name of the Notion icon (e.g. pizza, meeting, home). See the Notion icon picker for valid names.',
						$ref: 'noticonName',
					},
					color: {
						description:
							'The color variant of the icon. Defaults to gray if not specified. Valid values: gray, lightgray, brown, yellow, orange, green, blue, purple, pink, red.',
						$ref: 'noticonColor',
					},
				},
			},
		},
	}),
	iconPageIconResponse: () => ({
		required: ['type', 'icon'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Type of icon. In this case, a Notion native icon.',
				const: 'icon',
				type: 'string',
			},
			icon: {
				description: 'The Notion native icon, specified by name and color.',
				$ref: 'noticonIconResponse',
			},
		},
	}),
	idObjectResponse: () => ({
		required: ['id'],
		type: 'object',
		properties: { id: { type: 'string' } },
	}),
	idRequest: () => ({ type: 'string' }),
	idResponse: () => ({ type: 'string' }),
	imageBlockObjectResponse: () => ({
		required: [
			'type',
			'image',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'image', type: 'string' },
			image: { $ref: 'mediaContentWithFileAndCaptionResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	initialDataSourceRequest: () => ({
		type: 'object',
		properties: {
			properties: {
				description:
					"Property schema for the initial data source, if you'd like to create one.",
				additionalProperties: { $ref: 'propertyConfigurationRequest' },
				type: 'object',
			},
		},
	}),
	internalFileRequest: () => ({
		required: ['url'],
		additionalProperties: false,
		type: 'object',
		properties: { url: { type: 'string' }, expiry_time: { type: 'string' } },
	}),
	internalFileResponse: () => ({
		required: ['url', 'expiry_time'],
		additionalProperties: false,
		type: 'object',
		properties: {
			url: { description: 'The URL of the file.', type: 'string' },
			expiry_time: {
				description: 'The time when the URL will expire.',
				type: 'string',
			},
		},
	}),
	internalOrExternalFileWithNameRequest: () => ({
		anyOf: [
			{
				required: ['file', 'name'],
				additionalProperties: false,
				type: 'object',
				properties: {
					file: { $ref: 'internalFileRequest' },
					name: { $ref: 'stringRequest' },
					type: { const: 'file', type: 'string' },
				},
			},
			{
				required: ['external', 'name'],
				additionalProperties: false,
				type: 'object',
				properties: {
					external: { $ref: 'externalFileRequest' },
					name: { $ref: 'stringRequest' },
					type: { const: 'external', type: 'string' },
				},
			},
		],
	}),
	internalOrExternalFileWithNameResponse: () => ({
		allOf: [
			{ $ref: 'internalOrExternalFileWithNameResponseCommon' },
			{
				oneOf: [
					{ $ref: 'fileInternalOrExternalFileWithNameResponse' },
					{ $ref: 'externalInternalOrExternalFileWithNameResponse' },
				],
			},
		],
	}),
	internalOrExternalFileWithNameResponseCommon: () => ({
		required: ['name'],
		additionalProperties: false,
		type: 'object',
		properties: {
			name: { description: 'The name of the file.', type: 'string' },
		},
	}),
	languageRequest: () => ({
		enum: [
			'abap',
			'abc',
			'agda',
			'arduino',
			'ascii art',
			'assembly',
			'bash',
			'basic',
			'bnf',
			'c',
			'c#',
			'c++',
			'clojure',
			'coffeescript',
			'coq',
			'css',
			'dart',
			'dhall',
			'diff',
			'docker',
			'ebnf',
			'elixir',
			'elm',
			'erlang',
			'f#',
			'flow',
			'fortran',
			'gherkin',
			'glsl',
			'go',
			'graphql',
			'groovy',
			'haskell',
			'hcl',
			'html',
			'idris',
			'java',
			'javascript',
			'json',
			'julia',
			'kotlin',
			'latex',
			'less',
			'lisp',
			'livescript',
			'llvm ir',
			'lua',
			'makefile',
			'markdown',
			'markup',
			'matlab',
			'mathematica',
			'mermaid',
			'nix',
			'notion formula',
			'objective-c',
			'ocaml',
			'pascal',
			'perl',
			'php',
			'plain text',
			'powershell',
			'prolog',
			'protobuf',
			'purescript',
			'python',
			'r',
			'racket',
			'reason',
			'ruby',
			'rust',
			'sass',
			'scala',
			'scheme',
			'scss',
			'shell',
			'smalltalk',
			'solidity',
			'sql',
			'swift',
			'toml',
			'typescript',
			'vb.net',
			'verilog',
			'vhdl',
			'visual basic',
			'webassembly',
			'xml',
			'yaml',
			'java/c/c++/c#',
		],
		type: 'string',
	}),
	lastEditedByPropertyConfigurationRequest: () => ({
		required: ['last_edited_by'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `last_edited_by`',
				const: 'last_edited_by',
				type: 'string',
			},
			last_edited_by: { $ref: 'emptyObject' },
		},
	}),
	lastEditedByPropertyItemObjectResponse: () => ({
		required: ['type', 'last_edited_by', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'last_edited_by', type: 'string' },
			last_edited_by: {
				anyOf: [
					{ $ref: 'partialUserObjectResponse' },
					{ $ref: 'userObjectResponse' },
				],
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	lastEditedBySimplePropertyValueResponse: () => ({
		required: ['type', 'last_edited_by'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `last_edited_by`',
				const: 'last_edited_by',
				type: 'string',
			},
			last_edited_by: { $ref: 'userValueResponse' },
		},
	}),
	lastEditedTimePropertyConfigurationRequest: () => ({
		required: ['last_edited_time'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `last_edited_time`',
				const: 'last_edited_time',
				type: 'string',
			},
			last_edited_time: { $ref: 'emptyObject' },
		},
	}),
	lastEditedTimePropertyItemObjectResponse: () => ({
		required: ['type', 'last_edited_time', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'last_edited_time', type: 'string' },
			last_edited_time: { type: 'string' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	lastEditedTimeSimplePropertyValueResponse: () => ({
		required: ['type', 'last_edited_time'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `last_edited_time`',
				const: 'last_edited_time',
				type: 'string',
			},
			last_edited_time: { type: 'string' },
		},
	}),
	lastVisitedTimePropertyConfigurationRequest: () => ({
		required: ['last_visited_time'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `last_visited_time`',
				const: 'last_visited_time',
				type: 'string',
			},
			last_visited_time: { $ref: 'emptyObject' },
		},
	}),
	linkMentionResponse: () => ({
		required: ['href'],
		additionalProperties: false,
		type: 'object',
		properties: {
			href: { description: 'The href of the link mention.', type: 'string' },
			title: { description: 'The title of the link.', type: 'string' },
			description: {
				description: 'The description of the link.',
				type: 'string',
			},
			link_author: { description: 'The author of the link.', type: 'string' },
			link_provider: {
				description: 'The provider of the link.',
				type: 'string',
			},
			thumbnail_url: {
				description: 'The thumbnail URL of the link.',
				type: 'string',
			},
			icon_url: { description: 'The icon URL of the link.', type: 'string' },
			iframe_url: {
				description: 'The iframe URL of the link.',
				type: 'string',
			},
			height: {
				description: 'The height of the link preview iframe.',
				type: 'integer',
			},
			padding: {
				description: 'The padding of the link preview iframe.',
				type: 'integer',
			},
			padding_top: {
				description: 'The top padding of the link preview iframe.',
				type: 'integer',
			},
		},
	}),
	linkPreviewBlockObjectResponse: () => ({
		required: [
			'type',
			'link_preview',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'link_preview', type: 'string' },
			link_preview: { $ref: 'mediaContentWithUrlResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	linkPreviewMentionResponse: () => ({
		required: ['url'],
		additionalProperties: false,
		type: 'object',
		properties: {
			url: {
				description: 'The URL of the link preview mention.',
				type: 'string',
			},
		},
	}),
	linkToPageBlockObjectResponse: () => ({
		required: [
			'type',
			'link_to_page',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'link_to_page', type: 'string' },
			link_to_page: {
				anyOf: [
					{
						required: ['type', 'page_id'],
						type: 'object',
						properties: {
							type: { const: 'page_id', type: 'string' },
							page_id: { $ref: 'idRequest' },
						},
					},
					{
						required: ['type', 'database_id'],
						type: 'object',
						properties: {
							type: { const: 'database_id', type: 'string' },
							database_id: { $ref: 'idRequest' },
						},
					},
					{
						required: ['type', 'comment_id'],
						type: 'object',
						properties: {
							type: { const: 'comment_id', type: 'string' },
							comment_id: { $ref: 'idRequest' },
						},
					},
				],
			},
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	listViewConfigRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "list".',
				const: 'list',
				type: 'string',
			},
			properties: {
				description:
					'Property visibility and display configuration. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
		},
	}),
	listViewConfigResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'list',
				type: 'string',
			},
			properties: {
				description: 'Properties to display in list items.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			group_by: {
				description: 'Grouping configuration.',
				$ref: 'groupByConfigResponse',
			},
		},
	}),
	locationPropertyConfigurationRequest: () => ({
		required: ['location'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `location`',
				const: 'location',
				type: 'string',
			},
			location: { $ref: 'emptyObject' },
		},
	}),
	mapViewConfigRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "map".',
				const: 'map',
				type: 'string',
			},
			height: {
				description: 'Map display height. Pass null to clear.',
				oneOf: [
					{
						description: 'One of: `small`, `medium`, `large`, `extra_large`',
						enum: ['small', 'medium', 'large', 'extra_large'],
						type: 'string',
					},
					{ type: 'null' },
				],
			},
			map_by: {
				description:
					'Property ID of the location property used to position items on the map. Pass null to clear.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			properties: {
				description:
					'Property visibility and display configuration on map pin cards. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
		},
	}),
	mapViewConfigResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'map',
				type: 'string',
			},
			height: {
				description: 'Map display height.',
				enum: ['small', 'medium', 'large', 'extra_large'],
				type: 'string',
			},
			map_by: {
				description:
					'Property ID of the location property used to position items on the map.',
				type: 'string',
			},
			map_by_property_name: {
				description: 'Map-by property name (convenience field).',
				type: 'string',
			},
			properties: {
				description: 'Properties to display on map pin cards.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
		},
	}),
	mediaContentWithFileAndCaptionResponse: () => ({
		anyOf: [
			{ $ref: 'externalMediaContentWithFileAndCaptionResponse' },
			{ $ref: 'fileMediaContentWithFileAndCaptionResponse' },
		],
	}),
	mediaContentWithFileNameAndCaptionResponse: () => ({
		anyOf: [
			{ $ref: 'externalMediaContentWithFileNameAndCaptionResponse' },
			{ $ref: 'fileMediaContentWithFileNameAndCaptionResponse' },
		],
	}),
	mediaContentWithUrlAndCaptionResponse: () => ({
		required: ['url', 'caption'],
		type: 'object',
		properties: {
			url: { type: 'string' },
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
		},
	}),
	mediaContentWithUrlResponse: () => ({
		required: ['url'],
		type: 'object',
		properties: { url: { $ref: 'textRequest' } },
	}),
	meetingNotesBlockObjectResponse: () => ({
		required: [
			'type',
			'meeting_notes',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'meeting_notes', type: 'string' },
			meeting_notes: { $ref: 'transcriptionBlockResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	meetingNotesPropertyFilter: () => ({
		required: ['property', 'filter'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property: {
				description:
					'Which meeting-note property to filter on. Prefer the short names; the schema URI form is accepted for compatibility.',
				enum: [
					'title',
					'attendees',
					'created_time',
					'created_by',
					'last_edited_time',
					'last_edited_by',
					'notion://meeting_notes/attendees',
				],
				type: 'string',
			},
			filter: {
				description:
					"The comparison to apply. Use the arm matching the property's type.",
				oneOf: [
					{
						required: ['operator', 'value'],
						additionalProperties: false,
						type: 'object',
						properties: {
							operator: {
								description: 'How to compare the text.',
								enum: [
									'string_is',
									'string_is_not',
									'string_contains',
									'string_does_not_contain',
									'string_starts_with',
									'string_ends_with',
								],
								type: 'string',
							},
							value: {
								description: 'The text to compare against.',
								required: ['type', 'value'],
								additionalProperties: false,
								type: 'object',
								properties: {
									type: {
										description: 'Always `exact`',
										const: 'exact',
										type: 'string',
									},
									value: {
										description:
											'The literal text the operator compares against.',
										type: 'string',
									},
								},
							},
						},
					},
					{
						required: ['operator', 'value'],
						additionalProperties: false,
						type: 'object',
						properties: {
							operator: {
								description:
									'Whether the property must contain the people listed.',
								enum: ['person_contains', 'person_does_not_contain'],
								type: 'string',
							},
							value: {
								description: 'The people to compare against.',
								maxItems: 100,
								type: 'array',
								items: {
									oneOf: [
										{
											required: ['type', 'value'],
											additionalProperties: false,
											type: 'object',
											properties: {
												type: {
													description: 'Always `exact`',
													const: 'exact',
													type: 'string',
												},
												value: {
													description: 'Pointer to the Notion user to match.',
													required: ['table', 'id'],
													additionalProperties: false,
													type: 'object',
													properties: {
														table: {
															description: 'Always `notion_user`',
															const: 'notion_user',
															type: 'string',
														},
														id: {
															description:
																"The user's ID, as a UUID or the `user://<uuid>` form returned by user search.",
															type: 'string',
														},
													},
												},
											},
										},
										{
											required: ['type', 'value'],
											additionalProperties: false,
											type: 'object',
											properties: {
												type: {
													description: 'Always `relative`',
													const: 'relative',
													type: 'string',
												},
												value: {
													description: 'Always `me`',
													const: 'me',
													type: 'string',
												},
											},
										},
									],
								},
							},
						},
					},
					{
						required: ['operator', 'value'],
						additionalProperties: false,
						type: 'object',
						properties: {
							operator: {
								description: 'How to compare the date.',
								enum: [
									'date_is',
									'date_is_before',
									'date_is_after',
									'date_is_on_or_before',
									'date_is_on_or_after',
								],
								type: 'string',
							},
							value: {
								description: 'The date to compare against.',
								oneOf: [
									{
										required: ['type', 'value'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `relative`',
												const: 'relative',
												type: 'string',
											},
											value: {
												description:
													'One of: `today`, `tomorrow`, `yesterday`, `one_week_ago`, `one_week_from_now`, `one_month_ago`, `one_month_from_now`',
												enum: [
													'today',
													'tomorrow',
													'yesterday',
													'one_week_ago',
													'one_week_from_now',
													'one_month_ago',
													'one_month_from_now',
												],
												type: 'string',
											},
										},
									},
									{
										required: ['type', 'value'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `exact`',
												const: 'exact',
												type: 'string',
											},
											value: {
												description:
													'Use the is_empty operator to match an unset date.',
												oneOf: [
													{
														required: ['type', 'start_date'],
														additionalProperties: false,
														type: 'object',
														properties: {
															type: {
																description: 'Always `date`',
																const: 'date',
																type: 'string',
															},
															start_date: {
																description:
																	'The calendar date as an ISO 8601 date string.',
																type: 'string',
															},
														},
													},
													{
														required: [
															'type',
															'start_date',
															'start_time',
															'time_zone',
														],
														additionalProperties: false,
														type: 'object',
														properties: {
															type: {
																description: 'Always `datetime`',
																const: 'datetime',
																type: 'string',
															},
															start_date: {
																description:
																	'The calendar date as an ISO 8601 date string.',
																type: 'string',
															},
															start_time: {
																description:
																	'The time of day in 24-hour HH:MM format.',
																type: 'string',
															},
															time_zone: {
																description:
																	'The IANA time zone name the time is interpreted in.',
																type: 'string',
															},
														},
													},
												],
											},
										},
									},
								],
							},
							use_end: {
								description:
									'Compare against the end of a date range rather than its start.',
								type: 'boolean',
							},
						},
					},
					{
						required: ['operator', 'value'],
						additionalProperties: false,
						type: 'object',
						properties: {
							operator: {
								description: 'How to compare the date against the range.',
								enum: ['date_is_within', 'date_is_relative_to'],
								type: 'string',
							},
							value: {
								description: 'The range to compare against.',
								oneOf: [
									{
										required: ['type', 'value', 'direction', 'unit', 'count'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `relative`',
												const: 'relative',
												type: 'string',
											},
											value: {
												description: 'Always `custom`',
												const: 'custom',
												type: 'string',
											},
											direction: {
												description:
													'Whether the window runs backwards or forwards from now.',
												enum: ['past', 'future'],
												type: 'string',
											},
											unit: {
												description: 'One of: `year`, `month`, `week`, `day`',
												enum: ['year', 'month', 'week', 'day'],
												type: 'string',
											},
											count: {
												description: 'How many units wide the window is.',
												minimum: 1,
												type: 'integer',
											},
										},
									},
									{
										required: ['type', 'value', 'unit'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `relative`',
												const: 'relative',
												type: 'string',
											},
											value: {
												description: 'Always `surrounding`',
												const: 'surrounding',
												type: 'string',
											},
											unit: {
												description: 'One of: `year`, `month`, `week`, `day`',
												enum: ['year', 'month', 'week', 'day'],
												type: 'string',
											},
										},
									},
									{
										required: ['type', 'value'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `relative`',
												const: 'relative',
												type: 'string',
											},
											value: {
												description:
													'One of: `this_week`, `the_past_week`, `the_past_month`, `the_past_year`, `the_next_week`, `the_next_month`, `the_next_year`',
												enum: [
													'this_week',
													'the_past_week',
													'the_past_month',
													'the_past_year',
													'the_next_week',
													'the_next_month',
													'the_next_year',
												],
												type: 'string',
											},
										},
									},
									{
										required: ['type', 'value'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `exact`',
												const: 'exact',
												type: 'string',
											},
											value: {
												description:
													'Use the is_empty operator to match an unset date.',
												required: ['type'],
												additionalProperties: false,
												type: 'object',
												properties: {
													type: {
														description: 'Always `daterange`',
														const: 'daterange',
														type: 'string',
													},
													start_date: {
														description:
															'Inclusive start of the range as an ISO 8601 date string, if any.',
														type: 'string',
													},
													end_date: {
														description:
															'Inclusive end of the range as an ISO 8601 date string, if any.',
														type: 'string',
													},
												},
											},
										},
									},
								],
							},
							use_end: {
								description:
									'Compare against the end of a date range rather than its start.',
								type: 'boolean',
							},
						},
					},
					{
						required: ['operator'],
						additionalProperties: false,
						type: 'object',
						properties: {
							operator: {
								description: 'Whether the property must be empty or set.',
								enum: ['is_empty', 'is_not_empty'],
								type: 'string',
							},
						},
					},
				],
			},
		},
	}),
	mentionRichTextItemRequest: () => ({
		required: ['mention'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `mention`',
				const: 'mention',
				type: 'string',
			},
			mention: {
				description:
					'Mention objects represent an inline mention of a database, date, link preview mention, page, template mention, or user. A mention is created in the Notion UI when a user types `@` followed by the name of the reference.',
				oneOf: [
					{
						required: ['user'],
						type: 'object',
						properties: {
							type: {
								description: 'Always `user`',
								const: 'user',
								type: 'string',
							},
							user: {
								description: 'Details of the user mention.',
								$ref: 'partialUserObjectRequest',
							},
						},
					},
					{
						required: ['date'],
						type: 'object',
						properties: {
							type: {
								description: 'Always `date`',
								const: 'date',
								type: 'string',
							},
							date: {
								description: 'Details of the date mention.',
								$ref: 'dateRequest',
							},
						},
					},
					{
						required: ['page'],
						type: 'object',
						properties: {
							type: {
								description: 'Always `page`',
								const: 'page',
								type: 'string',
							},
							page: {
								description: 'Details of the page mention.',
								required: ['id'],
								type: 'object',
								properties: {
									id: {
										description: 'The ID of the page in the mention.',
										$ref: 'idRequest',
									},
								},
							},
						},
					},
					{
						required: ['database'],
						type: 'object',
						properties: {
							type: {
								description: 'Always `database`',
								const: 'database',
								type: 'string',
							},
							database: {
								description: 'Details of the database mention.',
								required: ['id'],
								type: 'object',
								properties: {
									id: {
										description: 'The ID of the database in the mention.',
										$ref: 'idRequest',
									},
								},
							},
						},
					},
					{
						required: ['template_mention'],
						type: 'object',
						properties: {
							type: {
								description: 'Always `template_mention`',
								const: 'template_mention',
								type: 'string',
							},
							template_mention: {
								description: 'Details of the template mention.',
								$ref: 'templateMentionRequest',
							},
						},
					},
					{
						required: ['custom_emoji'],
						type: 'object',
						properties: {
							type: {
								description: 'Always `custom_emoji`',
								const: 'custom_emoji',
								type: 'string',
							},
							custom_emoji: {
								description: 'Details of the custom emoji mention.',
								required: ['id'],
								type: 'object',
								properties: {
									id: {
										description: 'The ID of the custom emoji.',
										$ref: 'idRequest',
									},
									name: {
										description: 'The name of the custom emoji.',
										type: 'string',
									},
									url: {
										description: 'The URL of the custom emoji.',
										type: 'string',
									},
								},
							},
						},
					},
				],
			},
		},
	}),
	mentionRichTextItemResponse: () => ({
		required: ['type', 'mention'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `mention`',
				const: 'mention',
				type: 'string',
			},
			mention: {
				description:
					'Mention objects represent an inline mention of a database, date, link preview mention, page, template mention, or user. A mention is created in the Notion UI when a user types `@` followed by the name of the reference.',
				oneOf: [
					{
						required: ['type', 'user'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `user`',
								const: 'user',
								type: 'string',
							},
							user: {
								description: 'Details of the user mention.',
								$ref: 'userValueResponse',
							},
						},
					},
					{
						required: ['type', 'date'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `date`',
								const: 'date',
								type: 'string',
							},
							date: {
								description: 'Details of the date mention.',
								$ref: 'dateResponse',
							},
						},
					},
					{
						required: ['type', 'link_preview'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `link_preview`',
								const: 'link_preview',
								type: 'string',
							},
							link_preview: {
								description: 'Details of the link preview mention.',
								$ref: 'linkPreviewMentionResponse',
							},
						},
					},
					{
						required: ['type', 'link_mention'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `link_mention`',
								const: 'link_mention',
								type: 'string',
							},
							link_mention: {
								description: 'Details of the link mention.',
								$ref: 'linkMentionResponse',
							},
						},
					},
					{
						required: ['type', 'page'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `page`',
								const: 'page',
								type: 'string',
							},
							page: {
								description: 'Details of the page mention.',
								required: ['id'],
								additionalProperties: false,
								type: 'object',
								properties: {
									id: {
										description: 'The ID of the page in the mention.',
										$ref: 'idResponse',
									},
								},
							},
						},
					},
					{
						required: ['type', 'database'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `database`',
								const: 'database',
								type: 'string',
							},
							database: {
								description: 'Details of the database mention.',
								required: ['id'],
								additionalProperties: false,
								type: 'object',
								properties: {
									id: {
										description: 'The ID of the database in the mention.',
										$ref: 'idResponse',
									},
								},
							},
						},
					},
					{
						required: ['type', 'template_mention'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `template_mention`',
								const: 'template_mention',
								type: 'string',
							},
							template_mention: {
								description: 'Details of the template mention.',
								$ref: 'templateMentionResponse',
							},
						},
					},
					{
						required: ['type', 'custom_emoji'],
						additionalProperties: false,
						type: 'object',
						properties: {
							type: {
								description: 'Always `custom_emoji`',
								const: 'custom_emoji',
								type: 'string',
							},
							custom_emoji: {
								description: 'Details of the custom emoji mention.',
								$ref: 'customEmojiResponse',
							},
						},
					},
				],
			},
		},
	}),
	multiSelectPropertyConfigurationRequest: () => ({
		required: ['multi_select'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `multi_select`',
				const: 'multi_select',
				type: 'string',
			},
			multi_select: {
				type: 'object',
				properties: {
					options: {
						maxItems: 100,
						type: 'array',
						items: {
							required: ['name'],
							type: 'object',
							properties: {
								name: { type: 'string' },
								color: { $ref: 'selectColor' },
								description: { oneOf: [{ type: 'string' }, { type: 'null' }] },
							},
						},
					},
				},
			},
		},
	}),
	multiSelectPropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['contains'],
						type: 'object',
						properties: { contains: { $ref: 'stringOrStringArray' } },
					},
					{
						required: ['does_not_contain'],
						type: 'object',
						properties: { does_not_contain: { $ref: 'stringOrStringArray' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	multiSelectPropertyItemObjectResponse: () => ({
		required: ['type', 'multi_select', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'multi_select', type: 'string' },
			multi_select: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'partialSelectResponse' },
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	multiSelectSimplePropertyValueResponse: () => ({
		required: ['type', 'multi_select'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `multi_select`',
				const: 'multi_select',
				type: 'string',
			},
			multi_select: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'partialSelectPropertyValueResponse' },
			},
		},
	}),
	noticonColor: () => ({
		description:
			'One of: `gray`, `lightgray`, `brown`, `yellow`, `orange`, `green`, `blue`, `purple`, `pink`, `red`',
		enum: [
			'gray',
			'lightgray',
			'brown',
			'yellow',
			'orange',
			'green',
			'blue',
			'purple',
			'pink',
			'red',
		],
		type: 'string',
	}),
	noticonIconResponse: () => ({
		required: ['name', 'color'],
		additionalProperties: false,
		type: 'object',
		properties: {
			name: {
				description:
					'The name of the Notion icon (e.g. pizza, meeting, home). See the Notion icon picker for valid names.',
				$ref: 'noticonName',
			},
			color: {
				description:
					'The color variant of the icon. Valid values: gray, lightgray, brown, yellow, orange, green, blue, purple, pink, red.',
				$ref: 'noticonColor',
			},
		},
	}),
	noticonName: () => ({ type: 'string' }),
	numberFormat: () => ({ type: 'string' }),
	numberFormulaPropertyResponse: () => ({
		required: ['type', 'number'],
		type: 'object',
		properties: {
			type: { const: 'number', type: 'string' },
			number: { nullable: true, type: 'number' },
		},
	}),
	numberFormulaPropertyValueResponse: () => ({
		required: ['type', 'number'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `number`', const: 'number', type: 'string' },
			number: { oneOf: [{ type: 'number' }, { type: 'null' }] },
		},
	}),
	numberGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'number',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
			range_start: {
				description: 'Start of the range for number grouping buckets.',
				type: 'number',
			},
			range_end: {
				description: 'End of the range for number grouping buckets.',
				type: 'number',
			},
			range_size: {
				description:
					'Size of each bucket in number grouping. Must be greater than 0.',
				type: 'number',
			},
		},
	}),
	numberGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'number',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: {
				description: 'Sort order for groups (ascending or descending only).',
				$ref: 'groupSortResponse',
			},
			property_name: {
				description: 'Property name (convenience field).',
				type: 'string',
			},
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
			group_by: {
				description:
					'How numbers are grouped. "unique" puts each value in its own group. "range" puts values in buckets set by range_start, range_end, and range_size.',
				enum: ['unique', 'range'],
				type: 'string',
			},
			range_start: {
				description: 'Start of the range for number grouping buckets.',
				type: 'number',
			},
			range_end: {
				description: 'End of the range for number grouping buckets.',
				type: 'number',
			},
			range_size: {
				description:
					'Size of each bucket in number grouping. Always greater than 0.',
				type: 'number',
			},
		},
	}),
	numberPartialRollupValueResponse: () => ({
		required: ['type', 'number'],
		type: 'object',
		properties: {
			type: { description: 'Always `number`', const: 'number', type: 'string' },
			number: { oneOf: [{ type: 'number' }, { type: 'null' }] },
		},
	}),
	numberPropertyConfigurationRequest: () => ({
		required: ['number'],
		type: 'object',
		properties: {
			type: { description: 'Always `number`', const: 'number', type: 'string' },
			number: {
				type: 'object',
				properties: { format: { $ref: 'numberFormat' } },
			},
		},
	}),
	numberPropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['equals'],
						type: 'object',
						properties: { equals: { type: 'number' } },
					},
					{
						required: ['does_not_equal'],
						type: 'object',
						properties: { does_not_equal: { type: 'number' } },
					},
					{
						required: ['greater_than'],
						type: 'object',
						properties: { greater_than: { type: 'number' } },
					},
					{
						required: ['less_than'],
						type: 'object',
						properties: { less_than: { type: 'number' } },
					},
					{
						required: ['greater_than_or_equal_to'],
						type: 'object',
						properties: { greater_than_or_equal_to: { type: 'number' } },
					},
					{
						required: ['less_than_or_equal_to'],
						type: 'object',
						properties: { less_than_or_equal_to: { type: 'number' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	numberPropertyItemObjectResponse: () => ({
		required: ['type', 'number', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'number', type: 'string' },
			number: { nullable: true, type: 'number' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	numberSimplePropertyValueResponse: () => ({
		required: ['type', 'number'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `number`', const: 'number', type: 'string' },
			number: { oneOf: [{ type: 'number' }, { type: 'null' }] },
		},
	}),
	numberedListFormat: () => ({
		enum: ['numbers', 'letters', 'roman'],
		type: 'string',
	}),
	numberedListItemBlockObjectResponse: () => ({
		required: [
			'type',
			'numbered_list_item',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'numbered_list_item', type: 'string' },
			numbered_list_item: {
				$ref: 'contentWithRichTextAndColorAndListResponse',
			},
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	pageCoverRequest: () => ({
		oneOf: [
			{ $ref: 'fileUploadPageCoverRequest' },
			{ $ref: 'externalPageCoverRequest' },
		],
	}),
	pageCoverResponse: () => ({
		oneOf: [
			{ $ref: 'filePageCoverResponse' },
			{ $ref: 'externalPageCoverResponse' },
		],
	}),
	pageIconRequest: () => ({
		oneOf: [
			{ $ref: 'fileUploadPageIconRequest' },
			{ $ref: 'emojiPageIconRequest' },
			{ $ref: 'externalPageIconRequest' },
			{ $ref: 'customEmojiPageIconRequest' },
			{ $ref: 'iconPageIconRequest' },
		],
	}),
	pageIconResponse: () => ({
		oneOf: [
			{ $ref: 'emojiPageIconResponse' },
			{ $ref: 'filePageIconResponse' },
			{ $ref: 'externalPageIconResponse' },
			{ $ref: 'customEmojiPageIconResponse' },
			{ $ref: 'iconPageIconResponse' },
		],
	}),
	pageIdParentForBlockBasedObjectResponse: () => ({
		required: ['type', 'page_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The parent type.',
				const: 'page_id',
				type: 'string',
			},
			page_id: {
				description: 'The ID of the parent page.',
				$ref: 'idResponse',
			},
		},
	}),
	pageMarkdownResponse: () => ({
		required: ['object', 'id', 'markdown', 'truncated', 'unknown_block_ids'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: "The type of object, always 'page_markdown'.",
				const: 'page_markdown',
				type: 'string',
			},
			id: { description: 'The ID of the page or block.', $ref: 'idResponse' },
			markdown: {
				description:
					'The page content as Markdown, in the syntax set by `markdown_version`: Notion-flavored Markdown (`v2`, recommended) or enhanced markdown (`v1`, deprecated, the default on `2026-03-11` and older).',
				type: 'string',
			},
			truncated: {
				description:
					'Whether the content was truncated due to exceeding the record count limit.',
				type: 'boolean',
			},
			unknown_block_ids: {
				description:
					'Block IDs that could not be loaded (appeared as <unknown> tags in the markdown). Pass these IDs back to this endpoint to fetch their content separately.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'idResponse' },
			},
			warnings: {
				description:
					'Content warnings from a synchronous update. Returned only when there is at least one warning.',
				maxItems: 100,
				type: 'array',
				items: {
					required: ['code', 'message'],
					additionalProperties: false,
					type: 'object',
					properties: {
						code: {
							description:
								'The warning category, for example `unsupported_tag` or `no_match`.',
							type: 'string',
						},
						message: {
							description:
								'What the request changed, ignored, or could not match.',
							type: 'string',
						},
					},
				},
			},
		},
	}),
	pageObjectResponse: () => ({
		required: [
			'object',
			'id',
			'created_time',
			'last_edited_time',
			'in_trash',
			'is_archived',
			'is_locked',
			'url',
			'public_url',
			'parent',
			'properties',
			'icon',
			'cover',
			'created_by',
			'last_edited_by',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The page object type name.',
				const: 'page',
				type: 'string',
			},
			id: { description: 'The ID of the page.', $ref: 'idResponse' },
			created_time: {
				description: 'Date and time when this page was created.',
				type: 'string',
			},
			last_edited_time: {
				description: 'Date and time when this page was last edited.',
				type: 'string',
			},
			in_trash: {
				description: 'Whether the page is in trash.',
				type: 'boolean',
			},
			is_archived: {
				description: 'Whether the page has been archived.',
				type: 'boolean',
			},
			is_locked: {
				description:
					'Whether the page is locked from editing in the Notion app UI.',
				type: 'boolean',
			},
			url: { description: 'The URL of the Notion page.', type: 'string' },
			public_url: {
				description:
					'The public URL of the Notion page, if it has been published to the web.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			parent: {
				description: "Information about the page's parent.",
				$ref: 'parentForBlockBasedObjectResponse',
			},
			properties: {
				description: 'Property values of this page.',
				additionalProperties: { $ref: 'pagePropertyValueWithIdResponse' },
				type: 'object',
			},
			icon: {
				description: 'Page icon.',
				oneOf: [{ $ref: 'pageIconResponse' }, { type: 'null' }],
			},
			cover: {
				description: 'Page cover image.',
				oneOf: [{ $ref: 'pageCoverResponse' }, { type: 'null' }],
			},
			created_by: {
				description: 'User who created the page.',
				$ref: 'partialUserObjectResponse',
			},
			last_edited_by: {
				description: 'User who last edited the page.',
				$ref: 'partialUserObjectResponse',
			},
		},
	}),
	pagePropertiesRequest: () => ({
		additionalProperties: {
			anyOf: [
				{
					required: ['title'],
					additionalProperties: false,
					type: 'object',
					properties: {
						title: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'richTextItemRequest' },
						},
						type: { const: 'title', type: 'string' },
					},
				},
				{
					required: ['rich_text'],
					additionalProperties: false,
					type: 'object',
					properties: {
						rich_text: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'richTextItemRequest' },
						},
						type: { const: 'rich_text', type: 'string' },
					},
				},
				{
					required: ['number'],
					additionalProperties: false,
					type: 'object',
					properties: {
						number: { nullable: true, type: 'number' },
						type: { const: 'number', type: 'string' },
					},
				},
				{
					required: ['url'],
					additionalProperties: false,
					type: 'object',
					properties: {
						url: { anyOf: [{ $ref: 'textRequest' }, { type: 'null' }] },
						type: { const: 'url', type: 'string' },
					},
				},
				{
					required: ['select'],
					additionalProperties: false,
					type: 'object',
					properties: {
						select: {
							anyOf: [
								{
									required: ['id'],
									additionalProperties: false,
									type: 'object',
									properties: {
										id: { $ref: 'stringRequest' },
										name: { $ref: 'textRequest' },
										color: { $ref: 'selectColor' },
										description: {
											anyOf: [{ $ref: 'textRequest' }, { type: 'null' }],
										},
									},
								},
								{
									required: ['name'],
									additionalProperties: false,
									type: 'object',
									properties: {
										name: { $ref: 'textRequest' },
										id: { $ref: 'stringRequest' },
										color: { $ref: 'selectColor' },
										description: {
											anyOf: [{ $ref: 'textRequest' }, { type: 'null' }],
										},
									},
								},
								{ type: 'null' },
							],
						},
						type: { const: 'select', type: 'string' },
					},
				},
				{
					required: ['multi_select'],
					additionalProperties: false,
					type: 'object',
					properties: {
						multi_select: {
							maxItems: 100,
							type: 'array',
							items: {
								anyOf: [
									{
										required: ['id'],
										additionalProperties: false,
										type: 'object',
										properties: {
											id: { $ref: 'stringRequest' },
											name: { $ref: 'textRequest' },
											color: { $ref: 'selectColor' },
											description: {
												anyOf: [{ $ref: 'textRequest' }, { type: 'null' }],
											},
										},
									},
									{
										required: ['name'],
										additionalProperties: false,
										type: 'object',
										properties: {
											name: { $ref: 'textRequest' },
											id: { $ref: 'stringRequest' },
											color: { $ref: 'selectColor' },
											description: {
												anyOf: [{ $ref: 'textRequest' }, { type: 'null' }],
											},
										},
									},
								],
							},
						},
						type: { const: 'multi_select', type: 'string' },
					},
				},
				{
					required: ['people'],
					additionalProperties: false,
					type: 'object',
					properties: {
						people: {
							maxItems: 1000,
							type: 'array',
							items: {
								anyOf: [
									{ $ref: 'partialUserObjectRequest' },
									{ $ref: 'groupObjectRequest' },
								],
							},
						},
						type: { const: 'people', type: 'string' },
					},
				},
				{
					required: ['email'],
					additionalProperties: false,
					type: 'object',
					properties: {
						email: { anyOf: [{ $ref: 'stringRequest' }, { type: 'null' }] },
						type: { const: 'email', type: 'string' },
					},
				},
				{
					required: ['phone_number'],
					additionalProperties: false,
					type: 'object',
					properties: {
						phone_number: {
							anyOf: [{ $ref: 'stringRequest' }, { type: 'null' }],
						},
						type: { const: 'phone_number', type: 'string' },
					},
				},
				{
					required: ['date'],
					additionalProperties: false,
					type: 'object',
					properties: {
						date: { anyOf: [{ $ref: 'dateRequest' }, { type: 'null' }] },
						type: { const: 'date', type: 'string' },
					},
				},
				{
					required: ['checkbox'],
					additionalProperties: false,
					type: 'object',
					properties: {
						checkbox: { type: 'boolean' },
						type: { const: 'checkbox', type: 'string' },
					},
				},
				{
					required: ['relation'],
					additionalProperties: false,
					type: 'object',
					properties: {
						relation: {
							maxItems: 100,
							type: 'array',
							items: { $ref: 'relationItemPropertyValueResponse' },
						},
						type: { const: 'relation', type: 'string' },
					},
				},
				{
					required: ['files'],
					additionalProperties: false,
					type: 'object',
					properties: {
						files: {
							maxItems: 100,
							type: 'array',
							items: {
								anyOf: [
									{ $ref: 'internalOrExternalFileWithNameRequest' },
									{ $ref: 'fileUploadWithOptionalNameRequest' },
								],
							},
						},
						type: { const: 'files', type: 'string' },
					},
				},
				{
					required: ['status'],
					additionalProperties: false,
					type: 'object',
					properties: {
						status: {
							anyOf: [
								{
									required: ['id'],
									additionalProperties: false,
									type: 'object',
									properties: {
										id: { $ref: 'stringRequest' },
										name: { $ref: 'textRequest' },
										color: { $ref: 'selectColor' },
										description: {
											anyOf: [{ $ref: 'textRequest' }, { type: 'null' }],
										},
									},
								},
								{
									required: ['name'],
									additionalProperties: false,
									type: 'object',
									properties: {
										name: { $ref: 'textRequest' },
										id: { $ref: 'stringRequest' },
										color: { $ref: 'selectColor' },
										description: {
											anyOf: [{ $ref: 'textRequest' }, { type: 'null' }],
										},
									},
								},
								{ type: 'null' },
							],
						},
						type: { const: 'status', type: 'string' },
					},
				},
				{
					required: ['place'],
					additionalProperties: false,
					type: 'object',
					properties: {
						place: {
							required: ['lat', 'lon'],
							nullable: true,
							type: 'object',
							properties: {
								lat: { type: 'number' },
								lon: { type: 'number' },
								name: { nullable: true, type: 'string' },
								address: { nullable: true, type: 'string' },
								aws_place_id: { nullable: true, type: 'string' },
								google_place_id: { nullable: true, type: 'string' },
							},
						},
						type: { const: 'place', type: 'string' },
					},
				},
				{
					required: ['verification'],
					additionalProperties: false,
					type: 'object',
					properties: {
						verification: {
							anyOf: [
								{
									required: ['state'],
									type: 'object',
									properties: {
										state: { const: 'verified', type: 'string' },
										date: { $ref: 'dateRequest' },
									},
								},
								{
									required: ['state'],
									type: 'object',
									properties: {
										state: { const: 'unverified', type: 'string' },
									},
								},
							],
						},
						type: { const: 'verification', type: 'string' },
					},
				},
			],
		},
		type: 'object',
	}),
	pagePropertyValueWithIdResponse: () => ({
		allOf: [
			{ $ref: 'idObjectResponse' },
			{
				oneOf: [
					{ $ref: 'simpleOrArrayPropertyValueResponse' },
					{ $ref: 'partialRollupPropertyResponse' },
				],
			},
		],
	}),
	pageReferenceResponse: () => ({
		required: ['object', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: { description: 'The object type.', type: 'string' },
			id: { description: 'The object ID.', $ref: 'idResponse' },
		},
	}),
	pageWriteNotificationsSchema: () => ({
		description:
			'Controls the notifications Notion sends people about this change. Set mode to "silent" to skip page update notifications, @mention notifications, and notifications to people added to a Person property, or "default" to use the standard behavior. Database automations, reminders, and connection...',
		required: ['mode'],
		type: 'object',
		properties: { mode: { enum: ['default', 'silent'], type: 'string' } },
	}),
	paragraphBlockObjectResponse: () => ({
		required: [
			'type',
			'paragraph',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'paragraph', type: 'string' },
			paragraph: { $ref: 'contentWithRichTextColorAndIconResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	parentForBlockBasedObjectResponse: () => ({
		oneOf: [
			{ $ref: 'databaseParentResponse' },
			{ $ref: 'dataSourceParentResponse' },
			{ $ref: 'pageIdParentForBlockBasedObjectResponse' },
			{ $ref: 'blockIdParentForBlockBasedObjectResponse' },
			{ $ref: 'agentIdParentForBlockBasedObjectResponse' },
			{ $ref: 'workspaceParentForBlockBasedObjectResponse' },
		],
	}),
	parentOfDatabaseResponse: () => ({
		oneOf: [
			{ $ref: 'pageIdParentForBlockBasedObjectResponse' },
			{ $ref: 'workspaceParentForBlockBasedObjectResponse' },
			{ $ref: 'databaseParentResponse' },
			{ $ref: 'blockIdParentForBlockBasedObjectResponse' },
		],
	}),
	partialBlockObjectResponse: () => ({
		required: ['object', 'id'],
		type: 'object',
		properties: {
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
		},
	}),
	partialDataSourceViewObjectResponse: () => ({
		required: ['object', 'id', 'parent', 'type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The object type name.',
				const: 'view',
				type: 'string',
			},
			id: { description: 'The ID of the view.', $ref: 'idResponse' },
			parent: {
				description: 'The parent database of the view.',
				$ref: 'databaseParentResponse',
			},
			type: {
				description: 'The view type.',
				enum: [
					'table',
					'board',
					'list',
					'calendar',
					'timeline',
					'gallery',
					'form',
					'chart',
					'map',
					'dashboard',
				],
				type: 'string',
			},
		},
	}),
	partialDatabaseObjectResponse: () => ({
		required: ['object', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The database object type name.',
				const: 'database',
				type: 'string',
			},
			id: { description: 'The ID of the database.', $ref: 'idResponse' },
		},
	}),
	partialPageObjectResponse: () => ({
		required: ['object', 'id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The page object type name.',
				const: 'page',
				type: 'string',
			},
			id: { description: 'The ID of the page.', $ref: 'idResponse' },
		},
	}),
	partialRollupPropertyResponse: () => ({
		required: ['type', 'rollup'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `rollup`', const: 'rollup', type: 'string' },
			rollup: { $ref: 'partialRollupValueResponse' },
		},
	}),
	partialRollupValueResponse: () => ({
		allOf: [
			{ $ref: 'partialRollupValueResponseCommon' },
			{
				oneOf: [
					{ $ref: 'numberPartialRollupValueResponse' },
					{ $ref: 'datePartialRollupValueResponse' },
					{ $ref: 'arrayPartialRollupValueResponse' },
					{ $ref: 'unsupportedPartialRollupValueResponse' },
				],
			},
		],
	}),
	partialRollupValueResponseCommon: () => ({
		required: ['function'],
		additionalProperties: false,
		type: 'object',
		properties: {
			function: {
				description:
					'The function used for the rollup, e.g. count, count_values, percent_not_empty, max.',
				$ref: 'rollupFunction',
			},
		},
	}),
	partialSelectPropertyValueResponse: () => ({
		required: ['id', 'name', 'color'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			color: {
				description:
					'One of: `default`, `gray`, `brown`, `orange`, `yellow`, `green`, `blue`, `purple`, `pink`, `red`',
				enum: [
					'default',
					'gray',
					'brown',
					'orange',
					'yellow',
					'green',
					'blue',
					'purple',
					'pink',
					'red',
				],
				type: 'string',
			},
		},
	}),
	partialSelectResponse: () => ({
		required: ['id', 'name', 'color'],
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			color: { $ref: 'selectColor' },
		},
	}),
	partialUserObjectRequest: () => ({
		required: ['id'],
		type: 'object',
		properties: {
			id: { description: 'The ID of the user.', $ref: 'idRequest' },
			object: {
				description: 'The user object type name.',
				const: 'user',
				type: 'string',
			},
		},
	}),
	partialUserObjectResponse: () => ({
		required: ['id', 'object'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { $ref: 'idResponse' },
			object: { description: 'Always `user`', const: 'user', type: 'string' },
		},
	}),
	pdfBlockObjectResponse: () => ({
		required: [
			'type',
			'pdf',
			'parent',
			'object',
			'id',
			'created_time',
			'created_by',
			'last_edited_time',
			'last_edited_by',
			'has_children',
			'in_trash',
		],
		type: 'object',
		properties: {
			type: { const: 'pdf', type: 'string' },
			pdf: { $ref: 'mediaContentWithFileAndCaptionResponse' },
			parent: { $ref: 'parentForBlockBasedObjectResponse' },
			object: { const: 'block', type: 'string' },
			id: { type: 'string' },
			created_time: { type: 'string' },
			created_by: { $ref: 'partialUserObjectResponse' },
			last_edited_time: { type: 'string' },
			last_edited_by: { $ref: 'partialUserObjectResponse' },
			has_children: { type: 'boolean' },
			in_trash: { type: 'boolean' },
		},
	}),
	peopleArrayBasedPropertyValueResponse: () => ({
		required: ['type', 'people'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `people`', const: 'people', type: 'string' },
			people: {
				type: 'array',
				items: {
					oneOf: [
						{ $ref: 'userValueResponse' },
						{ $ref: 'groupObjectResponse' },
					],
				},
			},
		},
	}),
	peoplePropertyConfigurationRequest: () => ({
		required: ['people'],
		type: 'object',
		properties: {
			type: { description: 'Always `people`', const: 'people', type: 'string' },
			people: { $ref: 'emptyObject' },
		},
	}),
	peoplePropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['contains'],
						type: 'object',
						properties: { contains: { $ref: 'personIdOrMe' } },
					},
					{
						required: ['does_not_contain'],
						type: 'object',
						properties: { does_not_contain: { $ref: 'personIdOrMe' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	peoplePropertyItemObjectResponse: () => ({
		required: ['type', 'people', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'people', type: 'string' },
			people: {
				anyOf: [
					{ $ref: 'partialUserObjectResponse' },
					{ $ref: 'userObjectResponse' },
				],
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	personGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['person', 'created_by', 'last_edited_by'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	personGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['person', 'created_by', 'last_edited_by'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: {
				description: 'Sort order for groups (only manual supported).',
				$ref: 'groupSortResponse',
			},
			property_name: {
				description: 'Property name (convenience field).',
				type: 'string',
			},
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	personIdOrMe: () => ({
		anyOf: [{ $ref: 'idRequest' }, { const: 'me', type: 'string' }],
	}),
	personUserObjectResponse: () => ({
		required: ['type', 'person'],
		type: 'object',
		properties: {
			type: {
				description: 'Indicates this user is a person.',
				const: 'person',
				type: 'string',
			},
			person: {
				description:
					'Details about the person, when the `type` of the user is `person`.',
				additionalProperties: false,
				type: 'object',
				properties: {
					email: { description: 'The email of the person.', type: 'string' },
					email_verified: {
						description: "Whether the person's email is verified.",
						type: 'boolean',
					},
				},
			},
		},
	}),
	phoneNumberPropertyConfigurationRequest: () => ({
		required: ['phone_number'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `phone_number`',
				const: 'phone_number',
				type: 'string',
			},
			phone_number: { $ref: 'emptyObject' },
		},
	}),
	phoneNumberPropertyItemObjectResponse: () => ({
		required: ['type', 'phone_number', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'phone_number', type: 'string' },
			phone_number: { nullable: true, type: 'string' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	phoneNumberSimplePropertyValueResponse: () => ({
		required: ['type', 'phone_number'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `phone_number`',
				const: 'phone_number',
				type: 'string',
			},
			phone_number: { oneOf: [{ type: 'string' }, { type: 'null' }] },
		},
	}),
	placePropertyConfigurationRequest: () => ({
		required: ['place'],
		type: 'object',
		properties: {
			type: { description: 'Always `place`', const: 'place', type: 'string' },
			place: { $ref: 'emptyObject' },
		},
	}),
	placePropertyItemObjectResponse: () => ({
		required: ['type', 'place', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'place', type: 'string' },
			place: {
				required: ['lat', 'lon'],
				nullable: true,
				type: 'object',
				properties: {
					lat: { type: 'number' },
					lon: { type: 'number' },
					name: { nullable: true, type: 'string' },
					address: { nullable: true, type: 'string' },
					aws_place_id: { nullable: true, type: 'string' },
					google_place_id: { nullable: true, type: 'string' },
				},
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
};
