// Generated from developers.notion.com/openapi.json (Notion-Version 2026-12-01). Run the Notion generator (corsair-brain kits/plugin-gen/notion) to update.
// Entries are NotionOperation values; manifest.ts reads them.
export const operationData1: Record<string, () => unknown> = {
	'meetingNotes.createPage': () => ({
		id: 'meetingNotes.createPage',
		method: 'POST',
		path: '/v1/meeting_notes',
		request: 'json',
		fields: [
			['parent', 'body', 'parent'],
			['title', 'body', 'title'],
			['markdown', 'body', 'markdown'],
			['calendar_event', 'body', 'calendar_event'],
			['markdown_version', 'body', 'markdown_version'],
		],
		input: {
			type: 'object',
			properties: {
				parent: {
					description:
						"Page or data source to create the meeting note in. Defaults to the user's meeting notes database, which is created if they don't have one. Not accepted with calendar_event.",
					oneOf: [
						{
							required: ['type', 'page_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always `page_id`',
									const: 'page_id',
									type: 'string',
								},
								page_id: {
									description: 'ID of the parent page.',
									$ref: 'idRequest',
								},
							},
						},
						{
							required: ['type', 'data_source_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always `data_source_id`',
									const: 'data_source_id',
									type: 'string',
								},
								data_source_id: {
									description: 'ID of the parent data source.',
									$ref: 'idRequest',
								},
							},
						},
					],
				},
				title: {
					description:
						'Title for the meeting note. Not accepted with calendar_event.',
					maxLength: 2000,
					type: 'string',
				},
				markdown: {
					description:
						"Content for the meeting note's Notes tab, as Markdown. Not accepted with calendar_event.",
					type: 'string',
				},
				calendar_event: {
					description:
						"Calendar event to get or create the meeting note for. The meeting note is filed and titled like the event's other meeting notes. Add content to it afterwards.",
					required: ['calendar', 'event_id'],
					additionalProperties: false,
					type: 'object',
					properties: {
						calendar: {
							description: 'The calendar the event belongs to.',
							required: ['account_id', 'calendar_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								account_id: {
									description: 'ID of the calendar account.',
									minLength: 1,
									type: 'string',
								},
								calendar_id: {
									description: 'ID of the calendar.',
									minLength: 1,
									type: 'string',
								},
							},
						},
						event_id: {
							description:
								"ID of the event, as returned in eventId by Notion MCP's notion-calendar-list-events.",
							minLength: 1,
							type: 'string',
						},
					},
				},
				markdown_version: {
					description:
						"The Markdown syntax to use. `v2` is [Notion-flavored Markdown](https://developers.notion.com/guides/data-apis/notion-flavored-markdown) and is recommended. `v1` is enhanced markdown. It's deprecated. It's the default on `2026-03-11` and older. On `2026-12-01`, `v2` is the default and `v1`...",
					enum: ['v1', 'v2'],
					type: 'string',
				},
			},
			required: [],
		},
		output: {
			required: ['object', 'meeting_note', 'created'],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always "meeting_note_page_result".',
					const: 'meeting_note_page_result',
					type: 'string',
				},
				meeting_note: {
					description: 'The full-page meeting note, as a meeting_notes block.',
					required: [
						'object',
						'id',
						'type',
						'meeting_notes',
						'created_time',
						'last_edited_time',
						'created_by',
						'last_edited_by',
						'has_children',
						'in_trash',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: {
							description: 'Always "block".',
							const: 'block',
							type: 'string',
						},
						id: {
							description: 'The ID of the meeting note block.',
							$ref: 'idResponse',
						},
						type: {
							description: 'Always "meeting_notes".',
							const: 'meeting_notes',
							type: 'string',
						},
						meeting_notes: {
							description: 'Meeting note content fields.',
							required: ['is_full_page'],
							additionalProperties: false,
							type: 'object',
							properties: {
								is_full_page: {
									description: 'Whether this is a full-page meeting note.',
									type: 'boolean',
								},
								title: {
									description: 'Title of the meeting note as rich text.',
									maxItems: 100,
									type: 'array',
									items: { $ref: 'richTextItemResponse' },
								},
								status: {
									description:
										'Current processing status of the meeting note transcription.',
									enum: [
										'transcription_not_started',
										'transcription_paused',
										'transcription_in_progress',
										'transcription_failed',
										'summary_in_progress',
										'notes_ready',
									],
									type: 'string',
								},
								children: {
									description:
										'Block IDs for each tab (summary, notes, transcript).',
									additionalProperties: false,
									type: 'object',
									properties: {
										summary_block_id: {
											description: 'Block ID of the AI summary tab.',
											$ref: 'idResponse',
										},
										notes_block_id: {
											description: 'Block ID of the meeting notes tab.',
											$ref: 'idResponse',
										},
										transcript_block_id: {
											description: 'Block ID of the transcript tab.',
											$ref: 'idResponse',
										},
									},
								},
								calendar_event: {
									description:
										'Calendar event metadata associated with this meeting note.',
									required: ['start_time', 'end_time'],
									additionalProperties: false,
									type: 'object',
									properties: {
										start_time: {
											description: 'ISO-8601 start time of the calendar event.',
											type: 'string',
										},
										end_time: {
											description: 'ISO-8601 end time of the calendar event.',
											type: 'string',
										},
										event_id: {
											description:
												'ID of the calendar event, as returned by the calendar tools.',
											type: 'string',
										},
										attendees: {
											description: 'List of attendee user IDs.',
											maxItems: 100,
											type: 'array',
											items: { $ref: 'idResponse' },
										},
									},
								},
								recording: {
									description: 'Start and end times of the actual recording.',
									additionalProperties: false,
									type: 'object',
									properties: {
										start_time: {
											description:
												'ISO-8601 timestamp when the recording started.',
											type: 'string',
										},
										end_time: {
											description:
												'ISO-8601 timestamp when the recording ended.',
											type: 'string',
										},
									},
								},
							},
						},
						created_time: {
							description:
								'ISO-8601 timestamp when this meeting note was created.',
							type: 'string',
						},
						last_edited_time: {
							description:
								'ISO-8601 timestamp when this meeting note was last edited.',
							type: 'string',
						},
						created_by: {
							description: 'User who created this meeting note.',
							$ref: 'partialUserObjectResponse',
						},
						last_edited_by: {
							description: 'User who last edited this meeting note.',
							$ref: 'partialUserObjectResponse',
						},
						has_children: {
							description: 'Whether this block has child blocks.',
							type: 'boolean',
						},
						in_trash: {
							description: 'Whether this meeting note is in the trash.',
							type: 'boolean',
						},
					},
				},
				created: {
					description:
						'Whether the meeting note was created, rather than an existing meeting note for the event returned.',
					type: 'boolean',
				},
			},
		},
	}),
	'meetingNotes.query': () => ({
		id: 'meetingNotes.query',
		method: 'POST',
		path: '/v1/blocks/meeting_notes/query',
		request: 'json',
		fields: [
			['filter', 'body', 'filter'],
			['sort', 'body', 'sort'],
			['limit', 'body', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				filter: {
					description:
						'Optional filter for querying meeting notes. Supports combinator (and/or) and property filters on title, attendees, created_time, created_by, last_edited_time, last_edited_by.',
					required: ['operator'],
					type: 'object',
					properties: {
						operator: {
							description: 'Operator for combinator filters.',
							enum: ['and', 'or'],
							type: 'string',
						},
						filters: {
							description:
								'Nested filters; each may be a combinator (and/or) or property filter.',
							maxItems: 100,
							type: 'array',
							items: {
								oneOf: [
									{ $ref: 'meetingNotesPropertyFilter' },
									{
										required: ['operator', 'filters'],
										additionalProperties: false,
										type: 'object',
										properties: {
											operator: {
												description:
													'Whether every child must match, or any of them.',
												enum: ['and', 'or'],
												type: 'string',
											},
											filters: {
												description:
													'The conditions in this group. A group with no conditions matches nothing, so send at least one.',
												maxItems: 100,
												type: 'array',
												items: { $ref: 'meetingNotesPropertyFilter' },
											},
										},
									},
								],
							},
						},
					},
				},
				sort: {
					description:
						'Optional sort order for the results. Each entry specifies a property name and direction.',
					maxItems: 100,
					type: 'array',
					items: {
						required: ['property', 'direction'],
						type: 'object',
						properties: {
							property: {
								description: 'Property name to sort by.',
								enum: [
									'title',
									'attendees',
									'created_time',
									'created_by',
									'last_edited_time',
									'last_edited_by',
								],
								type: 'string',
							},
							direction: {
								description:
									"Sort direction. Must be 'ascending' or 'descending'.",
								enum: ['ascending', 'descending'],
								type: 'string',
							},
						},
					},
				},
				limit: {
					description: 'Maximum number of results to return. Defaults to 50.',
					minimum: 1,
					maximum: 50,
					type: 'integer',
				},
			},
			required: [],
		},
		output: {
			required: ['results', 'has_more'],
			additionalProperties: false,
			type: 'object',
			properties: {
				results: {
					description: 'Meeting note block objects.',
					maxItems: 100,
					type: 'array',
					items: {
						required: [
							'object',
							'id',
							'type',
							'meeting_notes',
							'created_time',
							'last_edited_time',
							'created_by',
							'last_edited_by',
							'has_children',
							'in_trash',
						],
						additionalProperties: false,
						type: 'object',
						properties: {
							object: {
								description: 'Always "block".',
								const: 'block',
								type: 'string',
							},
							id: {
								description: 'The ID of the meeting note block.',
								$ref: 'idResponse',
							},
							type: {
								description: 'Always "meeting_notes".',
								const: 'meeting_notes',
								type: 'string',
							},
							meeting_notes: {
								description: 'Meeting note content fields.',
								required: ['is_full_page'],
								additionalProperties: false,
								type: 'object',
								properties: {
									is_full_page: {
										description: 'Whether this is a full-page meeting note.',
										type: 'boolean',
									},
									title: {
										description: 'Title of the meeting note as rich text.',
										maxItems: 100,
										type: 'array',
										items: { $ref: 'richTextItemResponse' },
									},
									status: {
										description:
											'Current processing status of the meeting note transcription.',
										enum: [
											'transcription_not_started',
											'transcription_paused',
											'transcription_in_progress',
											'transcription_failed',
											'summary_in_progress',
											'notes_ready',
										],
										type: 'string',
									},
									children: {
										description:
											'Block IDs for each tab (summary, notes, transcript).',
										additionalProperties: false,
										type: 'object',
										properties: {
											summary_block_id: {
												description: 'Block ID of the AI summary tab.',
												$ref: 'idResponse',
											},
											notes_block_id: {
												description: 'Block ID of the meeting notes tab.',
												$ref: 'idResponse',
											},
											transcript_block_id: {
												description: 'Block ID of the transcript tab.',
												$ref: 'idResponse',
											},
										},
									},
									calendar_event: {
										description:
											'Calendar event metadata associated with this meeting note.',
										required: ['start_time', 'end_time'],
										additionalProperties: false,
										type: 'object',
										properties: {
											start_time: {
												description:
													'ISO-8601 start time of the calendar event.',
												type: 'string',
											},
											end_time: {
												description: 'ISO-8601 end time of the calendar event.',
												type: 'string',
											},
											event_id: {
												description:
													'ID of the calendar event, as returned by the calendar tools.',
												type: 'string',
											},
											attendees: {
												description: 'List of attendee user IDs.',
												maxItems: 100,
												type: 'array',
												items: { $ref: 'idResponse' },
											},
										},
									},
									recording: {
										description: 'Start and end times of the actual recording.',
										additionalProperties: false,
										type: 'object',
										properties: {
											start_time: {
												description:
													'ISO-8601 timestamp when the recording started.',
												type: 'string',
											},
											end_time: {
												description:
													'ISO-8601 timestamp when the recording ended.',
												type: 'string',
											},
										},
									},
								},
							},
							created_time: {
								description:
									'ISO-8601 timestamp when this meeting note was created.',
								type: 'string',
							},
							last_edited_time: {
								description:
									'ISO-8601 timestamp when this meeting note was last edited.',
								type: 'string',
							},
							created_by: {
								description: 'User who created this meeting note.',
								$ref: 'partialUserObjectResponse',
							},
							last_edited_by: {
								description: 'User who last edited this meeting note.',
								$ref: 'partialUserObjectResponse',
							},
							has_children: {
								description: 'Whether this block has child blocks.',
								type: 'boolean',
							},
							in_trash: {
								description: 'Whether this meeting note is in the trash.',
								type: 'boolean',
							},
						},
					},
				},
				has_more: {
					description:
						'Whether additional results exist beyond the returned limit.',
					type: 'boolean',
				},
			},
		},
		persist: 'blocks',
	}),
	'meetingNotes.updatePage': () => ({
		id: 'meetingNotes.updatePage',
		method: 'PATCH',
		path: '/v1/meeting_notes/{meeting_note_id}',
		request: 'json',
		fields: [
			['meeting_note_id', 'path', 'meeting_note_id'],
			['calendar_event', 'body', 'calendar_event'],
			['allow_other_meeting_notes', 'body', 'allow_other_meeting_notes'],
		],
		input: {
			type: 'object',
			properties: {
				meeting_note_id: {
					description: 'ID of the full-page meeting note.',
					$ref: 'idRequest',
				},
				calendar_event: {
					description:
						'Calendar event to link the meeting note to. Replaces any event it is already linked to.',
					required: ['calendar', 'event_id'],
					additionalProperties: false,
					type: 'object',
					properties: {
						calendar: {
							description: 'The calendar the event belongs to.',
							required: ['account_id', 'calendar_id'],
							additionalProperties: false,
							type: 'object',
							properties: {
								account_id: {
									description: 'ID of the calendar account.',
									minLength: 1,
									type: 'string',
								},
								calendar_id: {
									description: 'ID of the calendar.',
									minLength: 1,
									type: 'string',
								},
							},
						},
						event_id: {
							description:
								"ID of the event, as returned in eventId by Notion MCP's notion-calendar-list-events.",
							minLength: 1,
							type: 'string',
						},
					},
				},
				allow_other_meeting_notes: {
					description:
						'Link even when other meeting notes are linked to the same event. Defaults to false, which returns a 409 listing them instead.',
					type: 'boolean',
				},
			},
			required: ['calendar_event', 'meeting_note_id'],
		},
		output: {
			required: ['object', 'meeting_note', 'other_meeting_note_ids'],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always "meeting_note_page_result".',
					const: 'meeting_note_page_result',
					type: 'string',
				},
				meeting_note: {
					description: 'The full-page meeting note, as a meeting_notes block.',
					required: [
						'object',
						'id',
						'type',
						'meeting_notes',
						'created_time',
						'last_edited_time',
						'created_by',
						'last_edited_by',
						'has_children',
						'in_trash',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: {
							description: 'Always "block".',
							const: 'block',
							type: 'string',
						},
						id: {
							description: 'The ID of the meeting note block.',
							$ref: 'idResponse',
						},
						type: {
							description: 'Always "meeting_notes".',
							const: 'meeting_notes',
							type: 'string',
						},
						meeting_notes: {
							description: 'Meeting note content fields.',
							required: ['is_full_page'],
							additionalProperties: false,
							type: 'object',
							properties: {
								is_full_page: {
									description: 'Whether this is a full-page meeting note.',
									type: 'boolean',
								},
								title: {
									description: 'Title of the meeting note as rich text.',
									maxItems: 100,
									type: 'array',
									items: { $ref: 'richTextItemResponse' },
								},
								status: {
									description:
										'Current processing status of the meeting note transcription.',
									enum: [
										'transcription_not_started',
										'transcription_paused',
										'transcription_in_progress',
										'transcription_failed',
										'summary_in_progress',
										'notes_ready',
									],
									type: 'string',
								},
								children: {
									description:
										'Block IDs for each tab (summary, notes, transcript).',
									additionalProperties: false,
									type: 'object',
									properties: {
										summary_block_id: {
											description: 'Block ID of the AI summary tab.',
											$ref: 'idResponse',
										},
										notes_block_id: {
											description: 'Block ID of the meeting notes tab.',
											$ref: 'idResponse',
										},
										transcript_block_id: {
											description: 'Block ID of the transcript tab.',
											$ref: 'idResponse',
										},
									},
								},
								calendar_event: {
									description:
										'Calendar event metadata associated with this meeting note.',
									required: ['start_time', 'end_time'],
									additionalProperties: false,
									type: 'object',
									properties: {
										start_time: {
											description: 'ISO-8601 start time of the calendar event.',
											type: 'string',
										},
										end_time: {
											description: 'ISO-8601 end time of the calendar event.',
											type: 'string',
										},
										event_id: {
											description:
												'ID of the calendar event, as returned by the calendar tools.',
											type: 'string',
										},
										attendees: {
											description: 'List of attendee user IDs.',
											maxItems: 100,
											type: 'array',
											items: { $ref: 'idResponse' },
										},
									},
								},
								recording: {
									description: 'Start and end times of the actual recording.',
									additionalProperties: false,
									type: 'object',
									properties: {
										start_time: {
											description:
												'ISO-8601 timestamp when the recording started.',
											type: 'string',
										},
										end_time: {
											description:
												'ISO-8601 timestamp when the recording ended.',
											type: 'string',
										},
									},
								},
							},
						},
						created_time: {
							description:
								'ISO-8601 timestamp when this meeting note was created.',
							type: 'string',
						},
						last_edited_time: {
							description:
								'ISO-8601 timestamp when this meeting note was last edited.',
							type: 'string',
						},
						created_by: {
							description: 'User who created this meeting note.',
							$ref: 'partialUserObjectResponse',
						},
						last_edited_by: {
							description: 'User who last edited this meeting note.',
							$ref: 'partialUserObjectResponse',
						},
						has_children: {
							description: 'Whether this block has child blocks.',
							type: 'boolean',
						},
						in_trash: {
							description: 'Whether this meeting note is in the trash.',
							type: 'boolean',
						},
					},
				},
				other_meeting_note_ids: {
					description:
						"IDs of other meeting notes you can read that are linked to the same event. For a meeting note inside a page, this is the page's ID. Only the first 50 meeting notes found are checked.",
					maxItems: 50,
					type: 'array',
					items: { $ref: 'idResponse' },
				},
			},
		},
	}),
	'pages.get': () => ({
		id: 'pages.get',
		method: 'GET',
		path: '/v1/pages/{page_id}',
		request: 'none',
		fields: [
			['page_id', 'path', 'page_id'],
			['filter_properties', 'query', 'filter_properties'],
		],
		input: {
			type: 'object',
			properties: {
				page_id: {
					description: 'The ID of the page to retrieve.',
					$ref: 'idRequest',
				},
				filter_properties: {
					description:
						"Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`.",
					maxItems: 100,
					type: 'array',
					items: { type: 'string' },
				},
			},
			required: ['page_id'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialPageObjectResponse' },
				{ $ref: 'pageObjectResponse' },
			],
		},
		persist: 'pages',
	}),
	'pages.getMarkdown': () => ({
		id: 'pages.getMarkdown',
		method: 'GET',
		path: '/v1/pages/{page_id}/markdown',
		request: 'none',
		fields: [
			['page_id', 'path', 'page_id'],
			['include_transcript', 'query', 'include_transcript'],
			['markdown_version', 'query', 'markdown_version'],
		],
		input: {
			type: 'object',
			properties: {
				page_id: {
					description:
						'The ID of the page (or block) to retrieve as markdown. Non-navigable block IDs from truncated responses can be passed here to fetch their subtrees.',
					$ref: 'idRequest',
				},
				include_transcript: {
					description:
						'Whether to include meeting note transcripts. Defaults to false. When true, full transcripts are included; when false, a placeholder with the meeting note URL is shown instead.',
					type: 'boolean',
				},
				markdown_version: {
					description:
						"The Markdown syntax to use. `v2` is [Notion-flavored Markdown](https://developers.notion.com/guides/data-apis/notion-flavored-markdown) and is recommended. `v1` is enhanced markdown. It's deprecated. It's the default on `2026-03-11` and older. On `2026-12-01`, `v2` is the default and `v1`...",
					enum: ['v1', 'v2'],
					type: 'string',
				},
			},
			required: ['page_id'],
		},
		output: { $ref: 'pageMarkdownResponse' },
	}),
	'pages.getProperty': () => ({
		id: 'pages.getProperty',
		method: 'GET',
		path: '/v1/pages/{page_id}/properties/{property_id}',
		request: 'none',
		fields: [
			['page_id', 'path', 'page_id'],
			['property_id', 'path', 'property_id'],
			['start_cursor', 'query', 'start_cursor'],
			['page_size', 'query', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				page_id: {
					description: 'The ID of the page containing the property.',
					$ref: 'idRequest',
				},
				property_id: {
					description: 'The ID or name of the property to retrieve.',
					type: 'string',
				},
				start_cursor: { type: 'string' },
				page_size: { type: 'integer' },
			},
			required: ['page_id', 'property_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'propertyItemObjectResponse' },
				{ $ref: 'propertyItemListResponse' },
			],
		},
	}),
	'pages.move': () => ({
		id: 'pages.move',
		method: 'POST',
		path: '/v1/pages/{page_id}/move',
		request: 'json',
		fields: [
			['page_id', 'path', 'page_id'],
			['parent', 'body', 'parent'],
			['missing_properties', 'body', 'missing_properties'],
		],
		input: {
			type: 'object',
			properties: {
				page_id: {
					description: 'The ID of the page to move.',
					$ref: 'idRequest',
				},
				parent: {
					description: 'The new parent of the page.',
					oneOf: [
						{
							required: ['page_id'],
							type: 'object',
							properties: {
								page_id: {
									description:
										'The ID of the parent page (with or without dashes), for example, 195de9221179449fab8075a27c979105',
									$ref: 'idRequest',
								},
								type: {
									description: 'Always `page_id`',
									const: 'page_id',
									type: 'string',
								},
							},
						},
						{
							required: ['data_source_id'],
							type: 'object',
							properties: {
								data_source_id: {
									description:
										'The ID of the parent data source (collection), with or without dashes. For example, f336d0bc-b841-465b-8045-024475c079dd',
									$ref: 'idRequest',
								},
								type: {
									description: 'Always `data_source_id`',
									const: 'data_source_id',
									type: 'string',
								},
							},
						},
					],
				},
				missing_properties: {
					description:
						'Applies to moves into a data source. `add` (default) adds supported properties with values when you can edit the destination schema. `omit` skips adding properties, as does `add` without schema edit permission. Both modes carry supported values into compatible properties. Relations need a unique...',
					enum: ['add', 'omit'],
					type: 'string',
				},
			},
			required: ['page_id', 'parent'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialPageObjectResponse' },
				{ $ref: 'pageObjectResponse' },
			],
		},
		persist: 'pages',
	}),
	'pages.update': () => ({
		id: 'pages.update',
		method: 'PATCH',
		path: '/v1/pages/{page_id}',
		request: 'json',
		fields: [
			['page_id', 'path', 'page_id'],
			['filter_properties', 'query', 'filter_properties'],
			['properties', 'body', 'properties'],
			['icon', 'body', 'icon'],
			['cover', 'body', 'cover'],
			['is_locked', 'body', 'is_locked'],
			['template', 'body', 'template'],
			['erase_content', 'body', 'erase_content'],
			['notifications', 'body', 'notifications'],
			['in_trash', 'body', 'in_trash'],
			['is_archived', 'body', 'is_archived'],
		],
		input: {
			type: 'object',
			properties: {
				page_id: { $ref: 'idRequest' },
				filter_properties: {
					description:
						"Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`.",
					type: 'array',
					items: { type: 'string' },
				},
				properties: { $ref: 'pagePropertiesRequest' },
				icon: { anyOf: [{ $ref: 'pageIconRequest' }, { type: 'null' }] },
				cover: { anyOf: [{ $ref: 'pageCoverRequest' }, { type: 'null' }] },
				is_locked: {
					description:
						'Whether the page should be locked from editing in the Notion app UI. If not provided, the locked state will not be updated.',
					type: 'boolean',
				},
				template: {
					anyOf: [
						{
							required: ['type'],
							type: 'object',
							properties: {
								type: { const: 'default', type: 'string' },
								timezone: { $ref: 'templateTimezone' },
							},
						},
						{
							required: ['type', 'template_id'],
							type: 'object',
							properties: {
								type: { const: 'template_id', type: 'string' },
								template_id: { $ref: 'idRequest' },
								timezone: { $ref: 'templateTimezone' },
							},
						},
					],
				},
				erase_content: {
					description:
						'Whether to erase all existing content from the page. When used with a template, the template content replaces the existing content. When used without a template, simply clears the page content.',
					type: 'boolean',
				},
				notifications: { $ref: 'pageWriteNotificationsSchema' },
				in_trash: { type: 'boolean' },
				is_archived: { type: 'boolean' },
			},
			required: ['page_id'],
		},
		output: {
			anyOf: [
				{ $ref: 'pageObjectResponse' },
				{ $ref: 'partialPageObjectResponse' },
			],
		},
		persist: 'pages',
	}),
	'pages.updateMarkdown': () => ({
		id: 'pages.updateMarkdown',
		method: 'PATCH',
		path: '/v1/pages/{page_id}/markdown',
		request: 'json',
		fields: [
			['page_id', 'path', 'page_id'],
			['allow_async', 'body', 'allow_async'],
			['markdown_version', 'body', 'markdown_version'],
			['type', 'body', 'type'],
			['insert_content', 'body', 'insert_content'],
			['replace_content_range', 'body', 'replace_content_range'],
			['update_content', 'body', 'update_content'],
			['replace_content', 'body', 'replace_content'],
		],
		input: {
			type: 'object',
			properties: {
				page_id: {
					description: 'The ID of the page to update.',
					$ref: 'idRequest',
				},
				allow_async: {
					description:
						'Set to true to opt into receiving an async_task result when this update operation is accepted for background execution. If omitted or false, the endpoint keeps the existing synchronous response shape.',
					type: 'boolean',
				},
				markdown_version: {
					description:
						"The Markdown syntax to use. `v2` is [Notion-flavored Markdown](https://developers.notion.com/guides/data-apis/notion-flavored-markdown) and is recommended. `v1` is enhanced markdown. It's deprecated. It's the default on `2026-03-11` and older. On `2026-12-01`, `v2` is the default and `v1`...",
					enum: ['v1', 'v2'],
					type: 'string',
				},
				type: {
					anyOf: [
						{
							description: 'Always `insert_content`',
							const: 'insert_content',
							type: 'string',
						},
						{
							description: 'Always `replace_content_range`',
							const: 'replace_content_range',
							type: 'string',
						},
						{
							description: 'Always `update_content`',
							const: 'update_content',
							type: 'string',
						},
						{
							description: 'Always `replace_content`',
							const: 'replace_content',
							type: 'string',
						},
					],
				},
				insert_content: {
					description: 'Insert new content into the page.',
					required: ['content'],
					type: 'object',
					properties: {
						content: {
							description:
								'The Markdown content to insert into the page, in the syntax set by `markdown_version`: Notion-flavored Markdown (`v2`, recommended) or enhanced markdown (`v1`, deprecated, the default on `2026-03-11` and older).',
							type: 'string',
						},
						after: {
							description:
								'Deprecated: use `position` with `{"type":"after_content","anchor":"..."}` instead. Selection of existing content to insert after, using the ellipsis format ("start text...end text"). Cannot be combined with `position`.',
							type: 'string',
						},
						position: {
							description:
								'Where to insert the content. Use `{"type":"start"}` to prepend or `{"type":"end"}` to append. Use `{"type":"after_content","anchor":"..."}` or `{"type":"before_content","anchor":"..."}` to insert next to the block that the anchor matches; anchored positions require `markdown_version: "v2"`. Omit...',
							oneOf: [
								{
									required: ['type'],
									type: 'object',
									properties: {
										type: {
											description:
												'Insert the content at the start of the page.',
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
											description: 'Insert the content at the end of the page.',
											const: 'end',
											type: 'string',
										},
									},
								},
								{
									required: ['type', 'anchor'],
									type: 'object',
									properties: {
										type: {
											description:
												"Insert the content after the block where the anchor ends, at that block's nesting level, so anchoring on a parent block inserts after its children.",
											const: 'after_content',
											type: 'string',
										},
										anchor: {
											description:
												"Text copied exactly from the page, starting at the beginning of a line with its leading syntax, such as `## ` or `- `, and keeping its inline formatting and escapes. It doesn't need the whole line, only enough to match exactly one place on the page. If the target's text repeats, extend the...",
											type: 'string',
										},
									},
								},
								{
									required: ['type', 'anchor'],
									type: 'object',
									properties: {
										type: {
											description:
												"Insert the content before the block where the anchor starts, at that block's nesting level.",
											const: 'before_content',
											type: 'string',
										},
										anchor: {
											description:
												"Text copied exactly from the page, starting at the beginning of a line with its leading syntax, such as `## ` or `- `, and keeping its inline formatting and escapes. It doesn't need the whole line, only enough to match exactly one place on the page. If the target's text repeats, extend the...",
											type: 'string',
										},
									},
								},
							],
						},
					},
				},
				replace_content_range: {
					description: 'Replace a range of content in the page.',
					required: ['content', 'content_range'],
					type: 'object',
					properties: {
						content: {
							description:
								'The new Markdown content to replace the matched range, in the syntax set by `markdown_version`: Notion-flavored Markdown (`v2`, recommended) or enhanced markdown (`v1`, deprecated, the default on `2026-03-11` and older).',
							type: 'string',
						},
						content_range: {
							description:
								'Selection of existing content to replace, using the ellipsis format ("start text...end text").',
							type: 'string',
						},
						allow_deleting_content: {
							description:
								'Set to true to allow the operation to delete child pages or databases. Defaults to false.',
							type: 'boolean',
						},
					},
				},
				update_content: {
					description:
						'Update specific content using search-and-replace operations.',
					required: ['content_updates'],
					type: 'object',
					properties: {
						content_updates: {
							description:
								'An array of search-and-replace operations, each with old_str (content to find) and new_str (replacement content). Operations that match are applied, and each one that matches nothing is reported in "warnings". The call fails only when no operation that changes content matches.',
							maxItems: 100,
							type: 'array',
							items: {
								required: ['old_str', 'new_str'],
								type: 'object',
								properties: {
									old_str: {
										description:
											'The existing content string to find and replace. Must exactly match the page content.',
										minLength: 1,
										type: 'string',
									},
									new_str: {
										description:
											'The new content string to replace old_str with.',
										type: 'string',
									},
									replace_all_matches: {
										description:
											'If true, replaces all occurrences of old_str. If false (default), the operation fails if there are multiple matches.',
										type: 'boolean',
									},
								},
							},
						},
						allow_deleting_content: {
							description:
								'Set to true to allow the operation to delete child pages or databases. Defaults to false.',
							type: 'boolean',
						},
					},
				},
				replace_content: {
					description: 'Replace the entire page content with new markdown.',
					required: ['new_str'],
					type: 'object',
					properties: {
						new_str: {
							description:
								'The new Markdown content to replace the entire page content, in the syntax set by `markdown_version`: Notion-flavored Markdown (`v2`, recommended) or enhanced markdown (`v1`, deprecated, the default on `2026-03-11` and older).',
							type: 'string',
						},
						allow_deleting_content: {
							description:
								'Set to true to allow the operation to delete child pages or databases. Defaults to false.',
							type: 'boolean',
						},
					},
				},
			},
			required: ['page_id', 'type'],
		},
		output: {
			anyOf: [
				{ $ref: 'pageMarkdownResponse' },
				{
					required: [
						'object',
						'id',
						'status',
						'status_url',
						'created_time',
						'poll_after_seconds',
						'operation',
					],
					additionalProperties: false,
					type: 'object',
					properties: {
						object: { enum: ['async_task'], type: 'string' },
						id: { minLength: 1, type: 'string' },
						status: { enum: ['queued', 'running', 'retrying'], type: 'string' },
						status_url: { minLength: 1, type: 'string' },
						created_time: { type: 'string' },
						poll_after_seconds: { minimum: 0, type: 'integer' },
						operation: {
							oneOf: [
								{
									required: ['surface', 'name'],
									additionalProperties: false,
									type: 'object',
									properties: {
										surface: { enum: ['rest'], type: 'string' },
										name: {
											enum: ['PATCH /v1/pages/:page_id/markdown'],
											type: 'string',
										},
									},
								},
								{
									required: ['surface', 'name'],
									additionalProperties: false,
									type: 'object',
									properties: {
										surface: { enum: ['mcp'], type: 'string' },
										name: { enum: ['create_pages'], type: 'string' },
									},
								},
							],
						},
					},
				},
			],
		},
	}),
	'sessions.cancel': () => ({
		id: 'sessions.cancel',
		method: 'POST',
		path: '/v1/sessions/{session_id}/cancel',
		request: 'json',
		fields: [
			['session_id', 'path', 'session_id'],
			['event_id', 'body', 'event_id'],
		],
		input: {
			type: 'object',
			properties: {
				session_id: {
					description: 'The ID of the session to cancel.',
					$ref: 'idRequest',
				},
				event_id: {
					description:
						'A session event identifying the turn to cancel. If omitted, cancels the current nonterminal turn.',
					type: 'string',
				},
			},
			required: ['session_id'],
		},
		output: {
			required: [
				'object',
				'id',
				'agent_id',
				'title',
				'status',
				'created_at',
				'updated_at',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always `session`',
					const: 'session',
					type: 'string',
				},
				id: { type: 'string' },
				agent_id: { type: 'string' },
				title: { type: 'string' },
				status: {
					description:
						'One of: `queued`, `in_progress`, `requires_action`, `completed`, `failed`, `canceled`, `terminated`',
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
				created_at: { type: 'string' },
				updated_at: { type: 'string' },
				required_actions: {
					maxItems: 100,
					type: 'array',
					items: {
						required: ['action_id', 'title', 'options'],
						additionalProperties: false,
						type: 'object',
						properties: {
							action_id: { type: 'string' },
							title: { type: 'string' },
							options: {
								maxItems: 100,
								type: 'array',
								items: {
									required: ['id', 'label'],
									additionalProperties: false,
									type: 'object',
									properties: {
										id: {
											description: 'One of: `approve`, `reject`',
											enum: ['approve', 'reject'],
											type: 'string',
										},
										label: { type: 'string' },
									},
								},
							},
						},
					},
				},
				error: {
					required: ['code', 'message', 'retryable'],
					additionalProperties: false,
					type: 'object',
					properties: {
						code: { type: 'string' },
						message: { type: 'string' },
						retryable: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'sessions.get': () => ({
		id: 'sessions.get',
		method: 'GET',
		path: '/v1/sessions/{session_id}',
		request: 'none',
		fields: [['session_id', 'path', 'session_id']],
		input: {
			type: 'object',
			properties: {
				session_id: {
					description: 'The ID of the session to retrieve.',
					$ref: 'idRequest',
				},
			},
			required: ['session_id'],
		},
		output: {
			required: [
				'object',
				'id',
				'agent_id',
				'title',
				'status',
				'created_at',
				'updated_at',
				'created_by',
				'agent_version',
				'models',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always `session`',
					const: 'session',
					type: 'string',
				},
				id: { type: 'string' },
				agent_id: { type: 'string' },
				title: { type: 'string' },
				status: {
					description:
						'One of: `queued`, `in_progress`, `requires_action`, `completed`, `failed`, `canceled`, `terminated`',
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
				created_at: { type: 'string' },
				updated_at: { type: 'string' },
				created_by: {
					required: ['id', 'type'],
					additionalProperties: false,
					type: 'object',
					properties: {
						id: { type: 'string' },
						type: {
							description: 'One of: `user`, `bot`',
							enum: ['user', 'bot'],
							type: 'string',
						},
					},
				},
				agent_version: {
					oneOf: [
						{
							required: ['id', 'number', 'published_at'],
							additionalProperties: false,
							type: 'object',
							properties: {
								id: { type: 'string' },
								number: { minimum: 1, type: 'integer' },
								published_at: { type: 'string' },
							},
						},
						{ type: 'null' },
					],
				},
				models: {
					oneOf: [
						{
							required: ['type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always `auto`',
									const: 'auto',
									type: 'string',
								},
							},
						},
						{
							required: ['type', 'ids'],
							additionalProperties: false,
							type: 'object',
							properties: {
								type: {
									description: 'Always `pinned`',
									const: 'pinned',
									type: 'string',
								},
								ids: {
									type: 'array',
									items: { oneOf: [{ type: 'string' }, { type: 'null' }] },
								},
							},
						},
					],
				},
				required_actions: {
					type: 'array',
					items: {
						required: ['action_id', 'title', 'options'],
						additionalProperties: false,
						type: 'object',
						properties: {
							action_id: { type: 'string' },
							title: { type: 'string' },
							options: {
								maxItems: 100,
								type: 'array',
								items: {
									required: ['id', 'label'],
									additionalProperties: false,
									type: 'object',
									properties: {
										id: {
											description: 'One of: `approve`, `reject`',
											enum: ['approve', 'reject'],
											type: 'string',
										},
										label: { type: 'string' },
									},
								},
							},
						},
					},
				},
				error: {
					required: ['code', 'message', 'retryable'],
					additionalProperties: false,
					type: 'object',
					properties: {
						code: { type: 'string' },
						message: { type: 'string' },
						retryable: { type: 'boolean' },
					},
				},
				trigger_type: { type: 'string' },
				type_labels: {
					oneOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				chat_user_emails: {
					oneOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				tool_types: {
					oneOf: [
						{ type: 'array', items: { type: 'string' } },
						{ type: 'null' },
					],
				},
				tool_call_count: {
					oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
				},
				credits_used: {
					description:
						'Premium AI credits this session consumed. Values of 0.01 or more have at most two decimal places, and values below 0.01 have at most two significant figures. Both round down.',
					oneOf: [{ type: 'number' }, { type: 'null' }],
				},
				runs_completed: {
					oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
				},
				message_count: {
					oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
				},
			},
		},
	}),
	'sessions.query': () => ({
		id: 'sessions.query',
		method: 'POST',
		path: '/v1/sessions/query',
		request: 'json',
		fields: [
			['query', 'body', 'query'],
			['filter', 'body', 'filter'],
			['sorts', 'body', 'sorts'],
			['start_cursor', 'body', 'start_cursor'],
			['page_size', 'body', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					description:
						'A case-insensitive substring search over session titles.',
					maxLength: 2000,
					type: 'string',
				},
				filter: {
					description:
						'A session property filter, or an and/or compound filter nested up to two levels deep.',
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
									items: { $ref: 'sessionNestedFilter' },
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
									items: { $ref: 'sessionNestedFilter' },
								},
							},
						},
					],
				},
				sorts: {
					description:
						'Ordered sort precedence. Defaults to updated_at descending.',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: {
						required: ['property', 'direction'],
						additionalProperties: false,
						type: 'object',
						properties: {
							property: {
								description: 'One of: `created_at`, `updated_at`',
								enum: ['created_at', 'updated_at'],
								type: 'string',
							},
							direction: {
								description: 'One of: `ascending`, `descending`',
								enum: ['ascending', 'descending'],
								type: 'string',
							},
						},
					},
				},
				start_cursor: {
					description: 'The continuation cursor returned by the previous page.',
					type: 'string',
				},
				page_size: {
					description: 'The number of sessions to return. Maximum: 100.',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
			},
			required: [],
		},
		output: {
			required: [
				'object',
				'type',
				'session',
				'results',
				'has_more',
				'next_cursor',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				type: {
					description: 'Always `session`',
					const: 'session',
					type: 'string',
				},
				session: {
					additionalProperties: false,
					type: 'object',
					properties: {},
				},
				results: {
					description:
						'Sessions found in this bounded scan. Access filtering can leave this array empty while has_more is true.',
					maxItems: 100,
					type: 'array',
					items: {
						required: [
							'object',
							'id',
							'agent_id',
							'title',
							'status',
							'created_by',
							'agent_version',
							'models',
							'created_at',
							'updated_at',
						],
						additionalProperties: false,
						type: 'object',
						properties: {
							object: {
								description: 'Always `session`',
								const: 'session',
								type: 'string',
							},
							id: { type: 'string' },
							agent_id: { type: 'string' },
							title: { type: 'string' },
							status: {
								description:
									'One of: `queued`, `in_progress`, `requires_action`, `completed`, `failed`, `canceled`, `terminated`',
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
							created_by: {
								required: ['id', 'type'],
								additionalProperties: false,
								type: 'object',
								properties: {
									id: { type: 'string' },
									type: {
										description: 'One of: `user`, `bot`',
										enum: ['user', 'bot'],
										type: 'string',
									},
								},
							},
							agent_version: {
								oneOf: [
									{
										required: ['id', 'number', 'published_at'],
										additionalProperties: false,
										type: 'object',
										properties: {
											id: { type: 'string' },
											number: { minimum: 1, type: 'integer' },
											published_at: { type: 'string' },
										},
									},
									{ type: 'null' },
								],
							},
							models: {
								oneOf: [
									{
										required: ['type'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `auto`',
												const: 'auto',
												type: 'string',
											},
										},
									},
									{
										required: ['type', 'ids'],
										additionalProperties: false,
										type: 'object',
										properties: {
											type: {
												description: 'Always `pinned`',
												const: 'pinned',
												type: 'string',
											},
											ids: {
												type: 'array',
												items: {
													oneOf: [{ type: 'string' }, { type: 'null' }],
												},
											},
										},
									},
								],
							},
							created_at: { type: 'string' },
							updated_at: { type: 'string' },
							required_actions: {
								type: 'array',
								items: {
									required: ['action_id', 'title', 'options'],
									additionalProperties: false,
									type: 'object',
									properties: {
										action_id: { type: 'string' },
										title: { type: 'string' },
										options: {
											maxItems: 100,
											type: 'array',
											items: {
												required: ['id', 'label'],
												additionalProperties: false,
												type: 'object',
												properties: {
													id: {
														description: 'One of: `approve`, `reject`',
														enum: ['approve', 'reject'],
														type: 'string',
													},
													label: { type: 'string' },
												},
											},
										},
									},
								},
							},
							error: {
								required: ['code', 'message', 'retryable'],
								additionalProperties: false,
								type: 'object',
								properties: {
									code: { type: 'string' },
									message: { type: 'string' },
									retryable: { type: 'boolean' },
								},
							},
							trigger_type: { type: 'string' },
							type_labels: {
								oneOf: [
									{ type: 'array', items: { type: 'string' } },
									{ type: 'null' },
								],
							},
							chat_user_emails: {
								oneOf: [
									{ type: 'array', items: { type: 'string' } },
									{ type: 'null' },
								],
							},
							tool_types: {
								oneOf: [
									{ type: 'array', items: { type: 'string' } },
									{ type: 'null' },
								],
							},
							tool_call_count: {
								oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
							},
							credits_used: {
								description:
									'Premium AI credits this session consumed. Values of 0.01 or more have at most two decimal places, and values below 0.01 have at most two significant figures. Both round down.',
								oneOf: [{ minimum: 0, type: 'number' }, { type: 'null' }],
							},
							runs_completed: {
								oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
							},
							message_count: {
								oneOf: [{ minimum: 0, type: 'integer' }, { type: 'null' }],
							},
						},
					},
				},
				has_more: {
					description:
						'Whether more session candidates remain after this bounded scan.',
					type: 'boolean',
				},
				next_cursor: {
					description:
						'Pass this cursor as start_cursor when has_more is true, even when results is empty.',
					oneOf: [{ type: 'string' }, { type: 'null' }],
				},
			},
		},
	}),
	'sessions.queryEvents': () => ({
		id: 'sessions.queryEvents',
		method: 'POST',
		path: '/v1/sessions/{session_id}/events/query',
		request: 'json',
		fields: [
			['session_id', 'path', 'session_id'],
			['filter', 'body', 'filter'],
			['sorts', 'body', 'sorts'],
			['start_cursor', 'body', 'start_cursor'],
			['page_size', 'body', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				session_id: {
					description: 'The ID of the session whose events should be queried.',
					$ref: 'idRequest',
				},
				filter: {
					description:
						'A session event property filter, or an and/or compound filter nested up to three levels deep.',
					oneOf: [
						{
							required: ['property', 'string'],
							additionalProperties: false,
							type: 'object',
							properties: {
								property: { enum: ['id'], type: 'string' },
								string: {
									required: ['equals'],
									additionalProperties: false,
									type: 'object',
									properties: { equals: { type: 'string' } },
								},
							},
						},
						{
							required: ['property', 'event_type'],
							additionalProperties: false,
							type: 'object',
							properties: {
								property: { enum: ['type'], type: 'string' },
								event_type: {
									additionalProperties: false,
									type: 'object',
									properties: {
										equals: {
											enum: [
												'user.message',
												'agent.message',
												'agent.thinking',
												'agent.tool_use',
												'agent.tool_result',
												'session.status',
											],
											type: 'string',
										},
										in: {
											type: 'array',
											items: {
												enum: [
													'user.message',
													'agent.message',
													'agent.thinking',
													'agent.tool_use',
													'agent.tool_result',
													'session.status',
												],
												type: 'string',
											},
										},
									},
								},
							},
						},
						{
							required: ['property', 'number'],
							additionalProperties: false,
							type: 'object',
							properties: {
								property: { enum: ['sequence'], type: 'string' },
								number: {
									additionalProperties: false,
									type: 'object',
									properties: {
										greater_than: { type: 'number' },
										greater_than_or_equal_to: { type: 'number' },
										less_than: { type: 'number' },
										less_than_or_equal_to: { type: 'number' },
									},
								},
							},
						},
						{
							required: ['property', 'timestamp'],
							additionalProperties: false,
							type: 'object',
							properties: {
								property: { enum: ['created_at'], type: 'string' },
								timestamp: {
									additionalProperties: false,
									type: 'object',
									properties: {
										equals: { type: 'string' },
										before: { type: 'string' },
										after: { type: 'string' },
										on_or_before: { type: 'string' },
										on_or_after: { type: 'string' },
									},
								},
							},
						},
						{
							required: ['and'],
							additionalProperties: false,
							type: 'object',
							properties: {
								and: {
									type: 'array',
									items: {
										oneOf: [
											{
												required: ['property', 'string'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['id'], type: 'string' },
													string: {
														required: ['equals'],
														additionalProperties: false,
														type: 'object',
														properties: { equals: { type: 'string' } },
													},
												},
											},
											{
												required: ['property', 'event_type'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['type'], type: 'string' },
													event_type: {
														additionalProperties: false,
														type: 'object',
														properties: {
															equals: {
																enum: [
																	'user.message',
																	'agent.message',
																	'agent.thinking',
																	'agent.tool_use',
																	'agent.tool_result',
																	'session.status',
																],
																type: 'string',
															},
															in: {
																type: 'array',
																items: {
																	enum: [
																		'user.message',
																		'agent.message',
																		'agent.thinking',
																		'agent.tool_use',
																		'agent.tool_result',
																		'session.status',
																	],
																	type: 'string',
																},
															},
														},
													},
												},
											},
											{
												required: ['property', 'number'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['sequence'], type: 'string' },
													number: {
														additionalProperties: false,
														type: 'object',
														properties: {
															greater_than: { type: 'number' },
															greater_than_or_equal_to: { type: 'number' },
															less_than: { type: 'number' },
															less_than_or_equal_to: { type: 'number' },
														},
													},
												},
											},
											{
												required: ['property', 'timestamp'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['created_at'], type: 'string' },
													timestamp: {
														additionalProperties: false,
														type: 'object',
														properties: {
															equals: { type: 'string' },
															before: { type: 'string' },
															after: { type: 'string' },
															on_or_before: { type: 'string' },
															on_or_after: { type: 'string' },
														},
													},
												},
											},
											{
												required: ['and'],
												additionalProperties: false,
												type: 'object',
												properties: {
													and: {
														type: 'array',
														items: {
															oneOf: [
																{
																	required: ['property', 'string'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: { enum: ['id'], type: 'string' },
																		string: {
																			required: ['equals'],
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['property', 'event_type'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['type'],
																			type: 'string',
																		},
																		event_type: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: {
																					enum: [
																						'user.message',
																						'agent.message',
																						'agent.thinking',
																						'agent.tool_use',
																						'agent.tool_result',
																						'session.status',
																					],
																					type: 'string',
																				},
																				in: {
																					type: 'array',
																					items: {
																						enum: [
																							'user.message',
																							'agent.message',
																							'agent.thinking',
																							'agent.tool_use',
																							'agent.tool_result',
																							'session.status',
																						],
																						type: 'string',
																					},
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'number'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['sequence'],
																			type: 'string',
																		},
																		number: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				greater_than: { type: 'number' },
																				greater_than_or_equal_to: {
																					type: 'number',
																				},
																				less_than: { type: 'number' },
																				less_than_or_equal_to: {
																					type: 'number',
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'timestamp'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['created_at'],
																			type: 'string',
																		},
																		timestamp: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																				before: { type: 'string' },
																				after: { type: 'string' },
																				on_or_before: { type: 'string' },
																				on_or_after: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['and'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		and: {
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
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
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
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
														type: 'array',
														items: {
															oneOf: [
																{
																	required: ['property', 'string'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: { enum: ['id'], type: 'string' },
																		string: {
																			required: ['equals'],
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['property', 'event_type'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['type'],
																			type: 'string',
																		},
																		event_type: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: {
																					enum: [
																						'user.message',
																						'agent.message',
																						'agent.thinking',
																						'agent.tool_use',
																						'agent.tool_result',
																						'session.status',
																					],
																					type: 'string',
																				},
																				in: {
																					type: 'array',
																					items: {
																						enum: [
																							'user.message',
																							'agent.message',
																							'agent.thinking',
																							'agent.tool_use',
																							'agent.tool_result',
																							'session.status',
																						],
																						type: 'string',
																					},
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'number'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['sequence'],
																			type: 'string',
																		},
																		number: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				greater_than: { type: 'number' },
																				greater_than_or_equal_to: {
																					type: 'number',
																				},
																				less_than: { type: 'number' },
																				less_than_or_equal_to: {
																					type: 'number',
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'timestamp'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['created_at'],
																			type: 'string',
																		},
																		timestamp: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																				before: { type: 'string' },
																				after: { type: 'string' },
																				on_or_before: { type: 'string' },
																				on_or_after: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['and'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		and: {
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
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
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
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
														},
													},
												},
											},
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
									type: 'array',
									items: {
										oneOf: [
											{
												required: ['property', 'string'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['id'], type: 'string' },
													string: {
														required: ['equals'],
														additionalProperties: false,
														type: 'object',
														properties: { equals: { type: 'string' } },
													},
												},
											},
											{
												required: ['property', 'event_type'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['type'], type: 'string' },
													event_type: {
														additionalProperties: false,
														type: 'object',
														properties: {
															equals: {
																enum: [
																	'user.message',
																	'agent.message',
																	'agent.thinking',
																	'agent.tool_use',
																	'agent.tool_result',
																	'session.status',
																],
																type: 'string',
															},
															in: {
																type: 'array',
																items: {
																	enum: [
																		'user.message',
																		'agent.message',
																		'agent.thinking',
																		'agent.tool_use',
																		'agent.tool_result',
																		'session.status',
																	],
																	type: 'string',
																},
															},
														},
													},
												},
											},
											{
												required: ['property', 'number'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['sequence'], type: 'string' },
													number: {
														additionalProperties: false,
														type: 'object',
														properties: {
															greater_than: { type: 'number' },
															greater_than_or_equal_to: { type: 'number' },
															less_than: { type: 'number' },
															less_than_or_equal_to: { type: 'number' },
														},
													},
												},
											},
											{
												required: ['property', 'timestamp'],
												additionalProperties: false,
												type: 'object',
												properties: {
													property: { enum: ['created_at'], type: 'string' },
													timestamp: {
														additionalProperties: false,
														type: 'object',
														properties: {
															equals: { type: 'string' },
															before: { type: 'string' },
															after: { type: 'string' },
															on_or_before: { type: 'string' },
															on_or_after: { type: 'string' },
														},
													},
												},
											},
											{
												required: ['and'],
												additionalProperties: false,
												type: 'object',
												properties: {
													and: {
														type: 'array',
														items: {
															oneOf: [
																{
																	required: ['property', 'string'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: { enum: ['id'], type: 'string' },
																		string: {
																			required: ['equals'],
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['property', 'event_type'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['type'],
																			type: 'string',
																		},
																		event_type: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: {
																					enum: [
																						'user.message',
																						'agent.message',
																						'agent.thinking',
																						'agent.tool_use',
																						'agent.tool_result',
																						'session.status',
																					],
																					type: 'string',
																				},
																				in: {
																					type: 'array',
																					items: {
																						enum: [
																							'user.message',
																							'agent.message',
																							'agent.thinking',
																							'agent.tool_use',
																							'agent.tool_result',
																							'session.status',
																						],
																						type: 'string',
																					},
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'number'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['sequence'],
																			type: 'string',
																		},
																		number: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				greater_than: { type: 'number' },
																				greater_than_or_equal_to: {
																					type: 'number',
																				},
																				less_than: { type: 'number' },
																				less_than_or_equal_to: {
																					type: 'number',
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'timestamp'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['created_at'],
																			type: 'string',
																		},
																		timestamp: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																				before: { type: 'string' },
																				after: { type: 'string' },
																				on_or_before: { type: 'string' },
																				on_or_after: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['and'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		and: {
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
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
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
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
														type: 'array',
														items: {
															oneOf: [
																{
																	required: ['property', 'string'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: { enum: ['id'], type: 'string' },
																		string: {
																			required: ['equals'],
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['property', 'event_type'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['type'],
																			type: 'string',
																		},
																		event_type: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: {
																					enum: [
																						'user.message',
																						'agent.message',
																						'agent.thinking',
																						'agent.tool_use',
																						'agent.tool_result',
																						'session.status',
																					],
																					type: 'string',
																				},
																				in: {
																					type: 'array',
																					items: {
																						enum: [
																							'user.message',
																							'agent.message',
																							'agent.thinking',
																							'agent.tool_use',
																							'agent.tool_result',
																							'session.status',
																						],
																						type: 'string',
																					},
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'number'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['sequence'],
																			type: 'string',
																		},
																		number: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				greater_than: { type: 'number' },
																				greater_than_or_equal_to: {
																					type: 'number',
																				},
																				less_than: { type: 'number' },
																				less_than_or_equal_to: {
																					type: 'number',
																				},
																			},
																		},
																	},
																},
																{
																	required: ['property', 'timestamp'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		property: {
																			enum: ['created_at'],
																			type: 'string',
																		},
																		timestamp: {
																			additionalProperties: false,
																			type: 'object',
																			properties: {
																				equals: { type: 'string' },
																				before: { type: 'string' },
																				after: { type: 'string' },
																				on_or_before: { type: 'string' },
																				on_or_after: { type: 'string' },
																			},
																		},
																	},
																},
																{
																	required: ['and'],
																	additionalProperties: false,
																	type: 'object',
																	properties: {
																		and: {
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
																								},
																							},
																						},
																					},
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
																			type: 'array',
																			items: {
																				oneOf: [
																					{
																						required: ['property', 'string'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['id'],
																								type: 'string',
																							},
																							string: {
																								required: ['equals'],
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																								},
																							},
																						},
																					},
																					{
																						required: [
																							'property',
																							'event_type',
																						],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['type'],
																								type: 'string',
																							},
																							event_type: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: {
																										enum: [
																											'user.message',
																											'agent.message',
																											'agent.thinking',
																											'agent.tool_use',
																											'agent.tool_result',
																											'session.status',
																										],
																										type: 'string',
																									},
																									in: {
																										type: 'array',
																										items: {
																											enum: [
																												'user.message',
																												'agent.message',
																												'agent.thinking',
																												'agent.tool_use',
																												'agent.tool_result',
																												'session.status',
																											],
																											type: 'string',
																										},
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'number'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['sequence'],
																								type: 'string',
																							},
																							number: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									greater_than: {
																										type: 'number',
																									},
																									greater_than_or_equal_to: {
																										type: 'number',
																									},
																									less_than: { type: 'number' },
																									less_than_or_equal_to: {
																										type: 'number',
																									},
																								},
																							},
																						},
																					},
																					{
																						required: ['property', 'timestamp'],
																						additionalProperties: false,
																						type: 'object',
																						properties: {
																							property: {
																								enum: ['created_at'],
																								type: 'string',
																							},
																							timestamp: {
																								additionalProperties: false,
																								type: 'object',
																								properties: {
																									equals: { type: 'string' },
																									before: { type: 'string' },
																									after: { type: 'string' },
																									on_or_before: {
																										type: 'string',
																									},
																									on_or_after: {
																										type: 'string',
																									},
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
				},
				sorts: {
					description:
						'Ordered sort precedence. Defaults to sequence ascending.',
					minItems: 1,
					maxItems: 2,
					type: 'array',
					items: {
						required: ['property', 'direction'],
						additionalProperties: false,
						type: 'object',
						properties: {
							property: {
								description: 'One of: `sequence`, `created_at`',
								enum: ['sequence', 'created_at'],
								type: 'string',
							},
							direction: {
								description: 'One of: `ascending`, `descending`',
								enum: ['ascending', 'descending'],
								type: 'string',
							},
						},
					},
				},
				start_cursor: {
					description: 'The continuation cursor returned by the previous page.',
					type: 'string',
				},
				page_size: {
					description: 'The number of events to return. Maximum: 100.',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
			},
			required: ['session_id'],
		},
		output: {
			required: [
				'object',
				'type',
				'session_event',
				'results',
				'has_more',
				'next_cursor',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				type: {
					description: 'Always `session_event`',
					const: 'session_event',
					type: 'string',
				},
				session_event: {
					additionalProperties: false,
					type: 'object',
					properties: {},
				},
				results: {
					maxItems: 100,
					type: 'array',
					items: {
						oneOf: [
							{
								required: [
									'object',
									'id',
									'session_id',
									'sequence',
									'created_at',
									'type',
									'content',
									'created_by',
									'metadata',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `session_event`',
										const: 'session_event',
										type: 'string',
									},
									id: { type: 'string' },
									session_id: { type: 'string' },
									sequence: { minimum: 1, type: 'integer' },
									created_at: { type: 'string' },
									type: {
										description: 'Always `user.message`',
										const: 'user.message',
										type: 'string',
									},
									content: {
										type: 'array',
										items: {
											oneOf: [
												{
													required: ['type', 'text'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `text`',
															const: 'text',
															type: 'string',
														},
														text: { type: 'string' },
													},
												},
												{
													required: ['type', 'name', 'content_type', 'url'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `file`',
															const: 'file',
															type: 'string',
														},
														name: { type: 'string' },
														content_type: { type: 'string' },
														url: { type: 'string' },
														expiry_time: { type: 'string' },
													},
												},
											],
										},
									},
									created_by: {
										oneOf: [
											{
												required: ['id', 'type'],
												additionalProperties: false,
												type: 'object',
												properties: {
													id: { type: 'string' },
													type: {
														description: 'One of: `user`, `bot`',
														enum: ['user', 'bot'],
														type: 'string',
													},
												},
											},
											{ type: 'null' },
										],
									},
									metadata: {
										oneOf: [
											{
												additionalProperties: {
													maxLength: 2000,
													type: 'string',
												},
												type: 'object',
											},
											{ type: 'null' },
										],
									},
								},
							},
							{
								required: [
									'object',
									'id',
									'session_id',
									'sequence',
									'created_at',
									'type',
									'content',
									'created_by',
									'metadata',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `session_event`',
										const: 'session_event',
										type: 'string',
									},
									id: { type: 'string' },
									session_id: { type: 'string' },
									sequence: { minimum: 1, type: 'integer' },
									created_at: { type: 'string' },
									type: {
										description: 'Always `agent.message`',
										const: 'agent.message',
										type: 'string',
									},
									content: {
										type: 'array',
										items: {
											oneOf: [
												{
													required: ['type', 'text'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `text`',
															const: 'text',
															type: 'string',
														},
														text: { type: 'string' },
													},
												},
												{
													required: ['type', 'name', 'content_type', 'url'],
													additionalProperties: false,
													type: 'object',
													properties: {
														type: {
															description: 'Always `file`',
															const: 'file',
															type: 'string',
														},
														name: { type: 'string' },
														content_type: { type: 'string' },
														url: { type: 'string' },
														expiry_time: { type: 'string' },
													},
												},
											],
										},
									},
									created_by: {
										oneOf: [
											{
												required: ['id', 'type'],
												additionalProperties: false,
												type: 'object',
												properties: {
													id: { type: 'string' },
													type: {
														description: 'One of: `user`, `bot`',
														enum: ['user', 'bot'],
														type: 'string',
													},
												},
											},
											{ type: 'null' },
										],
									},
									metadata: {
										oneOf: [
											{
												required: ['model'],
												additionalProperties: false,
												type: 'object',
												properties: { model: { type: 'string' } },
											},
											{ type: 'null' },
										],
									},
								},
							},
							{
								required: [
									'object',
									'id',
									'session_id',
									'sequence',
									'created_at',
									'type',
									'content',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `session_event`',
										const: 'session_event',
										type: 'string',
									},
									id: { type: 'string' },
									session_id: { type: 'string' },
									sequence: { minimum: 1, type: 'integer' },
									created_at: { type: 'string' },
									type: {
										description: 'Always `agent.thinking`',
										const: 'agent.thinking',
										type: 'string',
									},
									content: {
										type: 'array',
										items: {
											required: ['type', 'text'],
											additionalProperties: false,
											type: 'object',
											properties: {
												type: {
													description: 'Always `text`',
													const: 'text',
													type: 'string',
												},
												text: { type: 'string' },
											},
										},
									},
								},
							},
							{
								required: [
									'object',
									'id',
									'session_id',
									'sequence',
									'created_at',
									'type',
									'tool_name',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `session_event`',
										const: 'session_event',
										type: 'string',
									},
									id: { type: 'string' },
									session_id: { type: 'string' },
									sequence: { minimum: 1, type: 'integer' },
									created_at: { type: 'string' },
									type: {
										description: 'Always `agent.tool_use`',
										const: 'agent.tool_use',
										type: 'string',
									},
									tool_name: { type: 'string' },
								},
							},
							{
								required: [
									'object',
									'id',
									'session_id',
									'sequence',
									'created_at',
									'type',
									'tool_use_id',
									'tool_name',
									'is_error',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `session_event`',
										const: 'session_event',
										type: 'string',
									},
									id: { type: 'string' },
									session_id: { type: 'string' },
									sequence: { minimum: 1, type: 'integer' },
									created_at: { type: 'string' },
									type: {
										description: 'Always `agent.tool_result`',
										const: 'agent.tool_result',
										type: 'string',
									},
									tool_use_id: { type: 'string' },
									tool_name: { type: 'string' },
									is_error: { type: 'boolean' },
								},
							},
							{
								required: [
									'object',
									'id',
									'session_id',
									'sequence',
									'created_at',
									'type',
									'status',
								],
								additionalProperties: false,
								type: 'object',
								properties: {
									object: {
										description: 'Always `session_event`',
										const: 'session_event',
										type: 'string',
									},
									id: { type: 'string' },
									session_id: { type: 'string' },
									sequence: { minimum: 1, type: 'integer' },
									created_at: { type: 'string' },
									type: {
										description: 'Always `session.status`',
										const: 'session.status',
										type: 'string',
									},
									status: {
										description:
											'One of: `requires_action`, `completed`, `failed`, `canceled`, `terminated`',
										enum: [
											'requires_action',
											'completed',
											'failed',
											'canceled',
											'terminated',
										],
										type: 'string',
									},
									required_actions: {
										type: 'array',
										items: {
											required: ['action_id', 'title', 'options'],
											additionalProperties: false,
											type: 'object',
											properties: {
												action_id: { type: 'string' },
												title: { type: 'string' },
												options: {
													maxItems: 100,
													type: 'array',
													items: {
														required: ['id', 'label'],
														additionalProperties: false,
														type: 'object',
														properties: {
															id: {
																description: 'One of: `approve`, `reject`',
																enum: ['approve', 'reject'],
																type: 'string',
															},
															label: { type: 'string' },
														},
													},
												},
											},
										},
									},
									error: {
										required: ['code', 'message', 'retryable'],
										additionalProperties: false,
										type: 'object',
										properties: {
											code: { type: 'string' },
											message: { type: 'string' },
											retryable: { type: 'boolean' },
										},
									},
								},
							},
						],
					},
				},
				has_more: { type: 'boolean' },
				next_cursor: { oneOf: [{ type: 'string' }, { type: 'null' }] },
			},
		},
	}),
	'sessions.send': () => ({
		id: 'sessions.send',
		method: 'POST',
		path: '/v1/sessions',
		request: 'json',
		fields: [
			['message', 'body', 'message'],
			['agent_id', 'body', 'agent_id'],
			['session_id', 'body', 'session_id'],
			['attachments', 'body', 'attachments'],
			['metadata', 'body', 'metadata'],
			['prompt_context', 'body', 'prompt_context'],
			['actions', 'body', 'actions'],
			['continue_from', 'body', 'continue_from'],
		],
		input: {
			type: 'object',
			properties: {
				message: { maxLength: 10000, type: 'string' },
				agent_id: {
					description:
						'The agent to start a session with: a custom agent ID, or `notion_ai` for the personal agent with a personal access token. Required when `session_id` is omitted.',
					anyOf: [
						{ $ref: 'idRequest' },
						{
							description: 'Always `notion_ai`',
							const: 'notion_ai',
							type: 'string',
						},
					],
				},
				session_id: {
					anyOf: [
						{
							description:
								'An existing session to send this message to. Omit it to start a new session.',
							$ref: 'idRequest',
						},
						{ $ref: 'idRequest' },
					],
				},
				attachments: {
					maxItems: 100,
					type: 'array',
					items: {
						required: ['file_upload'],
						additionalProperties: false,
						type: 'object',
						properties: {
							file_upload: {
								required: ['id'],
								additionalProperties: false,
								type: 'object',
								properties: { id: { maxLength: 200, type: 'string' } },
							},
							type: {
								description: 'Always `file_upload`',
								const: 'file_upload',
								type: 'string',
							},
							name: { maxLength: 1000, type: 'string' },
						},
					},
				},
				metadata: {
					additionalProperties: { maxLength: 2000, type: 'string' },
					type: 'object',
				},
				prompt_context: { maxLength: 10000, type: 'string' },
				actions: {
					minItems: 1,
					maxItems: 100,
					uniqueItems: true,
					type: 'array',
					items: {
						required: ['action_id', 'option_id'],
						additionalProperties: false,
						type: 'object',
						properties: {
							action_id: { $ref: 'idRequest' },
							option_id: {
								description: 'One of: `approve`, `reject`',
								enum: ['approve', 'reject'],
								type: 'string',
							},
						},
					},
				},
				continue_from: { maxLength: 200, type: 'string' },
			},
			required: [],
		},
		output: {
			required: [
				'object',
				'id',
				'agent_id',
				'title',
				'status',
				'created_at',
				'updated_at',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: {
					description: 'Always `session`',
					const: 'session',
					type: 'string',
				},
				id: { type: 'string' },
				agent_id: { type: 'string' },
				title: { type: 'string' },
				status: {
					description:
						'One of: `queued`, `in_progress`, `requires_action`, `completed`, `failed`, `canceled`, `terminated`',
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
				created_at: { type: 'string' },
				updated_at: { type: 'string' },
				required_actions: {
					maxItems: 100,
					type: 'array',
					items: {
						required: ['action_id', 'title', 'options'],
						additionalProperties: false,
						type: 'object',
						properties: {
							action_id: { type: 'string' },
							title: { type: 'string' },
							options: {
								maxItems: 100,
								type: 'array',
								items: {
									required: ['id', 'label'],
									additionalProperties: false,
									type: 'object',
									properties: {
										id: {
											description: 'One of: `approve`, `reject`',
											enum: ['approve', 'reject'],
											type: 'string',
										},
										label: { type: 'string' },
									},
								},
							},
						},
					},
				},
				error: {
					required: ['code', 'message', 'retryable'],
					additionalProperties: false,
					type: 'object',
					properties: {
						code: { type: 'string' },
						message: { type: 'string' },
						retryable: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'skills.get': () => ({
		id: 'skills.get',
		method: 'GET',
		path: '/v1/ai/skills/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					description: 'Identifier for a Notion skill page.',
					$ref: 'idRequest',
				},
			},
			required: ['id'],
		},
		output: {
			required: ['id', 'version_id', 'url'],
			additionalProperties: false,
			type: 'object',
			properties: {
				id: { description: 'Identifier for the skill page.', type: 'string' },
				version_id: {
					description:
						'Stable content version for the generated skill directory.',
					minLength: 64,
					maxLength: 64,
					type: 'string',
				},
				url: {
					description:
						'Temporary signed URL for downloading the skill directory archive.',
					minLength: 1,
					type: 'string',
				},
			},
		},
	}),
	'skills.getPlugin': () => ({
		id: 'skills.getPlugin',
		method: 'GET',
		path: '/v1/ai/plugins/{id}',
		request: 'none',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					minLength: 1,
					maxLength: 200,
					pattern: '^[^\\u0000-\\u001f\\u007f]+$',
					type: 'string',
				},
			},
			required: ['id'],
		},
		output: {
			required: ['id', 'version_id', 'url'],
			additionalProperties: false,
			type: 'object',
			properties: {
				id: { type: 'string' },
				version_id: {
					description:
						'Opaque version identifier for the plugin directory. Compare this value for equality to determine whether the directory has changed. This matches the version_id in the corresponding plugin summary.',
					minLength: 64,
					maxLength: 64,
					type: 'string',
				},
				url: {
					description:
						'Temporary signed URL for downloading the plugin directory as a gzipped tar archive.',
					type: 'string',
				},
			},
		},
	}),
	'skills.listPlugins': () => ({
		id: 'skills.listPlugins',
		method: 'GET',
		path: '/v1/ai/plugins',
		request: 'none',
		fields: [
			['page_size', 'query', 'page_size'],
			['start_cursor', 'query', 'start_cursor'],
		],
		input: {
			type: 'object',
			properties: {
				page_size: {
					description: 'The number of items to return. Maximum: 100.',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
				start_cursor: {
					description:
						'An opaque cursor returned by the previous page of results.',
					minLength: 1,
					maxLength: 200,
					pattern: '^[A-Za-z0-9]+$',
					type: 'string',
				},
			},
			required: [],
		},
		output: {
			required: ['object', 'results', 'next_cursor', 'has_more', 'type'],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				results: {
					maxItems: 100,
					type: 'array',
					items: {
						required: ['id', 'name', 'description', 'version_id'],
						additionalProperties: false,
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							description: { type: 'string' },
							version_id: {
								description:
									'Opaque version identifier for the plugin. Compare this value for equality to determine whether the plugin has changed.',
								minLength: 64,
								maxLength: 64,
								type: 'string',
							},
						},
					},
				},
				next_cursor: { oneOf: [{ type: 'string' }, { type: 'null' }] },
				has_more: { type: 'boolean' },
				type: {
					description: 'Always `plugin`',
					const: 'plugin',
					type: 'string',
				},
			},
		},
	}),
	'skills.upload': () => ({
		id: 'skills.upload',
		method: 'POST',
		path: '/v1/ai/skills/{id}/upload',
		request: 'multipart',
		fields: [
			['id', 'path', 'id'],
			['file', 'form', 'file'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					description:
						'Target page in a Skills database. Create a new page first to import a new skill.',
					$ref: 'idRequest',
				},
				file: {
					format: 'binary',
					description:
						"The skill directory as a gzip-compressed tar archive (maximum 20 MiB). The file: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?}. Its content type must match the file upload's.",
				},
			},
			required: ['file', 'id'],
		},
		output: {
			required: ['status', 'page_id', 'version_id'],
			additionalProperties: false,
			type: 'object',
			properties: {
				status: {
					description: 'Import committed.',
					const: 'completed',
					type: 'string',
				},
				page_id: { description: 'Updated skill page.', type: 'string' },
				version_id: {
					description:
						'Content version of the uploaded skill. Matches `version_id` from GET /v1/ai/skills/{id} until the skill changes.',
					type: 'string',
				},
			},
		},
	}),
	'users.me': () => ({
		id: 'users.me',
		method: 'GET',
		path: '/v1/users/me',
		request: 'none',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: { $ref: 'userObjectResponse' },
		persist: 'users',
	}),
	'views.create': () => ({
		id: 'views.create',
		method: 'POST',
		path: '/v1/views',
		request: 'json',
		fields: [
			['data_source_id', 'body', 'data_source_id'],
			['name', 'body', 'name'],
			['type', 'body', 'type'],
			['database_id', 'body', 'database_id'],
			['view_id', 'body', 'view_id'],
			['filter', 'body', 'filter'],
			['sorts', 'body', 'sorts'],
			['quick_filters', 'body', 'quick_filters'],
			['create_database', 'body', 'create_database'],
			['configuration', 'body', 'configuration'],
			['position', 'body', 'position'],
			['placement', 'body', 'placement'],
		],
		input: {
			type: 'object',
			properties: {
				data_source_id: {
					description:
						'The ID of the data source this view should be scoped to.',
					$ref: 'idRequest',
				},
				name: { description: 'The name of the view.', type: 'string' },
				type: {
					description: 'The type of view to create.',
					$ref: 'viewTypeRequest',
				},
				database_id: {
					description:
						'The ID of the database to create a view in. Mutually exclusive with view_id and create_database.',
					$ref: 'idRequest',
				},
				view_id: {
					description:
						'The ID of a dashboard view to add this view to as a widget. Mutually exclusive with database_id and create_database.',
					$ref: 'idRequest',
				},
				filter: {
					description:
						"Filter to apply to the view. Uses the same format as the data source query filter. Simple property filters appear in the view's filter bar. For example, a status filter can exclude several values with does_not_equal.",
					$ref: 'viewFilterRequest',
				},
				sorts: {
					description:
						'Property sorts to save on the view. Timestamp sorts are accepted but are not saved.',
					$ref: 'viewSortsRequest',
				},
				quick_filters: {
					description:
						"Quick filters to pin in the view's filter bar. Keys are property names or IDs. Values are filter conditions (same shape as a property filter but without the property field). Each quick filter appears as a clickable pill above the view, independent of the advanced filter.",
					additionalProperties: { $ref: 'quickFilterConditionRequest' },
					type: 'object',
				},
				create_database: {
					description:
						'Create a new linked database block on a page and add the view to it. Mutually exclusive with database_id and view_id.',
					$ref: 'createDatabaseForViewRequest',
				},
				configuration: {
					description:
						'View presentation configuration. The type field must match the view type.',
					$ref: 'viewConfigRequest',
				},
				position: {
					description:
						'Where to place the new view in the database\'s view tab bar. Only applicable when database_id is provided. Defaults to "end" (append).',
					$ref: 'viewPositionRequest',
				},
				placement: {
					description:
						'Where to place the new widget in a dashboard view. Only applicable when view_id is provided. Defaults to creating a new row at the end.',
					$ref: 'widgetPlacementRequest',
				},
			},
			required: ['data_source_id', 'name', 'type'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialDataSourceViewObjectResponse' },
				{ $ref: 'dataSourceViewObjectResponse' },
			],
		},
	}),
	'views.createQuery': () => ({
		id: 'views.createQuery',
		method: 'POST',
		path: '/v1/views/{view_id}/queries',
		request: 'json',
		fields: [
			['view_id', 'path', 'view_id'],
			['page_size', 'body', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				view_id: { description: 'The ID of the view.', $ref: 'idRequest' },
				page_size: {
					description: 'The number of results to return per page. Maximum: 100',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
			},
			required: ['view_id'],
		},
		output: { $ref: 'viewQueryResponse' },
	}),
	'views.delete': () => ({
		id: 'views.delete',
		method: 'DELETE',
		path: '/v1/views/{view_id}',
		request: 'none',
		fields: [['view_id', 'path', 'view_id']],
		input: {
			type: 'object',
			properties: {
				view_id: {
					description: 'The ID of the view to delete.',
					$ref: 'idRequest',
				},
			},
			required: ['view_id'],
		},
		output: { $ref: 'partialDataSourceViewObjectResponse' },
	}),
	'views.deleteQuery': () => ({
		id: 'views.deleteQuery',
		method: 'DELETE',
		path: '/v1/views/{view_id}/queries/{query_id}',
		request: 'none',
		fields: [
			['view_id', 'path', 'view_id'],
			['query_id', 'path', 'query_id'],
		],
		input: {
			type: 'object',
			properties: {
				view_id: { description: 'The ID of the view.', $ref: 'idRequest' },
				query_id: { description: 'The ID of the query.', $ref: 'idRequest' },
			},
			required: ['query_id', 'view_id'],
		},
		output: { $ref: 'deletedViewQueryResponse' },
	}),
	'views.get': () => ({
		id: 'views.get',
		method: 'GET',
		path: '/v1/views/{view_id}',
		request: 'none',
		fields: [['view_id', 'path', 'view_id']],
		input: {
			type: 'object',
			properties: {
				view_id: { description: 'ID of a Notion view.', $ref: 'idRequest' },
			},
			required: ['view_id'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialDataSourceViewObjectResponse' },
				{ $ref: 'dataSourceViewObjectResponse' },
			],
		},
	}),
	'views.getQueryResults': () => ({
		id: 'views.getQueryResults',
		method: 'GET',
		path: '/v1/views/{view_id}/queries/{query_id}',
		request: 'none',
		fields: [
			['view_id', 'path', 'view_id'],
			['query_id', 'path', 'query_id'],
			['start_cursor', 'query', 'start_cursor'],
			['page_size', 'query', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				view_id: { description: 'The ID of the view.', $ref: 'idRequest' },
				query_id: { description: 'The ID of the query.', $ref: 'idRequest' },
				start_cursor: {
					description:
						'If supplied, this endpoint will return a page of results starting after the cursor provided.',
					type: 'string',
				},
				page_size: {
					description: 'The number of results to return per page. Maximum: 100',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
			},
			required: ['query_id', 'view_id'],
		},
		output: {
			required: [
				'object',
				'next_cursor',
				'has_more',
				'results',
				'type',
				'page',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				next_cursor: { oneOf: [{ $ref: 'idResponse' }, { type: 'null' }] },
				has_more: { type: 'boolean' },
				results: {
					type: 'array',
					items: { $ref: 'partialPageObjectResponse' },
				},
				type: { description: 'Always `page`', const: 'page', type: 'string' },
				page: { $ref: 'emptyObject' },
				request_status: { $ref: 'requestStatusResponse' },
			},
		},
	}),
	'views.list': () => ({
		id: 'views.list',
		method: 'GET',
		path: '/v1/views',
		request: 'none',
		fields: [
			['database_id', 'query', 'database_id'],
			['data_source_id', 'query', 'data_source_id'],
			['start_cursor', 'query', 'start_cursor'],
			['page_size', 'query', 'page_size'],
		],
		input: {
			type: 'object',
			properties: {
				database_id: {
					description:
						'ID of a Notion database (collection view block) to list views for. At least one of database_id or data_source_id is required.',
					$ref: 'idRequest',
				},
				data_source_id: {
					description:
						'ID of a data source (collection) to list all views for, including linked views across the workspace. At least one of database_id or data_source_id is required.',
					$ref: 'idRequest',
				},
				start_cursor: {
					description:
						'If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results.',
					type: 'string',
				},
				page_size: {
					description:
						'The number of items from the full list desired in the response. Maximum: 100',
					minimum: 1,
					maximum: 100,
					type: 'integer',
				},
			},
			required: [],
		},
		output: {
			required: [
				'object',
				'next_cursor',
				'has_more',
				'results',
				'type',
				'view',
			],
			additionalProperties: false,
			type: 'object',
			properties: {
				object: { description: 'Always `list`', const: 'list', type: 'string' },
				next_cursor: { oneOf: [{ $ref: 'idResponse' }, { type: 'null' }] },
				has_more: { type: 'boolean' },
				results: {
					type: 'array',
					items: { $ref: 'dataSourceViewReferenceResponse' },
				},
				type: { description: 'Always `view`', const: 'view', type: 'string' },
				view: { $ref: 'emptyObject' },
				request_status: { $ref: 'requestStatusResponse' },
			},
		},
	}),
	'views.update': () => ({
		id: 'views.update',
		method: 'PATCH',
		path: '/v1/views/{view_id}',
		request: 'json',
		fields: [
			['view_id', 'path', 'view_id'],
			['name', 'body', 'name'],
			['filter', 'body', 'filter'],
			['sorts', 'body', 'sorts'],
			['quick_filters', 'body', 'quick_filters'],
			['configuration', 'body', 'configuration'],
		],
		input: {
			type: 'object',
			properties: {
				view_id: { description: 'ID of a Notion view.', $ref: 'idRequest' },
				name: { description: 'New name for the view.', type: 'string' },
				filter: {
					description:
						'Filter to apply to the view. Uses the same format as the data source query filter. Pass null to clear the filter.',
					oneOf: [{ $ref: 'viewFilterRequest' }, { type: 'null' }],
				},
				sorts: {
					description:
						'Property sorts to apply to the view. Only property-based sorts are supported. Pass null to clear the sorts.',
					oneOf: [{ $ref: 'viewPropertySortsRequest' }, { type: 'null' }],
				},
				quick_filters: {
					description:
						"Quick filters for the view's filter bar. Keys are property names or IDs. Set a key to a filter condition to add/update that quick filter. Set a key to null to remove it. Pass null for the entire field to clear all quick filters. Unmentioned quick filters are preserved.",
					oneOf: [
						{
							additionalProperties: {
								oneOf: [
									{ $ref: 'quickFilterConditionRequest' },
									{ type: 'null' },
								],
							},
							type: 'object',
						},
						{ type: 'null' },
					],
				},
				configuration: {
					description:
						'View presentation configuration. The type field must match the view type. Individual nullable fields within the configuration can be set to null to clear them.',
					$ref: 'viewConfigRequest',
				},
			},
			required: ['view_id'],
		},
		output: {
			oneOf: [
				{ $ref: 'partialDataSourceViewObjectResponse' },
				{ $ref: 'dataSourceViewObjectResponse' },
			],
		},
	}),
};
