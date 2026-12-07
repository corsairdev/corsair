// Generated from developers.notion.com/openapi.json (Notion-Version 2026-12-01). Run the Notion generator (corsair-brain kits/plugin-gen/notion) to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData1: Record<string, () => unknown> = {
	placePropertyValueResponse: () => ({
		required: ['lat', 'lon'],
		additionalProperties: false,
		type: 'object',
		properties: {
			lat: { type: 'number' },
			lon: { type: 'number' },
			name: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			address: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			aws_place_id: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			google_place_id: { oneOf: [{ type: 'string' }, { type: 'null' }] },
		},
	}),
	placeSimplePropertyValueResponse: () => ({
		required: ['type', 'place'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `place`', const: 'place', type: 'string' },
			place: {
				oneOf: [{ $ref: 'placePropertyValueResponse' }, { type: 'null' }],
			},
		},
	}),
	propertyConfigurationRequest: () => ({
		allOf: [
			{ $ref: 'propertyConfigurationRequestCommon' },
			{
				oneOf: [
					{ $ref: 'numberPropertyConfigurationRequest' },
					{ $ref: 'formulaPropertyConfigurationRequest' },
					{ $ref: 'selectPropertyConfigurationRequest' },
					{ $ref: 'multiSelectPropertyConfigurationRequest' },
					{ $ref: 'statusPropertyConfigurationRequest' },
					{ $ref: 'relationPropertyConfigurationRequest' },
					{ $ref: 'rollupPropertyConfigurationRequest' },
					{ $ref: 'uniqueIdPropertyConfigurationRequest' },
					{ $ref: 'titlePropertyConfigurationRequest' },
					{ $ref: 'richTextPropertyConfigurationRequest' },
					{ $ref: 'urlPropertyConfigurationRequest' },
					{ $ref: 'peoplePropertyConfigurationRequest' },
					{ $ref: 'filesPropertyConfigurationRequest' },
					{ $ref: 'emailPropertyConfigurationRequest' },
					{ $ref: 'phoneNumberPropertyConfigurationRequest' },
					{ $ref: 'datePropertyConfigurationRequest' },
					{ $ref: 'checkboxPropertyConfigurationRequest' },
					{ $ref: 'createdByPropertyConfigurationRequest' },
					{ $ref: 'createdTimePropertyConfigurationRequest' },
					{ $ref: 'lastEditedByPropertyConfigurationRequest' },
					{ $ref: 'lastEditedTimePropertyConfigurationRequest' },
					{ $ref: 'buttonPropertyConfigurationRequest' },
					{ $ref: 'locationPropertyConfigurationRequest' },
					{ $ref: 'verificationPropertyConfigurationRequest' },
					{ $ref: 'lastVisitedTimePropertyConfigurationRequest' },
					{ $ref: 'placePropertyConfigurationRequest' },
				],
			},
		],
	}),
	propertyConfigurationRequestCommon: () => ({
		type: 'object',
		properties: {
			description: {
				description: 'The description of the property.',
				oneOf: [{ $ref: 'propertyDescriptionRequest' }, { type: 'null' }],
			},
		},
	}),
	propertyDescriptionRequest: () => ({
		minLength: 1,
		maxLength: 280,
		type: 'string',
	}),
	propertyFilter: () => ({
		anyOf: [
			{
				required: ['title', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					title: { $ref: 'textPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'title', type: 'string' },
				},
			},
			{
				required: ['rich_text', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					rich_text: { $ref: 'textPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'rich_text', type: 'string' },
				},
			},
			{
				required: ['number', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					number: { $ref: 'numberPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'number', type: 'string' },
				},
			},
			{
				required: ['checkbox', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					checkbox: { $ref: 'checkboxPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'checkbox', type: 'string' },
				},
			},
			{
				required: ['select', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					select: { $ref: 'selectPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'select', type: 'string' },
				},
			},
			{
				required: ['multi_select', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					multi_select: { $ref: 'multiSelectPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'multi_select', type: 'string' },
				},
			},
			{
				required: ['status', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					status: { $ref: 'statusPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'status', type: 'string' },
				},
			},
			{
				required: ['date', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					date: { $ref: 'datePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'date', type: 'string' },
				},
			},
			{
				required: ['people', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					people: { $ref: 'peoplePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'people', type: 'string' },
				},
			},
			{
				required: ['files', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					files: { $ref: 'existencePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'files', type: 'string' },
				},
			},
			{
				required: ['url', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					url: { $ref: 'textPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'url', type: 'string' },
				},
			},
			{
				required: ['email', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					email: { $ref: 'textPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'email', type: 'string' },
				},
			},
			{
				required: ['phone_number', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					phone_number: { $ref: 'textPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'phone_number', type: 'string' },
				},
			},
			{
				required: ['relation', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					relation: { $ref: 'relationPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'relation', type: 'string' },
				},
			},
			{
				required: ['created_by', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					created_by: { $ref: 'peoplePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'created_by', type: 'string' },
				},
			},
			{
				required: ['created_time', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					created_time: { $ref: 'datePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'created_time', type: 'string' },
				},
			},
			{
				required: ['last_edited_by', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					last_edited_by: { $ref: 'peoplePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'last_edited_by', type: 'string' },
				},
			},
			{
				required: ['last_edited_time', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					last_edited_time: { $ref: 'datePropertyFilter' },
					property: { type: 'string' },
					type: { const: 'last_edited_time', type: 'string' },
				},
			},
			{
				required: ['formula', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					formula: { $ref: 'formulaPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'formula', type: 'string' },
				},
			},
			{
				required: ['unique_id', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					unique_id: { $ref: 'numberPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'unique_id', type: 'string' },
				},
			},
			{
				required: ['rollup', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					rollup: { $ref: 'rollupPropertyFilter' },
					property: { type: 'string' },
					type: { const: 'rollup', type: 'string' },
				},
			},
			{
				required: ['verification', 'property'],
				additionalProperties: false,
				type: 'object',
				properties: {
					verification: {
						anyOf: [
							{ $ref: 'verificationPropertyStatusFilter' },
							{ $ref: 'verificationPropertyDoesNotEqualFilter' },
						],
					},
					property: { type: 'string' },
					type: { const: 'verification', type: 'string' },
				},
			},
		],
	}),
	propertyItemListResponse: () => ({
		$ref: 'propertyItemPropertyItemListResponse',
	}),
	propertyItemObjectResponse: () => ({
		anyOf: [
			{ $ref: 'numberPropertyItemObjectResponse' },
			{ $ref: 'urlPropertyItemObjectResponse' },
			{ $ref: 'selectPropertyItemObjectResponse' },
			{ $ref: 'multiSelectPropertyItemObjectResponse' },
			{ $ref: 'statusPropertyItemObjectResponse' },
			{ $ref: 'datePropertyItemObjectResponse' },
			{ $ref: 'emailPropertyItemObjectResponse' },
			{ $ref: 'phoneNumberPropertyItemObjectResponse' },
			{ $ref: 'checkboxPropertyItemObjectResponse' },
			{ $ref: 'filesPropertyItemObjectResponse' },
			{ $ref: 'createdByPropertyItemObjectResponse' },
			{ $ref: 'createdTimePropertyItemObjectResponse' },
			{ $ref: 'lastEditedByPropertyItemObjectResponse' },
			{ $ref: 'lastEditedTimePropertyItemObjectResponse' },
			{ $ref: 'formulaPropertyItemObjectResponse' },
			{ $ref: 'buttonPropertyItemObjectResponse' },
			{ $ref: 'uniqueIdPropertyItemObjectResponse' },
			{ $ref: 'verificationPropertyItemObjectResponse' },
			{ $ref: 'placePropertyItemObjectResponse' },
			{ $ref: 'titlePropertyItemObjectResponse' },
			{ $ref: 'richTextPropertyItemObjectResponse' },
			{ $ref: 'peoplePropertyItemObjectResponse' },
			{ $ref: 'relationPropertyItemObjectResponse' },
			{ $ref: 'rollupPropertyItemObjectResponse' },
		],
	}),
	propertyItemPropertyItemListResponse: () => ({
		required: [
			'type',
			'property_item',
			'object',
			'next_cursor',
			'has_more',
			'results',
		],
		type: 'object',
		properties: {
			type: { const: 'property_item', type: 'string' },
			property_item: {
				anyOf: [
					{
						required: ['type', 'title', 'next_url', 'id'],
						type: 'object',
						properties: {
							type: { const: 'title', type: 'string' },
							title: { $ref: 'emptyObject' },
							next_url: { nullable: true, type: 'string' },
							id: { type: 'string' },
						},
					},
					{
						required: ['type', 'rich_text', 'next_url', 'id'],
						type: 'object',
						properties: {
							type: { const: 'rich_text', type: 'string' },
							rich_text: { $ref: 'emptyObject' },
							next_url: { nullable: true, type: 'string' },
							id: { type: 'string' },
						},
					},
					{
						required: ['type', 'people', 'next_url', 'id'],
						type: 'object',
						properties: {
							type: { const: 'people', type: 'string' },
							people: { $ref: 'emptyObject' },
							next_url: { nullable: true, type: 'string' },
							id: { type: 'string' },
						},
					},
					{
						required: ['type', 'relation', 'next_url', 'id'],
						type: 'object',
						properties: {
							type: { const: 'relation', type: 'string' },
							relation: { $ref: 'emptyObject' },
							next_url: { nullable: true, type: 'string' },
							id: { type: 'string' },
						},
					},
					{
						required: ['type', 'rollup', 'next_url', 'id'],
						type: 'object',
						properties: {
							type: { const: 'rollup', type: 'string' },
							rollup: {
								anyOf: [
									{
										required: ['type', 'number', 'function'],
										type: 'object',
										properties: {
											type: { const: 'number', type: 'string' },
											number: { nullable: true, type: 'number' },
											function: { $ref: 'rollupFunction' },
										},
									},
									{
										required: ['type', 'date', 'function'],
										type: 'object',
										properties: {
											type: { const: 'date', type: 'string' },
											date: {
												anyOf: [{ $ref: 'dateResponse' }, { type: 'null' }],
											},
											function: { $ref: 'rollupFunction' },
										},
									},
									{
										required: ['type', 'array', 'function'],
										type: 'object',
										properties: {
											type: { const: 'array', type: 'string' },
											array: {
												maxItems: 100,
												type: 'array',
												items: { $ref: 'emptyObject' },
											},
											function: { $ref: 'rollupFunction' },
										},
									},
									{
										required: ['type', 'unsupported', 'function'],
										type: 'object',
										properties: {
											type: { const: 'unsupported', type: 'string' },
											unsupported: { $ref: 'emptyObject' },
											function: { $ref: 'rollupFunction' },
										},
									},
									{
										required: ['type', 'incomplete', 'function'],
										type: 'object',
										properties: {
											type: { const: 'incomplete', type: 'string' },
											incomplete: { $ref: 'emptyObject' },
											function: { $ref: 'rollupFunction' },
										},
									},
								],
							},
							next_url: { nullable: true, type: 'string' },
							id: { type: 'string' },
						},
					},
				],
			},
			object: { const: 'list', type: 'string' },
			next_cursor: { nullable: true, type: 'string' },
			has_more: { type: 'boolean' },
			results: { type: 'array', items: { $ref: 'propertyItemObjectResponse' } },
		},
	}),
	propertyOrTimestampFilter: () => ({
		anyOf: [{ $ref: 'propertyFilter' }, { $ref: 'timestampFilter' }],
	}),
	propertyOrTimestampFilterArray: () => ({
		maxItems: 100,
		type: 'array',
		items: { $ref: 'propertyOrTimestampFilter' },
	}),
	propertySortResponse: () => ({
		required: ['property', 'direction'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property: {
				description: 'The name or ID of the property to sort by.',
				type: 'string',
			},
			direction: {
				description: 'Sort direction.',
				enum: ['ascending', 'descending'],
				type: 'string',
			},
		},
	}),
	publicApiAsyncTaskStatusResultJsonValue: () => ({
		oneOf: [
			{ type: 'string' },
			{ type: 'number' },
			{ type: 'boolean' },
			{ type: 'null' },
			{
				type: 'array',
				items: { $ref: 'publicApiAsyncTaskStatusResultJsonValue' },
			},
			{
				additionalProperties: {
					$ref: 'publicApiAsyncTaskStatusResultJsonValue',
				},
				type: 'object',
			},
		],
	}),
	quickFilterConditionRequest: () => ({
		description:
			'A property filter condition. The quick filter key identifies the property. Pass an empty object to add the property to the filter bar without criteria.',
		anyOf: [
			{ $ref: 'emptyObject' },
			{
				anyOf: [
					{
						required: ['title'],
						additionalProperties: false,
						type: 'object',
						properties: {
							title: { $ref: 'textPropertyFilter' },
							type: { const: 'title', type: 'string' },
						},
					},
					{
						required: ['rich_text'],
						additionalProperties: false,
						type: 'object',
						properties: {
							rich_text: { $ref: 'textPropertyFilter' },
							type: { const: 'rich_text', type: 'string' },
						},
					},
					{
						required: ['number'],
						additionalProperties: false,
						type: 'object',
						properties: {
							number: { $ref: 'numberPropertyFilter' },
							type: { const: 'number', type: 'string' },
						},
					},
					{
						required: ['checkbox'],
						additionalProperties: false,
						type: 'object',
						properties: {
							checkbox: { $ref: 'checkboxPropertyFilter' },
							type: { const: 'checkbox', type: 'string' },
						},
					},
					{
						required: ['select'],
						additionalProperties: false,
						type: 'object',
						properties: {
							select: { $ref: 'selectPropertyFilter' },
							type: { const: 'select', type: 'string' },
						},
					},
					{
						required: ['multi_select'],
						additionalProperties: false,
						type: 'object',
						properties: {
							multi_select: { $ref: 'multiSelectPropertyFilter' },
							type: { const: 'multi_select', type: 'string' },
						},
					},
					{
						required: ['status'],
						additionalProperties: false,
						type: 'object',
						properties: {
							status: { $ref: 'statusPropertyFilter' },
							type: { const: 'status', type: 'string' },
						},
					},
					{
						required: ['date'],
						additionalProperties: false,
						type: 'object',
						properties: {
							date: { $ref: 'datePropertyFilter' },
							type: { const: 'date', type: 'string' },
						},
					},
					{
						required: ['people'],
						additionalProperties: false,
						type: 'object',
						properties: {
							people: { $ref: 'peoplePropertyFilter' },
							type: { const: 'people', type: 'string' },
						},
					},
					{
						required: ['files'],
						additionalProperties: false,
						type: 'object',
						properties: {
							files: { $ref: 'existencePropertyFilter' },
							type: { const: 'files', type: 'string' },
						},
					},
					{
						required: ['url'],
						additionalProperties: false,
						type: 'object',
						properties: {
							url: { $ref: 'textPropertyFilter' },
							type: { const: 'url', type: 'string' },
						},
					},
					{
						required: ['email'],
						additionalProperties: false,
						type: 'object',
						properties: {
							email: { $ref: 'textPropertyFilter' },
							type: { const: 'email', type: 'string' },
						},
					},
					{
						required: ['phone_number'],
						additionalProperties: false,
						type: 'object',
						properties: {
							phone_number: { $ref: 'textPropertyFilter' },
							type: { const: 'phone_number', type: 'string' },
						},
					},
					{
						required: ['relation'],
						additionalProperties: false,
						type: 'object',
						properties: {
							relation: { $ref: 'relationPropertyFilter' },
							type: { const: 'relation', type: 'string' },
						},
					},
					{
						required: ['created_by'],
						additionalProperties: false,
						type: 'object',
						properties: {
							created_by: { $ref: 'peoplePropertyFilter' },
							type: { const: 'created_by', type: 'string' },
						},
					},
					{
						required: ['created_time'],
						additionalProperties: false,
						type: 'object',
						properties: {
							created_time: { $ref: 'datePropertyFilter' },
							type: { const: 'created_time', type: 'string' },
						},
					},
					{
						required: ['last_edited_by'],
						additionalProperties: false,
						type: 'object',
						properties: {
							last_edited_by: { $ref: 'peoplePropertyFilter' },
							type: { const: 'last_edited_by', type: 'string' },
						},
					},
					{
						required: ['last_edited_time'],
						additionalProperties: false,
						type: 'object',
						properties: {
							last_edited_time: { $ref: 'datePropertyFilter' },
							type: { const: 'last_edited_time', type: 'string' },
						},
					},
					{
						required: ['formula'],
						additionalProperties: false,
						type: 'object',
						properties: {
							formula: { $ref: 'formulaPropertyFilter' },
							type: { const: 'formula', type: 'string' },
						},
					},
					{
						required: ['unique_id'],
						additionalProperties: false,
						type: 'object',
						properties: {
							unique_id: { $ref: 'numberPropertyFilter' },
							type: { const: 'unique_id', type: 'string' },
						},
					},
					{
						required: ['rollup'],
						additionalProperties: false,
						type: 'object',
						properties: {
							rollup: { $ref: 'rollupPropertyFilter' },
							type: { const: 'rollup', type: 'string' },
						},
					},
					{
						required: ['verification'],
						additionalProperties: false,
						type: 'object',
						properties: {
							verification: {
								anyOf: [
									{ $ref: 'verificationPropertyStatusFilter' },
									{ $ref: 'verificationPropertyDoesNotEqualFilter' },
								],
							},
							type: { const: 'verification', type: 'string' },
						},
					},
				],
			},
		],
	}),
	quickFilterConditionResponse: () => ({
		description:
			'A property filter condition. Same shape as a property filter but without the "property" field. For example: { "select": { "equals": "High" } }. An empty object means the quick filter has no criteria yet.',
		type: 'object',
	}),
	quoteBlockObjectResponse: () => ({
		required: [
			'type',
			'quote',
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
			type: { const: 'quote', type: 'string' },
			quote: { $ref: 'contentWithRichTextAndColorResponse' },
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
	relationArrayBasedPropertyValueResponse: () => ({
		required: ['type', 'relation'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `relation`',
				const: 'relation',
				type: 'string',
			},
			relation: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'relationItemPropertyValueResponse' },
			},
		},
	}),
	relationGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'relation',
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
	relationGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'relation',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: {
				description: 'Sort order for groups.',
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
	relationItemPropertyValueResponse: () => ({
		required: ['id'],
		type: 'object',
		properties: { id: { $ref: 'idRequest' } },
	}),
	relationPropertyConfigurationRequest: () => ({
		required: ['relation'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `relation`',
				const: 'relation',
				type: 'string',
			},
			relation: {
				allOf: [
					{
						required: ['data_source_id'],
						type: 'object',
						properties: { data_source_id: { $ref: 'idRequest' } },
					},
					{
						oneOf: [
							{
								required: ['single_property'],
								type: 'object',
								properties: {
									type: {
										description: 'Always `single_property`',
										const: 'single_property',
										type: 'string',
									},
									single_property: { $ref: 'emptyObject' },
								},
							},
							{
								required: ['dual_property'],
								type: 'object',
								properties: {
									type: {
										description: 'Always `dual_property`',
										const: 'dual_property',
										type: 'string',
									},
									dual_property: {
										type: 'object',
										properties: {
											synced_property_id: { type: 'string' },
											synced_property_name: { type: 'string' },
										},
									},
								},
							},
						],
					},
				],
			},
		},
	}),
	relationPropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['contains'],
						type: 'object',
						properties: { contains: { $ref: 'idRequest' } },
					},
					{
						required: ['does_not_contain'],
						type: 'object',
						properties: { does_not_contain: { $ref: 'idRequest' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	relationPropertyItemObjectResponse: () => ({
		required: ['type', 'relation', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'relation', type: 'string' },
			relation: {
				required: ['id'],
				type: 'object',
				properties: { id: { type: 'string' } },
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	relativeDateValue: () => ({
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
	}),
	requestStatusResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description:
					'Whether the result set is complete or incomplete. `incomplete` means the response does not include all rows that match the query parameters (e.g. due to a server-side pagination depth limit).',
				enum: ['complete', 'incomplete'],
				type: 'string',
			},
			incomplete_reason: {
				description:
					'Why the result set is incomplete. Only present when `type` is `incomplete`.',
				const: 'query_result_limit_reached',
				type: 'string',
			},
		},
	}),
	richTextArrayBasedPropertyValueResponse: () => ({
		required: ['type', 'rich_text'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `rich_text`',
				const: 'rich_text',
				type: 'string',
			},
			rich_text: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
		},
	}),
	richTextItemRequest: () => ({
		allOf: [
			{ $ref: 'richTextItemRequestCommon' },
			{
				oneOf: [
					{ $ref: 'textRichTextItemRequest' },
					{ $ref: 'mentionRichTextItemRequest' },
					{ $ref: 'equationRichTextItemRequest' },
				],
			},
		],
	}),
	richTextItemRequestCommon: () => ({
		type: 'object',
		properties: {
			annotations: {
				description:
					'All rich text objects contain an annotations object that sets the styling for the rich text.',
				$ref: 'annotationRequest',
			},
		},
	}),
	richTextItemResponse: () => ({
		allOf: [
			{ $ref: 'richTextItemResponseCommon' },
			{
				oneOf: [
					{ $ref: 'textRichTextItemResponse' },
					{ $ref: 'mentionRichTextItemResponse' },
					{ $ref: 'equationRichTextItemResponse' },
				],
			},
		],
	}),
	richTextItemResponseCommon: () => ({
		required: ['plain_text', 'href', 'annotations'],
		additionalProperties: false,
		type: 'object',
		properties: {
			plain_text: {
				description:
					'The plain text content of the rich text object, without any styling.',
				type: 'string',
			},
			href: {
				description: 'A URL that the rich text object links to or mentions.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			annotations: {
				description:
					'All rich text objects contain an annotations object that sets the styling for the rich text.',
				$ref: 'annotationResponse',
			},
		},
	}),
	richTextPropertyConfigurationRequest: () => ({
		required: ['rich_text'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `rich_text`',
				const: 'rich_text',
				type: 'string',
			},
			rich_text: { $ref: 'emptyObject' },
		},
	}),
	richTextPropertyItemObjectResponse: () => ({
		required: ['type', 'rich_text', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'rich_text', type: 'string' },
			rich_text: { $ref: 'richTextItemResponse' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	rollupFunction: () => ({
		enum: [
			'count',
			'count_values',
			'empty',
			'not_empty',
			'unique',
			'show_unique',
			'percent_empty',
			'percent_not_empty',
			'sum',
			'average',
			'median',
			'min',
			'max',
			'range',
			'earliest_date',
			'latest_date',
			'date_range',
			'checked',
			'unchecked',
			'percent_checked',
			'percent_unchecked',
			'count_per_group',
			'percent_per_group',
			'show_original',
		],
		type: 'string',
	}),
	rollupPropertyConfigurationRequest: () => ({
		required: ['rollup'],
		type: 'object',
		properties: {
			type: { description: 'Always `rollup`', const: 'rollup', type: 'string' },
			rollup: {
				allOf: [
					{
						required: ['function'],
						type: 'object',
						properties: {
							function: {
								description:
									'The function to use for the rollup, e.g. count, count_values, percent_not_empty, max.',
								$ref: 'rollupFunction',
							},
						},
					},
					{
						oneOf: [
							{
								required: ['relation_property_name', 'rollup_property_name'],
								type: 'object',
								properties: {
									relation_property_name: { type: 'string' },
									rollup_property_name: { type: 'string' },
								},
							},
							{
								required: ['relation_property_id', 'rollup_property_name'],
								type: 'object',
								properties: {
									relation_property_id: { type: 'string' },
									rollup_property_name: { type: 'string' },
								},
							},
							{
								required: ['relation_property_name', 'rollup_property_id'],
								type: 'object',
								properties: {
									relation_property_name: { type: 'string' },
									rollup_property_id: { type: 'string' },
								},
							},
							{
								required: ['relation_property_id', 'rollup_property_id'],
								type: 'object',
								properties: {
									relation_property_id: { type: 'string' },
									rollup_property_id: { type: 'string' },
								},
							},
						],
					},
				],
			},
		},
	}),
	rollupPropertyFilter: () => ({
		anyOf: [
			{
				required: ['any'],
				type: 'object',
				properties: { any: { $ref: 'rollupSubfilterPropertyFilter' } },
			},
			{
				required: ['none'],
				type: 'object',
				properties: { none: { $ref: 'rollupSubfilterPropertyFilter' } },
			},
			{
				required: ['every'],
				type: 'object',
				properties: { every: { $ref: 'rollupSubfilterPropertyFilter' } },
			},
			{
				required: ['date'],
				type: 'object',
				properties: { date: { $ref: 'datePropertyFilter' } },
			},
			{
				required: ['number'],
				type: 'object',
				properties: { number: { $ref: 'numberPropertyFilter' } },
			},
		],
	}),
	rollupPropertyItemObjectResponse: () => ({
		required: ['type', 'rollup', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'rollup', type: 'string' },
			rollup: {
				anyOf: [
					{
						required: ['type', 'number', 'function'],
						type: 'object',
						properties: {
							type: { const: 'number', type: 'string' },
							number: { nullable: true, type: 'number' },
							function: { $ref: 'rollupFunction' },
						},
					},
					{
						required: ['type', 'date', 'function'],
						type: 'object',
						properties: {
							type: { const: 'date', type: 'string' },
							date: { anyOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
							function: { $ref: 'rollupFunction' },
						},
					},
					{
						required: ['type', 'array', 'function'],
						type: 'object',
						properties: {
							type: { const: 'array', type: 'string' },
							array: {
								maxItems: 100,
								type: 'array',
								items: { $ref: 'emptyObject' },
							},
							function: { $ref: 'rollupFunction' },
						},
					},
					{
						required: ['type', 'unsupported', 'function'],
						type: 'object',
						properties: {
							type: { const: 'unsupported', type: 'string' },
							unsupported: { $ref: 'emptyObject' },
							function: { $ref: 'rollupFunction' },
						},
					},
					{
						required: ['type', 'incomplete', 'function'],
						type: 'object',
						properties: {
							type: { const: 'incomplete', type: 'string' },
							incomplete: { $ref: 'emptyObject' },
							function: { $ref: 'rollupFunction' },
						},
					},
				],
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	rollupSubfilterPropertyFilter: () => ({
		anyOf: [
			{
				required: ['rich_text'],
				type: 'object',
				properties: { rich_text: { $ref: 'textPropertyFilter' } },
			},
			{
				required: ['number'],
				type: 'object',
				properties: { number: { $ref: 'numberPropertyFilter' } },
			},
			{
				required: ['checkbox'],
				type: 'object',
				properties: { checkbox: { $ref: 'checkboxPropertyFilter' } },
			},
			{
				required: ['select'],
				type: 'object',
				properties: { select: { $ref: 'selectPropertyFilter' } },
			},
			{
				required: ['multi_select'],
				type: 'object',
				properties: { multi_select: { $ref: 'multiSelectPropertyFilter' } },
			},
			{
				required: ['relation'],
				type: 'object',
				properties: { relation: { $ref: 'relationPropertyFilter' } },
			},
			{
				required: ['date'],
				type: 'object',
				properties: { date: { $ref: 'datePropertyFilter' } },
			},
			{
				required: ['people'],
				type: 'object',
				properties: { people: { $ref: 'peoplePropertyFilter' } },
			},
			{
				required: ['files'],
				type: 'object',
				properties: { files: { $ref: 'existencePropertyFilter' } },
			},
			{
				required: ['status'],
				type: 'object',
				properties: { status: { $ref: 'statusPropertyFilter' } },
			},
		],
	}),
	selectColor: () => ({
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
	}),
	selectGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['select', 'multi_select'],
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
	selectGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['select', 'multi_select'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			sort: {
				description: 'Sort order for groups.',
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
	selectPropertyConfigurationRequest: () => ({
		required: ['select'],
		type: 'object',
		properties: {
			type: { description: 'Always `select`', const: 'select', type: 'string' },
			select: {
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
	selectPropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['equals'],
						type: 'object',
						properties: { equals: { $ref: 'stringOrStringArray' } },
					},
					{
						required: ['does_not_equal'],
						type: 'object',
						properties: { does_not_equal: { $ref: 'stringOrStringArray' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	selectPropertyItemObjectResponse: () => ({
		required: ['type', 'select', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'select', type: 'string' },
			select: { anyOf: [{ $ref: 'partialSelectResponse' }, { type: 'null' }] },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	selectSimplePropertyValueResponse: () => ({
		required: ['type', 'select'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `select`', const: 'select', type: 'string' },
			select: {
				oneOf: [
					{ $ref: 'partialSelectPropertyValueResponse' },
					{ type: 'null' },
				],
			},
		},
	}),
	sessionAgentIdFilter: () => ({
		required: ['property', 'string'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property: {
				description: 'Filter sessions by agent_id.',
				enum: ['agent_id'],
				type: 'string',
			},
			string: {
				description: 'An exact string comparison.',
				required: ['equals'],
				additionalProperties: false,
				type: 'object',
				properties: {
					equals: {
						description: 'Return sessions with this exact value.',
						type: 'string',
					},
				},
			},
		},
	}),
	sessionIdFilter: () => ({
		required: ['property', 'string'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property: {
				description: 'Filter sessions by id.',
				enum: ['id'],
				type: 'string',
			},
			string: {
				description: 'An exact string comparison.',
				required: ['equals'],
				additionalProperties: false,
				type: 'object',
				properties: {
					equals: {
						description: 'Return sessions with this exact value.',
						type: 'string',
					},
				},
			},
		},
	}),
	sessionNestedFilter: () => ({
		oneOf: [
			{ $ref: 'sessionIdFilter' },
			{ $ref: 'sessionAgentIdFilter' },
			{ $ref: 'sessionStatusFilter' },
			{ $ref: 'sessionTimestampFilter' },
			{
				required: ['and'],
				additionalProperties: false,
				type: 'object',
				properties: {
					and: {
						description: 'Return sessions that match every child filter.',
						maxItems: 100,
						type: 'array',
						items: {
							oneOf: [
								{ $ref: 'sessionIdFilter' },
								{ $ref: 'sessionAgentIdFilter' },
								{ $ref: 'sessionStatusFilter' },
								{ $ref: 'sessionTimestampFilter' },
							],
						},
					},
				},
			},
			{
				required: ['or'],
				additionalProperties: false,
				type: 'object',
				properties: {
					or: {
						description: 'Return sessions that match any child filter.',
						maxItems: 100,
						type: 'array',
						items: {
							oneOf: [
								{ $ref: 'sessionIdFilter' },
								{ $ref: 'sessionAgentIdFilter' },
								{ $ref: 'sessionStatusFilter' },
								{ $ref: 'sessionTimestampFilter' },
							],
						},
					},
				},
			},
		],
	}),
	sessionStatusFilter: () => ({
		required: ['property', 'status'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property: {
				description: 'Filter sessions by status.',
				enum: ['status'],
				type: 'string',
			},
			status: {
				description: 'A session status comparison.',
				additionalProperties: false,
				type: 'object',
				properties: {
					equals: {
						description: 'Return sessions with this status.',
						enum: [
							'queued',
							'in_progress',
							'requires_action',
							'completed',
							'failed',
							'canceled',
							'terminated',
						],
						type: 'string',
					},
					in: {
						description: 'Return sessions with any of these statuses.',
						maxItems: 7,
						type: 'array',
						items: {
							enum: [
								'queued',
								'in_progress',
								'requires_action',
								'completed',
								'failed',
								'canceled',
								'terminated',
							],
							type: 'string',
						},
					},
				},
			},
		},
	}),
	sessionTimestampFilter: () => ({
		required: ['property', 'timestamp'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property: {
				description: 'The session timestamp to compare.',
				enum: ['created_at', 'updated_at'],
				type: 'string',
			},
			timestamp: {
				description: 'A timestamp range.',
				additionalProperties: false,
				type: 'object',
				properties: {
					before: {
						description: 'Return sessions before this time.',
						type: 'string',
					},
					after: {
						description: 'Return sessions after this time.',
						type: 'string',
					},
					on_or_before: {
						description: 'Return sessions at or before this time.',
						type: 'string',
					},
					on_or_after: {
						description: 'Return sessions at or after this time.',
						type: 'string',
					},
				},
			},
		},
	}),
	simpleOrArrayPropertyValueResponse: () => ({
		oneOf: [
			{ $ref: 'simplePropertyValueResponse' },
			{ $ref: 'arrayBasedPropertyValueResponse' },
		],
	}),
	simplePropertyValueResponse: () => ({
		oneOf: [
			{ $ref: 'numberSimplePropertyValueResponse' },
			{ $ref: 'urlSimplePropertyValueResponse' },
			{ $ref: 'selectSimplePropertyValueResponse' },
			{ $ref: 'multiSelectSimplePropertyValueResponse' },
			{ $ref: 'statusSimplePropertyValueResponse' },
			{ $ref: 'dateSimplePropertyValueResponse' },
			{ $ref: 'emailSimplePropertyValueResponse' },
			{ $ref: 'phoneNumberSimplePropertyValueResponse' },
			{ $ref: 'checkboxSimplePropertyValueResponse' },
			{ $ref: 'filesSimplePropertyValueResponse' },
			{ $ref: 'createdBySimplePropertyValueResponse' },
			{ $ref: 'createdTimeSimplePropertyValueResponse' },
			{ $ref: 'lastEditedBySimplePropertyValueResponse' },
			{ $ref: 'lastEditedTimeSimplePropertyValueResponse' },
			{ $ref: 'formulaSimplePropertyValueResponse' },
			{ $ref: 'buttonSimplePropertyValueResponse' },
			{ $ref: 'uniqueIdSimplePropertyValueResponse' },
			{ $ref: 'verificationSimplePropertyValueResponse' },
			{ $ref: 'placeSimplePropertyValueResponse' },
		],
	}),
	sortDirectionRequest: () => ({
		description: 'One of: `ascending`, `descending`',
		enum: ['ascending', 'descending'],
		type: 'string',
	}),
	statusGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'group_by', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'status',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			group_by: {
				description:
					'How to group status values. "group" groups by status group (To Do/In Progress/Done), "option" groups by individual option.',
				enum: ['group', 'option'],
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	statusGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'group_by', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				const: 'status',
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			group_by: {
				description:
					'How to group status values. "group" groups by status group (To Do/In Progress/Done), "option" groups by individual option.',
				enum: ['group', 'option'],
				type: 'string',
			},
			sort: {
				description: 'Sort order for groups.',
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
	statusGroupNames: () => ({
		anyOf: [
			{ $ref: 'stringRequest' },
			{
				minItems: 1,
				maxItems: 100,
				type: 'array',
				items: { $ref: 'stringRequest' },
			},
		],
	}),
	statusOptionGroup: () => ({
		description: 'One of: `To-do`, `In progress`, `Complete`',
		enum: ['To-do', 'In progress', 'Complete'],
		type: 'string',
	}),
	statusOptionRequest: () => ({
		required: ['name'],
		type: 'object',
		properties: {
			name: { type: 'string' },
			color: { $ref: 'selectColor' },
			description: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			group: { $ref: 'statusOptionGroup' },
		},
	}),
	statusOptionRequestArray: () => ({
		maxItems: 100,
		type: 'array',
		items: { $ref: 'statusOptionRequest' },
	}),
	statusPropertyConfigRequest: () => ({
		type: 'object',
		properties: {
			options: {
				description:
					'The initial status options. If not provided, defaults are created.',
				$ref: 'statusOptionRequestArray',
			},
		},
	}),
	statusPropertyConfigurationRequest: () => ({
		required: ['status'],
		type: 'object',
		properties: {
			type: { description: 'Always `status`', const: 'status', type: 'string' },
			status: { $ref: 'statusPropertyConfigRequest' },
		},
	}),
	statusPropertyFilter: () => ({
		anyOf: [{ $ref: 'statusValueFilter' }, { $ref: 'existencePropertyFilter' }],
	}),
	statusPropertyItemObjectResponse: () => ({
		required: ['type', 'status', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'status', type: 'string' },
			status: { anyOf: [{ $ref: 'partialSelectResponse' }, { type: 'null' }] },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	statusSimplePropertyValueResponse: () => ({
		required: ['type', 'status'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `status`', const: 'status', type: 'string' },
			status: {
				oneOf: [
					{ $ref: 'partialSelectPropertyValueResponse' },
					{ type: 'null' },
				],
			},
		},
	}),
	statusValueFilter: () => ({
		description:
			'The group operators match status groups instead of options. They require the `Notion-Beta: status-group-filters-2026-10-06` header.',
		anyOf: [
			{
				required: ['equals'],
				type: 'object',
				properties: { equals: { $ref: 'stringOrStringArray' } },
			},
			{
				required: ['does_not_equal'],
				type: 'object',
				properties: { does_not_equal: { $ref: 'stringOrStringArray' } },
			},
			{
				required: ['group_equals'],
				type: 'object',
				properties: { group_equals: { $ref: 'statusGroupNames' } },
			},
			{
				required: ['group_does_not_equal'],
				type: 'object',
				properties: { group_does_not_equal: { $ref: 'statusGroupNames' } },
			},
		],
	}),
	stringFormulaPropertyResponse: () => ({
		required: ['type', 'string'],
		type: 'object',
		properties: {
			type: { const: 'string', type: 'string' },
			string: { nullable: true, type: 'string' },
		},
	}),
	stringFormulaPropertyValueResponse: () => ({
		required: ['type', 'string'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `string`', const: 'string', type: 'string' },
			string: { oneOf: [{ type: 'string' }, { type: 'null' }] },
		},
	}),
	stringOrStringArray: () => ({
		anyOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
	}),
	stringRequest: () => ({ minLength: 1, maxLength: 100, type: 'string' }),
	subtaskConfigRequest: () => ({
		type: 'object',
		properties: {
			property_id: {
				description: 'Relation property ID used for parent-child nesting.',
				type: 'string',
			},
			display_mode: {
				description:
					'How sub-items are displayed. "show" renders hierarchically with toggles, "hidden" shows parents with a count, "flattened" shows sub-items with a parent indicator, "disabled" turns off sub-item rendering.',
				enum: ['show', 'hidden', 'flattened', 'disabled'],
				type: 'string',
			},
			filter_scope: {
				description:
					'Which items are included when filtering. "parents" includes parent items only, "parents_and_subitems" includes both, "subitems" includes sub-items only.',
				enum: ['parents', 'parents_and_subitems', 'subitems'],
				type: 'string',
			},
			toggle_column_id: {
				description:
					'Property ID of the column showing the sub-item expand/collapse toggle.',
				type: 'string',
			},
		},
	}),
	subtaskConfigResponse: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			property_id: {
				description: 'Relation property ID used for parent-child nesting.',
				type: 'string',
			},
			display_mode: {
				description:
					'How sub-items are displayed. "show" renders hierarchically with toggles, "hidden" shows parents with a count, "flattened" shows sub-items with a parent indicator, "disabled" turns off sub-item rendering.',
				enum: ['show', 'hidden', 'flattened', 'disabled'],
				type: 'string',
			},
			filter_scope: {
				description:
					'Which items are included when filtering. "parents" includes parent items only, "parents_and_subitems" includes both, "subitems" includes sub-items only.',
				enum: ['parents', 'parents_and_subitems', 'subitems'],
				type: 'string',
			},
			toggle_column_id: {
				description:
					'Property ID of the column showing the sub-item expand/collapse toggle.',
				type: 'string',
			},
		},
	}),
	syncedBlockBlockObjectResponse: () => ({
		required: [
			'type',
			'synced_block',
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
			type: { const: 'synced_block', type: 'string' },
			synced_block: {
				required: ['synced_from'],
				type: 'object',
				properties: {
					synced_from: {
						required: ['type', 'block_id'],
						nullable: true,
						type: 'object',
						properties: {
							type: { const: 'block_id', type: 'string' },
							block_id: { $ref: 'idRequest' },
						},
					},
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
	tabBlockObjectResponse: () => ({
		required: [
			'type',
			'tab',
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
			type: { const: 'tab', type: 'string' },
			tab: { $ref: 'emptyObject' },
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
	tableBlockObjectResponse: () => ({
		required: [
			'type',
			'table',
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
			type: { const: 'table', type: 'string' },
			table: { $ref: 'contentWithTableResponse' },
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
	tableMergedCellResponse: () => ({
		required: ['row_index', 'column_index', 'row_span', 'column_span'],
		type: 'object',
		properties: {
			row_index: { minimum: 0, type: 'integer' },
			column_index: { minimum: 0, type: 'integer' },
			row_span: { minimum: 1, type: 'integer' },
			column_span: { minimum: 1, type: 'integer' },
		},
	}),
	tableOfContentsBlockObjectResponse: () => ({
		required: [
			'type',
			'table_of_contents',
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
			type: { const: 'table_of_contents', type: 'string' },
			table_of_contents: {
				required: ['color'],
				type: 'object',
				properties: { color: { $ref: 'apiColor' } },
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
	tableRowBlockObjectResponse: () => ({
		required: [
			'type',
			'table_row',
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
			type: { const: 'table_row', type: 'string' },
			table_row: { $ref: 'contentWithTableRowResponse' },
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
	tableViewConfigRequest: () => ({
		required: ['type'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "table".',
				const: 'table',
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
			group_by: {
				description:
					'Group-by configuration for the table. Pass null to remove grouping.',
				oneOf: [{ $ref: 'groupByConfigRequest' }, { type: 'null' }],
			},
			subtasks: {
				description:
					'Subtask (sub-item) configuration. Pass null to reset subtask config to defaults (which may show subtasks). Use `{ "display_mode": "disabled" }` to explicitly disable subtasks.',
				oneOf: [{ $ref: 'subtaskConfigRequest' }, { type: 'null' }],
			},
			wrap_cells: {
				description: 'Whether to wrap cell content in the table.',
				type: 'boolean',
			},
			frozen_column_index: {
				description:
					'Index of the last frozen column. Columns up to and including this index are frozen. Use -1 to unfreeze all columns.',
				minimum: -1,
				type: 'integer',
			},
			show_vertical_lines: {
				description: 'Whether to show vertical grid lines between columns.',
				type: 'boolean',
			},
		},
	}),
	tableViewConfigResponse: () => ({
		required: ['type'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'table',
				type: 'string',
			},
			properties: {
				description: 'Columns/properties visible in the table view.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			group_by: {
				description: 'Vertical (row) grouping configuration.',
				$ref: 'groupByConfigResponse',
			},
			subtasks: {
				description: 'Sub-item (subtask) display configuration.',
				$ref: 'subtaskConfigResponse',
			},
			wrap_cells: {
				description: 'Whether to wrap cell content by default.',
				type: 'boolean',
			},
			frozen_column_index: {
				description:
					'Index of the last frozen column. Columns up to and including this index are frozen. -1 means no columns are frozen.',
				minimum: -1,
				type: 'integer',
			},
			show_vertical_lines: {
				description: 'Whether to show vertical lines between columns.',
				type: 'boolean',
			},
		},
	}),
	templateBlockObjectResponse: () => ({
		required: [
			'type',
			'template',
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
			type: { const: 'template', type: 'string' },
			template: {
				required: ['rich_text'],
				type: 'object',
				properties: {
					rich_text: {
						maxItems: 100,
						type: 'array',
						items: { $ref: 'richTextItemResponse' },
					},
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
	templateMentionDateTemplateMentionRequest: () => ({
		required: ['template_mention_date'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `template_mention_date`',
				const: 'template_mention_date',
				type: 'string',
			},
			template_mention_date: {
				description: 'The date of the template mention.',
				enum: ['today', 'now'],
				type: 'string',
			},
		},
	}),
	templateMentionDateTemplateMentionResponse: () => ({
		required: ['type', 'template_mention_date'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `template_mention_date`',
				const: 'template_mention_date',
				type: 'string',
			},
			template_mention_date: {
				description: 'The date of the template mention.',
				enum: ['today', 'now'],
				type: 'string',
			},
		},
	}),
	templateMentionRequest: () => ({
		oneOf: [
			{ $ref: 'templateMentionDateTemplateMentionRequest' },
			{ $ref: 'templateMentionUserTemplateMentionRequest' },
		],
	}),
	templateMentionResponse: () => ({
		oneOf: [
			{ $ref: 'templateMentionDateTemplateMentionResponse' },
			{ $ref: 'templateMentionUserTemplateMentionResponse' },
		],
	}),
	templateMentionUserTemplateMentionRequest: () => ({
		required: ['template_mention_user'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `template_mention_user`',
				const: 'template_mention_user',
				type: 'string',
			},
			template_mention_user: {
				description: 'The user of the template mention.',
				const: 'me',
				type: 'string',
			},
		},
	}),
	templateMentionUserTemplateMentionResponse: () => ({
		required: ['type', 'template_mention_user'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `template_mention_user`',
				const: 'template_mention_user',
				type: 'string',
			},
			template_mention_user: {
				description: 'The user of the template mention.',
				const: 'me',
				type: 'string',
			},
		},
	}),
	templateTimezone: () => ({
		description:
			"IANA timezone to use when resolving template variables like @now and @today (e.g. 'America/New_York'). Defaults to the authorizing user's timezone for public integrations, or UTC for internal integrations.",
		type: 'string',
	}),
	textGroupByConfigRequest: () => ({
		required: ['type', 'property_id', 'group_by', 'sort'],
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['text', 'title', 'url', 'email', 'phone_number'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
			group_by: {
				description:
					'How to group text values. "exact" = exact match, "alphabet_prefix" = first letter.',
				enum: ['exact', 'alphabet_prefix'],
				type: 'string',
			},
			sort: { description: 'Sort order for groups.', $ref: 'groupSortRequest' },
			hide_empty_groups: {
				description: 'Whether to hide groups that have no items.',
				type: 'boolean',
			},
		},
	}),
	textGroupByConfigResponse: () => ({
		required: ['type', 'property_id', 'group_by', 'sort'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The property type for grouping.',
				enum: ['text', 'title', 'url', 'email', 'phone_number'],
				type: 'string',
			},
			property_id: { description: 'Property ID to group by.', type: 'string' },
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
	textPropertyFilter: () => ({
		anyOf: [
			{
				anyOf: [
					{
						required: ['equals'],
						type: 'object',
						properties: { equals: { type: 'string' } },
					},
					{
						required: ['does_not_equal'],
						type: 'object',
						properties: { does_not_equal: { type: 'string' } },
					},
					{
						required: ['contains'],
						type: 'object',
						properties: { contains: { type: 'string' } },
					},
					{
						required: ['does_not_contain'],
						type: 'object',
						properties: { does_not_contain: { type: 'string' } },
					},
					{
						required: ['starts_with'],
						type: 'object',
						properties: { starts_with: { type: 'string' } },
					},
					{
						required: ['ends_with'],
						type: 'object',
						properties: { ends_with: { type: 'string' } },
					},
				],
			},
			{ $ref: 'existencePropertyFilter' },
		],
	}),
	textRequest: () => ({ minLength: 1, maxLength: 2000, type: 'string' }),
	textRichTextItemRequest: () => ({
		required: ['text'],
		type: 'object',
		properties: {
			type: { description: 'Always `text`', const: 'text', type: 'string' },
			text: {
				description:
					"If a rich text object's type value is `text`, then the corresponding text field contains an object including the text content and any inline link.",
				required: ['content'],
				additionalProperties: false,
				type: 'object',
				properties: {
					content: {
						description: 'The actual text content of the text.',
						maxLength: 2000,
						type: 'string',
					},
					link: {
						description:
							'An object with information about any inline link in this text, if included.',
						oneOf: [
							{
								required: ['url'],
								type: 'object',
								properties: {
									url: { description: 'The URL of the link.', type: 'string' },
								},
							},
							{ type: 'null' },
						],
					},
				},
			},
		},
	}),
	textRichTextItemResponse: () => ({
		required: ['type', 'text'],
		type: 'object',
		properties: {
			type: { description: 'Always `text`', const: 'text', type: 'string' },
			text: {
				description:
					"If a rich text object's type value is `text`, then the corresponding text field contains an object including the text content and any inline link.",
				required: ['content', 'link'],
				additionalProperties: false,
				type: 'object',
				properties: {
					content: {
						description: 'The actual text content of the text.',
						maxLength: 2000,
						type: 'string',
					},
					link: {
						description:
							'An object with information about any inline link in this text, if included.',
						oneOf: [
							{
								required: ['url'],
								additionalProperties: false,
								type: 'object',
								properties: {
									url: { description: 'The URL of the link.', type: 'string' },
								},
							},
							{ type: 'null' },
						],
					},
				},
			},
		},
	}),
	timeZoneRequest: () => ({ type: 'string' }),
	timelineArrowsByRequest: () => ({
		type: 'object',
		properties: {
			property_id: {
				description:
					'Relation property ID used for dependency arrows, or null to disable arrows.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	timelineArrowsByResponse: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			property_id: {
				description: 'Relation property ID used for dependency arrows.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
		},
	}),
	timelinePreferenceRequest: () => ({
		required: ['zoom_level'],
		type: 'object',
		properties: {
			zoom_level: {
				description: 'Zoom level for the timeline.',
				enum: [
					'hours',
					'day',
					'week',
					'bi_week',
					'month',
					'quarter',
					'year',
					'5_years',
				],
				type: 'string',
			},
			center_timestamp: {
				description: 'Timestamp (ms) to center the timeline view on.',
				type: 'integer',
			},
		},
	}),
	timelinePreferenceResponse: () => ({
		required: ['zoom_level'],
		additionalProperties: false,
		type: 'object',
		properties: {
			zoom_level: {
				description: 'Zoom level for the timeline.',
				enum: [
					'hours',
					'day',
					'week',
					'bi_week',
					'month',
					'quarter',
					'year',
					'5_years',
				],
				type: 'string',
			},
			center_timestamp: {
				description:
					'Center timestamp for the timeline view (Unix timestamp in ms).',
				minimum: 0,
				type: 'integer',
			},
		},
	}),
	timelineViewConfigRequest: () => ({
		required: ['type', 'date_property_id'],
		type: 'object',
		properties: {
			type: {
				description: 'The view type. Must be "timeline".',
				const: 'timeline',
				type: 'string',
			},
			date_property_id: {
				description:
					'Property ID of the date property used for the start of timeline items.',
				type: 'string',
			},
			end_date_property_id: {
				description:
					'Property ID of the date property used for the end of timeline items. Pass null to clear.',
				oneOf: [{ type: 'string' }, { type: 'null' }],
			},
			properties: {
				description:
					'Property visibility and display configuration on timeline items. Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
			show_table: {
				description:
					'Whether to show the table panel alongside the timeline. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
			table_properties: {
				description:
					'Property configuration for the table panel (when show_table is true). Pass null to clear.',
				oneOf: [
					{
						maxItems: 100,
						type: 'array',
						items: { $ref: 'viewPropertyConfigRequest' },
					},
					{ type: 'null' },
				],
			},
			preference: {
				description:
					'Timeline display preferences (zoom level and center position). Pass null to clear.',
				oneOf: [{ $ref: 'timelinePreferenceRequest' }, { type: 'null' }],
			},
			arrows_by: {
				description:
					'Configuration for dependency arrows between timeline items. Pass null to clear.',
				oneOf: [{ $ref: 'timelineArrowsByRequest' }, { type: 'null' }],
			},
			color_by: {
				description:
					'Whether to color timeline items by a property. Pass null to clear.',
				oneOf: [{ type: 'boolean' }, { type: 'null' }],
			},
		},
	}),
	timelineViewConfigResponse: () => ({
		required: ['type', 'date_property_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The view configuration type.',
				const: 'timeline',
				type: 'string',
			},
			date_property_id: {
				description: 'Start date property - required.',
				type: 'string',
			},
			date_property_name: {
				description: 'Start date property name (convenience field).',
				type: 'string',
			},
			end_date_property_id: {
				description:
					'End date property (optional, for items that span a range).',
				type: 'string',
			},
			end_date_property_name: {
				description: 'End date property name (convenience field).',
				type: 'string',
			},
			properties: {
				description: 'Properties to display on timeline items.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			group_by: {
				description: 'Grouping configuration.',
				$ref: 'groupByConfigResponse',
			},
			show_table: {
				description: 'Whether to show the table panel alongside the timeline.',
				type: 'boolean',
			},
			table_properties: {
				description:
					'Properties to display in the table panel (when show_table is true).',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'viewPropertyConfigResponse' },
			},
			preference: {
				description: 'Timeline zoom/preference state.',
				$ref: 'timelinePreferenceResponse',
			},
			arrows_by: {
				description: 'Dependency arrows configuration.',
				$ref: 'timelineArrowsByResponse',
			},
			color_by: {
				description: 'Whether to color-code items by property.',
				type: 'boolean',
			},
		},
	}),
	timestampCreatedTimeFilter: () => ({
		required: ['created_time', 'timestamp'],
		additionalProperties: false,
		type: 'object',
		properties: {
			created_time: { $ref: 'datePropertyFilter' },
			timestamp: { const: 'created_time', type: 'string' },
			type: { const: 'created_time', type: 'string' },
		},
	}),
	timestampFilter: () => ({
		anyOf: [
			{ $ref: 'timestampCreatedTimeFilter' },
			{ $ref: 'timestampLastEditedTimeFilter' },
		],
	}),
	timestampLastEditedTimeFilter: () => ({
		required: ['last_edited_time', 'timestamp'],
		additionalProperties: false,
		type: 'object',
		properties: {
			last_edited_time: { $ref: 'datePropertyFilter' },
			timestamp: { const: 'last_edited_time', type: 'string' },
			type: { const: 'last_edited_time', type: 'string' },
		},
	}),
	timestampSortResponse: () => ({
		required: ['timestamp', 'direction'],
		additionalProperties: false,
		type: 'object',
		properties: {
			timestamp: {
				description: 'The timestamp to sort by.',
				enum: ['created_time', 'last_edited_time'],
				type: 'string',
			},
			direction: {
				description: 'Sort direction.',
				enum: ['ascending', 'descending'],
				type: 'string',
			},
		},
	}),
	titleArrayBasedPropertyValueResponse: () => ({
		required: ['type', 'title'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `title`', const: 'title', type: 'string' },
			title: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
		},
	}),
	titleObjectResponse: () => ({
		required: ['title'],
		type: 'object',
		properties: { title: { type: 'string' } },
	}),
	titlePropertyConfigurationRequest: () => ({
		required: ['title'],
		type: 'object',
		properties: {
			type: { description: 'Always `title`', const: 'title', type: 'string' },
			title: { $ref: 'emptyObject' },
		},
	}),
	titlePropertyItemObjectResponse: () => ({
		required: ['type', 'title', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'title', type: 'string' },
			title: { $ref: 'richTextItemResponse' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	toDoBlockObjectResponse: () => ({
		required: [
			'type',
			'to_do',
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
			type: { const: 'to_do', type: 'string' },
			to_do: {
				required: ['rich_text', 'color', 'checked'],
				type: 'object',
				properties: {
					rich_text: {
						maxItems: 100,
						type: 'array',
						items: { $ref: 'richTextItemResponse' },
					},
					color: { $ref: 'apiColor' },
					checked: { type: 'boolean' },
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
	toggleBlockObjectResponse: () => ({
		required: [
			'type',
			'toggle',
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
			type: { const: 'toggle', type: 'string' },
			toggle: { $ref: 'contentWithRichTextAndColorResponse' },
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
	transcriptionBlockResponse: () => ({
		required: ['is_full_page'],
		type: 'object',
		properties: {
			is_full_page: { type: 'boolean' },
			title: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemResponse' },
			},
			status: { $ref: 'apiTranscriptionStatus' },
			children: { $ref: 'transcriptionChildrenResponse' },
			calendar_event: { $ref: 'transcriptionCalendarEventResponse' },
			recording: { $ref: 'transcriptionRecordingResponse' },
		},
	}),
	transcriptionCalendarEventResponse: () => ({
		required: ['start_time', 'end_time'],
		type: 'object',
		properties: {
			start_time: { type: 'string' },
			end_time: { type: 'string' },
			event_id: { type: 'string' },
			attendees: { maxItems: 100, type: 'array', items: { $ref: 'idRequest' } },
		},
	}),
	transcriptionChildrenResponse: () => ({
		type: 'object',
		properties: {
			summary_block_id: { $ref: 'idRequest' },
			notes_block_id: { $ref: 'idRequest' },
			transcript_block_id: { $ref: 'idRequest' },
		},
	}),
	transcriptionRecordingResponse: () => ({
		type: 'object',
		properties: {
			start_time: { type: 'string' },
			end_time: { type: 'string' },
		},
	}),
	uniqueIdPropertyConfigurationRequest: () => ({
		required: ['unique_id'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `unique_id`',
				const: 'unique_id',
				type: 'string',
			},
			unique_id: {
				type: 'object',
				properties: {
					prefix: { oneOf: [{ type: 'string' }, { type: 'null' }] },
				},
			},
		},
	}),
	uniqueIdPropertyItemObjectResponse: () => ({
		required: ['type', 'unique_id', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'unique_id', type: 'string' },
			unique_id: {
				required: ['prefix', 'number'],
				type: 'object',
				properties: {
					prefix: { nullable: true, type: 'string' },
					number: { nullable: true, type: 'number' },
				},
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	uniqueIdPropertyValueResponse: () => ({
		required: ['prefix', 'number'],
		additionalProperties: false,
		type: 'object',
		properties: {
			prefix: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			number: { oneOf: [{ type: 'number' }, { type: 'null' }] },
		},
	}),
	uniqueIdSimplePropertyValueResponse: () => ({
		required: ['type', 'unique_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `unique_id`',
				const: 'unique_id',
				type: 'string',
			},
			unique_id: { $ref: 'uniqueIdPropertyValueResponse' },
		},
	}),
	unsupportedBlockObjectResponse: () => ({
		required: [
			'type',
			'unsupported',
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
			type: { const: 'unsupported', type: 'string' },
			unsupported: {
				required: ['block_type'],
				type: 'object',
				properties: {
					block_type: {
						description:
							'The underlying block type that is not currently supported by the Public API. Example values include: form, button, drive.',
						type: 'string',
					},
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
	unsupportedFormulaPropertyResponse: () => ({
		required: ['type', 'unsupported'],
		type: 'object',
		properties: {
			type: { const: 'unsupported', type: 'string' },
			unsupported: { $ref: 'emptyObject' },
		},
	}),
	unsupportedFormulaPropertyValueResponse: () => ({
		required: ['type', 'unsupported'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `unsupported`',
				const: 'unsupported',
				type: 'string',
			},
			unsupported: { $ref: 'emptyObject' },
		},
	}),
	unsupportedPartialRollupValueResponse: () => ({
		required: ['type', 'unsupported'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `unsupported`',
				const: 'unsupported',
				type: 'string',
			},
			unsupported: { $ref: 'emptyObject' },
		},
	}),
	updateEmbedFileUploadRequest: () => ({
		required: ['file_upload'],
		additionalProperties: false,
		type: 'object',
		properties: {
			file_upload: { $ref: 'fileUploadIdRequest' },
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
		},
	}),
	updateMediaContentWithFileAndCaptionRequest: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
			external: { $ref: 'externalFileRequest' },
			file_upload: { $ref: 'fileUploadIdRequest' },
		},
	}),
	updateMediaContentWithFileNameAndCaptionRequest: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
			external: { $ref: 'externalFileRequest' },
			file_upload: { $ref: 'fileUploadIdRequest' },
			name: { $ref: 'stringRequest' },
		},
	}),
	updateMediaContentWithUrlAndCaptionRequest: () => ({
		additionalProperties: false,
		type: 'object',
		properties: {
			url: { type: 'string' },
			caption: {
				maxItems: 100,
				type: 'array',
				items: { $ref: 'richTextItemRequest' },
			},
		},
	}),
	urlPropertyConfigurationRequest: () => ({
		required: ['url'],
		type: 'object',
		properties: {
			type: { description: 'Always `url`', const: 'url', type: 'string' },
			url: { $ref: 'emptyObject' },
		},
	}),
	urlPropertyItemObjectResponse: () => ({
		required: ['type', 'url', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'url', type: 'string' },
			url: { nullable: true, type: 'string' },
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	urlSimplePropertyValueResponse: () => ({
		required: ['type', 'url'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: { description: 'Always `url`', const: 'url', type: 'string' },
			url: { oneOf: [{ type: 'string' }, { type: 'null' }] },
		},
	}),
	userObjectResponse: () => ({
		allOf: [
			{ $ref: 'userObjectResponseCommon' },
			{
				oneOf: [
					{ $ref: 'personUserObjectResponse' },
					{ $ref: 'botUserObjectResponse' },
				],
			},
		],
	}),
	userObjectResponseCommon: () => ({
		required: ['id', 'object', 'name', 'avatar_url'],
		additionalProperties: false,
		type: 'object',
		properties: {
			id: { description: 'The ID of the user.', $ref: 'idResponse' },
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
			agent_id: {
				description:
					"The ID of the Custom Agent this bot acts for. Only present when the user is a Custom Agent's bot.",
				$ref: 'idResponse',
			},
		},
	}),
	userValueResponse: () => ({
		oneOf: [
			{ $ref: 'partialUserObjectResponse' },
			{ $ref: 'userObjectResponse' },
		],
	}),
	verificationPropertyConfigurationRequest: () => ({
		required: ['verification'],
		type: 'object',
		properties: {
			type: {
				description: 'Always `verification`',
				const: 'verification',
				type: 'string',
			},
			verification: { $ref: 'emptyObject' },
		},
	}),
	verificationPropertyDoesNotEqualFilter: () => ({
		required: ['does_not_equal'],
		additionalProperties: false,
		type: 'object',
		properties: {
			does_not_equal: { enum: ['verified', 'expired', 'none'], type: 'string' },
		},
	}),
	verificationPropertyItemObjectResponse: () => ({
		required: ['type', 'verification', 'object', 'id'],
		type: 'object',
		properties: {
			type: { const: 'verification', type: 'string' },
			verification: {
				anyOf: [
					{ $ref: 'verificationPropertyValueResponse' },
					{ type: 'null' },
				],
			},
			object: { const: 'property_item', type: 'string' },
			id: { type: 'string' },
		},
	}),
	verificationPropertyResponse: () => ({
		required: ['state', 'date', 'verified_by'],
		additionalProperties: false,
		type: 'object',
		properties: {
			state: {
				description: 'One of: `verified`, `expired`',
				enum: ['verified', 'expired'],
				type: 'string',
			},
			date: { oneOf: [{ $ref: 'dateResponse' }, { type: 'null' }] },
			verified_by: { oneOf: [{ $ref: 'userValueResponse' }, { type: 'null' }] },
		},
	}),
	verificationPropertyStatusFilter: () => ({
		required: ['status'],
		additionalProperties: false,
		type: 'object',
		properties: {
			status: { enum: ['verified', 'expired', 'none'], type: 'string' },
		},
	}),
	verificationPropertyUnverifiedResponse: () => ({
		required: ['state', 'date', 'verified_by'],
		additionalProperties: false,
		type: 'object',
		properties: {
			state: {
				description: 'Always `unverified`',
				const: 'unverified',
				type: 'string',
			},
			date: { type: 'null' },
			verified_by: { type: 'null' },
		},
	}),
	verificationPropertyValueResponse: () => ({
		oneOf: [
			{ $ref: 'verificationPropertyUnverifiedResponse' },
			{ $ref: 'verificationPropertyResponse' },
		],
	}),
	verificationSimplePropertyValueResponse: () => ({
		required: ['type', 'verification'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'Always `verification`',
				const: 'verification',
				type: 'string',
			},
			verification: {
				oneOf: [
					{ $ref: 'verificationPropertyValueResponse' },
					{ type: 'null' },
				],
			},
		},
	}),
	videoBlockObjectResponse: () => ({
		required: [
			'type',
			'video',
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
			type: { const: 'video', type: 'string' },
			video: { $ref: 'mediaContentWithFileAndCaptionResponse' },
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
	viewConfigRequest: () => ({
		description: 'View configuration, discriminated by the type field.',
		oneOf: [
			{ $ref: 'tableViewConfigRequest' },
			{ $ref: 'boardViewConfigRequest' },
			{ $ref: 'calendarViewConfigRequest' },
			{ $ref: 'timelineViewConfigRequest' },
			{ $ref: 'galleryViewConfigRequest' },
			{ $ref: 'listViewConfigRequest' },
			{ $ref: 'mapViewConfigRequest' },
			{ $ref: 'formViewConfigRequest' },
			{ $ref: 'chartViewConfigRequest' },
		],
	}),
	viewConfigResponse: () => ({
		description:
			'View configuration, typed by view type (table, board, calendar, etc.).',
		oneOf: [
			{ $ref: 'tableViewConfigResponse' },
			{ $ref: 'boardViewConfigResponse' },
			{ $ref: 'calendarViewConfigResponse' },
			{ $ref: 'timelineViewConfigResponse' },
			{ $ref: 'galleryViewConfigResponse' },
			{ $ref: 'listViewConfigResponse' },
			{ $ref: 'mapViewConfigResponse' },
			{ $ref: 'formViewConfigResponse' },
			{ $ref: 'chartViewConfigResponse' },
			{ $ref: 'dashboardViewConfigResponse' },
		],
	}),
	viewFilterRequest: () => ({
		description:
			'A property filter, timestamp filter, or compound and/or filter.',
		anyOf: [
			{
				anyOf: [
					{
						required: ['or'],
						type: 'object',
						properties: { or: { $ref: 'groupFilterOperatorArray' } },
					},
					{
						required: ['and'],
						type: 'object',
						properties: { and: { $ref: 'groupFilterOperatorArray' } },
					},
				],
			},
			{ $ref: 'propertyFilter' },
			{ $ref: 'timestampFilter' },
		],
	}),
	viewFilterResponse: () => ({
		description:
			'Filter for the view. Can be a property filter (filter by property value), timestamp filter (filter by created_time or last_edited_time), or compound filter (combine filters with and/or logic). Compound filters support up to 2 levels of nesting.',
		oneOf: [
			{
				description:
					'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
				required: ['property'],
				additionalProperties: true,
				type: 'object',
				properties: {
					property: {
						description: 'The name or ID of the property to filter on.',
						type: 'string',
					},
				},
			},
			{
				description:
					'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
				required: ['timestamp'],
				additionalProperties: true,
				type: 'object',
				properties: {
					timestamp: {
						description: 'The timestamp to filter on.',
						enum: ['created_time', 'last_edited_time'],
						type: 'string',
					},
				},
			},
			{
				description:
					'A compound filter that combines multiple filters with AND or OR logic. Supports up to 2 levels of nesting.',
				type: 'object',
				properties: {
					or: {
						description: 'Filters combined with OR logic.',
						type: 'array',
						items: {
							description:
								'A filter that can be a property filter, timestamp filter, or nested compound filter.',
							oneOf: [
								{
									description:
										'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
									required: ['property'],
									additionalProperties: true,
									type: 'object',
									properties: {
										property: {
											description:
												'The name or ID of the property to filter on.',
											type: 'string',
										},
									},
								},
								{
									description:
										'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
									required: ['timestamp'],
									additionalProperties: true,
									type: 'object',
									properties: {
										timestamp: {
											description: 'The timestamp to filter on.',
											enum: ['created_time', 'last_edited_time'],
											type: 'string',
										},
									},
								},
								{
									description:
										'A compound filter at the deepest nesting level. Can only contain property or timestamp filters (no further nesting).',
									type: 'object',
									properties: {
										or: {
											description: 'Filters combined with OR logic.',
											type: 'array',
											items: {
												description: 'A property filter or timestamp filter.',
												oneOf: [
													{
														description:
															'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
														required: ['property'],
														additionalProperties: true,
														type: 'object',
														properties: {
															property: {
																description:
																	'The name or ID of the property to filter on.',
																type: 'string',
															},
														},
													},
													{
														description:
															'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
														required: ['timestamp'],
														additionalProperties: true,
														type: 'object',
														properties: {
															timestamp: {
																description: 'The timestamp to filter on.',
																enum: ['created_time', 'last_edited_time'],
																type: 'string',
															},
														},
													},
												],
											},
										},
										and: {
											description: 'Filters combined with AND logic.',
											type: 'array',
											items: {
												description: 'A property filter or timestamp filter.',
												oneOf: [
													{
														description:
															'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
														required: ['property'],
														additionalProperties: true,
														type: 'object',
														properties: {
															property: {
																description:
																	'The name or ID of the property to filter on.',
																type: 'string',
															},
														},
													},
													{
														description:
															'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
														required: ['timestamp'],
														additionalProperties: true,
														type: 'object',
														properties: {
															timestamp: {
																description: 'The timestamp to filter on.',
																enum: ['created_time', 'last_edited_time'],
																type: 'string',
															},
														},
													},
												],
											},
										},
									},
								},
							],
						},
					},
					and: {
						description: 'Filters combined with AND logic.',
						type: 'array',
						items: {
							description:
								'A filter that can be a property filter, timestamp filter, or nested compound filter.',
							oneOf: [
								{
									description:
										'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
									required: ['property'],
									additionalProperties: true,
									type: 'object',
									properties: {
										property: {
											description:
												'The name or ID of the property to filter on.',
											type: 'string',
										},
									},
								},
								{
									description:
										'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
									required: ['timestamp'],
									additionalProperties: true,
									type: 'object',
									properties: {
										timestamp: {
											description: 'The timestamp to filter on.',
											enum: ['created_time', 'last_edited_time'],
											type: 'string',
										},
									},
								},
								{
									description:
										'A compound filter at the deepest nesting level. Can only contain property or timestamp filters (no further nesting).',
									type: 'object',
									properties: {
										or: {
											description: 'Filters combined with OR logic.',
											type: 'array',
											items: {
												description: 'A property filter or timestamp filter.',
												oneOf: [
													{
														description:
															'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
														required: ['property'],
														additionalProperties: true,
														type: 'object',
														properties: {
															property: {
																description:
																	'The name or ID of the property to filter on.',
																type: 'string',
															},
														},
													},
													{
														description:
															'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
														required: ['timestamp'],
														additionalProperties: true,
														type: 'object',
														properties: {
															timestamp: {
																description: 'The timestamp to filter on.',
																enum: ['created_time', 'last_edited_time'],
																type: 'string',
															},
														},
													},
												],
											},
										},
										and: {
											description: 'Filters combined with AND logic.',
											type: 'array',
											items: {
												description: 'A property filter or timestamp filter.',
												oneOf: [
													{
														description:
															'A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.).',
														required: ['property'],
														additionalProperties: true,
														type: 'object',
														properties: {
															property: {
																description:
																	'The name or ID of the property to filter on.',
																type: 'string',
															},
														},
													},
													{
														description:
															'A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition.',
														required: ['timestamp'],
														additionalProperties: true,
														type: 'object',
														properties: {
															timestamp: {
																description: 'The timestamp to filter on.',
																enum: ['created_time', 'last_edited_time'],
																type: 'string',
															},
														},
													},
												],
											},
										},
									},
								},
							],
						},
					},
				},
			},
		],
	}),
	viewPositionRequest: () => ({
		description: "Position of the new view in the database's view tab bar.",
		oneOf: [
			{
				required: ['type'],
				type: 'object',
				properties: {
					type: {
						description:
							'Position type. "start" places the view as the first tab.',
						const: 'start',
						type: 'string',
					},
				},
			},
			{
				required: ['type'],
				type: 'object',
				properties: {
					type: {
						description:
							'Position type. "end" places the view as the last tab.',
						const: 'end',
						type: 'string',
					},
				},
			},
			{
				required: ['type', 'view_id'],
				type: 'object',
				properties: {
					type: {
						description:
							'Position type. "after_view" places the new view immediately after the specified view.',
						const: 'after_view',
						type: 'string',
					},
					view_id: {
						description:
							'The ID of an existing view in the database. The new view will be placed after this view.',
						$ref: 'idRequest',
					},
				},
			},
		],
	}),
	viewPropertyConfigRequest: () => ({
		required: ['property_id'],
		type: 'object',
		properties: {
			property_id: {
				description: 'Property ID (stable identifier).',
				type: 'string',
			},
			visible: {
				description: 'Whether this property is visible in the view.',
				type: 'boolean',
			},
			width: {
				description:
					'Width of the property column in pixels (table view only).',
				minimum: 1,
				type: 'integer',
			},
			wrap: {
				description: 'Whether to wrap content in this property cell/card.',
				type: 'boolean',
			},
			status_show_as: {
				description:
					'How to display status properties (select dropdown or checkbox).',
				enum: ['select', 'checkbox'],
				type: 'string',
			},
			card_property_width_mode: {
				description:
					'Property width mode in compact card layouts (board/gallery).',
				enum: ['full_line', 'inline'],
				type: 'string',
			},
			date_format: {
				description: 'Date display format (date properties only).',
				enum: [
					'full',
					'short',
					'month_day_year',
					'day_month_year',
					'year_month_day',
					'relative',
				],
				type: 'string',
			},
			time_format: {
				description: 'Time display format (date properties only).',
				enum: ['12_hour', '24_hour', 'hidden'],
				type: 'string',
			},
		},
	}),
	viewPropertyConfigResponse: () => ({
		required: ['property_id'],
		additionalProperties: false,
		type: 'object',
		properties: {
			property_id: {
				description: 'Property ID (stable identifier).',
				type: 'string',
			},
			property_name: {
				description:
					'Property name (convenience field, not stable across renames).',
				type: 'string',
			},
			visible: {
				description: 'Whether this property is visible in the view.',
				type: 'boolean',
			},
			width: {
				description:
					'Width of the property column in pixels (table view only).',
				minimum: 0,
				type: 'integer',
			},
			wrap: {
				description: 'Whether to wrap content in this property cell/card.',
				type: 'boolean',
			},
			status_show_as: {
				description:
					'How to display status properties (as select dropdown or checkbox).',
				enum: ['select', 'checkbox'],
				type: 'string',
			},
			card_property_width_mode: {
				description:
					'Property width mode in compact card layouts (board/gallery).',
				enum: ['full_line', 'inline'],
				type: 'string',
			},
			date_format: {
				description:
					'Date display format (date properties only). "full" = localized full date, "short" = month and day, "month_day_year" = MM/DD/YYYY, "day_month_year" = DD/MM/YYYY, "year_month_day" = YYYY/MM/DD, "relative" = relative dates.',
				enum: [
					'full',
					'short',
					'month_day_year',
					'day_month_year',
					'year_month_day',
					'relative',
				],
				type: 'string',
			},
			time_format: {
				description:
					'Time display format (date properties only). "12_hour" = 12-hour clock with AM/PM, "24_hour" = 24-hour clock, "hidden" = hide time.',
				enum: ['12_hour', '24_hour', 'hidden'],
				type: 'string',
			},
		},
	}),
	viewPropertySortRequest: () => ({
		required: ['property', 'direction'],
		type: 'object',
		properties: {
			property: {
				description: 'Property name or ID to sort by.',
				type: 'string',
			},
			direction: {
				description: 'Sort direction.',
				$ref: 'sortDirectionRequest',
			},
		},
	}),
	viewPropertySortsRequest: () => ({
		maxItems: 100,
		type: 'array',
		items: { $ref: 'viewPropertySortRequest' },
	}),
	viewQueryResponse: () => ({
		required: [
			'object',
			'id',
			'view_id',
			'expires_at',
			'total_count',
			'results',
			'next_cursor',
			'has_more',
		],
		additionalProperties: false,
		type: 'object',
		properties: {
			object: {
				description: 'The object type.',
				const: 'view_query',
				type: 'string',
			},
			id: { description: 'The query ID.', $ref: 'idResponse' },
			view_id: {
				description: 'The view this query was executed against.',
				$ref: 'idResponse',
			},
			expires_at: {
				description: 'When the cached query results expire.',
				type: 'string',
			},
			total_count: {
				description: 'Total number of results in the query.',
				type: 'number',
			},
			results: {
				description: 'The page results for this page.',
				maxItems: 100,
				type: 'array',
				items: { $ref: 'pageReferenceResponse' },
			},
			next_cursor: {
				description: 'Cursor for the next page of results.',
				oneOf: [{ $ref: 'idResponse' }, { type: 'null' }],
			},
			has_more: {
				description: 'Whether there are more results.',
				type: 'boolean',
			},
			request_status: {
				description:
					"Set to `{ type: 'incomplete', incomplete_reason: 'query_result_limit_reached' }` when the view's underlying data source has more rows matching this query than the server-side pagination depth limit allows.",
				$ref: 'requestStatusResponse',
			},
		},
	}),
	viewSortRequest: () => ({
		description: 'Sort by property name or ID, or by timestamp.',
		anyOf: [
			{
				required: ['property', 'direction'],
				type: 'object',
				properties: {
					property: { type: 'string' },
					direction: { enum: ['ascending', 'descending'], type: 'string' },
				},
			},
			{
				required: ['timestamp', 'direction'],
				type: 'object',
				properties: {
					timestamp: {
						enum: ['created_time', 'last_edited_time'],
						type: 'string',
					},
					direction: { enum: ['ascending', 'descending'], type: 'string' },
				},
			},
		],
	}),
	viewSortResponse: () => ({
		description: 'Sort for the view. Can sort by property or timestamp.',
		oneOf: [
			{ $ref: 'propertySortResponse' },
			{ $ref: 'timestampSortResponse' },
		],
	}),
	viewSortsRequest: () => ({
		maxItems: 100,
		type: 'array',
		items: { $ref: 'viewSortRequest' },
	}),
	viewTypeRequest: () => ({
		description:
			'One of: `table`, `board`, `list`, `calendar`, `timeline`, `gallery`, `form`, `chart`, `map`, `dashboard`',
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
	}),
	widgetPlacementRequest: () => ({
		description:
			'Where to place the new widget in the dashboard. "new_row" creates a new row, "existing_row" adds to an existing row side-by-side with other widgets.',
		oneOf: [
			{
				required: ['type'],
				type: 'object',
				properties: {
					type: {
						description:
							'Placement type. "new_row" creates a new row containing the widget.',
						const: 'new_row',
						type: 'string',
					},
					row_index: {
						description:
							'The 0-based row position to insert the new row at. If omitted, the new row is appended at the end.',
						minimum: 0,
						type: 'integer',
					},
				},
			},
			{
				required: ['type', 'row_index'],
				type: 'object',
				properties: {
					type: {
						description:
							'Placement type. "existing_row" adds the widget to an existing row (side-by-side with other widgets).',
						const: 'existing_row',
						type: 'string',
					},
					row_index: {
						description:
							'The 0-based index of the existing row to add the widget to.',
						minimum: 0,
						type: 'integer',
					},
				},
			},
		],
	}),
	workspaceParentForBlockBasedObjectResponse: () => ({
		required: ['type', 'workspace'],
		additionalProperties: false,
		type: 'object',
		properties: {
			type: {
				description: 'The parent type.',
				const: 'workspace',
				type: 'string',
			},
			workspace: {
				description: 'Always true for workspace parent.',
				const: true,
				type: 'boolean',
			},
		},
	}),
};
