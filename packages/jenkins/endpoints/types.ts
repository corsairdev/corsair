// Jenkins plugins add fields to job and build records at runtime.
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const text = z.string(),
	num = z.number(),
	flag = z.boolean();
const job = z.looseObject({
	name: text,
	url: text.nullish(),
	color: text.nullish(),
	fullName: text.nullish(),
	buildable: flag.nullish(),
	inQueue: flag.nullish(),
	nextBuildNumber: num.nullish(),
});
const build = z.looseObject({
	number: num,
	building: flag.nullish(),
	duration: num.nullish(),
	estimatedDuration: num.nullish(),
	result: text.nullish(),
	timestamp: num.nullish(),
	url: text.nullish(),
	queueId: num.nullish(),
});
const queued = z.looseObject({
	id: num,
	blocked: flag.nullish(),
	stuck: flag.nullish(),
	buildable: flag.nullish(),
	cancelled: flag.nullish(),
	inQueueSince: num.nullish(),
	task: job.nullish(),
	executable: build.nullish(),
});
const agent = z.looseObject({
	displayName: text,
	offline: flag.nullish(),
	temporarilyOffline: flag.nullish(),
	idle: flag.nullish(),
	numExecutors: num.nullish(),
});

export const jenkinsEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'jobs.list': z.strictObject({}),
	'jobs.get': z.strictObject({ jobPath: text.min(1) }),
	'jobs.children': z.strictObject({ jobPath: text.min(1) }),
	'builds.list': z.strictObject({ jobPath: text.min(1) }),
	'builds.get': z.strictObject({
		jobPath: text.min(1),
		number: num.int().positive(),
	}),
	'builds.lastBuild': z.strictObject({ jobPath: text.min(1) }),
	'builds.lastSuccessfulBuild': z.strictObject({ jobPath: text.min(1) }),
	'builds.lastFailedBuild': z.strictObject({ jobPath: text.min(1) }),
	'builds.lastCompletedBuild': z.strictObject({ jobPath: text.min(1) }),
	'queue.list': z.strictObject({}),
	'queue.get': z.strictObject({ id: num.int().positive() }),
	'agents.list': z.strictObject({}),
	'agents.get': z.strictObject({ name: text.min(1) }),
	'views.list': z.strictObject({}),
	'views.jobs': z.strictObject({ name: text.min(1) }),
	'jobs.build': z.strictObject({ jobPath: text.min(1) }),
	'jobs.buildWithParameters': z.strictObject({
		jobPath: text.min(1),
		body: z.record(text.min(1), text),
	}),
	'jobs.create': z.strictObject({
		name: text.min(1),
		body: text.trim().min(1),
	}),
	'jobs.createInFolder': z.strictObject({
		jobPath: text.min(1),
		name: text.min(1),
		body: text.trim().min(1),
	}),
	'jobs.configure': z.strictObject({
		jobPath: text.min(1),
		body: text.trim().min(1),
	}),
	'jobs.rename': z.strictObject({ jobPath: text.min(1), newName: text.min(1) }),
	'jobs.remove': z.strictObject({ jobPath: text.min(1) }),
	'jobs.copy': z.strictObject({
		name: text.min(1),
		from: text.min(1),
		mode: z.literal('copy'),
	}),
	'folders.create': z.strictObject({ name: text.trim().min(1) }),
	'folders.createInFolder': z.strictObject({
		name: text.trim().min(1),
		jobPath: text.min(1),
	}),
	'folders.configure': z.strictObject({
		jobPath: text.min(1),
		body: text.trim().min(1),
	}),
	'folders.rename': z.strictObject({
		jobPath: text.min(1),
		newName: text.min(1),
	}),
	'folders.remove': z.strictObject({ jobPath: text.min(1) }),
	'folders.copy': z.strictObject({
		name: text.min(1),
		from: text.min(1),
		mode: z.literal('copy'),
	}),
	'jobs.enable': z.strictObject({ jobPath: text.min(1) }),
	'jobs.disable': z.strictObject({ jobPath: text.min(1) }),
	'builds.rebuild': z.strictObject({ jobPath: text.min(1) }),
	'builds.stop': z.strictObject({
		jobPath: text.min(1),
		number: num.int().positive(),
	}),
	'builds.remove': z.strictObject({
		jobPath: text.min(1),
		number: num.int().positive(),
	}),
	'builds.artifacts': z.strictObject({
		jobPath: text.min(1),
		number: num.int().positive(),
	}),
	'builds.download': z.strictObject({
		jobPath: text.min(1),
		number: num.int().positive(),
		filePath: text.min(1),
	}),
	'builds.console': z.strictObject({
		jobPath: text.min(1),
		number: num.int().positive(),
	}),
	'queue.cancel': z.strictObject({ id: num.int().positive() }),
	'agents.create': z.strictObject({
		name: text.min(1),
		type: text.min(1),
		json: text.min(1),
	}),
	'agents.toggleOffline': z.strictObject({
		name: text.min(1),
		offlineMessage: text.optional(),
	}),
	'agents.remove': z.strictObject({ name: text.min(1) }),
	'agents.launch': z.strictObject({ name: text.min(1) }),
	'agents.disconnect': z.strictObject({ name: text.min(1) }),
	'agents.configure': z.strictObject({
		name: text.min(1),
		body: text.trim().min(1),
	}),
	'views.create': z.strictObject({ name: text.trim().min(1) }),
	'views.configure': z.strictObject({
		name: text.min(1),
		body: text.trim().min(1),
	}),
	'views.remove': z.strictObject({ name: text.min(1) }),
	'views.addJob': z.strictObject({ view: text.min(1), name: text.min(1) }),
	'views.removeJob': z.strictObject({ view: text.min(1), name: text.min(1) }),
	'plugins.list': z.strictObject({}),
	'plugins.install': z.strictObject({ body: text.trim().min(1) }),
	'controller.status': z.strictObject({}),
	'controller.quietDown': z.strictObject({}),
	'controller.cancelQuietDown': z.strictObject({}),
	'credentials.list': z.strictObject({}),
	'folders.createFromXml': z.strictObject({
		name: text.min(1),
		body: text.trim().min(1),
	}),
	'folders.createInFolderFromXml': z.strictObject({
		jobPath: text.min(1),
		name: text.min(1),
		body: text.trim().min(1),
	}),
	'views.createFromXml': z.strictObject({
		name: text.min(1),
		body: text.trim().min(1),
	}),
};
export const jenkinsEndpointOutputSchemas = {
	'account.current': z.looseObject({
		name: text,
		authenticated: z.literal(true),
		anonymous: z.literal(false),
	}),
	'jobs.list': z
		.looseObject({ jobs: z.array(job) })
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'jobs') != null,
			'Missing jobs list',
		),
	'jobs.get': job,
	'jobs.children': z.looseObject({ jobs: z.array(job) }),
	'builds.list': z
		.looseObject({ builds: z.array(build) })
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'builds.get': build,
	'builds.lastBuild': build,
	'builds.lastSuccessfulBuild': build,
	'builds.lastFailedBuild': build,
	'builds.lastCompletedBuild': build,
	'queue.list': z
		.looseObject({ items: z.array(queued) })
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'items') != null,
			'Missing items list',
		),
	'queue.get': queued,
	'agents.list': z
		.looseObject({ computer: z.array(agent) })
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'agents.get': agent,
	'views.list': z
		.looseObject({
			views: z.array(z.looseObject({ name: text, url: text.nullish() })),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'views.jobs': z.looseObject({ jobs: z.array(job) }),
	'jobs.build': z.union([
		z.strictObject({ queueId: num.int().positive() }),
		z.strictObject({ status: z.literal('accepted') }),
	]),
	'jobs.buildWithParameters': z.union([
		z.strictObject({ queueId: num.int().positive() }),
		z.strictObject({ status: z.literal('accepted') }),
	]),
	'jobs.create': z.null(),
	'jobs.createInFolder': z.null(),
	'jobs.configure': z.null(),
	'jobs.rename': z.looseObject({ redirected: z.literal(true) }),
	'jobs.remove': z.looseObject({ redirected: z.literal(true) }),
	'jobs.copy': z.looseObject({ redirected: z.literal(true) }),
	'folders.create': z.null(),
	'folders.createInFolder': z.null(),
	'folders.configure': z.null(),
	'folders.rename': z.looseObject({ redirected: z.literal(true) }),
	'folders.remove': z.looseObject({ redirected: z.literal(true) }),
	'folders.copy': z.looseObject({ redirected: z.literal(true) }),
	'jobs.enable': z.looseObject({ redirected: z.literal(true) }),
	'jobs.disable': z.looseObject({ redirected: z.literal(true) }),
	'builds.rebuild': z.union([
		z.strictObject({ queueId: num.int().positive() }),
		z.strictObject({ status: z.literal('accepted') }),
	]),
	'builds.stop': z.looseObject({ redirected: z.literal(true) }),
	'builds.remove': z.looseObject({ redirected: z.literal(true) }),
	'builds.artifacts': z.looseObject({
		artifacts: z.array(z.looseObject({ fileName: text, relativePath: text })),
	}),
	'builds.download': FileOutputSchema,
	'builds.console': FileOutputSchema,
	'queue.cancel': z.null(),
	'agents.create': z.looseObject({ redirected: z.literal(true) }),
	'agents.toggleOffline': z.looseObject({ redirected: z.literal(true) }),
	'agents.remove': z.looseObject({ redirected: z.literal(true) }),
	'agents.launch': z.looseObject({ redirected: z.literal(true) }),
	'agents.disconnect': z.looseObject({ redirected: z.literal(true) }),
	'agents.configure': z.null(),
	'views.create': z.null(),
	'views.configure': z.null(),
	'views.remove': z.looseObject({ redirected: z.literal(true) }),
	'views.addJob': z.null(),
	'views.removeJob': z.null(),
	'plugins.list': z
		.looseObject({
			plugins: z.array(
				z.looseObject({
					shortName: text,
					version: text.nullish(),
					active: flag.nullish(),
					enabled: flag.nullish(),
				}),
			),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'plugins.install': z.looseObject({ redirected: z.literal(true) }),
	'controller.status': z.looseObject({
		quietingDown: flag,
		numExecutors: num.nullish(),
		mode: text.nullish(),
	}),
	'controller.quietDown': z.looseObject({ redirected: z.literal(true) }),
	'controller.cancelQuietDown': z.looseObject({ redirected: z.literal(true) }),
	'credentials.list': z
		.looseObject({
			credentials: z.array(
				z.looseObject({ id: text, typeName: text.nullish() }),
			),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'folders.createFromXml': z.null(),
	'folders.createInFolderFromXml': z.null(),
	'views.createFromXml': z.null(),
};
