import { z } from 'zod';

// dbt Cloud job webhook payloads, as documented in "Webhooks for your jobs":
// https://docs.getdbt.com/docs/deploy/webhooks
// dbt may add fields at any time, so every object keeps fields it does not
// list. Ids come as strings inside `data` (`"jobId": "123"`) and as a number
// at the top (`accountId`).

const text = z.string().nullable().optional();

/** The run a job event is about. */
export const dbtcloudRunEventData = z
	.object({
		jobId: z.string(),
		jobName: text,
		runId: z.string(),
		environmentId: text,
		environmentName: text,
		dbtVersion: text,
		projectName: text,
		projectId: text,
		/** `Running`, `Success`, `Errored` or `Cancelled`. */
		runStatus: text,
		/** dbt's run status code: 1 queued, 2 starting, 3 running, 10 success, 20 error, 30 cancelled. */
		runStatusCode: z.number().nullable().optional(),
		runStatusMessage: text,
		runReason: text,
		runStartedAt: text,
		runFinishedAt: text,
		runErroredAt: text,
	})
	.passthrough();

const runEvent = <E extends string>(eventType: E) =>
	z
		.object({
			/** The dbt Cloud account the job belongs to. */
			accountId: z.number(),
			/** The webhook subscription that sent the event (`wsu_...`). */
			webhookId: z.string(),
			/** This delivery's event (`wev_...`); the same id on every retry. */
			eventId: z.string(),
			timestamp: z.string(),
			eventType: z.literal(eventType),
			webhookName: text,
			data: dbtcloudRunEventData,
		})
		.passthrough();

/** `job.run.started`: a run of a job the webhook watches started. */
export const dbtcloudJobRunStartedPayload = runEvent('job.run.started');

/**
 * `job.run.completed`: a run finished, successfully or not (`data.runStatus`
 * says which). It fires once the run's metadata and artifacts can be read
 * from the API. A failed run also sends `job.run.errored`.
 */
export const dbtcloudJobRunCompletedPayload = runEvent('job.run.completed');

/**
 * `job.run.errored`: a run failed. It fires at once, so the run's metadata
 * and artifacts may not be readable from the API yet.
 */
export const dbtcloudJobRunErroredPayload = runEvent('job.run.errored');

export type DbtcloudJobRunStartedPayload = z.output<
	typeof dbtcloudJobRunStartedPayload
>;
export type DbtcloudJobRunCompletedPayload = z.output<
	typeof dbtcloudJobRunCompletedPayload
>;
export type DbtcloudJobRunErroredPayload = z.output<
	typeof dbtcloudJobRunErroredPayload
>;
