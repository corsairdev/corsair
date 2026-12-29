import { z } from 'zod';

// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Id of an alert or report. */
const ksuid = z
	.string()
	.regex(/^[0-9A-Za-z]{27}$/, 'An id of 27 letters and digits');
const numberId = z.string().regex(/^\d{1,20}$/, 'An id of digits, as text');
const folderId = z
	.string()
	.regex(/^[\w-]{1,256}$/, 'The id of a folder, not its name');
/** Streams, templates, destinations and the like are named in the address. */
const itemName = z
	.string()
	.max(256)
	.regex(
		/^(?!\.{1,2}$)[^\s/\\%?#:&'"]([^/\\%?#:&'"]*[^\s/\\%?#:&'"])?$/,
		'A name without / \\ % ? # : & and quotes',
	);
const newName = z
	.string()
	.max(256)
	.regex(
		/^(?!\.{1,2}$)[^\s/\\%?#:&'"]+$/,
		'A name without spaces, / \\ % ? # : & and quotes',
	);
const streamName = z
	.string()
	.max(100)
	.regex(/^[A-Za-z0-9_]+$/, 'Letters, digits and _');
const moment = z.iso.datetime({ offset: true });
/** One log line. The names and values are those of the caller. */
const record = z.record(z.string(), z.json());
const email = z.email().max(254);
/** The scheduler counts weekdays from Sunday as 1, unlike most cron programs, so only their names pass. */
const cron = z
	.string()
	.regex(
		/^\S+( \S+){4} (\*|\?|[a-z]{3}([-,][a-z]{3})*)$/i,
		'Six fields: second, minute, hour, day of the month, month and weekday, with weekdays as MON to SUN. Daily at noon is 0 0 12 * * *',
	);
/** The server silently takes UTC for a name it does not know. */
const timezone = z.string().refine((name) => {
	try {
		return (
			Boolean(new Intl.DateTimeFormat('en', { timeZone: name })) &&
			!/^[+-]/.test(name)
		);
	} catch {
		return false;
	}
}, 'A name such as UTC or Europe/Paris');
const cell = z.union([z.string(), z.number(), z.boolean()]);
const condition = z.strictObject({
	column: z.string().min(1),
	operator: z.enum([
		'=',
		'!=',
		'>',
		'>=',
		'<',
		'<=',
		'contains',
		'not_contains',
	]),
	value: cell,
});
/** A node of a pipeline. Each kind has settings of its own, which the server checks. */
const pipelineNode = z.strictObject({
	id: z.string().min(1).describe('Name of the node, used by the edges'),
	io_type: z
		.enum(['input', 'output', 'default'])
		.describe(
			'input for the source, output for where data ends up, default for the steps between',
		),
	type: z
		.enum(['input', 'output', 'default'])
		.describe('Same as io_type, not needed')
		.optional(),
	position: z
		.strictObject({ x: z.number(), y: z.number() })
		.describe('Place in the drawing'),
	data: z
		.looseObject({
			node_type: z.enum(['stream', 'query', 'function', 'condition']),
		})
		.describe(
			'stream: stream_name, stream_type. function: name, after_flatten. condition: conditions. query: stream_type, query_condition and trigger_condition as in alerts.create, with frequency_type, and SQL that gives _timestamp. The organization is filled in',
		),
	is_disabled: z.boolean().optional(),
});
const pipelineEdge = z.strictObject({
	id: z.string().min(1),
	source: z.string().min(1),
	target: z.string().min(1),
});
/** Where a pipeline gets its data: a stream as it comes in, or a query on a schedule. */
const pipelineSource = z.looseObject({
	source_type: z.enum(['realtime', 'scheduled']),
});
const panelQuery = z.strictObject({
	query: z.string().min(1).describe('SQL or PromQL'),
	stream: streamName,
	stream_type: z
		.enum(['logs', 'metrics', 'traces'])
		.describe('Left out, logs')
		.optional(),
	x: z
		.array(z.string().min(1))
		.max(10)
		.describe(
			'Columns of the query for the x axis, or the plain columns of a table',
		)
		.optional(),
	y: z
		.array(z.string().min(1))
		.max(20)
		.describe('Columns of the query for the y axis')
		.optional(),
	legend: z
		.string()
		.describe('Legend of a PromQL query, such as {shop}')
		.optional(),
});

export const openobserveEndpointInputSchemas = {
	'organizations.list': z.strictObject({}),
	'alerts.list': z.strictObject({
		folder: folderId
			.optional()
			.describe('Only alerts in this folder, by its id'),
		stream_type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream'),
		stream_name: streamName.optional().describe('Only alerts on this stream'),
		alert_name_substring: z
			.string()
			.min(1)
			.optional()
			.describe('Text in the name'),
		owner: email.optional().describe('Only alerts of this person'),
		enabled: z.boolean().optional().describe('Only alerts that are on, or off'),
		alert_type: z
			.enum(['all', 'scheduled', 'realtime', 'slo', 'composite'])
			.optional()
			.describe('Kind of alert. Left out, all'),
		tags: z
			.string()
			.min(1)
			.optional()
			.describe('Only alerts with all these tags, with commas between them'),
		page_idx: z.number().int().min(0).optional().describe('Page, from 0'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'alerts.create': z
		.strictObject({
			folder: folderId
				.optional()
				.describe('Folder to put it in, by its id. Left out, default'),
			name: newName.describe('Name, without spaces'),
			stream_name: streamName.describe('Stream it watches'),
			stream_type: z
				.enum(['logs', 'metrics', 'traces'])
				.describe('Kind of stream'),
			is_real_time: z
				.boolean()
				.describe(
					'true checks each record as it comes in and needs type custom, false checks on a schedule',
				),
			enabled: z.boolean().describe('Whether it starts right away'),
			description: z
				.string()
				.optional()
				.describe('What it watches, for people'),
			query_condition: z
				.strictObject({
					type: z
						.enum(['sql', 'promql', 'custom'])
						.describe(
							'sql for a query, promql for a metric, custom for simple conditions',
						),
					sql: z
						.string()
						.min(1)
						.optional()
						.describe(
							'The query. It names its columns, a star in their place is refused. The number of rows it gives is compared with threshold, not a value in them. A plain count always gives one row, so add HAVING to it',
						),
					promql: z.string().min(1).optional().describe('Query in PromQL'),
					promql_condition: z
						.strictObject({
							operator: z.enum(['=', '!=', '>', '>=', '<', '<=']),
							value: z.number(),
						})
						.optional()
						.describe('When the value of the metric counts, for type promql'),
					conditions: z
						.array(condition)
						.min(1)
						.max(20)
						.optional()
						.describe(
							'Simple conditions that all have to hold, for type custom. They replace the ones it had',
						),
				})
				.describe('What it looks for'),
			trigger_condition: z
				.strictObject({
					period: z
						.number()
						.int()
						.min(1)
						.describe('How many minutes back each check looks'),
					frequency: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Minutes between the checks'),
					cron: cron
						.optional()
						.describe(
							'Check on this cron schedule instead of every so many minutes, in six fields that start with seconds',
						),
					timezone: timezone
						.optional()
						.describe('Timezone of the cron schedule, such as Europe/Paris'),
					operator: z
						.enum(['>=', '=', '!=', '>', '<', '<='])
						.describe('How the number of rows compares with threshold'),
					threshold: z
						.number()
						.int()
						.min(1)
						.describe(
							'How many rows make it fire. It is not compared with the values in the rows',
						),
					silence: z
						.number()
						.int()
						.min(0)
						.describe('Minutes without another message after one. 0 for none'),
				})
				.describe('When it checks and when it fires'),
			destinations: z
				.array(z.string())
				.min(1)
				.max(50)
				.describe(
					'Names of the destinations to tell, from alertDestinations.list',
				),
			template: itemName
				.optional()
				.describe(
					'Template for all destinations, from alertTemplates.list. Left out, the one of each destination',
				),
			row_template: z
				.string()
				.optional()
				.describe('Text for each row, with fields in braces'),
			tags: z.array(z.string()).min(1).max(20).optional().describe('Tags'),
			context_attributes: z
				.record(z.string(), z.string())
				.optional()
				.describe('More text values for the template'),
		})
		.refine(
			(v) =>
				v.trigger_condition?.cron === undefined ||
				(v.trigger_condition.frequency === undefined &&
					v.trigger_condition.timezone !== undefined),
			'cron needs timezone and goes without frequency',
		)
		.refine((v) => {
			const q = v.query_condition;
			return (
				!q ||
				q.type === undefined ||
				(q.type === 'sql'
					? q.sql !== undefined
					: q.type === 'promql'
						? q.promql !== undefined && q.promql_condition !== undefined
						: q.conditions !== undefined)
			);
		}, 'type sql needs sql, promql needs promql and promql_condition, custom needs conditions')
		.refine(
			(v) =>
				v.is_real_time ||
				v.trigger_condition.cron !== undefined ||
				v.trigger_condition.frequency !== undefined,
			'Say when to check, with frequency or cron',
		)
		.refine(
			(v) => !v.is_real_time || v.query_condition.type === 'custom',
			'is_real_time needs type custom',
		)
		.refine(
			(v) => v.query_condition.type !== 'promql' || v.stream_type === 'metrics',
			'type promql needs stream_type metrics',
		),
	'alerts.previewSql': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		stream_type: z
			.enum(['logs', 'metrics', 'traces'])
			.describe('Kind of stream'),
		conditions: z
			.array(condition)
			.min(1)
			.max(20)
			.describe(
				'Simple conditions that all have to hold, for type custom. They replace the ones it had',
			),
	}),
	'alerts.listHistory': z.strictObject({
		alert_id: ksuid.optional().describe('Only this alert, from alerts.list'),
		start_time: moment
			.optional()
			.describe('Only after this time. Left out, 7 days ago'),
		end_time: moment
			.optional()
			.describe('Only before this time. Left out, now'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		sort_order: z
			.enum(['desc', 'asc'])
			.optional()
			.describe('Newest first or oldest first. Left out, desc'),
	}),
	'alerts.move': z.strictObject({
		alert_ids: z
			.array(ksuid)
			.min(1)
			.max(100)
			.describe('Alerts, from alerts.list'),
		dst_folder_id: folderId.describe(
			'Folder to move them to, by its id, from folders.list',
		),
	}),
	'alerts.listTags': z.strictObject({}),
	'alerts.get': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
	}),
	'alerts.update': z
		.strictObject({
			alert_id: ksuid.describe('Alert, from alerts.list'),
			description: z
				.string()
				.optional()
				.describe('What it watches, for people'),
			query_condition: z
				.strictObject({
					type: z
						.enum(['sql', 'promql', 'custom'])
						.optional()
						.describe(
							'sql for a query, promql for a metric, custom for simple conditions',
						),
					sql: z
						.string()
						.min(1)
						.optional()
						.describe(
							'The query. It names its columns, a star in their place is refused. The number of rows it gives is compared with threshold, not a value in them. A plain count always gives one row, so add HAVING to it',
						),
					promql: z.string().min(1).optional().describe('Query in PromQL'),
					promql_condition: z
						.strictObject({
							operator: z.enum(['=', '!=', '>', '>=', '<', '<=']),
							value: z.number(),
						})
						.optional()
						.describe('When the value of the metric counts, for type promql'),
					conditions: z
						.array(condition)
						.min(1)
						.max(20)
						.optional()
						.describe(
							'Simple conditions that all have to hold, for type custom. They replace the ones it had',
						),
				})
				.optional()
				.describe('What it looks for. Parts that are left out stay'),
			trigger_condition: z
				.strictObject({
					period: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('How many minutes back each check looks'),
					frequency: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Minutes between the checks'),
					cron: cron
						.optional()
						.describe(
							'Check on this cron schedule instead of every so many minutes, in six fields that start with seconds',
						),
					timezone: timezone
						.optional()
						.describe('Timezone of the cron schedule, such as Europe/Paris'),
					operator: z
						.enum(['>=', '=', '!=', '>', '<', '<='])
						.optional()
						.describe('How the number of rows compares with threshold'),
					threshold: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'How many rows make it fire. It is not compared with the values in the rows',
						),
					silence: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Minutes without another message after one. 0 for none'),
				})
				.optional()
				.describe(
					'When it checks and when it fires. Parts that are left out stay',
				),
			destinations: z
				.array(z.string())
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Names of the destinations to tell, from alertDestinations.list',
				),
			template: itemName
				.optional()
				.describe(
					'Template for all destinations, from alertTemplates.list. Left out, the one of each destination',
				),
			row_template: z
				.string()
				.optional()
				.describe('Text for each row, with fields in braces'),
			tags: z
				.array(z.string().min(1).max(100))
				.max(20)
				.optional()
				.describe('Tags. They replace the ones it had'),
			context_attributes: z
				.record(z.string(), z.string())
				.optional()
				.describe('More text values for the template'),
		})
		.refine(
			({ alert_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				v.trigger_condition?.cron === undefined ||
				(v.trigger_condition.frequency === undefined &&
					v.trigger_condition.timezone !== undefined),
			'cron needs timezone and goes without frequency',
		)
		.refine((v) => {
			const q = v.query_condition;
			return (
				!q ||
				q.type === undefined ||
				(q.type === 'sql'
					? q.sql !== undefined
					: q.type === 'promql'
						? q.promql !== undefined && q.promql_condition !== undefined
						: q.conditions !== undefined)
			);
		}, 'type sql needs sql, promql needs promql and promql_condition, custom needs conditions'),
	'alerts.delete': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
	}),
	'alerts.acknowledge': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
		all_groups: z
			.boolean()
			.describe(
				'true for every group that fires, false for the one alert without groups',
			),
		take_over: z
			.boolean()
			.optional()
			.describe('true takes it over from someone who acknowledged it before'),
	}),
	'alerts.listAcknowledgements': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
	}),
	'alerts.copy': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
		name: newName.describe('Name of the copy, without spaces'),
		folder_id: folderId
			.optional()
			.describe(
				'Folder to put it in, by its id. Left out, the one of the alert',
			),
	}),
	'alerts.setEnabled': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
		enabled: z.boolean().describe('true switches it on, false off'),
	}),
	'alerts.sendNow': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
	}),
	'alerts.unacknowledge': z.strictObject({
		alert_id: ksuid.describe('Alert, from alerts.list'),
	}),
	'folders.list': z.strictObject({
		folder_type: z
			.enum(['dashboards', 'alerts', 'reports'])
			.describe('What the folder holds: dashboards, alerts or reports'),
	}),
	'folders.create': z.strictObject({
		folder_type: z
			.enum(['dashboards', 'alerts', 'reports'])
			.describe('What the folder holds: dashboards, alerts or reports'),
		name: z.string().min(1).describe('Name'),
		description: z.string().optional().describe('More about it'),
	}),
	'folders.get': z.strictObject({
		folder_type: z
			.enum(['dashboards', 'alerts', 'reports'])
			.describe('What the folder holds: dashboards, alerts or reports'),
		folder_id: folderId.describe('Folder, from folders.list'),
	}),
	'folders.update': z
		.strictObject({
			folder_type: z
				.enum(['dashboards', 'alerts', 'reports'])
				.describe('What the folder holds: dashboards, alerts or reports'),
			folder_id: folderId.describe('Folder, from folders.list'),
			name: z.string().min(1).optional().describe('Name'),
			description: z.string().optional().describe('More about it'),
		})
		.refine(
			({ folder_type: _t, folder_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'folders.delete': z.strictObject({
		folder_type: z
			.enum(['dashboards', 'alerts', 'reports'])
			.describe('What the folder holds: dashboards, alerts or reports'),
		folder_id: folderId.describe('Folder, from folders.list'),
	}),
	'reports.list': z.strictObject({
		folder: folderId
			.optional()
			.describe('Only reports in this folder, by its id'),
		dashboard_id: numberId
			.optional()
			.describe('Only reports of this dashboard'),
		report_name_substring: z
			.string()
			.min(1)
			.optional()
			.describe('Text in the name'),
	}),
	'reports.create': z
		.strictObject({
			folder: folderId
				.optional()
				.describe('Folder to put it in, by its id. Left out, default'),
			name: newName.describe('Name, without spaces'),
			enabled: z.boolean().describe('Whether it starts right away'),
			title: z.string().min(1).describe('Subject of the mail'),
			message: z.string().optional().describe('Text of the mail'),
			description: z.string().optional().describe('More about it, for people'),
			dashboards: z
				.array(
					z.strictObject({
						dashboard: numberId.describe('Dashboard, from dashboards.list'),
						folder: folderId.describe('Folder id of the dashboard'),
						tabs: z
							.array(z.string().min(1))
							.length(1)
							.describe('The tab to show, by its tabId'),
						period: z
							.string()
							.regex(/^\d+[smhdwM]$/, 'Such as 1h or 7d')
							.describe('How far back it looks, such as 24h or 7d'),
					}),
				)
				.min(1)
				.max(1)
				.describe('The dashboard to send'),
			emails: z.array(email).min(1).max(100).describe('People to mail'),
			frequency: z
				.strictObject({
					type: z
						.enum(['days', 'hours', 'weeks', 'months', 'cron'])
						.describe('Unit'),
					interval: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Every so many of the unit. Left out, 1'),
					cron: cron
						.optional()
						.describe(
							'Cron schedule in six fields that start with seconds, for type cron',
						),
				})
				.describe('How often it goes out'),
			start: moment.describe('First time it goes out'),
			timezone: timezone.describe(
				'Timezone of the schedule, such as Europe/Paris',
			),
		})
		.refine(
			(v) =>
				v.frequency === undefined ||
				(v.frequency.type === 'cron') === (v.frequency.cron !== undefined),
			'frequency of type cron needs cron, the others go without it',
		)
		.refine(
			(v) =>
				v.frequency?.cron === undefined || v.frequency.interval === undefined,
			'cron goes without interval',
		),
	'reports.listHistory': z.strictObject({
		report_id: ksuid.optional().describe('Only this report, from reports.list'),
		start_time: moment
			.optional()
			.describe('Only after this time. Left out, 7 days ago'),
		end_time: moment
			.optional()
			.describe('Only before this time. Left out, now'),
		status: z
			.enum(['succeeded', 'error', 'skipped'])
			.optional()
			.describe('How the run ended'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'reports.move': z.strictObject({
		report_ids: z
			.array(ksuid)
			.min(1)
			.max(100)
			.describe('Reports, from reports.list'),
		dst_folder_id: folderId.describe(
			'Folder to move them to, by its id, from folders.list',
		),
	}),
	'reports.get': z.strictObject({
		report_id: ksuid.describe('Report, from reports.list'),
	}),
	'reports.update': z
		.strictObject({
			report_id: ksuid.describe('Report, from reports.list'),
			title: z.string().min(1).optional().describe('Subject of the mail'),
			message: z.string().optional().describe('Text of the mail'),
			description: z.string().optional().describe('More about it, for people'),
			dashboards: z
				.array(
					z.strictObject({
						dashboard: numberId.describe('Dashboard, from dashboards.list'),
						folder: folderId.describe('Folder id of the dashboard'),
						tabs: z
							.array(z.string().min(1))
							.length(1)
							.describe('The tab to show, by its tabId'),
						period: z
							.string()
							.regex(/^\d+[smhdwM]$/, 'Such as 1h or 7d')
							.describe('How far back it looks, such as 24h or 7d'),
					}),
				)
				.min(1)
				.max(1)
				.optional()
				.describe('The dashboard to send'),
			emails: z
				.array(email)
				.min(1)
				.max(100)
				.optional()
				.describe('People to mail'),
			frequency: z
				.strictObject({
					type: z
						.enum(['days', 'hours', 'weeks', 'months', 'cron'])
						.describe('Unit'),
					interval: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Every so many of the unit. Left out, 1'),
					cron: cron
						.optional()
						.describe(
							'Cron schedule in six fields that start with seconds, for type cron',
						),
				})
				.optional()
				.describe('How often it goes out'),
			start: moment.optional().describe('First time it goes out'),
			timezone: timezone
				.optional()
				.describe('Timezone of the schedule, such as Europe/Paris'),
		})
		.refine(
			({ report_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				v.frequency === undefined ||
				(v.frequency.type === 'cron') === (v.frequency.cron !== undefined),
			'frequency of type cron needs cron, the others go without it',
		)
		.refine(
			(v) =>
				v.frequency?.cron === undefined || v.frequency.interval === undefined,
			'cron goes without interval',
		),
	'reports.delete': z.strictObject({
		report_id: ksuid.describe('Report, from reports.list'),
	}),
	'reports.setEnabled': z.strictObject({
		report_id: ksuid.describe('Report, from reports.list'),
		enabled: z.boolean().describe('true switches it on, false off'),
	}),
	'reports.sendNow': z.strictObject({
		report_id: ksuid.describe('Report, from reports.list'),
	}),
	'search.run': z.strictObject({
		sql: z
			.string()
			.min(1)
			.describe(
				"The query, a SELECT in SQL. The stream is the table; histogram(_timestamp, '5 minutes') groups by time",
			),
		start_time: moment.describe('Look from this time'),
		end_time: moment.describe('Look up to this time'),
		type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
		size: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe('Most to give, up to 10000. Left out, 100'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		track_total_hits: z
			.boolean()
			.optional()
			.describe('true counts the records that match instead of giving them'),
	}),
	'alertDestinations.list': z.strictObject({}),
	'alertDestinations.create': z
		.strictObject({
			name: newName.describe('Name, without spaces'),
			type: z
				.enum(['http', 'email'])
				.describe('http calls an address, email sends a mail'),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Address that gets a request for each alert, over HTTPS'),
			method: z
				.enum(['post', 'put', 'get'])
				.optional()
				.describe('HTTP method. Left out, post'),
			headers: z
				.record(z.string().min(1), z.string())
				.optional()
				.describe('Headers to send along. Their values are never shown again'),
			emails: z
				.array(email)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'People to mail. They have to be members of the organization',
				),
			template: itemName.describe(
				'Template of the message, from alertTemplates.list',
			),
		})
		.refine(
			(v) =>
				v.type === 'http'
					? v.url !== undefined && v.emails === undefined
					: v.emails !== undefined &&
						v.url === undefined &&
						v.headers === undefined &&
						v.method === undefined,
			'type http needs url and no emails, email needs emails and no url, method or headers',
		),
	'alertDestinations.get': z.strictObject({
		destination_name: itemName.describe(
			'Destination, from alertDestinations.list',
		),
	}),
	'alertDestinations.update': z
		.strictObject({
			destination_name: itemName.describe(
				'Destination, from alertDestinations.list',
			),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Address that gets a request for each alert, over HTTPS'),
			method: z
				.enum(['post', 'put', 'get'])
				.optional()
				.describe('HTTP method. Left out, it stays as it is'),
			headers: z
				.record(z.string().min(1), z.string())
				.optional()
				.describe('Headers to send along. Their values are never shown again'),
			emails: z
				.array(email)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'People to mail. They have to be members of the organization',
				),
			template: itemName
				.optional()
				.describe('Template of the message, from alertTemplates.list'),
		})
		.refine(
			({ destination_name: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'alertDestinations.delete': z.strictObject({
		destination_name: itemName.describe(
			'Destination, from alertDestinations.list',
		),
	}),
	'alertDestinations.sendTest': z.strictObject({
		destination_name: itemName.describe(
			'Destination, from alertDestinations.list',
		),
		template_name: itemName.describe(
			'Template to fill with sample data, from alertTemplates.list. Only templates of kind content can be used',
		),
	}),
	'alertTemplates.list': z.strictObject({}),
	'alertTemplates.create': z
		.strictObject({
			name: newName.describe('Name, without spaces'),
			type: z.enum(['http', 'email']).describe('Kind of destination it is for'),
			body: z
				.string()
				.min(1)
				.describe(
					'The message. Names such as {alert_name}, {stream_name}, {alert_count} and {rows} are filled in',
				),
			title: z
				.string()
				.min(1)
				.optional()
				.describe('Subject of the mail, for type email'),
		})
		.refine(
			(v) => v.type === 'email' || v.title === undefined,
			'title is for type email',
		),
	'alertTemplates.get': z.strictObject({
		template_name: itemName.describe('Template, from alertTemplates.list'),
	}),
	'alertTemplates.update': z
		.strictObject({
			template_name: itemName.describe('Template, from alertTemplates.list'),
			body: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The message. Names such as {alert_name}, {stream_name}, {alert_count} and {rows} are filled in',
				),
			title: z
				.string()
				.min(1)
				.optional()
				.describe('Subject of the mail, for type email'),
		})
		.refine(
			({ template_name: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'alertTemplates.delete': z.strictObject({
		template_name: itemName.describe('Template, from alertTemplates.list'),
	}),
	'organizations.getServerConfig': z.strictObject({}),
	'dashboards.list': z.strictObject({
		folder: folderId
			.optional()
			.describe(
				'Only dashboards in this folder, by its id. Left out, all, or default when there is no title either',
			),
		title: z.string().min(1).optional().describe('Text in the title'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
	}),
	'dashboards.create': z.strictObject({
		folder: folderId
			.optional()
			.describe('Folder to put it in, by its id. Left out, default'),
		title: z.string().min(1).describe('Title'),
		description: z.string().optional().describe('More about it'),
		tabs: z
			.array(z.string())
			.min(1)
			.max(20)
			.optional()
			.describe('Names of the tabs. Left out, one tab named Default'),
	}),
	'dashboards.move': z.strictObject({
		dashboard_ids: z
			.array(numberId)
			.min(1)
			.max(100)
			.describe('Dashboards, from dashboards.list'),
		dst_folder_id: folderId.describe(
			'Folder to move them to, by its id, from folders.list',
		),
	}),
	'dashboards.get': z.strictObject({
		dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
	}),
	'dashboards.update': z
		.strictObject({
			dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
			title: z.string().min(1).optional().describe('New title'),
			description: z.string().optional().describe('More about it'),
			refresh_seconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Load it again every so many seconds when it is opened. 0 for never',
				),
		})
		.refine(
			({ dashboard_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'dashboards.delete': z.strictObject({
		dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
	}),
	'dashboards.listAnnotations': z.strictObject({
		dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
		start_time: moment.describe('Look from this time'),
		end_time: moment.describe('Look up to this time'),
		panels: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only for these panels, by id'),
	}),
	'dashboards.addAnnotations': z.strictObject({
		dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
		annotations: z
			.array(
				z.strictObject({
					title: z.string().min(1),
					text: z.string().optional(),
					start_time: moment,
					end_time: moment.optional(),
					tags: z.array(z.string().min(1)).max(20).optional(),
					panels: z
						.array(folderId)
						.min(1)
						.max(100)
						.describe('Panels to show it on, by id'),
				}),
			)
			.min(1)
			.max(50)
			.describe('Notes on the time axis'),
	}),
	'dashboards.deleteAnnotations': z.strictObject({
		dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
		annotation_ids: z
			.array(folderId)
			.min(1)
			.max(100)
			.describe('Annotations, from dashboards.listAnnotations'),
	}),
	'dashboards.addPanel': z
		.strictObject({
			dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
			title: z.string().min(1).describe('Title'),
			type: z
				.enum([
					'line',
					'bar',
					'area',
					'table',
					'metric',
					'pie',
					'donut',
					'stacked',
					'h-bar',
					'scatter',
					'markdown',
				])
				.describe('Kind of panel'),
			tab_id: z
				.string()
				.min(1)
				.optional()
				.describe('Tab to put it on, by its tabId. Left out, the first'),
			queries: z
				.array(panelQuery)
				.min(1)
				.max(10)
				.optional()
				.describe('Queries of the panel'),
			query_type: z
				.enum(['sql', 'promql'])
				.optional()
				.describe('Language of the queries. Left out, sql'),
			description: z.string().optional().describe('More about it'),
			markdown: z
				.string()
				.min(1)
				.optional()
				.describe('Text of a panel of type markdown'),
		})
		.refine(
			(v) =>
				v.type === undefined ||
				(v.type === 'markdown'
					? v.queries === undefined
					: v.markdown === undefined),
			'Only a panel of type markdown has markdown, and it has no queries',
		)
		.refine(
			(v) =>
				v.type === 'markdown'
					? v.markdown !== undefined
					: v.queries !== undefined,
			'A panel needs queries, or markdown for type markdown',
		),
	'dashboards.updatePanel': z
		.strictObject({
			dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
			panel_id: folderId.describe('Panel, from dashboards.get'),
			title: z.string().min(1).optional().describe('Title'),
			type: z
				.enum([
					'line',
					'bar',
					'area',
					'table',
					'metric',
					'pie',
					'donut',
					'stacked',
					'h-bar',
					'scatter',
					'markdown',
				])
				.optional()
				.describe('Kind of panel'),
			queries: z
				.array(panelQuery)
				.min(1)
				.max(10)
				.optional()
				.describe('Queries of the panel'),
			query_type: z
				.enum(['sql', 'promql'])
				.optional()
				.describe('Language of the queries. Left out, it stays as it is'),
			description: z.string().optional().describe('More about it'),
			markdown: z
				.string()
				.min(1)
				.optional()
				.describe('Text of a panel of type markdown'),
		})
		.refine(
			({ dashboard_id: _t, panel_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				v.type === undefined ||
				(v.type === 'markdown'
					? v.queries === undefined
					: v.markdown === undefined),
			'Only a panel of type markdown has markdown, and it has no queries',
		),
	'dashboards.deletePanel': z.strictObject({
		dashboard_id: numberId.describe('Dashboard, from dashboards.list'),
		panel_id: folderId.describe('Panel, from dashboards.get'),
	}),
	'enrichmentTables.listImports': z.strictObject({}),
	'enrichmentTables.importFromUrl': z.strictObject({
		table_name: streamName.describe('Name of the table'),
		append: z
			.boolean()
			.describe(
				'true adds the rows to the table, false replaces everything in it',
			),
		url: z
			.url({ protocol: /^https$/ })
			.describe('Address of a CSV file with a header line'),
	}),
	'functions.list': z.strictObject({}),
	'functions.create': z.strictObject({
		name: z
			.string()
			.max(256)
			.regex(/^[A-Za-z_][A-Za-z0-9_]*$/, 'Letters, digits and _')
			.describe('Name'),
		function: z
			.string()
			.min(1)
			.describe(
				'Code in VRL. The record is ., and what the last line gives is stored',
			),
	}),
	'functions.test': z.strictObject({
		function: z
			.string()
			.min(1)
			.describe(
				'Code in VRL. The record is ., and what the last line gives is stored',
			),
		events: z.array(record).min(1).max(100).describe('Records to try it on'),
	}),
	'functions.listPipelines': z.strictObject({
		name: itemName.describe('Function, from functions.list'),
	}),
	'functions.update': z.strictObject({
		name: itemName.describe('Function, from functions.list'),
		function: z
			.string()
			.min(1)
			.describe(
				'Code in VRL. The record is ., and what the last line gives is stored',
			),
	}),
	'functions.delete': z.strictObject({
		name: itemName.describe('Function, from functions.list'),
	}),
	'metrics.add': z.strictObject({
		points: z
			.array(
				z.strictObject({
					name: z
						.string()
						.regex(/^[A-Za-z_:][A-Za-z0-9_:]*$/)
						.describe('Name of the metric'),
					type: z.enum(['counter', 'gauge', 'histogram', 'summary']),
					value: z.number(),
					time: moment.describe('Left out, now').optional(),
					labels: z
						.record(z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/), z.string())
						.optional(),
				}),
			)
			.min(1)
			.max(1000)
			.describe('The values'),
	}),
	'keyValues.list': z.strictObject({
		prefix: z
			.string()
			.min(1)
			.optional()
			.describe('Only keys that start with this'),
	}),
	'keyValues.get': z.strictObject({
		key: itemName.describe('Key, from keyValues.list'),
	}),
	'keyValues.set': z.strictObject({
		key: itemName.describe('Key'),
		value: z.string().describe('Text to keep'),
	}),
	'keyValues.delete': z.strictObject({
		key: itemName.describe('Key, from keyValues.list'),
	}),
	'metrics.getUsage': z.strictObject({}),
	'organizations.getOverview': z.strictObject({
		top: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('How many rows in each list, up to 20. Left out, 5'),
	}),
	'pipelines.list': z.strictObject({}),
	'pipelines.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		description: z.string().optional().describe('More about it'),
		source: pipelineSource.describe(
			'Where the data comes from. For realtime: source_type, stream_name and stream_type. For scheduled: source_type, and a node of kind query',
		),
		nodes: z
			.array(pipelineNode)
			.min(2)
			.max(200)
			.describe(
				'All the nodes. To keep the data in the source stream as well, one output has to be that stream',
			),
		edges: z
			.array(pipelineEdge)
			.min(1)
			.max(500)
			.describe('How data flows from node to node'),
	}),
	'pipelines.update': z
		.strictObject({
			pipeline_id: numberId.describe('Pipeline, from pipelines.list'),
			name: z.string().min(1).optional().describe('Name'),
			description: z.string().optional().describe('More about it'),
			source: pipelineSource
				.optional()
				.describe(
					'Where the data comes from. For realtime: source_type, stream_name and stream_type. For scheduled: source_type, and a node of kind query',
				),
			nodes: z
				.array(pipelineNode)
				.min(2)
				.max(200)
				.optional()
				.describe(
					'All the nodes. To keep the data in the source stream as well, one output has to be that stream',
				),
			edges: z
				.array(pipelineEdge)
				.min(1)
				.max(500)
				.optional()
				.describe('How data flows from node to node'),
		})
		.refine(
			({ pipeline_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'pipelines.listHistory': z.strictObject({
		pipeline_id: numberId
			.optional()
			.describe('Only this pipeline, from pipelines.list'),
		start_time: moment
			.optional()
			.describe('Only after this time. Left out, 7 days ago'),
		end_time: moment
			.optional()
			.describe('Only before this time. Left out, now'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		sort_order: z
			.enum(['desc', 'asc'])
			.optional()
			.describe('Newest first or oldest first. Left out, desc'),
	}),
	'pipelines.listStreams': z.strictObject({}),
	'pipelines.get': z.strictObject({
		pipeline_id: numberId.describe('Pipeline, from pipelines.list'),
	}),
	'pipelines.delete': z.strictObject({
		pipeline_id: numberId.describe('Pipeline, from pipelines.list'),
	}),
	'pipelines.setEnabled': z.strictObject({
		pipeline_id: numberId.describe('Pipeline, from pipelines.list'),
		enabled: z.boolean().describe('true switches it on, false off'),
	}),
	'metrics.listLabelValues': z.strictObject({
		label_name: z
			.string()
			.regex(/^[A-Za-z_][A-Za-z0-9_]*$/, 'Letters, digits and _')
			.describe('Label, from metrics.listLabels'),
		match: z.string().min(1).describe('Which series, as a PromQL selector'),
		start: moment
			.optional()
			.describe('From this time. Left out, a day before end'),
		end: moment.optional().describe('Up to this time. Left out, now'),
	}),
	'metrics.listLabels': z.strictObject({
		match: z
			.string()
			.min(1)
			.optional()
			.describe('Which series, as a PromQL selector'),
		start: moment.optional().describe('From this time'),
		end: moment.optional().describe('Up to this time'),
	}),
	'metrics.list': z.strictObject({
		metric: z.string().min(1).optional().describe('Only this metric'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe('Most to give, up to 10000. Left out, 100'),
	}),
	'metrics.query': z.strictObject({
		query: z.string().min(1).describe('Query in PromQL'),
		time: moment.optional().describe('Values at this time. Left out, now'),
	}),
	'metrics.queryRange': z.strictObject({
		query: z.string().min(1).describe('Query in PromQL'),
		start: moment.describe('From this time'),
		end: moment.describe('Up to this time'),
		step: z
			.string()
			.regex(/^\d+(ms|[smhdwy])?$/, 'Such as 30s, 5m or 1h')
			.describe('Time between the points, such as 60s or 5m'),
	}),
	'metrics.listSeries': z.strictObject({
		match: z.string().min(1).describe('Which series, as a PromQL selector'),
		start: moment
			.optional()
			.describe('From this time. Left out, a day before end'),
		end: moment.optional().describe('Up to this time. Left out, now'),
	}),
	'search.listFunctions': z.strictObject({}),
	'search.listHistory': z.strictObject({
		source: z
			.array(z.enum(['logs', 'traces', 'metrics']))
			.min(1)
			.optional()
			.describe('Which queries. Left out, logs, traces and metrics'),
		status: z.enum(['ok', 'error']).optional().describe('How the query ended'),
		stream: streamName.optional().describe('Stream it ran on'),
		q: z.string().min(1).optional().describe('Text in the query'),
		starred: z.boolean().optional().describe('true for the starred ones only'),
		ran_from: moment.optional().describe('Last run after this time'),
		ran_to: moment.optional().describe('Last run before this time'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Most to give, up to 200. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
	}),
	'organizations.rename': z.strictObject({
		new_name: z
			.string()
			.min(1)
			.max(100)
			.regex(/^[A-Za-z0-9 _]+$/, 'Letters, digits, spaces and _')
			.describe('New name to show'),
	}),
	'search.describe': z.strictObject({
		sql: z
			.string()
			.min(1)
			.describe(
				"The query, a SELECT in SQL. The stream is the table; histogram(_timestamp, '5 minutes') groups by time",
			),
		start_time: moment.describe('Look from this time'),
		end_time: moment.describe('Look up to this time'),
		type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
	}),
	'serviceAccounts.list': z.strictObject({}),
	'serviceAccounts.delete': z.strictObject({
		email: email.describe('Service account, from serviceAccounts.list'),
	}),
	'organizations.getSettings': z.strictObject({}),
	'organizations.updateSettings': z
		.strictObject({
			scrape_interval: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Seconds between the points of metrics that arrive'),
			trace_id_field_name: z
				.string()
				.regex(/^[A-Za-z_][A-Za-z0-9_]*$/)
				.optional()
				.describe('Field of the logs that holds the trace id'),
			span_id_field_name: z
				.string()
				.regex(/^[A-Za-z_][A-Za-z0-9_]*$/)
				.optional()
				.describe('Field of the logs that holds the span id'),
			max_series_per_query: z
				.number()
				.int()
				.min(1000)
				.max(1000000)
				.optional()
				.describe('Most series a metrics query may read'),
			enable_streaming_search: z
				.boolean()
				.optional()
				.describe(
					'true shows results of a search in the pages as they come in',
				),
		})
		.refine(
			(v) => Object.values(v).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'streams.list': z.strictObject({
		type: z
			.enum(['logs', 'metrics', 'traces', 'enrichment_tables'])
			.optional()
			.describe('Kind of stream. Left out, logs, metrics and traces'),
		keyword: z.string().min(1).optional().describe('Text in the name'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 100'),
		sort: z
			.enum(['name', 'doc_num', 'storage_size', 'compressed_size'])
			.optional()
			.describe('What to sort by. Left out, name'),
	}),
	'streams.create': z.strictObject({
		stream_name: streamName.describe('Name of the new stream'),
		type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
		fields: z
			.array(
				z.strictObject({
					name: z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*$/),
					type: z.enum(['Utf8', 'Int64', 'UInt64', 'Float64', 'Boolean']),
				}),
			)
			.min(1)
			.max(1000)
			.describe('Fields it starts with. _timestamp comes on its own'),
		data_retention: z
			.number()
			.int()
			.min(0)
			.max(36500)
			.optional()
			.describe(
				'Days to keep the data. Older data is deleted. 0 follows the organization, for as long as inherited_retention_days in streams.get says',
			),
	}),
	'streams.delete': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		type: z
			.enum(['logs', 'metrics', 'traces', 'enrichment_tables'])
			.describe('Kind of stream'),
		delete_all: z
			.boolean()
			.describe(
				'true also deletes every alert and pipeline that uses the stream',
			),
	}),
	'streams.deleteData': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		type: z.enum(['logs', 'metrics', 'traces']).describe('Kind of stream'),
		start: moment.describe(
			'Delete from this time, on a full hour in UTC. Some streams keep whole days: then 00:00 UTC',
		),
		end: moment.describe('Delete up to this time, on a full hour in UTC'),
	}),
	'streams.getDeletion': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		id: ksuid.describe('Id from streams.deleteData'),
	}),
	'streams.deleteFields': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
		fields: z
			.array(z.string())
			.min(1)
			.max(100)
			.describe('Fields to take out of the stream'),
	}),
	'streams.get': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		type: z
			.enum(['logs', 'metrics', 'traces', 'enrichment_tables'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
		keyword: z
			.string()
			.min(1)
			.optional()
			.describe('Only fields with this text'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe('Most to give, up to 10000. Left out, 1000'),
	}),
	'streams.updateSettings': z
		.strictObject({
			stream_name: streamName.describe('Stream, from streams.list'),
			type: z
				.enum(['logs', 'metrics', 'traces'])
				.optional()
				.describe('Kind of stream. Left out, logs'),
			data_retention: z
				.number()
				.int()
				.min(0)
				.max(36500)
				.optional()
				.describe(
					'Days to keep the data. Older data is deleted. 0 follows the organization, for as long as inherited_retention_days in streams.get says',
				),
			max_query_range: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Longest time range of a query in hours. 0 for no limit'),
			full_text_search_keys: z
				.strictObject({
					add: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to add'),
					remove: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to take off'),
				})
				.optional()
				.describe('Fields that a full text search looks in'),
			index_fields: z
				.strictObject({
					add: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to add'),
					remove: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to take off'),
				})
				.optional()
				.describe('Fields with an index for exact values'),
			bloom_filter_fields: z
				.strictObject({
					add: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to add'),
					remove: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to take off'),
				})
				.optional()
				.describe('Fields with a bloom filter'),
			defined_schema_fields: z
				.strictObject({
					add: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to add'),
					remove: z
						.array(z.string())
						.min(1)
						.max(100)
						.optional()
						.describe('Fields to take off'),
				})
				.optional()
				.describe(
					'Fields that are columns of their own when a stream has very many',
				),
			store_original_data: z
				.boolean()
				.optional()
				.describe('true also keeps each record as it came in'),
			flatten_level: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('How deep nested records are made flat'),
		})
		.refine(
			({ stream_name: _t, type: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				[
					v.full_text_search_keys,
					v.index_fields,
					v.bloom_filter_fields,
					v.defined_schema_fields,
				].every((f) => !f || f.add || f.remove),
			'Say which fields to add or remove',
		),
	'organizations.getSummary': z.strictObject({}),
	'users.list': z.strictObject({}),
	'users.create': z.strictObject({
		email: email.describe('Email address'),
		first_name: z.string().min(1).describe('First name'),
		last_name: z.string().min(1).describe('Last name'),
		password: z
			.string()
			.min(8)
			.max(128)
			.describe(
				'First password. A server usually wants a small letter, a capital, a digit and a special character. Give it to the person in a safe way',
			),
		role: z
			.enum(['admin', 'editor', 'viewer', 'user'])
			.describe(
				'What the person can do. It has to be one of users.listRoles; the open source edition has admin only',
			),
	}),
	'users.listRoles': z.strictObject({}),
	'users.addExisting': z.strictObject({
		email: email.describe('Email address of the user'),
		role: z
			.enum(['admin', 'editor', 'viewer', 'user'])
			.describe(
				'What the person can do. It has to be one of users.listRoles; the open source edition has admin only',
			),
	}),
	'users.update': z
		.strictObject({
			email: email.describe('Member, from users.list'),
			first_name: z.string().min(1).optional().describe('First name'),
			last_name: z.string().min(1).optional().describe('Last name'),
			role: z
				.enum(['admin', 'editor', 'viewer', 'user'])
				.optional()
				.describe(
					'What the person can do. It has to be one of users.listRoles; the open source edition has admin only',
				),
		})
		.refine(
			({ email: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.remove': z.strictObject({
		email: email.describe('Member, from users.list'),
	}),
	'search.around': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		key: z
			.number()
			.int()
			.min(1)
			.describe('_timestamp of the record, in microseconds, from search.run'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 10'),
		type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
	}),
	'logs.add': z.strictObject({
		stream_name: streamName.describe(
			'Stream to add to. A new name makes a new stream',
		),
		records: z
			.array(record)
			.min(1)
			.max(1000)
			.describe(
				'The records. _timestamp in microseconds may be left out, then it is now',
			),
	}),
	'search.listValues': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		fields: z
			.array(z.string())
			.min(1)
			.max(10)
			.describe('Fields to list the values of'),
		start_time: moment.describe('Look from this time'),
		end_time: moment.describe('Look up to this time'),
		type: z
			.enum(['logs', 'metrics', 'traces'])
			.optional()
			.describe('Kind of stream. Left out, logs'),
		keyword: z
			.string()
			.min(1)
			.optional()
			.describe('Only values with this text'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe('Only records that match, as field=value'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 10'),
	}),
	'traces.list': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		start_time: moment.describe('Look from this time'),
		end_time: moment.describe('Look up to this time'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe('Only spans that match, as in the WHERE of SQL'),
		from: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to leave out from the start, for the next page'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Most to give, up to 1000. Left out, 20'),
		sort_by: z
			.enum(['start_time', 'duration'])
			.optional()
			.describe('What to sort by. Left out, start_time'),
		sort_order: z
			.enum(['desc', 'asc'])
			.optional()
			.describe('Newest first or oldest first. Left out, desc'),
	}),
	'traces.get': z.strictObject({
		stream_name: streamName.describe('Stream, from streams.list'),
		trace_id: z
			.string()
			.regex(/^[0-9a-f]{32}$/i, 'A trace id of 32 hex digits')
			.describe('Trace, from traces.list'),
		start_time: moment.describe('Look from this time'),
		end_time: moment.describe('Look up to this time'),
		size: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Most to give, up to 5000. Left out, 200'),
		after_start_time: z
			.string()
			.regex(/^\d+$/)
			.optional()
			.describe('start_time of the last span you have, for the next page'),
		after_span_id: z
			.string()
			.regex(/^[0-9a-f]{16}$/i)
			.optional()
			.describe('span_id of the last span you have, for the next page'),
	}),
};

export const openobserveEndpointOutputSchemas = {
	'organizations.list': z.looseObject({ data: open }),
	'alerts.list': z.looseObject({
		list: z.array(
			z.looseObject({
				alert_id: text.nullish(),
				folder_id: text.nullish(),
				folder_name: text.nullish(),
				name: text.nullish(),
				owner: text.nullish(),
				description: text.nullish(),
				alert_type: text.nullish(),
				stream_name: text.nullish(),
				stream_type: text.nullish(),
				condition: z
					.looseObject({
						type: text.nullish(),
						conditions: open.nullish(),
						sql: text.nullish(),
						promql: text.nullish(),
						promql_condition: z
							.looseObject({
								column: text.nullish(),
								operator: text.nullish(),
								value: count.nullish(),
								ignore_case: flag.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				trigger_condition: z
					.looseObject({
						period: count.nullish(),
						operator: text.nullish(),
						threshold: count.nullish(),
						frequency: count.nullish(),
						cron: text.nullish(),
						frequency_type: text.nullish(),
						silence: count.nullish(),
						timezone: text.nullish(),
						align_time: flag.nullish(),
					})
					.nullish(),
				enabled: flag.nullish(),
				last_triggered_at: count.nullish(),
				is_real_time: flag.nullish(),
				referenced_by_composite_count: count.nullish(),
				last_satisfied_at: count.nullish(),
				last_outcome: text.nullish(),
				last_outcome_at: count.nullish(),
				last_outcome_since: count.nullish(),
				level: text.nullish(),
				level_since: count.nullish(),
				firing_started_at: count.nullish(),
				tags: z.array(text).nullish(),
			}),
		),
	}),
	'alerts.create': z.looseObject({
		alert_id: text.nullish(),
		name: text.nullish(),
		message: text.nullish(),
	}),
	'alerts.previewSql': z.looseObject({
		sql: text.nullish(),
		metadata: map.nullish(),
	}),
	'alerts.listHistory': z.looseObject({
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		hits: open.nullish(),
	}),
	'alerts.move': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alerts.listTags': z.array(
		z.looseObject({ tag: text.nullish(), count: count.nullish() }),
	),
	'alerts.get': z.looseObject({
		alert_id: text.nullish(),
		name: text.nullish(),
		org_id: text.nullish(),
		stream_type: text.nullish(),
		stream_name: text.nullish(),
		is_real_time: flag.nullish(),
		query_condition: z
			.looseObject({ type: text.nullish(), sql: text.nullish() })
			.nullish(),
		trigger_condition: z
			.looseObject({
				period: count.nullish(),
				operator: text.nullish(),
				threshold: count.nullish(),
				frequency: count.nullish(),
				cron: text.nullish(),
				frequency_type: text.nullish(),
				silence: count.nullish(),
				align_time: flag.nullish(),
			})
			.nullish(),
		destinations: z.array(text).nullish(),
		row_template: text.nullish(),
		row_template_type: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		tz_offset: count.nullish(),
		last_triggered_at: count.nullish(),
		owner: text.nullish(),
		last_edited_by: text.nullish(),
		creates_incident: flag.nullish(),
		workflows: z.array(open).nullish(),
		pending_period_sec: count.nullish(),
		notify_on_recovery: flag.nullish(),
		recovery_destinations: z.array(open).nullish(),
		warning_destinations: z.array(open).nullish(),
		keep_firing_for: count.nullish(),
		suppress_repeats: flag.nullish(),
		version: count.nullish(),
		folder_id: text.nullish(),
		folder_name: text.nullish(),
		context_attributes: map.nullish(),
	}),
	'alerts.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alerts.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alerts.acknowledge': z.looseObject({
		changed: flag.nullish(),
		acks: z
			.array(
				z.looseObject({
					group_key: text.nullish(),
					firing_started_at: count.nullish(),
					acked_by: text.nullish(),
					acked_at: count.nullish(),
					ack_source: text.nullish(),
				}),
			)
			.nullish(),
		other_groups_unacked: count.nullish(),
	}),
	'alerts.listAcknowledgements': z.looseObject({
		acks: z.array(
			z.looseObject({
				group_key: text.nullish(),
				firing_started_at: count.nullish(),
				acked_by: text.nullish(),
				acked_at: count.nullish(),
				ack_source: text.nullish(),
			}),
		),
	}),
	'alerts.copy': z.looseObject({
		alert_id: text.nullish(),
		name: text.nullish(),
		stream_name: text.nullish(),
		destinations: z.array(text).nullish(),
		enabled: flag.nullish(),
	}),
	'alerts.setEnabled': z.looseObject({ enabled: flag }),
	'alerts.sendNow': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alerts.unacknowledge': z.looseObject({
		changed: flag.nullish(),
		ack: z
			.looseObject({
				group_key: text.nullish(),
				firing_started_at: count.nullish(),
				acked_by: text.nullish(),
				acked_at: count.nullish(),
				ack_source: text.nullish(),
			})
			.nullish(),
	}),
	'folders.list': z.looseObject({
		list: z.array(
			z.looseObject({
				folderId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
			}),
		),
	}),
	'folders.create': z.looseObject({
		folderId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
	}),
	'folders.get': z.looseObject({
		folderId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
	}),
	'folders.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'folders.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'reports.list': z.array(
		z.looseObject({
			report_id: text.nullish(),
			folder_id: text.nullish(),
			folder_name: text.nullish(),
			name: text.nullish(),
			owner: text.nullish(),
			created_at: count.nullish(),
			dashboards: z
				.array(
					z.looseObject({
						dashboard: text.nullish(),
						folder: text.nullish(),
						tabs: z.array(text).nullish(),
						timerange: z
							.looseObject({
								type: text.nullish(),
								period: text.nullish(),
								from: count.nullish(),
								to: count.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			frequency: z
				.looseObject({
					interval: count.nullish(),
					cron: text.nullish(),
					type: text.nullish(),
					align_time: flag.nullish(),
				})
				.nullish(),
			enabled: flag.nullish(),
			org_id: text.nullish(),
			is_cached: flag.nullish(),
			last_triggered_at: count.nullish(),
			next_run_at: count.nullish(),
		}),
	),
	'reports.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'reports.listHistory': z.looseObject({
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		counts: z
			.looseObject({
				succeeded: count.nullish(),
				cached: count.nullish(),
				error: count.nullish(),
				skipped: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		hits: open.nullish(),
	}),
	'reports.move': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'reports.get': z.looseObject({
		name: text.nullish(),
		title: text.nullish(),
		orgId: text.nullish(),
		frequency: z
			.looseObject({
				interval: count.nullish(),
				cron: text.nullish(),
				type: text.nullish(),
				align_time: flag.nullish(),
			})
			.nullish(),
		start: count.nullish(),
		dashboards: z
			.array(
				z.looseObject({
					dashboard: text.nullish(),
					folder: text.nullish(),
					tabs: z.array(text).nullish(),
					variables: open.nullish(),
					timerange: z
						.looseObject({
							type: text.nullish(),
							period: text.nullish(),
							from: count.nullish(),
							to: count.nullish(),
						})
						.nullish(),
					report_type: text.nullish(),
					email_attachment_type: text.nullish(),
				}),
			)
			.nullish(),
		destinations: z.array(z.looseObject({ email: text.nullish() })).nullish(),
		description: text.nullish(),
		message: text.nullish(),
		enabled: flag.nullish(),
		imagePreview: flag.nullish(),
		timezone: text.nullish(),
		timezoneOffset: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		owner: text.nullish(),
		lastEditedBy: text.nullish(),
		next_run_at: count.nullish(),
	}),
	'reports.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'reports.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'reports.setEnabled': z.looseObject({ enabled: flag }),
	'reports.sendNow': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
		run: z
			.looseObject({
				timestamp: count.nullish(),
				report_id: text.nullish(),
				report_name: text.nullish(),
				status: text.nullish(),
				is_cached: flag.nullish(),
				trigger_source: text.nullish(),
				triggered_by: text.nullish(),
				finished_at: count.nullish(),
				duration_ms: count.nullish(),
				is_partial: flag.nullish(),
				retries: count.nullish(),
				recipient_count: count.nullish(),
				delivery_attempted: flag.nullish(),
				attachment_type: text.nullish(),
				dashboard_count: count.nullish(),
				source_node: text.nullish(),
			})
			.nullish(),
	}),
	'search.run': z.looseObject({
		took: count.nullish(),
		hits: open,
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		scan_records: count.nullish(),
		is_partial: flag.nullish(),
		function_error: z.array(text).nullish(),
		new_start_time: count.nullish(),
		new_end_time: count.nullish(),
	}),
	'alertDestinations.list': z.array(
		z.looseObject({
			name: text.nullish(),
			method: text.nullish(),
			skip_tls_verify: flag.nullish(),
			template: text.nullish(),
			emails: z.array(open).nullish(),
			type: text.nullish(),
			url: text.nullish(),
			headers: map.nullish(),
			metadata: map.nullish(),
		}),
	),
	'alertDestinations.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'alertDestinations.get': z.looseObject({
		name: text.nullish(),
		method: text.nullish(),
		skip_tls_verify: flag.nullish(),
		template: text.nullish(),
		emails: z.array(open).nullish(),
		type: text.nullish(),
		url: text.nullish(),
		headers: map.nullish(),
		metadata: map.nullish(),
	}),
	'alertDestinations.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alertDestinations.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alertDestinations.sendTest': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
	}),
	'alertTemplates.list': z.array(
		z.looseObject({
			name: text.nullish(),
			body: text.nullish(),
			isPrebuilt: flag.nullish(),
			type: text.nullish(),
			title: text.nullish(),
			kind: text.nullish(),
			applies_to: z.array(open).nullish(),
		}),
	),
	'alertTemplates.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'alertTemplates.get': z.looseObject({
		name: text.nullish(),
		body: text.nullish(),
		isPrebuilt: flag.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		kind: text.nullish(),
		applies_to: z.array(open).nullish(),
		used_by: z
			.looseObject({
				destinations: count.nullish(),
				alerts: count.nullish(),
				anomaly: count.nullish(),
				synthetics: count.nullish(),
				on_call: count.nullish(),
				composites: count.nullish(),
			})
			.nullish(),
	}),
	'alertTemplates.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'alertTemplates.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'organizations.getServerConfig': z.looseObject({
		version: text.nullish(),
		commit_hash: text.nullish(),
		build_date: text.nullish(),
		build_type: text.nullish(),
		default_fts_keys: z.array(text).nullish(),
		default_secondary_index_fields: z.array(text).nullish(),
		telemetry_enabled: flag.nullish(),
		default_functions: z
			.array(z.looseObject({ name: text.nullish(), text: text.nullish() }))
			.nullish(),
		timestamp_column: text.nullish(),
		data_retention_days: count.nullish(),
		extended_data_retention_days: count.nullish(),
		sso_enabled: flag.nullish(),
		rbac_enabled: flag.nullish(),
		ingestion_url: text.nullish(),
		min_auto_refresh_interval: count.nullish(),
		max_query_range: count.nullish(),
		smtp_enabled: flag.nullish(),
	}),
	'dashboards.list': z.looseObject({
		dashboards: z.array(
			z.looseObject({
				dashboard_id: text.nullish(),
				folder_id: text.nullish(),
				folder_name: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				owner: text.nullish(),
				created: text.nullish(),
				tabs: z
					.array(
						z.looseObject({
							tabId: text.nullish(),
							name: text.nullish(),
							panels: z.array(map).nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'dashboards.create': z.looseObject({
		dashboard_id: text.nullish(),
		version: count.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		role: text.nullish(),
		owner: text.nullish(),
		created: text.nullish(),
		tabs: z
			.array(
				z.looseObject({
					tabId: text.nullish(),
					name: text.nullish(),
					panels: z.array(open).nullish(),
				}),
			)
			.nullish(),
	}),
	'dashboards.move': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'dashboards.get': z.looseObject({
		dashboard_id: text.nullish(),
		version: count.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		role: text.nullish(),
		owner: text.nullish(),
		created: text.nullish(),
		defaultRefreshInterval: count.nullish(),
		tabs: z
			.array(
				z.looseObject({
					tabId: text.nullish(),
					name: text.nullish(),
					panels: z
						.array(
							z.looseObject({
								id: text.nullish(),
								type: text.nullish(),
								title: text.nullish(),
								description: text.nullish(),
								config: open.nullish(),
								queryType: text.nullish(),
								queries: z.array(map).nullish(),
								layout: open.nullish(),
								markdownContent: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'dashboards.update': z.looseObject({
		dashboard_id: text.nullish(),
		version: count.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		role: text.nullish(),
		owner: text.nullish(),
		created: text.nullish(),
		defaultRefreshInterval: count.nullish(),
		tabs: z
			.array(
				z.looseObject({
					tabId: text.nullish(),
					name: text.nullish(),
					panels: z
						.array(
							z.looseObject({
								id: text.nullish(),
								type: text.nullish(),
								title: text.nullish(),
								description: text.nullish(),
								config: open.nullish(),
								queryType: text.nullish(),
								queries: z.array(map).nullish(),
								layout: open.nullish(),
								markdownContent: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'dashboards.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
		deleted_reports: z
			.array(z.looseObject({ report_id: text.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'dashboards.listAnnotations': z.array(
		z.looseObject({
			annotation_id: text.nullish(),
			start_time: count.nullish(),
			title: text.nullish(),
			tags: z.array(text).nullish(),
			panels: z.array(text).nullish(),
			end_time: count.nullish(),
			text: text.nullish(),
		}),
	),
	'dashboards.addAnnotations': z.array(
		z.looseObject({
			annotation_id: text.nullish(),
			start_time: count.nullish(),
			title: text.nullish(),
			tags: z.array(text).nullish(),
			panels: z.array(text).nullish(),
			end_time: count.nullish(),
			text: text.nullish(),
		}),
	),
	'dashboards.deleteAnnotations': z.looseObject({ message: text }),
	'dashboards.addPanel': z.looseObject({
		id: text,
		type: text.nullish(),
		title: text.nullish(),
		tabId: text.nullish(),
	}),
	'dashboards.updatePanel': z.looseObject({ message: text }),
	'dashboards.deletePanel': z.looseObject({ message: text }),
	'enrichmentTables.listImports': z.record(
		z.string(),
		z.array(
			z.looseObject({
				id: text.nullish(),
				org_id: text.nullish(),
				table_name: text.nullish(),
				url: text.nullish(),
				status: text.nullish(),
				created_at: count.nullish(),
				updated_at: count.nullish(),
				total_bytes_fetched: count.nullish(),
				total_records_processed: count.nullish(),
				retry_count: count.nullish(),
				append_data: flag.nullish(),
				last_byte_position: count.nullish(),
				supports_range: flag.nullish(),
			}),
		),
	),
	'enrichmentTables.importFromUrl': z.looseObject({
		message: text.nullish(),
		org_id: text.nullish(),
		table_name: text.nullish(),
		status: text.nullish(),
	}),
	'functions.list': z.looseObject({
		list: z.array(
			z.looseObject({
				function: text.nullish(),
				name: text.nullish(),
				params: text.nullish(),
				numArgs: count.nullish(),
				transType: count.nullish(),
			}),
		),
	}),
	'functions.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'functions.test': z.looseObject({
		results: z.array(
			z.looseObject({ message: text.nullish(), event: open.nullish() }),
		),
	}),
	'functions.listPipelines': z.looseObject({
		list: z.array(z.looseObject({ id: text.nullish(), name: text.nullish() })),
	}),
	'functions.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'functions.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'metrics.add': z.looseObject({ successful: count }),
	'keyValues.list': z.array(text),
	'keyValues.get': z.looseObject({ value: text }),
	'keyValues.set': z.looseObject({ message: text }),
	'keyValues.delete': z.looseObject({ message: text }),
	'metrics.getUsage': z.looseObject({ metrics: map }),
	'organizations.getOverview': z.looseObject({
		streams: z
			.looseObject({ status: text.nullish(), data: open.nullish() })
			.nullish(),
		alerts: z
			.looseObject({ status: text.nullish(), data: open.nullish() })
			.nullish(),
		pipelines: z
			.looseObject({ status: text.nullish(), data: open.nullish() })
			.nullish(),
		limits: z
			.looseObject({ status: text.nullish(), reason: text.nullish() })
			.nullish(),
		generated_at: count.nullish(),
		cached: flag.nullish(),
	}),
	'pipelines.list': z.looseObject({
		list: z.array(
			z.looseObject({
				pipeline_id: text.nullish(),
				version: count.nullish(),
				enabled: flag.nullish(),
				org: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				source: z
					.looseObject({
						source_type: text.nullish(),
						org_id: text.nullish(),
						stream_name: text.nullish(),
						stream_type: text.nullish(),
					})
					.nullish(),
				nodes: z
					.array(
						z.looseObject({
							id: text.nullish(),
							data: open.nullish(),
							position: z
								.looseObject({ x: count.nullish(), y: count.nullish() })
								.nullish(),
							io_type: text.nullish(),
							is_disabled: flag.nullish(),
						}),
					)
					.nullish(),
				edges: z
					.array(
						z.looseObject({
							id: text.nullish(),
							source: text.nullish(),
							target: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'pipelines.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
		id: text,
		name: text.nullish(),
	}),
	'pipelines.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'pipelines.listHistory': z.looseObject({
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		hits: open.nullish(),
	}),
	'pipelines.listStreams': z.looseObject({
		list: z.array(
			z.looseObject({
				org_id: text.nullish(),
				stream_name: text.nullish(),
				stream_type: text.nullish(),
			}),
		),
	}),
	'pipelines.get': z.looseObject({
		pipeline_id: text.nullish(),
		version: count.nullish(),
		enabled: flag.nullish(),
		org: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		source: z
			.looseObject({
				source_type: text.nullish(),
				org_id: text.nullish(),
				stream_name: text.nullish(),
				stream_type: text.nullish(),
			})
			.nullish(),
		nodes: z
			.array(
				z.looseObject({
					id: text.nullish(),
					data: open.nullish(),
					position: z
						.looseObject({ x: count.nullish(), y: count.nullish() })
						.nullish(),
					io_type: text.nullish(),
					is_disabled: flag.nullish(),
				}),
			)
			.nullish(),
		edges: z
			.array(
				z.looseObject({
					id: text.nullish(),
					source: text.nullish(),
					target: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pipelines.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'pipelines.setEnabled': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'metrics.listLabelValues': z.looseObject({
		status: text.nullish(),
		data: open.nullish(),
	}),
	'metrics.listLabels': z.looseObject({
		status: text.nullish(),
		data: open.nullish(),
	}),
	'metrics.list': z.looseObject({
		status: text.nullish(),
		data: open.nullish(),
	}),
	'metrics.query': z.looseObject({
		status: text.nullish(),
		data: open.nullish(),
		trace_id: text.nullish(),
	}),
	'metrics.queryRange': z.looseObject({
		status: text.nullish(),
		data: open.nullish(),
		trace_id: text.nullish(),
	}),
	'metrics.listSeries': z.looseObject({
		status: text.nullish(),
		data: open.nullish(),
	}),
	'search.listFunctions': z.looseObject({
		list: z.array(
			z.looseObject({
				name: text.nullish(),
				signature: text.nullish(),
				doc: text.nullish(),
				kind: text.nullish(),
				deprecated: flag.nullish(),
			}),
		),
	}),
	'search.listHistory': z.array(open),
	'organizations.rename': z.looseObject({
		identifier: text.nullish(),
		name: text.nullish(),
		org_type: text.nullish(),
	}),
	'search.describe': z.looseObject({
		projections: z.array(text).nullish(),
		group_by: z.array(text).nullish(),
		timeseries_field: text.nullish(),
		where_clause: text.nullish(),
		where_by_stream: map.nullish(),
	}),
	'serviceAccounts.list': z.looseObject({ data: open }),
	'serviceAccounts.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'organizations.getSettings': z.looseObject({
		data: open.nullish(),
		resolved_data_retention: z
			.looseObject({
				default: count.nullish(),
				logs: count.nullish(),
				metrics: count.nullish(),
				traces: count.nullish(),
				profiles: count.nullish(),
			})
			.nullish(),
	}),
	'organizations.updateSettings': z.looseObject({ successful: text }),
	'streams.list': z.looseObject({
		list: z.array(
			z.looseObject({
				name: text.nullish(),
				storage_type: text.nullish(),
				stream_type: text.nullish(),
				stats: z
					.looseObject({
						created_at: count.nullish(),
						doc_time_min: count.nullish(),
						doc_time_max: count.nullish(),
						doc_num: count.nullish(),
						file_num: count.nullish(),
						storage_size: count.nullish(),
						compressed_size: count.nullish(),
						index_size: count.nullish(),
						mindex_size: count.nullish(),
					})
					.nullish(),
				schema: z.array(open).nullish(),
				settings: z
					.looseObject({
						partition_keys: map.nullish(),
						full_text_search_keys: z.array(open).nullish(),
						index_fields: z.array(text).nullish(),
						bloom_filter_fields: z.array(text).nullish(),
						distinct_value_fields: z.array(open).nullish(),
						data_retention: count.nullish(),
						max_query_range: count.nullish(),
						store_original_data: flag.nullish(),
						approx_partition: flag.nullish(),
						partition_time_level: z
							.looseObject({ dynamic: flag.nullish() })
							.nullish(),
						index_updated_at: count.nullish(),
						extended_retention_days: z.array(open).nullish(),
						index_original_data: flag.nullish(),
						index_all_values: flag.nullish(),
						enable_distinct_fields: flag.nullish(),
						enable_log_patterns_extraction: flag.nullish(),
						is_llm_stream: flag.nullish(),
						storage_type: text.nullish(),
					})
					.nullish(),
				total_fields: count.nullish(),
				metrics_meta: z
					.looseObject({
						metric_type: text.nullish(),
						metric_family_name: text.nullish(),
						help: text.nullish(),
						unit: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'streams.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'streams.delete': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'streams.deleteData': z.looseObject({ id: text }),
	'streams.getDeletion': z.looseObject({
		id: text,
		status: text.nullish(),
		metadata: z.array(map).nullish(),
	}),
	'streams.deleteFields': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'streams.get': z.looseObject({
		name: text.nullish(),
		storage_type: text.nullish(),
		stream_type: text.nullish(),
		stats: z
			.looseObject({
				created_at: count.nullish(),
				doc_time_min: count.nullish(),
				doc_time_max: count.nullish(),
				doc_num: count.nullish(),
				file_num: count.nullish(),
				storage_size: count.nullish(),
				compressed_size: count.nullish(),
				index_size: count.nullish(),
				mindex_size: count.nullish(),
			})
			.nullish(),
		schema: z
			.array(z.looseObject({ name: text.nullish(), type: text.nullish() }))
			.nullish(),
		settings: z
			.looseObject({
				partition_keys: map.nullish(),
				full_text_search_keys: z.array(text).nullish(),
				index_fields: z.array(open).nullish(),
				bloom_filter_fields: z.array(open).nullish(),
				distinct_value_fields: z.array(open).nullish(),
				data_retention: count.nullish(),
				max_query_range: count.nullish(),
				store_original_data: flag.nullish(),
				approx_partition: flag.nullish(),
				partition_time_level: z
					.looseObject({ dynamic: flag.nullish() })
					.nullish(),
				index_updated_at: count.nullish(),
				index_fields_updated_at: z
					.looseObject({ message: count.nullish() })
					.nullish(),
				extended_retention_days: z.array(open).nullish(),
				index_original_data: flag.nullish(),
				index_all_values: flag.nullish(),
				enable_distinct_fields: flag.nullish(),
				enable_log_patterns_extraction: flag.nullish(),
				is_llm_stream: flag.nullish(),
				storage_type: text.nullish(),
			})
			.nullish(),
		total_fields: count.nullish(),
		inherited_retention_days: count.nullish(),
	}),
	'streams.updateSettings': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'organizations.getSummary': z.looseObject({
		streams: z
			.looseObject({
				num_streams: count.nullish(),
				num_user_streams: count.nullish(),
				total_records: count.nullish(),
				total_storage_size: count.nullish(),
				total_compressed_size: count.nullish(),
				total_index_size: count.nullish(),
				total_mindex_size: count.nullish(),
			})
			.nullish(),
		pipelines: z
			.looseObject({
				num_realtime: count.nullish(),
				num_scheduled: count.nullish(),
				trigger_status: z
					.looseObject({
						healthy: count.nullish(),
						failed: count.nullish(),
						warning: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		alerts: z
			.looseObject({
				num_realtime: count.nullish(),
				num_scheduled: count.nullish(),
				trigger_status: z
					.looseObject({
						healthy: count.nullish(),
						failed: count.nullish(),
						warning: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		total_functions: count.nullish(),
		total_dashboards: count.nullish(),
	}),
	'users.list': z.looseObject({ data: open }),
	'users.create': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'users.listRoles': z.array(
		z.looseObject({ label: text.nullish(), value: text.nullish() }),
	),
	'users.addExisting': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'users.update': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'users.remove': z.looseObject({
		code: count.nullish(),
		message: text.nullish(),
	}),
	'search.around': z.looseObject({
		took: count.nullish(),
		hits: open.nullish(),
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		scan_records: count.nullish(),
		is_partial: flag.nullish(),
	}),
	'logs.add': z.looseObject({ successful: count }),
	'search.listValues': z.looseObject({
		took: count.nullish(),
		hits: open.nullish(),
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		scan_records: count.nullish(),
		is_partial: flag.nullish(),
	}),
	'traces.list': z.looseObject({
		took: count.nullish(),
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		hits: open.nullish(),
	}),
	'traces.get': z.looseObject({
		took: count.nullish(),
		hits: open.nullish(),
		total: count.nullish(),
		from: count.nullish(),
		size: count.nullish(),
		scan_records: count.nullish(),
		is_partial: flag.nullish(),
		new_start_time: count.nullish(),
		new_end_time: count.nullish(),
		has_more: flag.nullish(),
	}),
};
