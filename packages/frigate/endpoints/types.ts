import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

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

/** The name of a camera, a zone or a mask in the configuration file. */
const slug = z
	.string()
	.regex(
		/^[A-Za-z0-9_-]{1,100}$/,
		'Give the name with letters, digits, _ and -, such as front_door',
	);
/** One value of a filter. Frigate splits a list at each comma. */
const word = z
	.string()
	.max(200)
	.regex(/^[^,\s]([^,\n\r]*[^,\s])?$/, 'Give one value, without a comma');
const kind = z
	.string()
	.regex(
		/^[A-Za-z0-9_-]{1,64}$/,
		'Give a kind such as person, or a word of your own with letters, digits, _ and -',
	);
const eventId = z
	.string()
	.regex(
		/^\d{9,11}(\.\d{1,9})?-[a-z0-9]{1,12}$/,
		'Give an id such as 1798411763.989165-kwakaj',
	);
const exportId = z
	.string()
	.regex(/^[A-Za-z0-9_-]{1,150}$/, 'Give an id such as front_door_7krb02');
const caseId = z
	.string()
	.regex(/^[A-Za-z0-9]{1,30}$/, 'Give an id such as nftqukvj0zau');
const time = z.iso.datetime({ offset: true });
const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Give a time such as 18:30');
/** Frigate fails on a time zone that it does not know. */
const timeZone = z
	.string()
	.max(100)
	.refine((zone) => {
		try {
			return (
				/^[A-Za-z]/.test(zone) &&
				Boolean(new Intl.DateTimeFormat('en', { timeZone: zone }))
			);
		} catch {
			return false;
		}
	}, 'Give a time zone such as Europe/Berlin');
/** The folder train holds pictures that nobody has sorted yet. */
const personName = z
	.string()
	.regex(
		/^(?! )[\p{L}\p{N} '_-]{1,50}(?<! )$/u,
		"Use up to 50 letters, digits, spaces, ', _ and -",
	)
	.refine((name) => name.toLowerCase() !== 'train', 'train is not a person');
const fileName = z
	.string()
	.max(200)
	.regex(
		/^[^\\/\n\r]+\.(webp|png|jpg|jpeg)$/i,
		'Give the name of a picture as faces.list shows it',
	);
const user = z
	.string()
	.regex(
		/^(?!\.{1,2}$)[A-Za-z0-9._@-]{1,100}$/,
		'Give the username as users.list shows it',
	);

export const frigateEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'users.list': z.strictObject({}),
	'users.delete': z.strictObject({
		username: user.describe('Username, as users.list shows it'),
	}),
	'users.setRole': z.strictObject({
		username: user.describe('Username, as users.list shows it'),
		role: slug.describe(
			'admin, viewer or a role of your own from the configuration file. viewer sees every camera',
		),
	}),
	'cameras.delete': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		delete_exports: z
			.boolean()
			.describe(
				'true also deletes the exports of this camera. false keeps their files, but Frigate no longer lists them',
			),
	}),
	'faces.list': z.strictObject({}),
	'faces.addImage': z.strictObject({
		name: personName.describe('Name of the person, as faces.list shows it'),
		image: FileInputSchema.describe(
			'Picture with the face of this person, as JPEG, PNG or WebP. The face is cut out of it',
		),
	}),
	'faces.recognize': z.strictObject({
		image: FileInputSchema.describe(
			'Picture with one face, as JPEG, PNG or WebP',
		),
	}),
	'faces.deleteImages': z.strictObject({
		name: personName.describe('Name of the person, as faces.list shows it'),
		images: z
			.array(fileName)
			.min(1)
			.max(500)
			.describe('Names of the pictures, as faces.list shows them'),
	}),
	'labels.listAttributes': z.strictObject({
		label: kind.optional().describe('Only models for this kind of object'),
	}),
	'reviews.list': z
		.strictObject({
			cameras: z
				.array(slug)
				.min(1)
				.max(100)
				.optional()
				.describe('Only these cameras'),
			labels: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe('Only those with one of these kinds'),
			zones: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe('Only those in one of these zones'),
			severity: z
				.enum(['alert', 'detection'])
				.optional()
				.describe('Only alerts or only detections'),
			reviewed: z
				.boolean()
				.optional()
				.describe(
					'false gives only what the connected user has not looked at, true only what it has',
				),
			after: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those that ended after that. 24 hours ago if left out'),
			before: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those that began before that. Now if left out'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('Most items to give, 50 if left out'),
		})
		.refine(
			({ after, before }) =>
				!after || !before || Date.parse(after) < Date.parse(before),
			'before is not after after',
		),
	'reviews.summary': z.strictObject({
		cameras: z
			.array(slug)
			.min(1)
			.max(100)
			.optional()
			.describe('Only these cameras'),
		labels: z
			.array(word)
			.min(1)
			.max(50)
			.optional()
			.describe('Only those with one of these kinds'),
		zones: z
			.array(word)
			.min(1)
			.max(50)
			.optional()
			.describe('Only those in one of these zones'),
		time_zone: timeZone
			.optional()
			.describe(
				'Time zone that decides where a day begins, such as Europe/Berlin. UTC if left out',
			),
	}),
	'reviews.setReviewed': z.strictObject({
		review_ids: z.array(eventId).min(1).max(100).describe('Ids of the items'),
		reviewed: z
			.boolean()
			.describe('true marks them as looked at, false as new'),
	}),
	'reviews.delete': z.strictObject({
		review_ids: z.array(eventId).min(1).max(100).describe('Ids of the items'),
	}),
	'reviews.getByEvent': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
	}),
	'reviews.get': z.strictObject({
		review_id: eventId.describe('Id of the item'),
	}),
	'reviews.summarize': z
		.strictObject({
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso.datetime({ offset: true }).describe('End of the time'),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'server.getStats': z.strictObject({}),
	'cameras.list': z.strictObject({}),
	'cameras.get': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
	}),
	'profiles.list': z.strictObject({}),
	'server.getLogs': z.strictObject({
		service: z
			.enum(['frigate', 'go2rtc', 'nginx'])
			.describe(
				'frigate is the program itself, go2rtc the part that talks to the cameras, nginx the web server',
			),
		lines: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many of the last lines to give, 100 if left out'),
	}),
	'server.restart': z.strictObject({}),
	'labels.list': z.strictObject({
		camera: slug.optional().describe('Only what this camera saw'),
	}),
	'labels.listSubLabels': z.strictObject({}),
	'labels.listPlates': z.strictObject({}),
	'events.getTimeline': z.strictObject({
		event_ids: z
			.array(eventId)
			.min(1)
			.max(20)
			.describe('Ids of the detections'),
	}),
	'exports.list': z
		.strictObject({
			case_id: caseId
				.nullable()
				.optional()
				.describe(
					'Only exports in this case, from cases.list. null gives those without one',
				),
			cameras: z
				.array(slug)
				.min(1)
				.max(100)
				.optional()
				.describe('Only these cameras'),
			after: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those whose recording began after that'),
			before: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those whose recording began before that'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('Most exports to give, 50 if left out'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe('How many to skip'),
		})
		.refine(
			({ after, before }) =>
				!after || !before || Date.parse(after) < Date.parse(before),
			'before is not after after',
		),
	'cases.list': z.strictObject({}),
	'cases.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Name'),
		description: z.string().max(10000).optional().describe('What it is about'),
	}),
	'cases.update': z
		.strictObject({
			case_id: caseId.describe('Id of the case'),
			name: z.string().min(1).max(100).optional().describe('New name'),
			description: z
				.string()
				.max(10000)
				.optional()
				.describe('New description. An empty text takes it away'),
		})
		.refine(
			({ case_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'cases.delete': z.strictObject({
		case_id: caseId.describe('Id of the case'),
		delete_exports: z
			.boolean()
			.describe(
				'true also deletes all exports in it with their videos, false keeps them without a case',
			),
	}),
	'exports.create': z
		.strictObject({
			camera: slug.describe('Name of the camera, as cameras.list shows it'),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso.datetime({ offset: true }).describe('End of the time'),
			name: z.string().min(1).max(256).optional().describe('Name'),
			case_id: caseId
				.optional()
				.describe('Case to put it into, from cases.list'),
			source: z
				.enum(['recordings', 'preview'])
				.optional()
				.describe(
					'recordings is the full video. preview is a small one at a high speed. recordings if left out',
				),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'exports.get': z.strictObject({
		export_id: exportId.describe('Id of the export'),
	}),
	'exports.delete': z.strictObject({
		export_ids: z
			.array(exportId)
			.min(1)
			.max(100)
			.describe('Ids of the exports'),
	}),
	'exports.move': z.strictObject({
		export_ids: z
			.array(exportId)
			.min(1)
			.max(100)
			.describe('Ids of the exports'),
		case_id: caseId
			.nullable()
			.describe(
				'Case to put them into, from cases.list. null takes them out of theirs',
			),
	}),
	'events.list': z
		.strictObject({
			cameras: z
				.array(slug)
				.min(1)
				.max(100)
				.optional()
				.describe('Only these cameras'),
			labels: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only these kinds, such as person or car. labels.list shows them',
				),
			sub_labels: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only those with these names, letter by letter as labels.listSubLabels shows them. None finds those without a name',
				),
			attributes: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only those with these values of custom classification models',
				),
			zones: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only those that were in one of these zones. None finds those that were in no zone',
				),
			license_plates: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only these plates. A regular expression is taken too, such as ^B-., and None finds those without a plate',
				),
			after: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those that began after that'),
			before: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those that began before that'),
			daily_from: clock
				.optional()
				.describe(
					'Only those that began from this time of the day on, together with daily_to and time_zone',
				),
			daily_to: clock
				.optional()
				.describe(
					'Only those that began up to this time of the day. An earlier one than daily_from goes over midnight',
				),
			time_zone: timeZone
				.optional()
				.describe(
					'Time zone of daily_from and daily_to, such as Europe/Berlin. UTC if left out',
				),
			has_clip: z
				.boolean()
				.optional()
				.describe('Only those with or without a recording'),
			has_snapshot: z
				.boolean()
				.optional()
				.describe('Only those with or without a snapshot'),
			min_score: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe(
					'Lowest score, from 0 to 1. It tells how sure the detector was',
				),
			max_score: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Highest score, from 0 to 1'),
			min_speed: z
				.number()
				.min(0)
				.max(1000)
				.optional()
				.describe('Lowest average speed, in the unit of the zone'),
			max_speed: z
				.number()
				.min(0)
				.max(1000)
				.optional()
				.describe('Highest average speed, in the unit of the zone'),
			in_progress: z
				.boolean()
				.optional()
				.describe('Only those still going on, or only those that are over'),
			kept: z
				.boolean()
				.optional()
				.describe(
					'Only those that events.keep keeps for good, or only the others',
				),
			min_length: z
				.number()
				.min(0)
				.max(86400)
				.optional()
				.describe('Shortest length in seconds'),
			max_length: z
				.number()
				.min(0)
				.max(86400)
				.optional()
				.describe('Longest length in seconds'),
			sort: z
				.enum([
					'date_desc',
					'date_asc',
					'score_desc',
					'score_asc',
					'speed_desc',
					'speed_asc',
				])
				.optional()
				.describe('date_desc if left out: newest first'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('Most detections to give, 50 if left out'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe('How many to skip'),
		})
		.refine(
			({ after, before }) =>
				!after || !before || Date.parse(after) < Date.parse(before),
			'before is not after after',
		)
		.refine(
			({ daily_from, daily_to }) =>
				(daily_from === undefined) === (daily_to === undefined),
			'Give daily_from and daily_to together',
		),
	'events.delete': z.strictObject({
		event_ids: z
			.array(eventId)
			.min(1)
			.max(100)
			.describe('Ids of the detections'),
	}),
	'events.listLatest': z.strictObject({
		per_label: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('How many of each kind, 5 if left out'),
	}),
	'events.search': z
		.strictObject({
			query: z
				.string()
				.min(1)
				.max(500)
				.optional()
				.describe('What to look for, in plain words'),
			similar_to: eventId
				.optional()
				.describe(
					'Finds those that look like this detection, in the place of query',
				),
			search_in: z
				.array(z.enum(['thumbnail', 'description']))
				.min(1)
				.max(2)
				.optional()
				.describe(
					'Whether to compare with the picture or with the description. Both if left out',
				),
			cameras: z
				.array(slug)
				.min(1)
				.max(100)
				.optional()
				.describe('Only these cameras'),
			labels: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only these kinds, such as person or car. labels.list shows them',
				),
			sub_labels: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only those with these names, letter by letter as labels.listSubLabels shows them. None finds those without a name',
				),
			attributes: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only those with these values of custom classification models',
				),
			zones: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only those that were in one of these zones. None finds those that were in no zone',
				),
			license_plates: z
				.array(word)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only these plates. A regular expression is taken too, such as ^B-., and None finds those without a plate',
				),
			after: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those that began after that'),
			before: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('Only those that began before that'),
			daily_from: clock
				.optional()
				.describe(
					'Only those that began from this time of the day on, together with daily_to and time_zone',
				),
			daily_to: clock
				.optional()
				.describe(
					'Only those that began up to this time of the day. An earlier one than daily_from goes over midnight',
				),
			time_zone: timeZone
				.optional()
				.describe(
					'Time zone of daily_from and daily_to, such as Europe/Berlin. UTC if left out',
				),
			has_clip: z
				.boolean()
				.optional()
				.describe('Only those with or without a recording'),
			has_snapshot: z
				.boolean()
				.optional()
				.describe('Only those with or without a snapshot'),
			min_score: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe(
					'Lowest score, from 0 to 1. It tells how sure the detector was',
				),
			max_score: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Highest score, from 0 to 1'),
			min_speed: z
				.number()
				.min(0)
				.max(1000)
				.optional()
				.describe('Lowest average speed, in the unit of the zone'),
			max_speed: z
				.number()
				.min(0)
				.max(1000)
				.optional()
				.describe('Highest average speed, in the unit of the zone'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Most detections to give, 20 if left out'),
		})
		.refine(
			({ query, similar_to }) =>
				(query === undefined) !== (similar_to === undefined),
			'Give query or similar_to',
		)
		.refine(
			({ after, before }) =>
				!after || !before || Date.parse(after) < Date.parse(before),
			'before is not after after',
		)
		.refine(
			({ daily_from, daily_to }) =>
				(daily_from === undefined) === (daily_to === undefined),
			'Give daily_from and daily_to together',
		),
	'events.summary': z.strictObject({
		days: z
			.number()
			.int()
			.min(1)
			.max(3650)
			.optional()
			.describe('How many days back, with today. 30 if left out'),
		cameras: z
			.array(slug)
			.min(1)
			.max(100)
			.optional()
			.describe('Only these cameras'),
		labels: z
			.array(word)
			.min(1)
			.max(50)
			.optional()
			.describe('Only these kinds'),
		time_zone: timeZone
			.optional()
			.describe(
				'Time zone that decides where a day begins, such as Europe/Berlin. UTC if left out',
			),
	}),
	'events.get': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
	}),
	'events.keep': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
	}),
	'events.unkeep': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
	}),
	'events.setSubLabel': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		sub_label: z
			.string()
			.min(1)
			.max(100)
			.nullable()
			.describe('The name. null takes the present one away'),
	}),
	'events.setPlate': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		license_plate: z
			.string()
			.min(1)
			.max(30)
			.nullable()
			.describe('The plate. null takes the present one away'),
	}),
	'events.setAttributes': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		attributes: z
			.record(z.string().min(1).max(100), z.string().min(1).max(100).nullable())
			.refine(
				(models) => Object.keys(models).length > 0,
				'Give at least one model',
			)
			.describe(
				'For each model the value it should have, as labels.listAttributes shows them. null takes the value away',
			),
	}),
	'events.setDescription': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		description: z
			.string()
			.min(1)
			.max(10000)
			.nullable()
			.describe('The text. null takes the present one away'),
	}),
	'events.writeDescription': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		source: z
			.enum(['thumbnails', 'snapshot'])
			.optional()
			.describe(
				'thumbnails sends the small pictures of the whole time, snapshot the one best picture. thumbnails if left out',
			),
		even_if_off: z
			.boolean()
			.optional()
			.describe('true does it even when descriptions are off for this camera'),
	}),
	'events.create': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		label: kind.describe('What it is, in a word such as doorbell'),
		duration_seconds: z
			.number()
			.int()
			.min(1)
			.max(86400)
			.nullable()
			.describe(
				'How long it lasts. null lets it go on, and record, until events.end',
			),
		sub_label: z.string().min(1).max(100).optional().describe('Name for it'),
		score: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('Score from 0 to 1, 0 if left out'),
		include_recording: z
			.boolean()
			.optional()
			.describe(
				'Whether the recording of that time is kept with it, true if left out',
			),
		pre_capture_seconds: z
			.number()
			.int()
			.min(0)
			.max(600)
			.optional()
			.describe(
				'How many seconds before now it begins. The setting of the camera if left out',
			),
	}),
	'events.end': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
	}),
	'recordings.getClip': z
		.strictObject({
			camera: slug.describe('Name of the camera, as cameras.list shows it'),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso.datetime({ offset: true }).describe('End of the time'),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'events.getSnapshot': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		box: z.boolean().optional().describe('Draws a box around the object'),
		crop: z.boolean().optional().describe('Cuts it to the object'),
		timestamp: z.boolean().optional().describe('Writes the time into it'),
		height: z
			.number()
			.int()
			.min(32)
			.max(4320)
			.optional()
			.describe('Height in pixels. The width follows'),
		quality: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('JPEG quality from 1 to 100, 70 if left out'),
	}),
	'events.getClip': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
		padding_seconds: z
			.number()
			.int()
			.min(0)
			.max(60)
			.optional()
			.describe('How many seconds to add before and after'),
	}),
	'reviews.getClip': z.strictObject({
		review_id: eventId.describe('Id of the item'),
		padding_seconds: z
			.number()
			.int()
			.min(0)
			.max(60)
			.optional()
			.describe('How many seconds to add before and after'),
	}),
	'motionSearch.start': z
		.strictObject({
			camera: slug.describe('Name of the camera, as cameras.list shows it'),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso
				.datetime({ offset: true })
				.describe('End of the time. A long one takes minutes'),
			area: z
				.array(z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]))
				.min(3)
				.max(50)
				.describe(
					'Corners of the part of the picture to look at, each as [x, y] from 0 to 1. [0, 0] is top left, [1, 1] bottom right',
				),
			threshold: z
				.number()
				.int()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'How much a pixel has to change to count, from 1 to 255. 30 if left out',
				),
			min_area: z
				.number()
				.min(0.1)
				.max(100)
				.optional()
				.describe(
					'Share of the area that has to change, in percent. 5 if left out',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe('Most times to find, 25 if left out'),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'motionSearch.get': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		job_id: z
			.string()
			.regex(/^[A-Za-z0-9-]{1,64}$/, 'Give the id that motionSearch.start gave')
			.describe('Id of the search, from motionSearch.start'),
	}),
	'motionSearch.cancel': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		job_id: z
			.string()
			.regex(/^[A-Za-z0-9-]{1,64}$/, 'Give the id that motionSearch.start gave')
			.describe('Id of the search, from motionSearch.start'),
	}),
	'recordings.getStorage': z.strictObject({}),
	'recordings.listDays': z.strictObject({
		cameras: z
			.array(slug)
			.min(1)
			.max(100)
			.optional()
			.describe('Only these cameras'),
		time_zone: timeZone
			.optional()
			.describe(
				'Time zone that decides where a day begins, such as Europe/Berlin. UTC if left out',
			),
	}),
	'recordings.listHours': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		time_zone: timeZone
			.optional()
			.describe(
				'Time zone that decides where a day begins, such as Europe/Berlin. UTC if left out',
			),
		days: z
			.number()
			.int()
			.min(1)
			.max(366)
			.optional()
			.describe('How many of the newest days to give, 7 if left out'),
	}),
	'recordings.list': z
		.strictObject({
			camera: slug.describe('Name of the camera, as cameras.list shows it'),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso.datetime({ offset: true }).describe('End of the time'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Most pieces to give, 100 if left out'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe('How many to skip'),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'recordings.listGaps': z
		.strictObject({
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso.datetime({ offset: true }).describe('End of the time'),
			cameras: z
				.array(slug)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Only gaps of these cameras. With several, a time counts as recorded when one of them recorded',
				),
			min_seconds: z
				.number()
				.int()
				.min(1)
				.max(86400)
				.optional()
				.describe('Gaps shorter than that are left out, 30 if left out'),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'profiles.activate': z.strictObject({
		profile: slug
			.nullable()
			.describe(
				'Name of the profile, as profiles.list shows it. null goes back to the settings without a profile',
			),
	}),
	'cameras.getLatestImage': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		boxes: z.boolean().optional().describe('Draws a box around each object'),
		timestamp: z.boolean().optional().describe('Writes the time into it'),
		zones: z.boolean().optional().describe('Draws the zones'),
		masks: z.boolean().optional().describe('Draws the masks'),
		motion: z.boolean().optional().describe('Draws boxes around motion'),
		height: z
			.number()
			.int()
			.min(32)
			.max(4320)
			.optional()
			.describe('Height in pixels. The width follows'),
		quality: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('JPEG quality from 1 to 100, 70 if left out'),
	}),
	'cameras.updateSettings': z
		.strictObject({
			camera: slug.describe('Name of the camera, as cameras.list shows it'),
			enabled: z
				.boolean()
				.optional()
				.describe(
					'false switches the whole camera off: no picture, no recording, no detection. true needs it to be on in the configuration file',
				),
			detect: z
				.boolean()
				.optional()
				.describe(
					'Whether it looks for objects. true also switches motion on. false can END RECORDING too: with 0 for continuous and motion in days_kept of cameras.get, only recordings of an alert or a detection are kept',
				),
			recordings: z
				.boolean()
				.optional()
				.describe(
					'Whether it records. false leaves a gap that nothing fills later, and it also ends alerts, items on the Review page and notifications for this camera. true needs it to be on in the configuration file',
				),
			snapshots: z
				.boolean()
				.optional()
				.describe('Whether pictures of detections are kept'),
			motion: z
				.boolean()
				.optional()
				.describe(
					'Whether it looks for motion. It can only be off while detect is off',
				),
			audio: z
				.boolean()
				.optional()
				.describe(
					'Whether it listens for sounds such as barking. true needs it to be on in the configuration file',
				),
			audio_transcription: z
				.boolean()
				.optional()
				.describe(
					'Whether speech is written down as it is heard. true needs it to be on in the configuration file',
				),
			notifications: z
				.boolean()
				.optional()
				.describe(
					'Whether it sends notifications to phones. Both values also end a pause. true needs it to be on in the configuration file',
				),
			review_alerts: z
				.boolean()
				.optional()
				.describe(
					'Whether it makes alerts. With review_detections off too, recording can end as with detect false. true needs it to be on in the configuration file',
				),
			review_detections: z
				.boolean()
				.optional()
				.describe(
					'Whether it makes detections on the Review page. With review_alerts off too, recording can end as with detect false. true needs it to be on in the configuration file',
				),
			object_descriptions: z
				.boolean()
				.optional()
				.describe(
					'Whether the AI model describes detections. Pictures then go to the AI provider. true needs it to be on in the configuration file',
				),
			review_descriptions: z
				.boolean()
				.optional()
				.describe(
					'Whether the AI model describes items of the Review page. Pictures then go to the AI provider. true needs it to be on in the configuration file',
				),
			ptz_autotracker: z
				.boolean()
				.optional()
				.describe(
					'Whether a camera that can turn follows objects. true needs it to be on in the configuration file',
				),
			improve_contrast: z
				.boolean()
				.optional()
				.describe('Whether the contrast is raised for finding motion'),
			birdseye: z
				.boolean()
				.optional()
				.describe('Whether it is shown in the common picture of all cameras'),
			birdseye_mode: z
				.enum(['objects', 'motion', 'continuous'])
				.optional()
				.describe(
					'When it is shown there: objects while something is detected, motion while something moves, continuous always',
				),
			motion_threshold: z
				.number()
				.int()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'How much a pixel has to change to count as motion, from 1 to 255. A higher number finds less',
				),
			motion_contour_area: z
				.number()
				.int()
				.min(1)
				.max(100000)
				.optional()
				.describe(
					'How big a change has to be to count as motion. A higher number finds less',
				),
		})
		.refine(
			({ camera: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'cameras.setAreaEnabled': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		kind: z
			.enum(['zone', 'motion_mask', 'object_mask'])
			.describe('zone, motion_mask or object_mask'),
		area: slug.describe('Name of the zone or mask, as cameras.get shows it'),
		enabled: z
			.boolean()
			.describe(
				'false makes it stop working. Without a mask, motion or objects are found there again',
			),
	}),
	'events.getThumbnail': z.strictObject({
		event_id: eventId.describe('Id of the detection'),
	}),
	'recordings.getImage': z.strictObject({
		camera: slug.describe('Name of the camera, as cameras.list shows it'),
		time: z.iso.datetime({ offset: true }).describe('Time of the picture'),
		height: z
			.number()
			.int()
			.min(32)
			.max(4320)
			.optional()
			.describe('Height in pixels. The width follows'),
	}),
	'recordings.delete': z
		.strictObject({
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Start of the time, such as 2027-01-15T10:00:00Z'),
			end_time: z.iso.datetime({ offset: true }).describe('End of the time'),
			cameras: z
				.array(slug)
				.min(1)
				.max(100)
				.describe('The cameras to delete from'),
			keep: z
				.array(z.enum(['motion', 'object', 'audio']))
				.min(1)
				.max(3)
				.optional()
				.describe(
					'Keeps pieces with motion, with objects or with sound. Everything goes if left out',
				),
		})
		.refine(
			({ start_time, end_time }) =>
				Date.parse(start_time) < Date.parse(end_time),
			'end_time is not after start_time',
		),
	'exports.getVideo': z.strictObject({
		export_id: exportId.describe('Id of the export'),
	}),
	'exports.rename': z.strictObject({
		export_id: exportId.describe('Id of the export'),
		name: z.string().min(1).max(256).describe('New name'),
	}),
	'faces.rename': z.strictObject({
		name: personName.describe('Name of the person, as faces.list shows it'),
		new_name: personName.describe(
			'New name. It must not be the name of another person',
		),
	}),
};

export const frigateEndpointOutputSchemas = {
	'account.get': z.looseObject({
		username: text.nullish(),
		role: text.nullish(),
		cameras: z.array(text).nullish(),
	}),
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({ username: text.nullish(), role: text.nullish() }),
		),
	}),
	'users.delete': z.null(),
	'users.setRole': z.looseObject({
		username: text.nullish(),
		role: text.nullish(),
		changed: flag,
	}),
	'cameras.delete': z.null(),
	'faces.list': z.looseObject({
		people: z.array(
			z.looseObject({ name: text.nullish(), images: z.array(text).nullish() }),
		),
		unsorted_images: count.nullish(),
	}),
	'faces.addImage': z.looseObject({
		name: text.nullish(),
		images: z.array(text),
		new_person: flag.nullish(),
	}),
	'faces.recognize': z.looseObject({
		recognized: flag.nullish(),
		name: text.nullish(),
		score: count.nullish(),
	}),
	'faces.deleteImages': z.null(),
	'labels.listAttributes': z.looseObject({
		models: z.array(
			z.looseObject({ name: text.nullish(), values: z.array(text).nullish() }),
		),
	}),
	'reviews.list': z.looseObject({
		reviews: z.array(
			z.looseObject({
				review_id: text.nullish(),
				camera: text.nullish(),
				severity: text.nullish(),
				start_time: text.nullish(),
				in_progress: flag.nullish(),
				reviewed: flag.nullish(),
				labels: z.array(text).nullish(),
				sub_labels: z.array(open).nullish(),
				zones: z.array(text).nullish(),
				sounds: z.array(open).nullish(),
				event_ids: z.array(text).nullish(),
				end_time: text.nullish(),
				description: z
					.looseObject({
						title: text.nullish(),
						scene: text.nullish(),
						short_summary: text.nullish(),
						confidence: count.nullish(),
						threat_level: count.nullish(),
						other_concerns: z.array(text).nullish(),
					})
					.nullish(),
			}),
		),
		has_more: flag.nullish(),
	}),
	'reviews.summary': z.looseObject({
		last_24_hours: z
			.looseObject({
				alerts: count.nullish(),
				alerts_reviewed: count.nullish(),
				detections: count.nullish(),
				detections_reviewed: count.nullish(),
			})
			.nullish(),
		days: z
			.array(
				z.looseObject({
					day: text.nullish(),
					alerts: count.nullish(),
					alerts_reviewed: count.nullish(),
					detections: count.nullish(),
					detections_reviewed: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'reviews.setReviewed': z.looseObject({
		reviews: z
			.array(
				z.looseObject({
					review_id: text.nullish(),
					camera: text.nullish(),
					severity: text.nullish(),
					start_time: text.nullish(),
					end_time: text.nullish(),
					in_progress: flag.nullish(),
					reviewed: flag.nullish(),
					labels: z.array(text).nullish(),
					sub_labels: z.array(open).nullish(),
					zones: z.array(text).nullish(),
					sounds: z.array(open).nullish(),
					event_ids: z.array(text).nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'reviews.delete': z.null(),
	'reviews.getByEvent': z.looseObject({
		review_id: text.nullish(),
		camera: text.nullish(),
		severity: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		labels: z.array(text).nullish(),
		sub_labels: z.array(open).nullish(),
		zones: z.array(text).nullish(),
		sounds: z.array(open).nullish(),
		event_ids: z.array(text).nullish(),
		description: z
			.looseObject({
				title: text.nullish(),
				scene: text.nullish(),
				short_summary: text.nullish(),
				confidence: count.nullish(),
				threat_level: count.nullish(),
				other_concerns: z.array(text).nullish(),
			})
			.nullish(),
	}),
	'reviews.get': z.looseObject({
		review_id: text.nullish(),
		camera: text.nullish(),
		severity: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		labels: z.array(text).nullish(),
		sub_labels: z.array(open).nullish(),
		zones: z.array(text).nullish(),
		sounds: z.array(open).nullish(),
		event_ids: z.array(text).nullish(),
		description: z
			.looseObject({
				title: text.nullish(),
				scene: text.nullish(),
				short_summary: text.nullish(),
				confidence: count.nullish(),
				threat_level: count.nullish(),
				other_concerns: z.array(text).nullish(),
			})
			.nullish(),
	}),
	'reviews.summarize': z.looseObject({ summary: text }),
	'server.getStats': z.looseObject({
		version: text.nullish(),
		latest_version: text.nullish(),
		uptime_seconds: count.nullish(),
		last_updated: text.nullish(),
		cpu_percent: count.nullish(),
		memory_percent: count.nullish(),
		detection_fps: count.nullish(),
		detectors: z
			.array(
				z.looseObject({ name: text.nullish(), inference_ms: count.nullish() }),
			)
			.nullish(),
		gpus: z.array(open).nullish(),
		storage: z
			.array(
				z.looseObject({
					path: text.nullish(),
					total_mb: count.nullish(),
					used_mb: count.nullish(),
					free_mb: count.nullish(),
				}),
			)
			.nullish(),
		cameras: z
			.array(
				z.looseObject({
					name: text.nullish(),
					online: flag.nullish(),
					fps: count.nullish(),
					expected_fps: count.nullish(),
					skipped_fps: count.nullish(),
					detection_fps: count.nullish(),
					connection_quality: text.nullish(),
					reconnects_last_hour: count.nullish(),
					stalls_last_hour: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'cameras.list': z.looseObject({
		cameras: z.array(
			z.looseObject({
				name: text.nullish(),
				enabled: flag.nullish(),
				online: flag.nullish(),
				detect: flag.nullish(),
				recordings: flag.nullish(),
				snapshots: flag.nullish(),
				zones: z.array(text).nullish(),
				friendly_name: text.nullish(),
			}),
		),
	}),
	'cameras.get': z.looseObject({
		name: text.nullish(),
		health: z
			.looseObject({
				online: flag.nullish(),
				fps: count.nullish(),
				expected_fps: count.nullish(),
				skipped_fps: count.nullish(),
				detection_fps: count.nullish(),
				connection_quality: text.nullish(),
				reconnects_last_hour: count.nullish(),
				stalls_last_hour: count.nullish(),
			})
			.nullish(),
		settings: z
			.looseObject({
				enabled: flag.nullish(),
				detect: flag.nullish(),
				motion: flag.nullish(),
				recordings: flag.nullish(),
				snapshots: flag.nullish(),
				audio: flag.nullish(),
				audio_transcription: flag.nullish(),
				notifications: flag.nullish(),
				review_alerts: flag.nullish(),
				review_detections: flag.nullish(),
				object_descriptions: flag.nullish(),
				review_descriptions: flag.nullish(),
				ptz_autotracker: flag.nullish(),
				improve_contrast: flag.nullish(),
				birdseye: flag.nullish(),
				birdseye_mode: text.nullish(),
				motion_threshold: count.nullish(),
				motion_contour_area: count.nullish(),
			})
			.nullish(),
		off_in_configuration_file: z.array(text).nullish(),
		zones: z
			.array(
				z.looseObject({
					name: text.nullish(),
					enabled: flag.nullish(),
					can_be_switched_on: flag.nullish(),
				}),
			)
			.nullish(),
		motion_masks: z
			.array(
				z.looseObject({
					name: text.nullish(),
					friendly_name: text.nullish(),
					enabled: flag.nullish(),
					can_be_switched_on: flag.nullish(),
				}),
			)
			.nullish(),
		object_masks: z.array(open).nullish(),
		labels: z.array(text).nullish(),
		alert_labels: z.array(text).nullish(),
		alert_zones: z.array(open).nullish(),
		detection_zones: z.array(open).nullish(),
		detect_size: z
			.looseObject({
				width: count.nullish(),
				height: count.nullish(),
				fps: count.nullish(),
			})
			.nullish(),
		days_kept: z
			.looseObject({
				continuous: count.nullish(),
				motion: count.nullish(),
				alerts: count.nullish(),
				detections: count.nullish(),
				snapshots: count.nullish(),
			})
			.nullish(),
		profiles: z.array(text).nullish(),
		friendly_name: text.nullish(),
	}),
	'profiles.list': z.looseObject({
		profiles: z.array(
			z.looseObject({
				name: text.nullish(),
				friendly_name: text.nullish(),
				last_activated: text.nullish(),
			}),
		),
		active: text.nullish(),
	}),
	'server.getLogs': z.looseObject({
		total: count.nullish(),
		lines: z.array(text).nullish(),
	}),
	'server.restart': z.looseObject({ restarting: flag }),
	'labels.list': z.looseObject({ labels: z.array(text) }),
	'labels.listSubLabels': z.looseObject({ sub_labels: z.array(text) }),
	'labels.listPlates': z.looseObject({ license_plates: z.array(text) }),
	'events.getTimeline': z.looseObject({
		steps: z.array(
			z.looseObject({
				time: text.nullish(),
				event_id: text.nullish(),
				camera: text.nullish(),
				what: text.nullish(),
				label: text.nullish(),
				score: count.nullish(),
				box: z.array(count).nullish(),
			}),
		),
	}),
	'exports.list': z.looseObject({
		total: count.nullish(),
		exports: z.array(
			z.looseObject({
				export_id: text.nullish(),
				name: text.nullish(),
				camera: text.nullish(),
				start_time: text.nullish(),
				in_progress: flag.nullish(),
				case_id: text.nullish(),
			}),
		),
	}),
	'cases.list': z.looseObject({
		cases: z.array(
			z.looseObject({
				case_id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'cases.create': z.looseObject({
		case_id: text,
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'cases.update': z.looseObject({
		case_id: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		changed: flag,
	}),
	'cases.delete': z.null(),
	'exports.create': z.looseObject({ export_id: text, status: text.nullish() }),
	'exports.get': z.looseObject({
		export_id: text.nullish(),
		name: text.nullish(),
		camera: text.nullish(),
		start_time: text.nullish(),
		case_id: text.nullish(),
		status: text.nullish(),
		progress_percent: count.nullish(),
	}),
	'exports.delete': z.null(),
	'exports.move': z.looseObject({
		exports: z
			.array(
				z.looseObject({
					export_id: text.nullish(),
					name: text.nullish(),
					camera: text.nullish(),
					start_time: text.nullish(),
					case_id: text.nullish(),
					in_progress: flag.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'events.list': z.looseObject({
		events: z.array(
			z.looseObject({
				event_id: text.nullish(),
				camera: text.nullish(),
				label: text.nullish(),
				description: text.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				in_progress: flag.nullish(),
				zones: z.array(text).nullish(),
				type: text.nullish(),
				score: count.nullish(),
				top_score: count.nullish(),
				attributes: map.nullish(),
				parts: z.array(open).nullish(),
				box: z.array(count).nullish(),
				has_clip: flag.nullish(),
				has_snapshot: flag.nullish(),
				kept: flag.nullish(),
				sub_label: text.nullish(),
				sub_label_score: count.nullish(),
				license_plate: text.nullish(),
				license_plate_score: count.nullish(),
				average_speed: count.nullish(),
			}),
		),
		has_more: flag.nullish(),
	}),
	'events.delete': z.null(),
	'events.listLatest': z.looseObject({
		labels: z.array(
			z.looseObject({
				label: text.nullish(),
				total: count.nullish(),
				events: z
					.array(
						z.looseObject({
							event_id: text.nullish(),
							camera: text.nullish(),
							label: text.nullish(),
							start_time: text.nullish(),
							in_progress: flag.nullish(),
							zones: z.array(text).nullish(),
							type: text.nullish(),
							score: count.nullish(),
							top_score: count.nullish(),
							attributes: map.nullish(),
							parts: z.array(open).nullish(),
							has_clip: flag.nullish(),
							has_snapshot: flag.nullish(),
							kept: flag.nullish(),
							end_time: text.nullish(),
							description: text.nullish(),
							sub_label: text.nullish(),
							sub_label_score: count.nullish(),
							license_plate: text.nullish(),
							license_plate_score: count.nullish(),
							average_speed: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'events.search': z.looseObject({
		events: z.array(
			z.looseObject({
				event_id: text.nullish(),
				camera: text.nullish(),
				label: text.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				in_progress: flag.nullish(),
				zones: z.array(text).nullish(),
				type: text.nullish(),
				score: count.nullish(),
				top_score: count.nullish(),
				attributes: map.nullish(),
				parts: z.array(open).nullish(),
				has_clip: flag.nullish(),
				has_snapshot: flag.nullish(),
				found_by: text.nullish(),
				description: text.nullish(),
				sub_label: text.nullish(),
				sub_label_score: count.nullish(),
				license_plate: text.nullish(),
				license_plate_score: count.nullish(),
				average_speed: count.nullish(),
			}),
		),
	}),
	'events.summary': z.looseObject({
		total: count.nullish(),
		counts: z
			.array(
				z.looseObject({
					day: text.nullish(),
					camera: text.nullish(),
					label: text.nullish(),
					count: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.get': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		description: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.keep': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		description: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.unkeep': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		description: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.setSubLabel': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		description: text.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.setPlate': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		description: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.setAttributes': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		description: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.setDescription': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		description: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		average_speed: count.nullish(),
	}),
	'events.writeDescription': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		description: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		box: z.array(count).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		written: flag,
	}),
	'events.create': z.looseObject({
		event_id: text,
		camera: text.nullish(),
		label: text.nullish(),
		start_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		end_time: text.nullish(),
		sub_label: text.nullish(),
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		description: text.nullish(),
		average_speed: count.nullish(),
	}),
	'events.end': z.looseObject({
		event_id: text.nullish(),
		camera: text.nullish(),
		label: text.nullish(),
		sub_label: text.nullish(),
		start_time: text.nullish(),
		end_time: text.nullish(),
		in_progress: flag.nullish(),
		zones: z.array(open).nullish(),
		type: text.nullish(),
		score: count.nullish(),
		top_score: count.nullish(),
		attributes: map.nullish(),
		parts: z.array(open).nullish(),
		has_clip: flag.nullish(),
		has_snapshot: flag.nullish(),
		kept: flag.nullish(),
		changed: flag,
		sub_label_score: count.nullish(),
		license_plate: text.nullish(),
		license_plate_score: count.nullish(),
		description: text.nullish(),
		average_speed: count.nullish(),
	}),
	'recordings.getClip': FileOutputSchema,
	'events.getSnapshot': FileOutputSchema,
	'events.getClip': FileOutputSchema,
	'reviews.getClip': FileOutputSchema,
	'motionSearch.start': z.looseObject({ job_id: text, status: text.nullish() }),
	'motionSearch.get': z.looseObject({
		status: text.nullish(),
		progress: count.nullish(),
		searched_until: text.nullish(),
		found: z.array(
			z.looseObject({ time: text.nullish(), changed_percent: count.nullish() }),
		),
	}),
	'motionSearch.cancel': z.looseObject({
		status: text.nullish(),
		progress: count.nullish(),
		searched_until: text.nullish(),
		found: z
			.array(
				z.looseObject({
					time: text.nullish(),
					changed_percent: count.nullish(),
				}),
			)
			.nullish(),
		changed: flag,
	}),
	'recordings.getStorage': z.looseObject({
		cameras: z.array(
			z.looseObject({
				name: text.nullish(),
				used_mb: count.nullish(),
				mb_per_hour: count.nullish(),
				percent_of_disk: count.nullish(),
			}),
		),
	}),
	'recordings.listDays': z.looseObject({ days: z.array(text) }),
	'recordings.listHours': z.looseObject({
		days: z.array(
			z.looseObject({
				day: text.nullish(),
				events: count.nullish(),
				hours: z
					.array(
						z.looseObject({
							hour: count.nullish(),
							events: count.nullish(),
							motion: count.nullish(),
							objects: count.nullish(),
							recorded_seconds: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'recordings.list': z.looseObject({
		total: count.nullish(),
		recordings: z.array(
			z.looseObject({
				start_time: text.nullish(),
				end_time: text.nullish(),
				size_mb: count.nullish(),
				motion: count.nullish(),
				objects: count.nullish(),
			}),
		),
	}),
	'recordings.listGaps': z.looseObject({
		gaps: z.array(
			z.looseObject({
				start_time: text.nullish(),
				end_time: text.nullish(),
				seconds: count.nullish(),
			}),
		),
	}),
	'profiles.activate': z.looseObject({ active: text.nullish(), changed: flag }),
	'cameras.getLatestImage': FileOutputSchema,
	'cameras.updateSettings': z.looseObject({
		name: text.nullish(),
		settings: z
			.looseObject({
				enabled: flag.nullish(),
				detect: flag.nullish(),
				motion: flag.nullish(),
				recordings: flag.nullish(),
				snapshots: flag.nullish(),
				audio: flag.nullish(),
				audio_transcription: flag.nullish(),
				notifications: flag.nullish(),
				review_alerts: flag.nullish(),
				review_detections: flag.nullish(),
				object_descriptions: flag.nullish(),
				review_descriptions: flag.nullish(),
				ptz_autotracker: flag.nullish(),
				improve_contrast: flag.nullish(),
				birdseye: flag.nullish(),
				birdseye_mode: text.nullish(),
				motion_threshold: count.nullish(),
				motion_contour_area: count.nullish(),
			})
			.nullish(),
		changed: flag,
	}),
	'cameras.setAreaEnabled': z.looseObject({
		camera: text.nullish(),
		kind: text.nullish(),
		area: text.nullish(),
		enabled: flag.nullish(),
		changed: flag,
	}),
	'events.getThumbnail': FileOutputSchema,
	'recordings.getImage': FileOutputSchema,
	'recordings.delete': z.looseObject({ deleted: count }),
	'exports.getVideo': FileOutputSchema,
	'exports.rename': z.looseObject({
		export_id: text.nullish(),
		name: text.nullish(),
		camera: text.nullish(),
		start_time: text.nullish(),
		case_id: text.nullish(),
		in_progress: flag.nullish(),
		changed: flag,
	}),
	'faces.rename': z.looseObject({
		name: text.nullish(),
		images: z.array(text).nullish(),
		changed: flag,
	}),
};
