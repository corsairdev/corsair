// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData3: Record<string, () => unknown> = {
	shared_2617dba428: () => ({
		type: 'object',
		required: [
			'type',
			'id',
			'bucket',
			'region',
			'access_key',
			'secret_key',
			'layout',
		],
		additionalProperties: false,
		properties: {
			type: {
				type: 'string',
				description: 'The source type, always `s3`.',
				enum: ['s3'],
			},
			bucket: { type: 'string', description: 'The name of the S3 bucket.' },
			region: {
				type: 'string',
				description: 'The AWS region of the S3 bucket.',
			},
			access_key: { type: 'string', description: 'The AWS access key ID.' },
			secret_key: {
				type: 'object',
				description: 'A secret that is set. Its value is never returned.',
				properties: {
					'hidden-secret': {
						type: 'boolean',
						description:
							'Always `true`. Marks a stored secret whose value is hidden.',
						enum: [true],
					},
				},
			},
			prefix: {
				type: 'string',
				description:
					'The path prefix under which debug files are stored in the bucket or container.',
			},
			id: {
				type: 'string',
				description: 'The ID of the source.',
				minLength: 1,
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the source.',
			},
			layout: { $ref: 'shared_f9f196c725' },
			filters: { $ref: 'shared_d9b9d1804e' },
			is_public: {
				type: 'boolean',
				description: 'Whether the source is a public symbol server.',
			},
			has_index: {
				type: 'boolean',
				description:
					'Whether the source provides an index of its debug files to Symbolicator.',
			},
			platforms: {
				type: 'array',
				description:
					'The platforms an organization needs access to before the source is used.',
				items: { type: 'string' },
			},
		},
	}),
	shared_269acca8a1: () => ({
		type: 'object',
		description: 'Integration provider details',
		required: [
			'aspects',
			'canAdd',
			'canDisable',
			'features',
			'key',
			'name',
			'slug',
		],
		properties: {
			key: {
				type: 'string',
				description: 'Key of the integration provider, such as github',
			},
			slug: {
				type: 'string',
				description: 'Slug of the integration provider, same as key',
			},
			name: {
				type: 'string',
				description: 'Display name of the integration provider',
			},
			canAdd: {
				type: 'boolean',
				description: 'Whether the integration can be installed from Sentry',
			},
			canDisable: {
				type: 'boolean',
				description:
					'Whether the integration must be uninstalled from the provider instead of in Sentry',
			},
			features: {
				type: 'array',
				description:
					'Features the integration provider supports, such as issue-basic or commits',
				items: { type: 'string' },
			},
			aspects: { $ref: 'shared_b9c25a1c72' },
		},
	}),
	shared_2a7935b498: () => ({
		type: 'object',
		description: 'Query the subscription runs',
		required: [
			'aggregate',
			'dataset',
			'environment',
			'eventTypes',
			'extrapolationMode',
			'id',
			'query',
			'timeWindow',
		],
		properties: {
			id: { type: 'string', description: 'ID of the query' },
			dataset: {
				type: 'string',
				description:
					'Dataset the query runs on, such as events or events_analytics_platform',
			},
			query: {
				type: 'string',
				description: 'Search query that filters the data',
			},
			aggregate: {
				type: 'string',
				description: 'Aggregate function the query computes, such as count()',
			},
			timeWindow: {
				type: 'integer',
				description: 'Time window of the query in seconds',
			},
			environment: {
				type: 'string',
				nullable: true,
				description:
					'Environment the query is limited to. Null for all environments',
			},
			eventTypes: {
				type: 'array',
				description:
					'Event types the query includes, such as error or transaction',
				items: { type: 'string' },
			},
			extrapolationMode: {
				type: 'string',
				nullable: true,
				description:
					'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
			},
		},
	}),
	shared_2aa7d8a854: () => ({
		type: 'array',
		description:
			'The filters to run before the action will fire and the action(s) to fire. `logicType` can be one of `any-short`, `all`, or `none`. Below is a basic example. See below for all other options. ``json "actionFilters": [ { "logicType": "any", "conditions": [ { "type": "level", "comparison": { "level": 50, "match": "eq" }, "conditionResult": true } ], "actions": [ { "id": "123", "type": "email",...',
		items: { $ref: 'ActionFilterValidator' },
	}),
	shared_2dfbb0ec03: () => ({
		type: 'object',
		description: 'Schema for ticket creation action data blob',
		additionalProperties: false,
		properties: {
			dynamicFormFields: {
				type: 'array',
				description: 'Dynamic form fields from customer configuration',
				items: { type: 'object' },
			},
			additionalFields: {
				type: 'object',
				description: "Additional fields that aren't part of standard fields",
				additionalProperties: true,
			},
		},
	}),
	shared_2e1d66df43: () => ({
		description:
			'Issue occurrence data for events in non-error issues, such as performance issues. Null otherwise',
		anyOf: [
			{
				type: 'object',
				description:
					'A metric issue occurrence. `evidenceData` describes the detector and query that fired.',
				required: [
					'assignee',
					'culprit',
					'detectionTime',
					'eventId',
					'evidenceData',
					'evidenceDisplay',
					'fingerprint',
					'id',
					'issueTitle',
					'level',
					'priority',
					'projectId',
					'resourceId',
					'subtitle',
					'type',
				],
				properties: {
					id: { type: 'string', description: 'ID of the occurrence' },
					projectId: { type: 'integer', description: 'ID of the project' },
					eventId: {
						type: 'string',
						description: 'ID of the event the occurrence belongs to',
					},
					fingerprint: {
						type: 'array',
						description: 'Fingerprint that groups the occurrence into an issue',
						items: { type: 'string' },
					},
					issueTitle: { type: 'string', description: 'Title of the issue' },
					subtitle: { type: 'string', description: 'Subtitle of the issue' },
					resourceId: {
						type: 'string',
						nullable: true,
						description:
							'ID of the resource the occurrence is about, such as a monitor. Null when not set',
					},
					evidenceDisplay: { $ref: 'shared_74130151e5' },
					detectionTime: {
						type: 'number',
						description:
							'When the problem was detected, as a Unix timestamp in seconds',
					},
					level: {
						type: 'string',
						nullable: true,
						description: 'Level of the occurrence, such as error or warning',
					},
					culprit: {
						type: 'string',
						nullable: true,
						description: 'Culprit of the occurrence',
					},
					assignee: {
						type: 'string',
						nullable: true,
						description:
							'Actor the issue is assigned to, such as user:1 or team:1',
					},
					priority: {
						type: 'integer',
						nullable: true,
						description:
							'Initial priority of the issue: 25 low, 50 medium or 75 high',
					},
					type: {
						type: 'integer',
						description: 'Group type ID of metric issues, always 8001',
						enum: [8001],
					},
					evidenceData: {
						type: 'object',
						description: 'Detector and query that created the occurrence',
						required: [
							'alertId',
							'conditions',
							'config',
							'dataPacketSourceId',
							'dataSources',
							'detectorId',
							'value',
						],
						properties: {
							detectorId: {
								type: 'integer',
								description: 'ID of the detector that created the occurrence',
							},
							alertId: {
								type: 'integer',
								nullable: true,
								description:
									"ID of the metric alert rule the detector replaces. Null when there's none",
							},
							value: {
								description:
									'Metric value that triggered the detector, or the anomaly detection result for dynamic detectors',
								anyOf: [
									{ type: 'number' },
									{
										type: 'object',
										required: [
											'sourceId',
											'subscriptionId',
											'timestamp',
											'value',
										],
										properties: {
											value: {
												type: 'number',
												description:
													'Metric value the anomaly detection model scored',
											},
											sourceId: {
												type: 'string',
												description:
													'ID of the data source that produced the value',
											},
											subscriptionId: {
												type: 'string',
												description:
													'ID of the query subscription that produced the value',
											},
											timestamp: {
												type: 'string',
												description: 'When the value was measured',
											},
										},
									},
									{ type: 'null' },
								],
							},
							dataPacketSourceId: {
								type: 'string',
								description: 'ID of the query subscription that sent the data',
							},
							conditions: {
								type: 'array',
								description: 'Conditions of the detector',
								items: {
									type: 'object',
									required: ['comparison', 'conditionResult', 'id', 'type'],
									properties: {
										id: {
											type: 'integer',
											description: 'ID of the detector condition',
										},
										type: {
											type: 'string',
											description:
												'Type of the condition, such as gt, lt or anomaly_detection',
										},
										comparison: {
											description:
												'Threshold the value is compared with, or the anomaly detection settings for an anomaly_detection condition',
											anyOf: [
												{ type: 'number' },
												{
													type: 'object',
													required: [
														'seasonality',
														'sensitivity',
														'thresholdType',
													],
													properties: {
														sensitivity: {
															type: 'string',
															description:
																'How sensitive the anomaly detection is',
															enum: ['low', 'medium', 'high'],
														},
														seasonality: {
															type: 'string',
															description:
																'Seasonality the anomaly detection model uses',
															enum: [
																'auto',
																'hourly',
																'daily',
																'weekly',
																'hourly_daily',
																'hourly_weekly',
																'hourly_daily_weekly',
																'daily_weekly',
															],
														},
														thresholdType: {
															type: 'integer',
															description:
																'Direction of anomalies to detect: 0 above, 1 below, 2 above and below',
															enum: [0, 1, 2],
														},
													},
												},
											],
										},
										conditionResult: {
											type: 'integer',
											description:
												'Priority the detector reports when the condition matches: 0 ok, 25 low, 50 medium or 75 high',
										},
									},
								},
							},
							config: {
								type: 'object',
								description: 'Configuration of the detector',
								required: ['detectionType'],
								properties: {
									detectionType: {
										type: 'string',
										description:
											'How the detector evaluates the metric: static thresholds, percent change or dynamic anomaly detection',
										enum: ['static', 'percent', 'dynamic'],
									},
									comparisonDelta: {
										type: 'integer',
										nullable: true,
										description:
											'Time window in seconds that a percent change detector compares with',
									},
								},
							},
							dataSources: {
								type: 'array',
								description: 'Data sources of the detector',
								items: {
									type: 'object',
									required: [
										'id',
										'organizationId',
										'queryObj',
										'sourceId',
										'type',
									],
									properties: {
										id: {
											type: 'string',
											description: 'ID of the data source',
										},
										organizationId: {
											type: 'string',
											description: 'ID of the organization',
										},
										type: {
											type: 'string',
											description:
												'Type of the data source, such as snuba_query_subscription',
										},
										sourceId: {
											type: 'string',
											description:
												'ID of the source object, such as the query subscription',
										},
										queryObj: {
											type: 'object',
											description: 'Query subscription the data source reads',
											required: ['id', 'snubaQuery', 'status', 'subscription'],
											properties: {
												id: {
													type: 'string',
													description: 'ID of the query subscription',
												},
												status: {
													type: 'integer',
													description:
														'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
												},
												subscription: {
													type: 'string',
													nullable: true,
													description:
														"ID of the subscription in Snuba. Null while it's being created",
												},
												snubaQuery: {
													type: 'object',
													description: 'Query the subscription runs',
													required: [
														'aggregate',
														'dataset',
														'environment',
														'eventTypes',
														'extrapolationMode',
														'id',
														'query',
														'timeWindow',
													],
													properties: {
														id: {
															type: 'string',
															description: 'ID of the query',
														},
														dataset: {
															type: 'string',
															description:
																'Dataset the query runs on, such as events or events_analytics_platform',
														},
														query: {
															type: 'string',
															description: 'Search query that filters the data',
														},
														aggregate: {
															type: 'string',
															description:
																'Aggregate function the query computes, such as count()',
														},
														timeWindow: {
															type: 'integer',
															description:
																'Time window of the query in seconds',
														},
														environment: {
															type: 'string',
															nullable: true,
															description:
																'Environment the query is limited to. Null for all environments',
														},
														eventTypes: {
															type: 'array',
															description:
																'Event types the query includes, such as error or transaction',
															items: { type: 'string' },
														},
														extrapolationMode: {
															type: 'string',
															nullable: true,
															description:
																'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
														},
													},
												},
											},
										},
									},
								},
							},
						},
					},
				},
			},
			{
				type: 'object',
				description:
					'An issue occurrence of any type. `evidenceData` keys are camelCase.',
				required: [
					'assignee',
					'culprit',
					'detectionTime',
					'eventId',
					'evidenceData',
					'evidenceDisplay',
					'fingerprint',
					'id',
					'issueTitle',
					'level',
					'priority',
					'projectId',
					'resourceId',
					'subtitle',
					'type',
				],
				properties: {
					id: { type: 'string', description: 'ID of the occurrence' },
					projectId: { type: 'integer', description: 'ID of the project' },
					eventId: {
						type: 'string',
						description: 'ID of the event the occurrence belongs to',
					},
					fingerprint: {
						type: 'array',
						description: 'Fingerprint that groups the occurrence into an issue',
						items: { type: 'string' },
					},
					issueTitle: { type: 'string', description: 'Title of the issue' },
					subtitle: { type: 'string', description: 'Subtitle of the issue' },
					resourceId: {
						type: 'string',
						nullable: true,
						description:
							'ID of the resource the occurrence is about, such as a monitor. Null when not set',
					},
					evidenceDisplay: { $ref: 'shared_74130151e5' },
					detectionTime: {
						type: 'number',
						description:
							'When the problem was detected, as a Unix timestamp in seconds',
					},
					level: {
						type: 'string',
						nullable: true,
						description: 'Level of the occurrence, such as error or warning',
					},
					culprit: {
						type: 'string',
						nullable: true,
						description: 'Culprit of the occurrence',
					},
					assignee: {
						type: 'string',
						nullable: true,
						description:
							'Actor the issue is assigned to, such as user:1 or team:1',
					},
					priority: {
						type: 'integer',
						nullable: true,
						description:
							'Initial priority of the issue: 25 low, 50 medium or 75 high',
					},
					type: {
						type: 'integer',
						description: 'Group type ID of the occurrence',
					},
					evidenceData: {
						type: 'object',
						description:
							'Data of the occurrence. Its keys depend on the group type',
						additionalProperties: {},
					},
				},
			},
			{ type: 'null' },
		],
	}),
	shared_3111ede174: () => ({
		type: 'object',
		required: ['nextCursor', 'hasMore'],
		'x-page': true,
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Pass as `cursor` to read the next page; null on the last page.',
			},
			hasMore: {
				type: 'boolean',
				description: 'True when Sentry has another page after this one.',
			},
		},
	}),
	shared_3262cddc7a: () => ({
		type: 'object',
		description: 'JSON form field returned by an issue integration.',
		required: ['label', 'name', 'type'],
		properties: {
			name: { type: 'string', description: 'Name of the form field' },
			label: { type: 'string', description: 'Label of the form field' },
			type: {
				type: 'string',
				description:
					'Type of the form field, such as string, text, select or boolean',
			},
			default: {
				description: 'Default value of the field',
				anyOf: [
					{ type: 'string' },
					{ type: 'integer' },
					{ type: 'boolean' },
					{ type: 'array', items: { type: 'string' } },
					{ type: 'null' },
				],
			},
			defaultValue: {
				description:
					'Default value of the field, for integrations that use this key',
				anyOf: [
					{ type: 'string' },
					{ type: 'integer' },
					{ type: 'boolean' },
					{ type: 'array', items: { type: 'string' } },
					{ type: 'null' },
				],
			},
			required: {
				type: 'boolean',
				description: 'Whether the field is required',
			},
			choices: {
				type: 'array',
				description: 'Options of a select field, as [value, label] pairs',
				items: {
					type: 'array',
					minLength: 2,
					maxLength: 2,
					items: { anyOf: [{ type: 'string' }, { type: 'integer' }] },
				},
			},
			url: {
				type: 'string',
				description: "URL that returns the field's options as the user types",
			},
			updatesForm: {
				type: 'boolean',
				description: 'Whether changing the field reloads the form',
			},
			multiple: {
				type: 'boolean',
				description: 'Whether the field accepts more than one value',
			},
			autosize: {
				type: 'boolean',
				description: 'Whether a text field grows with its content',
			},
			maxRows: {
				type: 'integer',
				description: 'Maximum number of rows of a text field',
			},
			maxLength: {
				type: 'integer',
				description: 'Maximum length of the value',
			},
			help: { type: 'string', description: 'Help text of the field' },
			placeholder: { type: 'string', description: 'Placeholder of the field' },
			prefetch: {
				type: 'boolean',
				description: "Whether the field's options load before the user types",
			},
			dependsOn: {
				type: 'array',
				description:
					"Names of the fields whose values the field's options depend on",
				items: { type: 'string' },
			},
		},
	}),
	shared_35c7bd391b: () => ({
		type: 'object',
		nullable: true,
		description:
			'Measurements recorded for the transaction, such as web vitals, keyed by name',
		additionalProperties: {
			type: 'object',
			required: ['value'],
			properties: {
				value: { type: 'number', description: 'Measurement value' },
				unit: {
					type: 'string',
					nullable: true,
					description: 'Unit of the measurement, such as millisecond',
				},
			},
		},
	}),
	shared_366eddfc4f: () => ({
		type: 'string',
		enum: [
			'accepted',
			'filtered',
			'rate_limited',
			'invalid',
			'abuse',
			'client_discard',
			'cardinality_limited',
		],
		minLength: 1,
		description:
			'See https://docs.sentry.io/product/stats/ for more information on outcome statuses. * `accepted` * `filtered` * `rate_limited` * `invalid` * `abuse` * `client_discard` * `cardinality_limited`',
	}),
	shared_378c7285c1: () => ({
		type: 'string',
		description: 'Event attribute to match, such as message or user.email',
		enum: [
			'message',
			'platform',
			'environment',
			'type',
			'error.handled',
			'error.unhandled',
			'error.main_thread',
			'exception.type',
			'exception.value',
			'user.id',
			'user.email',
			'user.username',
			'user.ip_address',
			'http.method',
			'http.url',
			'http.status_code',
			'sdk.name',
			'stacktrace.code',
			'stacktrace.module',
			'stacktrace.filename',
			'stacktrace.abs_path',
			'stacktrace.package',
			'unreal.crash_type',
			'app.in_foreground',
			'os.distribution_name',
			'os.distribution_version',
			'symbolicated_in_app',
			'ota_updates.channel',
			'ota_updates.runtime_version',
			'ota_updates.update_id',
		],
	}),
	shared_379483ba90: () => ({
		type: 'object',
		nullable: true,
		description:
			"The member's user. Null for invited members without an account, or if the user can't be found",
		required: [
			'avatarUrl',
			'dateJoined',
			'email',
			'emails',
			'experiments',
			'has2fa',
			'hasPasswordAuth',
			'id',
			'isActive',
			'isManaged',
			'isStaff',
			'isSuperuser',
			'isSuspended',
			'lastActive',
			'lastLogin',
			'name',
			'username',
		],
		properties: {
			identities: { $ref: 'shared_764260911b' },
			avatar: { $ref: 'shared_038aa9ad73' },
			authenticators: { $ref: 'shared_df4c1a5c20' },
			canReset2fa: {
				type: 'boolean',
				description:
					"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
			},
			id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
			name: {
				type: 'string',
				description:
					"Display name: the user's name, or their email or username if no name is set",
			},
			username: { type: 'string', description: 'Username' },
			email: { type: 'string', description: 'Primary email address' },
			avatarUrl: {
				type: 'string',
				description: 'Gravatar URL for the primary email address',
			},
			isActive: {
				type: 'boolean',
				description: 'Whether the account is active',
			},
			isSuspended: {
				type: 'boolean',
				description:
					"Whether the account is suspended. Suspended users can't sign in",
			},
			hasPasswordAuth: {
				type: 'boolean',
				description: 'Whether the user has a password set',
			},
			isManaged: {
				type: 'boolean',
				description:
					'Whether the account is managed, which stops the user from changing their username, password and similar details',
			},
			dateJoined: {
				type: 'string',
				description: 'When the account was created',
			},
			lastLogin: {
				type: 'string',
				nullable: true,
				description: 'When the user last signed in, or null',
			},
			has2fa: {
				type: 'boolean',
				description: 'Whether the user has two-factor authentication enabled',
			},
			lastActive: {
				type: 'string',
				nullable: true,
				description: 'When the user was last active, or null',
			},
			isSuperuser: {
				type: 'boolean',
				description: 'Whether the user is a superuser',
			},
			isStaff: {
				type: 'boolean',
				description: 'Whether the user has staff status',
			},
			experiments: {
				type: 'object',
				description: 'Deprecated. Always an empty object',
				additionalProperties: { type: 'string' },
			},
			emails: { $ref: 'shared_3a50c791f6' },
		},
	}),
	shared_391db9c562: () => ({
		type: 'array',
		description: 'Dynamic form fields from customer configuration',
		items: {
			type: 'object',
			description:
				"A field of the ticket form, as the integration's issue config defines it",
			properties: {
				name: { type: 'string', description: 'Name of the field' },
				label: { type: 'string', description: 'Label of the field' },
				type: {
					type: 'string',
					description: 'Type of the field, such as select or text',
				},
			},
		},
	}),
	shared_3966510f6f: () => ({
		type: 'object',
		description: 'Issue metadata',
		properties: {
			title: {
				type: 'string',
				description: 'Title of default and issue platform events',
			},
			value: {
				type: 'string',
				description: 'Exception value, or the subtitle of an issue',
			},
			type: { type: 'string', description: 'Exception type of error events' },
			synthetic: {
				type: 'boolean',
				description:
					'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
			},
			filename: {
				type: 'string',
				description: 'File of the frame where the error happened',
			},
			function: {
				type: 'string',
				description: 'Function of the frame where the error happened',
			},
			message: {
				type: 'string',
				description: 'Message of default, security and feedback events',
			},
			uri: { type: 'string', description: 'URI that a CSP report blocked' },
			directive: {
				type: 'string',
				description: 'CSP directive that was violated',
			},
			origin: {
				type: 'string',
				description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
			},
			name: {
				type: 'string',
				description: 'Name of the person who sent user feedback',
			},
			contact_email: {
				type: 'string',
				description: 'Email of the person who sent user feedback',
			},
			source: {
				type: 'string',
				description: 'Where user feedback came from, such as a widget',
			},
			in_app_frame_mix: {
				type: 'string',
				description:
					'Whether the stacktrace has in-app frames, system frames or both',
			},
			stripped_crash: {
				type: 'boolean',
				description:
					'Whether a crash report was dropped because the issue already stores the most allowed',
			},
			sdk: {
				type: 'object',
				description: "SDK of the issue's first event",
				required: ['name', 'name_normalized'],
				properties: {
					name: { type: 'string', description: 'Name of the SDK, or unknown' },
					name_normalized: {
						type: 'string',
						description: 'Name of the SDK, normalized for grouping',
					},
				},
			},
			severity: {
				type: 'number',
				description: "Severity score of the issue's first event",
			},
			severity_reason: {
				type: 'string',
				description: 'Why the severity score is what it is',
			},
			initial_priority: {
				type: 'integer',
				description: 'Priority the issue was created with',
			},
		},
	}),
	shared_3a50c791f6: () => ({
		type: 'array',
		description:
			'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
		items: {
			type: 'object',
			required: ['email', 'id', 'is_verified'],
			properties: {
				id: { type: 'string', description: 'Email ID' },
				email: { type: 'string', description: 'Email address' },
				is_verified: {
					type: 'boolean',
					description: 'Whether the email address is verified',
				},
			},
		},
	}),
	shared_3c90cceb49: () => ({
		type: 'object',
		required: [
			'avatarUrl',
			'dateJoined',
			'email',
			'emails',
			'experiments',
			'has2fa',
			'hasPasswordAuth',
			'id',
			'isActive',
			'isManaged',
			'isStaff',
			'isSuperuser',
			'isSuspended',
			'lastActive',
			'lastLogin',
			'name',
			'username',
		],
		properties: {
			identities: { $ref: 'shared_764260911b' },
			avatar: { $ref: 'shared_038aa9ad73' },
			authenticators: { $ref: 'shared_df4c1a5c20' },
			canReset2fa: {
				type: 'boolean',
				description:
					"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
			},
			id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
			name: {
				type: 'string',
				description:
					"Display name: the user's name, or their email or username if no name is set",
			},
			username: { type: 'string', description: 'Username' },
			email: { type: 'string', description: 'Primary email address' },
			avatarUrl: {
				type: 'string',
				description: 'Gravatar URL for the primary email address',
			},
			isActive: {
				type: 'boolean',
				description: 'Whether the account is active',
			},
			isSuspended: {
				type: 'boolean',
				description:
					"Whether the account is suspended. Suspended users can't sign in",
			},
			hasPasswordAuth: {
				type: 'boolean',
				description: 'Whether the user has a password set',
			},
			isManaged: {
				type: 'boolean',
				description:
					'Whether the account is managed, which stops the user from changing their username, password and similar details',
			},
			dateJoined: {
				type: 'string',
				description: 'When the account was created',
			},
			lastLogin: {
				type: 'string',
				nullable: true,
				description: 'When the user last signed in, or null',
			},
			has2fa: {
				type: 'boolean',
				description: 'Whether the user has two-factor authentication enabled',
			},
			lastActive: {
				type: 'string',
				nullable: true,
				description: 'When the user was last active, or null',
			},
			isSuperuser: {
				type: 'boolean',
				description: 'Whether the user is a superuser',
			},
			isStaff: {
				type: 'boolean',
				description: 'Whether the user has staff status',
			},
			experiments: {
				type: 'object',
				description: 'Deprecated. Always an empty object',
				additionalProperties: { type: 'string' },
			},
			emails: { $ref: 'shared_3a50c791f6' },
		},
	}),
	shared_402247f6c0: () => ({
		type: 'integer',
		description:
			'ID of the integration used as the notification service. See List Integrations (https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/) to retrieve a full list of integrations. Required if **service_type** is `slack`, `pagerduty` or `opsgenie`.',
	}),
	shared_40df67cc8a: () => ({
		anyOf: [
			{
				type: 'array',
				items: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
			},
			{ anyOf: [{ type: 'integer' }, { type: 'string' }] },
		],
		description:
			'The IDs or slugs of projects to filter by. Project slugs are unique within each organization. Omit this parameter to include all accessible projects. `-1` is also accepted to include all accessible projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=android&project=javascript-react` - `/?project=-1`',
	}),
	shared_41a17f6b17: () => ({
		type: 'array',
		items: { $ref: 'shared_7e62e6d99f' },
	}),
	shared_43cae37086: () => ({
		type: 'string',
		nullable: true,
		description:
			'Dataset the widget queries, such as error-events, spans, logs or issue. * `discover` * `issue` * `metrics` * `error-events` * `transaction-like` * `spans` * `logs` * `tracemetrics` * `preprod-app-size`',
		enum: [
			'discover',
			'issue',
			'metrics',
			'error-events',
			'transaction-like',
			'spans',
			'logs',
			'tracemetrics',
			'preprod-app-size',
			null,
		],
	}),
	shared_4484a02a2d: () => ({
		type: 'object',
		required: ['interval', 'value', 'comparisonInterval'],
		additionalProperties: false,
		properties: {
			interval: {
				type: 'string',
				enum: ['1m', '5m', '15m', '1h', '1d', '1w', '30d'],
			},
			value: { type: 'integer', minimum: 0 },
			comparisonInterval: {
				type: 'string',
				enum: ['5m', '15m', '1h', '1d', '1w', '30d'],
			},
			filters: { $ref: 'shared_41a17f6b17' },
		},
	}),
	shared_450e6fd42e: () => ({
		type: 'string',
		description:
			"The source's S3 region (https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others. * `us-east-2` - US East (Ohio) * `us-east-1` - US East (N. Virginia) * `us-west-1` - US West (N. California) * `us-west-2` - US West (Oregon) * `ap-east-1` - Asia Pacific (Hong Kong) * `ap-south-1` - Asia Pacific (Mumbai) * `ap-northeast-2` - Asia Pacific (Seoul) *...",
		enum: [
			'us-east-2',
			'us-east-1',
			'us-west-1',
			'us-west-2',
			'ap-east-1',
			'ap-south-1',
			'ap-northeast-2',
			'ap-southeast-1',
			'ap-southeast-2',
			'ap-northeast-1',
			'ca-central-1',
			'cn-north-1',
			'cn-northwest-1',
			'eu-central-1',
			'eu-west-1',
			'eu-west-2',
			'eu-west-3',
			'eu-north-1',
			'sa-east-1',
			'us-gov-east-1',
			'us-gov-west-1',
		],
	}),
	shared_45cb9a40be: () => ({
		type: 'object',
		description:
			"Schemas of the object's properties, by property name. false forbids the property",
		additionalProperties: {
			anyOf: [
				{
					type: 'object',
					description:
						"Same as the JsonSchemaDocument this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{ type: 'boolean' },
			],
		},
	}),
	shared_47ba6b90bc: () => ({
		type: 'array',
		description: 'Ownership rules, in order',
		items: {
			type: 'object',
			required: ['matcher', 'owners'],
			properties: {
				matcher: {
					type: 'object',
					description: 'What the rule matches',
					required: ['pattern', 'type'],
					properties: {
						type: {
							type: 'string',
							description:
								'What the rule matches on, path, module, url, codeowners or tags.',
						},
						pattern: {
							type: 'string',
							description: 'Pattern the value is matched against',
						},
					},
				},
				owners: {
					type: 'array',
					description: 'Owners the rule assigns',
					items: {
						type: 'object',
						description:
							'Owner as it appears in the API response (after identifier->name rename).',
						required: ['name', 'type'],
						properties: {
							type: {
								type: 'string',
								description: 'Whether the owner is a user or a team',
							},
							name: {
								type: 'string',
								description: 'Email of the user, or slug of the team',
							},
							id: {
								type: 'string',
								description:
									'ID of the user or team. Only set when the owner was resolved',
							},
						},
					},
				},
			},
		},
	}),
	shared_4cad3dfdf1: () => ({
		type: 'object',
		required: ['dateCreated', 'events', 'id', 'secret', 'status', 'url'],
		properties: {
			dateCreated: {
				type: 'string',
				description: 'When the service hook was created (ISO 8601).',
			},
			events: {
				type: 'array',
				description:
					'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
				items: { type: 'string' },
			},
			id: { type: 'string', description: 'The ID of the service hook.' },
			secret: {
				type: 'string',
				description:
					'The secret used to sign the requests that Sentry sends to the hook URL.',
			},
			status: {
				type: 'string',
				description:
					'The status of the service hook, such as `active` or `disabled`.',
			},
			url: {
				type: 'string',
				description: 'The URL that receives the service hook requests.',
			},
		},
	}),
	shared_4d897727a6: () => ({
		type: 'object',
		description: 'User metadata',
		properties: {
			id: { type: 'string', nullable: true, description: 'ID of the user' },
			username: {
				type: 'string',
				nullable: true,
				description: 'Username of the user',
			},
			email: {
				type: 'string',
				nullable: true,
				description: 'Email address of the user',
			},
			ip: {
				type: 'string',
				nullable: true,
				description: 'IP address of the user',
			},
			display_name: {
				type: 'string',
				nullable: true,
				description:
					'Name to display for the user: the username, email, ID or IP address, whichever is set first',
			},
			geo: {
				type: 'object',
				description: 'Geographic location of the user',
				properties: {
					city: {
						type: 'string',
						nullable: true,
						description: 'City of the user',
					},
					country_code: {
						type: 'string',
						nullable: true,
						description: 'Country code of the user',
					},
					region: {
						type: 'string',
						nullable: true,
						description: 'Region of the user',
					},
					subdivision: {
						type: 'string',
						nullable: true,
						description:
							"Subdivision of the user's country, such as a state or province",
					},
				},
			},
		},
	}),
	shared_5390bc8ce6: () => ({
		type: 'array',
		description: 'Fields that the user must fill in',
		minItems: 1,
		items: { $ref: 'shared_1d463371bb' },
	}),
	shared_545dc37c09: () => ({
		type: 'object',
		required: ['type', 'id', 'url', 'layout'],
		additionalProperties: false,
		properties: {
			type: {
				type: 'string',
				description: 'The source type, always `http`.',
				enum: ['http'],
			},
			url: {
				type: 'string',
				description: 'The base URL of the symbol server.',
			},
			username: {
				type: 'string',
				description:
					'The user name for HTTP basic authentication with the symbol server.',
			},
			password: {
				type: 'object',
				description: 'A secret that is set. Its value is never returned.',
				properties: {
					'hidden-secret': {
						type: 'boolean',
						description:
							'Always `true`. Marks a stored secret whose value is hidden.',
						enum: [true],
					},
				},
			},
			id: {
				type: 'string',
				description: 'The ID of the source.',
				minLength: 1,
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the source.',
			},
			layout: { $ref: 'shared_f9f196c725' },
			filters: { $ref: 'shared_d9b9d1804e' },
			is_public: {
				type: 'boolean',
				description: 'Whether the source is a public symbol server.',
			},
			has_index: {
				type: 'boolean',
				description:
					'Whether the source provides an index of its debug files to Symbolicator.',
			},
			platforms: {
				type: 'array',
				description:
					'The platforms an organization needs access to before the source is used.',
				items: { type: 'string' },
			},
		},
	}),
	shared_54712c3e7d: () => ({
		type: 'object',
		description: 'The configuration schema for a on-call Action',
		required: ['targetIdentifier', 'targetType'],
		additionalProperties: false,
		properties: {
			targetIdentifier: { type: 'string' },
			targetDisplay: { type: 'string', nullable: true },
			targetType: { type: 'string', enum: ['specific'] },
		},
	}),
	shared_54c8f209e3: () => ({
		type: 'array',
		description:
			'The data sources for the metric monitor to use based on what you want to measure. The schema of each data source lists the `aggregate` values that its `dataset` and `eventTypes` accept. `timeWindow` is measured in seconds. Cron Monitors use schedules instead of this field. Legacy metric alert rules expressed this value in minutes, so multiply a legacy value by 60 when migrating it to a...',
		items: {
			oneOf: [
				{
					type: 'object',
					description: 'Counts error events or the users they affect.',
					required: [
						'dataset',
						'query',
						'aggregate',
						'time_window',
						'environment',
						'event_types',
					],
					properties: {
						query_type: { type: 'integer', enum: [0] },
						dataset: { type: 'string', enum: ['events'] },
						query: {
							type: 'string',
							description:
								'A search query to filter the events, such as `is:unresolved`.',
						},
						aggregate: {
							type: 'string',
							enum: [
								'count()',
								'count_unique(user)',
								'count_unique(dist)',
								'count_unique(release)',
								'count_unique(tags[sentry:user])',
								'count_unique(tags[sentry:dist])',
								'count_unique(tags[sentry:release])',
							],
						},
						time_window: {
							type: 'integer',
							description: 'The time window to aggregate over, in seconds.',
						},
						environment: { type: 'string', nullable: true },
						event_types: {
							type: 'array',
							minItems: 1,
							maxItems: 2,
							items: { type: 'string', enum: ['error', 'default'] },
						},
						extrapolation_mode: { type: 'string', nullable: true },
					},
				},
				{
					type: 'object',
					description:
						'Aggregates span attributes, such as `p95(span.duration)`. To query transaction spans, add `is_transaction:true` to `query`.',
					required: [
						'dataset',
						'query',
						'aggregate',
						'time_window',
						'environment',
						'event_types',
					],
					properties: {
						query_type: { type: 'integer', enum: [1] },
						dataset: { type: 'string', enum: ['events_analytics_platform'] },
						query: {
							type: 'string',
							description:
								'A search query to filter the events, such as `is:unresolved`.',
						},
						aggregate: {
							type: 'string',
							pattern:
								'^(?:count|count_unique|avg|p50|p75|p90|p95|p99|p100|max|min|sum|epm|failure_count|failure_rate|eps|apdex|user_misery|performance_score|opportunity_score)\\(.*\\)$',
						},
						time_window: {
							type: 'integer',
							description: 'The time window to aggregate over, in seconds.',
						},
						environment: { type: 'string', nullable: true },
						event_types: {
							type: 'array',
							minItems: 1,
							maxItems: 1,
							items: { type: 'string', enum: ['trace_item_span'] },
						},
						extrapolation_mode: { type: 'string', nullable: true },
					},
				},
				{
					type: 'object',
					description: 'Aggregates log attributes, such as `count(message)`.',
					required: [
						'dataset',
						'query',
						'aggregate',
						'time_window',
						'environment',
						'event_types',
					],
					properties: {
						query_type: { type: 'integer', enum: [1] },
						dataset: { type: 'string', enum: ['events_analytics_platform'] },
						query: {
							type: 'string',
							description:
								'A search query to filter the events, such as `is:unresolved`.',
						},
						aggregate: {
							type: 'string',
							pattern:
								'^(?:count|count_unique|avg|p50|p75|p90|p95|p99|max|min|sum)\\(.*\\)$',
						},
						time_window: {
							type: 'integer',
							description: 'The time window to aggregate over, in seconds.',
						},
						environment: { type: 'string', nullable: true },
						event_types: {
							type: 'array',
							minItems: 1,
							maxItems: 1,
							items: { type: 'string', enum: ['trace_item_log'] },
						},
						extrapolation_mode: { type: 'string', nullable: true },
					},
				},
				{
					type: 'object',
					description:
						'Aggregates an application metric. The function arguments name the metric, its type, and its unit, such as `per_second(value,metric_name,counter,-)`. An `equation|` prefix combines several aggregates.',
					required: [
						'dataset',
						'query',
						'aggregate',
						'time_window',
						'environment',
						'event_types',
					],
					properties: {
						query_type: { type: 'integer', enum: [1] },
						dataset: { type: 'string', enum: ['events_analytics_platform'] },
						query: {
							type: 'string',
							description:
								'A search query to filter the events, such as `is:unresolved`.',
						},
						aggregate: {
							type: 'string',
							pattern:
								'^(?:(?:avg|avg_if|count|count_if|count_unique|count_unique_if|max|max_if|min|min_if|opportunity_score|p50|p50_if|p75|p75_if|p90|p90_if|p95|p95_if|p99|p99_if|per_minute|per_minute_if|per_second|per_second_if|performance_score|sum|sum_if)\\(.*\\)|equation\\|.+)$',
						},
						time_window: {
							type: 'integer',
							description: 'The time window to aggregate over, in seconds.',
						},
						environment: { type: 'string', nullable: true },
						event_types: {
							type: 'array',
							minItems: 1,
							maxItems: 1,
							items: { type: 'string', enum: ['trace_item_metric'] },
						},
						extrapolation_mode: { type: 'string', nullable: true },
					},
				},
				{
					type: 'object',
					description:
						'Measures the percentage of crashed sessions or users, such as `percentage(sessions_crashed, sessions) AS _crash_rate_alert_aggregate`.',
					required: [
						'dataset',
						'query',
						'aggregate',
						'time_window',
						'environment',
						'event_types',
					],
					properties: {
						query_type: { type: 'integer', enum: [2] },
						dataset: { type: 'string', enum: ['metrics'] },
						query: {
							type: 'string',
							description:
								'A search query to filter the events, such as `is:unresolved`.',
						},
						aggregate: {
							type: 'string',
							pattern:
								'^percentage\\([ ]*(sessions_crashed|users_crashed)[ ]*,[ ]*(sessions|users)[ ]*\\)',
						},
						time_window: {
							type: 'integer',
							description: 'The time window to aggregate over, in seconds.',
						},
						environment: { type: 'string', nullable: true },
						event_types: {
							type: 'array',
							description: 'Ignored for this dataset. Send an empty list.',
							items: { type: 'string' },
						},
						extrapolation_mode: { type: 'string', nullable: true },
					},
				},
			],
		},
	}),
	shared_55e473d73a: () => ({
		type: 'string',
		minLength: 1,
		description:
			'This is the resolution of the time series, given in the same format as `statsPeriod`. The default resolution is `1h` and the minimum resolution is currently restricted to `1h` as well. Intervals larger than `1d` are not supported, and the interval has to cleanly divide one day.',
	}),
	shared_5949bcd822: () => ({
		type: 'array',
		description: 'Suggestions that become possible after this one is applied',
		items: {
			anyOf: [
				{
					type: 'object',
					required: ['enables', 'integrationName', 'integrationUrl', 'type'],
					properties: {
						type: {
							type: 'string',
							description: 'Kind of suggestion',
							enum: ['enableIntegration'],
						},
						integrationName: {
							type: 'string',
							description: 'Name of the SDK integration to enable',
						},
						integrationUrl: {
							type: 'string',
							description: 'Documentation URL of the integration',
						},
						enables: { $ref: 'shared_1eff81e1ed' },
					},
				},
				{
					type: 'object',
					description:
						"Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{
					type: 'object',
					description:
						"Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
			],
		},
	}),
	shared_5b40953027: () => ({
		type: 'object',
		properties: {
			base_image: {
				type: 'object',
				description: 'Image from the base snapshot',
				properties: {
					key: { type: 'string', description: 'Content hash of the image' },
					display_name: {
						type: 'string',
						nullable: true,
						description: 'Display name of the image',
					},
					group: {
						type: 'string',
						nullable: true,
						description: 'Group the image belongs to',
					},
					image_file_name: {
						type: 'string',
						description:
							'File name of the image, which identifies it within the snapshot',
					},
					width: {
						type: 'integer',
						description: 'Width of the image in pixels',
					},
					height: {
						type: 'integer',
						description: 'Height of the image in pixels',
					},
					canvas_theme: {
						type: 'string',
						nullable: true,
						description: 'Theme the image was rendered with: light or dark',
						enum: ['light', 'dark', null],
					},
				},
			},
			head_image: {
				type: 'object',
				description: 'Image from the head snapshot',
				properties: {
					key: { type: 'string', description: 'Content hash of the image' },
					display_name: {
						type: 'string',
						nullable: true,
						description: 'Display name of the image',
					},
					group: {
						type: 'string',
						nullable: true,
						description: 'Group the image belongs to',
					},
					image_file_name: {
						type: 'string',
						description:
							'File name of the image, which identifies it within the snapshot',
					},
					width: {
						type: 'integer',
						description: 'Width of the image in pixels',
					},
					height: {
						type: 'integer',
						description: 'Height of the image in pixels',
					},
					canvas_theme: {
						type: 'string',
						nullable: true,
						description: 'Theme the image was rendered with: light or dark',
						enum: ['light', 'dark', null],
					},
				},
			},
			diff_image_key: {
				type: 'string',
				nullable: true,
				description:
					'ID of the diff mask image highlighting changed pixels. Only set for changed images',
			},
			diff: {
				type: 'number',
				nullable: true,
				description:
					'Fraction of pixels that changed, from 0 to 1. Only set for changed images',
			},
		},
	}),
	shared_5b5ae60a9c: () => ({
		type: 'object',
		nullable: true,
		description: 'User context of the event',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description: 'ID the SDK sent for the user',
			},
			email: {
				type: 'string',
				nullable: true,
				description: 'Email address of the user',
			},
			username: {
				type: 'string',
				nullable: true,
				description: 'Username of the user',
			},
			ip_address: {
				type: 'string',
				nullable: true,
				description: 'IP address of the user',
			},
			name: { type: 'string', nullable: true, description: 'Name of the user' },
			geo: {
				type: 'object',
				nullable: true,
				description:
					'Location of the user, with keys such as country_code, city and region',
				additionalProperties: { type: 'string' },
			},
			data: {
				type: 'object',
				nullable: true,
				description: 'Extra data the SDK sent about the user',
				additionalProperties: {},
			},
		},
	}),
	shared_6027ce1fd3: () => ({
		type: 'object',
		nullable: true,
		description: 'Files that are duplicated',
		required: ['groups', 'totalSavings'],
		properties: {
			totalSavings: {
				type: 'integer',
				description: 'Potential savings of the insight in bytes',
			},
			groups: {
				type: 'array',
				description: 'Groups of files the insight applies to',
				items: { $ref: 'shared_e19c92006f' },
			},
		},
	}),
	shared_60ff3759e7: () => ({
		type: 'array',
		description: 'Groups of files the insight applies to',
		items: { $ref: 'shared_e19c92006f' },
	}),
	shared_65de3a3291: () => ({
		type: 'string',
		description:
			'How the widget is displayed, such as line, area, bar, table or big_number. * `line` * `area` * `bar` * `table` * `big_number` * `details` * `categorical_bar` * `wheel` * `rage_and_dead_clicks` * `server_tree` * `text` * `agents_traces_table` * `heatmap`',
		enum: [
			'line',
			'area',
			'bar',
			'table',
			'big_number',
			'details',
			'categorical_bar',
			'wheel',
			'rage_and_dead_clicks',
			'server_tree',
			'text',
			'agents_traces_table',
			'heatmap',
		],
	}),
	shared_669a5978b2: () => ({
		description: 'A operand for comparison against HTTP header keys and values',
		anyOf: [
			{
				type: 'object',
				description: 'A glob pattern for matching',
				properties: {
					header_op: {
						type: 'string',
						description: 'Kind of operand, always glob',
						enum: ['glob'],
					},
					pattern: {
						type: 'object',
						description: 'The actual glob pattern, as a string',
						properties: {
							value: { type: 'string', description: 'Glob pattern' },
						},
					},
				},
			},
			{
				type: 'object',
				description: 'A literal value for comparison',
				properties: {
					header_op: {
						type: 'string',
						description: 'Kind of operand, always literal',
						enum: ['literal'],
					},
					value: {
						type: 'string',
						description: 'Value to compare the header key or value against',
					},
				},
			},
			{
				type: 'object',
				description: 'A none operand for the comparison',
				properties: {
					header_op: {
						type: 'string',
						description: 'Kind of operand, always none',
						enum: ['none'],
					},
				},
			},
		],
	}),
	shared_682f4a17ad: () => ({
		type: 'array',
		description: 'Avatars of the custom integration',
		items: {
			type: 'object',
			required: ['avatarType', 'avatarUrl', 'avatarUuid', 'color', 'photoType'],
			properties: {
				avatarType: {
					type: 'string',
					description: 'Avatar type: `default` or `upload`',
				},
				avatarUuid: {
					type: 'string',
					description:
						'Unique identifier of the uploaded avatar file, or an empty string if none is set',
				},
				avatarUrl: {
					type: 'string',
					description: 'Absolute URL of the avatar image',
				},
				color: {
					type: 'boolean',
					description:
						'Whether this is the color logo (`true`) or the simple icon (`false`)',
				},
				photoType: {
					type: 'string',
					description:
						'Kind of image: `logo` for the color logo or `icon` for the simple icon',
				},
			},
		},
	}),
	shared_6ad4fd791b: () => ({
		type: 'object',
		required: [
			'culprit',
			'description',
			'event_id',
			'event_type',
			'issue_id',
			'issue_type',
			'level',
			'project_id',
			'project_slug',
			'short_id',
			'start_timestamp',
			'transaction',
		],
		properties: {
			description: {
				type: 'string',
				description:
					'Description of the item: the span description, the issue title or the error message',
			},
			event_id: { type: 'string', description: 'ID of the item' },
			project_id: {
				type: 'integer',
				description: 'ID of the project the item belongs to',
			},
			project_slug: {
				type: 'string',
				description: 'Slug of the project the item belongs to',
			},
			transaction: {
				type: 'string',
				description: 'Name of the transaction the item belongs to',
			},
			event_type: {
				type: 'string',
				description: 'Kind of issue item: error or occurrence',
				enum: ['error', 'occurrence'],
			},
			issue_id: { type: 'integer', description: 'ID of the issue' },
			level: {
				type: 'string',
				description: 'Level of the issue, such as error or warning',
			},
			start_timestamp: {
				type: 'number',
				description:
					'When the error or occurrence started, as a Unix timestamp in seconds',
			},
			end_timestamp: {
				type: 'number',
				description:
					'When the occurrence ended, as a Unix timestamp in seconds. Only set for occurrences',
			},
			culprit: {
				type: 'string',
				nullable: true,
				description: 'Function or module where the issue occurs',
			},
			short_id: {
				type: 'string',
				nullable: true,
				description: 'Short ID of the issue, such as PROJECT-1A',
			},
			issue_type: { type: 'integer', description: 'Numeric issue type ID' },
		},
	}),
	shared_6aeab0e587: () => ({
		type: 'string',
		description:
			'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for. * `all` * `error` * `log` * `metric` * `span`',
		enum: ['all', 'error', 'log', 'metric', 'span'],
	}),
	shared_6b9c87ff9a: () => ({
		type: 'object',
		description: 'Repository the commit belongs to',
		required: ['dateCreated', 'id', 'name'],
		properties: {
			url: {
				type: 'string',
				nullable: true,
				description: 'URL of the repository',
			},
			provider: {
				type: 'object',
				description: 'Provider of the repository, with its id and name',
				additionalProperties: { type: 'string' },
			},
			status: {
				type: 'string',
				description: 'Status of the repository',
				enum: [
					'active',
					'disabled',
					'pending_deletion',
					'deletion_in_progress',
				],
			},
			integrationId: {
				type: 'string',
				nullable: true,
				description:
					"ID of the repository's integration. Null for repositories added without an integration",
			},
			externalSlug: {
				type: 'string',
				nullable: true,
				description:
					'Identifier of the repository in the provider, such as owner/name',
			},
			externalId: {
				type: 'string',
				nullable: true,
				description: 'ID of the repository in the provider',
			},
			settings: { $ref: 'shared_a8f931f5c9' },
			id: { type: 'string', description: 'ID of the repository' },
			name: {
				type: 'string',
				description: 'Name of the repository, such as owner/name',
			},
			dateCreated: {
				type: 'string',
				description: 'When the repository was added to Sentry (ISO 8601)',
			},
		},
	}),
	shared_6e1611b6f7: () => ({
		type: 'object',
		description:
			'Allows parameters to be defined in snake case, but passed as camel case. Errors are output in camel case.',
		required: ['conditions', 'logicType'],
		properties: {
			id: { type: 'integer' },
			logicType: {
				type: 'string',
				description: '* `any` * `any-short` * `all` * `none`',
				enum: ['any', 'any-short', 'all', 'none'],
			},
			conditions: { $ref: 'shared_dd5cd5e731' },
		},
	}),
	shared_6f71cccb7d: () => ({
		type: 'array',
		description: 'Actions to fire when the conditions pass',
		items: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'ID of the action' },
				type: {
					type: 'string',
					description: 'Type of the action',
					enum: [
						'slack',
						'slack_staging',
						'msteams',
						'discord',
						'pagerduty',
						'opsgenie',
						'github',
						'github_enterprise',
						'jira',
						'jira_server',
						'vsts',
						'email',
						'sentry_app',
						'plugin',
						'webhook',
						'seer_workflow',
					],
				},
				integrationId: {
					type: 'string',
					nullable: true,
					description:
						'ID of the integration the action uses. Null for actions without one',
				},
				data: {
					description: 'Extra data for the action, which depends on its type',
					anyOf: [
						{
							type: 'object',
							description: 'Schema for Discord action data blob',
							additionalProperties: false,
							properties: {
								tags: {
									type: 'string',
									description: 'Tags to add to the message',
								},
							},
						},
						{
							type: 'object',
							additionalProperties: false,
							properties: {
								fallthroughType: {
									type: 'string',
									description:
										'The fallthrough type for issue owners email notifications',
									enum: ['AllMembers', 'ActiveMembers', 'NoOne'],
								},
							},
						},
						{
							type: 'object',
							description: 'Schema for GitHub ticket creation action data blob',
							required: ['additionalFields'],
							additionalProperties: false,
							properties: {
								dynamicFormFields: { $ref: 'shared_391db9c562' },
								additionalFields: {
									type: 'object',
									description:
										"Additional fields that aren't part of standard fields",
									required: ['repo'],
									additionalProperties: true,
									properties: {
										repo: {
											type: 'string',
											description:
												'Repository to create the issue in, as owner/name',
										},
										labels: {
											type: 'array',
											nullable: true,
											description: 'Labels to add to the issue',
											items: { type: 'string' },
										},
										assignee: {
											type: 'string',
											nullable: true,
											description: 'User to assign the issue to',
										},
									},
								},
							},
						},
						{
							type: 'object',
							description: 'Schema for ticket creation action data blob',
							additionalProperties: false,
							properties: {
								dynamicFormFields: { $ref: 'shared_391db9c562' },
								additionalFields: {
									type: 'object',
									description:
										"Additional fields that aren't part of standard fields",
									additionalProperties: {
										description:
											'Value of the ticket form field with this name',
										anyOf: [
											{ type: 'string', nullable: true },
											{ type: 'number' },
											{ type: 'boolean' },
											{
												type: 'array',
												items: {
													anyOf: [{ type: 'string' }, { type: 'number' }],
												},
											},
										],
									},
								},
							},
						},
						{
							type: 'object',
							description: 'Schema for MSTeams action data blob',
							additionalProperties: false,
							properties: {},
						},
						{
							type: 'object',
							additionalProperties: false,
							properties: {
								priority: {
									type: 'string',
									description: 'The priority of the opsgenie action',
									enum: ['P1', 'P2', 'P3', 'P4', 'P5'],
								},
							},
						},
						{
							type: 'object',
							additionalProperties: false,
							properties: {
								priority: {
									type: 'string',
									description: 'The priority of the pagerduty action',
									enum: ['default', 'critical', 'warning', 'error', 'info'],
								},
							},
						},
						{
							type: 'object',
							description:
								'Settings of the legacy alert rule action the action was migrated from',
							additionalProperties: { type: 'string' },
						},
						{ type: 'object', additionalProperties: false, properties: {} },
						{
							type: 'object',
							description: 'The data schema for a Sentry App Action',
							additionalProperties: false,
							properties: {
								settings: {
									type: 'array',
									description:
										"Values of the Sentry App's alert rule settings form, each with a name and value",
								},
							},
						},
						{
							type: 'object',
							description: 'Schema for Slack action data blob',
							additionalProperties: false,
							properties: {
								tags: {
									type: 'string',
									description: 'Tags to add to the message',
								},
								notes: {
									type: 'string',
									description: 'Notes to add to the message',
								},
							},
						},
					],
				},
				config: {
					description:
						'Configuration of the action, such as targetType and targetIdentifier',
					anyOf: [
						{
							type: 'object',
							description: 'The configuration schema for a Discord Action',
							required: ['targetIdentifier', 'targetType'],
							additionalProperties: false,
							properties: {
								targetIdentifier: {
									type: 'string',
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: {
									type: 'string',
									nullable: true,
									description:
										'Display name of the target, such as a channel name',
								},
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['specific'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for an email Action',
							required: ['targetType'],
							additionalProperties: false,
							properties: {
								targetIdentifier: {
									type: 'string',
									nullable: true,
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: { type: 'null' },
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['user', 'team', 'issue_owners'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for a Ticketing Action',
							properties: {
								targetIdentifier: { type: 'null' },
								targetDisplay: { type: 'null' },
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['specific'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for a Messaging Action',
							required: ['targetDisplay', 'targetType'],
							additionalProperties: false,
							properties: {
								targetIdentifier: {
									type: 'string',
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: {
									type: 'string',
									description:
										'Display name of the target, such as a channel name',
								},
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['specific'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for a on-call Action',
							required: ['targetIdentifier', 'targetType'],
							additionalProperties: false,
							properties: {
								targetIdentifier: {
									type: 'string',
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: {
									type: 'string',
									nullable: true,
									description:
										'Display name of the target, such as a channel name',
								},
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['specific'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for Plugin Actions',
							properties: {
								targetIdentifier: {
									type: 'string',
									nullable: true,
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: {
									type: 'string',
									nullable: true,
									description:
										'Display name of the target, such as a channel name',
								},
								targetType: { type: 'null' },
							},
						},
						{ type: 'object', additionalProperties: false, properties: {} },
						{
							type: 'object',
							description: 'The configuration schema for a Sentry App Action',
							required: ['targetType', 'targetIdentifier'],
							additionalProperties: false,
							properties: {
								targetIdentifier: {
									type: 'string',
									description:
										'ID of the target, such as a channel, user or team ID',
									pattern: '^[0-9]+$',
								},
								targetDisplay: {
									type: 'string',
									nullable: true,
									description:
										'Display name of the target, such as a channel name',
								},
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['sentry_app'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for a Messaging Action',
							required: ['targetType'],
							additionalProperties: false,
							properties: {
								targetIdentifier: {
									type: 'string',
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: {
									type: 'string',
									description:
										'Display name of the target, such as a channel name',
								},
								targetType: {
									type: 'string',
									description:
										'Kind of target the action notifies, such as specific, user or team',
									enum: ['specific'],
								},
							},
						},
						{
							type: 'object',
							description: 'The configuration schema for Webhook Actions',
							properties: {
								targetIdentifier: {
									type: 'string',
									description:
										'ID of the target, such as a channel, user or team ID',
								},
								targetDisplay: { type: 'null' },
								targetType: { type: 'null' },
							},
						},
					],
				},
				status: {
					type: 'string',
					description: 'Status of the action',
					enum: [
						'active',
						'disabled',
						'pending_deletion',
						'deletion_in_progress',
					],
				},
			},
		},
	}),
	shared_71d27c8a0a: () => ({
		type: 'object',
		nullable: true,
		description: 'Large videos',
		required: ['files', 'totalSavings'],
		properties: {
			totalSavings: {
				type: 'integer',
				description: 'Potential savings of the insight in bytes',
			},
			files: { $ref: 'shared_deb6cfcecd' },
		},
	}),
	shared_71e884db19: () => ({
		type: 'object',
		nullable: true,
		description: 'Large images',
		required: ['files', 'totalSavings'],
		properties: {
			totalSavings: {
				type: 'integer',
				description: 'Potential savings of the insight in bytes',
			},
			files: { $ref: 'shared_deb6cfcecd' },
		},
	}),
	shared_74130151e5: () => ({
		type: 'array',
		description: 'Evidence to show on the issue',
		items: {
			type: 'object',
			required: ['important', 'name', 'value'],
			properties: {
				name: { type: 'string', description: 'Name of the evidence' },
				value: { type: 'string', description: 'Value of the evidence' },
				important: {
					type: 'boolean',
					description:
						'Whether to show the evidence first. At most one evidence of an occurrence is important',
				},
			},
		},
	}),
	shared_74f5de4be8: () => ({
		type: 'array',
		description:
			'Non-error issue occurrences, such as performance issues, linked to the item',
		items: { $ref: 'shared_6ad4fd791b' },
	}),
	shared_764260911b: () => ({
		type: 'array',
		description:
			'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
		items: { $ref: 'shared_b6db81ea55' },
	}),
	shared_78f595958d: () => ({
		type: 'object',
		additionalProperties: false,
		properties: {
			attribute: { $ref: 'shared_1e9dfc82ff' },
			match: {
				type: 'string',
				enum: [
					'co',
					'ew',
					'eq',
					'is',
					'in',
					'nc',
					'new',
					'ne',
					'ns',
					'nsw',
					'nin',
					'sw',
				],
			},
			value: { type: 'string' },
		},
		oneOf: [{ $ref: 'shared_a8b2147882' }, { $ref: 'shared_e7aa402139' }],
	}),
	shared_7937c9e0f3: () => ({
		type: 'array',
		description: 'Tag or attribute filters that events must match to count',
		items: {
			anyOf: [
				{
					type: 'object',
					additionalProperties: false,
					properties: {
						key: {
							type: 'string',
							description: 'Tag key to match',
							pattern: '^[a-zA-Z0-9_\\.:-]+$',
						},
						match: {
							type: 'string',
							description:
								'How to compare, such as eq for equals, co for contains or is for is set',
							enum: [
								'co',
								'ew',
								'eq',
								'is',
								'in',
								'nc',
								'new',
								'ne',
								'ns',
								'nsw',
								'nin',
								'sw',
							],
						},
						value: {
							type: 'string',
							description:
								'Value to compare the tag or attribute against. Not set for is and ns',
						},
					},
				},
				{
					type: 'object',
					additionalProperties: false,
					properties: {
						attribute: {
							type: 'string',
							description:
								'Event attribute to match, such as message or user.email',
							enum: [
								'message',
								'platform',
								'environment',
								'type',
								'error.handled',
								'error.unhandled',
								'error.main_thread',
								'exception.type',
								'exception.value',
								'user.id',
								'user.email',
								'user.username',
								'user.ip_address',
								'http.method',
								'http.url',
								'http.status_code',
								'sdk.name',
								'stacktrace.code',
								'stacktrace.module',
								'stacktrace.filename',
								'stacktrace.abs_path',
								'stacktrace.package',
								'unreal.crash_type',
								'app.in_foreground',
								'os.distribution_name',
								'os.distribution_version',
								'symbolicated_in_app',
								'ota_updates.channel',
								'ota_updates.runtime_version',
								'ota_updates.update_id',
							],
						},
						match: {
							type: 'string',
							description:
								'How to compare, such as eq for equals, co for contains or is for is set',
							enum: [
								'co',
								'ew',
								'eq',
								'is',
								'in',
								'nc',
								'new',
								'ne',
								'ns',
								'nsw',
								'nin',
								'sw',
							],
						},
						value: {
							type: 'string',
							description:
								'Value to compare the tag or attribute against. Not set for is and ns',
						},
					},
				},
			],
		},
	}),
	shared_79a53b5c7b: () => ({
		type: 'array',
		description: 'Clicks recorded during the replay, one object per click',
		items: {
			type: 'object',
			required: [
				'click.alt',
				'click.classes',
				'click.component_name',
				'click.id',
				'click.label',
				'click.role',
				'click.tag',
				'click.testid',
				'click.text',
				'click.title',
			],
			properties: {
				'click.alt': {
					type: 'string',
					nullable: true,
					description: 'Alt text of the clicked element',
				},
				'click.label': {
					type: 'string',
					nullable: true,
					description: 'ARIA label of the clicked element',
				},
				'click.classes': {
					type: 'array',
					nullable: true,
					description: 'CSS classes of the clicked element',
					items: { type: 'string' },
				},
				'click.component_name': {
					type: 'string',
					nullable: true,
					description: 'Name of the frontend component that was clicked',
				},
				'click.id': {
					type: 'string',
					nullable: true,
					description: 'ID of the clicked element',
				},
				'click.role': {
					type: 'string',
					nullable: true,
					description: 'Role of the clicked element',
				},
				'click.tag': {
					type: 'string',
					nullable: true,
					description: 'HTML tag of the clicked element',
				},
				'click.testid': {
					type: 'string',
					nullable: true,
					description: 'Test ID of the clicked element',
				},
				'click.text': {
					type: 'string',
					nullable: true,
					description: 'Text of the clicked element',
				},
				'click.title': {
					type: 'string',
					nullable: true,
					description: 'Title of the clicked element',
				},
			},
		},
	}),
	shared_79dc882322: () => ({
		type: 'object',
		description: 'Avatar of the project. Always a letter avatar',
		properties: {
			avatarType: {
				type: 'string',
				description: 'Avatar type',
				enum: ['letter_avatar', 'upload', 'gravatar'],
			},
			avatarUuid: {
				type: 'string',
				nullable: true,
				description: 'ID of the uploaded avatar image, or null',
				pattern: '^[0-9a-f]{32}$',
			},
			avatarUrl: {
				type: 'string',
				nullable: true,
				description: 'URL of the avatar image, or null if none is set',
			},
		},
	}),
	shared_7e62e6d99f: () => ({
		anyOf: [
			{
				type: 'object',
				additionalProperties: false,
				properties: {
					key: { type: 'string', pattern: '^[a-zA-Z0-9_\\.:-]+$' },
					match: {
						type: 'string',
						enum: [
							'co',
							'ew',
							'eq',
							'is',
							'in',
							'nc',
							'new',
							'ne',
							'ns',
							'nsw',
							'nin',
							'sw',
						],
					},
					value: { type: 'string' },
				},
				oneOf: [
					{
						required: ['key', 'match'],
						properties: {
							key: { type: 'string', pattern: '^[a-zA-Z0-9_\\.:-]+$' },
							match: { enum: ['is', 'ns'] },
						},
					},
					{
						required: ['key', 'match', 'value'],
						properties: {
							key: { type: 'string', pattern: '^[a-zA-Z0-9_\\.:-]+$' },
							match: {},
							value: { type: 'string' },
						},
					},
				],
			},
			{
				type: 'object',
				additionalProperties: false,
				properties: {
					attribute: { $ref: 'shared_1e9dfc82ff' },
					match: {
						type: 'string',
						enum: [
							'co',
							'ew',
							'eq',
							'is',
							'in',
							'nc',
							'new',
							'ne',
							'ns',
							'nsw',
							'nin',
							'sw',
						],
					},
					value: { type: 'string' },
				},
				oneOf: [
					{
						required: ['attribute', 'match'],
						properties: {
							attribute: { $ref: 'shared_1e9dfc82ff' },
							match: { enum: ['is', 'ns'] },
						},
					},
					{
						required: ['attribute', 'match', 'value'],
						properties: {
							attribute: { $ref: 'shared_1e9dfc82ff' },
							match: {},
							value: { type: 'string' },
						},
					},
				],
			},
		],
	}),
	shared_7e9b6157ef: () => ({
		type: 'object',
		description: 'Member flags',
		required: [
			'idp:provisioned',
			'idp:role-restricted',
			'member-limit:restricted',
			'partnership:restricted',
			'sso:invalid',
			'sso:linked',
		],
		properties: {
			'idp:provisioned': {
				type: 'boolean',
				description:
					"Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
			},
			'idp:role-restricted': {
				type: 'boolean',
				description:
					"Whether the member's organization role is set by the identity provider through SCIM",
			},
			'sso:linked': {
				type: 'boolean',
				description:
					"Whether the member has linked their account to the organization's SSO provider",
			},
			'sso:invalid': {
				type: 'boolean',
				description: "Whether the member's SSO link is invalid",
			},
			'member-limit:restricted': {
				type: 'boolean',
				description:
					"Whether the member is restricted by the plan's member limit",
			},
			'partnership:restricted': {
				type: 'boolean',
				description:
					"Whether the member is managed by an active partnership and can't be changed until it ends",
			},
		},
	}),
	shared_7ed221c2b3: () => ({
		type: 'string',
		enum: ['date', 'freq', 'inbox', 'new', 'recommended', 'trends', 'user'],
		description:
			"The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`).",
	}),
	shared_8043f4f9a0: () => ({
		type: 'array',
		description: 'Teams with access to the project',
		items: {
			type: 'object',
			required: ['id', 'name', 'slug'],
			properties: {
				id: {
					type: 'string',
					description: 'ID of the team',
					pattern: '^[0-9]+$',
				},
				name: { type: 'string', description: 'Name of the team' },
				slug: {
					type: 'string',
					description: 'Slug of the team',
					pattern: '^[-a-zA-Z0-9_]+$',
				},
			},
		},
	}),
	shared_813286d7f7: () => ({
		type: 'array',
		description: 'Alerts shown during setup',
		items: {
			type: 'object',
			required: ['icon', 'text', 'type'],
			properties: {
				type: {
					type: 'string',
					description: 'Style of the alert, such as warning',
				},
				icon: {
					type: 'string',
					description: 'Icon shown with the alert, such as icon-warning-sm',
				},
				text: { type: 'string', description: 'Text of the alert, in Markdown' },
			},
		},
	}),
	shared_87877a00f4: () => ({
		type: 'array',
		nullable: true,
		description:
			'The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types: - A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property. - example: `field=transaction` - A tag. Tags...',
		items: { type: 'string' },
	}),
	shared_88c5ae7821: () => ({
		type: 'array',
		description:
			"Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
		items: { $ref: 'CustomInboundFilterCondition' },
	}),
	shared_8b3c4e2a50: () => ({
		type: 'array',
		description: 'Child items of the item, such as spans',
		items: {
			type: 'object',
			description:
				'Fields shared by every item in a trace. Entries in `children` are full spans at runtime; only the shared fields are documented here.',
			required: [
				'description',
				'event_id',
				'project_id',
				'project_slug',
				'transaction',
			],
			properties: {
				description: {
					type: 'string',
					description:
						'Description of the item: the span description, the issue title or the error message',
				},
				event_id: { type: 'string', description: 'ID of the item' },
				project_id: {
					type: 'integer',
					description: 'ID of the project the item belongs to',
				},
				project_slug: {
					type: 'string',
					description: 'Slug of the project the item belongs to',
				},
				transaction: {
					type: 'string',
					description: 'Name of the transaction the item belongs to',
				},
			},
		},
	}),
	shared_8b68f085b0: () => ({
		anyOf: [{ type: 'array', items: { type: 'string' } }, { type: 'string' }],
		description:
			'The legacy project slug filter. Prefer `project`, which accepts project IDs or slugs. Use `$all` to include all available projects. For example, the following are valid parameters: - `/?projectSlug=$all` - `/?projectSlug=android&projectSlug=javascript-react`',
	}),
	shared_8b85eef872: () => ({
		type: 'object',
		required: ['items', 'nextCursor', 'hasMore'],
		'x-page': true,
		properties: {
			items: { $ref: 'ListReleaseFiles' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Pass as `cursor` to read the next page; null on the last page.',
			},
			hasMore: {
				type: 'boolean',
				description: 'True when Sentry has another page after this one.',
			},
		},
	}),
	shared_8b969cda4a: () => ({
		type: 'object',
		description: 'Device metadata',
		properties: {
			name: {
				type: 'string',
				nullable: true,
				description: 'Name of the device',
			},
			brand: {
				type: 'string',
				nullable: true,
				description: 'Brand of the device',
			},
			model: {
				type: 'string',
				nullable: true,
				description: 'Model of the device',
			},
			family: {
				type: 'string',
				nullable: true,
				description: 'Family of the device',
			},
		},
	}),
	shared_8c35db3426: () => ({
		type: 'object',
		description:
			'The `formatted` field the mixin adds to a response when `?llmFormat` is requested. `content` is text for the text formats and a serialized JSON object for `json`, so the response shape is the same whichever format a caller asks for.',
		required: ['content', 'format'],
		properties: {
			format: {
				type: 'string',
				description: 'Format of the content: markdown, xml or json',
				enum: ['markdown', 'xml', 'json'],
			},
			content: {
				type: 'string',
				description: 'Response rendered in the requested format, as text',
			},
		},
	}),
	shared_8e6d6eeca7: () => ({
		type: 'array',
		description: 'Suggestions that become possible after this one is applied',
		items: {
			anyOf: [
				{
					type: 'object',
					description:
						"Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{
					type: 'object',
					description:
						"Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{
					type: 'object',
					required: ['enables', 'newSdkName', 'sdkUrl', 'type'],
					properties: {
						type: {
							type: 'string',
							description: 'Kind of suggestion',
							enum: ['changeSdk'],
						},
						newSdkName: {
							type: 'string',
							description: 'Name of the SDK to switch to',
						},
						sdkUrl: {
							type: 'string',
							nullable: true,
							description:
								"Documentation URL of the SDK. Null when it isn't known",
						},
						enables: { $ref: 'shared_1eff81e1ed' },
					},
				},
			],
		},
	}),
	shared_8f6487c510: () => ({
		anyOf: [{ $ref: 'shared_ee39b6dcf4' }, { $ref: 'shared_ff2c5949df' }],
		description:
			'Specifies a field that should be marshaled in the output. Invalid fields will be rejected.',
	}),
	shared_901b327098: () => ({
		type: 'string',
		description:
			'Filters results by using [query syntax](/concepts/search/). Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)` With the `logs` dataset, a string attribute can also be matched against a regular expression written as `key://pattern//`, and excluded with `!key://pattern//`. Patterns use RE2 syntax (https://github.com/google/re2/wiki/Syntax), match...',
	}),
	shared_91611e50e1: () => ({
		type: 'object',
		nullable: true,
		description: 'Pull request the commit belongs to',
		required: [
			'author',
			'dateCreated',
			'externalUrl',
			'id',
			'mergedAt',
			'message',
			'repository',
			'status',
			'title',
		],
		properties: {
			id: {
				type: 'string',
				description: 'Number or key of the pull request in the provider',
			},
			title: {
				type: 'string',
				nullable: true,
				description: 'Title of the pull request',
			},
			message: {
				type: 'string',
				nullable: true,
				description: 'Description of the pull request',
			},
			dateCreated: {
				type: 'string',
				description: 'When Sentry recorded the pull request (ISO 8601)',
			},
			mergedAt: {
				type: 'string',
				nullable: true,
				description:
					"When the pull request was merged (ISO 8601). Null when it isn't merged",
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
				enum: ['merged', 'open', 'closed', 'draft', 'unknown', null],
			},
			repository: { $ref: 'shared_966350da1f' },
			author: { $ref: 'shared_19ea2767db' },
			externalUrl: {
				type: 'string',
				nullable: true,
				description:
					"URL of the pull request in the provider, or null when the provider can't build one",
			},
		},
	}),
	shared_962f2b8449: () => ({
		type: 'object',
		nullable: true,
		description: 'Edit permissions for the dashboard',
		required: ['isEditableByEveryone', 'teamsWithEditAccess'],
		properties: {
			isEditableByEveryone: {
				type: 'boolean',
				description:
					'Whether everyone in the organization can edit the dashboard',
			},
			teamsWithEditAccess: {
				type: 'array',
				description: 'IDs of the teams that can edit the dashboard',
				items: { type: 'integer' },
			},
		},
	}),
	shared_966350da1f: () => ({
		type: 'object',
		description: 'Repository of the pull request',
		required: ['dateCreated', 'id', 'name'],
		properties: {
			url: {
				type: 'string',
				nullable: true,
				description: 'URL of the repository',
			},
			provider: {
				type: 'object',
				description: 'Provider of the repository, with its id and name',
				additionalProperties: { type: 'string' },
			},
			status: {
				type: 'string',
				description: 'Status of the repository',
				enum: [
					'active',
					'disabled',
					'pending_deletion',
					'deletion_in_progress',
				],
			},
			integrationId: {
				type: 'string',
				nullable: true,
				description:
					"ID of the repository's integration. Null for repositories added without an integration",
			},
			externalSlug: {
				type: 'string',
				nullable: true,
				description:
					'Identifier of the repository in the provider, such as owner/name',
			},
			externalId: {
				type: 'string',
				nullable: true,
				description: 'ID of the repository in the provider',
			},
			settings: {
				type: 'object',
				nullable: true,
				description:
					'Settings of the repository. Only set when expand includes settings. Null when it has none',
				required: ['codeReviewTriggers', 'enabledCodeReview'],
				properties: {
					enabledCodeReview: {
						type: 'boolean',
						description: 'Whether AI code review is on for the repository',
					},
					codeReviewTriggers: {
						type: 'array',
						description:
							'Pull request events that start a code review: on_new_commit or on_ready_for_review',
						items: { type: 'string' },
					},
				},
			},
			id: { type: 'string', description: 'ID of the repository' },
			name: {
				type: 'string',
				description: 'Name of the repository, such as owner/name',
			},
			dateCreated: {
				type: 'string',
				description: 'When the repository was added to Sentry (ISO 8601)',
			},
		},
	}),
	shared_99a9b919d4: () => ({
		type: 'object',
		description:
			'Extra data about the file, such as its features. Empty when not known',
		properties: {
			type: {
				type: 'string',
				description:
					'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
			},
			features: {
				type: 'array',
				description:
					'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
				items: { type: 'string' },
			},
		},
	}),
	shared_99caba0e2e: () => ({
		type: 'object',
		properties: {
			key: { type: 'string', description: 'Content hash of the image' },
			display_name: {
				type: 'string',
				nullable: true,
				description: 'Display name of the image',
			},
			group: {
				type: 'string',
				nullable: true,
				description: 'Group the image belongs to',
			},
			image_file_name: {
				type: 'string',
				description:
					'File name of the image, which identifies it within the snapshot',
			},
			width: { type: 'integer', description: 'Width of the image in pixels' },
			height: { type: 'integer', description: 'Height of the image in pixels' },
			canvas_theme: {
				type: 'string',
				nullable: true,
				description: 'Theme the image was rendered with: light or dark',
				enum: ['light', 'dark', null],
			},
		},
	}),
	shared_9becd2287b: () => ({
		type: 'object',
		required: [
			'crashFile',
			'culprit',
			'dateCreated',
			'event.type',
			'eventID',
			'groupID',
			'id',
			'location',
			'message',
			'metadata',
			'platform',
			'projectID',
			'tags',
			'title',
			'user',
		],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the event',
				pattern: '^[0-9a-f]{32}$',
			},
			'event.type': {
				type: 'string',
				description: 'Event type, such as error, default or transaction',
			},
			groupID: {
				type: 'string',
				nullable: true,
				description: 'ID of the issue the event belongs to',
				pattern: '^[0-9]+$',
			},
			eventID: {
				type: 'string',
				description: 'ID of the event',
				pattern: '^[0-9a-f]{32}$',
			},
			projectID: {
				type: 'string',
				description: 'ID of the project the event belongs to',
				pattern: '^[0-9]+$',
			},
			message: { type: 'string', description: 'Event message' },
			title: { type: 'string', description: 'Event title' },
			location: {
				type: 'string',
				nullable: true,
				description: 'Source location of the event, such as a file and line',
			},
			culprit: {
				type: 'string',
				nullable: true,
				description: 'Function or module that caused the event',
			},
			user: {
				type: 'object',
				nullable: true,
				description: 'User context of the event',
				properties: {
					id: {
						type: 'string',
						nullable: true,
						description: 'ID the SDK sent for the user',
					},
					email: {
						type: 'string',
						nullable: true,
						description: 'Email address of the user',
					},
					username: {
						type: 'string',
						nullable: true,
						description: 'Username of the user',
					},
					ip_address: {
						type: 'string',
						nullable: true,
						description: 'IP address of the user',
					},
					name: {
						type: 'string',
						nullable: true,
						description: 'Name of the user',
					},
					geo: {
						type: 'object',
						nullable: true,
						description:
							'Location of the user, with keys such as country_code, city and region',
						additionalProperties: { type: 'string' },
					},
					data: {
						type: 'object',
						nullable: true,
						description: 'Extra data the SDK sent about the user',
						additionalProperties: {},
					},
				},
			},
			tags: {
				type: 'array',
				description: 'Tags attached to the event',
				items: { $ref: 'shared_c960a9e05c' },
			},
			platform: {
				type: 'string',
				nullable: true,
				description: 'Platform of the event, such as python or javascript',
			},
			dateCreated: {
				type: 'string',
				description: 'When the event occurred (ISO 8601)',
			},
			crashFile: {
				type: 'string',
				nullable: true,
				description: 'Crash report attachment of the event, if any',
			},
			metadata: {
				type: 'object',
				description: 'Event metadata',
				properties: {
					title: {
						type: 'string',
						description: 'Title of default and issue platform events',
					},
					value: {
						type: 'string',
						description: 'Exception value, or the subtitle of an issue',
					},
					type: {
						type: 'string',
						description: 'Exception type of error events',
					},
					synthetic: {
						type: 'boolean',
						description:
							'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
					},
					filename: {
						type: 'string',
						description: 'File of the frame where the error happened',
					},
					function: {
						type: 'string',
						description: 'Function of the frame where the error happened',
					},
					message: {
						type: 'string',
						description: 'Message of default, security and feedback events',
					},
					uri: { type: 'string', description: 'URI that a CSP report blocked' },
					directive: {
						type: 'string',
						description: 'CSP directive that was violated',
					},
					origin: {
						type: 'string',
						description:
							'Host name of HPKP, Expect-CT and Expect-Staple reports',
					},
					name: {
						type: 'string',
						description: 'Name of the person who sent user feedback',
					},
					contact_email: {
						type: 'string',
						description: 'Email of the person who sent user feedback',
					},
					source: {
						type: 'string',
						description: 'Where user feedback came from, such as a widget',
					},
					in_app_frame_mix: {
						type: 'string',
						description:
							'Whether the stacktrace has in-app frames, system frames or both',
					},
					stripped_crash: {
						type: 'boolean',
						description:
							'Whether a crash report was dropped because the issue already stores the most allowed',
					},
					sdk: {
						type: 'object',
						description: "SDK of the issue's first event",
						required: ['name', 'name_normalized'],
						properties: {
							name: {
								type: 'string',
								description: 'Name of the SDK, or unknown',
							},
							name_normalized: {
								type: 'string',
								description: 'Name of the SDK, normalized for grouping',
							},
						},
					},
					severity: {
						type: 'number',
						description: "Severity score of the issue's first event",
					},
					severity_reason: {
						type: 'string',
						description: 'Why the severity score is what it is',
					},
					initial_priority: {
						type: 'integer',
						description: 'Priority the issue was created with',
					},
				},
			},
		},
	}),
	shared_9ce5818f47: () => ({
		type: 'object',
		required: [
			'category',
			'count',
			'end',
			'outcome',
			'reason',
			'start',
			'tags',
			'type',
		],
		properties: {
			type: { type: 'string', description: 'Annotation type. Always `system`' },
			category: {
				type: 'string',
				description: 'Data category of the events, such as `log_item`',
			},
			outcome: {
				type: 'string',
				description:
					'Outcome of the events, such as `rate_limited` or `filtered`, or `accepted` for accepted events',
			},
			reason: {
				type: 'string',
				description:
					'Reason for the outcome within its outcome class, or `accepted` for accepted events',
			},
			start: {
				type: 'number',
				description:
					'Start of the bucket, in milliseconds since the Unix epoch',
			},
			end: {
				type: 'number',
				description: 'End of the bucket, in milliseconds since the Unix epoch',
			},
			count: { type: 'number', description: 'Number of events in the bucket' },
			tags: {
				type: 'array',
				description:
					'Whether the drop is `intentional` (user-configured) or `unintentional`. Empty for accepted events',
				items: { type: 'string' },
			},
		},
	}),
	shared_a06a1397bb: () => ({
		type: 'object',
		description:
			'Additional data derived for the issue. Only included when requested with expand',
		required: [
			'blocker',
			'hasOpenFixPr',
			'hasRootCause',
			'isAssigned',
			'lastCompletedAutofixStep',
			'lastProgressedAt',
			'progress',
			'status',
			'viewCount',
		],
		properties: {
			blocker: {
				type: 'string',
				description:
					'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
			},
			progress: {
				type: 'string',
				description:
					'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
			},
			status: {
				type: 'string',
				description: 'Status of the issue from its action log: open or closed',
			},
			viewCount: {
				type: 'integer',
				description: 'Number of times the issue was viewed',
			},
			hasOpenFixPr: {
				type: 'boolean',
				description: 'Whether an open pull request is linked to the issue',
			},
			isAssigned: {
				type: 'boolean',
				description: 'Whether the issue has an assignee',
			},
			hasRootCause: {
				type: 'boolean',
				description: 'Whether a root cause was found for the issue',
			},
			lastCompletedAutofixStep: {
				type: 'string',
				description:
					'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
			},
			lastProgressedAt: {
				type: 'string',
				nullable: true,
				description: "When the issue's progress last advanced (ISO 8601)",
			},
			impact: {
				type: 'object',
				nullable: true,
				description:
					"The issue's impact assessment, or null when no assessment is available",
				required: [
					'citations',
					'description',
					'level',
					'score',
					'sourceEventId',
				],
				properties: {
					score: {
						type: 'number',
						nullable: true,
						description:
							"Estimated per-occurrence impact on the end user's capability from 0 to 100",
					},
					level: {
						type: 'string',
						nullable: true,
						description: 'Impact level derived from the assessment score',
						enum: ['super_low', 'low', 'moderate', 'high', 'super_high', null],
					},
					description: {
						type: 'string',
						description:
							'Human-readable description of the capability affected by the issue',
					},
					citations: {
						type: 'array',
						description:
							'Evidence-backed claims supporting the impact assessment',
						items: {
							type: 'object',
							required: ['claim', 'reference', 'source'],
							properties: {
								reference: {
									type: 'string',
									description:
										'Stable identifier for the evidence supporting this claim',
								},
								claim: {
									type: 'string',
									description:
										'Concise explanation of what the cited evidence establishes',
								},
								source: {
									type: 'string',
									description:
										'The category of evidence cited, such as an event, trace, replay, or log',
								},
							},
						},
					},
					sourceEventId: {
						type: 'string',
						description:
							'ID of the issue event used to generate the impact assessment',
					},
				},
			},
		},
	}),
	shared_a4b9c754f9: () => ({
		type: 'object',
		description:
			'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
		required: [
			'currentCrashFreeRate',
			'hasHealthData',
			'previousCrashFreeRate',
		],
		properties: {
			currentCrashFreeRate: {
				type: 'number',
				nullable: true,
				description:
					"Crash-free rate in the current period, as a percentage. Null when there's no session data",
			},
			previousCrashFreeRate: {
				type: 'number',
				nullable: true,
				description:
					"Crash-free rate in the previous period, as a percentage. Null when there's no session data",
			},
			hasHealthData: {
				type: 'boolean',
				description: 'Whether the project has release health (session) data',
			},
		},
	}),
	shared_a8a4c22a80: () => ({
		type: 'object',
		nullable: true,
		description:
			'Version control details of the build. Null when the build has none',
		required: [
			'baseRef',
			'baseRepoName',
			'baseSha',
			'headRef',
			'headRepoName',
			'headSha',
			'prNumber',
			'provider',
		],
		properties: {
			headSha: {
				type: 'string',
				nullable: true,
				description: 'Commit SHA of the build',
			},
			baseSha: {
				type: 'string',
				nullable: true,
				description: 'Commit SHA of the base the build is compared against',
			},
			provider: {
				type: 'string',
				nullable: true,
				description: 'Version control provider, such as github',
			},
			headRepoName: {
				type: 'string',
				nullable: true,
				description: 'Repository name of the head commit',
			},
			baseRepoName: {
				type: 'string',
				nullable: true,
				description: 'Repository name of the base commit',
			},
			headRef: {
				type: 'string',
				nullable: true,
				description: 'Branch or ref of the head commit',
				maxLength: 255,
				pattern:
					'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
			},
			baseRef: {
				type: 'string',
				nullable: true,
				description: 'Branch or ref of the base commit',
				maxLength: 255,
				pattern:
					'^(?:(?!/)(?!.*/$)(?!.*\\.$)(?!.*//)(?!.*\\.\\.)(?!(?:.*/)?\\.)(?!.*\\.lock(?:/|$))(?!.*@\\{)(?!@$)[^\\x00-\\x20\\x7f~^:?*\\[\\\\]+)?$',
			},
			prNumber: {
				type: 'integer',
				nullable: true,
				description: 'Pull request number',
			},
		},
	}),
	shared_a8b2147882: () => ({
		required: ['attribute', 'match'],
		properties: {
			attribute: { $ref: 'shared_1e9dfc82ff' },
			match: { enum: ['is', 'ns'] },
		},
	}),
	shared_a8d2cd2a81: () => ({
		type: 'object',
		nullable: true,
		description: 'Most recent deploy of the release',
		required: ['dateFinished', 'environment', 'id', 'name'],
		properties: {
			dateStarted: {
				type: 'string',
				nullable: true,
				description: 'When the deploy started (ISO 8601)',
			},
			url: { type: 'string', nullable: true, description: 'URL of the deploy' },
			id: { type: 'string', description: 'ID of the deploy' },
			environment: {
				type: 'string',
				description: 'Environment the release was deployed to',
			},
			dateFinished: {
				type: 'string',
				description: 'When the deploy finished (ISO 8601)',
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'Name of the deploy',
			},
		},
	}),
	shared_a8f931f5c9: () => ({
		type: 'object',
		nullable: true,
		description:
			'Settings of the repository. Only set when expand includes settings. Null when it has none',
		required: ['codeReviewTriggers', 'enabledCodeReview'],
		properties: {
			enabledCodeReview: {
				type: 'boolean',
				description: 'Whether AI code review is on for the repository',
			},
			codeReviewTriggers: {
				type: 'array',
				description:
					'Pull request events that start a code review: on_new_commit or on_ready_for_review',
				items: { type: 'string' },
			},
		},
	}),
	shared_aa564e8644: () => ({
		type: 'array',
		description: 'Errors Sentry found while processing the event',
		items: {
			type: 'object',
			required: ['data', 'message', 'type'],
			properties: {
				type: {
					type: 'string',
					description:
						'Type of the processing error, such as invalid_data or js_no_source',
				},
				message: {
					type: 'string',
					description: 'Human-readable message of the error',
				},
				data: {
					type: 'object',
					description:
						'Details of the error, such as the name of the invalid field. Other keys depend on the error type',
					properties: {
						name: {
							type: 'string',
							nullable: true,
							description: 'Affected key or path in the event',
						},
						message: {
							type: 'string',
							description:
								'Details of the error from the processor that hit it',
						},
						url: {
							type: 'string',
							description:
								"URL that couldn't be fetched, such as a source file",
						},
						image_path: {
							type: 'string',
							description: 'Path of the debug image the error is about',
						},
						image_name: {
							type: 'string',
							description: 'Name of the debug image the error is about',
						},
						image_uuid: {
							type: 'string',
							description: 'Debug ID of the image the error is about',
						},
						image_arch: {
							type: 'string',
							description: 'CPU architecture of the image the error is about',
						},
						symbolicator_type: {
							type: 'string',
							description:
								'Error type Symbolicator reported, such as missing_source',
						},
						source: {
							type: 'string',
							description: 'Source file or URL the error is about',
						},
						sourcemap: {
							type: 'string',
							description: 'Source map the error is about',
						},
						row: {
							type: 'integer',
							description: "Line of the location that couldn't be mapped",
						},
						column: {
							type: 'integer',
							description: "Column of the location that couldn't be mapped",
						},
						sdk_time: {
							type: 'string',
							description: 'Time the SDK reported, for clock drift errors',
						},
						server_time: {
							type: 'string',
							description:
								'Time the server received the event, for clock drift errors',
						},
					},
				},
			},
		},
	}),
	shared_aadf727ef6: () => ({
		type: 'object',
		nullable: true,
		description: 'User who created the dashboard',
		required: [
			'avatarUrl',
			'dateJoined',
			'email',
			'emails',
			'experiments',
			'has2fa',
			'hasPasswordAuth',
			'id',
			'isActive',
			'isManaged',
			'isStaff',
			'isSuperuser',
			'isSuspended',
			'lastActive',
			'lastLogin',
			'name',
			'username',
		],
		properties: {
			identities: { $ref: 'shared_764260911b' },
			avatar: { $ref: 'shared_038aa9ad73' },
			authenticators: { $ref: 'shared_df4c1a5c20' },
			canReset2fa: {
				type: 'boolean',
				description:
					"Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
			},
			id: { type: 'string', description: 'User ID', pattern: '^[0-9]+$' },
			name: {
				type: 'string',
				description:
					"Display name: the user's name, or their email or username if no name is set",
			},
			username: { type: 'string', description: 'Username' },
			email: { type: 'string', description: 'Primary email address' },
			avatarUrl: {
				type: 'string',
				description: 'Gravatar URL for the primary email address',
			},
			isActive: {
				type: 'boolean',
				description: 'Whether the account is active',
			},
			isSuspended: {
				type: 'boolean',
				description:
					"Whether the account is suspended. Suspended users can't sign in",
			},
			hasPasswordAuth: {
				type: 'boolean',
				description: 'Whether the user has a password set',
			},
			isManaged: {
				type: 'boolean',
				description:
					'Whether the account is managed, which stops the user from changing their username, password and similar details',
			},
			dateJoined: {
				type: 'string',
				description: 'When the account was created',
			},
			lastLogin: {
				type: 'string',
				nullable: true,
				description: 'When the user last signed in, or null',
			},
			has2fa: {
				type: 'boolean',
				description: 'Whether the user has two-factor authentication enabled',
			},
			lastActive: {
				type: 'string',
				nullable: true,
				description: 'When the user was last active, or null',
			},
			isSuperuser: {
				type: 'boolean',
				description: 'Whether the user is a superuser',
			},
			isStaff: {
				type: 'boolean',
				description: 'Whether the user has staff status',
			},
			experiments: {
				type: 'object',
				description: 'Deprecated. Always an empty object',
				additionalProperties: { type: 'string' },
			},
			emails: { $ref: 'shared_3a50c791f6' },
		},
	}),
	shared_ae9e3d64a9: () => ({
		type: 'string',
		minLength: 1,
		description:
			'This defines the range of the time series, relative to now. The range is given in a `` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`.',
	}),
	shared_aff715dacf: () => ({
		type: 'object',
		description: 'A glob pattern for matching',
		properties: {
			header_op: {
				type: 'string',
				description: 'Kind of operand, always glob',
				enum: ['glob'],
			},
			pattern: {
				type: 'object',
				description: 'The actual glob pattern, as a string',
				properties: { value: { type: 'string', description: 'Glob pattern' } },
			},
		},
	}),
	shared_b3ea624b71: () => ({
		type: 'object',
		nullable: true,
		description: 'Most recent commit in the release',
		required: [
			'dateCreated',
			'id',
			'message',
			'pullRequest',
			'suspectCommitType',
		],
		properties: {
			id: { type: 'string', description: 'Commit SHA' },
			message: {
				type: 'string',
				nullable: true,
				description: 'Commit message',
			},
			dateCreated: {
				type: 'string',
				description: 'When the commit was made (ISO 8601)',
			},
			pullRequest: {
				type: 'object',
				nullable: true,
				description: 'Pull request the commit belongs to',
				required: [
					'author',
					'dateCreated',
					'externalUrl',
					'id',
					'mergedAt',
					'message',
					'repository',
					'status',
					'title',
				],
				properties: {
					id: {
						type: 'string',
						description: 'Number or key of the pull request in the provider',
					},
					title: {
						type: 'string',
						nullable: true,
						description: 'Title of the pull request',
					},
					message: {
						type: 'string',
						nullable: true,
						description: 'Description of the pull request',
					},
					dateCreated: {
						type: 'string',
						description: 'When Sentry recorded the pull request (ISO 8601)',
					},
					mergedAt: {
						type: 'string',
						nullable: true,
						description:
							"When the pull request was merged (ISO 8601). Null when it isn't merged",
					},
					status: {
						type: 'string',
						nullable: true,
						description:
							'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
						enum: ['merged', 'open', 'closed', 'draft', 'unknown', null],
					},
					repository: { $ref: 'shared_966350da1f' },
					author: { $ref: 'shared_19ea2767db' },
					externalUrl: {
						type: 'string',
						nullable: true,
						description:
							"URL of the pull request in the provider, or null when the provider can't build one",
					},
				},
			},
			suspectCommitType: {
				type: 'string',
				description:
					'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
			},
			repository: {
				type: 'object',
				description: 'Repository the commit belongs to',
				required: ['dateCreated', 'id', 'name'],
				properties: {
					url: {
						type: 'string',
						nullable: true,
						description: 'URL of the repository',
					},
					provider: {
						type: 'object',
						description: 'Provider of the repository, with its id and name',
						additionalProperties: { type: 'string' },
					},
					status: {
						type: 'string',
						description: 'Status of the repository',
						enum: [
							'active',
							'disabled',
							'pending_deletion',
							'deletion_in_progress',
						],
					},
					integrationId: {
						type: 'string',
						nullable: true,
						description:
							"ID of the repository's integration. Null for repositories added without an integration",
					},
					externalSlug: {
						type: 'string',
						nullable: true,
						description:
							'Identifier of the repository in the provider, such as owner/name',
					},
					externalId: {
						type: 'string',
						nullable: true,
						description: 'ID of the repository in the provider',
					},
					settings: { $ref: 'shared_a8f931f5c9' },
					id: { type: 'string', description: 'ID of the repository' },
					name: {
						type: 'string',
						description: 'Name of the repository, such as owner/name',
					},
					dateCreated: {
						type: 'string',
						description: 'When the repository was added to Sentry (ISO 8601)',
					},
				},
			},
			author: {
				description:
					'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
				anyOf: [
					{ $ref: 'shared_3c90cceb49' },
					{
						type: 'object',
						required: ['email', 'name'],
						properties: {
							name: {
								type: 'string',
								nullable: true,
								description: 'Commit author name',
							},
							email: { type: 'string', description: 'Commit author email' },
						},
					},
					{
						type: 'object',
						description:
							"The commit and pull request serializers emit `{}` for `author` when there's no mapped author, so the published schema must allow an empty object alongside a populated `Author`.",
					},
				],
			},
		},
	}),
	shared_b498489c2f: () => ({
		type: 'array',
		description: 'Errors linked to the item',
		items: { $ref: 'shared_6ad4fd791b' },
	}),
	shared_b50ecc6b35: () => ({
		type: 'object',
		description:
			'The issue detection type configuration. - `detectionType` - `static`: Threshold based monitor - `percent`: Change based monitor - `dynamic`: Dynamic monitor - `comparisonDelta`: If selecting a **change** detection type, the comparison delta is the time period, in seconds, at which to compare against historical data. For example, a value of 3600 compares the metric tracked against data 1 hour...',
		additionalProperties: {},
	}),
	shared_b6728e06a4: () => ({
		type: 'object',
		nullable: true,
		description: 'Why the requesting user is subscribed to the issue',
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'Whether the requesting user turned off notifications for the issue',
			},
			reason: {
				type: 'string',
				description:
					'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
			},
		},
	}),
	shared_b6db81ea55: () => ({
		type: 'object',
		required: [
			'dateSynced',
			'dateVerified',
			'id',
			'name',
			'organization',
			'provider',
		],
		properties: {
			id: { type: 'string', description: 'SSO identity ID' },
			name: {
				type: 'string',
				description: "User's identifier at the auth provider",
			},
			organization: {
				type: 'object',
				description: 'Organization the auth provider belongs to',
				required: ['name', 'slug'],
				properties: {
					slug: { type: 'string', description: 'Organization slug' },
					name: { type: 'string', description: 'Organization name' },
				},
			},
			provider: {
				type: 'object',
				description: 'Auth provider of the identity',
				required: ['id', 'name'],
				properties: {
					id: {
						type: 'string',
						description: 'Auth provider key, such as google or saml2',
					},
					name: {
						type: 'string',
						description: 'Display name of the auth provider',
					},
				},
			},
			dateVerified: {
				type: 'string',
				description:
					'When the identity was last verified by signing in through the auth provider',
			},
			dateSynced: {
				type: 'string',
				description: 'When the identity was last synced from the auth provider',
			},
		},
	}),
	shared_b7313130c5: () => ({
		type: 'object',
		required: ['interval', 'value'],
		additionalProperties: false,
		properties: {
			interval: {
				type: 'string',
				enum: ['1m', '5m', '15m', '1h', '1d', '1w', '30d'],
			},
			value: { type: 'integer', minimum: 0 },
			filters: { $ref: 'shared_41a17f6b17' },
		},
	}),
	shared_b767c970bd: () => ({
		type: 'array',
		description: 'Tags attached to the event',
		items: { $ref: 'shared_c960a9e05c' },
	}),
	shared_b7e291ab80: () => ({
		type: 'object',
		nullable: true,
		description:
			'Span operation breakdowns for the transaction, keyed by breakdown name',
		additionalProperties: {
			type: 'object',
			additionalProperties: {
				type: 'object',
				required: ['value'],
				properties: {
					value: { type: 'number', description: 'Measurement value' },
					unit: {
						type: 'string',
						nullable: true,
						description: 'Unit of the measurement, such as millisecond',
					},
				},
			},
		},
	}),
	shared_b96d36832c: () => ({
		type: 'object',
		description: 'Saved release and global filters for the dashboard',
		properties: {
			release: {
				type: 'array',
				description: 'Saved release filter',
				items: { type: 'string' },
			},
			releaseId: {
				type: 'array',
				description: 'Saved release ID filter',
				items: { type: 'string' },
			},
			globalFilter: {
				type: 'array',
				description: 'Saved global filters applied to every widget',
				items: {
					type: 'object',
					required: ['dataset', 'tag', 'value'],
					properties: {
						dataset: {
							type: 'string',
							description:
								'Widget dataset the filter applies to, such as error-events, transaction-like, spans or logs',
						},
						tag: {
							type: 'object',
							description: 'Tag or attribute being filtered',
							required: ['key', 'name'],
							properties: {
								key: {
									type: 'string',
									description:
										'Key of the tag or attribute the filter applies to',
								},
								name: {
									type: 'string',
									description: 'Display name of the tag or attribute',
								},
								kind: {
									type: 'string',
									description:
										'Kind of the field, such as tag, measurement or field',
								},
							},
						},
						value: {
							type: 'string',
							description:
								'Filter condition in search syntax, such as browser.name:[Chrome]',
						},
						isTemporary: {
							type: 'boolean',
							description:
								"Whether the filter comes from a link and isn't saved by the user",
						},
					},
				},
			},
		},
	}),
	shared_b9c25a1c72: () => ({
		type: 'object',
		description:
			'Extra provider details shown during setup, such as alerts and configuration instructions',
		properties: {
			alerts: { $ref: 'shared_813286d7f7' },
			configure_integration: {
				type: 'object',
				description: 'Configuration step after install',
				required: ['title'],
				properties: {
					title: {
						type: 'string',
						description: 'Title of the configuration step',
					},
				},
			},
			directEnable: {
				type: 'boolean',
				description:
					'Whether the integration is enabled without an install flow',
			},
			disable_dialog: {
				type: 'object',
				description: 'Dialog shown before the integration is disabled',
				required: ['actionText', 'body'],
				properties: {
					actionText: {
						type: 'string',
						description: "Label of the dialog's confirm button",
					},
					body: { type: 'string', description: 'Text of the dialog' },
				},
			},
			externalInstall: { $ref: 'shared_d1cbe8db26' },
			removal_dialog: {
				type: 'object',
				description: 'Dialog shown before the integration is removed',
				required: ['actionText', 'body'],
				properties: {
					actionText: {
						type: 'string',
						description: "Label of the dialog's confirm button",
					},
					body: { type: 'string', description: 'Text of the dialog' },
				},
			},
		},
	}),
	shared_bbee74aa92: () => ({
		type: 'object',
		required: [
			'type',
			'id',
			'account',
			'container',
			'tenant_id',
			'client_id',
			'client_secret',
			'layout',
		],
		additionalProperties: false,
		properties: {
			type: {
				type: 'string',
				description: 'The source type, always `azure`.',
				enum: ['azure'],
			},
			account: {
				type: 'string',
				description: 'The name of the Azure storage account.',
				pattern: '^[a-z0-9]{3,24}$',
			},
			container: {
				type: 'string',
				description: 'The name of the Azure blob container.',
			},
			tenant_id: {
				type: 'string',
				description: 'The Microsoft Entra tenant ID.',
			},
			client_id: {
				type: 'string',
				description: 'The Microsoft Entra application (client) ID.',
			},
			client_secret: {
				type: 'object',
				description: 'A secret that is set. Its value is never returned.',
				properties: {
					'hidden-secret': {
						type: 'boolean',
						description:
							'Always `true`. Marks a stored secret whose value is hidden.',
						enum: [true],
					},
				},
			},
			prefix: {
				type: 'string',
				description:
					'The path prefix under which debug files are stored in the bucket or container.',
			},
			id: {
				type: 'string',
				description: 'The ID of the source.',
				minLength: 1,
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the source.',
			},
			layout: { $ref: 'shared_f9f196c725' },
			filters: { $ref: 'shared_d9b9d1804e' },
			is_public: {
				type: 'boolean',
				description: 'Whether the source is a public symbol server.',
			},
			has_index: {
				type: 'boolean',
				description:
					'Whether the source provides an index of its debug files to Symbolicator.',
			},
			platforms: {
				type: 'array',
				description:
					'The platforms an organization needs access to before the source is used.',
				items: { type: 'string' },
			},
		},
	}),
	shared_bd16ad9d87: () => ({
		type: 'array',
		description: "Projects the conversation's spans belong to",
		items: {
			type: 'object',
			required: ['id', 'name', 'slug'],
			properties: {
				id: { type: 'integer', description: 'ID of the project' },
				name: { type: 'string', description: 'Name of the project' },
				slug: { type: 'string', description: 'Slug of the project' },
			},
		},
	}),
	shared_c2a579d791: () => ({
		description:
			'The conditions on which the alert will trigger. See available options below. ``json { "triggers": { "organizationId": "1", "logicType": "any-short", "conditions": [ { "type": "first_seen_event", "comparison": true, "conditionResult": true }, { "type": "issue_resolved_trigger", "comparison": true, "conditionResult": true }, { "type": "reappeared_event", "comparison": true, "conditionResult":...',
		allOf: [{ $ref: 'shared_08cbb68a60' }],
	}),
	shared_c2c9fdab64: () => ({
		type: 'object',
		nullable: true,
		description: "Provider of the repository's integration",
		required: [
			'aspects',
			'canAdd',
			'canDisable',
			'features',
			'key',
			'name',
			'slug',
		],
		properties: {
			key: {
				type: 'string',
				description: 'Key of the integration provider, such as github',
			},
			slug: {
				type: 'string',
				description: 'Slug of the integration provider, same as key',
			},
			name: {
				type: 'string',
				description: 'Display name of the integration provider',
			},
			canAdd: {
				type: 'boolean',
				description: 'Whether the integration can be installed from Sentry',
			},
			canDisable: {
				type: 'boolean',
				description:
					'Whether the integration must be uninstalled from the provider instead of in Sentry',
			},
			features: {
				type: 'array',
				description:
					'Features the integration provider supports, such as issue-basic or commits',
				items: { type: 'string' },
			},
			aspects: { $ref: 'shared_b9c25a1c72' },
		},
	}),
	shared_c37790dab7: () => ({
		type: 'object',
		description: 'A representation of an uptime alert',
		required: ['mode', 'environment', 'recoveryThreshold', 'downtimeThreshold'],
		additionalProperties: false,
		properties: {
			mode: { type: 'integer', enum: [1, 2, 3] },
			environment: { type: 'string', nullable: true },
			recoveryThreshold: {
				type: 'integer',
				description:
					'Number of consecutive successful checks required to mark monitor as recovered',
				minimum: 1,
			},
			downtimeThreshold: {
				type: 'integer',
				description:
					'Number of consecutive failed checks required to mark monitor as down',
				minimum: 1,
			},
		},
	}),
	shared_c5d83cb76d: () => ({
		type: 'object',
		nullable: true,
		description: 'User or team the issue is assigned to',
		required: ['id', 'name', 'type'],
		properties: {
			type: {
				type: 'string',
				description: 'Whether the actor is a user or a team',
				enum: ['user', 'team'],
			},
			id: { type: 'string', description: 'ID of the user or team' },
			name: {
				type: 'string',
				description: 'Display name of the user, or slug of the team',
			},
			email: {
				type: 'string',
				description: 'Email address of the user. Only set for users',
			},
		},
	}),
	shared_c682d0a83a: () => ({
		type: 'array',
		description: 'Suggestions that become possible after this one is applied',
		items: {
			anyOf: [
				{
					type: 'object',
					description:
						"Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
				{
					type: 'object',
					required: ['enables', 'newSdkVersion', 'sdkName', 'sdkUrl', 'type'],
					properties: {
						type: {
							type: 'string',
							description: 'Kind of suggestion',
							enum: ['updateSdk'],
						},
						sdkName: {
							type: 'string',
							description: 'Name of the SDK to update',
						},
						newSdkVersion: {
							type: 'string',
							nullable: true,
							description: 'SDK version to update to',
						},
						sdkUrl: {
							type: 'string',
							nullable: true,
							description:
								"Documentation URL of the SDK. Null when it isn't known",
						},
						enables: { $ref: 'shared_1eff81e1ed' },
					},
				},
				{
					type: 'object',
					description:
						"Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
			],
		},
	}),
	shared_c960a9e05c: () => ({
		type: 'object',
		required: ['key', 'value'],
		properties: {
			query: {
				type: 'string',
				description:
					'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
			},
			key: { type: 'string', description: 'Tag key' },
			value: { type: 'string', description: 'Tag value' },
		},
	}),
	shared_cddaf9bc7c: () => ({
		type: 'object',
		required: [
			'type',
			'id',
			'name',
			'appconnectIssuer',
			'appconnectKey',
			'appconnectPrivateKey',
			'appName',
			'appId',
			'bundleId',
		],
		additionalProperties: false,
		properties: {
			type: {
				type: 'string',
				description: 'The source type, always `appStoreConnect`.',
				enum: ['appStoreConnect'],
			},
			id: {
				type: 'string',
				description: 'The ID of the source.',
				minLength: 1,
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the source.',
			},
			appconnectIssuer: {
				type: 'string',
				description: 'The issuer ID of the App Store Connect API key.',
				minLength: 36,
				maxLength: 36,
			},
			appconnectKey: {
				type: 'string',
				description: 'The key ID of the App Store Connect API key.',
				minLength: 2,
				maxLength: 20,
			},
			appconnectPrivateKey: {
				type: 'string',
				description: 'The private key of the App Store Connect API key.',
			},
			appName: {
				type: 'string',
				description: 'The name of the app in App Store Connect.',
				minLength: 1,
				maxLength: 512,
			},
			appId: {
				type: 'string',
				description: 'The ID of the app in App Store Connect.',
				minLength: 1,
			},
			bundleId: {
				type: 'string',
				description: 'The bundle ID of the app.',
				minLength: 1,
			},
		},
	}),
	shared_cecacda9a1: () => ({
		type: 'object',
		required: [
			'baseSize',
			'diffItems',
			'headSize',
			'itemType',
			'path',
			'sizeDiff',
			'type',
		],
		properties: {
			sizeDiff: {
				type: 'integer',
				description: 'Size change in bytes between the base and head builds',
			},
			headSize: {
				type: 'integer',
				nullable: true,
				description:
					'Size in bytes in the head build. Null when the item was removed',
			},
			baseSize: {
				type: 'integer',
				nullable: true,
				description:
					'Size in bytes in the base build. Null when the item was added',
			},
			path: { type: 'string', description: 'Path of the file or group' },
			itemType: {
				type: 'string',
				nullable: true,
				description: 'Type of the file or group',
			},
			type: {
				type: 'string',
				description: 'How the item changed',
				enum: ['added', 'removed', 'increased', 'decreased'],
			},
			diffItems: {
				type: 'array',
				nullable: true,
				description: "Changes to the item's children, in the same shape",
				items: {
					type: 'object',
					description:
						"Same as the DiffItemResponseDict this is inside. Its fields are left out here so it doesn't repeat forever.",
				},
			},
		},
	}),
	shared_d0bbe536af: () => ({
		type: 'object',
		nullable: true,
		description:
			'Contexts of the event, such as device, os, browser and runtime, keyed by alias',
		additionalProperties: {
			anyOf: [
				{
					type: 'object',
					description:
						'Application information. App context describes the application. As opposed to the runtime, this is the actual application that was running and carries metadata about the current session.',
					required: ['type'],
					additionalProperties: true,
					properties: {
						app_build: {
							type: 'string',
							nullable: true,
							description: 'Internal build ID as it appears on the platform.',
						},
						app_identifier: {
							type: 'string',
							nullable: true,
							description:
								'Version-independent application identifier, often a dotted bundle ID.',
						},
						app_memory: {
							description: 'Amount of memory used by the application in bytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						app_name: {
							type: 'string',
							nullable: true,
							description: 'Application name as it appears on the platform.',
						},
						app_start_time: {
							type: 'string',
							nullable: true,
							description:
								'Start time of the app. Formatted UTC timestamp when the user started the application.',
						},
						app_version: {
							type: 'string',
							nullable: true,
							description: 'Application version as it appears on the platform.',
						},
						build_type: {
							type: 'string',
							nullable: true,
							description:
								'String identifying the kind of build. For example, `testflight`.',
						},
						device_app_hash: {
							type: 'string',
							nullable: true,
							description: 'Application-specific device identifier.',
						},
						in_foreground: {
							type: 'boolean',
							nullable: true,
							description:
								"A flag indicating whether the app is in foreground or not. An app is in foreground when it's visible to the user.",
						},
						view_names: {
							type: 'array',
							nullable: true,
							description: 'The names of the currently visible views.',
							items: { type: 'string', nullable: true },
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['app'],
						},
					},
				},
				{
					type: 'object',
					description: 'Web browser information.',
					required: ['type'],
					additionalProperties: true,
					properties: {
						name: {
							type: 'string',
							nullable: true,
							description: 'Display name of the browser application.',
						},
						version: {
							type: 'string',
							nullable: true,
							description: 'Version string of the browser.',
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['browser'],
						},
					},
				},
				{
					type: 'object',
					required: ['type'],
					additionalProperties: true,
					properties: {
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['default'],
						},
					},
				},
				{
					type: 'object',
					description:
						'Device information. Device context describes the device that caused the event. This is most appropriate for mobile applications.',
					required: ['type'],
					additionalProperties: true,
					properties: {
						arch: {
							type: 'string',
							nullable: true,
							description: 'Native cpu architecture of the device.',
						},
						battery_level: {
							description:
								'Current battery level in %. If the device has a battery, this can be a floating point value defining the battery level (in the range 0-100).',
							anyOf: [{ type: 'number' }, { type: 'string' }, { type: 'null' }],
						},
						battery_status: {
							type: 'string',
							nullable: true,
							description:
								"Status of the device's battery. For example, `Unknown`, `Charging`, `Discharging`, `NotCharging`, `Full`.",
						},
						boot_time: {
							type: 'string',
							nullable: true,
							description: 'Indicator when the device was booted.',
						},
						brand: {
							type: 'string',
							nullable: true,
							description: 'Brand of the device.',
						},
						charging: {
							type: 'boolean',
							nullable: true,
							description: 'Whether the device was charging or not.',
						},
						cpu_description: {
							type: 'string',
							nullable: true,
							description:
								'CPU description. For example, Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz.',
						},
						device_type: {
							type: 'string',
							nullable: true,
							description:
								'Kind of device the application is running on. For example, `Unknown`, `Handheld`, `Console`, `Desktop`.',
						},
						device_unique_identifier: {
							type: 'string',
							nullable: true,
							description: 'Unique device identifier.',
						},
						external_free_storage: {
							description:
								'Free size of the attached external storage in bytes (eg: android SDK card).',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						external_storage_size: {
							description:
								'Total size of the attached external storage in bytes (eg: android SDK card).',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						family: {
							type: 'string',
							nullable: true,
							description:
								'Family of the device model. This is usually the common part of model names across generations. For instance, `iPhone` would be a reasonable family, so would be `Samsung Galaxy`.',
						},
						free_memory: {
							description: 'How much memory is still available in bytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						free_storage: {
							description: 'How much storage is free in bytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						locale: {
							type: 'string',
							nullable: true,
							description: 'ISO 639-1 code of the locale the device is set to.',
						},
						low_memory: {
							type: 'boolean',
							nullable: true,
							description: 'Whether the device was low on memory.',
						},
						manufacturer: {
							type: 'string',
							nullable: true,
							description: 'Manufacturer of the device.',
						},
						memory_size: {
							description: 'Total memory available in bytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						model: {
							type: 'string',
							nullable: true,
							description:
								'Device model. This, for example, can be `Samsung Galaxy S3`.',
						},
						model_id: {
							type: 'string',
							nullable: true,
							description:
								'Device model (internal identifier). An internal hardware revision to identify the device exactly.',
						},
						name: {
							type: 'string',
							nullable: true,
							description: 'Name of the device.',
						},
						online: {
							type: 'boolean',
							nullable: true,
							description: 'Whether the device was online or not.',
						},
						orientation: {
							type: 'string',
							nullable: true,
							description:
								'Current screen orientation. This can be a string `portrait` or `landscape` to define the orientation of a device.',
						},
						processor_count: {
							description: 'Number of "logical processors". For example, 8.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						processor_frequency: {
							description:
								'Processor frequency in MHz. Note that the actual CPU frequency might vary depending on current load and power conditions, especially on low-powered devices like phones and laptops.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						screen_density: {
							description: 'Device screen density.',
							anyOf: [{ type: 'number' }, { type: 'string' }, { type: 'null' }],
						},
						screen_dpi: {
							description: 'Screen density as dots-per-inch.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						screen_height_pixels: {
							description: 'Height of the screen in pixels.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						screen_resolution: {
							type: 'string',
							nullable: true,
							description:
								'Device screen resolution. (e.g.: 800x600, 3040x1444)',
						},
						screen_width_pixels: {
							description: 'Width of the screen in pixels.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						simulator: {
							type: 'boolean',
							nullable: true,
							description: 'Simulator/prod indicator.',
						},
						storage_size: {
							description: 'Total storage size of the device in bytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						supports_accelerometer: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the accelerometer is available on the device.',
						},
						supports_audio: {
							type: 'boolean',
							nullable: true,
							description: 'Whether audio is available on the device.',
						},
						supports_gyroscope: {
							type: 'boolean',
							nullable: true,
							description: 'Whether the gyroscope is available on the device.',
						},
						supports_location_service: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether location support is available on the device.',
						},
						supports_vibration: {
							type: 'boolean',
							nullable: true,
							description: 'Whether vibration is available on the device.',
						},
						timezone: {
							type: 'string',
							nullable: true,
							description: 'Timezone of the device.',
						},
						usable_memory: {
							description: 'How much memory is usable for the app in bytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						uuid: {
							type: 'string',
							nullable: true,
							description: 'UUID of the device.',
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['device'],
						},
					},
				},
				{
					type: 'object',
					description:
						'GPU information. Example: ``json "gpu": { "name": "AMD Radeon Pro 560", "vendor_name": "Apple", "memory_size": 4096, "api_type": "Metal", "multi_threaded_rendering": true, "version": "Metal", "npot_support": "Full" } ``',
					required: ['type'],
					additionalProperties: true,
					properties: {
						api_type: {
							type: 'string',
							nullable: true,
							description:
								'The device low-level API type. Examples: `"Apple Metal"` or `"Direct3D11"`',
						},
						graphics_shader_level: {
							type: 'string',
							nullable: true,
							description:
								'Approximate "shader capability" level of the graphics device. For Example: Shader Model 2.0, OpenGL ES 3.0, Metal / OpenGL ES 3.1, 27 (unknown)',
						},
						id: {
							description: 'The PCI identifier of the graphics device.',
							anyOf: [{ type: 'integer' }, { type: 'string' }],
						},
						max_texture_size: {
							description:
								'Largest size of a texture that is supported by the graphics hardware. For Example: 16384',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						memory_size: {
							description: 'The total GPU memory available in Megabytes.',
							anyOf: [
								{ type: 'integer', format: 'uint64', minimum: 0 },
								{ type: 'string' },
								{ type: 'null' },
							],
						},
						multi_threaded_rendering: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the GPU has multi-threaded rendering or not.',
						},
						name: {
							type: 'string',
							nullable: true,
							description: 'The name of the graphics device.',
						},
						npot_support: {
							type: 'string',
							nullable: true,
							description: 'The Non-Power-Of-Two support.',
						},
						supports_compute_shaders: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether compute shaders are available on the device.',
						},
						supports_draw_call_instancing: {
							type: 'boolean',
							nullable: true,
							description: 'Whether GPU draw call instancing is supported.',
						},
						supports_geometry_shaders: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether geometry shaders are available on the device.',
						},
						supports_ray_tracing: {
							type: 'boolean',
							nullable: true,
							description: 'Whether ray tracing is available on the device.',
						},
						vendor_id: {
							type: 'string',
							nullable: true,
							description: 'The PCI vendor identifier of the graphics device.',
						},
						vendor_name: {
							type: 'string',
							nullable: true,
							description:
								'The vendor name as reported by the graphics device.',
						},
						version: {
							type: 'string',
							nullable: true,
							description: 'The Version of the graphics device.',
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['gpu'],
						},
					},
				},
				{
					type: 'object',
					description: 'Monitor information.',
					required: ['type'],
					additionalProperties: true,
					properties: {
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['monitor'],
						},
					},
				},
				{
					type: 'object',
					description:
						'Operating system information. OS context describes the operating system on which the event was created. In web contexts, this is the operating system of the browser (generally pulled from the User-Agent string).',
					required: ['type'],
					additionalProperties: true,
					properties: {
						build: {
							type: 'string',
							nullable: true,
							description: 'Internal build number of the operating system.',
						},
						kernel_version: {
							type: 'string',
							nullable: true,
							description:
								'Current kernel version. This is typically the entire output of the `uname` syscall.',
						},
						name: {
							type: 'string',
							nullable: true,
							description: 'Name of the operating system.',
						},
						raw_description: {
							type: 'string',
							nullable: true,
							description:
								'Unprocessed operating system info. An unprocessed description string obtained by the operating system. For some well-known runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are not explicitly given.',
						},
						rooted: {
							type: 'boolean',
							nullable: true,
							description: 'Indicator if the OS is rooted (mobile mostly).',
						},
						version: {
							type: 'string',
							nullable: true,
							description: 'Version of the operating system.',
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['os'],
						},
					},
				},
				{
					type: 'object',
					description:
						'OpenTelemetry Context If an event has this context, it was generated from an OpenTelemetry signal (trace, metric, log).',
					required: ['type'],
					additionalProperties: true,
					properties: {
						attributes: {
							type: 'object',
							nullable: true,
							description:
								'Attributes of the OpenTelemetry span that maps to a Sentry event.',
							additionalProperties: {
								anyOf: [
									{ type: 'string' },
									{ type: 'boolean' },
									{ type: 'integer' },
									{ type: 'number' },
									{
										type: 'array',
										items: {
											anyOf: [
												{ type: 'string' },
												{ type: 'boolean' },
												{ type: 'integer' },
												{ type: 'number' },
											],
										},
									},
								],
							},
						},
						resource: {
							type: 'object',
							nullable: true,
							description: 'Information about an OpenTelemetry resource.',
							additionalProperties: {
								anyOf: [
									{ type: 'string' },
									{ type: 'boolean' },
									{ type: 'integer' },
									{ type: 'number' },
									{
										type: 'array',
										items: {
											anyOf: [
												{ type: 'string' },
												{ type: 'boolean' },
												{ type: 'integer' },
												{ type: 'number' },
											],
										},
									},
								],
							},
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['otel'],
						},
					},
				},
				{
					type: 'object',
					description:
						'Runtime information. Runtime context describes a runtime in more detail. Typically, this context is present in `contexts` multiple times if multiple runtimes are involved (for instance, if you have a JavaScript application running on top of JVM).',
					required: ['type'],
					additionalProperties: true,
					properties: {
						build: {
							type: 'string',
							nullable: true,
							description:
								'Application build string, if it is separate from the version.',
						},
						name: {
							type: 'string',
							nullable: true,
							description: 'Runtime name.',
						},
						raw_description: {
							type: 'string',
							nullable: true,
							description:
								'Unprocessed runtime info. An unprocessed description string obtained by the runtime. For some well-known runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are not explicitly given.',
						},
						version: {
							type: 'string',
							nullable: true,
							description: 'Runtime version string.',
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['runtime'],
						},
					},
				},
				{
					type: 'object',
					description: 'Trace context',
					required: ['type'],
					additionalProperties: true,
					properties: {
						client_sample_rate: {
							description:
								"The client-side sample rate as reported in the envelope's `trace.sample_rate` header. The server takes this field from envelope headers and writes it back into the event. Clients should not ever send this value.",
							anyOf: [{ type: 'number' }, { type: 'string' }, { type: 'null' }],
						},
						exclusive_time: {
							description:
								'The amount of time in milliseconds spent in this transaction span, excluding its immediate child spans.',
							anyOf: [{ type: 'number' }, { type: 'string' }, { type: 'null' }],
						},
						op: {
							type: 'string',
							nullable: true,
							description: 'Span type (see `OperationType` docs).',
						},
						origin: {
							type: 'string',
							nullable: true,
							description:
								'The origin of the trace indicates what created the trace (see [OriginType] docs).',
						},
						parent_span_id: {
							description: 'The ID of the span enclosing this span.',
							anyOf: [{ type: 'string' }, { type: 'null' }],
						},
						sampled: {
							type: 'boolean',
							nullable: true,
							description:
								'Track whether the trace connected to this event has been sampled entirely. This flag only applies to events with [`Error`] type that have an associated dynamic sampling context.',
						},
						span_id: {
							description: 'The ID of the span.',
							anyOf: [{ type: 'string' }, { type: 'null' }],
						},
						status: {
							type: 'string',
							nullable: true,
							description:
								'Whether the trace failed or succeeded. Currently only used to indicate status of individual transactions.',
							enum: [
								'ok',
								'cancelled',
								'unknown',
								'invalid_argument',
								'deadline_exceeded',
								'not_found',
								'already_exists',
								'permission_denied',
								'resource_exhausted',
								'failed_precondition',
								'aborted',
								'out_of_range',
								'unimplemented',
								'internal_error',
								'unavailable',
								'data_loss',
								'unauthenticated',
								null,
							],
						},
						trace_id: {
							description: 'The trace ID.',
							anyOf: [{ type: 'string' }, { type: 'null' }],
						},
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['trace'],
						},
					},
				},
				{
					type: 'object',
					required: ['type'],
					additionalProperties: true,
					properties: {
						type: {
							type: 'string',
							description: 'Type of the context',
							enum: ['unity'],
						},
					},
				},
			],
		},
	}),
	shared_d1cbe8db26: () => ({
		type: 'object',
		description:
			"Where to install the integration when it's installed outside Sentry",
		required: ['buttonText', 'noticeText', 'url'],
		properties: {
			url: {
				type: 'string',
				description:
					'URL to install the integration from, such as a marketplace',
			},
			buttonText: {
				type: 'string',
				description: 'Label of the install button',
			},
			noticeText: {
				type: 'string',
				description: 'Notice shown before the user leaves Sentry',
			},
		},
	}),
	shared_d400d2ef92: () => ({
		type: 'object',
		description: 'App details of the build',
		required: [
			'appId',
			'artifactType',
			'buildNumber',
			'dateAdded',
			'dateBuilt',
			'name',
			'version',
		],
		properties: {
			appId: {
				type: 'string',
				nullable: true,
				description: 'App identifier of the build',
			},
			name: { type: 'string', nullable: true, description: 'App name' },
			version: {
				type: 'string',
				nullable: true,
				description: 'Version of the build',
			},
			buildNumber: {
				type: 'integer',
				nullable: true,
				description: 'Build number',
			},
			artifactType: {
				type: 'string',
				nullable: true,
				description: 'Type of the build file',
				enum: ['XCARCHIVE', 'AAB', 'APK', null],
			},
			dateAdded: {
				type: 'string',
				nullable: true,
				description: 'When the build was uploaded (ISO 8601)',
			},
			dateBuilt: {
				type: 'string',
				nullable: true,
				description: 'When the build was built (ISO 8601)',
			},
		},
	}),
	shared_d451304612: () => ({
		type: 'array',
		description: 'Conditions in the group',
		items: {
			type: 'object',
			required: ['comparison', 'conditionResult', 'id', 'type'],
			properties: {
				id: { type: 'string', description: 'ID of the condition' },
				type: {
					type: 'string',
					description:
						'Type of the condition, such as first_seen_event or level',
				},
				comparison: {
					description:
						'Value the condition compares against, which depends on its type',
					anyOf: [
						{ type: 'number' },
						{ type: 'string' },
						{ type: 'boolean' },
						{
							type: 'object',
							required: ['comparisonType', 'value', 'time'],
							additionalProperties: false,
							properties: {
								comparisonType: {
									type: 'string',
									description:
										'Whether the issue must be older or newer than the age',
									enum: ['older', 'newer'],
								},
								value: {
									type: 'integer',
									description: 'Age of the issue, in units of time',
									minimum: 0,
								},
								time: {
									type: 'string',
									description: 'Unit of the age',
									enum: ['minute', 'hour', 'day', 'week'],
								},
							},
						},
						{
							type: 'object',
							required: ['sensitivity', 'seasonality', 'thresholdType'],
							additionalProperties: false,
							properties: {
								sensitivity: {
									type: 'string',
									description: 'How sensitive anomaly detection is',
									enum: ['low', 'medium', 'high'],
								},
								seasonality: {
									type: 'string',
									description:
										'Seasonal pattern that anomaly detection accounts for',
									enum: [
										'auto',
										'hourly',
										'daily',
										'weekly',
										'hourly_daily',
										'hourly_weekly',
										'hourly_daily_weekly',
										'daily_weekly',
									],
								},
								thresholdType: {
									type: 'integer',
									description:
										'Anomalies to detect: 0 above, 1 below, 2 above or below the expected value',
									enum: [0, 1, 2],
								},
							},
						},
						{
							type: 'object',
							required: ['targetType'],
							additionalProperties: false,
							properties: {
								targetType: {
									type: 'string',
									description: 'Who the issue must be assigned to',
									enum: ['Unassigned', 'Team', 'Member'],
								},
								targetIdentifier: {
									description:
										'ID of the team or member. Not set for Unassigned',
									anyOf: [{ type: 'integer' }, { type: 'string' }],
								},
							},
						},
						{
							type: 'object',
							additionalProperties: false,
							properties: {
								attribute: { $ref: 'shared_378c7285c1' },
								match: {
									type: 'string',
									description:
										'How to compare, such as eq for equals, co for contains or is for is set',
									enum: [
										'co',
										'ew',
										'eq',
										'is',
										'in',
										'nc',
										'new',
										'ne',
										'ns',
										'nsw',
										'nin',
										'sw',
									],
								},
								value: {
									type: 'string',
									description:
										'Value to compare the attribute against. Not set for is and ns',
								},
							},
						},
						{ type: 'integer', minimum: 1 },
						{
							type: 'object',
							required: ['interval', 'value'],
							additionalProperties: false,
							properties: {
								interval: {
									type: 'string',
									description: 'Time window to count in, such as 1h',
									enum: ['1m', '5m', '15m', '1h', '1d', '1w', '30d'],
								},
								value: {
									type: 'integer',
									description:
										'Number of events in the interval that meets the condition',
									minimum: 0,
								},
								filters: { $ref: 'shared_7937c9e0f3' },
							},
						},
						{
							type: 'object',
							required: ['interval', 'value', 'comparisonInterval'],
							additionalProperties: false,
							properties: {
								interval: {
									type: 'string',
									description: 'Time window to count in, such as 1h',
									enum: ['1m', '5m', '15m', '1h', '1d', '1w', '30d'],
								},
								value: {
									type: 'integer',
									description:
										'Percent increase in events over the comparison interval that meets the condition',
									minimum: 0,
								},
								comparisonInterval: {
									type: 'string',
									description:
										'Earlier time window to compare the count against, such as 1w',
									enum: ['5m', '15m', '1h', '1d', '1w', '30d'],
								},
								filters: { $ref: 'shared_7937c9e0f3' },
							},
						},
						{
							type: 'object',
							required: ['interval', 'value'],
							additionalProperties: false,
							properties: {
								interval: {
									type: 'string',
									description: 'Time window to count in, such as 1h',
									enum: ['1m', '5m', '15m', '1h', '1d', '1w', '30d'],
								},
								value: {
									type: 'integer',
									description:
										'Number of affected users in the interval that meets the condition',
									minimum: 0,
								},
								filters: { $ref: 'shared_7937c9e0f3' },
							},
						},
						{
							type: 'object',
							required: ['interval', 'value', 'comparisonInterval'],
							additionalProperties: false,
							properties: {
								interval: {
									type: 'string',
									description: 'Time window to count in, such as 1h',
									enum: ['1m', '5m', '15m', '1h', '1d', '1w', '30d'],
								},
								value: {
									type: 'integer',
									description:
										'Percent increase in affected users over the comparison interval that meets the condition',
									minimum: 0,
								},
								comparisonInterval: {
									type: 'string',
									description:
										'Earlier time window to compare the count against, such as 1w',
									enum: ['5m', '15m', '1h', '1d', '1w', '30d'],
								},
								filters: { $ref: 'shared_7937c9e0f3' },
							},
						},
						{
							type: 'object',
							required: ['value'],
							additionalProperties: false,
							properties: {
								value: {
									type: 'integer',
									description: 'ID of the issue category',
									enum: [
										1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
										19,
									],
								},
								include: {
									type: 'boolean',
									description:
										'Whether the issue must be in the category or not. Defaults to true',
								},
							},
						},
						{
							type: 'object',
							required: ['value'],
							additionalProperties: false,
							properties: {
								value: {
									type: 'integer',
									description: 'Number of times the issue must have occurred',
									minimum: 0,
								},
							},
						},
						{ type: 'integer', enum: [25, 50, 75] },
						{ type: 'integer', enum: [1] },
						{
							type: 'object',
							required: ['value'],
							additionalProperties: false,
							properties: {
								value: {
									type: 'string',
									description: 'Slug of the issue type',
									enum: [
										'performance_slow_db_query',
										'performance_render_blocking_asset_span',
										'performance_n_plus_one_db_queries',
										'performance_n_plus_one_db_queries_experimental',
										'performance_consecutive_db_queries',
										'performance_file_io_main_thread',
										'performance_consecutive_http',
										'performance_n_plus_one_api_calls',
										'performance_n_plus_one_api_calls_experimental',
										'performance_m_n_plus_one_db_queries',
										'performance_m_n_plus_one_db_queries_experimental',
										'performance_uncompressed_assets',
										'performance_db_main_thread',
										'performance_large_http_payload',
										'performance_http_overhead',
										'performance_p95_endpoint_regression',
										'performance_streamed_spans_exp',
										'db_query_injection_vulnerability',
										'query_injection_vulnerability',
										'profile_file_io_main_thread',
										'profile_image_decode_main_thread',
										'profile_json_decode_main_thread',
										'profile_regex_main_thread',
										'profile_frame_drop',
										'profile_function_regression',
										'llm_detected_experimental',
										'llm_detected_experimental_v2',
										'ai_detected_http',
										'ai_detected_db',
										'ai_detected_runtime_performance',
										'ai_detected_security',
										'ai_detected_code_health',
										'ai_detected_general',
										'replay_click_rage',
										'replay_hydration_error',
										'feedback',
										'web_vitals',
										'issue_stream',
										'metric_issue',
										'error',
										'uptime_domain_failure',
										'send-test-notification',
										'monitor_check_in_failure',
										'sourcemap_configuration',
										'low_value_span_configuration',
										'preprod_size_analysis',
									],
								},
								include: {
									type: 'boolean',
									description:
										'Whether the issue must be of the type or not. Defaults to true',
								},
							},
						},
						{
							type: 'object',
							required: ['releaseAgeType', 'ageComparison', 'environment'],
							additionalProperties: false,
							properties: {
								releaseAgeType: {
									type: 'string',
									description:
										'Whether to compare against the oldest or newest adopted release',
									enum: ['oldest', 'newest'],
								},
								ageComparison: {
									type: 'string',
									description:
										"Whether the event's release must be older or newer than that release",
									enum: ['older', 'newer'],
								},
								environment: {
									type: 'string',
									description: 'Environment the release was adopted in',
								},
							},
						},
						{
							type: 'object',
							required: ['level', 'match'],
							additionalProperties: false,
							properties: {
								level: {
									type: 'integer',
									description:
										'Event level: 0 sample, 10 debug, 20 info, 30 warning, 40 error, 50 fatal',
									enum: [0, 10, 20, 30, 40, 50],
								},
								match: {
									type: 'string',
									description:
										"How to compare the event's level: eq, gte or lte",
									enum: ['eq', 'gte', 'lte'],
								},
							},
						},
						{
							type: 'object',
							required: ['interval', 'value'],
							additionalProperties: false,
							properties: {
								interval: {
									type: 'string',
									description: 'Time window to count in, such as 1h',
									enum: ['1m', '5m', '10m', '30m', '1h'],
								},
								value: {
									type: 'number',
									description:
										'Percent of sessions affected in the interval that meets the condition',
									minimum: 0,
									maximum: 100,
								},
								filters: { $ref: 'shared_7937c9e0f3' },
							},
						},
						{
							type: 'object',
							required: ['interval', 'value', 'comparisonInterval'],
							additionalProperties: false,
							properties: {
								interval: {
									type: 'string',
									description: 'Time window to count in, such as 1h',
									enum: ['1m', '5m', '10m', '30m', '1h'],
								},
								value: {
									type: 'number',
									description:
										'Percent increase in affected sessions over the comparison interval that meets the condition',
									minimum: 0,
								},
								comparisonInterval: {
									type: 'string',
									description:
										'Earlier time window to compare the count against, such as 1w',
									enum: ['5m', '15m', '1h', '1d', '1w', '30d'],
								},
								filters: { $ref: 'shared_7937c9e0f3' },
							},
						},
						{
							type: 'array',
							minItems: 1,
							uniqueItems: true,
							items: {
								type: 'string',
								enum: [
									'rca_completed',
									'solution_completed',
									'coding_completed',
									'pr_ready_for_review',
								],
							},
						},
						{
							type: 'object',
							additionalProperties: false,
							properties: {
								key: {
									type: 'string',
									description: 'Tag key to match',
									pattern: '^[a-zA-Z0-9_\\.:-]+$',
								},
								match: {
									type: 'string',
									description:
										'How to compare, such as eq for equals, co for contains or is for is set',
									enum: [
										'co',
										'ew',
										'eq',
										'is',
										'in',
										'nc',
										'new',
										'ne',
										'ns',
										'nsw',
										'nin',
										'sw',
									],
								},
								value: {
									type: 'string',
									description:
										'Value to compare the tag against. Not set for is and ns',
								},
							},
						},
					],
				},
				conditionResult: {
					description:
						'Result the condition produces when it matches: true for alert conditions, or the priority level for monitor conditions',
					anyOf: [
						{ type: 'boolean' },
						{ type: 'integer' },
						{ type: 'number' },
						{ type: 'null' },
					],
				},
			},
		},
	}),
	shared_d89ec692c4: () => ({
		type: 'object',
		nullable: true,
		description: 'SDK that sent the event',
		required: ['name', 'version'],
		properties: {
			name: {
				type: 'string',
				nullable: true,
				description:
					'Name of the SDK that sent the event, such as sentry.python',
			},
			version: {
				type: 'string',
				nullable: true,
				description: 'Version of the SDK',
			},
		},
	}),
	shared_d90085094b: () => ({
		anyOf: [
			{ $ref: 'shared_54c8f209e3' },
			{ type: 'array', items: { $ref: 'SnubaQueryValidator' } },
			{ type: 'array', items: { $ref: 'MonitorDataSourceValidator' } },
			{ type: 'array', items: { $ref: 'UptimeMonitorDataSourceValidator' } },
		],
	}),
	shared_d9b9d1804e: () => ({
		type: 'object',
		description:
			'Restrictions on which debug files are requested from the source.',
		additionalProperties: false,
		properties: {
			filetypes: {
				type: 'array',
				description:
					'The file types requested from the source. Empty means all file types.',
				items: {
					type: 'string',
					enum: [
						'pe',
						'pdb',
						'portablepdb',
						'mach_debug',
						'mach_code',
						'elf_debug',
						'elf_code',
						'wasm_debug',
						'wasm_code',
						'breakpad',
						'sourcebundle',
						'uuidmap',
						'bcsymbolmap',
						'il2cpp',
						'proguard',
						'dartsymbolmap',
					],
				},
			},
			path_patterns: {
				type: 'array',
				description:
					'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
				items: { type: 'string' },
			},
			requires_checksum: {
				type: 'boolean',
				description:
					'Whether requests to the source must include a debug checksum.',
			},
		},
	}),
	shared_da0045edf2: () => ({
		type: 'object',
		description: 'Over-the-air update metadata',
		properties: {
			channel: {
				type: 'string',
				nullable: true,
				description: 'Channel of the over-the-air update',
			},
			runtime_version: {
				type: 'string',
				nullable: true,
				description: 'Runtime version of the over-the-air update',
			},
			update_id: {
				type: 'string',
				nullable: true,
				description: 'ID of the over-the-air update',
			},
		},
	}),
	shared_db2ccc29ed: () => ({
		type: 'array',
		nullable: true,
		description:
			"Features the installation can't support because of missing permissions. Null for providers without a permissions model",
		items: {
			type: 'object',
			description:
				'A feature the installation can no longer support, named by the permission tier it falls short of, so the update-permissions modal can list them.',
			required: ['description', 'key'],
			properties: {
				key: { type: 'string', description: 'Key of the missing feature' },
				description: {
					type: 'string',
					description: 'Description of the missing feature',
				},
			},
		},
	}),
	shared_dc57ce2a79: () => ({
		anyOf: [{ type: 'integer' }, { type: 'string', pattern: '^\\d+[smhdw]?$' }],
		description:
			'The size of the bucket for the timeseries to have, must be a value smaller than the window being queried. Either a number of seconds, or a number with a unit suffix of `s`, `m`, `h`, `d`, or `w`, such as `5m` or `1h`. If the interval is invalid a default interval will be selected instead',
	}),
	shared_dcba5b3875: () => ({
		type: 'object',
		required: ['count', 'firstSeen', 'key', 'lastSeen', 'name', 'value'],
		properties: {
			query: {
				type: 'string',
				nullable: true,
				description:
					'Search query that matches events with the tag value. Only set for the user tag',
			},
			key: {
				type: 'string',
				description:
					'Tag key, with the `sentry:` prefix removed from built-in keys',
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					'Display label of the tag value. For the user tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed',
			},
			value: { type: 'string', nullable: true, description: 'Tag value' },
			count: {
				type: 'integer',
				nullable: true,
				description:
					'Number of events with the tag value. Null for an empty value',
			},
			lastSeen: {
				type: 'string',
				nullable: true,
				description:
					'When the tag value was last seen (ISO 8601). Null for an empty value',
			},
			firstSeen: {
				type: 'string',
				nullable: true,
				description:
					'When the tag value was first seen (ISO 8601). Null for an empty value',
			},
		},
	}),
	shared_dd5cd5e731: () => ({
		type: 'array',
		items: {
			oneOf: [
				{
					type: 'object',
					required: ['type', 'comparison', 'conditionResult'],
					properties: {
						id: { type: 'integer' },
						conditionResult: { type: 'integer', enum: [0, 50, 75] },
						type: { type: 'string', enum: ['gt', 'lt', 'gte', 'lte'] },
						comparison: { type: 'number' },
					},
				},
				{
					type: 'object',
					required: ['type', 'comparison', 'conditionResult'],
					properties: {
						id: { type: 'integer' },
						conditionResult: { type: 'integer', enum: [0, 50, 75] },
						type: { type: 'string', enum: ['anomaly_detection'] },
						comparison: {
							type: 'object',
							required: ['sensitivity', 'seasonality', 'thresholdType'],
							additionalProperties: false,
							properties: {
								sensitivity: {
									type: 'string',
									enum: ['low', 'medium', 'high'],
								},
								seasonality: {
									type: 'string',
									enum: [
										'auto',
										'hourly',
										'daily',
										'weekly',
										'hourly_daily',
										'hourly_weekly',
										'hourly_daily_weekly',
										'daily_weekly',
									],
								},
								thresholdType: { type: 'integer', enum: [0, 1, 2] },
							},
						},
					},
				},
			],
		},
	}),
	shared_deb6cfcecd: () => ({
		type: 'array',
		description: 'Files the insight applies to',
		items: {
			type: 'object',
			required: ['filePath', 'totalSavings'],
			properties: {
				filePath: {
					type: 'string',
					description: 'Path of the file inside the build',
				},
				totalSavings: {
					type: 'integer',
					description: 'Potential savings for the file in bytes',
				},
			},
		},
	}),
	shared_df4c1a5c20: () => ({
		type: 'array',
		description:
			'Two-factor authenticators of the user, without backup methods such as recovery codes',
		items: { $ref: 'shared_0ecacd0f4d' },
	}),
	shared_e19c92006f: () => ({
		type: 'object',
		required: ['files', 'name', 'totalSavings'],
		properties: {
			name: { type: 'string', description: 'Name of the group' },
			files: {
				type: 'array',
				description: 'Files in the group',
				items: {
					type: 'object',
					required: ['filePath', 'totalSavings'],
					properties: {
						filePath: {
							type: 'string',
							description: 'Path of the file inside the build',
						},
						totalSavings: {
							type: 'integer',
							description: 'Potential savings for the file in bytes',
						},
					},
				},
			},
			totalSavings: {
				type: 'integer',
				description: 'Potential savings for the group in bytes',
			},
		},
	}),
	shared_e43d9b25e2: () => ({
		type: 'object',
		nullable: true,
		description: 'Large audio files',
		required: ['files', 'totalSavings'],
		properties: {
			totalSavings: {
				type: 'integer',
				description: 'Potential savings of the insight in bytes',
			},
			files: { $ref: 'shared_deb6cfcecd' },
		},
	}),
	shared_e65a978438: () => ({
		type: 'object',
		description: 'Project the issue belongs to',
		required: ['id', 'name', 'platform', 'slug'],
		properties: {
			id: {
				type: 'string',
				description: 'ID of the project',
				pattern: '^[0-9]+$',
			},
			name: { type: 'string', description: 'Name of the project' },
			slug: {
				type: 'string',
				description: 'Slug of the project',
				pattern: '^[-a-zA-Z0-9_]+$',
			},
			platform: {
				type: 'string',
				nullable: true,
				description: 'Platform of the project',
			},
		},
	}),
	shared_e7aa402139: () => ({
		required: ['attribute', 'match', 'value'],
		properties: {
			attribute: { $ref: 'shared_1e9dfc82ff' },
			match: {},
			value: { type: 'string' },
		},
	}),
	shared_e7c36b9aae: () => ({
		description:
			'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
		anyOf: [
			{ type: 'string' },
			{
				type: 'array',
				minLength: 2,
				maxLength: 2,
				items: {
					anyOf: [
						{ type: 'integer' },
						{
							type: 'string',
							enum: ['year', 'month', 'week', 'day', 'hour', 'minute'],
						},
					],
				},
			},
		],
	}),
	shared_ee1e22223c: () => ({
		type: 'object',
		description: 'Ingestion status for the data behind a response.',
		required: ['status'],
		properties: {
			status: {
				type: 'string',
				description:
					'Ingestion status of the data: healthy, stalled, idle or unknown',
			},
			delaySeconds: {
				type: 'number',
				description: 'Measured ingestion delay in seconds',
			},
			completeThrough: {
				type: 'number',
				description:
					'Time through which the data is complete, as a Unix timestamp in milliseconds',
			},
		},
	}),
	shared_ee39b6dcf4: () => ({
		type: 'array',
		items: {
			type: 'string',
			description:
				'* `activity` * `browser` * `clicks` * `count_dead_clicks` * `count_errors` * `count_infos` * `count_rage_clicks` * `count_segments` * `count_urls` * `count_warnings` * `device` * `dist` * `duration` * `environment` * `error_ids` * `finished_at` * `has_viewed` * `id` * `is_archived` * `os` * `ota_updates` * `platform` * `project_id` * `releases` * `replay_type` * `sdk` * `segment_names` *...',
			enum: [
				'activity',
				'browser',
				'clicks',
				'count_dead_clicks',
				'count_errors',
				'count_infos',
				'count_rage_clicks',
				'count_segments',
				'count_urls',
				'count_warnings',
				'device',
				'dist',
				'duration',
				'environment',
				'error_ids',
				'finished_at',
				'has_viewed',
				'id',
				'is_archived',
				'os',
				'ota_updates',
				'platform',
				'project_id',
				'releases',
				'replay_type',
				'sdk',
				'segment_names',
				'started_at',
				'tags',
				'trace_ids',
				'urls',
				'user',
			],
		},
	}),
	shared_ef7bd5e364: () => ({
		type: 'object',
		description: 'Schema for GitHub ticket creation action data blob',
		required: ['additionalFields'],
		additionalProperties: false,
		properties: {
			dynamicFormFields: {
				type: 'array',
				description: 'Dynamic form fields from customer configuration',
				items: { type: 'object' },
			},
			additionalFields: {
				type: 'object',
				description: "Additional fields that aren't part of standard fields",
				required: ['repo'],
				additionalProperties: true,
				properties: {
					repo: { type: 'string' },
					labels: { type: 'array', nullable: true, items: { type: 'string' } },
					assignee: { type: 'string', nullable: true },
				},
			},
		},
	}),
};
