// dbt Cloud's job webhook events: https://docs.getdbt.com/docs/deploy/webhooks
import * as payloads from './events';
import { webhook } from './handler';

export const dbtcloudWebhooks = {
	jobs: {
		runStarted: webhook(
			'job.run.started',
			payloads.dbtcloudJobRunStartedPayload,
		),
		runCompleted: webhook(
			'job.run.completed',
			payloads.dbtcloudJobRunCompletedPayload,
		),
		runErrored: webhook(
			'job.run.errored',
			payloads.dbtcloudJobRunErroredPayload,
		),
	},
};

export const dbtcloudWebhookSchemas = {
	'jobs.runStarted': {
		description: 'job.run.started: a run of a watched job started.',
		payload: payloads.dbtcloudJobRunStartedPayload,
	},
	'jobs.runCompleted': {
		description:
			'job.run.completed: a run finished, successfully or not (data.runStatus says which), once its metadata and artifacts can be read.',
		payload: payloads.dbtcloudJobRunCompletedPayload,
	},
	'jobs.runErrored': {
		description:
			'job.run.errored: a run failed; sent at once, before its artifacts can be read.',
		payload: payloads.dbtcloudJobRunErroredPayload,
	},
};
