import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|^\s|\s$|[\\/%?#\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Where something lives in the workspace. */
const itemPath = z
	.string()
	.max(255)
	.regex(
		/^[ufg](\/[\w-]+){2,}$/,
		'Write it as u/<user>/<name> or f/<folder>/<name>',
	);
/** The name of a folder, group or user. */
const plainName = z
	.string()
	.max(255)
	.regex(/^[\w-]+$/, 'Only letters, digits, _ and -');
/** Windmill counts weekdays from Sunday as 1, unlike most cron programs, so only their names pass. */
const cron = z
	.string()
	.regex(
		/^\S+( \S+){4} (\*|\?|[a-z]{3}([-,][a-z]{3})*)$/i,
		'Six fields: second, minute, hour, day of the month, month and weekday, with weekdays as MON to SUN. Daily at noon is 0 0 12 * * *',
	);
const timezone = z
	.string()
	.regex(
		/^(UTC|[A-Z][A-Za-z]+(\/[\w+-]+)+)$/,
		'A name such as UTC or Europe/Paris',
	);
/** Any JSON object: the names and values are those of the script, flow or resource itself. */
const values = z.record(z.string(), z.json());

/** A step of a flow. The kinds of steps have many settings of their own, which the server checks. */
const flowStep = z.looseObject({
	id: z
		.string()
		.regex(/^[\w-]+$/)
		.describe('Short name of the step, such as a'),
	summary: z.string().optional(),
	value: z.looseObject({
		type: z.enum([
			'script',
			'rawscript',
			'flow',
			'identity',
			'forloopflow',
			'whileloopflow',
			'branchone',
			'branchall',
			'trycatch',
			'aiagent',
			'aidecision',
		]),
	}),
});
/** What a flow does, in the OpenFlow format of Windmill. */
const flowValue = z.looseObject({ modules: z.array(flowStep) });

export const windmillEndpointInputSchemas = {
	'auditLog.get': z.strictObject({
		id: segment.describe('Entry, from auditLog.list'),
	}),
	'auditLog.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		before: z.string().optional().describe('Only entries before this time'),
		after: z.string().optional().describe('Only entries after this time'),
		username: z.string().min(1).optional().describe('Username of the person'),
		operation: z
			.string()
			.min(1)
			.optional()
			.describe('Name of the operation, or its start, such as variables.'),
		resource: z
			.string()
			.min(1)
			.optional()
			.describe('Path of the item, or its start'),
		action_kind: z
			.enum(['Create', 'Update', 'Delete', 'Execute'])
			.optional()
			.describe('Kind of change'),
	}),
	'trash.list': z.strictObject({
		item_kind: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Kind of item, such as script, flow, app, schedule, variable or resource',
			),
		page: z.number().int().min(0).optional().describe('Page, from 0'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'trash.get': z.strictObject({
		id: segment.describe('Item, from trash.list'),
	}),
	'trash.restore': z.strictObject({
		id: segment.describe('Item, from trash.list'),
	}),
	'trash.delete': z.strictObject({
		id: segment.describe('Item, from trash.list'),
	}),
	'trash.empty': z.strictObject({}),
	'users.get': z.strictObject({
		username: plainName.describe('Member, from users.list'),
	}),
	'users.update': z
		.strictObject({
			username: plainName.describe('Member, from users.list'),
			role: z
				.enum(['developer', 'operator', 'admin'])
				.optional()
				.describe(
					'What the person can do: operator only runs things, developer also builds, admin can do everything. On Enterprise a higher role can take a paid seat',
				),
			disabled: z
				.boolean()
				.optional()
				.describe('true shuts the person out, false lets them in again'),
		})
		.refine(
			({ username: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.remove': z.strictObject({
		username: plainName.describe('Member, from users.list'),
	}),
	'users.previewRemoval': z.strictObject({
		username: plainName.describe('Member, from users.list'),
	}),
	'workspaces.list': z.strictObject({}),
	'users.whoami': z.strictObject({}),
	'users.invite': z.strictObject({
		email: z.email().describe('Email address'),
		role: z
			.enum(['developer', 'operator', 'admin'])
			.describe(
				'What the person can do: operator only runs things, developer also builds, admin can do everything. On Enterprise a higher role can take a paid seat',
			),
	}),
	'users.add': z.strictObject({
		email: z.email().describe('Email address'),
		role: z
			.enum(['developer', 'operator', 'admin'])
			.describe(
				'What the person can do: operator only runs things, developer also builds, admin can do everything. On Enterprise a higher role can take a paid seat',
			),
	}),
	'users.revokeInvite': z.strictObject({
		email: z.email().describe('Address, from users.listInvites'),
	}),
	'users.listInvites': z.strictObject({}),
	'users.list': z.strictObject({}),
	'tokens.delete': z.strictObject({
		token_prefix: z
			.string()
			.regex(/^\w{10}$/, 'The first 10 characters of the token')
			.describe('Token, the token_prefix from tokens.list'),
	}),
	'tokens.list': z.strictObject({
		exclude_ephemeral: z
			.boolean()
			.optional()
			.describe('true leaves out the tokens Windmill makes for each run'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'variables.create': z.strictObject({
		path: itemPath.describe('Path to save it at'),
		value: z.string().describe('The value'),
		is_secret: z
			.boolean()
			.describe(
				'true stores it encrypted and hides it. false lets everyone who can see the variable read it',
			),
		description: z
			.string()
			.optional()
			.describe('Longer description, in Markdown'),
		labels: z
			.array(z.string().min(1).max(50))
			.max(50)
			.optional()
			.describe('Labels. They replace the ones it had'),
		value_valid_until: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When the value stops working, for a warning'),
	}),
	'variables.delete': z.strictObject({
		path: itemPath.describe('Variable, from variables.list'),
	}),
	'variables.update': z
		.strictObject({
			path: itemPath.describe('Variable, from variables.list'),
			value: z
				.string()
				.optional()
				.describe('The new value. The old one is gone'),
			is_secret: z
				.boolean()
				.optional()
				.describe('Change whether it is secret. Needs value as well'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
			value_valid_until: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe(
					'When the value stops working, for a warning. null removes it',
				),
		})
		.refine(
			({ path: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => v.is_secret === undefined || v.value !== undefined,
			'is_secret needs value as well',
		),
	'variables.get': z.strictObject({
		path: itemPath.describe('Variable, from variables.list'),
	}),
	'variables.getSecret': z.strictObject({
		path: itemPath.describe('Variable, from variables.list'),
	}),
	'variables.exists': z.strictObject({
		path: itemPath.describe('Variable, from variables.list'),
	}),
	'variables.list': z.strictObject({
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		broad_filter: z
			.string()
			.min(1)
			.optional()
			.describe('Text to find in any field'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'resources.create': z.strictObject({
		path: itemPath.describe('Path to save it at'),
		resource_type: plainName.describe(
			'Resource type, from resources.listTypes',
		),
		value: values.describe(
			'Fields of that type, see resources.getType. For a secret, save a variable and write $var:',
		),
		description: z
			.string()
			.optional()
			.describe('Longer description, in Markdown'),
		labels: z
			.array(z.string().min(1).max(50))
			.max(50)
			.optional()
			.describe('Labels. They replace the ones it had'),
	}),
	'resources.delete': z.strictObject({
		path: itemPath.describe('Resource, from resources.list'),
	}),
	'resources.update': z
		.strictObject({
			path: itemPath.describe('Resource, from resources.list'),
			set: values
				.optional()
				.describe(
					'Fields to add or change. The others stay. When the address changes, the hidden ones have to be given again',
				),
			remove: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Fields to take out'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
		})
		.refine(
			({ path: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'resources.listVersions': z.strictObject({
		path: itemPath.describe('Resource, from resources.list'),
	}),
	'resources.restoreVersion': z.strictObject({
		id: segment.describe('Version, from resources.listVersions'),
	}),
	'resources.get': z.strictObject({
		path: itemPath.describe('Resource, from resources.list'),
	}),
	'resources.getWithSecrets': z.strictObject({
		path: itemPath.describe('Resource, from resources.list'),
	}),
	'resources.exists': z.strictObject({
		path: itemPath.describe('Resource, from resources.list'),
	}),
	'resources.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		resource_type: z
			.string()
			.min(1)
			.optional()
			.describe('Resource types, with commas between them'),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		broad_filter: z
			.string()
			.min(1)
			.optional()
			.describe('Text to find in any field'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'resources.createType': z.strictObject({
		name: plainName.describe('Name. Your own types start with c_'),
		schema: values.describe('JSON Schema of the fields'),
		description: z
			.string()
			.optional()
			.describe('Longer description, in Markdown'),
	}),
	'resources.deleteType': z.strictObject({
		name: plainName.describe('Resource type, from resources.listTypes'),
	}),
	'resources.updateType': z
		.strictObject({
			name: plainName.describe('Resource type, from resources.listTypes'),
			schema: values
				.optional()
				.describe('The whole new JSON Schema of the fields'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
		})
		.refine(
			({ name: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'resources.getType': z.strictObject({
		name: plainName.describe('Resource type, from resources.listTypes'),
	}),
	'resources.listTypes': z.strictObject({}),
	'scripts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		order_desc: z
			.boolean()
			.optional()
			.describe('Newest or last first. Left out, true'),
		created_by: z
			.string()
			.min(1)
			.optional()
			.describe('Username of the person who made or started it'),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		show_archived: z
			.boolean()
			.optional()
			.describe('true gives only the archived ones'),
		kinds: z
			.string()
			.min(1)
			.optional()
			.describe('Kinds to give, with commas between them'),
		languages: z
			.string()
			.min(1)
			.optional()
			.describe('Languages, with commas between them, such as python3,bun'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'scripts.create': z.strictObject({
		path: itemPath.describe('Path to save it at'),
		summary: z.string().min(1).describe('Short title'),
		language: z
			.enum([
				'bun',
				'python3',
				'bunnative',
				'nativets',
				'deno',
				'go',
				'bash',
				'powershell',
				'postgresql',
				'mysql',
				'bigquery',
				'snowflake',
				'mssql',
				'oracledb',
				'duckdb',
				'graphql',
				'php',
				'rust',
				'csharp',
				'java',
				'ruby',
				'rlang',
				'nu',
				'ansible',
				'dbt',
			])
			.describe('Language. bun is TypeScript'),
		content: z
			.string()
			.min(1)
			.describe('The code. It needs a function called main in most languages'),
		description: z
			.string()
			.optional()
			.describe('Longer description, in Markdown'),
		schema: values
			.optional()
			.describe(
				'JSON Schema of the arguments. Left out, Windmill reads it from the code',
			),
		kind: z
			.enum(['script', 'approval', 'trigger', 'failure', 'preprocessor'])
			.optional()
			.describe('What it is for. Left out, script'),
		tag: z
			.string()
			.min(1)
			.optional()
			.describe('Worker tag that decides which workers run it'),
		timeout: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Longest run time in seconds'),
		labels: z
			.array(z.string().min(1).max(50))
			.max(50)
			.optional()
			.describe('Labels. They replace the ones it had'),
		deployment_message: z
			.string()
			.min(1)
			.optional()
			.describe('Note about this version, shown in its history'),
	}),
	'scripts.update': z
		.strictObject({
			path: itemPath.describe('Script to change, from scripts.list'),
			summary: z.string().min(1).optional().describe('Short title'),
			language: z
				.enum([
					'bun',
					'python3',
					'bunnative',
					'nativets',
					'deno',
					'go',
					'bash',
					'powershell',
					'postgresql',
					'mysql',
					'bigquery',
					'snowflake',
					'mssql',
					'oracledb',
					'duckdb',
					'graphql',
					'php',
					'rust',
					'csharp',
					'java',
					'ruby',
					'rlang',
					'nu',
					'ansible',
					'dbt',
				])
				.optional()
				.describe('Language. bun is TypeScript'),
			content: z.string().min(1).optional().describe('The whole new code'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			schema: values
				.optional()
				.describe(
					'JSON Schema of the arguments. Left out, Windmill reads it from the code',
				),
			tag: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Worker tag. null goes back to the default'),
			timeout: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Longest run time in seconds. null removes the limit'),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
			deployment_message: z
				.string()
				.min(1)
				.optional()
				.describe('Note about this version, shown in its history'),
		})
		.refine(
			({ path: _, deployment_message: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'workers.listTags': z.strictObject({}),
	'scripts.archive': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
	}),
	'scripts.archiveVersion': z.strictObject({
		hash: z
			.string()
			.regex(/^[0-9a-f]{16}$/, 'The hash of a version, 16 characters')
			.describe('Version, from scripts.listVersions'),
	}),
	'scripts.delete': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
	}),
	'scripts.get': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
	}),
	'scripts.countTriggers': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
	}),
	'scripts.listVersions': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'scripts.setVersionNote': z.strictObject({
		hash: z
			.string()
			.regex(/^[0-9a-f]{16}$/, 'The hash of a version, 16 characters')
			.describe('Version, from scripts.listVersions'),
		path: itemPath.describe('Script, from scripts.list'),
		deployment_msg: z
			.string()
			.min(1)
			.describe('Note about this version, shown in its history'),
	}),
	'scripts.exists': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
	}),
	'scripts.getVersion': z.strictObject({
		hash: z
			.string()
			.regex(/^[0-9a-f]{16}$/, 'The hash of a version, 16 characters')
			.describe('Version, from scripts.listVersions'),
	}),
	'scripts.getDeploymentStatus': z.strictObject({
		hash: z
			.string()
			.regex(/^[0-9a-f]{16}$/, 'The hash of a version, 16 characters')
			.describe('Version, from scripts.listVersions'),
	}),
	'jobs.runScript': z.strictObject({
		path: itemPath.describe('Script, from scripts.list'),
		scheduled_for: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Run at this time instead of now'),
		tag: z.string().min(1).optional().describe('Worker tag'),
		args: values
			.optional()
			.describe(
				'Arguments by name. A value such as $var:f/shop/key or $res:f/shop/db is filled in by Windmill',
			),
	}),
	'approvals.list': z.strictObject({}),
	'runnables.search': z.strictObject({
		order_by: z
			.enum(['updated', 'name'])
			.optional()
			.describe('What to sort by. Left out, updated'),
		order_desc: z
			.boolean()
			.optional()
			.describe('Newest or last first. Left out, true'),
		kinds: z
			.string()
			.min(1)
			.optional()
			.describe('Kinds to give, with commas between them'),
		show_archived: z
			.boolean()
			.optional()
			.describe('true gives only the archived ones'),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		label: z.string().min(1).optional().describe('Only items with this label'),
		search: z.string().min(1).optional().describe('Words of the title or path'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Most to give, up to 100. Left out, 30'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
	}),
	'flows.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		order_desc: z
			.boolean()
			.optional()
			.describe('Newest or last first. Left out, true'),
		created_by: z
			.string()
			.min(1)
			.optional()
			.describe('Username of the person who made or started it'),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		show_archived: z
			.boolean()
			.optional()
			.describe('true gives only the archived ones'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'flows.listVersions': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'flows.getVersion': z.strictObject({
		version: segment.describe('Version, from flows.listVersions'),
	}),
	'flows.setVersionNote': z.strictObject({
		version: segment.describe('Version, from flows.listVersions'),
		deployment_msg: z
			.string()
			.min(1)
			.describe('Note about this version, shown in its history'),
	}),
	'flows.get': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
	}),
	'flows.getDeploymentStatus': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
	}),
	'flows.countTriggers': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
	}),
	'flows.exists': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
	}),
	'flows.create': z.strictObject({
		path: itemPath.describe('Path to save it at'),
		summary: z.string().min(1).describe('Short title'),
		value: flowValue.describe(
			'The steps, as modules, and settings of the flow',
		),
		description: z
			.string()
			.optional()
			.describe('Longer description, in Markdown'),
		schema: values
			.optional()
			.describe('JSON Schema of the arguments of the flow'),
		tag: z
			.string()
			.min(1)
			.optional()
			.describe('Worker tag that decides which workers run it'),
		labels: z
			.array(z.string().min(1).max(50))
			.max(50)
			.optional()
			.describe('Labels. They replace the ones it had'),
		deployment_message: z
			.string()
			.min(1)
			.optional()
			.describe('Note about this version, shown in its history'),
	}),
	'flows.update': z
		.strictObject({
			path: itemPath.describe('Flow, from flows.list'),
			summary: z.string().min(1).optional().describe('Short title'),
			value: flowValue
				.partial()
				.optional()
				.describe(
					'Parts of the flow to replace. modules replaces all the steps, a part left out stays',
				),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			schema: values
				.optional()
				.describe('JSON Schema of the arguments of the flow'),
			tag: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('Worker tag. null goes back to the default'),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
			deployment_message: z
				.string()
				.min(1)
				.optional()
				.describe('Note about this version, shown in its history'),
		})
		.refine(
			({ path: _, deployment_message: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'flows.setArchived': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
		archived: z
			.boolean()
			.describe('true archives the flow, false brings it back'),
	}),
	'flows.delete': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
	}),
	'apps.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		order_desc: z
			.boolean()
			.optional()
			.describe('Newest or last first. Left out, true'),
		created_by: z
			.string()
			.min(1)
			.optional()
			.describe('Username of the person who made or started it'),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'apps.exists': z.strictObject({
		path: itemPath.describe('App, from apps.list'),
	}),
	'apps.get': z.strictObject({
		path: itemPath.describe('App, from apps.list'),
	}),
	'apps.listVersions': z.strictObject({
		path: itemPath.describe('App, from apps.list'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'apps.delete': z.strictObject({
		path: itemPath.describe('App, from apps.list'),
	}),
	'jobs.runFlow': z.strictObject({
		path: itemPath.describe('Flow, from flows.list'),
		scheduled_for: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Run at this time instead of now'),
		tag: z.string().min(1).optional().describe('Worker tag'),
		args: values
			.optional()
			.describe(
				'Arguments by name. A value such as $var:f/shop/key or $res:f/shop/db is filled in by Windmill',
			),
	}),
	'jobs.rerun': z.strictObject({
		job_ids: z
			.array(z.guid())
			.min(1)
			.max(25)
			.describe('Finished runs of scripts and flows to start again, up to 25'),
	}),
	'jobs.runScriptVersion': z.strictObject({
		hash: z
			.string()
			.regex(/^[0-9a-f]{16}$/, 'The hash of a version, 16 characters')
			.describe('Version, from scripts.listVersions'),
		scheduled_for: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Run at this time instead of now'),
		tag: z.string().min(1).optional().describe('Worker tag'),
		args: values
			.optional()
			.describe(
				'Arguments by name. A value such as $var:f/shop/key or $res:f/shop/db is filled in by Windmill',
			),
	}),
	'jobs.runCode': z.strictObject({
		content: z.string().min(1).describe('The code to run. It is not saved'),
		language: z
			.enum([
				'bun',
				'python3',
				'bunnative',
				'nativets',
				'deno',
				'go',
				'bash',
				'powershell',
				'postgresql',
				'mysql',
				'bigquery',
				'snowflake',
				'mssql',
				'oracledb',
				'duckdb',
				'graphql',
				'php',
				'rust',
				'csharp',
				'java',
				'ruby',
				'rlang',
				'nu',
			])
			.describe('Language. bun is TypeScript'),
		args: values
			.optional()
			.describe(
				'Arguments by name. A value such as $var:f/shop/key or $res:f/shop/db is filled in by Windmill',
			),
		tag: z.string().min(1).optional().describe('Worker tag to run it on'),
	}),
	'jobs.runFlowSteps': z.strictObject({
		value: flowValue.describe('The flow to run. It is not saved'),
		args: values
			.optional()
			.describe(
				'Arguments by name. A value such as $var:f/shop/key or $res:f/shop/db is filled in by Windmill',
			),
		tag: z.string().min(1).optional().describe('Worker tag to run it on'),
	}),
	'jobs.listQueue': z.strictObject({
		created_by: z
			.string()
			.min(1)
			.optional()
			.describe('Username of the person who made or started it'),
		script_path_exact: itemPath
			.optional()
			.describe('Path of the script or flow'),
		script_path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only scripts and flows whose path starts with this'),
		schedule_path: itemPath
			.optional()
			.describe('Path of the schedule that started it'),
		scheduled_for_before_now: z
			.boolean()
			.optional()
			.describe('true leaves out runs planned for later'),
		job_kinds: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Kinds of run, with commas between them: script, flow, preview, dependencies',
			),
		suspended: z
			.boolean()
			.optional()
			.describe('true for flow runs that wait for an approval'),
		running: z
			.boolean()
			.optional()
			.describe('true for runs that are under way, false for those that wait'),
		tag: z.string().min(1).optional().describe('Worker tag'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'jobs.countQueue': z.strictObject({}),
	'jobs.countCompleted': z.strictObject({
		completed_after_s_ago: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Only runs that finished in the last so many seconds'),
		success: z
			.boolean()
			.optional()
			.describe('Only runs that did or did not work'),
		tags: z
			.string()
			.min(1)
			.optional()
			.describe('Worker tags, with commas between them'),
	}),
	'jobs.startNow': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'jobs.cancelMany': z.strictObject({
		job_ids: z
			.array(z.guid())
			.min(1)
			.max(100)
			.describe('Runs to stop, up to 100'),
	}),
	'jobs.listRecent': z.strictObject({
		folder: plainName.optional().describe('Only items in this folder'),
	}),
	'jobs.list': z.strictObject({
		created_by: z
			.string()
			.min(1)
			.optional()
			.describe('Username of the person who made or started it'),
		label: z.string().min(1).optional().describe('Only items with this label'),
		parent_job: z
			.string()
			.optional()
			.describe('Only the steps of this flow run'),
		script_path_exact: itemPath
			.optional()
			.describe('Path of the script or flow'),
		script_path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only scripts and flows whose path starts with this'),
		schedule_path: itemPath
			.optional()
			.describe('Path of the schedule that started it'),
		created_before: z
			.string()
			.optional()
			.describe('Only runs created before this time'),
		created_after: z
			.string()
			.optional()
			.describe('Only runs created after this time'),
		running: z
			.boolean()
			.optional()
			.describe('true for runs that are under way, false for those that wait'),
		job_kinds: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Kinds of run, with commas between them: script, flow, preview, dependencies',
			),
		suspended: z
			.boolean()
			.optional()
			.describe('true for flow runs that wait for an approval'),
		tag: z.string().min(1).optional().describe('Worker tag'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		trigger_kind: z
			.string()
			.min(1)
			.optional()
			.describe('What started it, such as schedule, http or webhook'),
		has_null_parent: z
			.boolean()
			.optional()
			.describe('true leaves out the steps of flows'),
		status: z
			.enum(['success', 'failure', 'canceled', 'skipped'])
			.optional()
			.describe('How it ended'),
	}),
	'jobs.get': z.strictObject({ id: z.guid().describe('Run, from jobs.list') }),
	'jobs.getLogs': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'jobs.getFlowLogs': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'jobs.getFlowResults': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
		max_result_len: z
			.number()
			.int()
			.min(1)
			.max(30000)
			.optional()
			.describe(
				'Most characters of each result to give, up to 30000. Left out, 2000',
			),
		step: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this step, such as b, or b[12]/c for step c in the 12th round of loop b',
			),
	}),
	'jobs.getArguments': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'jobs.getResult': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'jobs.waitForResult': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
		wait_seconds: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe('How long to wait, up to 20. Left out, 10'),
	}),
	'jobs.deleteContent': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'jobs.resolve': z.strictObject({
		job_ids: z
			.array(z.guid())
			.min(1)
			.max(100)
			.describe('Failed or cancelled runs, up to 100'),
		note: z
			.string()
			.min(1)
			.optional()
			.describe(
				'What was done about it. The Community Edition does not keep it',
			),
	}),
	'jobs.unresolve': z.strictObject({
		job_ids: z
			.array(z.guid())
			.min(1)
			.max(100)
			.describe('Runs to mark as open again, up to 100'),
	}),
	'jobs.cancel': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
		reason: z.string().min(1).optional().describe('Why, shown with the run'),
	}),
	'jobs.forceCancel': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
		reason: z.string().min(1).optional().describe('Why, shown with the run'),
	}),
	'approvals.answer': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
		approved: z
			.boolean()
			.describe('true gives this approval, false ends the flow'),
		payload: values
			.optional()
			.describe(
				'What to give to the next step, as the form of the approval asks',
			),
	}),
	'approvals.get': z.strictObject({
		id: z.guid().describe('Run, from jobs.list'),
	}),
	'schedules.preview': z.strictObject({
		schedule: cron.describe(
			'When it runs, in six fields that start with seconds. Weekdays are written as MON to SUN',
		),
		timezone: timezone.describe('Timezone the schedule is in'),
	}),
	'schedules.create': z.strictObject({
		path: itemPath.describe('Path to save it at'),
		schedule: cron.describe(
			'When it runs, in six fields that start with seconds. Weekdays are written as MON to SUN',
		),
		timezone: timezone.describe('Timezone the schedule is in'),
		script_path: itemPath.describe('Script or flow it runs'),
		is_flow: z.boolean().describe('Whether script_path is a flow'),
		enabled: z.boolean().describe('Start at once. false saves it switched off'),
		args: values
			.optional()
			.describe(
				'Arguments of every run. They replace all the arguments it had',
			),
		summary: z.string().min(1).optional().describe('Short title'),
		description: z
			.string()
			.optional()
			.describe('Longer description, in Markdown'),
		no_flow_overlap: z
			.boolean()
			.optional()
			.describe('Skip a run while the one before is still going'),
		paused_until: z.iso
			.datetime({ offset: true })
			.nullable()
			.optional()
			.describe('Hold runs back until this time. null ends the pause'),
		on_failure: z
			.string()
			.regex(
				/^(script|flow)(\/[\w-]+){3,}$/,
				'Write it as script/f/<folder>/<name> or flow/f/<folder>/<name>',
			)
			.nullable()
			.optional()
			.describe(
				'What to run when a run fails, with script/ or flow/ before the path. null removes it',
			),
		labels: z
			.array(z.string().min(1).max(50))
			.max(50)
			.optional()
			.describe('Labels. They replace the ones it had'),
	}),
	'schedules.update': z
		.strictObject({
			path: itemPath.describe('Schedule, from schedules.list'),
			schedule: cron
				.optional()
				.describe(
					'When it runs, in six fields that start with seconds. Weekdays are written as MON to SUN',
				),
			timezone: timezone.optional().describe('Timezone the schedule is in'),
			args: values
				.optional()
				.describe(
					'Arguments of every run. They replace all the arguments it had',
				),
			summary: z.string().min(1).optional().describe('Short title'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			no_flow_overlap: z
				.boolean()
				.optional()
				.describe('Skip a run while the one before is still going'),
			paused_until: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Hold runs back until this time. null ends the pause'),
			on_failure: z
				.string()
				.regex(
					/^(script|flow)(\/[\w-]+){3,}$/,
					'Write it as script/f/<folder>/<name> or flow/f/<folder>/<name>',
				)
				.nullable()
				.optional()
				.describe(
					'What to run when a run fails, with script/ or flow/ before the path. null removes it',
				),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
		})
		.refine(
			({ path: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'schedules.setEnabled': z.strictObject({
		path: itemPath.describe('Schedule, from schedules.list'),
		enabled: z.boolean().describe('true switches it on, false off'),
	}),
	'schedules.delete': z.strictObject({
		path: itemPath.describe('Schedule, from schedules.list'),
	}),
	'schedules.get': z.strictObject({
		path: itemPath.describe('Schedule, from schedules.list'),
	}),
	'schedules.exists': z.strictObject({
		path: itemPath.describe('Schedule, from schedules.list'),
	}),
	'schedules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		path: itemPath.optional().describe('Only schedules of this script or flow'),
		is_flow: z
			.boolean()
			.optional()
			.describe(
				'true for those that run a flow, false for those that run a script',
			),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		broad_filter: z
			.string()
			.min(1)
			.optional()
			.describe('Text to find in any field'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'schedules.listWithRuns': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'httpRoutes.create': z
		.strictObject({
			path: itemPath.describe('Path to save it at'),
			mode: z
				.enum(['enabled', 'disabled'])
				.describe('Whether it answers at once'),
			route_path: z
				.string()
				.regex(
					/^[\w:*][\w:*.\/-]*$/,
					'Without a leading slash, such as orders/:id',
				)
				.describe(
					'Address of the route after /api/r/, without a leading slash. A part such as :id is an argument',
				),
			script_path: itemPath.describe('Script or flow it runs'),
			is_flow: z.boolean().describe('Whether script_path is a flow'),
			http_method: z
				.enum(['post', 'get', 'put', 'patch', 'delete'])
				.describe('Method it answers to'),
			authentication_method: z
				.enum([
					'windmill',
					'none',
					'api_key',
					'basic_http',
					'custom_script',
					'signature',
				])
				.describe(
					'Who can call it. none lets anyone on the internet run it, windmill asks for a Windmill token, the others use authentication_resource_path. custom_script also needs raw_string: true',
				),
			authentication_resource_path: itemPath
				.optional()
				.describe(
					'Resource with the login, for api_key, basic_http, custom_script and signature',
				),
			workspaced_route: z
				.boolean()
				.optional()
				.describe('Put the workspace id before the route in the address'),
			summary: z.string().min(1).optional().describe('Short title'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			request_type: z
				.enum(['sync', 'async', 'sync_sse'])
				.optional()
				.describe(
					'sync answers with the result, async with the id of the run, sync_sse streams it',
				),
			wrap_body: z
				.boolean()
				.optional()
				.describe('Give the whole request body as one argument called body'),
			raw_string: z
				.boolean()
				.optional()
				.describe('Also give the request body as text, as raw_string'),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
		})
		.refine(
			(v) =>
				v.authentication_method !== 'custom_script' || v.raw_string === true,
			'custom_script needs raw_string: true',
		)
		.refine(
			(v) =>
				['none', 'windmill'].includes(v.authentication_method) ||
				v.authentication_resource_path !== undefined,
			'This authentication_method needs authentication_resource_path',
		),
	'httpRoutes.update': z
		.strictObject({
			path: itemPath.describe('HTTP route, from httpRoutes.list'),
			route_path: z
				.string()
				.regex(
					/^[\w:*][\w:*.\/-]*$/,
					'Without a leading slash, such as orders/:id',
				)
				.optional()
				.describe(
					'Address of the route after /api/r/, without a leading slash. A part such as :id is an argument',
				),
			script_path: itemPath.optional().describe('Script or flow it runs'),
			is_flow: z.boolean().optional().describe('Whether script_path is a flow'),
			http_method: z
				.enum(['post', 'get', 'put', 'patch', 'delete'])
				.optional()
				.describe('Method it answers to'),
			authentication_method: z
				.enum([
					'windmill',
					'none',
					'api_key',
					'basic_http',
					'custom_script',
					'signature',
				])
				.optional()
				.describe(
					'Who can call it. none lets anyone on the internet run it, windmill asks for a Windmill token, the others use authentication_resource_path. custom_script also needs raw_string: true',
				),
			authentication_resource_path: itemPath
				.optional()
				.describe(
					'Resource with the login, for api_key, basic_http, custom_script and signature',
				),
			workspaced_route: z
				.boolean()
				.optional()
				.describe('Put the workspace id before the route in the address'),
			summary: z.string().min(1).optional().describe('Short title'),
			description: z
				.string()
				.optional()
				.describe('Longer description, in Markdown'),
			request_type: z
				.enum(['sync', 'async', 'sync_sse'])
				.optional()
				.describe(
					'sync answers with the result, async with the id of the run, sync_sse streams it',
				),
			wrap_body: z
				.boolean()
				.optional()
				.describe('Give the whole request body as one argument called body'),
			raw_string: z
				.boolean()
				.optional()
				.describe('Also give the request body as text, as raw_string'),
			labels: z
				.array(z.string().min(1).max(50))
				.max(50)
				.optional()
				.describe('Labels. They replace the ones it had'),
		})
		.refine(
			({ path: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'httpRoutes.delete': z.strictObject({
		path: itemPath.describe('HTTP route, from httpRoutes.list'),
	}),
	'httpRoutes.get': z.strictObject({
		path: itemPath.describe('HTTP route, from httpRoutes.list'),
	}),
	'httpRoutes.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		path: itemPath.optional().describe('Only routes of this script or flow'),
		is_flow: z
			.boolean()
			.optional()
			.describe(
				'true for those that run a flow, false for those that run a script',
			),
		path_start: z
			.string()
			.min(1)
			.optional()
			.describe('Only paths that start with this, such as f/shop/'),
		label: z.string().min(1).optional().describe('Only items with this label'),
	}),
	'httpRoutes.exists': z.strictObject({
		path: itemPath.describe('HTTP route, from httpRoutes.list'),
	}),
	'httpRoutes.checkAddress': z.strictObject({
		route_path: z
			.string()
			.regex(
				/^[\w:*][\w:*.\/-]*$/,
				'Without a leading slash, such as orders/:id',
			)
			.describe(
				'Address of the route after /api/r/, without a leading slash. A part such as :id is an argument',
			),
		http_method: z
			.enum(['post', 'get', 'put', 'patch', 'delete'])
			.describe('Method it answers to'),
		trigger_path: itemPath
			.optional()
			.describe('Route to leave out of the check, when you change one'),
		workspaced_route: z
			.boolean()
			.optional()
			.describe('Put the workspace id before the route in the address'),
	}),
	'httpRoutes.setMode': z.strictObject({
		path: itemPath.describe('HTTP route, from httpRoutes.list'),
		mode: z
			.enum(['disabled', 'enabled'])
			.describe('enabled answers calls, disabled refuses them'),
	}),
	'groups.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'groups.create': z.strictObject({
		name: plainName.describe('Name'),
		summary: z.string().min(1).optional().describe('What it is for'),
	}),
	'groups.update': z.strictObject({
		name: plainName.describe('Group, from groups.list'),
		summary: z.string().describe('What it is for'),
	}),
	'groups.delete': z.strictObject({
		name: plainName.describe('Group, from groups.list'),
	}),
	'groups.get': z.strictObject({
		name: plainName.describe('Group, from groups.list'),
	}),
	'groups.addUser': z.strictObject({
		name: plainName.describe('Group, from groups.list'),
		username: plainName.describe('Username, from users.list'),
	}),
	'groups.removeUser': z.strictObject({
		name: plainName.describe('Group, from groups.list'),
		username: plainName.describe('Username, from groups.get'),
	}),
	'folders.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'folders.create': z.strictObject({
		name: plainName.describe('Name, used in paths as f/ /'),
		display_name: z.string().min(1).optional().describe('Name to show'),
		summary: z.string().min(1).optional().describe('What it is for'),
	}),
	'folders.update': z
		.strictObject({
			name: plainName.describe('Folder, from folders.list'),
			display_name: z.string().min(1).optional().describe('Name to show'),
			summary: z.string().optional().describe('What it is for'),
		})
		.refine(
			({ name: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'folders.delete': z.strictObject({
		name: plainName.describe('Folder, from folders.list'),
	}),
	'folders.get': z.strictObject({
		name: plainName.describe('Folder, from folders.list'),
	}),
	'folders.getUsage': z.strictObject({
		name: plainName.describe('Folder, from folders.list'),
	}),
	'folders.addOwner': z.strictObject({
		name: plainName.describe('Folder, from folders.list'),
		owner: z
			.string()
			.regex(/^[ug]\/[\w-]+$/, 'Write it as u/<user> or g/<group>')
			.describe('Person or group'),
	}),
	'folders.removeOwner': z.strictObject({
		name: plainName.describe('Folder, from folders.list'),
		owner: z
			.string()
			.regex(/^[ug]\/[\w-]+$/, 'Write it as u/<user> or g/<group>')
			.describe('Person or group'),
	}),
	'workers.list': z.strictObject({}),
	'workers.getQueue': z.strictObject({}),
	'sharing.get': z.strictObject({
		path: z
			.union([itemPath, plainName])
			.describe('Path of the item, or the name of the folder or group'),
		kind: segment.describe('Kind of item. group_ is a group'),
	}),
	'sharing.add': z.strictObject({
		path: z
			.union([itemPath, plainName])
			.describe('Path of the item, or the name of the folder or group'),
		kind: segment.describe('Kind of item. group_ is a group'),
		owner: z
			.string()
			.regex(/^[ug]\/[\w-]+$/, 'Write it as u/<user> or g/<group>')
			.describe('Person or group'),
		write: z
			.boolean()
			.describe(
				'true lets them change it, false only read or run it. For a group_, true makes them an admin of the group',
			),
	}),
	'sharing.remove': z.strictObject({
		path: z
			.union([itemPath, plainName])
			.describe('Path of the item, or the name of the folder or group'),
		kind: segment.describe('Kind of item. group_ is a group'),
		owner: z
			.string()
			.regex(/^[ug]\/[\w-]+$/, 'Write it as u/<user> or g/<group>')
			.describe('Person or group'),
	}),
	'inputs.listUsed': z.strictObject({
		runnable_id: itemPath.describe('Path of the script or flow'),
		runnable_type: z.enum(['ScriptPath', 'FlowPath']).describe('Kind of item'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'inputs.getArguments': z.strictObject({
		id: z.guid().describe('Saved input, from inputs.list'),
	}),
	'inputs.list': z.strictObject({
		runnable_id: itemPath.describe('Path of the script or flow'),
		runnable_type: z.enum(['ScriptPath', 'FlowPath']).describe('Kind of item'),
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'inputs.create': z.strictObject({
		runnable_id: itemPath.describe('Path of the script or flow'),
		runnable_type: z.enum(['ScriptPath', 'FlowPath']).describe('Kind of item'),
		name: z.string().min(1).describe('Name'),
		args: values.describe('Arguments by name'),
	}),
	'inputs.update': z.strictObject({
		id: z.guid().describe('Saved input, from inputs.list'),
		name: z.string().min(1).describe('Name'),
		is_public: z
			.boolean()
			.describe('true shows it to everyone who can see the script or flow'),
	}),
	'inputs.delete': z.strictObject({
		id: z.guid().describe('Saved input, from inputs.list'),
	}),
};

export const windmillEndpointOutputSchemas = {
	'auditLog.get': z.looseObject({
		workspace_id: text.nullish(),
		id: count,
		timestamp: text.nullish(),
		username: text.nullish(),
		operation: text.nullish(),
		action_kind: text.nullish(),
		resource: text.nullish(),
		parameters: z.looseObject({ redacted: text.nullish() }).nullish(),
		span: text.nullish(),
	}),
	'auditLog.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			id: count.nullish(),
			timestamp: text.nullish(),
			username: text.nullish(),
			operation: text.nullish(),
			action_kind: text.nullish(),
			resource: text.nullish(),
			parameters: z.looseObject({ redacted: text.nullish() }).nullish(),
			span: text.nullish(),
			token_label: text.nullish(),
			token_owner: text.nullish(),
		}),
	),
	'trash.list': z.array(
		z.looseObject({
			id: count.nullish(),
			workspace_id: text.nullish(),
			item_kind: text.nullish(),
			item_path: text.nullish(),
			deleted_by: text.nullish(),
			deleted_at: text.nullish(),
			expires_at: text.nullish(),
		}),
	),
	'trash.get': z.looseObject({
		id: count,
		workspace_id: text.nullish(),
		item_kind: text.nullish(),
		item_path: text.nullish(),
		item_data: open.nullish(),
		deleted_by: text.nullish(),
		deleted_at: text.nullish(),
		expires_at: text.nullish(),
	}),
	'trash.restore': z.looseObject({ message: text }),
	'trash.delete': z.looseObject({ message: text }),
	'trash.empty': z.looseObject({ message: text }),
	'users.get': z.looseObject({
		workspace_id: text.nullish(),
		email: text.nullish(),
		username: text,
		is_admin: flag.nullish(),
		created_at: text.nullish(),
		operator: flag.nullish(),
		disabled: flag.nullish(),
		role: text.nullish(),
		added_via: z
			.looseObject({ source: text.nullish(), self_joined: flag.nullish() })
			.nullish(),
		is_service_account: flag.nullish(),
		has_instance_account: flag.nullish(),
	}),
	'users.update': z.looseObject({ message: text }),
	'users.remove': z.looseObject({ message: text }),
	'users.previewRemoval': z.looseObject({
		owned: map.nullish(),
		executing_on_behalf: map.nullish(),
		referencing: map.nullish(),
		tokens: z.array(open).nullish(),
		http_triggers: count.nullish(),
		email_triggers: count.nullish(),
	}),
	'workspaces.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			owner: text.nullish(),
			deleted: flag.nullish(),
			premium: flag.nullish(),
			is_dev_workspace: flag.nullish(),
			parent_workspace_id: text.nullish(),
		}),
	),
	'users.whoami': z.looseObject({
		workspace_id: text.nullish(),
		email: text.nullish(),
		username: text,
		is_admin: flag.nullish(),
		is_super_admin: flag.nullish(),
		created_at: text.nullish(),
		groups: z.array(text).nullish(),
		operator: flag.nullish(),
		disabled: flag.nullish(),
		role: text.nullish(),
		folders_read: z.array(text).nullish(),
		folders: z.array(text).nullish(),
		folders_owners: z.array(text).nullish(),
		name: text.nullish(),
		is_service_account: flag.nullish(),
		non_member: flag.nullish(),
	}),
	'users.invite': z.looseObject({ message: text }),
	'users.add': z.looseObject({ message: text }),
	'users.revokeInvite': z.looseObject({ message: text }),
	'users.listInvites': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			email: text.nullish(),
			is_admin: flag.nullish(),
			operator: flag.nullish(),
			role: text.nullish(),
		}),
	),
	'users.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			email: text.nullish(),
			username: text.nullish(),
			is_admin: flag.nullish(),
			created_at: text.nullish(),
			operator: flag.nullish(),
			disabled: flag.nullish(),
			role: text.nullish(),
			is_service_account: flag.nullish(),
			has_instance_account: flag.nullish(),
			added_via: z
				.looseObject({ source: text.nullish(), self_joined: flag.nullish() })
				.nullish(),
		}),
	),
	'tokens.delete': z.looseObject({ message: text }),
	'tokens.list': z.array(
		z.looseObject({
			label: text.nullish(),
			token_prefix: text.nullish(),
			created_at: text.nullish(),
			last_used_at: text.nullish(),
			read_only: flag.nullish(),
			admin: flag.nullish(),
			super_admin: flag.nullish(),
			risks: z.array(text).nullish(),
			expiration: text.nullish(),
		}),
	),
	'variables.create': z.looseObject({ message: text }),
	'variables.delete': z.looseObject({ message: text }),
	'variables.update': z.looseObject({ message: text }),
	'variables.get': z.looseObject({
		workspace_id: text.nullish(),
		path: text,
		is_secret: flag.nullish(),
		description: text.nullish(),
		extra_perms: open.nullish(),
		is_oauth: flag.nullish(),
		is_linked: flag.nullish(),
		labels: z.array(text).nullish(),
		ws_specific: flag.nullish(),
		edited_at: text.nullish(),
		edited_by: text.nullish(),
		is_draft: flag.nullish(),
	}),
	'variables.getSecret': z.looseObject({ value: text }),
	'variables.exists': z.looseObject({ exists: flag }),
	'variables.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			path: text.nullish(),
			is_secret: flag.nullish(),
			description: text.nullish(),
			extra_perms: open.nullish(),
			is_oauth: flag.nullish(),
			is_linked: flag.nullish(),
			labels: z.array(text).nullish(),
			ws_specific: flag.nullish(),
			edited_at: text.nullish(),
			edited_by: text.nullish(),
			is_draft: flag.nullish(),
			value: open.nullish(),
		}),
	),
	'resources.create': z.looseObject({ message: text }),
	'resources.delete': z.looseObject({ message: text }),
	'resources.update': z.looseObject({ message: text }),
	'resources.listVersions': z.looseObject({
		versions: z.array(
			z.looseObject({
				id: count.nullish(),
				version: count.nullish(),
				created_at: text.nullish(),
				created_by: text.nullish(),
			}),
		),
		versioned: flag.nullish(),
	}),
	'resources.restoreVersion': z.looseObject({ message: text }),
	'resources.get': z.looseObject({
		workspace_id: text.nullish(),
		path: text,
		value: open.nullish(),
		description: text.nullish(),
		resource_type: text.nullish(),
		extra_perms: open.nullish(),
		created_by: text.nullish(),
		edited_at: text.nullish(),
		is_linked: flag.nullish(),
		labels: z.array(text).nullish(),
		ws_specific: flag.nullish(),
		is_draft: flag.nullish(),
	}),
	'resources.getWithSecrets': z.looseObject({ value: open }),
	'resources.exists': z.looseObject({ exists: flag }),
	'resources.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			path: text.nullish(),
			description: text.nullish(),
			resource_type: text.nullish(),
			extra_perms: open.nullish(),
			created_by: text.nullish(),
			edited_at: text.nullish(),
			is_linked: flag.nullish(),
			labels: z.array(text).nullish(),
			ws_specific: flag.nullish(),
			is_draft: flag.nullish(),
		}),
	),
	'resources.createType': z.looseObject({ message: text }),
	'resources.deleteType': z.looseObject({ message: text }),
	'resources.updateType': z.looseObject({ message: text }),
	'resources.getType': z.looseObject({
		workspace_id: text.nullish(),
		name: text,
		schema: open.nullish(),
		description: text.nullish(),
		created_by: text.nullish(),
		edited_at: text.nullish(),
		is_fileset: flag.nullish(),
	}),
	'resources.listTypes': z.array(text),
	'scripts.list': z.array(
		z.looseObject({
			hash: text.nullish(),
			path: text.nullish(),
			summary: text.nullish(),
			created_at: text.nullish(),
			archived: flag.nullish(),
			extra_perms: open.nullish(),
			language: text.nullish(),
			starred: flag.nullish(),
			description: text.nullish(),
			has_deploy_errors: flag.nullish(),
			ws_error_handler_muted: flag.nullish(),
			kind: text.nullish(),
			labels: z.array(text).nullish(),
		}),
	),
	'scripts.create': z.looseObject({ hash: text }),
	'scripts.update': z.looseObject({ hash: text }),
	'workers.listTags': z.array(text),
	'scripts.archive': z.looseObject({ message: text }),
	'scripts.archiveVersion': z.looseObject({
		hash: text.nullish(),
		path: text.nullish(),
		archived: flag,
	}),
	'scripts.delete': z.looseObject({ message: text }),
	'scripts.get': z.looseObject({
		workspace_id: text.nullish(),
		hash: text.nullish(),
		path: text,
		parent_hashes: z.array(text).nullish(),
		summary: text.nullish(),
		description: text.nullish(),
		content: text.nullish(),
		created_by: text.nullish(),
		created_at: text.nullish(),
		archived: flag.nullish(),
		schema: open.nullish(),
		deleted: flag.nullish(),
		is_template: flag.nullish(),
		extra_perms: open.nullish(),
		lock: text.nullish(),
		language: text.nullish(),
		kind: text.nullish(),
		ws_error_handler_muted: flag.nullish(),
		assets: z.array(open).nullish(),
		labels: z.array(text).nullish(),
		is_draft: flag.nullish(),
	}),
	'scripts.countTriggers': z.looseObject({
		schedule_count: count.nullish(),
		http_routes_count: count.nullish(),
		webhook_count: count.nullish(),
		email_count: count.nullish(),
		default_email_count: count.nullish(),
		websocket_count: count.nullish(),
		kafka_count: count.nullish(),
		nats_count: count.nullish(),
		postgres_count: count.nullish(),
		mqtt_count: count.nullish(),
		amqp_count: count.nullish(),
		sqs_count: count.nullish(),
		gcp_count: count.nullish(),
		azure_count: count.nullish(),
		nextcloud_count: count.nullish(),
		google_count: count.nullish(),
		github_count: count.nullish(),
	}),
	'scripts.listVersions': z.array(
		z.looseObject({
			script_hash: text.nullish(),
			created_at: text.nullish(),
			created_by: text.nullish(),
			deployment_msg: text.nullish(),
		}),
	),
	'scripts.setVersionNote': z.looseObject({ message: text }),
	'scripts.exists': z.looseObject({ exists: flag }),
	'scripts.getVersion': z.looseObject({
		workspace_id: text.nullish(),
		hash: text,
		path: text.nullish(),
		summary: text.nullish(),
		description: text.nullish(),
		content: text.nullish(),
		created_by: text.nullish(),
		created_at: text.nullish(),
		archived: flag.nullish(),
		schema: open.nullish(),
		deleted: flag.nullish(),
		is_template: flag.nullish(),
		extra_perms: open.nullish(),
		lock: text.nullish(),
		language: text.nullish(),
		kind: text.nullish(),
		ws_error_handler_muted: flag.nullish(),
		timeout: count.nullish(),
		assets: z.array(open).nullish(),
		labels: z.array(text).nullish(),
	}),
	'scripts.getDeploymentStatus': z.looseObject({
		lock: text.nullish(),
		job_id: text.nullish(),
	}),
	'jobs.runScript': z.looseObject({ jobId: text }),
	'approvals.list': z.looseObject({
		approvals: z.array(
			z.looseObject({
				job_id: text.nullish(),
				flow_path: text.nullish(),
				flow_summary: text.nullish(),
				step_id: text.nullish(),
				started_by: text.nullish(),
				created_at: text.nullish(),
				approvals: count.nullish(),
				required_approvals: count.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'runnables.search': z.looseObject({
		items: z.array(
			z.looseObject({
				type: text.nullish(),
				path: text.nullish(),
				summary: text.nullish(),
				workspace_id: text.nullish(),
				extra_perms: open.nullish(),
				starred: flag.nullish(),
				archived: flag.nullish(),
				is_draft: flag.nullish(),
				labels: z.array(text).nullish(),
				ws_error_handler_muted: flag.nullish(),
				edited_at: text.nullish(),
				hash: text.nullish(),
				language: text.nullish(),
				kind: text.nullish(),
				use_codebase: flag.nullish(),
				has_deploy_errors: flag.nullish(),
			}),
		),
	}),
	'flows.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			path: text.nullish(),
			summary: text.nullish(),
			description: text.nullish(),
			edited_by: text.nullish(),
			edited_at: text.nullish(),
			archived: flag.nullish(),
			extra_perms: open.nullish(),
			starred: flag.nullish(),
			ws_error_handler_muted: flag.nullish(),
			labels: z.array(text).nullish(),
			is_draft: flag.nullish(),
		}),
	),
	'flows.listVersions': z.array(
		z.looseObject({
			id: count.nullish(),
			created_at: text.nullish(),
			created_by: text.nullish(),
			deployment_msg: text.nullish(),
		}),
	),
	'flows.getVersion': z.looseObject({
		workspace_id: text.nullish(),
		path: text,
		summary: text.nullish(),
		description: text.nullish(),
		value: open.nullish(),
		edited_by: text.nullish(),
		edited_at: text.nullish(),
		archived: flag.nullish(),
		schema: open.nullish(),
		extra_perms: open.nullish(),
		labels: z.array(text).nullish(),
	}),
	'flows.setVersionNote': z.looseObject({ message: text }),
	'flows.get': z.looseObject({
		workspace_id: text.nullish(),
		path: text,
		summary: text.nullish(),
		description: text.nullish(),
		value: open.nullish(),
		edited_by: text.nullish(),
		edited_at: text.nullish(),
		archived: flag.nullish(),
		schema: open.nullish(),
		extra_perms: open.nullish(),
		labels: z.array(text).nullish(),
		version_id: count.nullish(),
		is_draft: flag.nullish(),
	}),
	'flows.getDeploymentStatus': z.looseObject({ job_id: text }),
	'flows.countTriggers': z.looseObject({
		schedule_count: count.nullish(),
		http_routes_count: count.nullish(),
		webhook_count: count.nullish(),
		email_count: count.nullish(),
		default_email_count: count.nullish(),
		websocket_count: count.nullish(),
		kafka_count: count.nullish(),
		nats_count: count.nullish(),
		postgres_count: count.nullish(),
		mqtt_count: count.nullish(),
		amqp_count: count.nullish(),
		sqs_count: count.nullish(),
		gcp_count: count.nullish(),
		azure_count: count.nullish(),
		nextcloud_count: count.nullish(),
		google_count: count.nullish(),
		github_count: count.nullish(),
	}),
	'flows.exists': z.looseObject({ exists: flag }),
	'flows.create': z.looseObject({ message: text }),
	'flows.update': z.looseObject({ message: text }),
	'flows.setArchived': z.looseObject({ archived: flag }),
	'flows.delete': z.looseObject({ message: text }),
	'apps.list': z.array(
		z.looseObject({
			id: count.nullish(),
			workspace_id: text.nullish(),
			path: text.nullish(),
			summary: text.nullish(),
			version: count.nullish(),
			extra_perms: open.nullish(),
			execution_mode: text.nullish(),
			starred: flag.nullish(),
			edited_at: text.nullish(),
		}),
	),
	'apps.exists': z.looseObject({ exists: flag }),
	'apps.get': z.looseObject({
		id: count.nullish(),
		path: text,
		summary: text.nullish(),
		policy: open.nullish(),
		versions: z.array(count).nullish(),
		value: open.nullish(),
		created_by: text.nullish(),
		created_at: text.nullish(),
		extra_perms: open.nullish(),
		raw_app: flag.nullish(),
		is_draft: flag.nullish(),
	}),
	'apps.listVersions': z.array(
		z.looseObject({
			app_id: count.nullish(),
			version: count.nullish(),
			created_by: text.nullish(),
			created_at: text.nullish(),
		}),
	),
	'apps.delete': z.looseObject({ message: text }),
	'jobs.runFlow': z.looseObject({ jobId: text }),
	'jobs.rerun': z.looseObject({
		jobIds: z.array(text).nullish(),
		left_out: z
			.array(z.looseObject({ id: text.nullish(), reason: text.nullish() }))
			.nullish(),
	}),
	'jobs.runScriptVersion': z.looseObject({ jobId: text }),
	'jobs.runCode': z.looseObject({ jobId: text }),
	'jobs.runFlowSteps': z.looseObject({ jobId: text }),
	'jobs.listQueue': z.array(
		z.looseObject({
			id: text.nullish(),
			running: flag.nullish(),
			canceled: flag.nullish(),
			created_by: text.nullish(),
			created_at: text.nullish(),
			scheduled_for: text.nullish(),
			job_kind: text.nullish(),
			is_flow_step: flag.nullish(),
			email: text.nullish(),
			suspend: count.nullish(),
			tag: text.nullish(),
			priority: count.nullish(),
			workspace_id: text.nullish(),
			started_at: text.nullish(),
			script_hash: text.nullish(),
			script_path: text.nullish(),
		}),
	),
	'jobs.countQueue': z.looseObject({
		database_length: count,
		suspended: count.nullish(),
	}),
	'jobs.countCompleted': z.looseObject({ count: count }),
	'jobs.startNow': z.looseObject({ message: text }),
	'jobs.cancelMany': z.looseObject({
		cancelled: z.array(text).nullish(),
		left_out: z.array(text).nullish(),
	}),
	'jobs.listRecent': z.looseObject({
		window_hours: count.nullish(),
		capped: flag.nullish(),
		total_runs: count.nullish(),
		failed_runs: count.nullish(),
		failing_items: count.nullish(),
		running_items: count.nullish(),
		items: z.array(
			z.looseObject({
				path: text.nullish(),
				kind: text.nullish(),
				summary: text.nullish(),
				status: text.nullish(),
				failed_runs: count.nullish(),
				runs: z
					.array(
						z.looseObject({
							id: text.nullish(),
							status: text.nullish(),
							ran_at: text.nullish(),
							duration_ms: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		hidden_items: z.array(open).nullish(),
	}),
	'jobs.list': z.array(
		z.looseObject({
			type: text.nullish(),
			workspace_id: text.nullish(),
			id: text.nullish(),
			created_by: text.nullish(),
			created_at: text.nullish(),
			started_at: text.nullish(),
			canceled: flag.nullish(),
			job_kind: text.nullish(),
			permissioned_as: text.nullish(),
			is_flow_step: flag.nullish(),
			email: text.nullish(),
			visible_to_owner: flag.nullish(),
			tag: text.nullish(),
			priority: count.nullish(),
			is_retry: flag.nullish(),
			trigger_kind: text.nullish(),
			worker: text.nullish(),
			script_path: text.nullish(),
			script_hash: text.nullish(),
			labels: z.array(text).nullish(),
			completed_at: text.nullish(),
			duration_ms: count.nullish(),
			success: flag.nullish(),
			deleted: flag.nullish(),
			language: text.nullish(),
			is_skipped: flag.nullish(),
			mem_peak: count.nullish(),
			resolved: flag.nullish(),
		}),
	),
	'jobs.get': z.looseObject({
		type: text.nullish(),
		workspace_id: text.nullish(),
		id: text,
		created_by: text.nullish(),
		created_at: text.nullish(),
		started_at: text.nullish(),
		completed_at: text.nullish(),
		duration_ms: count.nullish(),
		success: flag.nullish(),
		script_path: text.nullish(),
		args: open.nullish(),
		result: open.nullish(),
		deleted: flag.nullish(),
		canceled: flag.nullish(),
		job_kind: text.nullish(),
		permissioned_as: text.nullish(),
		is_flow_step: flag.nullish(),
		is_skipped: flag.nullish(),
		email: text.nullish(),
		visible_to_owner: flag.nullish(),
		tag: text.nullish(),
		priority: count.nullish(),
		is_retry: flag.nullish(),
		resolved: flag.nullish(),
		worker: text.nullish(),
		parent_job: text.nullish(),
		language: text.nullish(),
		mem_peak: count.nullish(),
		raw_code: text.nullish(),
	}),
	'jobs.getLogs': z.looseObject({ log: text }),
	'jobs.getFlowLogs': z.looseObject({ log: text }),
	'jobs.getFlowResults': z.looseObject({
		entries: z.array(
			z.looseObject({
				job_id: text.nullish(),
				label: text.nullish(),
				kind: text.nullish(),
				step_path: text.nullish(),
				depth: count.nullish(),
				sibling_index: count.nullish(),
				sibling_count: count.nullish(),
				status: text.nullish(),
				success: flag.nullish(),
				duration_ms: count.nullish(),
				started_at: text.nullish(),
				result_prefix: text.nullish(),
				result_length: count.nullish(),
				flow_step_id: text.nullish(),
				parent_module_type: text.nullish(),
			}),
		),
	}),
	'jobs.getArguments': z.looseObject({ args: open }),
	'jobs.getResult': z.looseObject({ result: open }),
	'jobs.waitForResult': z.looseObject({
		completed: flag.nullish(),
		success: flag.nullish(),
		result: open.nullish(),
		started: flag.nullish(),
	}),
	'jobs.deleteContent': z.looseObject({
		workspace_id: text.nullish(),
		id: text,
		created_by: text.nullish(),
		created_at: text.nullish(),
		started_at: text.nullish(),
		completed_at: text.nullish(),
		duration_ms: count.nullish(),
		success: flag.nullish(),
		script_hash: text.nullish(),
		script_path: text.nullish(),
		deleted: flag,
		canceled: flag.nullish(),
		job_kind: text.nullish(),
		permissioned_as: text.nullish(),
		is_flow_step: flag.nullish(),
		language: text.nullish(),
		is_skipped: flag.nullish(),
		email: text.nullish(),
		visible_to_owner: flag.nullish(),
		mem_peak: count.nullish(),
		tag: text.nullish(),
		priority: count.nullish(),
		labels: z.array(text).nullish(),
		is_retry: flag.nullish(),
		resolved: flag.nullish(),
		resolved_at: text.nullish(),
		resolution_note: text.nullish(),
		resolved_automatically: flag.nullish(),
		trigger_kind: text.nullish(),
		worker: text.nullish(),
	}),
	'jobs.resolve': z.looseObject({ changed: z.array(text) }),
	'jobs.unresolve': z.looseObject({ changed: z.array(text) }),
	'jobs.cancel': z.looseObject({
		message: text.nullish(),
		changed: flag.nullish(),
	}),
	'jobs.forceCancel': z.looseObject({
		message: text.nullish(),
		changed: flag.nullish(),
	}),
	'approvals.answer': z.looseObject({ message: text }),
	'approvals.get': z.looseObject({
		flow_id: text,
		form_schema: z.looseObject({ schema: open.nullish() }).nullish(),
		can_approve: flag.nullish(),
		user_auth_required: flag.nullish(),
		hide_cancel: flag.nullish(),
		skin: text.nullish(),
		flow_summary: text.nullish(),
		required_events: count.nullish(),
		approvers: z.array(open).nullish(),
		view_token: text.nullish(),
	}),
	'schedules.preview': z.array(text),
	'schedules.create': z.looseObject({
		message: text.nullish(),
		permissioned_as: text.nullish(),
		enabled: flag.nullish(),
	}),
	'schedules.update': z.looseObject({ message: text }),
	'schedules.setEnabled': z.looseObject({ message: text }),
	'schedules.delete': z.looseObject({ message: text }),
	'schedules.get': z.looseObject({
		workspace_id: text.nullish(),
		path: text,
		edited_by: text.nullish(),
		edited_at: text.nullish(),
		schedule: text.nullish(),
		timezone: text.nullish(),
		enabled: flag.nullish(),
		script_path: text.nullish(),
		is_flow: flag.nullish(),
		args: open.nullish(),
		extra_perms: open.nullish(),
		email: text.nullish(),
		permissioned_as: text.nullish(),
		ws_error_handler_muted: flag.nullish(),
		no_flow_overlap: flag.nullish(),
		summary: text.nullish(),
		description: text.nullish(),
		cron_version: text.nullish(),
		labels: z.array(text).nullish(),
		is_draft: flag.nullish(),
	}),
	'schedules.exists': z.looseObject({ exists: flag }),
	'schedules.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			path: text.nullish(),
			edited_by: text.nullish(),
			edited_at: text.nullish(),
			schedule: text.nullish(),
			timezone: text.nullish(),
			enabled: flag.nullish(),
			script_path: text.nullish(),
			is_flow: flag.nullish(),
			summary: text.nullish(),
			extra_perms: open.nullish(),
			labels: z.array(text).nullish(),
			is_draft: flag.nullish(),
		}),
	),
	'schedules.listWithRuns': z.array(
		z.looseObject({
			path: text.nullish(),
			jobs: z.array(open).nullish(),
			late_run_streak: count.nullish(),
			missed_occurrences: count.nullish(),
		}),
	),
	'httpRoutes.create': z.looseObject({
		message: text.nullish(),
		permissioned_as: text.nullish(),
		mode: text.nullish(),
	}),
	'httpRoutes.update': z.looseObject({ message: text }),
	'httpRoutes.delete': z.looseObject({ message: text }),
	'httpRoutes.get': z.looseObject({
		workspace_id: text.nullish(),
		path: text,
		script_path: text.nullish(),
		mode: text.nullish(),
		is_flow: flag.nullish(),
		edited_by: text.nullish(),
		permissioned_as: text.nullish(),
		edited_at: text.nullish(),
		extra_perms: open.nullish(),
		labels: z.array(text).nullish(),
		route_path: text.nullish(),
		route_path_key: text.nullish(),
		request_type: text.nullish(),
		authentication_method: text.nullish(),
		http_method: text.nullish(),
		summary: text.nullish(),
		description: text.nullish(),
		is_static_website: flag.nullish(),
		workspaced_route: flag.nullish(),
		wrap_body: flag.nullish(),
		raw_string: flag.nullish(),
		is_draft: flag.nullish(),
	}),
	'httpRoutes.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			path: text.nullish(),
			script_path: text.nullish(),
			mode: text.nullish(),
			is_flow: flag.nullish(),
			edited_by: text.nullish(),
			permissioned_as: text.nullish(),
			edited_at: text.nullish(),
			extra_perms: open.nullish(),
			labels: z.array(text).nullish(),
			is_draft: flag.nullish(),
			route_path: text.nullish(),
			route_path_key: text.nullish(),
			request_type: text.nullish(),
			authentication_method: text.nullish(),
			http_method: text.nullish(),
			summary: text.nullish(),
			description: text.nullish(),
			is_static_website: flag.nullish(),
			workspaced_route: flag.nullish(),
			wrap_body: flag.nullish(),
			raw_string: flag.nullish(),
		}),
	),
	'httpRoutes.exists': z.looseObject({ exists: flag }),
	'httpRoutes.checkAddress': z.looseObject({ taken: flag }),
	'httpRoutes.setMode': z.looseObject({ message: text }),
	'groups.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			name: text.nullish(),
			summary: text.nullish(),
			extra_perms: open.nullish(),
		}),
	),
	'groups.create': z.looseObject({ message: text }),
	'groups.update': z.looseObject({ message: text }),
	'groups.delete': z.looseObject({ message: text }),
	'groups.get': z.looseObject({
		workspace_id: text.nullish(),
		name: text,
		summary: text.nullish(),
		members: z.array(text).nullish(),
		extra_perms: open.nullish(),
	}),
	'groups.addUser': z.looseObject({ message: text }),
	'groups.removeUser': z.looseObject({ message: text }),
	'folders.list': z.array(
		z.looseObject({
			workspace_id: text.nullish(),
			name: text.nullish(),
			display_name: text.nullish(),
			owners: z.array(text).nullish(),
			extra_perms: open.nullish(),
			created_by: text.nullish(),
			edited_at: text.nullish(),
			default_permissioned_as: open.nullish(),
			summary: text.nullish(),
		}),
	),
	'folders.create': z.looseObject({ message: text }),
	'folders.update': z.looseObject({ message: text }),
	'folders.delete': z.looseObject({ message: text }),
	'folders.get': z.looseObject({
		workspace_id: text.nullish(),
		name: text,
		display_name: text.nullish(),
		owners: z.array(text).nullish(),
		extra_perms: open.nullish(),
		summary: text.nullish(),
		created_by: text.nullish(),
		edited_at: text.nullish(),
		default_permissioned_as: open.nullish(),
	}),
	'folders.getUsage': z.looseObject({
		scripts: count.nullish(),
		schedules: count.nullish(),
		flows: count.nullish(),
		apps: count.nullish(),
		resources: count.nullish(),
		agents: count.nullish(),
		variables: count.nullish(),
	}),
	'folders.addOwner': z.looseObject({ message: text }),
	'folders.removeOwner': z.looseObject({ message: text }),
	'workers.list': z.array(
		z.looseObject({
			worker: text.nullish(),
			worker_instance: text.nullish(),
			last_ping: count.nullish(),
			started_at: text.nullish(),
			ip: text.nullish(),
			jobs_executed: count.nullish(),
			custom_tags: z.array(text).nullish(),
			worker_group: text.nullish(),
			wm_version: text.nullish(),
			occupancy_rate: count.nullish(),
			occupancy_rate_15s: count.nullish(),
			memory: count.nullish(),
			memory_usage: count.nullish(),
			wm_memory_usage: count.nullish(),
			job_isolation: text.nullish(),
			native_mode: flag.nullish(),
			draining: flag.nullish(),
			job_stats: z
				.looseObject({
					total: z
						.looseObject({ executed: count.nullish(), failed: count.nullish() })
						.nullish(),
					last_24h: z
						.looseObject({ executed: count.nullish(), failed: count.nullish() })
						.nullish(),
					last_100: z
						.looseObject({ executed: count.nullish(), failed: count.nullish() })
						.nullish(),
				})
				.nullish(),
			occupancy_rate_5m: count.nullish(),
		}),
	),
	'workers.getQueue': z.array(
		z.looseObject({
			tag: text.nullish(),
			waiting: count.nullish(),
			running: count.nullish(),
			workers: count.nullish(),
		}),
	),
	'sharing.get': z.record(z.string(), flag),
	'sharing.add': z.looseObject({ message: text }),
	'sharing.remove': z.looseObject({ message: text }),
	'inputs.listUsed': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			created_at: text.nullish(),
			created_by: text.nullish(),
			is_public: flag.nullish(),
			success: flag.nullish(),
			resolved: flag.nullish(),
		}),
	),
	'inputs.getArguments': z.looseObject({ args: open }),
	'inputs.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			created_at: text.nullish(),
			created_by: text.nullish(),
			is_public: flag.nullish(),
			success: flag.nullish(),
		}),
	),
	'inputs.create': z.looseObject({ id: text }),
	'inputs.update': z.looseObject({ message: text }),
	'inputs.delete': z.looseObject({ message: text }),
};
