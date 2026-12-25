import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// The query route only reads, and this keeps it that way whatever the server would allow:
// one statement that starts as a read, and no statement that changes something inside it.
// Gives a query without its texts and comments, taken out in the order in which they
// start, so a quote inside a comment can't hide a statement. Nothing comes back when it
// is not certain where one of them ends.
const NAME = /[\w$\u0080-\uffff]/;
function bare(sql: string): string | undefined {
	const tag = /\$(?:[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*)?\$/y;
	let out = '';
	let at = 0;
	while (at < sql.length) {
		const char = sql.charAt(at);
		if (sql.startsWith('--', at)) {
			while (at < sql.length && !/[\r\n]/.test(sql.charAt(at))) at++;
			out += ' ';
		} else if (sql.startsWith('/*', at)) {
			const end = sql.indexOf('*/', at + 2);
			// A comment inside a comment can end in two places.
			if (end < 0 || sql.slice(at + 2, end).includes('/*')) return;
			at = end + 2;
			out += ' ';
		} else if (char === "'" || char === '"') {
			// E'…' is the one kind of text in which a backslash counts.
			const escapes = char === "'" && /(^|[^\w$])e$/i.test(out.slice(-2));
			at++;
			while (sql.charAt(at) !== char || sql.charAt(at + 1) === char) {
				if (at >= sql.length) return;
				at +=
					sql.charAt(at) === char || (escapes && sql.charAt(at) === '\\')
						? 2
						: 1;
			}
			at++;
			out += "''";
		} else if (char === '$') {
			tag.lastIndex = at;
			const mark = tag.exec(sql)?.[0];
			if (mark) {
				// In a$x$ it can be a part of the name or the start of a text.
				const end = sql.indexOf(mark, at + mark.length);
				if (end < 0 || NAME.test(sql.charAt(at - 1))) return;
				at = end + mark.length;
				out += "''";
			} else {
				at++;
				out += char;
			}
		} else {
			at++;
			out += char;
		}
	}
	return out.replace(/\s+/g, ' ').trim().replace(/ ?;$/, '');
}
// INTO only stands in a statement that writes. The second group is a statement that
// starts after a bracket or after EXPLAIN.
const CHANGES =
	/\b(into|delete from|(create|drop|alter|truncate) (or replace )?(\w+ )?(table|view|schema|database|function|index|catalog|role|user)|copy ?(\(|\S{1,500} to)|grant \w+ on|revoke \w+ on)\b|([()]|\bexplain|\banaly[sz]e|\bverbose) ?(insert|update|delete|merge|create|drop|alter|truncate|copy|grant|revoke|call|execute) (?!(is|in|not|and|or|like|ilike|between|as|asc|desc|then|else|end)\b)\w/i;
const onlyReads = (text: string) => {
	const update = text.search(/\bupdate /i);
	return (
		!text.includes(';') &&
		!CHANGES.test(text) &&
		!(update >= 0 && /\bset\b/i.test(text.slice(update)))
	);
};
const select = z
	.string()
	.min(1)
	// A longer one is refused before anything looks at its text.
	.max(100_000, { abort: true })
	.refine((sql) => {
		const text = bare(sql);
		return (
			text !== undefined &&
			/^[( ]*(select|with|show|describe|explain)\b/i.test(text) &&
			onlyReads(text)
		);
	}, 'Only one query that reads is accepted');
// Logfire puts this into a query of its own, so it has to stay one expression.
const condition = z
	.string()
	.min(1)
	.max(20_000, { abort: true })
	.refine((sql) => {
		const text = bare(sql);
		// A comment could take the rest of the query around it along.
		if (text === undefined || /--|\/\*/.test(sql.replace(/'[^']*'/g, "''")))
			return false;
		let depth = 0;
		for (const char of text) {
			if (char === '(') depth++;
			if (char === ')' && --depth < 0) return false;
		}
		return depth === 0 && onlyReads(text) && !/\b(select|union)\b/i.test(text);
	}, 'Only a condition such as is_exception is accepted');
// ISO 8601, such as PT5M.
const duration = z
	.string()
	.regex(/^P(?=.)(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?$/);
const slug = z
	.string()
	.max(50)
	.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
	.describe('Lower-case letters, digits and hyphens.');
const assignment = z.strictObject({
	channel_id: z.string().min(1).describe('From channels.list.'),
	schedule_id: z
		.string()
		.nullable()
		.optional()
		.describe('A notification window. Without one it notifies at all times.'),
});
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/);
const windows = z
	.array(
		z.strictObject({
			days: z
				.array(z.number().int().min(1).max(7))
				.min(1)
				.describe('1 is Monday, 7 is Sunday.'),
			start_time: clock,
			end_time: clock,
		}),
	)
	.min(1);
// An address that came back masked can't be saved.
const hookUrl = z
	.url({ protocol: /^https$/ })
	.refine((v) => !/(\*\*\*|%2a%2a%2a)/i.test(v), 'This address is masked');
const share = z.number().min(0).max(1);
const rollout = z.strictObject({
	labels: z
		.record(z.string(), share)
		.describe(
			'The share of apps that gets each label, such as {"production":1}. When all shares add up to less than 1, the rest gets the default in the code.',
		),
	latest_weight: share
		.optional()
		.describe(
			'The share that gets the newest version. Logfire does not explain this field.',
		),
});
// Whether any app still gets a saved value.
const reaches = (v: z.infer<typeof rollout>) =>
	Object.values(v.labels).some((x) => x > 0) || (v.latest_weight ?? 0) > 0;
const override = z.strictObject({
	name: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	// The reference leaves the value of a condition open.
	conditions: z
		.array(z.record(z.string(), z.json()))
		.min(1)
		.describe(
			'Such as [{"kind":"value-equals","attribute":"plan","value":"pro"}].',
		),
	rollout,
});
const channelConfig = z.union([
	z.strictObject({
		type: z.literal('webhook'),
		format: z.enum(['auto', 'slack-blockkit', 'slack-legacy', 'raw-data']),
		url: hookUrl,
	}),
	z.strictObject({
		type: z.literal('email'),
		recipients: z.array(email).min(1).max(50),
	}),
	z.strictObject({
		type: z.literal('slack-integration'),
		install_id: z.string().min(1),
		channel_id: z.string().min(1),
		include_agent_prompt: z
			.boolean()
			.optional()
			.describe(
				'Adds a prompt to each message that asks an AI agent to look into the problem. The default is true.',
			),
	}),
	z.strictObject({
		type: z.literal('pagerduty-integration'),
		install_id: z.string().min(1),
		service_id: z.string().min(1),
	}),
	z.strictObject({
		type: z.literal('notification'),
		recipients: z
			.array(z.string().min(1))
			.min(1)
			.describe('User IDs from members.list.'),
	}),
]);

const queryRunInput = z.strictObject({
	body: z.strictObject({
		sql: select.describe(
			'Such as SELECT start_timestamp, message FROM records WHERE is_exception ORDER BY start_timestamp DESC.',
		),
		min_timestamp: moment.describe(
			'Only rows after this time, such as 2027-01-04T00:00:00Z.',
		),
		max_timestamp: moment.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe(
				'How many rows to return, up to 10000. The default is 100, and Logfire cuts the rest without saying so. If that many rows come back, there can be more, and the reply says so in may_have_more.',
			),
		timezone: z.string().min(1).optional().describe('Such as Europe/Paris.'),
		deployment_environment: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Only these environments. An empty text stands for rows without one.',
			),
	}),
});
const organizationGetInput = z.strictObject({});
const projectsListInput = z.strictObject({});
const projectsGetInput = z.strictObject({ project_id: segment });
const projectsCreateInput = z.strictObject({
	body: z.strictObject({
		project_name: slug,
		description: z.string().max(500).optional(),
		visibility: z.enum(['private', 'public']),
	}),
});
const projectsUpdateInput = z.strictObject({
	project_id: segment,
	body: some(
		z.strictObject({
			project_name: slug.optional(),
			description: z.string().max(500).optional(),
			visibility: z.enum(['private', 'public']).optional(),
		}),
	),
});
const projectsDeleteInput = z.strictObject({ project_id: segment });
const dashboardsListInput = z.strictObject({ project_id: segment });
const dashboardsGetInput = z.strictObject({
	project_id: segment,
	dashboard_id: segment,
});
const dashboardsCreateInput = z.strictObject({
	project_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		slug: z.string().regex(/^[A-Za-z0-9._~-]+$/),
		definition: z
			.strictObject({
				kind: z.literal('Dashboard'),
				metadata: z.record(z.string(), z.json()).optional(),
				spec: z.looseObject({
					layouts: z.array(z.looseObject({ kind: z.literal('Grid') })),
				}),
			})
			.describe(
				'In the Perses format. Read one with dashboards.get to see how it looks.',
			),
	}),
});
const dashboardsUpdateInput = z.strictObject({
	project_id: segment,
	dashboard_id: segment,
	replace_layout: z
		.boolean()
		.optional()
		.describe(
			'Replace saved panel positions and visibility with the supplied definition. The default is false.',
		),
	body: z
		.strictObject({
			name: z.string().min(1).optional(),
			definition: z
				.strictObject({
					kind: z.literal('Dashboard'),
					metadata: z.record(z.string(), z.json()).optional(),
					spec: z.looseObject({
						layouts: z.array(z.looseObject({ kind: z.literal('Grid') })),
					}),
				})
				.describe(
					'In the Perses format. Read one with dashboards.get to see how it looks.',
				)
				.optional(),
			version: z
				.number()
				.int()
				.describe('The version you read last, from dashboards.get.'),
		})
		.refine(
			(v) => v.name !== undefined || v.definition !== undefined,
			'Send a name or a definition',
		),
});
const dashboardsDeleteInput = z.strictObject({
	project_id: segment,
	dashboard_id: segment,
});
const dashboardsListVersionsInput = z.strictObject({
	project_id: segment,
	dashboard_id: segment,
});
const dashboardsGetVersionInput = z.strictObject({
	project_id: segment,
	dashboard_id: segment,
	version: segment,
});
const dashboardsRestoreVersionInput = z.strictObject({
	project_id: segment,
	dashboard_id: segment,
	version: segment,
	body: z.strictObject({
		version: z
			.number()
			.int()
			.describe(
				'The version you read last. If there is a newer one, nothing is restored.',
			),
	}),
});
const alertsListInput = z.strictObject({ project_id: segment });
const alertsGetInput = z.strictObject({
	project_id: segment,
	alert_id: segment,
});
const alertsCreateInput = z.strictObject({
	project_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		query: select.describe(
			'A query that returns rows when something is wrong.',
		),
		time_window: duration.describe(
			'How far back it looks, such as PT10M. At most four times the frequency.',
		),
		frequency: duration.describe(
			'How often it runs, such as PT10M. The shortest is 10 minutes on the Personal plan and 5 on Team and Growth. The longest is a day.',
		),
		watermark: duration.describe(
			'How long it waits for late data, such as PT1M.',
		),
		active: z.boolean(),
		channel_assignments: z
			.array(assignment)
			.describe('Who is notified. An empty list tells nobody.'),
		notify_when: z.enum([
			'has_matches',
			'has_matches_changed',
			'matches_changed',
			'starts_having_matches',
			'instances_changed',
		]),
		description: z.string().optional(),
		environments: z
			.array(z.string())
			.optional()
			.describe('An empty list means all environments.'),
	}),
});
const alertsUpdateInput = z.strictObject({
	project_id: segment,
	alert_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).optional(),
			query: select
				.describe('A query that returns rows when something is wrong.')
				.optional(),
			time_window: duration
				.describe(
					'How far back it looks, such as PT10M. At most four times the frequency.',
				)
				.optional(),
			frequency: duration
				.describe(
					'How often it runs, such as PT10M. The shortest is 10 minutes on the Personal plan and 5 on Team and Growth. The longest is a day.',
				)
				.optional(),
			watermark: duration
				.describe('How long it waits for late data, such as PT1M.')
				.optional(),
			active: z.boolean().optional().describe('false silences the alert.'),
			channel_assignments: z
				.array(assignment)
				.optional()
				.describe(
					'Replaces the channels for rows that match none of the routes of the alert. Rows that match a route still go to the channels of that route. alerts.get shows the routes, which can only be changed in Logfire.',
				),
			notify_when: z
				.enum([
					'has_matches',
					'has_matches_changed',
					'matches_changed',
					'starts_having_matches',
					'instances_changed',
				])
				.optional(),
			description: z.string().optional(),
			environments: z
				.array(z.string())
				.optional()
				.describe('An empty list means all environments.'),
		}),
	),
});
const alertsDeleteInput = z.strictObject({
	project_id: segment,
	alert_id: segment,
});
const slosListInput = z.strictObject({
	project_id: segment,
	scope_kind: z.enum(['service', 'provider']).nullable().optional(),
	scope_value: z.string().nullable().optional(),
});
const slosGetInput = z.strictObject({ project_id: segment, slo_id: segment });
const slosCreateInput = z.strictObject({
	project_id: segment,
	body: z.strictObject({
		scope_kind: z
			.enum(['service', 'provider'])
			.describe(
				"What the SLO is anchored to: 'service' (a service_name) or 'provider' (an LLM provider).",
			),
		scope_value: z
			.string()
			.min(1)
			.max(200)
			.describe(
				"The service name (scope_kind='service') or provider slug like 'openai' (scope_kind='provider').",
			),
		name: z.string().min(1).max(200),
		description: z.string().nullable().optional(),
		total_query: condition.describe(
			'A condition on spans that picks what counts.',
		),
		bad_query: condition.describe(
			'A condition that picks the bad ones among them.',
		),
		target_percent: z
			.string()
			.regex(/^\d{1,2}(\.\d+)?$/)
			.describe('Between 0 and 100, as text, such as 99.9.'),
		rolling_window_seconds: z.number().int().min(3600).max(7776000),
		environments: z.array(z.string()).optional(),
		alerts: z
			.strictObject({
				fast: z
					.strictObject({ channel_assignments: z.array(assignment) })
					.optional(),
				medium: z
					.strictObject({ channel_assignments: z.array(assignment) })
					.optional(),
				slow: z
					.strictObject({ channel_assignments: z.array(assignment) })
					.optional(),
			})
			.describe('Channels for each alert. One you leave out tells nobody.')
			.optional(),
	}),
});
const slosUpdateInput = z.strictObject({
	project_id: segment,
	slo_id: segment,
	body: some(
		z.strictObject({
			name: z.string().min(1).max(200).optional(),
			description: z.string().nullable().optional(),
			total_query: condition.optional(),
			bad_query: condition.optional(),
			alerts: z
				.strictObject({
					fast: z
						.strictObject({ channel_assignments: z.array(assignment) })
						.optional(),
					medium: z
						.strictObject({ channel_assignments: z.array(assignment) })
						.optional(),
					slow: z
						.strictObject({ channel_assignments: z.array(assignment) })
						.optional(),
				})
				.optional()
				.describe(
					'New channels for an alert. One you leave out keeps its channels, and an empty list tells nobody.',
				),
			target_percent: z
				.string()
				.regex(/^\d{1,2}(\.\d+)?$/)
				.optional(),
			rolling_window_seconds: z
				.number()
				.int()
				.min(3600)
				.max(7776000)
				.optional(),
			environments: z.array(z.string()).optional(),
		}),
	),
});
const slosDeleteInput = z.strictObject({
	project_id: segment,
	slo_id: segment,
});
const channelsListInput = z.strictObject({});
const channelsGetInput = z.strictObject({ channel_id: segment });
const channelsCreateInput = z.strictObject({
	body: z.strictObject({ label: z.string().min(1), config: channelConfig }),
});
const channelsUpdateInput = z.strictObject({
	channel_id: segment,
	body: some(
		z.strictObject({
			label: z.string().min(1).optional(),
			config: channelConfig.optional(),
			active: z.boolean().optional(),
		}),
	),
});
const channelsDeleteInput = z.strictObject({ channel_id: segment });
const notificationWindowsGetInput = z.strictObject({ schedule_id: segment });
const notificationWindowsCreateInput = z.strictObject({
	body: z.strictObject({
		label: z.string().min(1),
		timezone: z.string().min(1).describe('Such as Europe/London.'),
		windows,
	}),
});
const notificationWindowsUpdateInput = z.strictObject({
	schedule_id: segment,
	body: some(
		z.strictObject({
			label: z.string().min(1).optional(),
			timezone: z.string().min(1).optional(),
			windows: windows.optional(),
		}),
	),
});
const notificationWindowsDeleteInput = z.strictObject({ schedule_id: segment });
const variablesListInput = z.strictObject({ project_id: segment });
const variablesGetInput = z.strictObject({
	project_id: segment,
	name: segment,
});
const variablesCreateInput = z.strictObject({
	project_id: segment,
	body: z.strictObject({
		name: z.string().min(1),
		description: z.string().max(500).nullable(),
		json_schema: z.record(z.string(), z.json()).nullable(),
		rollout: rollout.describe(
			'Who gets it. With no shares every app keeps the default in its code.',
		),
		overrides: z
			.array(override)
			.describe('Other shares for apps that meet a condition. Usually empty.'),
		initial_serialized_value: z
			.string()
			.optional()
			.describe('The first value, as JSON text.'),
	}),
});
const variablesSetRolloutInput = z
	.strictObject({
		project_id: segment,
		name: segment,
		body: z.strictObject({ rollout }),
		confirmReset: z
			.literal(true)
			.optional()
			.describe(
				'Only to take the variable away from every app. It is not sent to Logfire.',
			),
	})
	.refine((v) => v.confirmReset || reaches(v.body.rollout), {
		path: ['confirmReset'],
		message:
			'No app would get the variable any more. Send confirmReset true if that is meant',
	});
const variablesDeleteInput = z.strictObject({
	project_id: segment,
	name: segment,
});
const writeTokensListInput = z.strictObject({ project_id: segment });
const writeTokensCreateInput = z.strictObject({
	project_id: segment,
	body: z.strictObject({
		expires_at: moment
			.nullable()
			.describe('When it stops working. null means never.'),
	}),
});
const writeTokensRevokeInput = z.strictObject({
	project_id: segment,
	token_id: segment,
});
const readTokensListInput = z.strictObject({ project_id: segment });
const readTokensCreateInput = z.strictObject({
	project_id: segment,
	body: z.strictObject({
		expires_at: moment
			.nullable()
			.describe('When it stops working. null means never.'),
	}),
});
const readTokensRevokeInput = z.strictObject({
	project_id: segment,
	token_id: segment,
});
const membersListInput = z.strictObject({});
const membersSetRoleInput = z.strictObject({
	user_id: segment,
	body: z.strictObject({
		role: z.enum(['admin', 'member', 'guest', 'billing']),
	}),
});
const membersRemoveInput = z.strictObject({ user_id: segment });
const invitationsListInput = z.strictObject({});
const invitationsCreateInput = z.strictObject({
	body: z.strictObject({
		role: z.enum(['admin', 'member', 'guest', 'billing']),
		expiration: moment,
		max_usage_count: z.number().int().min(1).max(1000),
	}),
});
export const logfireEndpointInputSchemas: {
	'query.run': typeof queryRunInput;
	'organization.get': typeof organizationGetInput;
	'projects.list': typeof projectsListInput;
	'projects.get': typeof projectsGetInput;
	'projects.create': typeof projectsCreateInput;
	'projects.update': typeof projectsUpdateInput;
	'projects.delete': typeof projectsDeleteInput;
	'dashboards.list': typeof dashboardsListInput;
	'dashboards.get': typeof dashboardsGetInput;
	'dashboards.create': typeof dashboardsCreateInput;
	'dashboards.update': typeof dashboardsUpdateInput;
	'dashboards.delete': typeof dashboardsDeleteInput;
	'dashboards.listVersions': typeof dashboardsListVersionsInput;
	'dashboards.getVersion': typeof dashboardsGetVersionInput;
	'dashboards.restoreVersion': typeof dashboardsRestoreVersionInput;
	'alerts.list': typeof alertsListInput;
	'alerts.get': typeof alertsGetInput;
	'alerts.create': typeof alertsCreateInput;
	'alerts.update': typeof alertsUpdateInput;
	'alerts.delete': typeof alertsDeleteInput;
	'slos.list': typeof slosListInput;
	'slos.get': typeof slosGetInput;
	'slos.create': typeof slosCreateInput;
	'slos.update': typeof slosUpdateInput;
	'slos.delete': typeof slosDeleteInput;
	'channels.list': typeof channelsListInput;
	'channels.get': typeof channelsGetInput;
	'channels.create': typeof channelsCreateInput;
	'channels.update': typeof channelsUpdateInput;
	'channels.delete': typeof channelsDeleteInput;
	'notificationWindows.get': typeof notificationWindowsGetInput;
	'notificationWindows.create': typeof notificationWindowsCreateInput;
	'notificationWindows.update': typeof notificationWindowsUpdateInput;
	'notificationWindows.delete': typeof notificationWindowsDeleteInput;
	'variables.list': typeof variablesListInput;
	'variables.get': typeof variablesGetInput;
	'variables.create': typeof variablesCreateInput;
	'variables.setRollout': typeof variablesSetRolloutInput;
	'variables.delete': typeof variablesDeleteInput;
	'writeTokens.list': typeof writeTokensListInput;
	'writeTokens.create': typeof writeTokensCreateInput;
	'writeTokens.revoke': typeof writeTokensRevokeInput;
	'readTokens.list': typeof readTokensListInput;
	'readTokens.create': typeof readTokensCreateInput;
	'readTokens.revoke': typeof readTokensRevokeInput;
	'members.list': typeof membersListInput;
	'members.setRole': typeof membersSetRoleInput;
	'members.remove': typeof membersRemoveInput;
	'invitations.list': typeof invitationsListInput;
	'invitations.create': typeof invitationsCreateInput;
} = {
	'query.run': queryRunInput,
	'organization.get': organizationGetInput,
	'projects.list': projectsListInput,
	'projects.get': projectsGetInput,
	'projects.create': projectsCreateInput,
	'projects.update': projectsUpdateInput,
	'projects.delete': projectsDeleteInput,
	'dashboards.list': dashboardsListInput,
	'dashboards.get': dashboardsGetInput,
	'dashboards.create': dashboardsCreateInput,
	'dashboards.update': dashboardsUpdateInput,
	'dashboards.delete': dashboardsDeleteInput,
	'dashboards.listVersions': dashboardsListVersionsInput,
	'dashboards.getVersion': dashboardsGetVersionInput,
	'dashboards.restoreVersion': dashboardsRestoreVersionInput,
	'alerts.list': alertsListInput,
	'alerts.get': alertsGetInput,
	'alerts.create': alertsCreateInput,
	'alerts.update': alertsUpdateInput,
	'alerts.delete': alertsDeleteInput,
	'slos.list': slosListInput,
	'slos.get': slosGetInput,
	'slos.create': slosCreateInput,
	'slos.update': slosUpdateInput,
	'slos.delete': slosDeleteInput,
	'channels.list': channelsListInput,
	'channels.get': channelsGetInput,
	'channels.create': channelsCreateInput,
	'channels.update': channelsUpdateInput,
	'channels.delete': channelsDeleteInput,
	'notificationWindows.get': notificationWindowsGetInput,
	'notificationWindows.create': notificationWindowsCreateInput,
	'notificationWindows.update': notificationWindowsUpdateInput,
	'notificationWindows.delete': notificationWindowsDeleteInput,
	'variables.list': variablesListInput,
	'variables.get': variablesGetInput,
	'variables.create': variablesCreateInput,
	'variables.setRollout': variablesSetRolloutInput,
	'variables.delete': variablesDeleteInput,
	'writeTokens.list': writeTokensListInput,
	'writeTokens.create': writeTokensCreateInput,
	'writeTokens.revoke': writeTokensRevokeInput,
	'readTokens.list': readTokensListInput,
	'readTokens.create': readTokensCreateInput,
	'readTokens.revoke': readTokensRevokeInput,
	'members.list': membersListInput,
	'members.setRole': membersSetRoleInput,
	'members.remove': membersRemoveInput,
	'invitations.list': invitationsListInput,
	'invitations.create': invitationsCreateInput,
};
const queryRunOutput = z.looseObject({
	schema: z
		.looseObject({
			fields: z.array(
				z.looseObject({
					name: z.string(),
					data_type: z.json(),
					nullable: z.boolean().nullish(),
				}),
			),
		})
		.nullish(),
	data: z.array(z.record(z.string(), z.json())),
	may_have_more: z
		.literal(true)
		.optional()
		.describe(
			'Added by this plugin: as many rows as the limit came back. Raise the limit or narrow the period.',
		),
});
const organizationGetOutput = z.looseObject({
	id: reference.nullish(),
	organization_name: z.string().nullish(),
	subscription_plan: z.string().nullish(),
	has_admin_panel: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	organization_display_name: z.string().nullish(),
	github_handle: z.string().nullish(),
	location: z.string().nullish(),
	avatar: z.string().nullish(),
	links: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				icon: z.string().nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	spending_cap: numeric.nullish(),
	spending_cap_reached_at: z.string().nullish(),
	planless_grace_period_ends_at: z.string().nullish(),
	gateway_enabled: z.boolean().nullish(),
	ai_enabled: z.boolean().nullish(),
	ai_training_enabled: z.boolean().nullish(),
});
const projectsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		project_name: z.string().nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		organization_name: z.string().nullish(),
		visibility: z.string().nullish(),
		updated_at: z.string().nullish(),
		organization_role_name: z.string().nullish(),
		project_role_name: z.string().nullish(),
	}),
);
const projectsGetOutput = z.looseObject({
	id: reference.nullish(),
	project_name: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	organization_name: z.string().nullish(),
	visibility: z.string().nullish(),
	updated_at: z.string().nullish(),
	organization_role_name: z.string().nullish(),
	project_role_name: z.string().nullish(),
});
const projectsCreateOutput = z.looseObject({
	id: reference.nullish(),
	project_name: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	organization_name: z.string().nullish(),
	visibility: z.string().nullish(),
});
const projectsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	project_name: z.string().nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	organization_name: z.string().nullish(),
	visibility: z.string().nullish(),
});
const projectsDeleteOutput = z.null();
const dashboardsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		project_id: reference.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		created_by_name: z.string().nullish(),
		updated_by_name: z.string().nullish(),
		dashboard_name: z.string().nullish(),
		dashboard_slug: z.string().nullish(),
		version: numeric.nullish(),
		managed_by: z.string().nullish(),
		managed_by_name: z.string().nullish(),
		managed_allow_edits: z.boolean().nullish(),
	}),
);
const dashboardsGetOutput = z.looseObject({
	dashboard: z
		.looseObject({
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					updatedAt: z.string().nullish(),
					version: numeric.nullish(),
					project: z.string().nullish(),
					managedBy: z.string().nullish(),
					managedByName: z.string().nullish(),
					managedAllowEdits: z.boolean().nullish(),
					layoutUpdatedAt: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display: z
						.looseObject({
							name: z.string().nullish(),
							description: z.string().nullish(),
						})
						.nullish(),
					datasources: z
						.record(
							z.string(),
							z.looseObject({
								display: z
									.looseObject({
										name: z.json().nullish(),
										description: z.json().nullish(),
									})
									.nullish(),
								default: z.boolean().nullish(),
								plugin: z
									.looseObject({
										kind: z.string().nullish(),
										spec: z.json().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					variables: z
						.array(
							z.union([
								z.looseObject({
									kind: z.string().nullish(),
									spec: z
										.looseObject({
											name: z.string().nullish(),
											display: z
												.looseObject({
													name: z.json().nullish(),
													description: z.json().nullish(),
													hidden: z.json().nullish(),
												})
												.nullish(),
											value: z.string().nullish(),
											constant: z.boolean().nullish(),
										})
										.nullish(),
								}),
								z.looseObject({
									kind: z.string().nullish(),
									spec: z
										.looseObject({
											name: z.string().nullish(),
											display: z
												.looseObject({
													name: z.json().nullish(),
													description: z.json().nullish(),
													hidden: z.json().nullish(),
												})
												.nullish(),
											defaultValue: z
												.union([z.json(), z.array(z.json())])
												.nullish(),
											allowMultiple: z.boolean().nullish(),
											allowAllValue: z.boolean().nullish(),
											customAllValue: z.string().nullish(),
											capturingRegexp: z.string().nullish(),
											sort: z.string().nullish(),
											plugin: z
												.looseObject({
													kind: z.json().nullish(),
													spec: z.json().nullish(),
												})
												.nullish(),
										})
										.nullish(),
								}),
							]),
						)
						.nullish(),
					panels: z
						.record(
							z.string(),
							z.looseObject({
								kind: z.string().nullish(),
								spec: z
									.looseObject({
										display: z
											.looseObject({
												name: z.json().nullish(),
												description: z.json().nullish(),
											})
											.nullish(),
										plugin: z
											.looseObject({
												kind: z.json().nullish(),
												spec: z.json().nullish(),
											})
											.nullish(),
										queries: z
											.array(
												z.looseObject({
													kind: z.json().nullish(),
													spec: z.json().nullish(),
												}),
											)
											.nullish(),
										links: z
											.array(
												z.looseObject({
													name: z.json().nullish(),
													url: z.json().nullish(),
													tooltip: z.json().nullish(),
													renderVariables: z.json().nullish(),
													targetBlank: z.json().nullish(),
												}),
											)
											.nullish(),
										variables: z.array(z.json()).nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					layouts: z
						.array(
							z.looseObject({
								kind: z.string().nullish(),
								spec: z
									.looseObject({
										display: z
											.looseObject({
												title: z.string().nullish(),
												collapse: z
													.looseObject({ open: z.json().nullish() })
													.nullish(),
											})
											.nullish(),
										items: z
											.array(
												z.looseObject({
													x: z.json().nullish(),
													y: z.json().nullish(),
													width: z.json().nullish(),
													height: z.json().nullish(),
													content: z
														.looseObject({ $ref: z.json().nullish() })
														.nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					duration: z.string().nullish(),
					refreshInterval: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const dashboardsCreateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	dashboard_name: z.string().nullish(),
	dashboard_slug: z.string().nullish(),
	version: numeric.nullish(),
	managed_by: z.string().nullish(),
	managed_by_name: z.string().nullish(),
	managed_allow_edits: z.boolean().nullish(),
	definition: z.json().nullish(),
});
const dashboardsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	dashboard_name: z.string().nullish(),
	dashboard_slug: z.string().nullish(),
	version: numeric.nullish(),
	managed_by: z.string().nullish(),
	managed_by_name: z.string().nullish(),
	managed_allow_edits: z.boolean().nullish(),
	definition: z.json().nullish(),
});
const dashboardsDeleteOutput = z.null();
const dashboardsListVersionsOutput = z.looseObject({
	versions: z.array(
		z.looseObject({
			version: numeric.nullish(),
			dashboard_name: z.string().nullish(),
			saved_at: z.string().nullish(),
			saved_by_name: z.string().nullish(),
		}),
	),
});
const dashboardsGetVersionOutput = z.looseObject({
	version: numeric.nullish(),
	dashboard_name: z.string().nullish(),
	saved_at: z.string().nullish(),
	saved_by_name: z.string().nullish(),
	definition: z.json().nullish(),
});
const dashboardsRestoreVersionOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	dashboard_name: z.string().nullish(),
	dashboard_slug: z.string().nullish(),
	version: numeric.nullish(),
	managed_by: z.string().nullish(),
	managed_by_name: z.string().nullish(),
	managed_allow_edits: z.boolean().nullish(),
	definition: z.json().nullish(),
});
const alertsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		organization_id: reference.nullish(),
		project_id: reference.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		created_by_name: z.string().nullish(),
		updated_by_name: z.string().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		query: z.string().nullish(),
		time_window: z.string().nullish(),
		frequency: z.string().nullish(),
		watermark: z.string().nullish(),
		environments: z.array(z.string()).nullish(),
		channels: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					organization_id: reference.nullish(),
					label: z.string().nullish(),
					active: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					created_by_name: z.string().nullish(),
					updated_by_name: z.string().nullish(),
					config: z
						.union([
							z.looseObject({
								type: z.string().nullish(),
								format: z.string().nullish(),
								url: z.string().nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								auth_key: z.string().nullish(),
								base_url: z.string().nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								routing_key: z.string().nullish(),
								region: z.string().nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								install_id: reference.nullish(),
								service_id: reference.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								recipients: z.array(z.string()).nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								install_id: reference.nullish(),
								channel_id: reference.nullish(),
								include_agent_prompt: z.boolean().nullish(),
							}),
						])
						.nullish(),
					schedule_id: reference.nullish(),
				}),
			)
			.nullish(),
		channel_assignments: z
			.array(
				z.looseObject({
					channel_id: reference.nullish(),
					schedule_id: reference.nullish(),
				}),
			)
			.nullish(),
		notify_when: z.string().nullish(),
		active: z.boolean().nullish(),
		routes: z
			.array(
				z.looseObject({
					position: numeric.nullish(),
					conditions: z.json().nullish(),
					match: z.string().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
								label: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		slo_id: reference.nullish(),
		instance_policy: z
			.looseObject({
				identity_columns: z.array(z.string()).nullish(),
				pending_runs: numeric.nullish(),
				missing_runs: numeric.nullish(),
				missing_behavior: z.string().nullish(),
				continuity_runs: numeric.nullish(),
			})
			.nullish(),
		integration_id: reference.nullish(),
		schedule_warning: z.string().nullish(),
		slo_tier: numeric.nullish(),
		slo_tier_viable: z.boolean().nullish(),
		slo_bucket_tier: numeric.nullish(),
		snoozed_until: z.string().nullish(),
		suppression: z
			.looseObject({
				reason: z.string().nullish(),
				until: z.string().nullish(),
				evaluated: z.boolean().nullish(),
			})
			.nullish(),
		last_run: z.string().nullish(),
		has_matches: z.boolean().nullish(),
		fired: z.boolean().nullish(),
		has_errors: z.boolean().nullish(),
		result_length: numeric.nullish(),
		result: z
			.union([
				z.record(
					z.string(),
					z
						.union([
							z.record(
								z.string(),
								z
									.union([
										z.record(z.string(), z.json()),
										z.array(z.json()),
										z.string(),
										numeric,
										z.boolean(),
									])
									.nullable(),
							),
							z.array(
								z
									.union([
										z.record(z.string(), z.json()),
										z.array(z.json()),
										z.string(),
										numeric,
										z.boolean(),
									])
									.nullable(),
							),
							z.string(),
							numeric,
							z.boolean(),
						])
						.nullable(),
				),
				z.array(
					z
						.union([
							z.record(
								z.string(),
								z
									.union([
										z.record(z.string(), z.json()),
										z.array(z.json()),
										z.string(),
										numeric,
										z.boolean(),
									])
									.nullable(),
							),
							z.array(
								z
									.union([
										z.record(z.string(), z.json()),
										z.array(z.json()),
										z.string(),
										numeric,
										z.boolean(),
									])
									.nullable(),
							),
							z.string(),
							numeric,
							z.boolean(),
						])
						.nullable(),
				),
				z.string(),
				numeric,
				z.boolean(),
			])
			.nullish(),
	}),
);
const alertsGetOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	query: z.string().nullish(),
	time_window: z.string().nullish(),
	frequency: z.string().nullish(),
	watermark: z.string().nullish(),
	environments: z.array(z.string()),
	channels: z.array(
		z.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			label: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by_name: z.string().nullish(),
			updated_by_name: z.string().nullish(),
			config: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						format: z.string().nullish(),
						url: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						auth_key: z.string().nullish(),
						base_url: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						routing_key: z.string().nullish(),
						region: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						install_id: reference.nullish(),
						service_id: reference.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						recipients: z.array(z.string()).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						install_id: reference.nullish(),
						channel_id: reference.nullish(),
						include_agent_prompt: z.boolean().nullish(),
					}),
				])
				.nullish(),
			schedule_id: reference.nullish(),
		}),
	),
	channel_assignments: z.array(
		z.looseObject({
			channel_id: reference.nullish(),
			schedule_id: reference.nullish(),
		}),
	),
	notify_when: z.string().nullish(),
	active: z.boolean().nullish(),
	routes: z
		.array(
			z.looseObject({
				position: numeric.nullish(),
				conditions: z.json().nullish(),
				match: z.string().nullish(),
				channel_assignments: z
					.array(
						z.looseObject({
							channel_id: reference.nullish(),
							schedule_id: reference.nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	slo_id: reference.nullish(),
	instance_policy: z
		.looseObject({
			identity_columns: z.array(z.string()).nullish(),
			pending_runs: numeric.nullish(),
			missing_runs: numeric.nullish(),
			missing_behavior: z.string().nullish(),
			continuity_runs: numeric.nullish(),
		})
		.nullish(),
	integration_id: reference.nullish(),
	schedule_warning: z.string().nullish(),
	slo_tier: numeric.nullish(),
	slo_tier_viable: z.boolean().nullish(),
	slo_bucket_tier: numeric.nullish(),
	snoozed_until: z.string().nullish(),
	suppression: z
		.looseObject({
			reason: z.string().nullish(),
			until: z.string().nullish(),
			evaluated: z.boolean().nullish(),
		})
		.nullish(),
	last_run: z.string().nullish(),
	has_matches: z.boolean().nullish(),
	fired: z.boolean().nullish(),
	has_errors: z.boolean().nullish(),
	result_length: numeric.nullish(),
	result: z
		.union([
			z.record(
				z.string(),
				z
					.union([
						z.record(
							z.string(),
							z
								.union([
									z.record(
										z.string(),
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.array(
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.string(),
									numeric,
									z.boolean(),
								])
								.nullable(),
						),
						z.array(
							z
								.union([
									z.record(
										z.string(),
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.array(
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.string(),
									numeric,
									z.boolean(),
								])
								.nullable(),
						),
						z.string(),
						numeric,
						z.boolean(),
					])
					.nullable(),
			),
			z.array(
				z
					.union([
						z.record(
							z.string(),
							z
								.union([
									z.record(
										z.string(),
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.array(
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.string(),
									numeric,
									z.boolean(),
								])
								.nullable(),
						),
						z.array(
							z
								.union([
									z.record(
										z.string(),
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.array(
										z.union([
											z.record(z.string(), z.json()),
											z.array(z.json()),
											z.json(),
										]),
									),
									z.string(),
									numeric,
									z.boolean(),
								])
								.nullable(),
						),
						z.string(),
						numeric,
						z.boolean(),
					])
					.nullable(),
			),
			z.string(),
			numeric,
			z.boolean(),
		])
		.nullish(),
});
const alertsCreateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	query: z.string().nullish(),
	time_window: z.string().nullish(),
	frequency: z.string().nullish(),
	watermark: z.string().nullish(),
	environments: z.array(z.string()),
	channels: z.array(
		z.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			label: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by_name: z.string().nullish(),
			updated_by_name: z.string().nullish(),
			config: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						format: z.string().nullish(),
						url: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						auth_key: z.string().nullish(),
						base_url: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						routing_key: z.string().nullish(),
						region: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						install_id: reference.nullish(),
						service_id: reference.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						recipients: z.array(z.string()).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						install_id: reference.nullish(),
						channel_id: reference.nullish(),
						include_agent_prompt: z.boolean().nullish(),
					}),
				])
				.nullish(),
			schedule_id: reference.nullish(),
		}),
	),
	channel_assignments: z.array(
		z.looseObject({
			channel_id: reference.nullish(),
			schedule_id: reference.nullish(),
		}),
	),
	notify_when: z.string().nullish(),
	active: z.boolean().nullish(),
	routes: z
		.array(
			z.looseObject({
				position: numeric.nullish(),
				conditions: z.json().nullish(),
				match: z.string().nullish(),
				channel_assignments: z
					.array(
						z.looseObject({
							channel_id: reference.nullish(),
							schedule_id: reference.nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	slo_id: reference.nullish(),
	instance_policy: z
		.looseObject({
			identity_columns: z.array(z.string()).nullish(),
			pending_runs: numeric.nullish(),
			missing_runs: numeric.nullish(),
			missing_behavior: z.string().nullish(),
			continuity_runs: numeric.nullish(),
		})
		.nullish(),
	integration_id: reference.nullish(),
	schedule_warning: z.string().nullish(),
	slo_tier: numeric.nullish(),
	slo_tier_viable: z.boolean().nullish(),
	slo_bucket_tier: numeric.nullish(),
	snoozed_until: z.string().nullish(),
	suppression: z
		.looseObject({
			reason: z.string().nullish(),
			until: z.string().nullish(),
			evaluated: z.boolean().nullish(),
		})
		.nullish(),
	query_check: z
		.looseObject({
			status: z.string().nullish(),
			duration_ms: numeric.nullish(),
			timed_out: z.boolean().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
});
const alertsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	query: z.string().nullish(),
	time_window: z.string().nullish(),
	frequency: z.string().nullish(),
	watermark: z.string().nullish(),
	environments: z.array(z.string()),
	channels: z.array(
		z.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			label: z.string().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by_name: z.string().nullish(),
			updated_by_name: z.string().nullish(),
			config: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						format: z.string().nullish(),
						url: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						auth_key: z.string().nullish(),
						base_url: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						routing_key: z.string().nullish(),
						region: z.string().nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						install_id: reference.nullish(),
						service_id: reference.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						recipients: z.array(z.string()).nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						install_id: reference.nullish(),
						channel_id: reference.nullish(),
						include_agent_prompt: z.boolean().nullish(),
					}),
				])
				.nullish(),
			schedule_id: reference.nullish(),
		}),
	),
	channel_assignments: z.array(
		z.looseObject({
			channel_id: reference.nullish(),
			schedule_id: reference.nullish(),
		}),
	),
	notify_when: z.string().nullish(),
	active: z.boolean().nullish(),
	routes: z
		.array(
			z.looseObject({
				position: numeric.nullish(),
				conditions: z.json().nullish(),
				match: z.string().nullish(),
				channel_assignments: z
					.array(
						z.looseObject({
							channel_id: reference.nullish(),
							schedule_id: reference.nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	slo_id: reference.nullish(),
	instance_policy: z
		.looseObject({
			identity_columns: z.array(z.string()).nullish(),
			pending_runs: numeric.nullish(),
			missing_runs: numeric.nullish(),
			missing_behavior: z.string().nullish(),
			continuity_runs: numeric.nullish(),
		})
		.nullish(),
	integration_id: reference.nullish(),
	schedule_warning: z.string().nullish(),
	slo_tier: numeric.nullish(),
	slo_tier_viable: z.boolean().nullish(),
	slo_bucket_tier: numeric.nullish(),
	snoozed_until: z.string().nullish(),
	suppression: z
		.looseObject({
			reason: z.string().nullish(),
			until: z.string().nullish(),
			evaluated: z.boolean().nullish(),
		})
		.nullish(),
	query_check: z
		.looseObject({
			status: z.string().nullish(),
			duration_ms: numeric.nullish(),
			timed_out: z.boolean().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
});
const alertsDeleteOutput = z.null();
const slosListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		project_id: reference.nullish(),
		scope_kind: z.string().nullish(),
		scope_value: z.string().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		source: z.string().nullish(),
		metric_aggregation: z.string().nullish(),
		total_query: z.string().nullish(),
		bad_query: z.string().nullish(),
		threshold: z.string().nullish(),
		comparison: z.string().nullish(),
		target_percent: z.string().nullish(),
		rolling_window: z.string().nullish(),
		environments: z.array(z.string()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		created_by_name: z.string().nullish(),
		updated_by_name: z.string().nullish(),
		current_sli_percent: z.string().nullish(),
		budget_remaining_percent: z.string().nullish(),
		last_checked_at: z.string().nullish(),
		predicate_version: numeric.nullish(),
		alerts: z
			.looseObject({
				fast: z
					.looseObject({
						alert_id: reference.nullish(),
						severity: z.string().nullish(),
						viable: z.boolean().nullish(),
						channel_assignments: z
							.array(
								z.looseObject({
									channel_id: reference.nullish(),
									schedule_id: reference.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				medium: z
					.looseObject({
						alert_id: reference.nullish(),
						severity: z.string().nullish(),
						viable: z.boolean().nullish(),
						channel_assignments: z
							.array(
								z.looseObject({
									channel_id: reference.nullish(),
									schedule_id: reference.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				slow: z
					.looseObject({
						alert_id: reference.nullish(),
						severity: z.string().nullish(),
						viable: z.boolean().nullish(),
						channel_assignments: z
							.array(
								z.looseObject({
									channel_id: reference.nullish(),
									schedule_id: reference.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
);
const slosGetOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	scope_kind: z.string().nullish(),
	scope_value: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	source: z.string().nullish(),
	metric_aggregation: z.string().nullish(),
	total_query: z.string().nullish(),
	bad_query: z.string().nullish(),
	threshold: z.string().nullish(),
	comparison: z.string().nullish(),
	target_percent: z.string().nullish(),
	rolling_window: z.string().nullish(),
	environments: z.array(z.string()),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	current_sli_percent: z.string().nullish(),
	budget_remaining_percent: z.string().nullish(),
	last_checked_at: z.string().nullish(),
	predicate_version: numeric.nullish(),
	alerts: z
		.looseObject({
			fast: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			medium: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			slow: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const slosCreateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	scope_kind: z.string().nullish(),
	scope_value: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	source: z.string().nullish(),
	metric_aggregation: z.string().nullish(),
	total_query: z.string().nullish(),
	bad_query: z.string().nullish(),
	threshold: z.string().nullish(),
	comparison: z.string().nullish(),
	target_percent: z.string().nullish(),
	rolling_window: z.string().nullish(),
	environments: z.array(z.string()),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	current_sli_percent: z.string().nullish(),
	budget_remaining_percent: z.string().nullish(),
	last_checked_at: z.string().nullish(),
	predicate_version: numeric.nullish(),
	alerts: z
		.looseObject({
			fast: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			medium: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			slow: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const slosUpdateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	scope_kind: z.string().nullish(),
	scope_value: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	source: z.string().nullish(),
	metric_aggregation: z.string().nullish(),
	total_query: z.string().nullish(),
	bad_query: z.string().nullish(),
	threshold: z.string().nullish(),
	comparison: z.string().nullish(),
	target_percent: z.string().nullish(),
	rolling_window: z.string().nullish(),
	environments: z.array(z.string()),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	current_sli_percent: z.string().nullish(),
	budget_remaining_percent: z.string().nullish(),
	last_checked_at: z.string().nullish(),
	predicate_version: numeric.nullish(),
	alerts: z
		.looseObject({
			fast: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			medium: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			slow: z
				.looseObject({
					alert_id: reference.nullish(),
					severity: z.string().nullish(),
					viable: z.boolean().nullish(),
					channel_assignments: z
						.array(
							z.looseObject({
								channel_id: reference.nullish(),
								schedule_id: reference.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const slosDeleteOutput = z.null();
const channelsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		organization_id: reference.nullish(),
		label: z.string().nullish(),
		active: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		created_by_name: z.string().nullish(),
		updated_by_name: z.string().nullish(),
		config: z
			.union([
				z.looseObject({
					type: z.string().nullish(),
					format: z.string().nullish(),
					url: z.string().nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					auth_key: z.string().nullish(),
					base_url: z.string().nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					routing_key: z.string().nullish(),
					region: z.string().nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					install_id: reference.nullish(),
					service_id: reference.nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					recipients: z.array(z.string()).nullish(),
				}),
				z.looseObject({
					type: z.string().nullish(),
					install_id: reference.nullish(),
					channel_id: reference.nullish(),
					include_agent_prompt: z.boolean().nullish(),
				}),
			])
			.nullish(),
	}),
);
const channelsGetOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	label: z.string().nullish(),
	active: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	config: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				format: z.string().nullish(),
				url: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				auth_key: z.string().nullish(),
				base_url: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				routing_key: z.string().nullish(),
				region: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				install_id: reference.nullish(),
				service_id: reference.nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				recipients: z.array(z.string()).nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				install_id: reference.nullish(),
				channel_id: reference.nullish(),
				include_agent_prompt: z.boolean().nullish(),
			}),
		])
		.nullish(),
});
const channelsCreateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	label: z.string().nullish(),
	active: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	config: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				format: z.string().nullish(),
				url: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				auth_key: z.string().nullish(),
				base_url: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				routing_key: z.string().nullish(),
				region: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				install_id: reference.nullish(),
				service_id: reference.nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				recipients: z.array(z.string()).nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				install_id: reference.nullish(),
				channel_id: reference.nullish(),
				include_agent_prompt: z.boolean().nullish(),
			}),
		])
		.nullish(),
});
const channelsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	label: z.string().nullish(),
	active: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
	config: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				format: z.string().nullish(),
				url: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				auth_key: z.string().nullish(),
				base_url: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				routing_key: z.string().nullish(),
				region: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				install_id: reference.nullish(),
				service_id: reference.nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				recipients: z.array(z.string()).nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				install_id: reference.nullish(),
				channel_id: reference.nullish(),
				include_agent_prompt: z.boolean().nullish(),
			}),
		])
		.nullish(),
});
const channelsDeleteOutput = z.null();
const notificationWindowsGetOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	label: z.string().nullish(),
	timezone: z.string().nullish(),
	windows: z.array(
		z.looseObject({
			days: z.array(numeric).nullish(),
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
		}),
	),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const notificationWindowsCreateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	label: z.string().nullish(),
	timezone: z.string().nullish(),
	windows: z.array(
		z.looseObject({
			days: z.array(numeric).nullish(),
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
		}),
	),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const notificationWindowsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	label: z.string().nullish(),
	timezone: z.string().nullish(),
	windows: z.array(
		z.looseObject({
			days: z.array(numeric).nullish(),
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
		}),
	),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const notificationWindowsDeleteOutput = z.null();
const variablesListOutput = z.looseObject({
	variables: z
		.record(
			z.string(),
			z.looseObject({
				name: z.string().nullish(),
				kind: z.string().nullish(),
				labels: z.json().nullish(),
				latest_version: z
					.looseObject({
						version: numeric.nullish(),
						serialized_value: z.string().nullish(),
					})
					.nullish(),
				rollout: z.json().nullish(),
				overrides: z.json().nullish(),
				description: z.string().nullish(),
				json_schema: z.json().nullish(),
				template_inputs_schema: z.json().nullish(),
				type_name: z.string().nullish(),
				aliases: z.array(z.string()).nullish(),
				example: z.string().nullish(),
				display_name: z.string().nullish(),
				prompt_slug: z.string().nullish(),
			}),
		)
		.nullish(),
});
const variablesGetOutput = z.looseObject({
	name: z.string().nullish(),
	kind: z.string().nullish(),
	labels: z.json().nullish(),
	latest_version: z
		.looseObject({
			version: numeric.nullish(),
			serialized_value: z.string().nullish(),
		})
		.nullish(),
	rollout: z.json().nullish(),
	overrides: z.json().nullish(),
	description: z.string().nullish(),
	json_schema: z.json().nullish(),
	template_inputs_schema: z.json().nullish(),
	type_name: z.string().nullish(),
	aliases: z.array(z.string()).nullish(),
	example: z.string().nullish(),
	display_name: z.string().nullish(),
	prompt_slug: z.string().nullish(),
});
const variablesCreateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	type_id: reference.nullish(),
	type_name: z.string().nullish(),
	kind: z.string().nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	prompt_slug: z.string().nullish(),
	description: z.string().nullish(),
	json_schema: z.json().nullish(),
	template_inputs_schema: z.json().nullish(),
	labels: z.json().nullish(),
	latest_version: z
		.looseObject({
			id: reference.nullish(),
			variable_definition_id: reference.nullish(),
			version: numeric.nullish(),
			serialized_value: z.string().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			created_by: z.string().nullish(),
			created_by_name: z.string().nullish(),
		})
		.nullish(),
	rollout: z.json().nullish(),
	overrides: z.json().nullish(),
	aliases: z.array(z.string()).nullish(),
	example: z.string().nullish(),
	external: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
});
const variablesSetRolloutOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	type_id: reference.nullish(),
	type_name: z.string().nullish(),
	kind: z.string().nullish(),
	name: z.string().nullish(),
	display_name: z.string().nullish(),
	prompt_slug: z.string().nullish(),
	description: z.string().nullish(),
	json_schema: z.json().nullish(),
	template_inputs_schema: z.json().nullish(),
	labels: z.json().nullish(),
	latest_version: z
		.looseObject({
			id: reference.nullish(),
			variable_definition_id: reference.nullish(),
			version: numeric.nullish(),
			serialized_value: z.string().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			created_by: z.string().nullish(),
			created_by_name: z.string().nullish(),
		})
		.nullish(),
	rollout: z.json().nullish(),
	overrides: z.json().nullish(),
	aliases: z.array(z.string()).nullish(),
	example: z.string().nullish(),
	external: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_name: z.string().nullish(),
	updated_by_name: z.string().nullish(),
});
const variablesDeleteOutput = z.null();
const writeTokensListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		project_id: reference.nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		expires_at: z.string().nullish(),
		project_name: z.string().nullish(),
		created_by_name: z.string().nullish(),
		token_prefix: z.string().nullish(),
		active: z.boolean().nullish(),
		frontend_application_id: reference.nullish(),
		frontend_application_name: z.string().nullish(),
		frontend_application_deleted: z.boolean().nullish(),
	}),
);
const writeTokensCreateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	expires_at: z.string().nullish(),
	token: z.string().nullish(),
});
const writeTokensRevokeOutput = z.null();
const readTokensListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		project_id: reference.nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		expires_at: z.string().nullish(),
		created_by_name: z.string().nullish(),
		project_name: z.string().nullish(),
		token_prefix: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
);
const readTokensCreateOutput = z.looseObject({
	id: reference.nullish(),
	project_id: reference.nullish(),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	expires_at: z.string().nullish(),
	token: z.string().nullish(),
});
const readTokensRevokeOutput = z.null();
const membersListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		role_id: reference.nullish(),
		member_since: z.string().nullish(),
		github_username: z.string().nullish(),
		avatar: z.string().nullish(),
		role: z.string().nullish(),
	}),
);
const membersSetRoleOutput = z.null();
const membersRemoveOutput = z.null();
const invitationsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		organization_id: reference.nullish(),
		invite_url: z.string().nullish(),
		expiration: z.string().nullish(),
		max_usage_count: numeric.nullish(),
		role_id: reference.nullish(),
		usage_count: numeric.nullish(),
		created_at: z.string().nullish(),
		last_used_at: z.string().nullish(),
	}),
);
const invitationsCreateOutput = z.looseObject({
	invite_url: z.string().nullish(),
});
export const logfireEndpointOutputSchemas: {
	'query.run': typeof queryRunOutput;
	'organization.get': typeof organizationGetOutput;
	'projects.list': typeof projectsListOutput;
	'projects.get': typeof projectsGetOutput;
	'projects.create': typeof projectsCreateOutput;
	'projects.update': typeof projectsUpdateOutput;
	'projects.delete': typeof projectsDeleteOutput;
	'dashboards.list': typeof dashboardsListOutput;
	'dashboards.get': typeof dashboardsGetOutput;
	'dashboards.create': typeof dashboardsCreateOutput;
	'dashboards.update': typeof dashboardsUpdateOutput;
	'dashboards.delete': typeof dashboardsDeleteOutput;
	'dashboards.listVersions': typeof dashboardsListVersionsOutput;
	'dashboards.getVersion': typeof dashboardsGetVersionOutput;
	'dashboards.restoreVersion': typeof dashboardsRestoreVersionOutput;
	'alerts.list': typeof alertsListOutput;
	'alerts.get': typeof alertsGetOutput;
	'alerts.create': typeof alertsCreateOutput;
	'alerts.update': typeof alertsUpdateOutput;
	'alerts.delete': typeof alertsDeleteOutput;
	'slos.list': typeof slosListOutput;
	'slos.get': typeof slosGetOutput;
	'slos.create': typeof slosCreateOutput;
	'slos.update': typeof slosUpdateOutput;
	'slos.delete': typeof slosDeleteOutput;
	'channels.list': typeof channelsListOutput;
	'channels.get': typeof channelsGetOutput;
	'channels.create': typeof channelsCreateOutput;
	'channels.update': typeof channelsUpdateOutput;
	'channels.delete': typeof channelsDeleteOutput;
	'notificationWindows.get': typeof notificationWindowsGetOutput;
	'notificationWindows.create': typeof notificationWindowsCreateOutput;
	'notificationWindows.update': typeof notificationWindowsUpdateOutput;
	'notificationWindows.delete': typeof notificationWindowsDeleteOutput;
	'variables.list': typeof variablesListOutput;
	'variables.get': typeof variablesGetOutput;
	'variables.create': typeof variablesCreateOutput;
	'variables.setRollout': typeof variablesSetRolloutOutput;
	'variables.delete': typeof variablesDeleteOutput;
	'writeTokens.list': typeof writeTokensListOutput;
	'writeTokens.create': typeof writeTokensCreateOutput;
	'writeTokens.revoke': typeof writeTokensRevokeOutput;
	'readTokens.list': typeof readTokensListOutput;
	'readTokens.create': typeof readTokensCreateOutput;
	'readTokens.revoke': typeof readTokensRevokeOutput;
	'members.list': typeof membersListOutput;
	'members.setRole': typeof membersSetRoleOutput;
	'members.remove': typeof membersRemoveOutput;
	'invitations.list': typeof invitationsListOutput;
	'invitations.create': typeof invitationsCreateOutput;
} = {
	'query.run': queryRunOutput,
	'organization.get': organizationGetOutput,
	'projects.list': projectsListOutput,
	'projects.get': projectsGetOutput,
	'projects.create': projectsCreateOutput,
	'projects.update': projectsUpdateOutput,
	'projects.delete': projectsDeleteOutput,
	'dashboards.list': dashboardsListOutput,
	'dashboards.get': dashboardsGetOutput,
	'dashboards.create': dashboardsCreateOutput,
	'dashboards.update': dashboardsUpdateOutput,
	'dashboards.delete': dashboardsDeleteOutput,
	'dashboards.listVersions': dashboardsListVersionsOutput,
	'dashboards.getVersion': dashboardsGetVersionOutput,
	'dashboards.restoreVersion': dashboardsRestoreVersionOutput,
	'alerts.list': alertsListOutput,
	'alerts.get': alertsGetOutput,
	'alerts.create': alertsCreateOutput,
	'alerts.update': alertsUpdateOutput,
	'alerts.delete': alertsDeleteOutput,
	'slos.list': slosListOutput,
	'slos.get': slosGetOutput,
	'slos.create': slosCreateOutput,
	'slos.update': slosUpdateOutput,
	'slos.delete': slosDeleteOutput,
	'channels.list': channelsListOutput,
	'channels.get': channelsGetOutput,
	'channels.create': channelsCreateOutput,
	'channels.update': channelsUpdateOutput,
	'channels.delete': channelsDeleteOutput,
	'notificationWindows.get': notificationWindowsGetOutput,
	'notificationWindows.create': notificationWindowsCreateOutput,
	'notificationWindows.update': notificationWindowsUpdateOutput,
	'notificationWindows.delete': notificationWindowsDeleteOutput,
	'variables.list': variablesListOutput,
	'variables.get': variablesGetOutput,
	'variables.create': variablesCreateOutput,
	'variables.setRollout': variablesSetRolloutOutput,
	'variables.delete': variablesDeleteOutput,
	'writeTokens.list': writeTokensListOutput,
	'writeTokens.create': writeTokensCreateOutput,
	'writeTokens.revoke': writeTokensRevokeOutput,
	'readTokens.list': readTokensListOutput,
	'readTokens.create': readTokensCreateOutput,
	'readTokens.revoke': readTokensRevokeOutput,
	'members.list': membersListOutput,
	'members.setRole': membersSetRoleOutput,
	'members.remove': membersRemoveOutput,
	'invitations.list': invitationsListOutput,
	'invitations.create': invitationsCreateOutput,
};
