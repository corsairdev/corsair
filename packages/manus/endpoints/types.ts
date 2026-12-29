import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const messageInput = z.looseObject({
	content: z
		.union([
			z.array(
				z.union([
					z.looseObject({
						type: z.enum(['text']),
						text: z.string(),
						visibility: z.enum(['visible', 'hidden']).optional(),
					}),
					z.looseObject({
						type: z.enum(['file']),
						file_id: id.optional(),
						file_url: z.string().optional(),
						file_data: z.string().optional(),
						filename: z.string().optional(),
						mime_type: z.string().optional(),
						visibility: z.enum(['visible']).optional(),
					}),
					z.looseObject({
						type: z.enum(['voice']),
						file_id: id.optional(),
						file_url: z.string().optional(),
						file_data: z.string().optional(),
						filename: z.string().optional(),
						mime_type: z.string().optional(),
						visibility: z.enum(['visible']).optional(),
					}),
				]),
			),
			z.string(),
		])
		.describe(
			'String (plain text) or array of ContentPart objects. User text is limited to approximately 5,000 estimated tokens per request; the exact character count varies by language and content. For an array, the limit applies to the combined text of all text parts; file parts do not count. Input over the limit returns InvalidArgument (HTTP 400).',
		),
	connectors: z
		.array(z.string())
		.optional()
		.describe(
			"Connector IDs for this task. A non-empty list replaces the task's connector selection. An empty array is treated the same as omitting the field. When omitted: - On tasks.create with project_id, the task uses the project's default connectors. - On tasks.create without project_id, the task uses the connectors you enabled by default in your account. Connectors that are installed but not enabled are not loaded.",
		),
	enable_skills: z
		.array(z.string())
		.optional()
		.describe(
			"Skill IDs to enable for this task. Use skills.list to retrieve available skill IDs. An empty list is treated the same as omitting this field. - API Key: The user's enabled skills are loaded by default. - Standard OAuth client: All App-owned skills are loaded by default, and user skills are not loaded. When a non-empty list is supplied, every ID must be App-owned; the request is rejected otherwise.",
		),
	force_skills: z
		.array(z.string())
		.optional()
		.describe(
			"Skill IDs the agent must invoke during this task. Forced skills are automatically available even if not listed in enable_skills. Standard OAuth clients can force only App-owned IDs, and Trusted clients cannot force another App's skills; the request is rejected otherwise.",
		),
	task_references: z
		.array(z.string())
		.optional()
		.describe(
			"IDs of existing tasks the agent can browse on demand. - Bare 22-character task IDs only; up to 20 per request. - On tasks.sendMessage, IDs are added to the task's existing references and cannot be cleared.",
		),
});
const agentReply = z.looseObject({
	id: id.nullish(),
	task_id: id.nullish(),
	nickname: text.nullish(),
	about: text.nullish(),
});
const artifactSourceReply = z.looseObject({
	kind: text.nullish(),
	oauth_client_id: id.nullish(),
	api_key_id: id.nullish(),
	name: text.nullish(),
});
const artifactReply = z.looseObject({
	id: id.nullish(),
	task_id: id.nullish(),
	task_title: text.nullish(),
	filename: text.nullish(),
	display_name: text.nullish(),
	type: text.nullish(),
	file_type: text.nullish(),
	content_type: text.nullish(),
	url: text.nullish(),
	cover_image: text.nullish(),
	cover_image_status: text.nullish(),
	favorite: flag.nullish(),
	updated_at: count.nullish(),
	platform_type: count.nullish(),
	logo: text.nullish(),
	resource_uri: text.nullish(),
	source: artifactSourceReply.nullish(),
});
const browserClientReply = z.looseObject({
	client_id: id.nullish(),
	client_name: text.nullish(),
	ua: text.nullish(),
});
const connectorInfoReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	description: text.nullish(),
	category: text.nullish(),
});
const deviceFolderReply = z.looseObject({
	path: text.nullish(),
	name: text.nullish(),
});
const deviceReply = z.looseObject({
	device_id: id.nullish(),
	name: text.nullish(),
	kind: text.nullish(),
	state: text.nullish(),
	folders: z.array(deviceFolderReply).nullish(),
});
const fileDetailReply = z.looseObject({
	id: id.nullish(),
	filename: text.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	bytes: text.nullish(),
	content_type: text.nullish(),
	expires_at: text.nullish(),
	error_message: text.nullish(),
});
const fileReply = z.looseObject({
	id: id.nullish(),
	filename: text.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
});
const projectFileReply = z.looseObject({
	id: id.nullish(),
	filename: text.nullish(),
	bytes: text.nullish(),
	created_at: text.nullish(),
});
const projectReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	created_at: count.nullish(),
	instruction: text.nullish(),
	connector_ids: z.array(id).nullish(),
	skill_ids: z.array(id).nullish(),
	updated_at: count.nullish(),
});
const skillReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	owner_type: text.nullish(),
	creator_info: z
		.looseObject({ user_id: id.nullish(), name: text.nullish() })
		.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
});
const taskReply = z.looseObject({
	id: id.nullish(),
	status: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	task_type: text.nullish(),
	share_visibility: text.nullish(),
	title: text.nullish(),
	credit_usage: count.nullish(),
	task_url: text.nullish(),
	created_by_api_key: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	agent_profile: text.nullish(),
	has_running_background_jobs: flag.nullish(),
	is_archived: flag.nullish(),
	is_unread: flag.nullish(),
	deleted_at: count.nullish(),
	owner: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	project_id: id.nullish(),
	last_activity_at: count.nullish(),
});
const taskAttachmentReply = z.looseObject({
	type: text.nullish(),
	filename: text.nullish(),
	url: text.nullish(),
	path: text.nullish(),
	content_type: text.nullish(),
	file_uid: text.nullish(),
	version_uid: text.nullish(),
	cover_image: text.nullish(),
	cover_image_status: text.nullish(),
});
const taskEventReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	timestamp: count.nullish(),
	user_message: z
		.looseObject({
			content: text.nullish(),
			message_type: text.nullish(),
			attachments: z.array(taskAttachmentReply).nullish(),
			hidden_content: z.array(text).nullish(),
			sender: z
				.looseObject({
					user_id: id.nullish(),
					name: text.nullish(),
					avatar_url: text.nullish(),
				})
				.nullish(),
			source_task: z
				.looseObject({
					task_id: id.nullish(),
					title: text.nullish(),
					agent_id: id.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	assistant_message: z
		.looseObject({
			content: text.nullish(),
			attachments: z.array(taskAttachmentReply).nullish(),
			question_expectation: z
				.looseObject({
					options: z.array(text).nullish(),
					selection_mode: text.nullish(),
					response_method: text.nullish(),
				})
				.nullish(),
			delivery_kind: text.nullish(),
		})
		.nullish(),
	error_message: z
		.looseObject({ error_type: text.nullish(), content: text.nullish() })
		.nullish(),
	status_update: z
		.looseObject({
			agent_status: text.nullish(),
			status_detail: z
				.looseObject({
					waiting_for_event_id: id.nullish(),
					waiting_for_event_type: text.nullish(),
					waiting_description: text.nullish(),
					confirm_input_schema: map.nullish(),
				})
				.nullish(),
			brief: text.nullish(),
			description: text.nullish(),
		})
		.nullish(),
	tool_used: z
		.looseObject({
			tool: text.nullish(),
			action_id: id.nullish(),
			status: text.nullish(),
			brief: text.nullish(),
			description: text.nullish(),
			message: z
				.looseObject({ action: text.nullish(), param: text.nullish() })
				.nullish(),
			params: map.nullish(),
			result: map.nullish(),
		})
		.nullish(),
	addon_interaction: z
		.looseObject({
			event_id: id.nullish(),
			card_id: id.nullish(),
			kind: text.nullish(),
			card_type: text.nullish(),
			addon: z
				.looseObject({ id: id.nullish(), display_name: text.nullish() })
				.nullish(),
			title: text.nullish(),
			elicitation: map.nullish(),
			info: z
				.looseObject({
					message: text.nullish(),
					links: z
						.array(
							z.looseObject({
								id: id.nullish(),
								label: text.nullish(),
								url: text.nullish(),
							}),
						)
						.nullish(),
					data: map.nullish(),
				})
				.nullish(),
			sensitive: flag.nullish(),
			display: z
				.looseObject({
					media: z
						.array(
							z.looseObject({
								id: id.nullish(),
								type: text.nullish(),
								url: text.nullish(),
								alt: text.nullish(),
								width: count.nullish(),
								height: count.nullish(),
							}),
						)
						.nullish(),
					option_media: map.nullish(),
				})
				.nullish(),
			expires_at: text.nullish(),
			expiry_action: text.nullish(),
		})
		.nullish(),
	plan_update: z
		.looseObject({
			steps: z
				.array(
					z.looseObject({
						status: text.nullish(),
						title: text.nullish(),
						started_at: count.nullish(),
						end_at: count.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	new_plan_step: z
		.looseObject({ step_id: id.nullish(), title: text.nullish() })
		.nullish(),
	explanation: z.looseObject({ content: text.nullish() }).nullish(),
	structured_output_result: z
		.looseObject({
			success: flag.nullish(),
			value: map.nullish(),
			error: text.nullish(),
		})
		.nullish(),
});
const usageRecordReply = z.looseObject({
	task_id: id.nullish(),
	title: text.nullish(),
	credits: count.nullish(),
	created_at: count.nullish(),
	type: text.nullish(),
	collaborate_infos: z
		.array(
			z.looseObject({
				user_id: id.nullish(),
				user_name: text.nullish(),
				credits: count.nullish(),
			}),
		)
		.nullish(),
});
const teamUsageLogReply = z.looseObject({
	user_id: id.nullish(),
	user_name: text.nullish(),
	email: text.nullish(),
	task_count: count.nullish(),
	credits: count.nullish(),
});
const dailyStatisticReply = z.looseObject({
	date: count.nullish(),
	credits: count.nullish(),
});
const webhookReply = z.looseObject({
	id: id.nullish(),
	url: text.nullish(),
	status: text.nullish(),
	created_at: count.nullish(),
});
const websiteCheckpointReply = z.looseObject({
	version_id: id.nullish(),
	message: text.nullish(),
	status: text.nullish(),
	created_at: count.nullish(),
	screenshot_url: text.nullish(),
});

export const manusEndpointInputSchemas = {
	'agents.get': z.strictObject({
		agent_id: id.describe('The unique identifier of the agent to retrieve.'),
	}),
	'agents.list': z.strictObject({}),
	'agents.update': z
		.strictObject({
			agent_id: id.describe('The unique identifier of the agent to update.'),
			nickname: z
				.string()
				.optional()
				.describe('New display name for the agent.'),
			about: z
				.string()
				.optional()
				.describe('New description or bio for the agent.'),
		})
		.refine(
			(value) => value.nickname !== undefined || value.about !== undefined,
			'Give at least one value to change',
		),
	'artifacts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Maximum artifacts per page. Default 20, maximum 100. A page can be short or empty while has_more is true.',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				'Opaque next_cursor from the previous page. Omit for the first page. - Keep the user, credential scope, filters, and limit unchanged. - Continue until has_more is false. - Cursors expire after 5 minutes idle or 15 minutes total; an expired cursor returns 400 invalid_argument. Restart without a cursor. See Pagination and ordering.',
			),
		name: z
			.string()
			.optional()
			.describe(
				'Search the artifact display name. Results stay ordered by creation time.',
			),
		type: z
			.enum([
				'all',
				'website',
				'mobile_app',
				'game',
				'documents',
				'slides',
				'spreadsheets',
				'images',
				'videos',
				'audio',
				'others',
			])
			.optional()
			.describe(
				'Filter by Library category. Default all. The ten specific categories are mutually exclusive. See Artifact categories.',
			),
		favorite: z
			.boolean()
			.optional()
			.describe(
				'When true, return only favorited artifacts. Omitted or false applies no favorite filter.',
			),
		oauth_client_id: id
			.optional()
			.describe(
				'Return only artifacts from tasks created by this Open App. Mutually exclusive with api_key_id; passing both returns 400 invalid_argument. - API Key or Trusted client: any client ID. - Standard OAuth client: any client ID with manage_all_tasks; always filtered to its own app with create_task, and another ID returns 403 permission_denied. Older artifacts without indexed source metadata may be omitted. See Filters.',
			),
		api_key_id: id
			.optional()
			.describe(
				'Return only artifacts from tasks created by this API key. Mutually exclusive with oauth_client_id; passing both returns 400 invalid_argument. - API Key or Trusted client: any key ID. - Standard OAuth client: any key ID with manage_all_tasks; not available with create_task only, which returns 403 permission_denied. Older artifacts without indexed source metadata may be omitted. See Filters.',
			),
	}),
	'browsers.listOnline': z.strictObject({}),
	'connectors.list': z.strictObject({}),
	'devices.list': z.strictObject({
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of devices to return per page. Default: 50, Max: 100.'),
		cursor: z
			.string()
			.optional()
			.describe(
				"Pagination cursor from the previous response's next_cursor field. Omit for the first page.",
			),
	}),
	'files.delete': z.strictObject({
		file_id: id.describe('The unique identifier of the file to delete.'),
	}),
	'files.get': z.strictObject({
		file_id: id.describe('The unique identifier of the file to retrieve.'),
	}),
	'files.upload': z.strictObject({
		filename: z
			.string()
			.optional()
			.describe(
				'Name of the file to upload, including extension (e.g., "report.pdf", "data.csv"). The extension helps determine the file type.',
			),
		file: FileInputSchema.describe('The file, up to 100 MB.'),
	}),
	'projects.addFile': z.strictObject({
		project_id: id.describe(
			'The unique identifier of the target project. Use projects.list to get project IDs.',
		),
		file_id: id.describe(
			'ID of a file uploaded with files.upload. The file must belong to the authenticated user and have status uploaded.',
		),
		filename: z
			.string()
			.optional()
			.describe(
				'Optional display filename override (1–255 characters). Must include an allowed file extension and cannot contain /, \\, ?, #, or control characters. Defaults to the filename used in files.upload.',
			),
	}),
	'projects.create': z.strictObject({
		name: z.string().describe('Display name for the project.'),
		instruction: z
			.string()
			.optional()
			.describe(
				'Default instruction that will be automatically prepended to all tasks created within this project. Use this to enforce consistent behavior across related tasks (e.g., "Always respond in formal English" or "Focus on financial analysis").',
			),
	}),
	'projects.removeFile': z.strictObject({
		project_id: id.describe('The unique identifier of the project.'),
		file_id: id.describe(
			'The project file ID returned by projects.addFile or projects.listFiles.',
		),
	}),
	'projects.get': z.strictObject({
		project_id: id.describe(
			'The unique identifier of the project to retrieve. Use projects.list to get project IDs.',
		),
	}),
	'projects.list': z.strictObject({}),
	'projects.listFiles': z.strictObject({
		project_id: id.describe(
			'The unique identifier of the project. Use projects.list to get project IDs.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Maximum number of files to return per page (1–200, default 20).',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				'Opaque pagination cursor returned as next_cursor by a previous projects.listFiles response.',
			),
	}),
	'projects.update': z
		.strictObject({
			project_id: id.describe(
				'The unique identifier of the project to update. Use projects.list to get project IDs.',
			),
			name: z
				.string()
				.optional()
				.describe(
					'New display name, 1–255 characters. Cannot be empty or whitespace only.',
				),
			instruction: z
				.string()
				.optional()
				.describe(
					'New default instruction applied to tasks in this project, up to 65,535 UTF-8 bytes. Pass an empty string to clear it.',
				),
		})
		.refine(
			(value) => value.name !== undefined || value.instruction !== undefined,
			'Give at least one value to change',
		),
	'projects.setDefaults': z
		.strictObject({
			project_id: id.describe(
				'The unique identifier of the project to update. Use projects.list to get project IDs.',
			),
			connector_ids: z
				.array(id)
				.optional()
				.describe(
					"Replaces the project's default connectors with this list. Pass [] to remove all default connectors; omit the field to keep them unchanged. Accepts up to 500 connector IDs from connectors.list; duplicates are ignored. Each connector must be installed and authorized in the user's account.",
				),
			skill_ids: z
				.array(id)
				.optional()
				.describe(
					"Replaces the project's default skills with this list. Pass [] to remove all default skills; omit the field to keep them unchanged. Accepts up to 50 skill IDs from skills.list; duplicates are ignored. Each skill must be an official skill, a Skill Hub skill, a skill of the user's team, or a skill of this project; other skills, including personal and Open App skills, return 404 not_found.",
				),
		})
		.refine(
			(value) =>
				value.connector_ids !== undefined || value.skill_ids !== undefined,
			'Give at least one value to change',
		),
	'skills.get': z.strictObject({
		skill_id: id.describe('Use skills.list to get skill IDs.'),
	}),
	'skills.list': z.strictObject({
		project_id: id
			.optional()
			.describe(
				'Only API Keys and trusted OAuth clients can pass project_id; when provided, the response also includes project skills. Standard OAuth clients that pass this parameter receive InvalidArgument (HTTP 400). Use projects.list to get available project IDs. Cannot be combined with scope.',
			),
		scope: z
			.enum(['team'])
			.optional()
			.describe(
				"Set to team to return the skill library of the user's team instead of the user's available skills: skills created by the team (owner_type team) and official or Skill Hub skills the team has added. Personal, project, and App skills are not included. Any team member can use it; individual users receive permission_denied (HTTP 403). Standard OAuth clients receive InvalidArgument (HTTP 400).",
			),
	}),
	'skills.upload': z.strictObject({
		file_id: id.describe(
			'ID of a file uploaded with files.upload. The file must belong to the user, have finished uploading, and be a zip skill package of at most 8 MiB (8,388,608 bytes). The file is not consumed: it still expires on the normal file schedule, and deleting it does not affect the skill.',
		),
		scope: z
			.enum(['personal', 'team', 'project'])
			.optional()
			.describe(
				"Where to upload the skill. Values match owner_type in the response. - personal, the user's personal skills. project_id must be omitted. - team, the skill library of the user's team. The user must be a Team Owner, Admin, or Super Admin. project_id must be omitted. - project, the project given by project_id, which is required.",
			),
		project_id: id
			.optional()
			.describe(
				"Target project. Required when scope is project; when scope is omitted, setting it uploads the skill to this project instead of the user's personal skills. Must be omitted when scope is personal or team. The user must own the project or be a project member with edit permission. Use projects.list to get project IDs.",
			),
		overwrite: z
			.boolean()
			.optional()
			.describe(
				'When a skill with the same SKILL.md name already exists in the target scope, upload a new version of it instead of returning 409 already_exists. The skill keeps its ID. Uploading a byte-identical package changes nothing.',
			),
	}),
	'tasks.confirmAction': z.strictObject({
		task_id: id.describe(
			"The unique identifier of the task with a pending action. Supports the shortcut agent-default-main_task for the IM agent's main task.",
		),
		event_id: id.describe(
			'The waiting_for_event_id value from the status_update event that triggered the confirmation request. This identifies which specific action to confirm. For an Addon interaction card, use addon_interaction.event_id.',
		),
		input: map
			.optional()
			.describe(
				'Optional input data for the pending action. Build it according to status_update.confirm_input_schema. For simple confirmations, input can be omitted. For an Addon interaction card, pass an MCP ElicitResult: { "action": "accept", "content": { ... } } with content matching elicitation.requestedSchema, or { "action": "decline" } / { "action": "cancel" }.',
			),
	}),
	'tasks.create': z.strictObject({
		message: messageInput.describe(
			'The message to start the task with. Contains the prompt text, optional file attachments, and connector/skill configuration.',
		),
		website: z
			.looseObject({
				id: id.describe(
					'Website ID: the same website_id that the website. endpoints use, as returned by websites.getStatus or websites.publish. Must not have surrounding whitespace. An OAuth client with only the create_task scope can use only websites whose source task it created.',
				),
			})
			.optional()
			.describe(
				'Optional. An existing website for the new task to edit: the same as attaching the website in the Manus app. message.content must also contain a non-empty text instruction; a hidden text part also counts. Only web websites owned by the authorized user are accepted; mobile apps and games are not. Only tasks.create has this field: follow-up messages through tasks.sendMessage only need the instruction.',
			),
		project_id: id
			.optional()
			.describe(
				"Project ID to associate this task with. The project's instruction will be automatically applied. Use projects.list to get available project IDs.",
			),
		locale: z
			.string()
			.optional()
			.describe(
				'Locale for the task output language (e.g., "en", "zh-CN", "ja"). Defaults to the user\'s account locale setting.',
			),
		interactive_mode: z
			.boolean()
			.optional()
			.describe(
				'When enabled, the agent may pause and ask follow-up questions if the input is insufficient. When disabled (default), the agent proceeds with best-effort execution without asking.',
			),
		hide_in_task_list: z
			.boolean()
			.optional()
			.describe(
				'When true, the task does not appear in the Manus webapp task list. It remains accessible through the task_url in the response.',
			),
		share_visibility: z
			.enum(['private', 'team', 'public'])
			.optional()
			.describe(
				'Who can view the task. - private (default), only the task creator. - team, all team members. - public, anyone with the share_url, without authentication.',
			),
		agent_profile: z
			.string()
			.optional()
			.describe(
				'Agent profile to use for the task. Use the stable values standard (default), lite, max, or flex. For max, you can also choose a thinking level with max-medium, max-high, max-extra, or max-ultra (deepest reasoning, slowest, and highest credit usage); plain max uses the default Max thinking level, currently equivalent to max-extra.',
			),
		title: z
			.string()
			.optional()
			.describe(
				'Custom title for the task. If not provided, a title is generated from the input message. If generation times out, task_title is the placeholder generating title...; fetch tasks.get later for the updated title.',
			),
		async_title: z
			.boolean()
			.optional()
			.describe(
				'When true and title is omitted, the task is created without waiting for title generation. task_title is the placeholder generating title... until the title is ready; fetch tasks.get later for the updated title. Ignored when title is provided.',
			),
		structured_output_schema: map
			.optional()
			.describe(
				'JSON Schema for structured output extraction. When provided, the agent runs normally, then a post-processing step extracts a result conforming to your schema. The schema must follow the Structured Output subset of JSON Schema: all object properties must be listed in required, and additionalProperties must be false.',
			),
		clear_connectors: z
			.boolean()
			.optional()
			.describe(
				"Clears the connector selection for the new task. The task starts without connectors; the project's default connectors and your default connectors are not loaded. Cannot be combined with a non-empty message.connectors. Other task features may still provide tools.",
			),
		execution_environment: z
			.looseObject({
				kind: z
					.enum(['device', 'sandbox'])
					.optional()
					.describe(
						'device runs on device_id; sandbox runs in a Manus cloud sandbox. If omitted, device is used when device_id is set, otherwise sandbox.',
					),
				device_id: id
					.optional()
					.describe('ID of the device to run on, from devices.list.'),
				working_directory: z
					.string()
					.optional()
					.describe(
						"Absolute path on the device where the task works. - cloud_computer: usually omit it to use the default workspace. A path you pass must be inside that workspace. - desktop: must be exactly the path of one of the device's folders from devices.list, unchanged (no trailing /, no subfolder). To use another folder, the user must first add it in Manus Desktop. If omitted, Manus Desktop picks a workspace automatically.",
					),
				worktree: z
					.boolean()
					.optional()
					.describe(
						'Only for desktop. When true, the task runs in its own Git worktree created from working_directory, which must be the root of a Git repository.',
					),
			})
			.optional()
			.describe(
				"Optional. Where the task runs. Omit it to run in a Manus cloud sandbox, as before. To run on one of the user's cloud computers or Manus Desktop devices, set device_id to a device from devices.list. Follow-up messages through tasks.sendMessage keep running in the same environment. Only API Keys and Trusted clients can run tasks on a device. Trusted clients can run tasks on cloud computers only.",
			),
	}),
	'tasks.delete': z.strictObject({
		task_id: id.describe(
			'The unique identifier of the task to delete. Agent-related tasks cannot be deleted.',
		),
	}),
	'tasks.get': z.strictObject({
		task_id: id.describe(
			"The unique identifier of the task to retrieve. Supports the shortcut agent-default-main_task for the IM agent's main task.",
		),
	}),
	'tasks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of tasks to return per page. Default: 20, Max: 100.'),
		cursor: z
			.string()
			.optional()
			.describe(
				"Pagination cursor from the previous response's next_cursor field. Omit for the first page.",
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Sort direction by creation time. "desc" (default) returns newest first, "asc" returns oldest first. With sort=last_activity, only desc is supported.',
			),
		scope: z
			.enum(['all', 'agent_subtask', 'project', 'standard'])
			.optional()
			.describe(
				'Filter by task type. - all (default), all tasks. - standard, regular tasks. - project, tasks in a project. Requires project_id. - agent_subtask, subtasks created by an agent. Requires agent_id.',
			),
		agent_id: id
			.optional()
			.describe(
				'Filter tasks by agent. Required when scope="agent_subtask". Supports the shortcut agent-default for the IM agent. Use agents.list to get available agent IDs.',
			),
		project_id: id
			.optional()
			.describe(
				'Filter tasks by project. Required when scope="project". Use projects.list to get available project IDs.',
			),
		oauth_client_id: id
			.optional()
			.describe(
				'Return only tasks created by this Open App. Mutually exclusive with api_key_id; passing both returns invalid_argument. Unknown IDs return an empty list. - API Key or Trusted client: any client ID. - Standard OAuth client: any client ID with manage_all_tasks; its own client ID only with create_task, and another ID returns permission_denied.',
			),
		api_key_id: id
			.optional()
			.describe(
				'Return only tasks created by this API key. Mutually exclusive with oauth_client_id; passing both returns invalid_argument. Unknown IDs return an empty list. - API Key or Trusted client: any key ID. - Standard OAuth client: any key ID with manage_all_tasks; not available with create_task only, which returns permission_denied.',
			),
		include_deleted: z
			.boolean()
			.optional()
			.describe(
				'Include deleted tasks in the results. Default: false. When true, deleted tasks are returned in the same order and pages as other tasks, with status: "deleted" and deleted_at. All other filters and the same task visibility rules still apply. A deleted task contains only id, status, created_at, updated_at, deleted_at, task_type, and task_url.',
			),
		is_archived: z
			.boolean()
			.optional()
			.describe(
				'Filter by archive state. true returns only archived tasks; false returns only tasks that are not archived. With sort=last_activity, omitting it returns only tasks that are not archived, like the Manus task list; with sort=created_at (the default), omitting it returns both. With include_deleted=true, deleted tasks are filtered by their archive state before deletion.',
			),
		sort: z
			.enum(['created_at', 'last_activity'])
			.optional()
			.describe(
				"Sort order and visibility scope. - created_at (default), only tasks created by the caller, ordered by creation time. - last_activity, every task the caller's user can see in Manus (own, shared with them, and colleagues' tasks in full-access Projects), newest activity first. Only order=desc is supported, and agent_subtask scope, oauth_client_id, api_key_id and include_deleted are not supported.",
			),
		owner_ids: z
			.array(id)
			.optional()
			.describe(
				'Only tasks started by these user IDs (the owner.id of a task). Requires sort=last_activity.',
			),
		owned_only: z
			.boolean()
			.optional()
			.describe(
				"true returns only tasks started by the caller's user. Cannot be combined with keyword. Requires sort=last_activity.",
			),
		participant_id: id
			.optional()
			.describe(
				'Only tasks this user takes part in. Requires sort=last_activity.',
			),
		keyword: z
			.string()
			.optional()
			.describe(
				'Search task titles and content, like the search box in Manus; with scope=project, only titles are searched. Cannot be combined with owned_only. Without scope=project this is a global search that only combines with is_archived; adding owner_ids, participant_id, status, is_favorite, is_shared or scope=standard returns an invalid-argument error. Requires sort=last_activity.',
			),
		status: z
			.array(z.enum(['waiting', 'running', 'stopped', 'error']))
			.optional()
			.describe(
				'Only tasks in these states. waiting also includes tasks that were just created. Requires sort=last_activity.',
			),
		is_favorite: z
			.boolean()
			.optional()
			.describe(
				"true returns only the caller's favorite tasks. Requires sort=last_activity.",
			),
		is_shared: z
			.boolean()
			.optional()
			.describe('true returns only shared tasks. Requires sort=last_activity.'),
	}),
	'tasks.listMessages': z.strictObject({
		task_id: id.describe(
			"The unique identifier of the task to list messages for. Supports the shortcut agent-default-main_task for the IM agent's main task.",
		),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of messages to return per page. Default: 50, Range: 1-200.',
			),
		cursor: z
			.string()
			.optional()
			.describe(
				"Pagination cursor from the previous response's next_cursor field. Omit for the first page.",
			),
		start_event_id: id
			.optional()
			.describe(
				'Start at this event, inclusive. Use a value from messages[].id. Cannot be combined with cursor. The response may still include next_cursor for following pages. If the ID appears only in verbose=true responses, use verbose=true or the event is not found.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Sort direction by timestamp. - desc (default): newest first. - asc: oldest first.',
			),
		verbose: z
			.boolean()
			.optional()
			.describe(
				'Include detailed events. - false (default), user_message, assistant_message, error_message, status_update, and user_stop only. - true, also tool_used (tools the agent invoked), plan_update (plan snapshots), new_plan_step (step additions), and explanation (agent reasoning).',
			),
		slides_format: z
			.enum(['html', 'pptx'])
			.optional()
			.describe(
				'Format of slides attachments in the response. - html (default), raw HTML slides. - pptx, slides converted to PowerPoint.',
			),
		markdown_format: z
			.enum(['markdown', 'pdf', 'docx'])
			.optional()
			.describe(
				'Format of Markdown attachments in assistant_message.attachments. An attachment is treated as Markdown when its filename ends in .md or .markdown, or its content_type contains markdown. - markdown (default), the original Markdown file. - pdf, Markdown converted to PDF. - docx, Markdown converted to Word. Only url changes: filename, content_type, file_uid, and version_uid still describe the source Markdown file.',
			),
		include_cover: z
			.boolean()
			.optional()
			.describe(
				'Include cover images for assistant_message.attachments. - false (default), attachments carry no cover fields. - true, each attachment carries cover_image_status, and cover_image when the cover is ready. Both are omitted when the cover lookup fails for a response. Covers exist for Manus Slides (first slide), PDF (first page), and spreadsheets xls, xlsx, csv, ods (first sheet).',
			),
	}),
	'tasks.sendMessage': z.strictObject({
		task_id: id.describe(
			"The unique identifier of the task to send the message to. Supports the shortcut agent-default-main_task for the IM agent's main task.",
		),
		message: messageInput.describe(
			"The follow-up message. Supports the same content formats as tasks.create (plain text or multi-part with files). A non-empty message.connectors replaces the task's connector selection; omitting it or passing an empty array keeps the task's current selection. To clear the selection, use the top-level clear_connectors field.",
		),
		agent_profile: z
			.string()
			.optional()
			.describe(
				'Agent profile override for this turn and subsequent turns. Use the stable values standard, lite, max, or flex, or a Max thinking level: max-medium, max-high, max-extra, or max-ultra. The thinking level also applies to subsequent turns; plain max keeps the level the task already uses; a task that has never selected a level uses the default, currently equivalent to max-extra.',
			),
		structured_output_schema: map
			.optional()
			.describe(
				'JSON Schema for structured output extraction, armed for the next time this task finishes (stop_reason: finish). - A new schema replaces any previous one. - Omitted: the current schema state is unchanged; an armed schema is not cleared.',
			),
		clear_connectors: z
			.boolean()
			.optional()
			.describe(
				"Clears the task's connector selection for this and subsequent turns. Cannot be combined with a non-empty message.connectors. Other task features may still provide tools.",
			),
		delivery_mode: z
			.enum(['interrupt', 'steer', 'queue'])
			.optional()
			.describe(
				'How the message reaches the task while it is running. - interrupt, stops the current turn and starts a new turn with this message. - steer, keeps the current turn running and hands this message to the agent at its next step, for example a progress report or an approval relayed from another task.',
			),
	}),
	'tasks.stop': z.strictObject({
		task_id: id.describe(
			"The unique identifier of the running task to stop. Supports the shortcut agent-default-main_task for the IM agent's main task.",
		),
	}),
	'tasks.update': z
		.strictObject({
			task_id: id.describe(
				"The unique identifier of the task to update. Supports the shortcut agent-default-main_task for the IM agent's main task.",
			),
			title: z
				.string()
				.optional()
				.describe('New title for the task. Replaces the auto-generated title.'),
			enable_visible_in_task_list: z
				.boolean()
				.optional()
				.describe(
					'When true, the task appears in the Manus webapp task list. When false, hides the task from the list (still accessible via direct URL).',
				),
			is_archived: z
				.boolean()
				.optional()
				.describe(
					'Set true to archive the task or false to unarchive it. This is the same archive state as in the Manus webapp, where archived tasks move from the task list to the archived tasks list. Only the task owner can change it. Agent main tasks and agent subtasks cannot be archived and return invalid_argument.',
				),
		})
		.refine(
			(value) =>
				value.title !== undefined ||
				value.enable_visible_in_task_list !== undefined ||
				value.is_archived !== undefined,
			'Give at least one value to change',
		),
	'tasks.setVisibility': z.strictObject({
		task_id: id.describe(
			"The unique identifier of the task to update. Supports the shortcut agent-default-main_task for the IM agent's main task.",
		),
		share_visibility: z
			.enum(['private', 'team', 'public'])
			.describe(
				'Controls who can view the task. "private", only the task creator can view. "team", all team members can view. "public", anyone with the share_url can view.',
			),
	}),
	'usage.getCredits': z.strictObject({}),
	'usage.list': z.strictObject({
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return per page. Default: 20, Max: 100.'),
		cursor: z
			.string()
			.optional()
			.describe(
				"Pagination cursor from the previous response's next_cursor field. Omit for the first page.",
			),
	}),
	'usage.listTeamMembers': z.strictObject({
		limit: z
			.number()
			.int()
			.optional()
			.describe('Number of records to return per page. Default: 20, Max: 100.'),
		cursor: z
			.string()
			.optional()
			.describe(
				"Pagination cursor from the previous response's next_cursor field. Omit for the first page.",
			),
		start_date: z
			.number()
			.int()
			.optional()
			.describe('Filter start time as a Unix timestamp in seconds.'),
		end_date: z
			.number()
			.int()
			.optional()
			.describe('Filter end time as a Unix timestamp in seconds.'),
		sort_by: z
			.enum(['task_count', 'credits'])
			.optional()
			.describe('Field to sort by. Default: task_count.'),
		is_asc: z
			.boolean()
			.optional()
			.describe('Sort in ascending order. Default: false (descending).'),
	}),
	'usage.listTeamDays': z.strictObject({
		start_date: z
			.number()
			.int()
			.optional()
			.describe('Filter start time as a Unix timestamp in seconds.'),
		end_date: z
			.number()
			.int()
			.optional()
			.describe('Filter end time as a Unix timestamp in seconds.'),
	}),
	'account.getUser': z.strictObject({}),
	'webhooks.create': z.strictObject({
		url: z
			.string()
			.describe(
				'The HTTPS endpoint URL that will receive POST webhook notifications. Must be publicly accessible and return a 2xx status code.',
			),
	}),
	'webhooks.delete': z.strictObject({
		webhook_id: id.describe('The unique identifier of the webhook to delete.'),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.getPublicKey': z.strictObject({}),
	'websites.listCheckpoints': z
		.strictObject({
			task_id: id
				.optional()
				.describe(
					'Session UID. Mutually exclusive with website_id: exactly one must be provided. The session must contain exactly one website.',
				),
			website_id: id
				.optional()
				.describe(
					'Unique website ID. Mutually exclusive with task_id: exactly one must be provided. Obtain from the response of websites.getStatus or websites.publish.',
				),
		})
		.refine(
			(value) =>
				(value.task_id === undefined) !== (value.website_id === undefined),
			'Give either task_id or website_id',
		),
	'websites.publish': z
		.strictObject({
			task_id: id
				.optional()
				.describe(
					'Session UID. Mutually exclusive with website_id: exactly one must be provided.',
				),
			website_id: id
				.optional()
				.describe(
					'Unique website ID. Mutually exclusive with task_id: exactly one must be provided.',
				),
			visibility: z
				.enum(['public', 'team', 'private'])
				.optional()
				.describe(
					"Who can access the published site. Replaces the site's current visibility. - public (default), anyone. An empty string also means public. - team, current team members only. Requires a team account. - private, owner and invited collaborators only. Sites may cap the maximum allowed visibility; requests above the cap return 403 permission_denied.",
				),
		})
		.refine(
			(value) =>
				(value.task_id === undefined) !== (value.website_id === undefined),
			'Give either task_id or website_id',
		),
	'websites.getStatus': z
		.strictObject({
			task_id: id
				.optional()
				.describe(
					'Session UID. Mutually exclusive with website_id: exactly one must be provided. The session must contain exactly one website.',
				),
			website_id: id
				.optional()
				.describe(
					'Unique website ID. Mutually exclusive with task_id: exactly one must be provided. Obtain from the response of websites.getStatus or websites.publish.',
				),
		})
		.refine(
			(value) =>
				(value.task_id === undefined) !== (value.website_id === undefined),
			'Give either task_id or website_id',
		),
	'websites.update': z
		.strictObject({
			task_id: id
				.optional()
				.describe(
					'Session UID. Mutually exclusive with website_id: exactly one must be provided.',
				),
			website_id: id
				.optional()
				.describe(
					'Unique website ID. Mutually exclusive with task_id: exactly one must be provided.',
				),
			title: z
				.string()
				.optional()
				.describe(
					'New title for the website. Omit to leave unchanged; an empty string is invalid.',
				),
			visibility: z
				.enum(['public', 'team', 'private'])
				.optional()
				.describe(
					'New visibility. Omit to leave unchanged; an empty string is invalid. - public, anyone. - team, current team members only. Requires a team account. - private, owner and invited collaborators only. The same visibility caps as websites.publish apply.',
				),
			auto_publish: z
				.boolean()
				.optional()
				.describe(
					"Optional. Enable or disable automatic publishing for new checkpoints. Automatic publishing preserves the website's current visibility. Omit to leave unchanged; changing this setting does not publish existing checkpoints or cancel an in-flight deployment.",
				),
		})
		.refine(
			(value) =>
				(value.task_id === undefined) !== (value.website_id === undefined),
			'Give either task_id or website_id',
		),
};

export const manusEndpointOutputSchemas = {
	'agents.get': z.looseObject({ agent: agentReply }),
	'agents.list': z.looseObject({ data: z.array(agentReply) }),
	'agents.update': z.looseObject({ agent: agentReply }),
	'artifacts.list': z.looseObject({
		data: z.array(artifactReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'browsers.listOnline': z.looseObject({ data: z.array(browserClientReply) }),
	'connectors.list': z.looseObject({ data: z.array(connectorInfoReply) }),
	'devices.list': z.looseObject({
		data: z.array(deviceReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'files.delete': z.looseObject({ ok: z.literal(true) }),
	'files.get': z.looseObject({
		file: fileDetailReply,
		download_url: text.nullish(),
		download_expires_at: text.nullish(),
	}),
	'files.upload': z.looseObject({ file: fileReply }),
	'projects.addFile': z.looseObject({ file: projectFileReply }),
	'projects.create': z.looseObject({ project: projectReply }),
	'projects.removeFile': z.looseObject({ ok: z.literal(true) }),
	'projects.get': z.looseObject({ project: projectReply }),
	'projects.list': z.looseObject({ data: z.array(projectReply) }),
	'projects.listFiles': z.looseObject({
		data: z.array(projectFileReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'projects.update': z.looseObject({ project: projectReply }),
	'projects.setDefaults': z.looseObject({ project: projectReply }),
	'skills.get': z.looseObject({
		skill: skillReply,
		download_info: z
			.looseObject({
				download_url: text.nullish(),
				filename: text.nullish(),
				expires_at: text.nullish(),
			})
			.nullish(),
	}),
	'skills.list': z.looseObject({ data: z.array(skillReply) }),
	'skills.upload': z.looseObject({
		skill: skillReply,
		created: flag.nullish(),
	}),
	'tasks.confirmAction': z.looseObject({
		task_id: id.nullish(),
		confirmed: flag,
	}),
	'tasks.create': z.looseObject({
		task_id: id,
		task_title: text.nullish(),
		task_url: text.nullish(),
		share_url: text.nullish(),
		share_visibility: text.nullish(),
	}),
	'tasks.delete': z.looseObject({ id: id.nullish(), deleted: flag }),
	'tasks.get': z.looseObject({ task: taskReply }),
	'tasks.list': z.looseObject({
		data: z.array(taskReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'tasks.listMessages': z.looseObject({
		task_id: id.nullish(),
		messages: z.array(taskEventReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'tasks.sendMessage': z.looseObject({
		task_id: id,
		delivery_mode: text.nullish(),
		status: text.nullish(),
	}),
	'tasks.stop': z.looseObject({ ok: z.literal(true) }),
	'tasks.update': z.looseObject({
		task_id: id,
		task_title: text.nullish(),
		task_url: text.nullish(),
		share_url: text.nullish(),
		share_visibility: text.nullish(),
	}),
	'tasks.setVisibility': z.looseObject({
		task_id: id,
		task_title: text.nullish(),
		task_url: text.nullish(),
		share_url: text.nullish(),
		share_visibility: text.nullish(),
	}),
	'usage.getCredits': z.looseObject({
		total_credits: count,
		free_credits: count.nullish(),
		periodic_credits: count.nullish(),
		addon_credits: count.nullish(),
		pro_monthly_credits: count.nullish(),
		event_credits: count.nullish(),
		refresh_credits: count.nullish(),
		max_refresh_credits: count.nullish(),
		next_refresh_time: text.nullish(),
		refresh_interval: text.nullish(),
		current_period_end: text.nullish(),
	}),
	'usage.list': z.looseObject({
		data: z.array(usageRecordReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'usage.listTeamMembers': z.looseObject({
		data: z.array(teamUsageLogReply),
		has_more: flag.nullish(),
		next_cursor: text.nullish(),
	}),
	'usage.listTeamDays': z.looseObject({ data: z.array(dailyStatisticReply) }),
	'account.getUser': z.looseObject({
		message: text.nullish(),
		user_id: id,
		name: text.nullish(),
		email: text.nullish(),
		avatar_url: text.nullish(),
	}),
	'webhooks.create': z.looseObject({ webhook: webhookReply }),
	'webhooks.delete': z.looseObject({ ok: z.literal(true) }),
	'webhooks.list': z.looseObject({ data: z.array(webhookReply) }),
	'webhooks.getPublicKey': z.looseObject({
		public_key: text,
		algorithm: text.nullish(),
	}),
	'websites.listCheckpoints': z.looseObject({
		website_id: id.nullish(),
		title: text.nullish(),
		data: z.array(websiteCheckpointReply),
		published_version_id: id.nullish(),
	}),
	'websites.publish': z.looseObject({
		website_id: id,
		title: text.nullish(),
		version_id: id.nullish(),
	}),
	'websites.getStatus': z.looseObject({
		website_id: id,
		title: text.nullish(),
		publish_status: text.nullish(),
		site_urls: z.array(text).nullish(),
		version_id: id.nullish(),
		screenshot_url: text.nullish(),
		status_updated_at: count.nullish(),
		visibility: text.nullish(),
		auto_publish: flag.nullish(),
		preview_url: text.nullish(),
		sandbox_status: text.nullish(),
	}),
	'websites.update': map,
};
