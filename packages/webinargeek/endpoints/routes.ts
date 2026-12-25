import type { Route } from '../transport';

// https://docs.webinargeek.com/reference/list-all-webinars
export const routes = {
	'broadcasts.create': {
		method: 'POST',
		path: '/episodes/{episode_id}/broadcasts',
		body: 'json',
		repeat: ['episode_id'],
		riskLevel: 'destructive',
		description:
			'Add a broadcast to an episode of a live or automated webinar, which opens it for registration. People who chose auto-subscribe are registered for it. When the episode already has one at that time, that one is returned.',
	},
	'webinarEmails.get': {
		method: 'GET',
		path: '/webinars/{webinar_id}/emails/{id}',
		riskLevel: 'read',
		description:
			'Get one webinar email with its sender, conditions and content.',
	},
	'webinarEmails.delete': {
		method: 'DELETE',
		path: '/webinars/{webinar_id}/emails/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a scheduled email, or the one sent after a passed assessment. Its template, conditions, sendings and click data go with it and cannot be brought back.',
	},
	'interactions.get': {
		method: 'GET',
		path: '/episodes/{episode_id}/interactions/{id}',
		riskLevel: 'read',
		description: 'Get one poll or quiz with its question and answer options.',
	},
	'interactions.delete': {
		method: 'DELETE',
		path: '/episodes/{episode_id}/interactions/{id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a poll or quiz from an episode, including its question and answer options. Your account must be able to organize webinars.',
	},
	'broadcasts.list': {
		method: 'GET',
		path: '/broadcasts',
		query: ['nested_resources', 'order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List broadcasts, the dated runs of a webinar, with counts of registrations and viewers.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		query: ['email', 'order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List stored contacts, or find one by exact email address.',
	},
	'departments.list': {
		method: 'GET',
		path: '/departments',
		query: ['order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List the departments of the account.',
	},
	'messages.list': {
		method: 'GET',
		path: '/messages',
		query: [
			'episode_id',
			'broadcast_id',
			'webinar_id',
			'type',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List chat messages and question box messages, for the account or one webinar, episode or broadcast.',
	},
	'questionRequests.list': {
		method: 'GET',
		path: '/question_requests',
		query: [
			'webinar_id',
			'episode_id',
			'broadcast_id',
			'kind',
			'reposted',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List Q&A questions as they were submitted, before a moderator showed or hid them, with who asked.',
	},
	'questions.list': {
		method: 'GET',
		path: '/questions',
		query: [
			'episode_id',
			'broadcast_id',
			'webinar_id',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List published Q&A questions with their answers, for the account or one webinar, episode or broadcast.',
	},
	'payments.list': {
		method: 'GET',
		path: '/subscription_payments',
		query: [
			'episode_id',
			'broadcast_id',
			'webinar_id',
			'nested_resources',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description: 'List completed and refunded payments for paid webinars.',
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/subscriptions',
		query: [
			'email',
			'external_id',
			'watched_webinar',
			'watched_replay',
			'watched_live',
			'viewer_started_watching',
			'broadcast_ended',
			'unsubscribed',
			'assessment_passed',
			'episode_id',
			'broadcast_id',
			'webinar_id',
			'watch_end_from',
			'watch_end_to',
			'nested_resources',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List people registered for a broadcast, an episode, a webinar or the whole account, with what they watched. People who still have to confirm their email address are left out.',
	},
	'videos.list': {
		method: 'GET',
		path: '/videos',
		query: ['order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List uploaded videos, recordings and linked videos.',
	},
	'webinars.list': {
		method: 'GET',
		path: '/webinars',
		query: [
			'include_past',
			'series_only',
			'language',
			'type',
			'user_id',
			'department_id',
			'nested_resources',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List webinars with their episodes and registration fields. Set include_past to see broadcasts that have been.',
	},
	'broadcasts.listChapters': {
		method: 'GET',
		path: '/broadcasts/{broadcast_id}/chapters',
		query: ['order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List replay chapters for a live episode. The broadcast must have ended and its replay must be available.',
	},
	'episodes.listChapters': {
		method: 'GET',
		path: '/episodes/{episode_id}/chapters',
		query: ['order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List chapters shared by all broadcasts of an on-demand or automated episode.',
	},
	'interactions.list': {
		method: 'GET',
		path: '/episodes/{episode_id}/interactions',
		query: ['order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the polls and quizzes for an episode in your account. Other interaction types are excluded.',
	},
	'videos.listTranscriptions': {
		method: 'GET',
		path: '/videos/{video_id}/transcriptions',
		query: ['order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			"List a video's transcription and its translations, without their text.",
	},
	'webinarEmails.listSendings': {
		method: 'GET',
		path: '/webinars/{webinar_id}/emails/{id}/sendings',
		query: [
			'episode_id',
			'broadcast_id',
			'state',
			'updated_from',
			'updated_to',
			'order',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List who one webinar email went to and whether it was delivered, opened or bounced.',
	},
	'webinarEmails.list': {
		method: 'GET',
		path: '/webinars/{webinar_id}/emails',
		query: ['episode_id', 'order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the emails set up for a webinar and its episodes: confirmations, reminders and follow-ups, active or not.',
	},
	'webinarEmails.previewRecipients': {
		method: 'GET',
		path: '/webinars/{webinar_id}/emails/{id}/recipients',
		query: ['broadcast_id', 'order', 'sort', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'See who would get a scheduled email if it went out now. Nothing is sent.',
	},
	'broadcasts.reschedule': {
		method: 'POST',
		path: '/broadcasts/{id}/reschedule',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Move a planned broadcast to another time. Registered people get no notice of the change, and reminder emails follow the new date. The change can add or remove other broadcasts, as the episode refills its recurring schedule. Works only for a broadcast outside a recurring schedule and before the start.',
	},
	'broadcasts.get': {
		method: 'GET',
		path: '/broadcasts/{id}',
		riskLevel: 'read',
		description:
			'Get one broadcast with its episode, webinar, viewer counts and AI summaries.',
	},
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{id}',
		riskLevel: 'read',
		description:
			'Get one stored contact with their profile and number of registrations.',
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/subscriptions/{id}',
		riskLevel: 'read',
		description:
			"Get one registration with the person's viewing sessions, up to 100 messages and questions, votes and payments.",
	},
	'videos.getTranscription': {
		method: 'GET',
		path: '/videos/{video_id}/transcriptions/{id}',
		riskLevel: 'read',
		description: 'Get a transcription line by line, with times in seconds.',
	},
	'webinars.get': {
		method: 'GET',
		path: '/webinars/{id}',
		query: ['include_past'],
		riskLevel: 'read',
		description:
			'Get one webinar with its episodes, broadcasts and registration fields.',
	},
	'account.get': {
		method: 'GET',
		path: '/account',
		riskLevel: 'read',
		description:
			'Get the account behind this API key, with its features and plan limits.',
	},
	'broadcasts.getStatistics': {
		method: 'GET',
		path: '/broadcasts/{id}/statistics',
		riskLevel: 'read',
		description:
			'Retrieve counts, viewing durations, engagement rates, and conversion totals for a broadcast.',
	},
	'interactions.getResults': {
		method: 'GET',
		path: '/episodes/{episode_id}/interactions/{id}/results',
		query: ['broadcast_id'],
		riskLevel: 'read',
		description:
			'Get the votes per answer of a poll or quiz, for one broadcast or the whole episode.',
	},
	'webinars.getStatistics': {
		method: 'GET',
		path: '/webinars/{id}/statistics',
		query: ['include_past'],
		riskLevel: 'read',
		description:
			"Retrieve totals and averages for broadcasts from published episodes of a webinar. Includes on-demand broadcasts, stopped scheduled broadcasts, and Yesterday's Replay broadcasts. Dummy and canceled broadcasts are excluded.",
	},
	'broadcasts.subscribe': {
		method: 'POST',
		path: '/broadcasts/{id}/subscriptions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Register someone for a broadcast. WebinarGeek emails them a confirmation unless skip_confirmation_mail is true, and reminders follow. The reply has their personal watch_link. The webinar's registration_fields in webinars.get say which fields it asks for.",
	},
	'webinars.subscribe': {
		method: 'POST',
		path: '/webinars/{id}/series_subscribe',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Register someone for a whole webinar series, one broadcast per episode. WebinarGeek emails them a confirmation unless skip_confirmation_mail is true, and reminders follow. Leave broadcasts out to take the first open broadcast of each episode.',
	},
	'subscriptions.unsubscribe': {
		method: 'POST',
		path: '/subscriptions/{id}/unsubscribe',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take someone off a broadcast. They can no longer watch it and get no more emails about it. Registering them again makes a new registration.',
	},
} as const satisfies Record<string, Route>;
