import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
// An ID is a part of the address, so only the form the vendor uses gets through. It is encoded once, and never decoded.
const segment = identifier.refine((value) => /^[\w-]+$/.test(String(value)));
// A few replies are not printed in full in the reference, so any JSON in them is passed on.
const undocumented = z.union([
	z.record(z.string(), z.json()).refine((v) => Object.keys(v).length > 0),
	z.array(z.json()),
]);
const count = z.union([z.number(), z.string()]);
const show = z.looseObject({
	id: z.string(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	author: z.string().nullish(),
	artwork: z.string().nullish(),
	link: z.string().nullish(),
	time_zone: z.string().nullish(),
	role: z.string().nullish(),
	type: z.string().nullish(),
	language: z.string().nullish(),
	created: z.string().nullish(),
});
const episode = z.looseObject({
	id: z.string(),
	shows_id: z.string().nullish(),
	media_id: z.string().nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	published_date: z.string().nullish(),
	shownotes: z.string().nullish(),
	episode_type: z.string().nullish(),
	episode_season: count.nullish(),
	episode_number: count.nullish(),
	media_url: z.string().nullish(),
});
const media = z.looseObject({
	id: z.string(),
	media_url: z.string().nullish(),
});
const local = z.iso.datetime({ local: true }).refine((v) => !v.endsWith('Z'), {
	message: 'Leave out the time zone: dates are in the time zone of the show.',
});
// A date that is wrong in every time zone. The furthest are 14 hours ahead of UTC and 12 behind.
const hours = (date: string) =>
	(Date.parse(date + 'Z') - Date.now()) / 3_600_000;
const past = (date: string) => hours(date) <= 14;
const future = (date: string) => hours(date) >= -14;
const written = episode
	.partial({ id: true })
	.extend({ id: z.string().nullish(), episodes_id: z.string().nullish() })
	.refine((v) => Boolean(v.id || v.episodes_id));
const moment = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);
const link = z.url({ protocol: /^https?$/ });
const months = z.looseObject({
	past_12_months: z.array(z.looseObject({ x: z.string(), y: z.number() })),
	this_month: z.number().nullish(),
	total_downloads_in_past_12_months: z.number().nullish(),
});

export const captivateEndpointInputSchemas = {
	'users.me': z.strictObject({}),
	'shows.list': z.strictObject({}),
	'shows.listManaged': z.strictObject({}),
	'shows.get': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
	}),
	'shows.getFeedUrl': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
	}),
	'shows.update': z
		.strictObject({
			show_id: segment.describe('Show ID, from shows.list.'),
			title: z.string().min(1).optional(),
			description: z.string().max(4000).optional(),
			summary: z
				.string()
				.max(4000)
				.optional()
				.describe('Summary for Apple Podcasts.'),
			subtitle: z.string().max(255).optional(),
			author: z.string().max(255).optional(),
			name: z.string().max(255).optional().describe('Name of the author.'),
			categories: z
				.array(z.string())
				.min(1)
				.max(3)
				.optional()
				.describe('Apple Podcasts category IDs, such as 01.00.'),
			itunes_email: z
				.email()
				.optional()
				.describe('Email for Apple Podcasts. It is public in the feed.'),
			copyright: z.string().max(255).optional(),
			explicit: z.enum(['clean', 'explicit']).optional(),
			order: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe('Order of episodes in the feed, for episodic shows.'),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Most episodes in the feed. Older ones drop out of podcast apps. Captivate suggests up to 300.',
				),
			type: z
				.enum(['episodic', 'serial'])
				.optional()
				.describe(
					'episodic puts the latest episode first, serial puts it last.',
				),
			language: z
				.string()
				.min(2)
				.optional()
				.describe('Language code, such as en.'),
			donation_link: link.optional(),
			link: link.optional().describe('Website of the show.'),
			third_party_analytics: link
				.optional()
				.describe(
					'Address of an outside analytics service. All downloads go through it.',
				),
		})
		.refine(
			({ show_id: _, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			{ message: 'Send at least one field to change.' },
		),
	'shows.setArtwork': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		file: FileInputSchema,
	}),
	'episodes.list': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
	}),
	'episodes.listScheduled': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
	}),
	'episodes.get': z.strictObject({
		episode_id: segment.describe('Episode ID, from episodes.list.'),
	}),
	'episodes.saveDraft': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		title: z.string().min(1),
		itunes_title: z
			.string()
			.optional()
			.describe('Title for Apple Podcasts, if it differs.'),
		shownotes: z
			.string()
			.max(4000)
			.optional()
			.describe('Show notes. They may hold HTML.'),
		summary: z
			.string()
			.max(4000)
			.optional()
			.describe('Summary for Apple Podcasts.'),
		itunes_subtitle: z.string().max(255).optional(),
		author: z.string().max(255).optional(),
		episode_art: link
			.optional()
			.describe('Address of a picture for this episode.'),
		explicit: z
			.enum(['clean', 'explicit'])
			.optional()
			.describe('The setting of the show counts if you leave it out.'),
		episode_type: z
			.enum(['full', 'bonus', 'trailer'])
			.optional()
			.describe('A trailer should be under 10 minutes.'),
		episode_season: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Season number.'),
		episode_number: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Episode number. It matters for serial shows.'),
		donation_link: link.optional(),
		donation_text: z.string().optional(),
		link: link.optional().describe('Website of the episode.'),
		media_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Audio of the episode, from media.upload or media.list. It can be added later.',
			),
		date: local
			.optional()
			.describe(
				'Planned date, in the time zone of the show, such as 2026-12-31T09:00:00.',
			),
	}),
	'episodes.publish': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		title: z.string().min(1),
		itunes_title: z
			.string()
			.optional()
			.describe('Title for Apple Podcasts, if it differs.'),
		shownotes: z
			.string()
			.max(4000)
			.optional()
			.describe('Show notes. They may hold HTML.'),
		summary: z
			.string()
			.max(4000)
			.optional()
			.describe('Summary for Apple Podcasts.'),
		itunes_subtitle: z.string().max(255).optional(),
		author: z.string().max(255).optional(),
		episode_art: link
			.optional()
			.describe('Address of a picture for this episode.'),
		explicit: z
			.enum(['clean', 'explicit'])
			.optional()
			.describe('The setting of the show counts if you leave it out.'),
		episode_type: z
			.enum(['full', 'bonus', 'trailer'])
			.optional()
			.describe('A trailer should be under 10 minutes.'),
		episode_season: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Season number.'),
		episode_number: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Episode number. It matters for serial shows.'),
		donation_link: link.optional(),
		donation_text: z.string().optional(),
		link: link.optional().describe('Website of the episode.'),
		media_id: z
			.string()
			.min(1)
			.describe('Audio of the episode, from media.upload or media.list.'),
		date: local
			.refine(past, {
				message: 'This date is in the future: use episodes.schedule.',
			})
			.describe(
				'Now or earlier, in the time zone of the show, such as 2026-12-01T09:00:00. A later date needs episodes.schedule.',
			),
	}),
	'episodes.schedule': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		title: z.string().min(1),
		itunes_title: z
			.string()
			.optional()
			.describe('Title for Apple Podcasts, if it differs.'),
		shownotes: z
			.string()
			.max(4000)
			.optional()
			.describe('Show notes. They may hold HTML.'),
		summary: z
			.string()
			.max(4000)
			.optional()
			.describe('Summary for Apple Podcasts.'),
		itunes_subtitle: z.string().max(255).optional(),
		author: z.string().max(255).optional(),
		episode_art: link
			.optional()
			.describe('Address of a picture for this episode.'),
		explicit: z
			.enum(['clean', 'explicit'])
			.optional()
			.describe('The setting of the show counts if you leave it out.'),
		episode_type: z
			.enum(['full', 'bonus', 'trailer'])
			.optional()
			.describe('A trailer should be under 10 minutes.'),
		episode_season: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Season number.'),
		episode_number: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Episode number. It matters for serial shows.'),
		donation_link: link.optional(),
		donation_text: z.string().optional(),
		link: link.optional().describe('Website of the episode.'),
		media_id: z
			.string()
			.min(1)
			.describe('Audio of the episode, from media.upload or media.list.'),
		date: local
			.refine(future, {
				message:
					'This date is in the past, so the episode would go out at once: use episodes.publish.',
			})
			.describe(
				'When it goes out, in the time zone of the show, such as 2030-01-15T09:00:00.',
			),
	}),
	'episodes.update': z
		.strictObject({
			episode_id: segment.describe('Episode ID, from episodes.list.'),
			show_id: segment.describe('Show ID, from shows.list.'),
			title: z.string().min(1),
			itunes_title: z
				.string()
				.optional()
				.describe('Title for Apple Podcasts, if it differs.'),
			shownotes: z
				.string()
				.max(4000)
				.optional()
				.describe('Show notes. They may hold HTML.'),
			summary: z
				.string()
				.max(4000)
				.optional()
				.describe('Summary for Apple Podcasts.'),
			itunes_subtitle: z.string().max(255).optional(),
			author: z.string().max(255).optional(),
			episode_art: link
				.optional()
				.describe('Address of a picture for this episode.'),
			explicit: z
				.enum(['clean', 'explicit'])
				.optional()
				.describe('The setting of the show counts if you leave it out.'),
			episode_type: z
				.enum(['full', 'bonus', 'trailer'])
				.optional()
				.describe('A trailer should be under 10 minutes.'),
			episode_season: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Season number.'),
			episode_number: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Episode number. It matters for serial shows.'),
			donation_link: link.optional(),
			donation_text: z.string().optional(),
			link: link.optional().describe('Website of the episode.'),
			media_id: z.string().min(1).optional().describe('Audio of the episode.'),
			date: local
				.optional()
				.describe(
					'New date in the time zone of the show, such as 2030-01-15T09:00:00. Leave it out to keep the date of the episode. To send the one you read, copy the clock time of published_date without the Z.',
				),
			status: z
				.enum(['Draft', 'Scheduled', 'Published'])
				.optional()
				.describe(
					'New status. Leave it out to keep the status of the episode.',
				),
			itunes_block: z
				.boolean()
				.optional()
				.describe('true takes the episode out of Apple Podcasts.'),
		})
		.refine(
			(v) =>
				!v.date ||
				(v.status === 'Scheduled'
					? future(v.date)
					: v.status === 'Published'
						? past(v.date)
						: true),
			{
				message:
					'The date does not fit the status: Scheduled needs a later date, Published an earlier one.',
				path: ['date'],
			},
		),
	'media.get': z.strictObject({
		media_id: segment.describe('Media ID, from media.list.'),
	}),
	'media.list': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip. A page has 20.'),
		order: z
			.string()
			.optional()
			.describe('Field to sort by, such as created_at.'),
		sort: z.enum(['ASC', 'DESC']).optional(),
	}),
	'media.search': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		search: z.string().min(1),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip. A page has 20.'),
		order: z
			.string()
			.optional()
			.describe('Field to sort by, such as created_at.'),
		sort: z.enum(['ASC', 'DESC']).optional(),
	}),
	'media.upload': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		file: FileInputSchema,
	}),
	'analytics.getOverview': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		start: moment.describe('Start of the period, such as 2026-11-01.'),
		end: moment.describe('End of the period.'),
		includeTopEpisodes: z.boolean().optional(),
	}),
	'analytics.getEpisodeOverview': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		episode_id: segment.describe('Episode ID, from episodes.list.'),
		start: moment.describe('Start of the period, such as 2026-11-01.'),
		end: moment.describe('End of the period.'),
	}),
	'analytics.getAverage': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		intervalDays: z
			.number()
			.int()
			.min(1)
			.describe('Length of a stretch, such as 28.'),
	}),
	'analytics.getTotal': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
	}),
	'analytics.getEpisodeTotal': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		episode_id: segment.describe('Episode ID, from episodes.list.'),
	}),
	'analytics.getMonthly': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
	}),
	'analytics.getEpisodeMonthly': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		episode_id: segment.describe('Episode ID, from episodes.list.'),
	}),
	'analytics.getRange': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		body: z.strictObject({
			start: moment.describe('Start of the period, such as 2026-11-01.'),
			end: moment.describe('End of the period.'),
			interval: z
				.string()
				.regex(/^\d+[hdwM]$/)
				.describe('Size of each step, such as 1d.'),
			timezone: z
				.string()
				.min(1)
				.describe('Time zone name, such as America/New_York.'),
			countryCode: z
				.string()
				.length(2)
				.nullable()
				.default(null)
				.describe('Only this country, such as US. null for every country.'),
			types: z
				.array(
					z.enum([
						'byLocation',
						'byUserAgentBrowser',
						'byUserAgentOs',
						'byUserAgentDevice',
						'byEpisode',
						'byPrivateSubscriber',
					]),
				)
				.min(1)
				.describe('What to split the downloads by.'),
		}),
	}),
	'analytics.getEpisodeRange': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		episode_id: segment.describe('Episode ID, from episodes.list.'),
		body: z.strictObject({
			start: moment.describe('Start of the period, such as 2026-11-01.'),
			end: moment.describe('End of the period.'),
			interval: z
				.string()
				.regex(/^\d+[hdwM]$/)
				.describe('Size of each step, such as 1d.'),
			timezone: z
				.string()
				.min(1)
				.describe('Time zone name, such as America/New_York.'),
			countryCode: z
				.string()
				.length(2)
				.nullable()
				.default(null)
				.describe('Only this country, such as US. null for every country.'),
			types: z
				.array(
					z.enum([
						'byLocation',
						'byUserAgentBrowser',
						'byUserAgentOs',
						'byUserAgentDevice',
						'byPrivateSubscriber',
					]),
				)
				.min(1)
				.describe('What to split the downloads by.'),
		}),
	}),
	'analytics.compareEpisodes': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		body: z
			.array(
				z.strictObject({
					id: z.string().min(1).describe('Episode ID.'),
					title: z.string().describe('Title to show in the result.'),
					published_date: moment,
				}),
			)
			.min(1),
	}),
	'analytics.getWebPlayer': z.strictObject({
		show_id: segment.describe('Show ID, from shows.list.'),
		episode_id: segment.describe('Episode ID, from episodes.list.'),
		body: z.strictObject({
			dateRange: z.strictObject({
				gte: moment.describe('Start of the period.'),
				lte: moment.describe('End of the period.'),
			}),
			duration: z
				.string()
				.regex(/^\d+$/)
				.describe('Length of the episode in seconds, as text, such as 1700.'),
			timezone: z.string().min(1),
		}),
	}),
};
export const captivateEndpointOutputSchemas = {
	'users.me': z.looseObject({
		user: z.looseObject({
			id: z.string(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			default_show: z.string().nullish(),
		}),
	}),
	'shows.list': z.looseObject({ shows: z.array(show) }),
	'shows.listManaged': z.looseObject({ show_user: z.array(show) }),
	'shows.get': z.looseObject({ show: show }),
	'shows.getFeedUrl': z.looseObject({ feed: z.string() }),
	'shows.update': z.looseObject({ show: show }),
	'shows.setArtwork': z.looseObject({ success: z.boolean().nullish() }),
	'episodes.list': z.looseObject({
		count: count.nullish(),
		episodes: z.array(episode),
	}),
	'episodes.listScheduled': z.looseObject({
		count: count.nullish(),
		episodes: z.array(episode),
	}),
	'episodes.get': z.looseObject({
		success: z.boolean().nullish(),
		episode: episode,
	}),
	'episodes.saveDraft': z
		.looseObject({
			success: z.boolean().nullish(),
			record: written.nullish(),
			episode: z.union([written, z.array(written)]).nullish(),
		})
		.refine((v) => v.record != null || v.episode != null),
	'episodes.publish': z
		.looseObject({
			success: z.boolean().nullish(),
			record: written.nullish(),
			episode: z.union([written, z.array(written)]).nullish(),
		})
		.refine((v) => v.record != null || v.episode != null),
	'episodes.schedule': z
		.looseObject({
			success: z.boolean().nullish(),
			record: written.nullish(),
			episode: z.union([written, z.array(written)]).nullish(),
		})
		.refine((v) => v.record != null || v.episode != null),
	'episodes.update': z
		.looseObject({
			success: z.boolean().nullish(),
			record: written.nullish(),
			episode: z.union([written, z.array(written)]).nullish(),
		})
		.refine((v) => v.record != null || v.episode != null),
	'media.get': z.looseObject({ success: z.boolean().nullish(), media: media }),
	'media.list': z.looseObject({
		media: z.array(media),
		limit: count.nullish(),
		totalCount: count.nullish(),
	}),
	'media.search': z.looseObject({
		media: z.array(media),
		limit: count.nullish(),
		totalCount: count.nullish(),
	}),
	'media.upload': z.looseObject({
		success: z.boolean().nullish(),
		media: media,
	}),
	'analytics.getOverview': z
		.looseObject({ hits: count.nullish(), unique_listeners: count.nullish() })
		.refine((v) => Object.keys(v).length > 0),
	'analytics.getEpisodeOverview': z
		.looseObject({ hits: count.nullish(), unique_listeners: count.nullish() })
		.refine((v) => Object.keys(v).length > 0),
	'analytics.getAverage': z.looseObject({
		hits: count,
		average: count.nullish(),
		numberOfIntervals: count.nullish(),
	}),
	'analytics.getTotal': z.looseObject({ hits: count }),
	'analytics.getEpisodeTotal': z.looseObject({ hits: count }),
	'analytics.getMonthly': months,
	'analytics.getEpisodeMonthly': months,
	'analytics.getRange': undocumented,
	'analytics.getEpisodeRange': undocumented,
	'analytics.compareEpisodes': undocumented,
	'analytics.getWebPlayer': z.looseObject({
		listenerCount: z.number(),
		averagePercentageListened: z.number().nullish(),
		averageCoverage: z.record(z.string(), z.number()).nullish(),
	}),
};
