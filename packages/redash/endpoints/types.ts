import { z } from 'zod';
import { exact } from '../numbers';

// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const id = z.number().int().min(1).max(Number.MAX_SAFE_INTEGER);
const guid = z.guid();
const LONG = 'Give whole numbers over 15 digits as text';
const tags = z.array(z.string().trim().min(1).max(100)).max(50);
const range = z.strictObject({
	start: z.string().min(1).max(50),
	end: z.string().min(1).max(50),
});
/** A value of a parameter: one, several, or a period. */
const parameterValue = z.union([
	z.string().max(100000),
	z.number().refine(exact, LONG),
	z.array(z.string().max(10000)).min(1).max(1000),
	range,
]);
const parameter = z
	.strictObject({
		name: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[^{}]+$/, 'Leave out the brackets')
			.describe('Name, as in {{name}}'),
		title: z
			.string()
			.max(255)
			.optional()
			.describe('What people see. Left out, the name'),
		type: z
			.enum([
				'text',
				'text-pattern',
				'number',
				'enum',
				'query',
				'date',
				'datetime-local',
				'datetime-with-seconds',
				'date-range',
				'datetime-range',
				'datetime-range-with-seconds',
			])
			.describe(
				'Kind of value. A range is used as {{name.start}} and {{name.end}}. text goes into the query as it is, so people can change what it does',
			),
		value: parameterValue
			.optional()
			.describe('Value it has until somebody gives another one'),
		options: z
			.array(
				z
					.string()
					.min(1)
					.max(1000)
					.regex(/^[^\n]*$/),
			)
			.min(1)
			.max(1000)
			.optional()
			.describe('For enum: the values to choose from'),
		queryId: id
			.optional()
			.describe(
				'For query: id of the query whose first column, or the columns name and value, give the choices',
			),
		multiple: z
			.enum(['none', 'single', 'double'])
			.optional()
			.describe(
				'For enum and query: allows several values, joined by commas, each with no quotes or in single or double quotes',
			),
		regex: z
			.string()
			.min(1)
			.max(1000)
			.optional()
			.describe('For text-pattern: what the whole text has to match'),
	})
	.refine(
		({ type, options }) => (type === 'enum') === (options !== undefined),
		'enum needs options, and only enum',
	)
	.refine(
		({ type, queryId }) => (type === 'query') === (queryId !== undefined),
		'query needs queryId, and only query',
	)
	.refine(
		({ type, regex }) => (type === 'text-pattern') === (regex !== undefined),
		'text-pattern needs regex, and only text-pattern',
	)
	.refine(
		({ type, multiple }) =>
			multiple === undefined || type === 'enum' || type === 'query',
		'multiple goes with enum and query',
	);
const visualizationType = z
	.enum([
		'CHART',
		'TABLE',
		'COUNTER',
		'PIVOT',
		'COHORT',
		'FUNNEL',
		'DETAILS',
		'MAP',
		'CHOROPLETH',
		'WORD_CLOUD',
		'SANKEY',
		'SUNBURST_SEQUENCE',
		'BOXPLOT',
	])
	.describe('Kind of view');
/** Settings differ by type and version, and Redash takes them as they are. */
const visualizationOptions = z
	.record(z.string().min(1), z.json())
	.refine(
		(options) =>
			options.globalSeriesType !== 'custom' &&
			!Object.hasOwn(options, 'customCode'),
		'Charts with JavaScript of their own run it in the browser of everybody who looks. They can be made in Redash',
	)
	.refine(exact, LONG);
const comparable = ({
	operator,
	value,
}: {
	operator: string;
	value: string | number;
}) =>
	typeof value === 'number' ||
	operator === '==' ||
	operator === '!=' ||
	!Number.isNaN(Number(value));

export const redashEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'server.getStatus': z.strictObject({}),
	'activity.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'queries.list': z.strictObject({
		search: z.string().min(1).max(200).optional().describe('Words to look for'),
		show: z
			.enum(['all', 'mine', 'favorites', 'archived'])
			.optional()
			.describe('Left out, all but the archived ones'),
		tags: tags.optional().describe('Only queries with all these tags'),
		sort: z
			.enum([
				'name',
				'-name',
				'created_at',
				'-created_at',
				'executed_at',
				'-executed_at',
				'runtime',
				'-runtime',
				'schedule',
				'-schedule',
				'created_by',
				'-created_by',
			])
			.optional()
			.describe(
				'Order, with - for the other way round. Left out, newest first, and for a search best match first',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'queries.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
		query: z
			.string()
			.min(1)
			.max(1000000)
			.describe(
				'Text of the query, in the language of the data source. {{name}} stands for a parameter',
			),
		description: z
			.string()
			.min(1)
			.max(4096)
			.optional()
			.describe('What it shows'),
		tags: tags.optional().describe('Tags'),
		parameters: z
			.array(parameter)
			.max(50)
			.optional()
			.describe('What people can fill in'),
		autoLimit: z
			.boolean()
			.optional()
			.describe(
				'Redash adds LIMIT 1000 to a SELECT that has no limit, where the data source allows it. Left out, true',
			),
	}),
	'queries.get': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'queries.update': z
		.strictObject({
			queryId: id.describe('Id of the query, from queries.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			query: z
				.string()
				.min(1)
				.max(1000000)
				.optional()
				.describe(
					'Text of the query, in the language of the data source. {{name}} stands for a parameter',
				),
			dataSourceId: id
				.optional()
				.describe('Id of another data source, from dataSources.list'),
			description: z
				.string()
				.max(4096)
				.nullable()
				.optional()
				.describe('What it shows. null clears it'),
			tags: tags
				.optional()
				.describe('All tags it should have. An empty list removes them'),
			parameters: z
				.array(parameter)
				.max(50)
				.optional()
				.describe(
					'All parameters it should have. queries.get shows the present ones in the same form',
				),
			autoLimit: z
				.boolean()
				.optional()
				.describe(
					'Redash adds LIMIT 1000 to a SELECT that has no limit, where the data source allows it',
				),
			published: z
				.boolean()
				.optional()
				.describe(
					'true shows it in the lists of others, false makes it a draft',
				),
		})
		.refine(
			({ queryId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'queries.setSchedule': z
		.strictObject({
			queryId: id.describe('Id of the query, from queries.list'),
			query: z
				.string()
				.min(1)
				.max(1000000)
				.describe(
					'The text of the query, exactly as queries.get shows it. When another one is saved by now, nothing happens',
				),
			parameters: z
				.record(z.string().min(1).max(255), parameterValue)
				.optional()
				.describe(
					'The saved values each run has, as queries.get shows them: all but numbers and dates have to be here. queries.update changes them',
				),
			everySeconds: z
				.number()
				.int()
				.min(60)
				.max(2592000)
				.describe(
					'Seconds between two runs, such as 3600 for each hour, 86400 for each day or 604800 for each week',
				),
			time: z
				.string()
				.regex(
					/^([01]\d|2[0-3]):[0-5]\d$/,
					'Give hours and minutes, such as 08:00',
				)
				.optional()
				.describe('Time of day in UTC, such as 08:00. Only for whole days'),
			weekday: z
				.enum([
					'Monday',
					'Tuesday',
					'Wednesday',
					'Thursday',
					'Friday',
					'Saturday',
					'Sunday',
				])
				.optional()
				.describe('Day of the week. Only for whole weeks, and with time'),
			until: z.iso
				.date()
				.optional()
				.describe(
					'First day without runs, in UTC, such as 2099-12-31. Left out, it goes on',
				),
		})
		.refine(
			({ everySeconds, time }) =>
				time === undefined || everySeconds % 86400 === 0,
			'time needs whole days',
		)
		.refine(
			({ everySeconds, weekday, time }) =>
				weekday === undefined ||
				(everySeconds % 604800 === 0 && time !== undefined),
			'weekday needs whole weeks and a time',
		),
	'queries.stopSchedule': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'queries.restore': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'queries.archive': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'queries.fork': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'queries.run': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
		query: z
			.string()
			.min(1)
			.max(1000000)
			.describe(
				'The text of the query, exactly as queries.get shows it. When another one is saved by now, nothing happens',
			),
		parameters: z
			.record(z.string().min(1).max(255), parameterValue)
			.optional()
			.describe(
				'Values of the parameters, such as {"country":"India","period":{"start":"2026-01-01","end":"2026-01-31"}}. A list goes to one that takes several. A number or date that is left out has the value saved in the query. The others go into the text as they are and can change what it does, so each of them has to be here',
			),
		maxAgeSeconds: z
			.number()
			.int()
			.min(0)
			.max(31536000)
			.optional()
			.describe(
				'Take a saved result when it is not older than this. Left out, it is run anew',
			),
		waitSeconds: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe(
				'How long to wait for the rows. Left out, 15. When it takes longer, the answer has status running and a jobId for jobs.get',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('The most rows to give back. Left out, 100'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(10000000)
			.optional()
			.describe('How many rows to skip'),
	}),
	'queries.getResult': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('The most rows to give back. Left out, 100'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(10000000)
			.optional()
			.describe('How many rows to skip'),
	}),
	'queries.listTags': z.strictObject({}),
	'queries.favorite': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'queries.unfavorite': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'sql.run': z.strictObject({
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
		sql: z
			.string()
			.min(1)
			.max(1000000)
			.describe(
				'What to run, in the language of the data source: SQL for most, JSON or something else for others. syntax in dataSources.get tells',
			),
		autoLimit: z
			.boolean()
			.optional()
			.describe(
				'Redash adds LIMIT 1000 to a SELECT that has no limit, where the data source allows it. Left out, true',
			),
		maxAgeSeconds: z
			.number()
			.int()
			.min(0)
			.max(31536000)
			.optional()
			.describe(
				'Take a saved result when it is not older than this. Left out, it is run anew',
			),
		waitSeconds: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe(
				'How long to wait for the rows. Left out, 15. When it takes longer, the answer has status running and a jobId for jobs.get',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('The most rows to give back. Left out, 100'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(10000000)
			.optional()
			.describe('How many rows to skip'),
	}),
	'jobs.get': z.strictObject({
		jobId: guid.describe(
			'Id of the run, as jobId in the answer of queries.run or sql.run',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('The most rows to give back. Left out, 100'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(10000000)
			.optional()
			.describe('How many rows to skip'),
	}),
	'jobs.cancel': z.strictObject({
		jobId: guid.describe(
			'Id of the run, as jobId in the answer of queries.run or sql.run',
		),
	}),
	'results.get': z.strictObject({
		resultId: id.describe(
			'Id of the result, as resultId in the answer of a run',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('The most rows to give back. Left out, 100'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(10000000)
			.optional()
			.describe('How many rows to skip'),
	}),
	'visualizations.create': z.strictObject({
		queryId: id.describe('Id of the query, from queries.list'),
		type: visualizationType,
		name: z.string().min(1).max(255).describe('Name'),
		description: z.string().min(1).max(4096).optional().describe('Description'),
		options: visualizationOptions
			.optional()
			.describe(
				'Settings. For CHART such as {"globalSeriesType":"line","columnMapping":{"month":"x","revenue":"y"}}, where the type is column, line, area, pie, scatter, bubble, heatmap or box, and a column can also be series. For COUNTER such as {"counterColName":"revenue","rowNumber":1}. For the others, queries.get shows how one made in Redash looks',
			),
	}),
	'visualizations.update': z
		.strictObject({
			visualizationId: id.describe('Id of the visualization, from queries.get'),
			queryId: id.describe('Id of the query, from queries.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			description: z
				.string()
				.max(4096)
				.nullable()
				.optional()
				.describe('Description. null clears it'),
			options: visualizationOptions
				.optional()
				.describe(
					'Settings to change, by their names on the top level, each whole. The others stay',
				),
		})
		.refine(
			({ name, description, options }) =>
				name !== undefined ||
				description !== undefined ||
				options !== undefined,
			'Give something to change',
		),
	'visualizations.delete': z.strictObject({
		visualizationId: id.describe('Id of the visualization, from queries.get'),
		queryId: id.describe('Id of the query, from queries.list'),
	}),
	'dashboards.list': z.strictObject({
		search: z.string().min(1).max(200).optional().describe('Part of the name'),
		show: z
			.enum(['all', 'mine', 'favorites'])
			.optional()
			.describe('Left out, all'),
		tags: tags.optional().describe('Only dashboards with all these tags'),
		sort: z
			.enum(['name', '-name', 'created_at', '-created_at'])
			.optional()
			.describe(
				'Order, with - for the other way round. Left out, newest first',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'dashboards.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
	}),
	'dashboards.get': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.update': z
		.strictObject({
			dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			tags: tags
				.optional()
				.describe('All tags it should have. An empty list removes them'),
			published: z
				.boolean()
				.optional()
				.describe(
					'true shows it in the lists of others, false makes it a draft',
				),
			filters: z
				.boolean()
				.optional()
				.describe(
					'Whether one filter works for all widgets with the same column',
				),
		})
		.refine(
			({ dashboardId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'dashboards.restore': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.archive': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.fork': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.share': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.unshare': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.listTags': z.strictObject({}),
	'dashboards.favorite': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'dashboards.unfavorite': z.strictObject({
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'widgets.add': z
		.strictObject({
			dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
			queryId: id.optional().describe('For a visualization: id of its query'),
			visualizationId: id
				.optional()
				.describe(
					'Id of the visualization, from queries.get. The one of type TABLE shows the rows',
				),
			text: z
				.string()
				.min(1)
				.max(100000)
				.optional()
				.describe('For a text: what it says, in Markdown'),
			width: z
				.number()
				.int()
				.min(1)
				.max(12)
				.optional()
				.describe('Width, of 12'),
			height: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Height in rows of 50 pixels'),
			column: z
				.number()
				.int()
				.min(0)
				.max(11)
				.optional()
				.describe('Left edge, 0 to 11'),
			row: z
				.number()
				.int()
				.min(0)
				.max(100000)
				.optional()
				.describe('Top edge in rows, from 0'),
		})
		.refine(
			({ text, visualizationId }) =>
				(text === undefined) !== (visualizationId === undefined),
			'Give visualizationId or text',
		)
		.refine(
			({ queryId, visualizationId }) =>
				(queryId === undefined) === (visualizationId === undefined),
			'visualizationId and queryId go together',
		)
		.refine(
			({ column, row }) => (column === undefined) === (row === undefined),
			'Give column and row together',
		)
		.refine(
			({ column = 0, width = 1 }) => column + width <= 12,
			'It would stand out on the right',
		),
	'widgets.update': z
		.strictObject({
			widgetId: id.describe('Id of the widget, from dashboards.get'),
			dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
			text: z
				.string()
				.min(1)
				.max(100000)
				.optional()
				.describe('New text, in Markdown. Only for a text'),
			width: z
				.number()
				.int()
				.min(1)
				.max(12)
				.optional()
				.describe('Width, of 12'),
			height: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Height in rows of 50 pixels'),
			column: z
				.number()
				.int()
				.min(0)
				.max(11)
				.optional()
				.describe('Left edge, 0 to 11'),
			row: z
				.number()
				.int()
				.min(0)
				.max(100000)
				.optional()
				.describe('Top edge in rows, from 0'),
		})
		.refine(
			({ dashboardId, widgetId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'widgets.remove': z.strictObject({
		widgetId: id.describe('Id of the widget, from dashboards.get'),
		dashboardId: id.describe('Id of the dashboard, from dashboards.list'),
	}),
	'alerts.list': z.strictObject({
		queryId: id.optional().describe('Only alerts on this query'),
		state: z
			.enum(['ok', 'triggered', 'unknown'])
			.optional()
			.describe(
				'Only these. unknown means it was never checked, or the column was not in the result',
			),
	}),
	'alerts.create': z
		.strictObject({
			queryId: id.describe('Id of the query, from queries.list'),
			name: z.string().min(1).max(255).describe('Name'),
			column: z
				.string()
				.min(1)
				.max(255)
				.describe('Column of the result to look at'),
			selector: z
				.enum(['first', 'min', 'max'])
				.optional()
				.describe(
					'Which row counts: the first, or the one with the smallest or largest value. Left out, first',
				),
			operator: z
				.enum(['>', '>=', '<', '<=', '==', '!='])
				.describe(
					'How the value in the result has to compare with value for the alert to go off',
				),
			value: z
				.union([z.number().refine(exact, LONG), z.string().min(1).max(1000)])
				.describe('What to compare with. A text only goes with == and !='),
			remindEverySeconds: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe(
					'While it stays triggered, send again after this many seconds. 0 sends once until it is fine again. Left out, 0',
				),
			subject: z
				.string()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Own subject of the message, with {{ALERT_NAME}}, {{ALERT_STATUS}}, {{QUERY_NAME}} or {{QUERY_RESULT_VALUE}}',
				),
			body: z
				.string()
				.min(1)
				.max(100000)
				.optional()
				.describe('Own text of the message, with the same names'),
		})
		.refine(comparable, 'A text only goes with == and !='),
	'alerts.get': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
	}),
	'alerts.update': z
		.strictObject({
			alertId: id.describe('Id of the alert, from alerts.list'),
			name: z.string().min(1).max(255).optional().describe('Name'),
			column: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('Column of the result to look at'),
			selector: z
				.enum(['first', 'min', 'max'])
				.optional()
				.describe(
					'Which row counts: the first, or the one with the smallest or largest value',
				),
			operator: z
				.enum(['>', '>=', '<', '<=', '==', '!='])
				.optional()
				.describe(
					'How the value in the result has to compare with value for the alert to go off',
				),
			value: z
				.union([z.number().refine(exact, LONG), z.string().min(1).max(1000)])
				.optional()
				.describe('What to compare with. A text only goes with == and !='),
			remindEverySeconds: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe(
					'While it stays triggered, send again after this many seconds. 0 sends once until it is fine again',
				),
			subject: z
				.string()
				.min(1)
				.max(500)
				.nullable()
				.optional()
				.describe(
					'Own subject of the message, with {{ALERT_NAME}}, {{ALERT_STATUS}}, {{QUERY_NAME}} or {{QUERY_RESULT_VALUE}}. null brings back the standard one',
				),
			body: z
				.string()
				.min(1)
				.max(100000)
				.nullable()
				.optional()
				.describe(
					'Own text of the message, with the same names. null brings back the standard one',
				),
		})
		.refine(
			({ alertId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'alerts.delete': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
	}),
	'alerts.mute': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
	}),
	'alerts.unmute': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
	}),
	'alerts.listSubscribers': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
	}),
	'alerts.subscribe': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
		destinationId: id
			.optional()
			.describe(
				'Id of the destination, from destinations.list. Left out, the user the key belongs to',
			),
	}),
	'alerts.unsubscribe': z.strictObject({
		alertId: id.describe('Id of the alert, from alerts.list'),
		subscriptionId: id.describe(
			'Id of the subscription, from alerts.listSubscribers',
		),
	}),
	'destinations.list': z.strictObject({}),
	'dataSources.list': z.strictObject({}),
	'dataSources.get': z.strictObject({
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
	}),
	'dataSources.getSchema': z.strictObject({
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
		search: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Only tables with this text in the name'),
		refresh: z
			.boolean()
			.optional()
			.describe(
				'true reads them from the database again, which can take a while',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Tables on one page. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many tables to skip'),
	}),
	'dataSources.test': z.strictObject({
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
	}),
	'dataSources.pause': z.strictObject({
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
		reason: z
			.string()
			.min(1)
			.max(500)
			.optional()
			.describe('Why. People who try to run a query see it'),
	}),
	'dataSources.resume': z.strictObject({
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
	}),
	'groups.list': z.strictObject({}),
	'groups.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Name'),
	}),
	'groups.rename': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
		name: z.string().min(1).max(100).describe('New name'),
	}),
	'groups.delete': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
	}),
	'groups.listMembers': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
	}),
	'groups.addMember': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'groups.removeMember': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
		userId: id.describe('Id of the user, from users.list'),
	}),
	'groups.listDataSources': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
	}),
	'groups.setAccess': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
		access: z
			.enum(['full', 'view'])
			.describe(
				'full lets members run any text on it, view shows results and runs saved queries, also ones that change data',
			),
	}),
	'groups.removeAccess': z.strictObject({
		groupId: id.describe('Id of the group, from groups.list'),
		dataSourceId: id.describe('Id of the data source, from dataSources.list'),
	}),
	'users.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Part of the name or email address'),
		show: z
			.enum(['all', 'active', 'pending', 'disabled'])
			.optional()
			.describe(
				'pending were invited and never signed in. Left out, all but the disabled ones',
			),
		sort: z
			.enum([
				'name',
				'-name',
				'active_at',
				'-active_at',
				'created_at',
				'-created_at',
			])
			.optional()
			.describe(
				'Order, with - for the other way round. Left out, newest first',
			),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Records on one page. Left out, 25'),
	}),
	'users.invite': z.strictObject({
		name: z.string().min(1).max(320).describe('Name'),
		email: z.email().max(255).describe('Email address'),
	}),
	'users.get': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.deletePending': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.resendInvite': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.sendPasswordReset': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.disable': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'users.enable': z.strictObject({
		userId: id.describe('Id of the user, from users.list'),
	}),
	'snippets.list': z.strictObject({}),
	'snippets.create': z.strictObject({
		trigger: z
			.string()
			.min(1)
			.max(255)
			.regex(/^\S+$/, 'No spaces')
			.describe('Word people type in the editor to get the snippet'),
		snippet: z.string().min(1).max(100000).describe('The text it puts in'),
		description: z
			.string()
			.min(1)
			.max(10000)
			.optional()
			.describe('What it is for'),
	}),
	'snippets.update': z
		.strictObject({
			snippetId: id.describe('Id of the snippet, from snippets.list'),
			trigger: z
				.string()
				.min(1)
				.max(255)
				.regex(/^\S+$/, 'No spaces')
				.optional()
				.describe('Word people type in the editor to get the snippet'),
			snippet: z
				.string()
				.min(1)
				.max(100000)
				.optional()
				.describe('The text it puts in'),
			description: z.string().max(10000).optional().describe('What it is for'),
		})
		.refine(
			({ snippetId, ...change }) =>
				Object.values(change).some((value) => value !== undefined),
			'Give something to change',
		),
	'snippets.delete': z.strictObject({
		snippetId: id.describe('Id of the snippet, from snippets.list'),
	}),
};

export const redashEndpointOutputSchemas = {
	'account.get': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(z.number()).nullish(),
			permissions: z.array(z.string()),
		}),
		admin: z.boolean(),
		version: text.nullish(),
		organization: text.nullish(),
	}),
	'server.getStatus': z.looseObject({
		version: text.nullish(),
		queries: count.nullish(),
		results: count.nullish(),
		dashboards: count.nullish(),
		widgets: count.nullish(),
		queues: z.array(
			z.looseObject({ name: z.string(), waiting: count.nullish() }),
		),
		last_schedule_check: text.nullish(),
	}),
	'activity.list': z.looseObject({
		events: z.array(
			z.looseObject({
				user_name: text.nullish(),
				action: text.nullish(),
				object_type: text.nullish(),
				object_id: open.nullish(),
				created_at: text.nullish(),
				query: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'queries.list': z.looseObject({
		queries: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				url: z.string(),
				description: text.nullish(),
				query: text.nullish(),
				data_source_id: count.nullish(),
				schedule: open.nullish(),
				parameters: z
					.array(z.looseObject({ name: z.string(), type: text.nullish() }))
					.nullish(),
				autoLimit: flag.nullish(),
				tags: z.array(z.string()).nullish(),
				is_draft: flag.nullish(),
				is_archived: flag.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				user: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				visualizations: z
					.array(
						z.looseObject({
							id: z.number(),
							type: text.nullish(),
							name: text.nullish(),
							description: text.nullish(),
							options: open.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'queries.create': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.get': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.update': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.setSchedule': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.stopSchedule': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.restore': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.archive': z.looseObject({ archived: z.literal(true) }),
	'queries.fork': z.looseObject({
		query: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			description: text.nullish(),
			query: text.nullish(),
			data_source_id: count.nullish(),
			schedule: open.nullish(),
			parameters: z
				.array(z.looseObject({ name: z.string(), type: text.nullish() }))
				.nullish(),
			autoLimit: flag.nullish(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			visualizations: z
				.array(
					z.looseObject({
						id: z.number(),
						type: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						options: open.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'queries.run': z.looseObject({
		status: z.enum(['done', 'running', 'failed']),
		jobId: text.nullish(),
		error: text.nullish(),
		note: text.nullish(),
		ranQuery: text.nullish(),
		resultId: count.nullish(),
		columns: z
			.array(z.looseObject({ name: z.string(), type: text.nullish() }))
			.nullish(),
		rows: z.array(z.looseObject({})).nullish(),
		total: count.nullish(),
		more: flag.nullish(),
		retrieved_at: text.nullish(),
		runtime: count.nullish(),
	}),
	'queries.getResult': z.looseObject({
		status: z.enum(['done', 'running', 'failed']),
		jobId: text.nullish(),
		error: text.nullish(),
		note: text.nullish(),
		ranQuery: text.nullish(),
		resultId: count.nullish(),
		columns: z
			.array(z.looseObject({ name: z.string(), type: text.nullish() }))
			.nullish(),
		rows: z.array(z.looseObject({})).nullish(),
		total: count.nullish(),
		more: flag.nullish(),
		retrieved_at: text.nullish(),
		runtime: count.nullish(),
	}),
	'queries.listTags': z.looseObject({
		tags: z.array(z.looseObject({ name: z.string(), count: z.number() })),
	}),
	'queries.favorite': z.looseObject({ done: z.literal(true) }),
	'queries.unfavorite': z.looseObject({ done: z.literal(true) }),
	'sql.run': z.looseObject({
		status: z.enum(['done', 'running', 'failed']),
		jobId: text.nullish(),
		error: text.nullish(),
		note: text.nullish(),
		ranQuery: text.nullish(),
		resultId: count.nullish(),
		columns: z
			.array(z.looseObject({ name: z.string(), type: text.nullish() }))
			.nullish(),
		rows: z.array(z.looseObject({})).nullish(),
		total: count.nullish(),
		more: flag.nullish(),
		retrieved_at: text.nullish(),
		runtime: count.nullish(),
	}),
	'jobs.get': z.looseObject({
		status: z.enum(['done', 'running', 'failed']),
		jobId: text.nullish(),
		error: text.nullish(),
		note: text.nullish(),
		ranQuery: text.nullish(),
		resultId: count.nullish(),
		columns: z
			.array(z.looseObject({ name: z.string(), type: text.nullish() }))
			.nullish(),
		rows: z.array(z.looseObject({})).nullish(),
		total: count.nullish(),
		more: flag.nullish(),
		retrieved_at: text.nullish(),
		runtime: count.nullish(),
	}),
	'jobs.cancel': z.looseObject({ done: z.literal(true) }),
	'results.get': z.looseObject({
		status: z.enum(['done', 'running', 'failed']),
		jobId: text.nullish(),
		error: text.nullish(),
		note: text.nullish(),
		ranQuery: text.nullish(),
		resultId: count.nullish(),
		columns: z
			.array(z.looseObject({ name: z.string(), type: text.nullish() }))
			.nullish(),
		rows: z.array(z.looseObject({})).nullish(),
		total: count.nullish(),
		more: flag.nullish(),
		retrieved_at: text.nullish(),
		runtime: count.nullish(),
	}),
	'visualizations.create': z.looseObject({
		visualization: z.looseObject({
			id: z.number(),
			type: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			options: open.nullish(),
		}),
	}),
	'visualizations.update': z.looseObject({
		visualization: z.looseObject({
			id: z.number(),
			type: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			options: open.nullish(),
		}),
	}),
	'visualizations.delete': z.looseObject({ deleted: z.literal(true) }),
	'dashboards.list': z.looseObject({
		dashboards: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				url: z.string(),
				tags: z.array(z.string()).nullish(),
				is_draft: flag.nullish(),
				is_archived: flag.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				user: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				public: flag.nullish(),
				widgets: z
					.array(
						z.looseObject({
							id: z.number(),
							kind: z.string(),
							text: text.nullish(),
							column: count.nullish(),
							row: count.nullish(),
							width: count.nullish(),
							height: count.nullish(),
							visualization: z
								.looseObject({
									id: z.number(),
									type: text.nullish(),
									name: text.nullish(),
									queryId: count.nullish(),
									queryName: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'dashboards.create': z.looseObject({
		dashboard: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			public: flag.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.number(),
						kind: z.string(),
						text: text.nullish(),
						column: count.nullish(),
						row: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						visualization: z
							.looseObject({
								id: z.number(),
								type: text.nullish(),
								name: text.nullish(),
								queryId: count.nullish(),
								queryName: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'dashboards.get': z.looseObject({
		dashboard: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			public: flag.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.number(),
						kind: z.string(),
						text: text.nullish(),
						column: count.nullish(),
						row: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						visualization: z
							.looseObject({
								id: z.number(),
								type: text.nullish(),
								name: text.nullish(),
								queryId: count.nullish(),
								queryName: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'dashboards.update': z.looseObject({
		dashboard: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			public: flag.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.number(),
						kind: z.string(),
						text: text.nullish(),
						column: count.nullish(),
						row: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						visualization: z
							.looseObject({
								id: z.number(),
								type: text.nullish(),
								name: text.nullish(),
								queryId: count.nullish(),
								queryName: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'dashboards.restore': z.looseObject({
		dashboard: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			public: flag.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.number(),
						kind: z.string(),
						text: text.nullish(),
						column: count.nullish(),
						row: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						visualization: z
							.looseObject({
								id: z.number(),
								type: text.nullish(),
								name: text.nullish(),
								queryId: count.nullish(),
								queryName: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'dashboards.archive': z.looseObject({
		dashboard: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			public: flag.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.number(),
						kind: z.string(),
						text: text.nullish(),
						column: count.nullish(),
						row: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						visualization: z
							.looseObject({
								id: z.number(),
								type: text.nullish(),
								name: text.nullish(),
								queryId: count.nullish(),
								queryName: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'dashboards.fork': z.looseObject({
		dashboard: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			tags: z.array(z.string()).nullish(),
			is_draft: flag.nullish(),
			is_archived: flag.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			public: flag.nullish(),
			widgets: z
				.array(
					z.looseObject({
						id: z.number(),
						kind: z.string(),
						text: text.nullish(),
						column: count.nullish(),
						row: count.nullish(),
						width: count.nullish(),
						height: count.nullish(),
						visualization: z
							.looseObject({
								id: z.number(),
								type: text.nullish(),
								name: text.nullish(),
								queryId: count.nullish(),
								queryName: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'dashboards.share': z.looseObject({ url: z.string(), created: z.boolean() }),
	'dashboards.unshare': z.looseObject({ done: z.literal(true) }),
	'dashboards.listTags': z.looseObject({
		tags: z.array(z.looseObject({ name: z.string(), count: z.number() })),
	}),
	'dashboards.favorite': z.looseObject({ done: z.literal(true) }),
	'dashboards.unfavorite': z.looseObject({ done: z.literal(true) }),
	'widgets.add': z.looseObject({
		widget: z.looseObject({
			id: z.number(),
			kind: z.string(),
			text: text.nullish(),
			column: count.nullish(),
			row: count.nullish(),
			width: count.nullish(),
			height: count.nullish(),
			visualization: z
				.looseObject({
					id: z.number(),
					type: text.nullish(),
					name: text.nullish(),
					queryId: count.nullish(),
					queryName: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'widgets.update': z.looseObject({
		widget: z.looseObject({
			id: z.number(),
			kind: z.string(),
			text: text.nullish(),
			column: count.nullish(),
			row: count.nullish(),
			width: count.nullish(),
			height: count.nullish(),
			visualization: z
				.looseObject({
					id: z.number(),
					type: text.nullish(),
					name: text.nullish(),
					queryId: count.nullish(),
					queryName: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'widgets.remove': z.looseObject({ deleted: z.literal(true) }),
	'alerts.list': z.looseObject({
		alerts: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				url: z.string(),
				state: text.nullish(),
				queryId: count.nullish(),
				queryName: text.nullish(),
				column: text.nullish(),
				selector: text.nullish(),
				operator: text.nullish(),
				value: open.nullish(),
				muted: flag.nullish(),
				remindEverySeconds: count.nullish(),
				last_triggered_at: text.nullish(),
				user: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'alerts.create': z.looseObject({
		alert: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			state: text.nullish(),
			queryId: count.nullish(),
			queryName: text.nullish(),
			column: text.nullish(),
			selector: text.nullish(),
			operator: text.nullish(),
			value: open.nullish(),
			muted: flag.nullish(),
			remindEverySeconds: count.nullish(),
			last_triggered_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'alerts.get': z.looseObject({
		alert: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			state: text.nullish(),
			queryId: count.nullish(),
			queryName: text.nullish(),
			column: text.nullish(),
			selector: text.nullish(),
			operator: text.nullish(),
			value: open.nullish(),
			muted: flag.nullish(),
			remindEverySeconds: count.nullish(),
			last_triggered_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'alerts.update': z.looseObject({
		alert: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			url: z.string(),
			state: text.nullish(),
			queryId: count.nullish(),
			queryName: text.nullish(),
			column: text.nullish(),
			selector: text.nullish(),
			operator: text.nullish(),
			value: open.nullish(),
			muted: flag.nullish(),
			remindEverySeconds: count.nullish(),
			last_triggered_at: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'alerts.delete': z.looseObject({ deleted: z.literal(true) }),
	'alerts.mute': z.looseObject({ done: z.literal(true) }),
	'alerts.unmute': z.looseObject({ done: z.literal(true) }),
	'alerts.listSubscribers': z.looseObject({
		subscriptions: z.array(
			z.looseObject({
				id: z.number(),
				user: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
				destination: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						type: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'alerts.subscribe': z.looseObject({
		subscription: z.looseObject({
			id: z.number(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
			destination: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
		}),
		created: z.boolean(),
	}),
	'alerts.unsubscribe': z.looseObject({ deleted: z.literal(true) }),
	'destinations.list': z.looseObject({
		destinations: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'dataSources.list': z.looseObject({
		dataSources: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				type: text.nullish(),
				syntax: text.nullish(),
				paused: flag.nullish(),
				pause_reason: text.nullish(),
				view_only: flag.nullish(),
			}),
		),
	}),
	'dataSources.get': z.looseObject({
		dataSource: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			type: text.nullish(),
			syntax: text.nullish(),
			paused: flag.nullish(),
			pause_reason: text.nullish(),
			view_only: flag.nullish(),
		}),
	}),
	'dataSources.getSchema': z.looseObject({
		tables: z.array(
			z.looseObject({
				name: z.string(),
				columns: z.array(
					z.looseObject({ name: z.string(), type: text.nullish() }),
				),
			}),
		),
		total: count.nullish(),
	}),
	'dataSources.test': z.looseObject({ ok: z.boolean(), error: text.nullish() }),
	'dataSources.pause': z.looseObject({
		dataSource: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			type: text.nullish(),
			syntax: text.nullish(),
			paused: flag.nullish(),
			pause_reason: text.nullish(),
			view_only: flag.nullish(),
		}),
	}),
	'dataSources.resume': z.looseObject({
		dataSource: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			type: text.nullish(),
			syntax: text.nullish(),
			paused: flag.nullish(),
			pause_reason: text.nullish(),
			view_only: flag.nullish(),
		}),
	}),
	'groups.list': z.looseObject({
		groups: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				type: text.nullish(),
				permissions: z.array(z.string()).nullish(),
			}),
		),
	}),
	'groups.create': z.looseObject({
		group: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			type: text.nullish(),
			permissions: z.array(z.string()).nullish(),
		}),
	}),
	'groups.rename': z.looseObject({
		group: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			type: text.nullish(),
			permissions: z.array(z.string()).nullish(),
		}),
	}),
	'groups.delete': z.looseObject({ deleted: z.literal(true) }),
	'groups.listMembers': z.looseObject({
		users: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				email: text.nullish(),
				groups: z.array(open).nullish(),
				is_disabled: flag.nullish(),
				is_invitation_pending: flag.nullish(),
				active_at: text.nullish(),
				created_at: text.nullish(),
			}),
		),
	}),
	'groups.addMember': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(open).nullish(),
			is_disabled: flag.nullish(),
			is_invitation_pending: flag.nullish(),
			active_at: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'groups.removeMember': z.looseObject({ done: z.literal(true) }),
	'groups.listDataSources': z.looseObject({
		dataSources: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				type: text.nullish(),
				syntax: text.nullish(),
				paused: flag.nullish(),
				pause_reason: text.nullish(),
				view_only: flag.nullish(),
			}),
		),
	}),
	'groups.setAccess': z.looseObject({
		dataSource: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			type: text.nullish(),
			syntax: text.nullish(),
			paused: flag.nullish(),
			pause_reason: text.nullish(),
			view_only: flag.nullish(),
		}),
	}),
	'groups.removeAccess': z.looseObject({ done: z.literal(true) }),
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({
				id: z.number(),
				name: text.nullish(),
				email: text.nullish(),
				groups: z.array(open).nullish(),
				is_disabled: flag.nullish(),
				is_invitation_pending: flag.nullish(),
				active_at: text.nullish(),
				created_at: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'users.invite': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(open).nullish(),
			is_disabled: flag.nullish(),
			is_invitation_pending: flag.nullish(),
			active_at: text.nullish(),
			created_at: text.nullish(),
		}),
		emailed: z.boolean(),
	}),
	'users.get': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(open).nullish(),
			is_disabled: flag.nullish(),
			is_invitation_pending: flag.nullish(),
			active_at: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'users.deletePending': z.looseObject({ deleted: z.literal(true) }),
	'users.resendInvite': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(open).nullish(),
			is_disabled: flag.nullish(),
			is_invitation_pending: flag.nullish(),
			active_at: text.nullish(),
			created_at: text.nullish(),
		}),
		emailed: z.boolean(),
	}),
	'users.sendPasswordReset': z.looseObject({ done: z.literal(true) }),
	'users.disable': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(open).nullish(),
			is_disabled: flag.nullish(),
			is_invitation_pending: flag.nullish(),
			active_at: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'users.enable': z.looseObject({
		user: z.looseObject({
			id: z.number(),
			name: text.nullish(),
			email: text.nullish(),
			groups: z.array(open).nullish(),
			is_disabled: flag.nullish(),
			is_invitation_pending: flag.nullish(),
			active_at: text.nullish(),
			created_at: text.nullish(),
		}),
	}),
	'snippets.list': z.looseObject({
		snippets: z.array(
			z.looseObject({
				id: z.number(),
				trigger: text.nullish(),
				description: text.nullish(),
				snippet: text.nullish(),
				user: z
					.looseObject({
						id: z.number(),
						name: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'snippets.create': z.looseObject({
		snippet: z.looseObject({
			id: z.number(),
			trigger: text.nullish(),
			description: text.nullish(),
			snippet: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'snippets.update': z.looseObject({
		snippet: z.looseObject({
			id: z.number(),
			trigger: text.nullish(),
			description: text.nullish(),
			snippet: text.nullish(),
			user: z
				.looseObject({
					id: z.number(),
					name: text.nullish(),
					email: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'snippets.delete': z.looseObject({ deleted: z.literal(true) }),
};
