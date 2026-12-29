import { z } from 'zod';
import type { Request } from '../client';
import {
	code,
	confirmed,
	device,
	name,
	numericId,
	ok,
	operation,
} from './operation';
import { own } from './personal';

/** Actions only a personal key has. */
function op<I extends z.ZodType, O extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	request: (args: z.output<I>) => Request,
	// `unknown`: Tuya's reply, and what is left after reshaping, until `output` checks it.
	unwrap?: (result: unknown) => unknown,
) {
	return operation(riskLevel, description, input, output, null, undefined, {
		request,
		unwrap,
	});
}

const coordinate = (limit: number) =>
	z
		.union([z.number(), z.string().regex(/^-?\d+(\.\d+)?$/)])
		.refine((value) => Math.abs(Number(value)) <= limit);
const forecast = [
	'temp',
	'humidity',
	'condition',
	'conditionNum',
	'pressure',
	'realFeel',
	'uvi',
	'windDir',
	'windLevel',
	'windSpeed',
] as const;
export const weather = {
	get: op(
		'read',
		'Get current weather and an hourly forecast for a place. In the keys, w.temp.0 is now and w.temp.1 is an hour later.',
		z.strictObject({
			lat: coordinate(90).describe(
				'Latitude. homes.revealLocation has it for a home.',
			),
			lon: coordinate(180),
			hours: z
				.number()
				.int()
				.min(1)
				.max(7)
				.optional()
				.describe('Hours of forecast. Defaults to 7.'),
			values: z
				.array(z.enum(forecast))
				.min(1)
				.optional()
				.describe('Defaults to temp, humidity and condition.'),
		}),
		z.object({
			data: z.record(z.string(), z.json()),
			expiration: z.number().nullish(),
		}),
		(a) => ({
			path: own + '/services/weather/recent',
			query: {
				lat: a.lat,
				lon: a.lon,
				codes: JSON.stringify([
					...(a.values ?? ['temp', 'humidity', 'condition']).map(
						(value) => 'w.' + value,
					),
					'w.hour.' + (a.hours ?? 7),
				]),
			},
		}),
	),
};

const sent = z.object({ success: ok });
const text = z.strictObject({ message: name });
const letter = z.strictObject({ subject: name, content: name });
const notify =
	(channel: string) =>
	(body: object): Request => ({
		path: own + '/services/' + channel + '/self-send',
		body,
		unsure: ' Check whether it arrived before sending it again.',
	});
// Someone's phone rings or buzzes and it can't be taken back, so a send needs approval.
export const notifications = {
	sms: op(
		'destructive',
		'Text the key owner’s own phone. Tuya allows 15 a day.',
		text,
		sent,
		notify('sms'),
		confirmed,
	),
	voice: op(
		'destructive',
		'Call the key owner’s own phone and read out a message. Tuya allows 15 a day.',
		text,
		sent,
		notify('voice'),
		confirmed,
	),
	email: op(
		'destructive',
		'Email the key owner’s own address. Tuya allows 30 a day.',
		letter,
		sent,
		notify('mail'),
		confirmed,
	),
	push: op(
		'destructive',
		'Send a push notification to the key owner’s Tuya or Smart Life app.',
		letter,
		sent,
		notify('push'),
		confirmed,
	),
};

const hour = z
	.string()
	.regex(/^\d{4}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])([01]\d|2[0-3])$/)
	.describe('An hour as yyyyMMddHH, such as 2026122309.');
const hourMs = (value: string) =>
	Date.UTC(
		Number(value.slice(0, 4)),
		Number(value.slice(4, 6)) - 1,
		Number(value.slice(6, 8)),
		Number(value.slice(8, 10)),
	);
const DAY_MS = 24 * 60 * 60 * 1000;
export const statistics = {
	available: op(
		'read',
		'List which devices keep hourly statistics, such as energy use (ele_usage), and how each is totalled.',
		z.strictObject({}),
		z.array(
			z.object({
				dev_id: z.string(),
				dp_id: z.number().nullish(),
				dp_code: z.string(),
				statistic_type: z.string(),
				interval: z.string().nullish(),
			}),
		),
		() => ({ path: own + '/statistics/hour/config' }),
	),
	hourly: op(
		'read',
		'Get a device’s hourly statistics for up to 24 hours. Take code and statistic_type from statistics.available.',
		device
			.extend({
				code,
				statistic_type: z.enum(['SUM', 'COUNT', 'MAX', 'MIN']),
				start_time: hour,
				end_time: hour,
			})
			.refine(
				(a) => {
					const span = hourMs(a.end_time) - hourMs(a.start_time);
					return span >= 0 && span <= DAY_MS;
				},
				{ path: ['end_time'] },
			),
		z.array(z.object({ hour: z.string(), value: z.string() })),
		(a) => ({
			path: own + '/statistics/hour/data',
			query: {
				dev_id: a.device_id,
				dp_code: a.code,
				statistic_type: a.statistic_type,
				start_time: a.start_time,
				end_time: a.end_time,
			},
		}),
		(result) => {
			const rows = z
				.array(z.record(z.string(), z.union([z.string(), z.number()])))
				.safeParse(result);
			return rows.data?.flatMap((row) =>
				Object.entries(row).map(([at, value]) => ({
					hour: at,
					value: String(value),
				})),
			);
		},
	),
};

const kind = z.enum(['PIC', 'VIDEO']);
const url = z.string().nullish();
export const cameras = {
	capture: op(
		'destructive',
		'Take a photo or short video with a camera in someone’s home. Confirm the camera first. Wait two seconds, or the length of the video plus two, then call cameras.result.',
		device
			.extend({
				capture_type: kind,
				pic_count: z.number().int().min(1).max(5).optional(),
				video_duration_seconds: z
					.number()
					.int()
					.min(1)
					.max(60)
					.optional()
					.describe('Defaults to 10.'),
				home_id: numericId.optional(),
			})
			.refine((a) => a.capture_type === 'PIC' || a.pic_count === undefined, {
				path: ['pic_count'],
			})
			.refine(
				(a) =>
					a.capture_type === 'VIDEO' || a.video_duration_seconds === undefined,
				{ path: ['video_duration_seconds'] },
			),
		z.object({
			status: z.string(),
			bucket: z.string().nullish(),
			image_object_key: z.string().nullish(),
			video_object_key: z.string().nullish(),
			cover_image_object_key: z.string().nullish(),
			encryption_key: z.string().nullish(),
			pic_slots: z
				.array(
					z.object({
						success: z.boolean().nullish(),
						image_object_key: z.string().nullish(),
						encryption_key: z.string().nullish(),
					}),
				)
				.nullish(),
			video_duration_seconds_effective: z.number().nullish(),
		}),
		({ home_id, ...a }) => ({
			path: own + '/ipc/' + a.device_id + '/capture/allocate',
			unsure: ' The camera may still have recorded.',
			body: {
				capture_json: JSON.stringify({
					...a,
					...(home_id === undefined ? {} : { home_id: String(home_id) }),
				}),
			},
		}),
	),
	result: op(
		'read',
		'Get the link to a photo or video from cameras.capture. While the status is NOT_READY, try again every two seconds.',
		device
			.extend({
				capture_type: kind,
				bucket: name,
				image_object_key: name.optional(),
				video_object_key: name.optional(),
				cover_image_object_key: name.optional(),
				encryption_key: name.optional(),
				privacy_consent: z
					.boolean()
					.optional()
					.describe(
						'True only when the person agreed to see this recording. Without it Tuya returns an encrypted file.',
					),
			})
			.refine((a) => a.capture_type !== 'PIC' || a.image_object_key, {
				path: ['image_object_key'],
			})
			.refine((a) => a.capture_type !== 'VIDEO' || a.video_object_key, {
				path: ['video_object_key'],
			}),
		z.object({
			status: z.string(),
			decrypt_image_url: url,
			decrypt_video_url: url,
			decrypt_cover_image_url: url,
			raw_presigned_image_url: url,
			raw_presigned_video_url: url,
			raw_presigned_cover_image_url: url,
			error_code: z.string().nullish(),
			message_for_user: z.string().nullish(),
		}),
		({ privacy_consent, ...a }) => ({
			path: own + '/ipc/' + a.device_id + '/capture/resolve',
			reads: true,
			unsure: '',
			body: {
				resolve_json: JSON.stringify({
					...a,
					user_privacy_consent_accepted: privacy_consent ?? false,
				}),
			},
		}),
	),
};
