import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|^\s|\s$|[\\/%?#\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Ids look like 85e3bffc-da09-4730-9425-f0d7ddd09fd2. */
const uuid = z.guid('Give the id as the list operations show it');
/** What is inside a flow. Components differ, so the server checks them. */
const graph = z.looseObject({ nodes: z.array(map), edges: z.array(map) });

export const langflowEndpointInputSchemas = {
	'connections.list': z.strictObject({
		provider: z
			.string()
			.min(1)
			.optional()
			.describe('Only this app, such as slack or google'),
	}),
	'connections.checkHealth': z.strictObject({
		connection_id: segment.describe('Account, from connections.list'),
	}),
	'connections.delete': z.strictObject({
		connection_id: segment.describe('Account, from connections.list'),
	}),
	'server.getVersion': z.strictObject({}),
	'flows.list': z.strictObject({
		folder_id: uuid
			.optional()
			.describe('Only flows of this project, from projects.list'),
		flow_type: z
			.enum(['workflow', 'agent'])
			.optional()
			.describe('Only flows of this type'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'flows.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Name. When there is one with it, a number is added'),
		description: z.string().min(1).optional().describe('What it does'),
		data: graph
			.describe(
				'The flow itself, from data in flows.export. Empty lists of nodes and edges make an empty flow',
			)
			.describe(
				'The flow itself, from data in flows.export. Empty lists make an empty flow',
			),
		folder_id: uuid
			.optional()
			.describe(
				'Project to put it in, from projects.list. Left out, the default one',
			),
		endpoint_name: z
			.string()
			.regex(/^[A-Za-z0-9_-]+$/, 'Use letters, digits, _ and -')
			.optional()
			.describe(
				'Short name for its address. When it is taken, a number is added',
			),
		tags: z.array(z.string().min(1)).min(1).optional().describe('Tags'),
	}),
	'flows.get': z.strictObject({
		flow_id: segment.describe('Flow, from flows.list'),
	}),
	'flows.update': z
		.strictObject({
			flow_id: segment.describe('Flow, from flows.list'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('New name, which none of your flows has'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
			folder_id: uuid
				.optional()
				.describe('Project to move it to, from projects.list'),
			endpoint_name: z
				.string()
				.regex(/^[A-Za-z0-9_-]+$/, 'Use letters, digits, _ and -')
				.nullable()
				.optional()
				.describe(
					'New short name for its address, which apps may be using. null takes it away',
				),
			locked: z
				.boolean()
				.optional()
				.describe('true stops changes to the flow in the editor and here'),
		})
		.refine(
			({ flow_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'flows.updateComponent': z.strictObject({
		flow_id: segment.describe('Flow, from flows.list'),
		component_id: z.string().min(1).describe('Component, from flows.get'),
		values: z
			.record(z.string(), open)
			.describe(
				'Settings to change, by the names in flows.get, with their new values. Keys, passwords, global variables, logins inside an address, code and MCP servers cannot be set here. A new address for a model or service gets the key stored beside it',
			),
	}),
	'flows.setAccess': z.strictObject({
		flow_id: segment.describe('Flow, from flows.list'),
		access_type: z
			.enum(['PRIVATE', 'PUBLIC'])
			.describe(
				'PUBLIC lets anyone with the link chat with the flow without signing in, on your cost. PRIVATE takes that back',
			),
	}),
	'flows.setMcp': z.strictObject({
		flow_id: segment.describe('Flow, from flows.list'),
		mcp_enabled: z
			.boolean()
			.describe(
				'true offers the flow as a tool to the MCP clients of its project, false takes it away',
			),
		action_name: z
			.string()
			.regex(/^[a-z0-9_]+$/, 'Use small letters, digits and _')
			.optional()
			.describe('Name of the tool'),
		action_description: z
			.string()
			.min(1)
			.optional()
			.describe('What the tool does, for the model that picks it'),
	}),
	'flows.delete': z.strictObject({
		flow_id: segment.describe('Flow, from flows.list'),
	}),
	'flows.export': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
	}),
	'users.list': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out at the start'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to give. Left out, 10'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name'),
	}),
	'users.create': z.strictObject({
		username: z
			.string()
			.min(1)
			.describe('Name to sign in with, which nobody else has'),
		password: z
			.string()
			.min(12, 'Use at least 12 characters')
			.describe('First password, which you choose. No reply shows it'),
	}),
	'account.get': z.strictObject({}),
	'users.get': z.strictObject({
		user_id: segment.describe('Person, from users.list'),
	}),
	'users.update': z
		.strictObject({
			user_id: segment.describe('Person, from users.list'),
			username: z
				.string()
				.min(1)
				.optional()
				.describe('New name to sign in with, which nobody else has'),
			is_active: z
				.boolean()
				.optional()
				.describe(
					'false locks the person out and stops their keys, true lets them in',
				),
		})
		.refine(
			({ user_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.setSuperuser': z.strictObject({
		user_id: segment.describe('Person, from users.list'),
		is_superuser: z
			.boolean()
			.describe(
				'true gives control over the whole server, false takes it away',
			),
	}),
	'users.delete': z.strictObject({
		user_id: segment.describe('Person, from users.list'),
	}),
	'flows.listBuilds': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
	}),
	'flows.deleteBuilds': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
	}),
	'sessions.list': z.strictObject({
		flow_id: uuid.optional().describe('Flow, from flows.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to give. Left out, the newest 100. offset leads on'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out at the start'),
	}),
	'messages.list': z.strictObject({
		flow_id: uuid.optional().describe('Flow, from flows.list'),
		session_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this chat, from sessions.list'),
		sender: z
			.enum(['User', 'Machine'])
			.optional()
			.describe(
				'User gives what people wrote, Machine what the flows answered',
			),
		order_by: z
			.enum(['timestamp', 'sender', 'sender_name', 'session_id'])
			.optional()
			.describe('What to sort by. Left out, the time'),
		order: z.enum(['ASC', 'DESC']).optional().describe('Left out, ASC'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records to give. Left out, the newest 100. offset leads on'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out at the start'),
	}),
	'messages.delete': z.strictObject({
		message_ids: z.array(uuid).min(1).describe('Messages, from messages.list'),
	}),
	'messages.update': z.strictObject({
		message_id: segment.describe('Message, from messages.list'),
		text: z.string().min(1).describe('New text'),
	}),
	'sessions.rename': z.strictObject({
		old_session_id: segment.describe('Chat, from sessions.list'),
		new_session_id: z
			.string()
			.regex(
				/^(?!\.{1,2}$|\s)[^\\/%?#\u0000-\u001f\u007f]*[^\s\\/%?#\u0000-\u001f\u007f]$/,
				'Give a text without / \\ % ? #, and no space at either end',
			)
			.describe('Its new session'),
	}),
	'sessions.delete': z.strictObject({
		session_id: segment.describe('Only this chat, from sessions.list'),
	}),
	'flows.listTransactions': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'traces.list': z.strictObject({
		flow_id: uuid.optional().describe('Flow, from flows.list'),
		session_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this chat, from sessions.list'),
		status: z
			.enum(['unset', 'ok', 'error'])
			.optional()
			.describe('Only runs that ended this way. unset is still running'),
		query: z
			.string()
			.min(1)
			.optional()
			.describe('Only runs with this text in the name or session'),
		start_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only runs that began at this time or later'),
		end_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only runs that began before this time'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'traces.deleteAll': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
	}),
	'traces.get': z.strictObject({
		trace_id: segment.describe('Run, from traces.list'),
	}),
	'traces.delete': z.strictObject({
		trace_id: segment.describe('Run, from traces.list'),
	}),
	'projects.list': z.strictObject({}),
	'projects.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Name. When there is one with it, a number is added'),
		description: z.string().min(1).optional().describe('What it is for'),
	}),
	'projects.get': z.strictObject({
		project_id: segment.describe('Project, from projects.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page. Left out, 50'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name'),
	}),
	'projects.update': z
		.strictObject({
			project_id: segment.describe('Project, from projects.list'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('New name, which none of your projects has'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
		})
		.refine(
			({ project_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'projects.delete': z.strictObject({
		project_id: segment.describe('Project, from projects.list'),
	}),
	'projects.export': z.strictObject({
		project_id: segment.describe('Project, from projects.list'),
	}),
	'projects.import': z.strictObject({
		file: FileInputSchema.describe(
			'A project file from projects.export, by link or in base64. Its JSON form, with folder_name and flows, also goes in as a file',
		),
		keep_sharing: z
			.boolean()
			.optional()
			.describe(
				'true lets flows of the file be public at once, or tools for MCP clients, agents for others and open to webhooks, as the file says. They can then run at your cost',
			),
	}),
	'triggers.list': z.strictObject({
		flow_id: uuid.optional().describe('Flow, from flows.list'),
		state: z
			.enum([
				'pending',
				'active',
				'paused',
				'expired',
				'needs_reconnect',
				'error',
				'dead',
			])
			.optional()
			.describe('Only triggers in this state'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to give. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out at the start'),
	}),
	'triggers.createSchedule': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		name: z.string().min(1).describe('Name'),
		config: z
			.strictObject({
				cron: z
					.string()
					.regex(/^(\S+\s+){4}\S+$/, 'Write five fields, such as 0 8 * * 1-5')
					.optional()
					.describe('When to run, as a cron line of five fields'),
				interval_minutes: z
					.number()
					.int()
					.min(1)
					.max(44640)
					.optional()
					.describe('Minutes between two runs'),
				run_at: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
						'Write local time without a zone, such as 2027-01-15T10:00',
					)
					.optional()
					.describe('One single run, at this local time'),
				timezone: z.string().min(1).describe('Time zone for cron and run_at'),
				catchup_policy: z
					.enum(['coalesce', 'skip'])
					.optional()
					.describe(
						'What to do with runs missed while the server was down: coalesce makes one run of them, skip none. Left out, coalesce',
					),
			})
			.describe('When to run. Give one of cron, interval_minutes and run_at'),
		state: z
			.enum(['paused', 'active'])
			.describe('active starts right away, paused waits for triggers.enable'),
		max_attempts: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('Tries for one run before it counts as failed. Left out, 5'),
	}),
	'triggers.get': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
	}),
	'triggers.updateSchedule': z
		.strictObject({
			trigger_id: segment.describe('Trigger, from triggers.list'),
			name: z.string().min(1).optional().describe('New name'),
			config: z
				.strictObject({
					cron: z
						.string()
						.regex(/^(\S+\s+){4}\S+$/, 'Write five fields, such as 0 8 * * 1-5')
						.optional()
						.describe('When to run, as a cron line of five fields'),
					interval_minutes: z
						.number()
						.int()
						.min(1)
						.max(44640)
						.optional()
						.describe('Minutes between two runs'),
					run_at: z
						.string()
						.regex(
							/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
							'Write local time without a zone, such as 2027-01-15T10:00',
						)
						.optional()
						.describe('One single run, at this local time'),
					timezone: z.string().min(1).describe('Time zone for cron and run_at'),
					catchup_policy: z
						.enum(['coalesce', 'skip'])
						.optional()
						.describe(
							'What to do with runs missed while the server was down: coalesce makes one run of them, skip none. Left out, coalesce',
						),
				})
				.optional()
				.describe(
					'New times, in place of the old ones. Give one of cron, interval_minutes and run_at',
				),
			max_attempts: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('Tries for one run before it counts as failed'),
		})
		.refine(
			({ trigger_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'triggers.delete': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
	}),
	'triggers.enable': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
	}),
	'triggers.disable': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
	}),
	'triggers.listEvents': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to give. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Records to leave out at the start'),
		filter: z
			.enum(['failed', 'skipped', 'replays', 'tests'])
			.optional()
			.describe('Only failed or skipped events, only replays, or only tests'),
	}),
	'triggers.replay': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
		event_id: uuid.describe('Event to run again, from triggers.listEvents'),
	}),
	'triggers.test': z.strictObject({
		trigger_id: segment.describe('Trigger, from triggers.list'),
		payload: z
			.record(z.string(), open)
			.optional()
			.describe('Data to hand to the flow, as the real event would'),
	}),
	'datasets.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'datasets.create': z.strictObject({
		name: z.string().min(1).describe('Name, which no other dataset has'),
		description: z.string().min(1).optional().describe('What it is for'),
	}),
	'datasets.get': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'datasets.update': z
		.strictObject({
			dataset_id: segment.describe('Dataset, from datasets.list'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('New name, which no other dataset has'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
		})
		.refine(
			({ dataset_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'datasets.delete': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'datasets.duplicate': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'datasets.listItems': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this text in the name'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'datasets.addItems': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		items: z
			.array(
				z.strictObject({
					input: z.string().min(1).describe('What to say to the flow'),
					expected_output: z
						.string()
						.min(1)
						.optional()
						.describe('A good answer, for the scorers that compare'),
				}),
			)
			.min(1)
			.describe('Items to add'),
	}),
	'datasets.updateItem': z
		.strictObject({
			dataset_id: segment.describe('Dataset, from datasets.list'),
			item_id: segment.describe('Item, from datasets.listItems'),
			input: z.string().min(1).optional().describe('New question'),
			expected_output: z.string().min(1).optional().describe('New good answer'),
			clear_expected_output: z
				.boolean()
				.optional()
				.describe('true takes the good answer away'),
		})
		.refine(
			({ dataset_id: _d, item_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.clear_expected_output || value.expected_output === undefined,
			'Give expected_output or clear_expected_output, not both',
		),
	'datasets.deleteItems': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		ids: z.array(uuid).min(1).describe('Items, from datasets.listItems'),
	}),
	'datasets.previewImport': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		file: FileInputSchema.describe('A CSV file with a header line'),
	}),
	'datasets.importCsv': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		file: FileInputSchema.describe('A CSV file with a header line'),
		input_column: z.string().min(1).describe('Column with the question'),
		expected_column: z
			.string()
			.min(1)
			.optional()
			.describe('Column with the good answer'),
	}),
	'datasets.exportCsv': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'evaluations.list': z.strictObject({
		project_id: uuid.optional().describe('Project, from projects.list'),
		flow_id: uuid.optional().describe('Flow, from flows.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'evaluations.create': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		dataset_id: uuid.describe('Dataset, from datasets.list'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Name. Left out, one is made from the flow'),
		scorers: z
			.array(
				z.strictObject({
					type: z
						.enum(['exact_match', 'contains', 'similarity', 'llm_judge'])
						.describe(
							'exact_match: the same text. contains: the answer contains the expected text. similarity: how alike they are. llm_judge: a model decides, which costs money',
						),
					name: z
						.string()
						.max(64)
						.regex(
							/^[A-Za-z0-9 _.-]+$/,
							'Use letters, digits, spaces and _ . -',
						)
						.describe('Name to show in the results'),
					weight: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('How much it counts beside the others. Left out, 1'),
					config: z
						.record(z.string(), open)
						.optional()
						.describe(
							'Settings of the scorer. llm_judge needs model, as evaluations.check shows it, and takes a rubric text',
						),
				}),
			)
			.min(1)
			.max(10)
			.describe('How to judge the answers'),
		pass_threshold: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('Score an item needs to pass, from 0 to 1. Left out, 0.5'),
		output_vertex_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Component whose output is judged, from evaluations.check. Needed when the flow has several',
			),
	}),
	'evaluations.check': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		output_vertex_id: z
			.string()
			.min(1)
			.optional()
			.describe('Output to check, when the flow has several'),
		flow_version_id: uuid.optional().describe('Version of the flow'),
	}),
	'evaluations.estimate': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		dataset_id: uuid.describe('Dataset, from datasets.list'),
		scorers: z
			.array(
				z.strictObject({
					type: z
						.enum(['exact_match', 'contains', 'similarity', 'llm_judge'])
						.describe(
							'exact_match: the same text. contains: the answer contains the expected text. similarity: how alike they are. llm_judge: a model decides, which costs money',
						),
					name: z
						.string()
						.max(64)
						.regex(
							/^[A-Za-z0-9 _.-]+$/,
							'Use letters, digits, spaces and _ . -',
						)
						.describe('Name to show in the results'),
					weight: z
						.number()
						.min(0)
						.max(100)
						.optional()
						.describe('How much it counts beside the others. Left out, 1'),
					config: z
						.record(z.string(), open)
						.optional()
						.describe(
							'Settings of the scorer. llm_judge needs model, as evaluations.check shows it, and takes a rubric text',
						),
				}),
			)
			.min(1)
			.max(10)
			.optional()
			.describe('The scorers you plan to use'),
		model_overrides: z
			.array(
				z.strictObject({
					node_id: z
						.string()
						.min(1)
						.describe('Component, from model_pickers in evaluations.check'),
					field: z.string().min(1).describe('Its model setting'),
					value: z
						.array(z.record(z.string(), open))
						.min(1)
						.max(1)
						.describe('The model, as Langflow stores it'),
				}),
			)
			.min(1)
			.optional()
			.describe('Other models to use in this run only'),
	}),
	'evaluations.get': z.strictObject({
		evaluation_id: segment.describe('Evaluation, from evaluations.list'),
	}),
	'evaluations.update': z
		.strictObject({
			evaluation_id: segment.describe('Evaluation, from evaluations.list'),
			name: z.string().min(1).optional().describe('New name'),
			dataset_id: uuid.optional().describe('Other dataset, from datasets.list'),
			scorers: z
				.array(
					z.strictObject({
						type: z
							.enum(['exact_match', 'contains', 'similarity', 'llm_judge'])
							.describe(
								'exact_match: the same text. contains: the answer contains the expected text. similarity: how alike they are. llm_judge: a model decides, which costs money',
							),
						name: z
							.string()
							.max(64)
							.regex(
								/^[A-Za-z0-9 _.-]+$/,
								'Use letters, digits, spaces and _ . -',
							)
							.describe('Name to show in the results'),
						weight: z
							.number()
							.min(0)
							.max(100)
							.optional()
							.describe('How much it counts beside the others. Left out, 1'),
						config: z
							.record(z.string(), open)
							.optional()
							.describe(
								'Settings of the scorer. llm_judge needs model, as evaluations.check shows it, and takes a rubric text',
							),
					}),
				)
				.min(1)
				.max(10)
				.optional()
				.describe('New scorers, in place of all the old ones'),
			pass_threshold: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Score an item needs to pass, from 0 to 1'),
			output_vertex_id: z
				.string()
				.min(1)
				.optional()
				.describe('Component whose output is judged, from evaluations.check'),
		})
		.refine(
			({ evaluation_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'evaluations.delete': z.strictObject({
		evaluation_id: segment.describe('Evaluation, from evaluations.list'),
	}),
	'evaluationRuns.list': z.strictObject({
		evaluation_id: segment.describe('Evaluation, from evaluations.list'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'evaluations.start': z.strictObject({
		evaluation_id: segment.describe('Evaluation, from evaluations.list'),
		model_overrides: z
			.array(
				z.strictObject({
					node_id: z
						.string()
						.min(1)
						.describe('Component, from model_pickers in evaluations.check'),
					field: z.string().min(1).describe('Its model setting'),
					value: z
						.array(z.record(z.string(), open))
						.min(1)
						.max(1)
						.describe('The model, as Langflow stores it'),
				}),
			)
			.min(1)
			.optional()
			.describe('Other models to use in this run only'),
	}),
	'evaluationRuns.get': z.strictObject({
		run_id: segment.describe('Run, from evaluationRuns.list'),
	}),
	'evaluationRuns.cancel': z.strictObject({
		run_id: segment.describe('Run, from evaluationRuns.list'),
	}),
	'evaluationRuns.listResults': z.strictObject({
		run_id: segment.describe('Run, from evaluationRuns.list'),
		passed: z
			.boolean()
			.optional()
			.describe('true gives only items that passed, false only the others'),
		page: z.number().int().min(1).optional().describe('Page to give, from 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Records on one page. Left out, 50'),
	}),
	'evaluationRuns.exportCsv': z.strictObject({
		run_id: segment.describe('Run, from evaluationRuns.list'),
	}),
	'files.list': z.strictObject({}),
	'files.upload': z.strictObject({
		file: FileInputSchema.describe(
			'The file. When there is one with its name, a number is added',
		),
	}),
	'files.download': z.strictObject({
		file_id: segment.describe('File, from files.list'),
	}),
	'files.rename': z.strictObject({
		file_id: segment.describe('File, from files.list'),
		name: z.string().min(1).describe('New name'),
	}),
	'files.delete': z.strictObject({
		file_id: segment.describe('File, from files.list'),
	}),
	'runs.get': z.strictObject({ job_id: uuid.describe('Run, from runs.start') }),
	'runs.run': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		input_value: z.string().min(1).describe('What to say to the flow'),
		session_id: z
			.string()
			.regex(
				/^(?!\.{1,2}$|\s)[^\\/%?#\u0000-\u001f\u007f]*[^\s\\/%?#\u0000-\u001f\u007f]$/,
				'Give a text without / \\ % ? #, and no space at either end',
			)
			.optional()
			.describe(
				'Chat this belongs to. Any text you choose. Runs with the same one share their memory. Left out, all runs of the flow share one chat',
			),
		tweaks: z
			.record(z.string(), z.record(z.string(), open))
			.optional()
			.describe(
				'Settings for this run only: component id, then setting and value. flows.get shows the ids and settings. A name the flow does not have is refused, and so are keys, global variables, code and MCP servers. A new address for a model or service gets the key stored beside it',
			),
		output_ids: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Components whose output you want as the answer, by id'),
	}),
	'runs.start': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
		input_value: z.string().min(1).describe('What to say to the flow'),
		session_id: z
			.string()
			.regex(
				/^(?!\.{1,2}$|\s)[^\\/%?#\u0000-\u001f\u007f]*[^\s\\/%?#\u0000-\u001f\u007f]$/,
				'Give a text without / \\ % ? #, and no space at either end',
			)
			.optional()
			.describe(
				'Chat this belongs to. Any text you choose. Runs with the same one share their memory. Left out, all runs of the flow share one chat',
			),
		tweaks: z
			.record(z.string(), z.record(z.string(), open))
			.optional()
			.describe(
				'Settings for this run only: component id, then setting and value. flows.get shows the ids and settings. A name the flow does not have is refused, and so are keys, global variables, code and MCP servers. A new address for a model or service gets the key stored beside it',
			),
		files: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Files to add, by the path that files.upload and files.list give',
			),
		idempotency_key: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Any text you choose. A second start with the same one gives the first run back',
			),
	}),
	'runs.stop': z.strictObject({
		job_id: uuid.describe('Run, from runs.start'),
	}),
	'runs.listPending': z.strictObject({
		flow_id: uuid.describe('Flow, from flows.list'),
	}),
	'runs.resume': z
		.strictObject({
			job_id: segment.describe('Run, from runs.start'),
			request_id: z
				.string()
				.min(1)
				.describe('The question, from runs.listPending'),
			action_id: z
				.string()
				.min(1)
				.describe('The answer, one of allowed_decisions of the question'),
			args: z
				.record(z.string(), open)
				.optional()
				.describe(
					'Only for the answer edit: what the tool gets, in place of what the agent had chosen',
				),
			message: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only for the answers reject and respond: words for the agent',
				),
		})
		.refine(
			(value) => value.args === undefined || value.action_id === 'edit',
			'Give args only with the answer edit',
		)
		.refine(
			(value) => value.action_id !== 'edit' || value.args,
			'Give args, with what the tool gets',
		)
		.refine(
			(value) =>
				value.message === undefined ||
				['reject', 'respond'].includes(value.action_id),
			'Give message only with the answers reject and respond',
		),
};

export const langflowEndpointOutputSchemas = {
	'connections.list': z.array(
		z.looseObject({
			id: text.nullish(),
			owner_id: text.nullish(),
			ownership_mode: text.nullish(),
			provider_key: text.nullish(),
			name: text.nullish(),
			display_name: text.nullish(),
			status: text.nullish(),
			health: text.nullish(),
			granted_scopes: z.array(open).nullish(),
			executing_identity: z.looseObject({ identity: text.nullish() }).nullish(),
			allow_non_interactive: flag.nullish(),
			has_credentials: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		}),
	),
	'connections.checkHealth': z.looseObject({
		id: text,
		owner_id: text.nullish(),
		ownership_mode: text.nullish(),
		provider_key: text.nullish(),
		name: text.nullish(),
		display_name: text.nullish(),
		status: text.nullish(),
		status_reason: text.nullish(),
		health: text.nullish(),
		granted_scopes: z.array(open).nullish(),
		executing_identity: z.looseObject({ identity: text.nullish() }).nullish(),
		allow_non_interactive: flag.nullish(),
		has_credentials: flag.nullish(),
		health_checked_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'connections.delete': z.null(),
	'server.getVersion': z.looseObject({
		version: text.nullish(),
		main_version: text.nullish(),
		package: text.nullish(),
	}),
	'flows.list': z.looseObject({
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				description: text.nullish(),
				is_component: flag.nullish(),
				updated_at: text.nullish(),
				mcp_enabled: flag.nullish(),
				access_type: text.nullish(),
				flow_type: text.nullish(),
				a2a_enabled: flag.nullish(),
				id: text.nullish(),
				folder_id: text.nullish(),
				endpoint_name: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		pages: count.nullish(),
	}),
	'flows.create': z.looseObject({
		name: text.nullish(),
		is_component: flag.nullish(),
		updated_at: text.nullish(),
		webhook: flag.nullish(),
		locked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		access_type: text.nullish(),
		flow_type: text.nullish(),
		a2a_enabled: flag.nullish(),
		id: text,
		user_id: text.nullish(),
		folder_id: text.nullish(),
		version_token: text.nullish(),
	}),
	'flows.get': z.looseObject({
		name: text.nullish(),
		is_component: flag.nullish(),
		updated_at: text.nullish(),
		webhook: flag.nullish(),
		locked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		access_type: text.nullish(),
		flow_type: text.nullish(),
		a2a_enabled: flag.nullish(),
		id: text,
		user_id: text.nullish(),
		folder_id: text.nullish(),
		version_token: text.nullish(),
		components: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					name: text.nullish(),
					values: map.nullish(),
					hidden: z.array(text).nullish(),
				}),
			)
			.nullish(),
		connections: z
			.array(
				z.looseObject({
					from: text.nullish(),
					output: text.nullish(),
					to: text.nullish(),
					setting: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'flows.update': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		is_component: flag.nullish(),
		updated_at: text.nullish(),
		webhook: flag.nullish(),
		locked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		access_type: text.nullish(),
		flow_type: text.nullish(),
		a2a_enabled: flag.nullish(),
		id: text,
		user_id: text.nullish(),
		folder_id: text.nullish(),
		version_token: text.nullish(),
	}),
	'flows.updateComponent': z.looseObject({
		name: text.nullish(),
		is_component: flag.nullish(),
		updated_at: text.nullish(),
		webhook: flag.nullish(),
		locked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		access_type: text.nullish(),
		flow_type: text.nullish(),
		a2a_enabled: flag.nullish(),
		id: text,
		user_id: text.nullish(),
		folder_id: text.nullish(),
		version_token: text.nullish(),
	}),
	'flows.setAccess': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		is_component: flag.nullish(),
		updated_at: text.nullish(),
		webhook: flag.nullish(),
		locked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		access_type: text.nullish(),
		flow_type: text.nullish(),
		a2a_enabled: flag.nullish(),
		id: text,
		user_id: text.nullish(),
		folder_id: text.nullish(),
		version_token: text.nullish(),
	}),
	'flows.setMcp': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		is_component: flag.nullish(),
		updated_at: text.nullish(),
		webhook: flag.nullish(),
		locked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		action_name: text.nullish(),
		action_description: text.nullish(),
		access_type: text.nullish(),
		flow_type: text.nullish(),
		a2a_enabled: flag.nullish(),
		id: text,
		user_id: text.nullish(),
		folder_id: text.nullish(),
		version_token: text.nullish(),
	}),
	'flows.delete': z.looseObject({
		message: z.string().regex(/deleted successfully/),
	}),
	'flows.export': z.looseObject({
		is_component: flag.nullish(),
		locked: flag.nullish(),
		last_modified_by: text.nullish(),
		flow_type: text.nullish(),
		webhook: flag.nullish(),
		a2a_enabled: flag.nullish(),
		name: text.nullish(),
		data: map.nullish(),
		id: text,
		anonymous_access_revoked: flag.nullish(),
		mcp_enabled: flag.nullish(),
		version_token: text.nullish(),
	}),
	'users.list': z.looseObject({
		total_count: count.nullish(),
		users: z.array(
			z.looseObject({
				id: text.nullish(),
				username: text.nullish(),
				is_active: flag.nullish(),
				is_superuser: flag.nullish(),
				create_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		deletion_requests: map.nullish(),
	}),
	'users.create': z.looseObject({
		id: text,
		username: text.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		create_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'account.get': z.looseObject({
		id: text,
		username: text.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		create_at: text.nullish(),
		updated_at: text.nullish(),
		last_login_at: text.nullish(),
	}),
	'users.get': z.looseObject({
		id: text,
		username: text.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		create_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.update': z.looseObject({
		id: text,
		username: text.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		create_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.setSuperuser': z.looseObject({
		id: text,
		username: text.nullish(),
		is_active: flag.nullish(),
		is_superuser: flag.nullish(),
		create_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'users.delete': z.looseObject({ detail: text.nullish(), request_id: text }),
	'flows.listBuilds': z.looseObject({
		vertex_builds: z.record(
			z.string(),
			z.array(
				z.looseObject({
					timestamp: text.nullish(),
					id: text.nullish(),
					data: map.nullish(),
					artifacts: map.nullish(),
					params: text.nullish(),
					valid: flag.nullish(),
					flow_id: text.nullish(),
					job_id: text.nullish(),
					build_id: text.nullish(),
				}),
			),
		),
	}),
	'flows.deleteBuilds': z.null(),
	'sessions.list': z.array(id),
	'messages.list': z.array(
		z.looseObject({
			id: text.nullish(),
			flow_id: text.nullish(),
			timestamp: text.nullish(),
			sender: text.nullish(),
			sender_name: text.nullish(),
			session_id: text.nullish(),
			context_id: text.nullish(),
			text: text.nullish(),
			files: open.nullish(),
			edit: flag.nullish(),
			properties: map.nullish(),
			category: text.nullish(),
			content_blocks: open.nullish(),
			session_metadata: map.nullish(),
		}),
	),
	'messages.delete': z.null(),
	'messages.update': z.looseObject({
		timestamp: text.nullish(),
		sender: text.nullish(),
		sender_name: text.nullish(),
		session_id: text.nullish(),
		context_id: text.nullish(),
		text: text.nullish(),
		files: open.nullish(),
		error: open.nullish(),
		edit: flag.nullish(),
		properties: map.nullish(),
		category: text.nullish(),
		content_blocks: open.nullish(),
		session_metadata: map.nullish(),
		id: text,
		flow_id: text.nullish(),
		run_id: text.nullish(),
	}),
	'sessions.rename': z.array(
		z.looseObject({
			id: text.nullish(),
			flow_id: text.nullish(),
			timestamp: text.nullish(),
			sender: text.nullish(),
			sender_name: text.nullish(),
			session_id: text.nullish(),
			context_id: text.nullish(),
			text: text.nullish(),
			files: open.nullish(),
			edit: flag.nullish(),
			properties: map.nullish(),
			category: text.nullish(),
			content_blocks: open.nullish(),
			session_metadata: map.nullish(),
		}),
	),
	'sessions.delete': z.null(),
	'flows.listTransactions': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				timestamp: text.nullish(),
				vertex_id: text.nullish(),
				inputs: map.nullish(),
				outputs: map.nullish(),
				status: text.nullish(),
			}),
		),
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		pages: count.nullish(),
	}),
	'traces.list': z.looseObject({
		traces: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				status: text.nullish(),
				startTime: text.nullish(),
				totalLatencyMs: count.nullish(),
				totalTokens: count.nullish(),
				flowId: text.nullish(),
				sessionId: text.nullish(),
				input: map.nullish(),
				output: map.nullish(),
			}),
		),
		total: count.nullish(),
		pages: count.nullish(),
	}),
	'traces.deleteAll': z.null(),
	'traces.get': z.looseObject({
		id: text,
		name: text.nullish(),
		status: text.nullish(),
		startTime: text.nullish(),
		endTime: text.nullish(),
		totalLatencyMs: count.nullish(),
		totalTokens: count.nullish(),
		flowId: text.nullish(),
		sessionId: text.nullish(),
		input: map.nullish(),
		output: map.nullish(),
		spans: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					type: text.nullish(),
					status: text.nullish(),
					startTime: text.nullish(),
					endTime: text.nullish(),
					latencyMs: count.nullish(),
					inputs: map.nullish(),
					outputs: map.nullish(),
					children: z.array(open).nullish(),
				}),
			)
			.nullish(),
	}),
	'traces.delete': z.null(),
	'projects.list': z.array(
		z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			id: text.nullish(),
			owner_username: text.nullish(),
			is_owner: flag.nullish(),
		}),
	),
	'projects.create': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		id: text,
	}),
	'projects.get': z.looseObject({
		folder: z
			.looseObject({
				name: text.nullish(),
				description: text.nullish(),
				id: text.nullish(),
			})
			.nullish(),
		flows: z
			.looseObject({
				items: z
					.array(
						z.looseObject({
							name: text.nullish(),
							is_component: flag.nullish(),
							updated_at: text.nullish(),
							webhook: flag.nullish(),
							locked: flag.nullish(),
							mcp_enabled: flag.nullish(),
							access_type: text.nullish(),
							flow_type: text.nullish(),
							a2a_enabled: flag.nullish(),
							id: text.nullish(),
							user_id: text.nullish(),
							folder_id: text.nullish(),
							version_token: text.nullish(),
						}),
					)
					.nullish(),
				total: count.nullish(),
				page: count.nullish(),
				size: count.nullish(),
				pages: count.nullish(),
			})
			.nullish(),
	}),
	'projects.update': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		id: text,
	}),
	'projects.delete': z.null(),
	'projects.export': FileOutputSchema,
	'projects.import': z.array(
		z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			is_component: flag.nullish(),
			updated_at: text.nullish(),
			webhook: flag.nullish(),
			locked: flag.nullish(),
			mcp_enabled: flag.nullish(),
			action_name: text.nullish(),
			action_description: text.nullish(),
			access_type: text.nullish(),
			flow_type: text.nullish(),
			a2a_enabled: flag.nullish(),
			id: text.nullish(),
			user_id: text.nullish(),
			folder_id: text.nullish(),
			version_token: text.nullish(),
		}),
	),
	'triggers.list': z.array(
		z.looseObject({
			id: text.nullish(),
			flow_id: text.nullish(),
			user_id: text.nullish(),
			name: text.nullish(),
			kind: text.nullish(),
			config: map.nullish(),
			state: text.nullish(),
			binding_target: text.nullish(),
			session_policy: text.nullish(),
			concurrency_limit: count.nullish(),
			max_attempts: count.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			allowed_actions: z.array(text).nullish(),
			blocked_actions: map.nullish(),
			flow_name: text.nullish(),
			next_fire_at: text.nullish(),
			last_fired_at: text.nullish(),
		}),
	),
	'triggers.createSchedule': z.looseObject({
		id: text,
		flow_id: text.nullish(),
		user_id: text.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		config: map.nullish(),
		state: text.nullish(),
		binding_target: text.nullish(),
		session_policy: text.nullish(),
		concurrency_limit: count.nullish(),
		max_attempts: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		reason: open.nullish(),
		allowed_actions: z.array(text).nullish(),
		blocked_actions: map.nullish(),
	}),
	'triggers.get': z.looseObject({
		id: text,
		flow_id: text.nullish(),
		user_id: text.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		config: map.nullish(),
		state: text.nullish(),
		binding_target: text.nullish(),
		session_policy: text.nullish(),
		concurrency_limit: count.nullish(),
		max_attempts: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		reason: open.nullish(),
		allowed_actions: z.array(text).nullish(),
		blocked_actions: map.nullish(),
	}),
	'triggers.updateSchedule': z.looseObject({
		id: text,
		flow_id: text.nullish(),
		user_id: text.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		config: map.nullish(),
		state: text.nullish(),
		binding_target: text.nullish(),
		session_policy: text.nullish(),
		concurrency_limit: count.nullish(),
		max_attempts: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		reason: open.nullish(),
		allowed_actions: z.array(text).nullish(),
		blocked_actions: map.nullish(),
	}),
	'triggers.delete': z.null(),
	'triggers.enable': z.looseObject({
		id: text,
		flow_id: text.nullish(),
		user_id: text.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		config: map.nullish(),
		state: text.nullish(),
		binding_target: text.nullish(),
		session_policy: text.nullish(),
		concurrency_limit: count.nullish(),
		max_attempts: count.nullish(),
		next_fire_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		allowed_actions: z.array(text).nullish(),
		blocked_actions: map.nullish(),
	}),
	'triggers.disable': z.looseObject({
		id: text,
		flow_id: text.nullish(),
		user_id: text.nullish(),
		name: text.nullish(),
		kind: text.nullish(),
		config: map.nullish(),
		state: text.nullish(),
		binding_target: text.nullish(),
		session_policy: text.nullish(),
		concurrency_limit: count.nullish(),
		max_attempts: count.nullish(),
		next_fire_at: text.nullish(),
		last_fired_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		reason: open.nullish(),
		allowed_actions: z.array(text).nullish(),
		blocked_actions: map.nullish(),
	}),
	'triggers.listEvents': z.array(
		z.looseObject({
			id: text.nullish(),
			trigger_id: text.nullish(),
			dedupe_key: text.nullish(),
			state: text.nullish(),
			attempt: count.nullish(),
			available_at: text.nullish(),
			payload: map.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			session_id: text.nullish(),
			job_id: text.nullish(),
		}),
	),
	'triggers.replay': z.looseObject({
		id: text,
		trigger_id: text.nullish(),
		dedupe_key: text.nullish(),
		state: text.nullish(),
		attempt: count.nullish(),
		available_at: text.nullish(),
		payload: map.nullish(),
		replay_of_event_id: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'triggers.test': z.looseObject({
		id: text,
		trigger_id: text.nullish(),
		dedupe_key: text.nullish(),
		state: text.nullish(),
		attempt: count.nullish(),
		available_at: text.nullish(),
		payload: map.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'datasets.list': z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				revision: count.nullish(),
				item_count: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'datasets.create': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		revision: count.nullish(),
		item_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'datasets.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		revision: count.nullish(),
		item_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'datasets.update': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		revision: count.nullish(),
		item_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'datasets.delete': z.null(),
	'datasets.duplicate': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		revision: count.nullish(),
		item_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'datasets.listItems': z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				position: count.nullish(),
				input: text.nullish(),
				source: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				expected_output: text.nullish(),
			}),
		),
	}),
	'datasets.addItems': z.array(
		z.looseObject({
			id: text.nullish(),
			position: count.nullish(),
			input: text.nullish(),
			expected_output: text.nullish(),
			source: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		}),
	),
	'datasets.updateItem': z.looseObject({
		id: text,
		position: count.nullish(),
		input: text.nullish(),
		expected_output: text.nullish(),
		source: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'datasets.deleteItems': z.looseObject({ deleted: count }),
	'datasets.previewImport': z.looseObject({
		headers: z.array(text).nullish(),
		rows: z.array(z.array(text)).nullish(),
		total_rows: count.nullish(),
	}),
	'datasets.importCsv': z.looseObject({
		imported: count,
		skipped: z.array(open).nullish(),
	}),
	'datasets.exportCsv': FileOutputSchema,
	'evaluations.list': z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				project_id: text.nullish(),
				flow_id: text.nullish(),
				flow_name: text.nullish(),
				dataset_id: text.nullish(),
				dataset_name: text.nullish(),
				scorers: z
					.array(
						z.looseObject({
							type: text.nullish(),
							name: text.nullish(),
							weight: count.nullish(),
							config: map.nullish(),
						}),
					)
					.nullish(),
				pass_threshold: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'evaluations.create': z.looseObject({
		id: text,
		flow_id: text.nullish(),
		flow_name: text.nullish(),
		dataset_id: text.nullish(),
		dataset_name: text.nullish(),
		created_at: text.nullish(),
		name: text.nullish(),
		project_id: text.nullish(),
		scorers: z
			.array(
				z.looseObject({
					type: text.nullish(),
					name: text.nullish(),
					weight: count.nullish(),
					config: map.nullish(),
				}),
			)
			.nullish(),
		pass_threshold: count.nullish(),
		updated_at: text.nullish(),
	}),
	'evaluations.check': z.looseObject({
		blocking: z.array(open).nullish(),
		warnings: z.array(open).nullish(),
		output_vertices: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		model_pickers: z.array(open).nullish(),
	}),
	'evaluations.estimate': z.looseObject({
		items: count.nullish(),
		basis: text.nullish(),
		llm_calls: count.nullish(),
		judge_calls: count.nullish(),
		flow_tokens_low: count.nullish(),
		flow_tokens_high: count.nullish(),
		judge_tokens_low: count.nullish(),
		judge_tokens_high: count.nullish(),
		tokens_low: count.nullish(),
		tokens_high: count.nullish(),
		cost_low: count.nullish(),
		cost_high: count.nullish(),
		unpriced_models: z.array(open).nullish(),
		has_agent: flag.nullish(),
		variants: count.nullish(),
	}),
	'evaluations.get': z.looseObject({
		id: text,
		name: text.nullish(),
		project_id: text.nullish(),
		flow_id: text.nullish(),
		flow_name: text.nullish(),
		scorers: z
			.array(
				z.looseObject({
					type: text.nullish(),
					name: text.nullish(),
					weight: count.nullish(),
					config: map.nullish(),
				}),
			)
			.nullish(),
		pass_threshold: count.nullish(),
		last_run: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'evaluations.update': z.looseObject({
		id: text,
		name: text.nullish(),
		project_id: text.nullish(),
		flow_id: text.nullish(),
		flow_name: text.nullish(),
		dataset_id: text.nullish(),
		dataset_name: text.nullish(),
		scorers: z
			.array(
				z.looseObject({
					type: text.nullish(),
					name: text.nullish(),
					weight: count.nullish(),
					config: map.nullish(),
				}),
			)
			.nullish(),
		pass_threshold: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'evaluations.delete': z.null(),
	'evaluationRuns.list': z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				evaluation_id: text.nullish(),
				status: text.nullish(),
				flow_id: text.nullish(),
				flow_name: text.nullish(),
				flow_version_id: text.nullish(),
				flow_version_number: count.nullish(),
				flow_version_source: text.nullish(),
				dataset_id: text.nullish(),
				dataset_name: text.nullish(),
				dataset_revision: count.nullish(),
				config: map.nullish(),
				total_items: count.nullish(),
				completed_items: count.nullish(),
				failed_items: count.nullish(),
				passed_items: count.nullish(),
				summary: map.nullish(),
				estimate: map.nullish(),
				started_at: text.nullish(),
				finished_at: text.nullish(),
				created_at: text.nullish(),
			}),
		),
	}),
	'evaluations.start': z.looseObject({
		id: text,
		evaluation_id: text.nullish(),
		status: text.nullish(),
		flow_id: text.nullish(),
		flow_name: text.nullish(),
		flow_version_id: text.nullish(),
		flow_version_number: count.nullish(),
		flow_version_source: text.nullish(),
		dataset_id: text.nullish(),
		dataset_name: text.nullish(),
		dataset_revision: count.nullish(),
		config: map.nullish(),
		total_items: count.nullish(),
		completed_items: count.nullish(),
		failed_items: count.nullish(),
		passed_items: count.nullish(),
		estimate: map.nullish(),
		created_at: text.nullish(),
	}),
	'evaluationRuns.get': z.looseObject({
		id: text,
		evaluation_id: text.nullish(),
		status: text.nullish(),
		flow_id: text.nullish(),
		flow_name: text.nullish(),
		flow_version_id: text.nullish(),
		flow_version_number: count.nullish(),
		flow_version_source: text.nullish(),
		dataset_id: text.nullish(),
		dataset_name: text.nullish(),
		dataset_revision: count.nullish(),
		config: map.nullish(),
		total_items: count.nullish(),
		completed_items: count.nullish(),
		failed_items: count.nullish(),
		passed_items: count.nullish(),
		summary: map.nullish(),
		estimate: map.nullish(),
		started_at: text.nullish(),
		finished_at: text.nullish(),
		created_at: text.nullish(),
	}),
	'evaluationRuns.cancel': z.looseObject({
		id: text,
		evaluation_id: text.nullish(),
		status: text.nullish(),
		flow_id: text.nullish(),
		flow_name: text.nullish(),
		flow_version_id: text.nullish(),
		flow_version_number: count.nullish(),
		flow_version_source: text.nullish(),
		dataset_id: text.nullish(),
		dataset_name: text.nullish(),
		dataset_revision: count.nullish(),
		config: map.nullish(),
		total_items: count.nullish(),
		completed_items: count.nullish(),
		failed_items: count.nullish(),
		passed_items: count.nullish(),
		estimate: map.nullish(),
		finished_at: text.nullish(),
		created_at: text.nullish(),
	}),
	'evaluationRuns.listResults': z.looseObject({
		total: count.nullish(),
		page: count.nullish(),
		size: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				position: count.nullish(),
				input: text.nullish(),
				expected_output: text.nullish(),
				actual_output: text.nullish(),
				output_truncated: flag.nullish(),
				scores: map.nullish(),
				passed: flag.nullish(),
				duration_ms: count.nullish(),
				trace_id: text.nullish(),
				preview: flag.nullish(),
			}),
		),
	}),
	'evaluationRuns.exportCsv': FileOutputSchema,
	'files.list': z.array(
		z.looseObject({
			id: text.nullish(),
			user_id: text.nullish(),
			name: text.nullish(),
			path: text.nullish(),
			size: count.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		}),
	),
	'files.upload': z.looseObject({
		id: text,
		name: text.nullish(),
		path: text.nullish(),
		size: count.nullish(),
	}),
	'files.download': FileOutputSchema,
	'files.rename': z.looseObject({
		id: text,
		name: text.nullish(),
		path: text.nullish(),
		size: count.nullish(),
	}),
	'files.delete': z.looseObject({
		detail: z.string().regex(/deleted successfully/),
	}),
	'runs.get': z.looseObject({
		flow_id: text.nullish(),
		session_id: text.nullish(),
		job_id: text.nullish(),
		object: text.nullish(),
		created_timestamp: text.nullish(),
		status: open.nullish(),
		output: open.nullish(),
		errors: z.array(open).nullish(),
		warnings: z.array(text).nullish(),
		inputs: map.nullish(),
		globals: z.record(z.string(), id).nullish(),
		outputs: z.record(z.string(), open).nullish(),
		human_request: map.nullish(),
		error: text.nullish(),
	}),
	'runs.run': z.looseObject({
		flow_id: text.nullish(),
		session_id: text.nullish(),
		job_id: text,
		object: text.nullish(),
		created_timestamp: text.nullish(),
		status: text.nullish(),
		output: map.nullish(),
		errors: z.array(open).nullish(),
		warnings: z.array(open).nullish(),
		outputs: map.nullish(),
		has_errors: flag.nullish(),
	}),
	'runs.start': z.looseObject({
		flow_id: text.nullish(),
		job_id: text,
		object: text.nullish(),
		created_timestamp: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
	}),
	'runs.stop': z.looseObject({ job_id: text, message: text.nullish() }),
	'runs.listPending': z.array(
		z.looseObject({
			job_id: text.nullish(),
			flow_id: text.nullish(),
			created_at: text.nullish(),
			request_id: text.nullish(),
			kind: text.nullish(),
			prompt: text.nullish(),
			options: z
				.array(
					z.looseObject({ action_id: text.nullish(), label: text.nullish() }),
				)
				.nullish(),
			allowed_decisions: z.array(text).nullish(),
		}),
	),
	'runs.resume': z.looseObject({
		job_id: text,
		status: text.nullish(),
		message: text.nullish(),
	}),
};
