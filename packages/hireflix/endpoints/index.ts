import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { HireflixContext } from '../index';

function operation<
	// The generic constraint covers unrelated input shapes. The caller keeps each exact schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	query: string,
	input: I,
	output: O,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
) {
	const endpoint: CorsairEndpoint<
		HireflixContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Hireflix ' + id + ' input');
		const response = await send(
			ctx.key,
			'POST',
			'/me',
			{},
			{ query, variables: result.data },
		);
		const parsed = output.safeParse(response);
		if (!parsed.success)
			throw new Error('Invalid Hireflix ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const id = z.string().trim().min(1);
const tags = z.array(z.string().min(1).max(25)).max(5);
const position = z.object({
	id,
	name: z.string(),
	tags: z.array(z.string()).nullish(),
	archivedAtISO: z.string().nullish(),
});
const step = z.strictObject({
	QA: z.strictObject({
		title: z.string().min(1).max(40),
		description: z.string().optional(),
		answerFormat: z.strictObject({
			video: z.strictObject({
				maxDurationSeconds: z.int().min(60).max(900).optional(),
				timeToThinkSeconds: z.int().min(-1).max(600).optional(),
				numAllowedRetakes: z.int().min(-1).max(100).optional(),
			}),
		}),
	}),
});
const newPosition = z.strictObject({
	name: id.max(50),
	tags: tags.optional(),
	steps: z.array(step).min(1).max(50),
	outro: z
		.strictObject({ title: id.max(100), subtitle: id.max(500) })
		.optional(),
});
const interview = z.object({ id, stage: z.string() });
const answer = z.object({
	id: id.optional(),
	status: z.string().nullish(),
	latestAnswer: z
		.object({
			video: z
				.object({
					url: z.string().nullish(),
					durationInSeconds: z.number().nullish(),
					transcription: z
						.object({
							languageCode: z.string().nullish(),
							text: z.string().nullish(),
							vttSubtitles: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const template = z.object({ id, name: z.string() });
const content = z.strictObject({
	blocks: z.array(z.record(z.string(), z.json())),
	entityMap: z.record(z.string(), z.json()),
});
const webhook = z.object({
	id,
	url: z.string(),
	events: z.array(z.string()),
	active: z.boolean(),
});
const events = z
	.array(
		z.enum([
			'INTERVIEW_CREATE',
			'INTERVIEW_DELETE',
			'INTERVIEW_FINISH',
			'INTERVIEW_RESUBMITTED',
			'INTERVIEW_SCORE_UPDATED',
			'INTERVIEW_STATUS_CHANGE',
		]),
	)
	.min(1);
const callback = z.url({ protocol: /^https$/ });

const operations = {
	'account.get': operation(
		'account.get',
		`query Account {
  info {
    id
    name
    company {
      id
      name
    }
  }
}`,
		z.strictObject({}),
		z.object({ info: z.object({ id, name: z.string(), company: template }) }),
		'read',
		'Read the account and company for the current key.',
	),
	'positions.list': operation(
		'positions.list',
		`query Positions {
  positions {
    id
    name
    tags
    archivedAtISO
  }
}`,
		z.strictObject({}),
		z.object({ positions: z.array(position) }),
		'read',
		'List accessible positions with tags and archive times.',
	),
	'positions.get': operation(
		'positions.get',
		`query Position($id: String!) {
  position(id: $id) {
    id
    name
    tags
    archivedAtISO
  }
}`,
		z.strictObject({ id }),
		z.object({ position }),
		'read',
		'Get one position by ID.',
	),
	'positions.create': operation(
		'positions.create',
		`mutation Create($input: MutationCreatePositionInput!) {
  createPosition(input: $input) {
    ... on MutationCreatePositionSuccess {
      data {
        id
        name
      }
    }
  }
}`,
		z.strictObject({ input: newPosition }),
		z.object({ createPosition: z.object({ data: position }) }),
		'write',
		'Create a position with video questions, recording limits and an optional outro.',
	),
	'positions.update': operation(
		'positions.update',
		`mutation Edit($positionId: ID!, $name: String!, $tags: [String!], $public: Boolean) {
  updatePosition(
    input: {positionId: $positionId, name: $name, tags: $tags, public: $public}
  ) {
    ... on MutationUpdatePositionSuccess {
      data {
        id
        name
        tags
      }
    }
  }
}`,
		z.strictObject({
			positionId: id,
			name: id.max(50),
			tags: tags.optional(),
			public: z.boolean().optional(),
		}),
		z.object({ updatePosition: z.object({ data: position }) }),
		'destructive',
		'Rename a position and optionally change its tags and visibility.',
	),
	'positions.archive': operation(
		'positions.archive',
		`mutation Archive($id: ID!) {
  archivePosition(input: {ID: $id}) {
    ... on MutationArchivePositionSuccess {
      data {
        id
        name
        archivedAtISO
      }
    }
  }
}`,
		z.strictObject({ id }),
		z.object({ archivePosition: z.object({ data: position }) }),
		'write',
		'Archive a position and keep past interviews.',
	),
	'positions.delete': operation(
		'positions.delete',
		`mutation Delete($positionId: ID!) {
  deletePosition(input: {positionId: $positionId}) {
    ... on MutationDeletePositionSuccess {
      data
    }
  }
}`,
		z.strictObject({ positionId: id }),
		z.object({ deletePosition: z.object({ data: z.literal(true) }) }),
		'destructive',
		'Permanently delete a position.',
	),
	'interviews.list': operation(
		'interviews.list',
		`query Interviews($id: String!, $lastCursor: String! = "", $limit: Int! = 50) {
  position(id: $id) {
    interviewList(
      input: {filter: {}, pagination: {limit: $limit, lastCursor: $lastCursor}, sort: []}
    ) {
      lastCursor
      results {
        id
        stage
        candidate {
          firstName
          lastName
          email
        }
      }
    }
  }
}`,
		z.strictObject({
			id,
			lastCursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		}),
		z.object({
			position: z.object({
				interviewList: z.object({
					lastCursor: z.string().nullable(),
					results: z.array(
						interview.extend({
							candidate: z
								.object({
									firstName: z.string().nullish(),
									lastName: z.string().nullish(),
									email: z.string().nullish(),
								})
								.nullish(),
						}),
					),
				}),
			}),
		}),
		'read',
		'Page through interviews for a position until the results array is empty.',
	),
	'interviews.get': operation(
		'interviews.get',
		`query Interview($id: String!) {
  interview(id: $id) {
    id
    stage
    stepExecutions {
      ... on AdminInterviewStepQAExecution {
        id
        status
        latestAnswer {
          ... on InterviewStepQAVideoAnswer {
            video {
              ... on VideoMedia {
                url
                durationInSeconds
                transcription {
                  languageCode
                  text
                  vttSubtitles
                }
              }
            }
          }
        }
      }
    }
  }
}`,
		z.strictObject({ id }),
		z.object({
			interview: interview.extend({ stepExecutions: z.array(answer) }),
		}),
		'read',
		'Read interview stage, step results, latest videos and available transcripts.',
	),
	'interviews.tracking': operation(
		'interviews.tracking',
		`query Tracking($id: String!) {
  interview(id: $id) {
    id
    trackingHistory {
      channel
      event
      date
    }
  }
}`,
		z.strictObject({ id }),
		z.object({
			interview: z.object({
				id,
				trackingHistory: z.array(
					z.object({
						channel: z.string(),
						event: z.string(),
						date: z.union([z.number(), z.string()]),
					}),
				),
			}),
		}),
		'read',
		'Read invitation delivery, open and click history.',
	),
	'interviews.invite': operation(
		'interviews.invite',
		`mutation Invite($positionId: String!, $email: String!, $firstName: String!, $lastName: String, $phone: String, $externalId: String, $disableNotifications: Boolean) {
  inviteCandidateToInterview(
    input: {positionId: $positionId, candidate: {email: $email, firstName: $firstName, lastName: $lastName, phone: $phone}, externalId: $externalId, disableNotifications: $disableNotifications}
  ) {
    ... on InterviewType {
      id
      urls {
        public
        short
      }
    }
  }
}`,
		z.strictObject({
			positionId: id,
			email: z.email(),
			firstName: id,
			lastName: id.optional(),
			phone: id.optional(),
			externalId: id.optional(),
			disableNotifications: z.boolean().optional(),
		}),
		z.object({
			inviteCandidateToInterview: z.object({
				id,
				urls: z.object({ public: z.string(), short: z.string().nullish() }),
			}),
		}),
		'destructive',
		'Invite a candidate to a position. Notifications are sent unless explicitly disabled.',
	),
	'interviews.shortlist': operation(
		'interviews.shortlist',
		`mutation ChangeStage($interviewId: ID!) {
  shortlistInterview(input: {interviewId: $interviewId}) {
    ... on InterviewType {
      id
      stage
    }
  }
}`,
		z.strictObject({ interviewId: id }),
		z.object({ shortlistInterview: interview }),
		'destructive',
		'Shortlist the interview and return its new stage.',
	),
	'interviews.discard': operation(
		'interviews.discard',
		`mutation ChangeStage($interviewId: ID!) {
  discardInterview(input: {interviewId: $interviewId}) {
    ... on InterviewType {
      id
      stage
    }
  }
}`,
		z.strictObject({ interviewId: id }),
		z.object({ discardInterview: interview }),
		'destructive',
		'Discard the interview and return its new stage.',
	),
	'interviews.score': operation(
		'interviews.score',
		`mutation Score($interviewId: ID!, $score: Float) {
  scoreInterview(input: {interviewId: $interviewId, score: $score}) {
    ... on InterviewType {
      id
      score {
        value
      }
    }
  }
}`,
		z.strictObject({
			interviewId: id,
			score: z.number().min(0.5).max(5).multipleOf(0.5).nullable(),
		}),
		z.object({
			scoreInterview: z.object({
				id,
				score: z.object({ value: z.number().nullable() }).nullable(),
			}),
		}),
		'write',
		'Set a score in half-point increments or pass null to clear the score.',
	),
	'interviews.comment': operation(
		'interviews.comment',
		`mutation Comment($interviewId: ID!, $comment: String) {
  commentInterview(input: {interviewId: $interviewId, comment: $comment}) {
    ... on InterviewType {
      id
      comments {
        value
      }
    }
  }
}`,
		z.strictObject({ interviewId: id, comment: id.nullable() }),
		z.object({
			commentInterview: z.object({
				id,
				comments: z.array(z.object({ value: z.string() })),
			}),
		}),
		'destructive',
		'Set a review comment or pass null to remove your current comment.',
	),
	'interviews.share': operation(
		'interviews.share',
		`mutation Share($interviewId: ID!, $durationInDays: Int!) {
  shareInterview(
    input: {interviewId: $interviewId, durationInDays: $durationInDays}
  ) {
    ... on InterviewType {
      id
      externalLink {
        url
        expires
      }
    }
  }
}`,
		z.strictObject({ interviewId: id, durationInDays: z.int().positive() }),
		z.object({
			shareInterview: z.object({
				id,
				externalLink: z.object({
					url: z.string(),
					expires: z.number().nullable(),
				}),
			}),
		}),
		'destructive',
		'Create a temporary external link to the interview.',
	),
	'interviews.delete': operation(
		'interviews.delete',
		`mutation DeleteInterview($interviewId: ID!) {
  deleteInterview(input: {interviewId: $interviewId}) {
    ... on InterviewDeletePayload {
      deletedInterviewId
    }
  }
}`,
		z.strictObject({ interviewId: id }),
		z.object({ deleteInterview: z.object({ deletedInterviewId: id }) }),
		'destructive',
		'Permanently delete one interview.',
	),
	'templates.list': operation(
		'templates.list',
		`query Templates {
  template(type: "email") {
    list {
      id
      name
      isDefault
    }
  }
}`,
		z.strictObject({}),
		z.object({
			template: z.object({
				list: z.array(template.extend({ isDefault: z.boolean().nullish() })),
			}),
		}),
		'read',
		'List email templates and their default flags.',
	),
	'templates.get': operation(
		'templates.get',
		`query Template($templateId: String!) {
  template(type: "email") {
    get(id: $templateId) {
      id
      name
      template {
        subject
        body
      }
    }
  }
}`,
		z.strictObject({ templateId: id }),
		z.object({
			template: z.object({
				get: template.extend({
					template: z.object({ subject: z.json(), body: z.json() }),
				}),
			}),
		}),
		'read',
		'Read a notification template with its subject and body.',
	),
	'templates.clone': operation(
		'templates.clone',
		`mutation Clone($templateId: String!, $name: String!) {
  cloneTemplate(input: {id: $templateId, name: $name, type: email}) {
    id
    name
  }
}`,
		z.strictObject({ templateId: id, name: id }),
		z.object({ cloneTemplate: template }),
		'write',
		'Clone an existing email template with a new name.',
	),
	'templates.update': operation(
		'templates.update',
		`mutation EditTemplate($input: UpdateEmailTemplateInput!) {
  updateEmailTemplate(input: $input) {
    ... on TemplateGraphQLType {
      id
      name
    }
  }
}`,
		z.strictObject({
			input: z.strictObject({
				id,
				name: id,
				subject: content,
				body: content,
				replyTo: z
					.strictObject({ enabled: z.boolean(), email: z.email(), name: id })
					.optional(),
			}),
		}),
		z.object({ updateEmailTemplate: template }),
		'destructive',
		'Replace an email template using the editor block format.',
	),
	'webhooks.list': operation(
		'webhooks.list',
		`query Webhooks {
  webhooks {
    list {
      id
      url
      events
      active
    }
  }
}`,
		z.strictObject({}),
		z.object({ webhooks: z.object({ list: z.array(webhook) }) }),
		'read',
		'List webhook subscriptions without retrieving signing keys.',
	),
	'webhooks.get': operation(
		'webhooks.get',
		`query Webhook($id: ID!) {
  webhooks {
    get(id: $id) {
      id
      url
      events
      active
    }
  }
}`,
		z.strictObject({ id }),
		z.object({ webhooks: z.object({ get: webhook }) }),
		'read',
		'Read one webhook subscription.',
	),
	'webhooks.logs': operation(
		'webhooks.logs',
		`query Logs($webhookId: ID!) {
  webhooks {
    logs(id: $webhookId) {
      id
      date
      status
      emitter
    }
  }
}`,
		z.strictObject({ webhookId: id }),
		z.object({
			webhooks: z.object({
				logs: z.array(
					z.object({
						id,
						date: z.number(),
						status: z.string(),
						emitter: z.string(),
					}),
				),
			}),
		}),
		'read',
		'Inspect delivery status and time without candidate payloads.',
	),
	'webhooks.create': operation(
		'webhooks.create',
		`mutation CreateWebhook($url: String!, $events: [WebhookEventType!]!) {
  createWebhook(input: {url: $url, events: $events}) {
    id
  }
}`,
		z.strictObject({ url: callback, events }),
		z.object({ createWebhook: z.object({ id }) }),
		'destructive',
		'Send selected interview events to an HTTPS destination.',
	),
	'webhooks.update': operation(
		'webhooks.update',
		`mutation UpdateWebhook($id: ID!, $url: String, $events: [WebhookEventType!], $active: Boolean) {
  updateWebhook(input: {id: $id, url: $url, events: $events, active: $active}) {
    id
    url
    events
    active
  }
}`,
		z.strictObject({
			id,
			url: callback.optional(),
			events: events.optional(),
			active: z.boolean().optional(),
		}),
		z.object({ updateWebhook: webhook }),
		'destructive',
		'Change individual webhook settings. Pass active=false to pause deliveries. Supplying events replaces all subscriptions.',
	),
	'webhooks.delete': operation(
		'webhooks.delete',
		`mutation DeleteWebhook($id: ID!) {
  deleteWebhook(input: {id: $id})
}`,
		z.strictObject({ id }),
		z.object({ deleteWebhook: z.literal(true) }),
		'destructive',
		'Delete a webhook subscription.',
	),
};
export const hireflixEndpoints = {
	account: { get: operations['account.get'].endpoint },
	positions: {
		list: operations['positions.list'].endpoint,
		get: operations['positions.get'].endpoint,
		create: operations['positions.create'].endpoint,
		update: operations['positions.update'].endpoint,
		archive: operations['positions.archive'].endpoint,
		delete: operations['positions.delete'].endpoint,
	},
	interviews: {
		list: operations['interviews.list'].endpoint,
		get: operations['interviews.get'].endpoint,
		tracking: operations['interviews.tracking'].endpoint,
		invite: operations['interviews.invite'].endpoint,
		shortlist: operations['interviews.shortlist'].endpoint,
		discard: operations['interviews.discard'].endpoint,
		score: operations['interviews.score'].endpoint,
		comment: operations['interviews.comment'].endpoint,
		share: operations['interviews.share'].endpoint,
		delete: operations['interviews.delete'].endpoint,
	},
	templates: {
		list: operations['templates.list'].endpoint,
		get: operations['templates.get'].endpoint,
		clone: operations['templates.clone'].endpoint,
		update: operations['templates.update'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		get: operations['webhooks.get'].endpoint,
		logs: operations['webhooks.logs'].endpoint,
		create: operations['webhooks.create'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const hireflixEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const hireflixEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const hireflixEndpointInputSchemas = project('input');
export const hireflixEndpointOutputSchemas = project('output');
