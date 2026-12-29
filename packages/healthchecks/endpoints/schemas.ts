import { z } from 'zod';

export const targetAccountId = z.string().trim().min(1);
export const checkRef = z.string().regex(/^[a-f0-9]{64}$/);
export const uuid = z.guid().toLowerCase();
export const checkId = z.union([uuid, z.string().regex(/^[a-f0-9]{40}$/)]);
const seconds = z.int().min(60).max(31536000);
const slug = z
	.string()
	.max(100)
	.regex(/^[a-z0-9_-]*$/);
export const settings = z
	.strictObject({
		name: z.string().max(100),
		slug,
		tags: z.string(),
		desc: z.string().max(10000),
		timeout: seconds,
		grace: seconds,
		schedule: z.string().min(1),
		tz: z.string().min(1),
		manual_resume: z.boolean(),
		methods: z.enum(['', 'POST']),
		channels: z.string(),
		start_kw: z.string(),
		success_kw: z.string(),
		failure_kw: z.string(),
		filter_subject: z.boolean(),
		filter_body: z.boolean(),
		filter_http_body: z.boolean(),
		filter_default_fail: z.boolean(),
	})
	.partial();
export const listInput = z.strictObject({
	slug: slug.optional(),
	tag: z.array(z.string().min(1)).optional(),
});
export const createInput = settings.extend({
	targetAccountId,
	unique: z
		.array(z.enum(['name', 'slug', 'tags', 'timeout', 'grace']))
		.optional(),
});
export const updateInput = settings
	.extend({ targetAccountId, checkRef })
	.refine((v) =>
		Object.keys(v).some(
			(k) =>
				k !== 'targetAccountId' &&
				k !== 'checkRef' &&
				v[k as keyof typeof v] !== undefined,
		),
	);
const checkFields = z.object({
	name: z.string(),
	slug: z.string(),
	tags: z.string(),
	desc: z.string(),
	grace: z.int(),
	n_pings: z.int(),
	status: z.enum(['new', 'up', 'down', 'grace', 'paused']),
	started: z.boolean(),
	last_ping: z.string().nullable(),
	next_ping: z.string().nullable(),
	manual_resume: z.boolean(),
	methods: z.string(),
	start_kw: z.string(),
	success_kw: z.string(),
	failure_kw: z.string(),
	filter_subject: z.boolean(),
	filter_body: z.boolean(),
	filter_http_body: z.boolean(),
	filter_default_fail: z.boolean(),
	badge_url: z.url().nullish(),
	uuid: uuid.optional(),
	unique_key: z
		.string()
		.regex(/^[a-f0-9]{40}$/)
		.optional(),
	channels: z.string().optional(),
	timeout: z.int().optional(),
	schedule: z.string().optional(),
	tz: z.string().optional(),
});
// The public ping host accepts the UUID itself as a credential.
export const checkSummary = checkFields
	.omit({ uuid: true })
	.refine((c) => Boolean(c.timeout || c.schedule));
export const check = checkFields.refine(
	(c) => Boolean(c.uuid || c.unique_key) && Boolean(c.timeout || c.schedule),
);
export const signal = z.strictObject({
	targetAccountId,
	checkRef,
	rid: uuid.optional(),
	body: z
		.string()
		.refine((v) => Buffer.byteLength(v) <= 100000)
		.optional(),
});
export const ping = z.object({
	type: z.string(),
	date: z.string(),
	n: z.int(),
	scheme: z.string(),
	remote_addr: z.string().nullish(),
	method: z.string().nullish(),
	ua: z.string().nullish(),
	rid: uuid.nullish(),
	duration: z.number().nullish(),
	body_url: z.url().nullish(),
});
export const channel = z.object({
	id: uuid,
	name: z.string(),
	kind: z.string(),
});
export const badge = z.object({
	svg: z.url(),
	svg3: z.url(),
	json: z.url(),
	json3: z.url(),
	shields: z.url(),
	shields3: z.url(),
});
export const flip = z.object({ timestamp: z.string(), up: z.literal([0, 1]) });
