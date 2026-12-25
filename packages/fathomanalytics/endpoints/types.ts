import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
const utc = (value: string) => Date.parse(`${value.replace(' ', 'T')}Z`);
/** A date and time that is on the calendar. */
const moment = z
	.string()
	.regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
	.refine((value) => {
		const time = utc(value);
		return (
			!Number.isNaN(time) &&
			new Date(time).toISOString().slice(0, 19).replace('T', ' ') === value
		);
	}, 'Not a date and time that exists');
type Report = {
	aggregates: string[];
	field_grouping?: string[];
	date_grouping?: string;
	sort_by?: string;
	date_from?: string;
	date_to?: string;
};
const ordered = ({ date_from, date_to }: Report) =>
	!date_from || !date_to || utc(date_from) < utc(date_to);
const DAY = 24 * 60 * 60 * 1000;
const hourly = ({ date_grouping, date_from, date_to }: Report) => {
	if (date_grouping !== 'hour') return true;
	if (!date_from) return false;
	// Now is given a day more, as the timezone of the site is not known here.
	return date_to
		? utc(date_to) - utc(date_from) <= 7 * DAY
		: Date.now() - utc(date_from) <= 8 * DAY;
};
const sorted = ({
	sort_by,
	aggregates,
	field_grouping,
	date_grouping,
}: Report) => {
	const field = sort_by?.split(':')[0];
	return (
		!field ||
		aggregates.includes(field) ||
		!!field_grouping?.includes(field) ||
		(field === 'timestamp' && !!date_grouping)
	);
};

const siteReply = z.looseObject({
	id: id.nullish(),
	object: text.nullish(),
	name: text.nullish(),
	sharing: text.nullish(),
	created_at: text.nullish(),
	timezone: text.nullish(),
});
const eventReply = z.looseObject({
	object: text.nullish(),
	name: text.nullish(),
	currency: text.nullish(),
	created_at: text.nullish(),
});
const milestoneReply = z.looseObject({
	id: id.nullish(),
	object: text.nullish(),
	name: text.nullish(),
	milestone_date: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});

export const fathomanalyticsEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.getToken': z.strictObject({}),
	'sites.list': z
		.strictObject({
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('How many, 10 without it.'),
			starting_after: z
				.string()
				.optional()
				.describe('The id of the last item of a page, for the page after it.'),
			ending_before: z
				.string()
				.optional()
				.describe(
					'The id of the first item of a page, for the page before it, which comes in reverse order. Not together with starting_after.',
				),
		})
		.refine(
			(v) => !v.starting_after || !v.ending_before,
			'Give starting_after or ending_before, not both',
		),
	'sites.create': z
		.strictObject({
			name: z
				.string()
				.min(1)
				.max(255)
				.describe('Name of the site. It does not have to match its address.'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe('Timezone of its reports, such as America/New_York.'),
			multi_domain: z
				.boolean()
				.optional()
				.describe(
					'Whether the site tracks several domains. true needs multi_domain_option.',
				),
			multi_domain_option: z
				.enum(['combined', 'separate'])
				.optional()
				.describe(
					'Whether reports show all domains together or each one by itself.',
				),
		})
		.refine(
			(v) =>
				(v.multi_domain === true) === (v.multi_domain_option !== undefined),
			'multi_domain true and multi_domain_option go together',
		),
	'sites.get': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
	}),
	'sites.update': z
		.strictObject({
			site_id: segment.describe(
				'Id of the site, from sites.list. It is the one in your tracking code.',
			),
			name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('Name of the site. It does not have to match its address.'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe('Timezone of its reports, such as America/New_York.'),
			multi_domain: z
				.boolean()
				.optional()
				.describe(
					'Whether the site tracks several domains. true needs multi_domain_option.',
				),
			multi_domain_option: z
				.enum(['combined', 'separate'])
				.optional()
				.describe(
					'Whether reports show all domains together or each one by itself.',
				),
		})
		.refine(
			({ site_id: _, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				(v.multi_domain === true) === (v.multi_domain_option !== undefined),
			'multi_domain true and multi_domain_option go together',
		),
	'sites.setSharing': z
		.strictObject({
			site_id: segment.describe(
				'Id of the site, from sites.list. It is the one in your tracking code.',
			),
			sharing: z.enum(['none', 'private', 'public']),
			share_password: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'Password for the dashboard. private needs it, and it replaces the one before. Fathom does not say whether it stays stored after none or public.',
				),
		})
		.refine(
			(v) => (v.sharing === 'private') === (v.share_password !== undefined),
			'private needs share_password, and only private takes it',
		),
	'sites.delete': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
	}),
	'events.list': z
		.strictObject({
			site_id: segment.describe(
				'Id of the site, from sites.list. It is the one in your tracking code.',
			),
			starting_after: z
				.string()
				.optional()
				.describe(
					'The name of the last item of a page, for the page after it.',
				),
			ending_before: z
				.string()
				.optional()
				.describe(
					'The name of the first item of a page, for the page before it, which comes in reverse order. Not together with starting_after.',
				),
		})
		.refine(
			(v) => !v.starting_after || !v.ending_before,
			'Give starting_after or ending_before, not both',
		),
	'events.resetCurrency': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
		name: z.string().min(1).describe('Name of the event, as in events.list.'),
	}),
	'events.setCurrency': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the event, as in events.list.'),
		currency: z.enum([
			'dollar',
			'pound',
			'euro',
			'yuan',
			'peso',
			'shekel',
			'yen',
			'won',
			'hryvnia',
			'franc',
			'rupee',
			'integer',
			'none',
		]),
	}),
	'milestones.list': z
		.strictObject({
			site_id: segment.describe(
				'Id of the site, from sites.list. It is the one in your tracking code.',
			),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('How many, 10 without it.'),
			starting_after: z
				.string()
				.optional()
				.describe('The id of the last item of a page, for the page after it.'),
			ending_before: z
				.string()
				.optional()
				.describe(
					'The id of the first item of a page, for the page before it, which comes in reverse order. Not together with starting_after.',
				),
		})
		.refine(
			(v) => !v.starting_after || !v.ending_before,
			'Give starting_after or ending_before, not both',
		),
	'milestones.create': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
		name: z.string().min(1).max(30).describe('Name of the milestone.'),
		milestone_date: z.iso.date().describe('The day, such as 2024-01-15.'),
	}),
	'milestones.get': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
		milestone_id: segment.describe(
			'Id of the milestone, from milestones.list.',
		),
	}),
	'milestones.update': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
		milestone_id: segment.describe(
			'Id of the milestone, from milestones.list.',
		),
		name: z.string().min(1).max(30).describe('Name of the milestone.'),
		milestone_date: z.iso.date().describe('The day, such as 2024-01-15.'),
	}),
	'milestones.delete': z.strictObject({
		site_id: segment.describe(
			'Id of the site, from sites.list. It is the one in your tracking code.',
		),
		milestone_id: segment.describe(
			'Id of the milestone, from milestones.list.',
		),
	}),
	'reports.traffic': z
		.strictObject({
			site_id: id.describe('Id of the site, from sites.list.'),
			aggregates: z
				.array(
					z.enum([
						'visits',
						'uniques',
						'pageviews',
						'avg_duration',
						'bounce_rate',
					]),
				)
				.min(1)
				.describe('What to count.'),
			field_grouping: z
				.array(
					z.enum([
						'hostname',
						'pathname',
						'entry_page',
						'exit_page',
						'referrer_hostname',
						'referrer_pathname',
						'referrer_source',
						'ai_source',
						'ref',
						'utm_campaign',
						'utm_source',
						'utm_medium',
						'utm_content',
						'utm_term',
						'browser',
						'country_code',
						'city',
						'state',
						'region',
						'device_type',
						'operating_system',
						'keyword',
					]),
				)
				.min(1)
				.optional()
				.describe(
					'One row for each value of these fields. With ai_source alone, visits that did not come from an AI tool are left out.',
				),
			date_grouping: z
				.enum(['hour', 'day', 'month', 'year'])
				.optional()
				.describe(
					'One row for each of these periods. hour needs date_from and works for up to 7 days.',
				),
			sort_by: z
				.string()
				.regex(/^\w+:(asc|desc)$/)
				.optional()
				.describe(
					'A field of the report and a direction, such as pageviews:desc. With date_grouping also timestamp:asc.',
				),
			date_from: moment
				.optional()
				.describe(
					'Start. Without it, from the first visit on record. Such as 2026-04-01 15:31:00, in the timezone of the site.',
				),
			date_to: moment
				.optional()
				.describe(
					'End, now without it. Such as 2026-04-01 15:31:00, in the timezone of the site.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe(
					'How many rows, at most 1000. Without it, a report with field_grouping has 500, and one without field_grouping has them all. There are no further pages, so narrow the dates or filters when a report is full.',
				),
			filters: z
				.array(
					z.strictObject({
						property: z.enum([
							'domain',
							'hostname',
							'pathname',
							'entry_page',
							'exit_page',
							'referrer_hostname',
							'referrer_pathname',
							'referrer_source',
							'ai_source',
							'ref',
							'utm_campaign',
							'utm_source',
							'utm_medium',
							'utm_content',
							'utm_term',
							'browser',
							'country_code',
							'city',
							'state',
							'region',
							'device_type',
							'operating_system',
						]),
						operator: z.enum([
							'is',
							'is not',
							'is like',
							'is not like',
							'matching',
							'not matching',
						]),
						value: z.string(),
					}),
				)
				.min(1)
				.optional()
				.describe('Conditions that rows have to meet.'),
		})
		.refine(
			(v) =>
				v.filters?.every(
					(f) =>
						!/^(browser|country_code|city|state|region|device_type|operating_system)$/.test(
							f.property,
						) || /^is( not)?$/.test(f.operator),
				) ?? true,
			'This property only takes is and is not',
		)
		.refine(ordered, 'date_from has to be before date_to')
		.refine(hourly, 'hour needs date_from and at most 7 days')
		.refine(
			sorted,
			'sort_by takes a field in aggregates or field_grouping, or timestamp with date_grouping',
		),
	'reports.events': z
		.strictObject({
			site_id: id.describe('Id of the site, from sites.list.'),
			entity_name: z
				.string()
				.min(1)
				.describe('Name of the event, from events.list.'),
			aggregates: z
				.array(z.enum(['conversions', 'unique_conversions', 'value']))
				.min(1)
				.describe('What to count.'),
			field_grouping: z
				.array(
					z.enum([
						'hostname',
						'pathname',
						'entry_page',
						'exit_page',
						'referrer_hostname',
						'referrer_pathname',
						'referrer_source',
						'ai_source',
						'ref',
						'utm_campaign',
						'utm_source',
						'utm_medium',
						'utm_content',
						'utm_term',
						'browser',
						'country_code',
						'city',
						'state',
						'region',
						'device_type',
						'operating_system',
						'keyword',
					]),
				)
				.min(1)
				.optional()
				.describe(
					'One row for each value of these fields. With ai_source alone, visits that did not come from an AI tool are left out.',
				),
			date_grouping: z
				.enum(['hour', 'day', 'month', 'year'])
				.optional()
				.describe(
					'One row for each of these periods. hour needs date_from and works for up to 7 days.',
				),
			sort_by: z
				.string()
				.regex(/^\w+:(asc|desc)$/)
				.optional()
				.describe(
					'A field of the report and a direction, such as conversions:desc. With date_grouping also timestamp:asc.',
				),
			date_from: moment
				.optional()
				.describe(
					'Start. Without it, from the first visit on record. Such as 2026-04-01 15:31:00, in the timezone of the site.',
				),
			date_to: moment
				.optional()
				.describe(
					'End, now without it. Such as 2026-04-01 15:31:00, in the timezone of the site.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe(
					'How many rows, at most 1000. Without it, a report with field_grouping has 500, and one without field_grouping has them all. There are no further pages, so narrow the dates or filters when a report is full.',
				),
			filters: z
				.array(
					z.strictObject({
						property: z.enum([
							'domain',
							'hostname',
							'pathname',
							'entry_page',
							'exit_page',
							'referrer_hostname',
							'referrer_pathname',
							'referrer_source',
							'ai_source',
							'ref',
							'utm_campaign',
							'utm_source',
							'utm_medium',
							'utm_content',
							'utm_term',
							'browser',
							'country_code',
							'city',
							'state',
							'region',
							'device_type',
							'operating_system',
						]),
						operator: z.enum([
							'is',
							'is not',
							'is like',
							'is not like',
							'matching',
							'not matching',
						]),
						value: z.string(),
					}),
				)
				.min(1)
				.optional()
				.describe('Conditions that rows have to meet.'),
		})
		.refine(
			(v) =>
				v.filters?.every(
					(f) =>
						!/^(browser|country_code|city|state|region|device_type|operating_system)$/.test(
							f.property,
						) || /^is( not)?$/.test(f.operator),
				) ?? true,
			'This property only takes is and is not',
		)
		.refine(ordered, 'date_from has to be before date_to')
		.refine(hourly, 'hour needs date_from and at most 7 days')
		.refine(
			sorted,
			'sort_by takes a field in aggregates or field_grouping, or timestamp with date_grouping',
		),
	'reports.currentVisitors': z.strictObject({
		site_id: id.describe('Id of the site, from sites.list.'),
		detailed: z.boolean().optional(),
	}),
};

export const fathomanalyticsEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
	}),
	'account.getToken': z.looseObject({
		name: text.nullish(),
		version: count.nullish(),
		abilities: z.array(text),
		last_used_at: text.nullish(),
		expires_at: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'sites.list': z.looseObject({
		object: text.nullish(),
		url: text.nullish(),
		has_more: flag,
		data: z.array(siteReply),
	}),
	'sites.create': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		sharing: text.nullish(),
		created_at: text.nullish(),
		timezone: text.nullish(),
	}),
	'sites.get': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		sharing: text.nullish(),
		created_at: text.nullish(),
		timezone: text.nullish(),
	}),
	'sites.update': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		sharing: text.nullish(),
		created_at: text.nullish(),
		timezone: text.nullish(),
	}),
	'sites.setSharing': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		sharing: text,
		created_at: text.nullish(),
		timezone: text.nullish(),
	}),
	'sites.delete': z.looseObject({
		id: id.nullish(),
		object: text.nullish(),
		deleted: flag,
	}),
	'events.list': z.looseObject({
		object: text.nullish(),
		url: text.nullish(),
		has_more: flag,
		data: z.array(eventReply),
	}),
	'events.resetCurrency': z.looseObject({
		object: text.nullish(),
		name: text.nullish(),
		deleted: flag,
	}),
	'events.setCurrency': z.looseObject({
		object: text.nullish(),
		name: text.nullish(),
		currency: text.nullish(),
		updated: flag,
	}),
	'milestones.list': z.looseObject({
		object: text.nullish(),
		url: text.nullish(),
		has_more: flag,
		data: z.array(milestoneReply),
	}),
	'milestones.create': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		milestone_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'milestones.get': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		milestone_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'milestones.update': z.looseObject({
		id: id,
		object: text.nullish(),
		name: text.nullish(),
		milestone_date: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'milestones.delete': z.looseObject({
		id: id.nullish(),
		object: text.nullish(),
		deleted: flag,
	}),
	'reports.traffic': z.array(
		z.record(z.string(), z.union([z.string(), z.number()]).nullable()),
	),
	'reports.events': z.array(
		z.record(z.string(), z.union([z.string(), z.number()]).nullable()),
	),
	'reports.currentVisitors': z.looseObject({
		total: count,
		content: z
			.array(
				z.looseObject({
					hostname: text.nullish(),
					pathname: text.nullish(),
					total: count.nullish(),
				}),
			)
			.nullish(),
		referrers: z
			.array(
				z.looseObject({
					referrer_hostname: text.nullish(),
					referrer_pathname: text.nullish(),
					total: count.nullish(),
				}),
			)
			.nullish(),
	}),
};
