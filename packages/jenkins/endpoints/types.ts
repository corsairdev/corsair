import { z } from 'zod';

const text = z.string(),
	num = z.number(),
	flag = z.boolean();
const job = z.object({
	name: text,
	url: text.nullish(),
	color: text.nullish(),
	fullName: text.nullish(),
	buildable: flag.nullish(),
	inQueue: flag.nullish(),
	nextBuildNumber: num.nullish(),
});
const build = z.object({
	number: num,
	building: flag.nullish(),
	duration: num.nullish(),
	estimatedDuration: num.nullish(),
	result: text.nullish(),
	timestamp: num.nullish(),
	url: text.nullish(),
	queueId: num.nullish(),
});
const queued = z.object({
	id: num,
	blocked: flag.nullish(),
	stuck: flag.nullish(),
	buildable: flag.nullish(),
	cancelled: flag.nullish(),
	inQueueSince: num.nullish(),
	task: job.nullish(),
	executable: build.nullish(),
});
const agent = z.object({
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
};
export const jenkinsEndpointOutputSchemas = {
	'account.current': z.object({
		name: text,
		authenticated: z.literal(true),
		anonymous: z.literal(false),
	}),
	'jobs.list': z.object({ jobs: z.array(job) }),
	'jobs.get': job,
	'jobs.children': z.object({ jobs: z.array(job) }),
	'builds.list': z.object({ builds: z.array(build) }),
	'builds.get': build,
	'builds.lastBuild': build,
	'builds.lastSuccessfulBuild': build,
	'builds.lastFailedBuild': build,
	'builds.lastCompletedBuild': build,
	'queue.list': z.object({ items: z.array(queued) }),
	'queue.get': queued,
	'agents.list': z.object({ computer: z.array(agent) }),
	'agents.get': agent,
	'views.list': z.object({
		views: z.array(z.object({ name: text, url: text.nullish() })),
	}),
	'views.jobs': z.object({ jobs: z.array(job) }),
	'jobs.build': z.object({ queueId: num.int().positive() }),
	'jobs.buildWithParameters': z.object({ queueId: num.int().positive() }),
};
