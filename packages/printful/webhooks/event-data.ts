export const eventData = {
	shipment_sent: {
		description: 'Shipment and order data',
		required: ['shipment', 'order'],
		properties: {
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	shipment_delivered: {
		description: 'Shipment and order data',
		required: ['shipment', 'order'],
		properties: {
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	shipment_returned: {
		description: 'Shipment and order data',
		required: ['reason', 'shipment', 'order'],
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the shipment was returned.',
			},
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	shipment_out_of_stock: {
		description: 'Shipment and order data',
		required: ['is_out_of_stock', 'shipment', 'order'],
		properties: {
			is_out_of_stock: {
				type: 'boolean',
				description:
					'Tells whether the items in a shipment went out of stock (`true`) or came back in stock (`false`).',
			},
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	shipment_canceled: {
		description: 'Cancel reason and shipment and order data',
		required: ['reason', 'shipment', 'order'],
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the shipment has been canceled.',
			},
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_created: {
		description: 'Created order data',
		required: ['order'],
		properties: {
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_updated: {
		description: 'Updated order data',
		required: ['order'],
		properties: {
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_failed: {
		description: 'Failure reason and order data',
		required: ['reason', 'order'],
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the order has failed.',
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_canceled: {
		description: 'Cancel reason and order data',
		required: ['reason', 'order'],
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the order has been canceled.',
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	catalog_stock_updated: {
		type: 'array',
		items: {
			type: 'object',
			required: [
				'catalog_product_id',
				'catalog_variant_id',
				'techniques',
				'availability',
			],
			properties: {
				catalog_product_id: {
					type: 'integer',
					description: 'Product ID',
				},
				catalog_variant_id: {
					type: 'integer',
					description: 'Variant ID',
				},
				techniques: {
					type: 'array',
					items: {
						type: 'string',
					},
					description: 'Technique list.',
				},
				availability: {
					type: 'string',
					description: 'Availability status.',
					enum: [
						'in stock',
						'on demand',
						'out of stock',
						'not fulfilled',
						'discontinued',
						'unknown',
					],
				},
			},
		},
	},
	catalog_price_changed: {
		description:
			'Information about products which catalog product prices changed',
		required: ['catalog_product_ids'],
		properties: {
			catalog_product_ids: {
				type: 'array',
				description: 'List of catalog product IDs which prices has changed',
			},
		},
	},
	order_put_hold: {
		required: ['reason', 'order'],
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the order status was changed.',
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_put_hold_approval: {
		required: ['reason', 'approval_files', 'order'],
		properties: {
			reason: {
				type: 'string',
				description:
					'Reason why the order was put on hold and requires approval.',
			},
			approval_files: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						confirm_hash: {
							type: 'string',
						},
						submitted_design: {
							type: 'string',
						},
						recommended_design: {
							type: 'string',
						},
						approval_sheet: {
							type: 'string',
						},
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_remove_hold: {
		required: ['reason', 'order'],
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the order status was changed.',
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	order_refunded: {
		description: 'Refunded amount and order data',
		required: ['currency', 'amount', 'order'],
		properties: {
			currency: {
				type: 'string',
				description: 'Refund currency.',
			},
			amount: {
				type: 'string',
				description: 'Refunded amount.',
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	mockup_task_finished: {
		type: 'object',
		description: 'Result of mockup generator task',
		required: [
			'id',
			'status',
			'catalog_variant_mockups',
			'items',
			'failure_reasons',
			'_links',
		],
		properties: {
			id: {
				type: 'integer',
				description:
					'Unique task identifier used to check status of the task and retrieve the results once the task is ready.',
			},
			status: {
				type: 'string',
				enum: ['completed', 'pending', 'failed'],
				description:
					'Task status:\n * `completed` \u2013 Mockup Generator task was successfully processed\n * `pending` \u2013 Mockup Generator task is still being processed\n * `failed` \u2013 Mockup Generator task failed\n',
			},
			catalog_variant_mockups: {
				type: 'array',
				description:
					'A list of mockups grouped by variant. Note that the same list of mockups can appear under multiple variants, this happens in cases where the variants have the same mockups, for example if the only difference is the size of the variant.',
				items: {
					type: 'object',
					required: ['catalog_variant_id', 'mockups'],
					properties: {
						catalog_variant_id: {
							type: 'integer',
							description:
								'ID of a catalog variant for which the mockup was generated.',
						},
						mockups: {
							type: 'array',
							description: 'List of generated mockups',
							items: {
								type: 'object',
								description: 'Result of mockup generator tasks.',
								required: [
									'placement',
									'display_name',
									'technique',
									'style_id',
									'mockup_url',
								],
								properties: {
									placement: {
										type: 'string',
										description:
											'Placement name for which the mockup was generated',
									},
									display_name: {
										type: 'string',
										description:
											'This is a name that can be displayed to end customers.',
									},
									technique: {
										type: 'string',
										description:
											'Technique name for which the mockup was generated',
									},
									style_id: {
										type: 'integer',
										description:
											'Mockup style identifier. Available mockup styles can be found under _[Retrieve catalog product mockup styles](#operation/retrieveMockupStylesByProductId)_.',
									},
									mockup_url: {
										type: 'string',
										description:
											'Temporary URL to generated mockup image. Image will be removed from the hosting after a day so make sure to persist a copy if needed.',
									},
								},
							},
						},
					},
				},
			},
			failure_reasons: {
				type: 'array',
				items: {
					type: 'object',
					readOnly: true,
					properties: {
						type: {
							type: 'string',
							description:
								'a URI that uniquely identifies the validation rule that failed. If it\u2019s a URL, it should point to an explanation of the constraint in the documentation.',
						},
						detail: {
							type: 'string',
							description: 'A human-readable explanation of the error',
						},
						source: {
							description: 'Source of the value that caused the issue',
							oneOf: [
								{
									type: 'object',
									properties: {
										header: {
											type: 'string',
											description: 'Name of the header which is incorrect',
										},
									},
								},
								{
									type: 'object',
									properties: {
										parameter: {
											type: 'string',
											description:
												'Name of the URL query parameter that is incorrect',
										},
									},
								},
								{
									type: 'object',
									properties: {
										pointer: {
											type: 'string',
											description:
												'Pointer to an invalid value in request body',
										},
									},
								},
							],
						},
						valid_values: {
							type: 'array',
							description:
								'List of valid values that could be used instead to avoid the error',
							items: {
								type: 'string',
							},
						},
					},
				},
			},
			_links: {
				type: 'object',
				description: 'HATEOAS links',
				readOnly: true,
				required: ['self'],
				properties: {
					self: {
						description: 'Link to the Generator Task details',
						allOf: [
							{
								type: 'object',
								readOnly: true,
								required: ['href'],
								properties: {
									href: {
										description: 'The HREF of the linked resource.',
										type: 'string',
									},
								},
							},
						],
					},
				},
			},
		},
	},
	shipment_put_hold: {
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the shipment was put on hold.',
			},
			details: {
				type: 'string',
				description:
					'Details on why the shipment was put on hold. There might be multiple reasons that are separated by `;`',
			},
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	shipment_put_hold_approval: {
		properties: {
			reason: {
				type: 'string',
				description:
					'Reason why the shipment was put on hold and requires approval.',
			},
			details: {
				type: 'string',
				description:
					'Details on why the shipment was put on hold. There might be multiple reasons that are separated by `;`',
			},
			approval_files: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						confirm_hash: {
							type: 'string',
						},
						submitted_design: {
							type: 'string',
						},
						recommended_design: {
							type: 'string',
						},
						approval_sheet: {
							type: 'string',
						},
					},
				},
			},
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	shipment_remove_hold: {
		properties: {
			reason: {
				type: 'string',
				description: 'Reason why the shipment was put on hold.',
			},
			shipment: {
				required: [
					'id',
					'status',
					'store_id',
					'tracking_number',
					'tracking_url',
					'created_at',
					'ship_date',
					'shipped_at',
					'delivered_at',
					'reshipment',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Shipment's ID",
					},
					status: {
						type: 'string',
						description: "Shipment's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the shipment',
					},
					tracking_number: {
						type: 'string',
						description: 'The tracking code associated with the shipment',
					},
					tracking_url: {
						type: 'string',
						description: 'Shipment tracking URL',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Shipment creation date-time',
					},
					ship_date: {
						type: 'string',
						description: 'Ship date (`Y-m-d`)',
					},
					shipped_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was sent',
					},
					delivered_at: {
						type: 'string',
						format: 'date-time',
						description: 'Date-time of when the shipment was delivered',
						nullable: true,
					},
					reshipment: {
						type: 'boolean',
						description: 'Whether this is a reshipment',
					},
				},
			},
			details: {
				type: 'string',
				description:
					'Details on why the shipment was put on hold. There might be multiple reasons that are separated by `;`',
			},
			order: {
				required: [
					'id',
					'external_id',
					'status',
					'store_id',
					'dashboard_url',
					'created_at',
					'updated_at',
				],
				properties: {
					id: {
						type: 'integer',
						description: "Order's ID",
					},
					external_id: {
						type: 'string',
						description: "Order's External ID",
					},
					status: {
						type: 'string',
						description: "Order's status",
					},
					store_id: {
						type: 'integer',
						description: 'ID of the store associated with the order',
					},
					dashboard_url: {
						type: 'string',
						description: 'The URL to view the order in Printful dashboard',
					},
					created_at: {
						type: 'string',
						format: 'date-time',
						description: 'Order creation date-time',
					},
					updated_at: {
						type: 'string',
						format: 'date-time',
						description: "Latest order's update date-time",
					},
				},
			},
		},
	},
	approval_sheet_status_changed: {
		description: 'Approval sheet, order and status data',
		required: [
			'order_id',
			'shipment_id',
			'approval_sheet',
			'previous_status',
			'status',
		],
		properties: {
			order_id: {
				type: 'integer',
				description: 'ID of the order the approval sheet belongs to.',
			},
			shipment_id: {
				type: 'integer',
				description: 'ID of the shipment the approval sheet belongs to.',
			},
			approval_sheet: {
				type: 'object',
				description: 'Identifiers of the approval sheet whose status changed.',
				required: ['confirm_hash', 'group_hash'],
				properties: {
					confirm_hash: {
						type: 'string',
						description: 'Confirmation hash value of the approval sheet.',
					},
					group_hash: {
						type: 'string',
						description:
							'Common identifier used to group all approval sheets that relate to the same design.',
					},
				},
			},
			previous_status: {
				allOf: [
					{
						type: 'string',
						description:
							'Approval sheet status:<br />\n**waiting_for_action** - Approval sheet requires user action e.g. `Approval` or `Request changes`.<br />\n**approval_pending** - Intermediate status between `waiting_for_action` and `approved`. Happens when user has approved the approval sheet but the approval was not yet processed.<br />\n**approved** - The approval sheet has been approved.<br />\n**changes_requested** - User has requested minor changes to the approval sheet.<br />\n**files_changed** - Happens when the original design file was replaced e.g. user has changed the design. In that case the approval sheet is no longer relevant.<br />\n**withdrawn** - The order hold status has been lifted and the corresponding approval sheet got removed.<br />\n**replaced** - The approval sheet got replaced with the new suggestions.<br />\n**refused** - The changes to the approval sheet from the user got rejected by the customer support. Such case requires a complete design change by the user.<br />\n',
					},
					{
						description: 'Status of the approval sheet before the change.',
					},
				],
			},
			status: {
				allOf: [
					{
						type: 'string',
						description:
							'Approval sheet status:<br />\n**waiting_for_action** - Approval sheet requires user action e.g. `Approval` or `Request changes`.<br />\n**approval_pending** - Intermediate status between `waiting_for_action` and `approved`. Happens when user has approved the approval sheet but the approval was not yet processed.<br />\n**approved** - The approval sheet has been approved.<br />\n**changes_requested** - User has requested minor changes to the approval sheet.<br />\n**files_changed** - Happens when the original design file was replaced e.g. user has changed the design. In that case the approval sheet is no longer relevant.<br />\n**withdrawn** - The order hold status has been lifted and the corresponding approval sheet got removed.<br />\n**replaced** - The approval sheet got replaced with the new suggestions.<br />\n**refused** - The changes to the approval sheet from the user got rejected by the customer support. Such case requires a complete design change by the user.<br />\n',
					},
					{
						description: 'Current status of the approval sheet.',
					},
					{},
				],
			},
			reason: {
				type: 'string',
				description:
					'Reason for the status change, if one was provided. For example, the comment left when changes were requested.',
			},
		},
	},
} as const;
